import type { Metadata } from "next";
import { getPublishedOeuvres } from "@/lib/supabase/queries";
import { GalerieClient } from "@/components/galerie/GalerieClient";

export const revalidate = 3600;

export const metadata: Metadata = {
    title: "Galerie — Photos & Peintures",
    description:
        "Sélection de photographies, peintures et techniques mixtes hébergées sur Supabase Storage.",
};

export default async function GaleriePage() {
    const oeuvres = await getPublishedOeuvres();

    return (
        <main className="mx-auto max-w-6xl space-y-10 px-6 py-16">
            <header className="max-w-2xl space-y-3">
                <p className="text-xs uppercase tracking-[0.2em] text-sky-300">
                    Archives visuelles
                </p>
                <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
                    Galerie photos &amp; peintures
                </h1>
                <p className="text-slate-300">
                    Filtre par médium puis clique sur une œuvre pour inspecter le cadrage,
                    la matière et les détails en haute résolution.
                </p>
            </header>

            <GalerieClient oeuvres={oeuvres} />
        </main>
    );
}