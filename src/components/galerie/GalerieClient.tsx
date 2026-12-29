"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { Oeuvre, OeuvreMedium } from "@/lib/supabase/types";
import { GlassCard } from "@/components/glass/GlassCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type FilterValue = "all" | OeuvreMedium;

const FILTERS: { value: FilterValue; label: string }[] = [
    { value: "all", label: "Tout" },
    { value: "photo", label: "Photos" },
    { value: "peinture", label: "Peintures" },
    { value: "mixte", label: "Mixte" },
];

const MEDIUM_LABELS: Record<OeuvreMedium, string> = {
    photo: "Photographie",
    peinture: "Peinture",
    mixte: "Technique mixte",
};

type GalerieClientProps = {
    oeuvres: Oeuvre[];
};

export function GalerieClient({ oeuvres }: GalerieClientProps) {
    const [filter, setFilter] = useState<FilterValue>("all");
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    const filteredOeuvres = useMemo(() => {
        if (filter === "all") return oeuvres;
        return oeuvres.filter((item) => item.medium === filter);
    }, [oeuvres, filter]);

    const activeOeuvre =
        selectedIndex !== null ? filteredOeuvres[selectedIndex] ?? null : null;

    // Ferme ou navigue dans la modale au clavier
    useEffect(() => {
        if (selectedIndex === null) return;

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setSelectedIndex(null);
            } else if (event.key === "ArrowRight") {
                setSelectedIndex((prev) =>
                    prev === null ? null : (prev + 1) % filteredOeuvres.length
                );
            } else if (event.key === "ArrowLeft") {
                setSelectedIndex((prev) =>
                    prev === null
                        ? null
                        : (prev - 1 + filteredOeuvres.length) % filteredOeuvres.length
                );
            }
        }

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [selectedIndex, filteredOeuvres.length]);

    function handleFilterChange(nextFilter: FilterValue) {
        setFilter(nextFilter);
        setSelectedIndex(null);
    }

    function showPrev() {
        if (filteredOeuvres.length === 0) return;
        setSelectedIndex((prev) =>
            prev === null
                ? 0
                : (prev - 1 + filteredOeuvres.length) % filteredOeuvres.length
        );
    }

    function showNext() {
        if (filteredOeuvres.length === 0) return;
        setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % filteredOeuvres.length));
    }

    return (
        <div className="space-y-8">
            {/* Barre de filtres en verre dépoli */}
            <div
                role="tablist"
                aria-label="Filtrer la galerie par médium"
                className="glass-panel inline-flex flex-wrap gap-2 rounded-2xl p-2"
            >
                {FILTERS.map((item) => {
                    const isActive = filter === item.value;
                    const count =
                        item.value === "all"
                            ? oeuvres.length
                            : oeuvres.filter((o) => o.medium === item.value).length;

                    return (
                        <button
                            key={item.value}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => handleFilterChange(item.value)}
                            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${isActive
                                ? "bg-sky-400/20 text-sky-100 ring-1 ring-sky-300/50"
                                : "text-slate-300 hover:bg-white/10 hover:text-white"
                                }`}
                        >
                            <span>{item.label}</span>
                            <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-slate-200">
                                {count}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Grille des œuvres */}
            {filteredOeuvres.length === 0 ? (
                <GlassCard className="p-10 text-center">
                    <p className="text-slate-300">
                        Aucune œuvre publiée dans cette catégorie pour le moment.
                    </p>
                </GlassCard>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredOeuvres.map((oeuvre, index) => (
                        <article key={oeuvre.id} className="group">
                            <GlassCard className="flex h-full flex-col overflow-hidden p-0 hover:border-white/30">
                                <button
                                    type="button"
                                    onClick={() => setSelectedIndex(index)}
                                    className="relative aspect-[4/3] w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                                    aria-label={`Inspecter ${oeuvre.title} en haute résolution`}
                                >
                                    <Image
                                        src={oeuvre.image_url}
                                        alt={oeuvre.title}
                                        fill
                                        sizes="(max-width: 240px) 50vw, (max-width: 1024px) 50vw, 33vw"
                                        className="object-cover transition duration-500 group-hover:scale-105"
                                    />
                                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
                                    <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/60 px-2.5 py-1 text-xs text-slate-100 backdrop-blur-md">
                                        <Maximize2 className="h-3.5 w-3.5" />
                                        HD
                                    </span>
                                </button>

                                <div className="flex flex-1 flex-col justify-between gap-3 p-5">
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between gap-2">
                                            <Badge
                                                variant="outline"
                                                className="border-sky-300/30 bg-sky-400/10 text-sky-200"
                                            >
                                                {MEDIUM_LABELS[oeuvre.medium]}
                                            </Badge>
                                            {oeuvre.year && (
                                                <span className="text-xs text-slate-400">{oeuvre.year}</span>
                                            )}
                                        </div>
                                        <h2 className="text-lg font-medium text-slate-50">
                                            {oeuvre.title}
                                        </h2>
                                        {oeuvre.description && (
                                            <p className="line-clamp-2 text-sm text-slate-300">
                                                {oeuvre.description}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </GlassCard>
                        </article>
                    ))}
                </div>
            )}

            {/* Modale d'inspection haute résolution */}
            {activeOeuvre && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={activeOeuvre.title}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xl md:p-8"
                    onClick={() => setSelectedIndex(null)}
                >
                    <div
                        className="glass-panel relative grid max-h-[92dvh] w-full max-w-6xl overflow-hidden rounded-3xl lg:grid-cols-[1fr_320px]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Zone image HD */}
                        <div className="relative flex min-h-[320px] items-center justify-center bg-black/40 p-4 sm:min-h-[460px]">
                            <Image
                                src={activeOeuvre.image_url}
                                alt={activeOeuvre.title}
                                width={activeOeuvre.width ?? 1920}
                                height={activeOeuvre.height ?? 1280}
                                sizes="(max-width: 1024px) 100vw, 75vw"
                                quality={95}
                                priority
                                className="max-h-[82dvh] w-auto rounded-xl object-contain"
                            />

                            {filteredOeuvres.length > 1 && (
                                <>
                                    <Button
                                        type="button"
                                        size="icon"
                                        variant="outline"
                                        onClick={showPrev}
                                        aria-label="Œuvre précédente"
                                        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border-white/20 bg-slate-950/60 text-white backdrop-blur-md hover:bg-slate-900"
                                    >
                                        <ChevronLeft className="h-5 w-5" />
                                    </Button>
                                    <Button
                                        type="button"
                                        size="icon"
                                        variant="outline"
                                        onClick={showNext}
                                        aria-label="Œuvre suivante"
                                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border-white/20 bg-slate-950/60 text-white backdrop-blur-md hover:bg-slate-900"
                                    >
                                        <ChevronRight className="h-5 w-5" />
                                    </Button>
                                </>
                            )}
                        </div>

                        {/* Panneau latéral de métadonnées */}
                        <aside className="flex flex-col justify-between gap-6 border-t border-white/10 p-6 lg:border-l lg:border-t-0">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between gap-2">
                                    <Badge
                                        variant="outline"
                                        className="border-sky-300/30 bg-sky-400/10 text-sky-200"
                                    >
                                        {MEDIUM_LABELS[activeOeuvre.medium]}
                                    </Badge>
                                    <Button
                                        type="button"
                                        size="icon"
                                        variant="ghost"
                                        onClick={() => setSelectedIndex(null)}
                                        aria-label="Fermer l'aperçu"
                                        className="text-slate-300 hover:bg-white/10 hover:text-white"
                                    >
                                        <X className="h-5 w-5" />
                                    </Button>
                                </div>

                                <h3 className="text-2xl font-semibold text-white">
                                    {activeOeuvre.title}
                                </h3>

                                {activeOeuvre.description && (
                                    <p className="text-sm leading-relaxed text-slate-300">
                                        {activeOeuvre.description}
                                    </p>
                                )}

                                <dl className="grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-white/5 p-3 text-xs">
                                    <div>
                                        <dt className="text-slate-400">Année</dt>
                                        <dd className="mt-0.5 font-medium text-slate-100">
                                            {activeOeuvre.year ?? "—"}
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="text-slate-400">Dimensions</dt>
                                        <dd className="mt-0.5 font-medium text-slate-100">
                                            {activeOeuvre.width && activeOeuvre.height
                                                ? `${activeOeuvre.width} × ${activeOeuvre.height} px`
                                                : "Original"}
                                        </dd>
                                    </div>
                                </dl>
                            </div>

                            <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-400">
                                <span>
                                    {(selectedIndex ?? 0) + 1} / {filteredOeuvres.length}
                                </span>
                                <a
                                    href={activeOeuvre.image_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-sky-300 hover:underline"
                                >
                                    Ouvrir le fichier brut
                                </a>
                            </div>
                        </aside>
                    </div>
                </div>
            )}
        </div>
    );
}