import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { getArticleBySlug } from "@/lib/supabase/queries";
import { GlassCard } from "@/components/glass/GlassCard";
import { Badge } from "@/components/ui/badge";
import { MarkdownContent } from "@/components/blog/MarkdownContent";
import { ArticleJsonLd } from "@/components/blog/ArticleJsonLd";

export const revalidate = 3600;

type PageProps = {
    params: Promise<{ slug: string }>;
};

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://exemple.fr";
const AUTHOR_NAME = "Prénom Nom";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const article = await getArticleBySlug(slug);

    if (!article) {
        return {
            title: "Article introuvable",
            robots: { index: false, follow: false },
        };
    }

    const canonicalPath = `/blog/${article.slug}`;
    const ogImages = article.cover_url
        ? [{ url: article.cover_url, alt: article.title }]
        : [{ url: "/og-image.png", width: 1200, height: 630, alt: article.title }];

    return {
        title: article.title,
        description: article.excerpt,
        keywords: article.tags,
        alternates: {
            canonical: canonicalPath,
        },
        openGraph: {
            type: "article",
            locale: "fr_FR",
            url: `${SITE_URL}${canonicalPath}`,
            title: article.title,
            description: article.excerpt,
            publishedTime: article.published_at ?? article.created_at,
            modifiedTime: article.updated_at,
            tags: article.tags,
            images: ogImages,
        },
        twitter: {
            card: "summary_large_image",
            title: article.title,
            description: article.excerpt,
            images: ogImages.map((img) => img.url),
        },
    };
}

export default async function ArticlePage({ params }: PageProps) {
    const { slug } = await params;
    const article = await getArticleBySlug(slug);

    if (!article) {
        notFound();
    }

    const displayDate = new Intl.DateTimeFormat("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(new Date(article.published_at ?? article.created_at));

    return (
        <main className="mx-auto max-w-4xl space-y-8 px-6 py-16">
            <ArticleJsonLd
                article={article}
                siteUrl={SITE_URL}
                authorName={AUTHOR_NAME}
            />

            <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-white"
            >
                <ArrowLeft className="h-4 w-4" />
                Retour au journal
            </Link>

            <GlassCard className="space-y-6 p-7 md:p-12">
                <header className="space-y-4 border-b border-white/10 pb-8">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
                        <time dateTime={article.published_at ?? article.created_at}>
                            {displayDate}
                        </time>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1.5 text-sky-300">
                            <Clock className="h-3.5 w-3.5" />
                            {article.reading_time_min} min de lecture
                        </span>
                    </div>

                    <h1 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
                        {article.title}
                    </h1>

                    <p className="text-lg leading-relaxed text-slate-300">
                        {article.excerpt}
                    </p>

                    {article.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-1">
                            {article.tags.map((tag) => (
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
                </header>

                {article.cover_url && (
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10">
                        <Image
                            src={article.cover_url}
                            alt={article.title}
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 896px"
                            className="object-cover"
                        />
                    </div>
                )}

                <MarkdownContent content={article.content_mdx} />
            </GlassCard>
        </main>
    );
}