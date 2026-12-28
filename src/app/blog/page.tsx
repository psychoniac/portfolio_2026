import Link from "next/link";
import { GlassCard } from "@/components/glass/GlassCard";
import { getPublishedArticles } from "@/lib/supabase/queries";

export const revalidate = 3600; // ISR : rafraîchissement toutes les heures (ou via revalidatePath)

export default async function BlogPage() {
    const articles = await getPublishedArticles();

    return (
        <main className="mx-auto max-w-5xl space-y-8 px-6 py-16">
            <h1 className="text-3xl font-semibold">Journal &amp; notes</h1>

            {articles.length === 0 ? (
                <GlassCard>
                    <p className="text-slate-300">Aucun article publié pour le moment.</p>
                </GlassCard>
            ) : (
                <div className="grid gap-6 md:grid-cols-2">
                    {articles.map((article) => (
                        <GlassCard key={article.id} className="flex flex-col justify-between gap-4">
                            <div className="space-y-2">
                                <p className="text-xs text-sky-300">{article.reading_time_min} min de lecture</p>
                                <h2 className="text-xl font-medium">
                                    <Link href={`/blog/${article.slug}`} className="hover:underline">
                                        {article.title}
                                    </Link>
                                </h2>
                                <p className="text-sm text-slate-300">{article.excerpt}</p>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            )}
        </main>
    );
}