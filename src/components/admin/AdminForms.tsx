"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    createProjetAction
} from "@/app/admin/actions";

export function AdminForms() {
    const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
    const [pending, setPending] = useState(false);

    async function handleProjet(formData: FormData) {
        setPending(true);
        setStatus(null);
        const res = await createProjetAction(formData);
        setStatus(res);
        setPending(false);
    }

    // ... conserve handleArticle et handleOeuvre existants

    return (
        <Tabs defaultValue="article" className="w-full space-y-6">
            <TabsList className="border border-white/15 bg-white/5">
                <TabsTrigger value="article">Nouvel article</TabsTrigger>
                <TabsTrigger value="projet">Nouveau projet</TabsTrigger>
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

            {/* ... TabsContent value="article" existant ... */}

            <TabsContent value="projet">
                <form action={handleProjet} className="space-y-4">
                    <Input
                        name="title"
                        placeholder="Nom du projet (ex: Dashboard SaaS)"
                        required
                        className="border-white/15 bg-white/5"
                    />
                    <Input
                        name="summary"
                        placeholder="Résumé court (1-2 phrases pour la carte UI)"
                        required
                        className="border-white/15 bg-white/5"
                    />

                    <div className="grid gap-4 sm:grid-cols-2">
                        <Input
                            name="demo_url"
                            type="url"
                            placeholder="https://demo-projet.vercel.app"
                            className="border-white/15 bg-white/5"
                        />
                        <Input
                            name="repo_url"
                            type="url"
                            placeholder="https://github.com/compte/projet"
                            className="border-white/15 bg-white/5"
                        />
                    </div>

                    <Input
                        name="tags"
                        placeholder="Stack séparée par des virgules (ex: Next.js, TypeScript, Supabase)"
                        className="border-white/15 bg-white/5"
                    />

                    <Textarea
                        name="case_study"
                        placeholder="Étude de cas en Markdown (## Problème, ## Architecture, ## Résultats)..."
                        rows={8}
                        className="border-white/15 bg-white/5 font-mono text-sm"
                    />

                    <div className="space-y-1.5">
                        <label className="block text-xs text-slate-300">
                            Capture d&apos;écran UI (bucket portfolio-media, max 5 Mo)
                        </label>
                        <Input
                            name="cover"
                            type="file"
                            accept="image/jpeg,image/png,image/webp,image/avif"
                            className="border-white/15 bg-white/5 file:mr-4 file:rounded file:border-0 file:bg-sky-500/20 file:px-3 file:py-1 file:text-sky-200"
                        />
                    </div>

                    <div className="flex flex-wrap gap-6 pt-1 text-sm text-slate-300">
                        <label className="flex items-center gap-2">
                            <input type="checkbox" name="featured" className="accent-sky-400" />
                            Mettre en avant sur l&apos;accueil
                        </label>
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                name="published"
                                defaultChecked
                                className="accent-sky-400"
                            />
                            Publier immédiatement sur /projets
                        </label>
                    </div>

                    <Button type="submit" disabled={pending}>
                        {pending ? "Enregistrement..." : "Enregistrer le projet"}
                    </Button>
                </form>
            </TabsContent>

            {/* ... TabsContent value="oeuvre" existant ... */}
        </Tabs>
    );
}