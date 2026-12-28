"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createArticleAction, uploadOeuvreAction } from "@/app/admin/actions";

export function AdminForms() {
    const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
    const [pending, setPending] = useState(false);

    async function handleArticle(formData: FormData) {
        setPending(true);
        setStatus(null);
        const res = await createArticleAction(formData);
        setStatus(res);
        setPending(false);
    }

    async function handleOeuvre(formData: FormData) {
        setPending(true);
        setStatus(null);
        const res = await uploadOeuvreAction(formData);
        setStatus(res);
        setPending(false);
    }

    return (
        <Tabs defaultValue="article" className="w-full space-y-6">
            <TabsList className="border border-white/15 bg-white/5">
                <TabsTrigger value="article">Nouvel article</TabsTrigger>
                <TabsTrigger value="oeuvre">Ajouter une œuvre</TabsTrigger>
            </TabsList>

            {status && (
                <p
                    className={`rounded-lg border px-4 py-2 text-sm ${status.ok
                        ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-200"
                        : "border-rose-400/30 bg-rose-500/10 text-rose-200"
                        }`}
                >
                    {status.message}
                </p>
            )}

            <TabsContent value="article">
                <form action={handleArticle} className="space-y-4">
                    <Input name="title" placeholder="Titre de l'article" required className="border-white/15 bg-white/5" />
                    <Input name="excerpt" placeholder="Résumé court (SEO / carte blog)" required className="border-white/15 bg-white/5" />
                    <Input name="tags" placeholder="Tags séparés par des virgules (ex: Next.js, UI, CSS)" className="border-white/15 bg-white/5" />
                    <Textarea
                        name="content_mdx"
                        placeholder="Contenu en Markdown / MDX..."
                        rows={10}
                        required
                        className="border-white/15 bg-white/5 font-mono text-sm"
                    />
                    <label className="flex items-center gap-2 text-sm text-slate-300">
                        <input type="checkbox" name="published" className="accent-sky-400" />
                        Publier immédiatement sur /blog
                    </label>
                    <Button type="submit" disabled={pending}>
                        {pending ? "Enregistrement..." : "Enregistrer l'article"}
                    </Button>
                </form>
            </TabsContent>

            <TabsContent value="oeuvre">
                <form action={handleOeuvre} className="space-y-4">
                    <Input name="title" placeholder="Titre de la photo ou peinture" required className="border-white/15 bg-white/5" />
                    <div className="grid gap-4 sm:grid-cols-2">
                        <select
                            name="medium"
                            defaultValue="peinture"
                            className="h-10 rounded-md border border-white/15 bg-slate-900/70 px-3 text-sm text-slate-100"
                        >
                            <option value="peinture">Peinture</option>
                            <option value="photo">Photo</option>
                            <option value="mixte">Technique mixte</option>
                        </select>
                        <Input
                            name="year"
                            type="number"
                            placeholder="Année (ex: 2026)"
                            min={1990}
                            max={2030}
                            className="border-white/15 bg-white/5"
                        />
                    </div>
                    <Textarea
                        name="description"
                        placeholder="Note de démarche, support, technique..."
                        rows={3}
                        className="border-white/15 bg-white/5"
                    />
                    <Input
                        name="image"
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/avif"
                        required
                        className="border-white/15 bg-white/5 file:mr-4 file:rounded file:border-0 file:bg-sky-500/20 file:px-3 file:py-1 file:text-sky-200"
                    />
                    <Button type="submit" disabled={pending}>
                        {pending ? "Upload en cours..." : "Uploader dans la galerie"}
                    </Button>
                </form>
            </TabsContent>
        </Tabs>
    );
}