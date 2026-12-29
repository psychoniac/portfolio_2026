import type { Metadata } from "next";
import { getPublishedProjets } from "@/lib/supabase/queries";
import { ProjetsClient } from "@/components/projets/ProjetsClient";

export const revalidate = 3600;

export const metadata: Metadata = {
    title: "Projets UI & Études de cas",
    description:
        "Sélection d'interfaces web, architectures full-stack, liens de démonstration et dépôts GitHub.",
};

export default async function ProjetsPage() {
    const projets = await getPublishedProjets();

    return (
        <main className="mx-auto max-w-6xl space-y-10 px-6 py-16">
            <header className="max-w-2xl space-y-3">
                <p className="text-xs uppercase tracking-[0.2em] text-sky-300">
                    Réalisations &amp; architecture
                </p>
                <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
                    Projets &amp; captures UI
                </h1>
                <p className="text-slate-300">
                    Parcours mes interfaces, les choix techniques derrière chaque projet,
                    les versions déployées et le code source.
                </p>
            </header>

            <ProjetsClient projets={projets} />
        </main>
    );
}