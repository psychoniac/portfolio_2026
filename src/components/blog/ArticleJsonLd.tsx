import type { Article } from "@/lib/supabase/types";

type ArticleJsonLdProps = {
    article: Article;
    siteUrl: string;
    authorName: string;
};

export function ArticleJsonLd({
    article,
    siteUrl,
    authorName,
}: ArticleJsonLdProps) {
    const articleUrl = `${siteUrl}/blog/${article.slug}`;
    const publishedDate = article.published_at ?? article.created_at;

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "@id": `${articleUrl}#article`,
        headline: article.title,
        description: article.excerpt,
        url: articleUrl,
        inLanguage: "fr-FR",
        datePublished: publishedDate,
        dateModified: article.updated_at,
        keywords: article.tags.join(", "),
        image: article.cover_url ? [article.cover_url] : [`${siteUrl}/og-image.png`],
        author: {
            "@type": "Person",
            name: authorName,
            url: siteUrl,
        },
        publisher: {
            "@type": "Person",
            name: authorName,
            url: siteUrl,
        },
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": articleUrl,
        },
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}