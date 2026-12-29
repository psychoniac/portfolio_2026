"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { OeuvreMedium } from "@/lib/supabase/types";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function createArticleAction(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { ok: false, message: "Session requise." };

  const title = String(formData.get("title") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const contentMdx = String(formData.get("content_mdx") ?? "").trim();
  const tagsRaw = String(formData.get("tags") ?? "");
  const published = formData.get("published") === "on";

  if (!title || !excerpt || !contentMdx) {
    return { ok: false, message: "Titre, résumé et contenu sont requis." };
  }

  const slug = slugify(title);
  const tags = tagsRaw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  // Estimation simple du temps de lecture (~200 mots / min)
  const wordCount = contentMdx.split(/\s+/).filter(Boolean).length;
  const readingTimeMin = Math.max(1, Math.ceil(wordCount / 200));

  const { error } = await supabase.from("articles").insert({
    slug,
    title,
    excerpt,
    content_mdx: contentMdx,
    tags,
    reading_time_min: readingTimeMin,
    published,
    published_at: published ? new Date().toISOString() : null,
  });

  if (error) {
    return { ok: false, message: error.message };
  }

  revalidatePath("/blog");
  return { ok: true, message: `Article "${title}" enregistré.` };
}

export async function uploadOeuvreAction(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { ok: false, message: "Session requise." };

  const file = formData.get("image") as File | null;
  const title = String(formData.get("title") ?? "").trim();
  const medium = String(formData.get("medium") ?? "peinture") as OeuvreMedium;
  const description = String(formData.get("description") ?? "").trim();
  const yearRaw = String(formData.get("year") ?? "").trim();
  const year = yearRaw ? Number(yearRaw) : null;

  if (!file || file.size === 0 || !title) {
    return { ok: false, message: "Titre et fichier image sont requis." };
  }

  const ext = file.name.split(".").pop()?.toLowerCase() ?? "webp";
  const slug = `${slugify(title)}-${Date.now()}`;
  const storagePath = `${medium}s/${slug}.${ext}`;

  // 1. Upload dans le bucket public galerie-oeuvres
  const { error: uploadError } = await supabase.storage
    .from("galerie-oeuvres")
    .upload(storagePath, file, {
      contentType: file.type,
      upsert: false,
    });

  if (uploadError) {
    return { ok: false, message: uploadError.message };
  }

  // 2. Récupération de l'URL publique CDN
  const { data: publicUrlData } = supabase.storage
    .from("galerie-oeuvres")
    .getPublicUrl(storagePath);

  // 3. Insertion en base dans la table oeuvres
  const { error: dbError } = await supabase.from("oeuvres").insert({
    slug,
    title,
    medium,
    description,
    image_path: storagePath,
    image_url: publicUrlData.publicUrl,
    year: Number.isFinite(year) ? year : null,
    published: true,
  });

  if (dbError) {
    // Nettoyage si la base refuse l'insertion
    await supabase.storage.from("galerie-oeuvres").remove([storagePath]);
    return { ok: false, message: dbError.message };
  }

  revalidatePath("/galerie");
  return { ok: true, message: `Œuvre "${title}" ajoutée à la galerie.` };
}

export async function createProjetAction(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false, message: "Session requise." };
  }

  const title = String(formData.get("title") ?? "").trim();
  const summary = String(formData.get("summary") ?? "").trim();
  const caseStudy = String(formData.get("case_study") ?? "").trim();
  const demoUrlRaw = String(formData.get("demo_url") ?? "").trim();
  const repoUrlRaw = String(formData.get("repo_url") ?? "").trim();
  const tagsRaw = String(formData.get("tags") ?? "");
  const featured = formData.get("featured") === "on";
  const published = formData.get("published") === "on";
  const coverFile = formData.get("cover") as File | null;

  if (!title || !summary) {
    return { ok: false, message: "Le titre et le résumé sont requis." };
  }

  // Validation légère des URLs externes (évite javascript: ou chaînes invalides)
  const normalizeUrl = (value: string) => {
    if (!value) return null;
    try {
      const parsed = new URL(value);
      return parsed.protocol === "https:" || parsed.protocol === "http:"
        ? parsed.toString()
        : null;
    } catch {
      return null;
    }
  };

  const demoUrl = normalizeUrl(demoUrlRaw);
  const repoUrl = normalizeUrl(repoUrlRaw);

  if (demoUrlRaw && !demoUrl) {
    return { ok: false, message: "URL de démo invalide (http/https requis)." };
  }
  if (repoUrlRaw && !repoUrl) {
    return { ok: false, message: "URL GitHub invalide (http/https requis)." };
  }

  const slug = `${slugify(title)}-${Date.now().toString(36)}`;
  const tags = tagsRaw
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

  let coverUrl: string | null = null;
  let storagePath: string | null = null;

  // 1. Upload optionnel de la capture UI vers le bucket public portfolio-media
  if (coverFile && coverFile.size > 0) {
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/avif",
    ];
    if (!allowedTypes.includes(coverFile.type)) {
      return {
        ok: false,
        message: "Format d'image non supporté (JPEG, PNG, WebP ou AVIF).",
      };
    }

    const ext = coverFile.name.split(".").pop()?.toLowerCase() ?? "webp";
    storagePath = `projets/${slug}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from("portfolio-media")
      .upload(storagePath, coverFile, {
        contentType: coverFile.type,
        upsert: false,
      });

    if (uploadError) {
      return { ok: false, message: uploadError.message };
    }

    const { data: publicUrlData } = supabase.storage
      .from("portfolio-media")
      .getPublicUrl(storagePath);

    coverUrl = publicUrlData.publicUrl;
  }

  // 2. Insertion dans public.projets
  const { error: dbError } = await supabase.from("projets").insert({
    slug,
    title,
    summary,
    case_study: caseStudy,
    cover_url: coverUrl,
    demo_url: demoUrl,
    repo_url: repoUrl,
    tags,
    featured,
    published,
  });

  if (dbError) {
    // Rollback du fichier uploadé si l'insertion SQL échoue
    if (storagePath) {
      await supabase.storage.from("portfolio-media").remove([storagePath]);
    }
    return { ok: false, message: dbError.message };
  }

  revalidatePath("/");
  revalidatePath("/projets");
  return { ok: true, message: `Projet "${title}" enregistré.` };
}