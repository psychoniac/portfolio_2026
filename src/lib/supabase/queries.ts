import { cache } from "react";
import { createClient } from "./server";
import type { Article, Oeuvre, OeuvreMedium, Projet } from "./types";

const PROJET_COLUMNS =
  "id, slug, title, summary, case_study, cover_url, demo_url, repo_url, tags, featured, sort_order, published, created_at, updated_at";

const ARTICLE_COLUMNS =
  "id, slug, title, excerpt, content_mdx, cover_url, tags, reading_time_min, published, published_at, created_at, updated_at";

const OEUVRE_COLUMNS =
  "id, slug, title, medium, description, image_path, image_url, width, height, year, featured, published, created_at, updated_at";

export const getPublishedProjets = cache(
  async (options?: { featuredOnly?: boolean }): Promise<Projet[]> => {
    const supabase = await createClient();

    let query = supabase
      .from("projets")
      .select(PROJET_COLUMNS)
      .eq("published", true)
      .order("featured", { ascending: false })
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (options?.featuredOnly) {
      query = query.eq("featured", true);
    }

    const { data, error } = await query;
    if (error) {
      console.error("[getPublishedProjets]", error.message);
      return [];
    }

    return data ?? [];
  }
);

export const getProjetBySlug = cache(
  async (slug: string): Promise<Projet | null> => {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("projets")
      .select(PROJET_COLUMNS)
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle();

    if (error) {
      console.error("[getProjetBySlug]", error.message);
      return null;
    }

    return data;
  }
);

export const getPublishedArticles = cache(async (): Promise<Article[]> => {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("articles")
    .select(ARTICLE_COLUMNS)
    .eq("published", true)
    .order("published_at", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[getPublishedArticles]", error.message);
    return [];
  }

  return data ?? [];
});

export const getArticleBySlug = cache(
  async (slug: string): Promise<Article | null> => {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("articles")
      .select(ARTICLE_COLUMNS)
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle();

    if (error) {
      console.error("[getArticleBySlug]", error.message);
      return null;
    }

    return data;
  }
);

export const getPublishedOeuvres = cache(
  async (options?: {
    medium?: OeuvreMedium;
    featuredOnly?: boolean;
  }): Promise<Oeuvre[]> => {
    const supabase = await createClient();

    let query = supabase
      .from("oeuvres")
      .select(OEUVRE_COLUMNS)
      .eq("published", true)
      .order("featured", { ascending: false })
      .order("created_at", { ascending: false });

    if (options?.medium) {
      query = query.eq("medium", options.medium);
    }

    if (options?.featuredOnly) {
      query = query.eq("featured", true);
    }

    const { data, error } = await query;
    if (error) {
      console.error("[getPublishedOeuvres]", error.message);
      return [];
    }

    return data ?? [];
  }
);