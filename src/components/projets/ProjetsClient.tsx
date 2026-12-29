"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
    ArrowUpRight,
    Code2,
    ExternalLink,
    Layers,
    Sparkles,
    X,
} from "lucide-react";
import type { Projet } from "@/lib/supabase/types";
import { GlassCard } from "@/components/glass/GlassCard";
import { MarkdownContent } from "@/components/blog/MarkdownContent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type ProjetsClientProps = {
    projets: Projet[];
};

export function ProjetsClient({ projets }: ProjetsClientProps) {
    const [selectedTag, setSelectedTag] = useState<string>("all");
    const [activeProjet, setActiveProjet] = useState<Projet | null>(null);

    const availableTags = useMemo(() => {
        const counts = new Map<string, number>();
        for (const projet of projets) {
            for (const tag of projet.tags) {
                counts.set(tag, (counts.get(tag) ?? 0) + 1);
            }
        }
        return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
    }, [projets]);

    const filteredProjets = useMemo(() => {
        if (selectedTag === "all") return projets;
        return projets.filter((projet) => projet.tags.includes(selectedTag));
    }, [projets, selectedTag]);

    useEffect(() => {
        if (!activeProjet) return;

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setActiveProjet(null);
            }
        }

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [activeProjet]);

    return (
        <div className="space-y-8">
            {/* Filtres par stack / tag en verre dépoli */}
            {availableTags.length > 0 && (
                <div
                    role="tablist"
                    aria-label="Filtrer les projets par technologie"
                    className="glass-panel flex flex-wrap items-center gap-2 rounded-2xl p-2"
                >
                    <button
                        type="button"
                        role="tab"
                        aria-selected={selectedTag === "all"}
                        onClick={() => setSelectedTag("all")}
                        className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition ${selectedTag === "all"
                            ? "bg-sky-400/20 text-sky-100 ring-1 ring-sky-300/50"
                            : "text-slate-300 hover:bg-white/10 hover:text-white"
                            }`}
                    >
                        <span>Tous</span>
                        <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-slate-200">
                            {projets.length}
                        </span>
                    </button>

                    {availableTags.map(([tag, count]) => {
                        const isActive = selectedTag === tag;
                        return (
                            <button
                                key={tag}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => setSelectedTag(tag)}
                                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition ${isActive
                                    ? "bg-sky-400/20 text-sky-100 ring-1 ring-sky-300/50"
                                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                                    }`}
                            >
                                <span>{tag}</span>
                                <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-slate-200">
                                    {count}
                                </span>
                            </button>
                        );
                    })}
                </div>
            )}

            {/* Grille des projets UI */}
            {filteredProjets.length === 0 ? (
                <GlassCard className="p-10 text-center">
                    <p className="text-slate-300">
                        Aucun projet publié avec ce filtre pour le moment.
                    </p>
                </GlassCard>
            ) : (
                <div className="grid gap-6 md:grid-cols-2">
                    {filteredProjets.map((projet) => (
                        <article key={projet.id} className="group flex">
                            <GlassCard className="flex w-full flex-col justify-between gap-5 overflow-hidden p-0 hover:border-white/30">
                                <div>
                                    {/* Capture d'écran UI avec barre navigateur discrète */}
                                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-slate-950/70">
                                        <div className="pointer-events-none absolute left-3 top-3 z-10 flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/70 px-2.5 py-1 backdrop-blur-md">
                                            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                                            <span className="h-2 w-2 rounded-full bg-amber-300/80" />
                                            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                                        </div>

                                        {projet.featured && (
                                            <span className="pointer-events-none absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-full border border-sky-300/40 bg-sky-500/20 px-2.5 py-1 text-xs font-medium text-sky-100 backdrop-blur-md">
                                                <Sparkles className="h-3 w-3" />
                                                Mis en avant
                                            </span>
                                        )}

                                        {projet.cover_url ? (
                                            <Image
                                                src={projet.cover_url}
                                                alt={`Capture d'écran de l'interface ${projet.title}`}
                                                fill
                                                sizes="(max-width: 768px) 100vw, 50vw"
                                                className="object-cover transition duration-500 group-hover:scale-[1.03]"
                                            />
                                        ) : (
                                            <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-slate-400">
                                                <Layers className="h-8 w-8 text-sky-300/70" />
                                                <span className="text-xs">Aperçu UI à venir</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Contenu éditorial */}
                                    <div className="space-y-3 p-6 pb-0">
                                        <div className="flex items-start justify-between gap-4">
                                            <h2 className="text-2xl font-semibold tracking-tight text-white">
                                                {projet.title}
                                            </h2>
                                            <button
                                                type="button"
                                                onClick={() => setActiveProjet(projet)}
                                                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-sky-200 transition hover:bg-white/15"
                                            >
                                                Détails
                                                <ArrowUpRight className="h-3.5 w-3.5" />
                                            </button>
                                        </div>

                                        <p className="text-sm leading-relaxed text-slate-300">
                                            {projet.summary}
                                        </p>

                                        {projet.tags.length > 0 && (
                                            <div className="flex flex-wrap gap-1.5 pt-1">
                                                {projet.tags.map((tag) => (
                                                    <Badge
                                                        key={tag}
                                                        variant="outline"
                                                        className="border-white/15 bg-white/5 text-xs text-slate-200"
                                                    >
                                                        {tag}
                                                    </Badge>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Actions : aperçu étude de cas + démo + GitHub */}
                                <div className="flex flex-wrap items-center gap-2.5 border-t border-white/10 px-6 py-4">
                                    <Button
                                        type="button"
                                        size="sm"
                                        onClick={() => setActiveProjet(projet)}
                                        className="bg-sky-400/20 text-sky-100 ring-1 ring-sky-300/40 hover:bg-sky-400/30"
                                    >
                                        Aperçu détaillé
                                    </Button>

                                    {projet.demo_url && (
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            className="border-white/20 bg-white/5 text-slate-100 hover:bg-white/10"
                                        >
                                            <a
                                                href={projet.demo_url}
                                                target="_blank"
                                                rel="noreferrer noopener"
                                            >
                                                <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                                                Démo live
                                            </a>
                                        </Button>
                                    )}

                                    {projet.repo_url && (
                                        <Button
                                            size="sm"
                                            variant="ghost"
                                            className="text-slate-300 hover:bg-white/10 hover:text-white"
                                        >
                                            <a
                                                href={projet.repo_url}
                                                target="_blank"
                                                rel="noreferrer noopener"
                                            >
                                                <Code2 className="mr-1.5 h-3.5 w-3.5" />
                                                GitHub
                                            </a>
                                        </Button>
                                    )}
                                </div>
                            </GlassCard>
                        </article>
                    ))}
                </div>
            )}

            {/* Modale d'aperçu détaillé / étude de cas */}
            {activeProjet && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="projet-modal-title"
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xl md:p-8"
                    onClick={() => setActiveProjet(null)}
                >
                    <div
                        className="glass-panel flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* En-tête de la modale */}
                        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5 md:px-8">
                            <div className="space-y-1">
                                <p className="text-xs uppercase tracking-[0.2em] text-sky-300">
                                    Étude de cas
                                </p>
                                <h3
                                    id="projet-modal-title"
                                    className="text-2xl font-semibold text-white md:text-3xl"
                                >
                                    {activeProjet.title}
                                </h3>
                            </div>

                            <Button
                                type="button"
                                size="icon"
                                variant="ghost"
                                onClick={() => setActiveProjet(null)}
                                aria-label="Fermer l'aperçu détaillé"
                                className="text-slate-300 hover:bg-white/10 hover:text-white"
                            >
                                <X className="h-5 w-5" />
                            </Button>
                        </div>

                        {/* Corps scrollable */}
                        <div className="space-y-6 overflow-y-auto px-6 py-6 md:px-8">
                            {activeProjet.cover_url && (
                                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60">
                                    <Image
                                        src={activeProjet.cover_url}
                                        alt={`Capture d'écran complète de ${activeProjet.title}`}
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 896px"
                                        className="object-cover"
                                    />
                                </div>
                            )}

                            <p className="text-base leading-relaxed text-slate-200">
                                {activeProjet.summary}
                            </p>

                            {activeProjet.tags.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {activeProjet.tags.map((tag) => (
                                        <Badge
                                            key={tag}
                                            variant="outline"
                                            className="border-sky-300/30 bg-sky-400/10 text-sky-200"
                                        >
                                            {tag}
                                        </Badge>
                                    ))}
                                </div>
                            )}

                            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-6">
                                {activeProjet.case_study ? (
                                    <MarkdownContent content={activeProjet.case_study} />
                                ) : (
                                    <p className="text-sm text-slate-400">
                                        Aucune note d&apos;architecture détaillée renseignée pour ce projet.
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Pied de modale : liens externes */}
                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4 md:px-8">
                            <div className="flex flex-wrap gap-2.5">
                                {activeProjet.demo_url && (
                                    <Button>
                                        <a
                                            href={activeProjet.demo_url}
                                            target="_blank"
                                            rel="noreferrer noopener"
                                        >
                                            <ExternalLink className="mr-2 h-4 w-4" />
                                            Ouvrir la démo live
                                        </a>
                                    </Button>
                                )}
                                {activeProjet.repo_url && (
                                    <Button
                                        variant="outline"
                                        className="border-white/20 bg-white/5 text-white hover:bg-white/10"
                                    >
                                        <a
                                            href={activeProjet.repo_url}
                                            target="_blank"
                                            rel="noreferrer noopener"
                                        >
                                            <Code2 className="mr-2 h-4 w-4" />
                                            Voir le code sur GitHub
                                        </a>
                                    </Button>
                                )}
                            </div>

                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() => setActiveProjet(null)}
                                className="text-slate-300 hover:bg-white/10 hover:text-white"
                            >
                                Fermer
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}