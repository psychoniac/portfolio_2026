import Link from "next/link";
import { GlassCard } from "@/components/glass/GlassCard";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-5xl flex-col justify-center gap-8 px-6 py-16">
      <GlassCard className="space-y-5 p-8 md:p-12">
        <p className="text-xs uppercase tracking-[0.2em] text-sky-300">
          Next.js · Supabase · Tailwind · shadcn/ui
        </p>
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
          Portfolio, journal &amp; galerie visuelle
        </h1>
        <p className="max-w-2xl text-slate-300">
          Base prête pour présenter mes interfaces, publier mes textes et exposer
          mes photographies et peintures avec un rendu verre dépoli maîtrisé.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button>
            <Link href="/projets">Voir les projets</Link>
          </Button>
          <Button variant="outline" className="border-white/20 bg-white/5">
            <Link href="/blog">Lire le blog</Link>
          </Button>
          <Button variant="ghost">
            <Link href="/galerie">Galerie</Link>
          </Button>
        </div>
      </GlassCard>
    </main>
  );
}