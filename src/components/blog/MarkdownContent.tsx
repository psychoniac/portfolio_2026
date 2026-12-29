import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type MarkdownContentProps = {
    content: string;
};

export function MarkdownContent({ content }: MarkdownContentProps) {
    return (
        <div className="space-y-5 text-base leading-relaxed text-slate-200">
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                    h2: ({ children }) => (
                        <h2 className="mt-10 scroll-mt-24 text-2xl font-semibold tracking-tight text-white">
                            {children}
                        </h2>
                    ),
                    h3: ({ children }) => (
                        <h3 className="mt-8 scroll-mt-24 text-xl font-medium text-sky-100">
                            {children}
                        </h3>
                    ),
                    p: ({ children }) => <p className="leading-7 text-slate-200">{children}</p>,
                    ul: ({ children }) => (
                        <ul className="list-disc space-y-2 pl-6 text-slate-200">{children}</ul>
                    ),
                    ol: ({ children }) => (
                        <ol className="list-decimal space-y-2 pl-6 text-slate-200">{children}</ol>
                    ),
                    blockquote: ({ children }) => (
                        <blockquote className="rounded-r-xl border-l-2 border-sky-400/70 bg-white/5 px-5 py-3 italic text-slate-300">
                            {children}
                        </blockquote>
                    ),
                    a: ({ href, children }) => (
                        <a
                            href={href}
                            target={href?.startsWith("http") ? "_blank" : undefined}
                            rel={href?.startsWith("http") ? "noreferrer noopener" : undefined}
                            className="text-sky-300 underline decoration-sky-400/40 underline-offset-4 hover:text-sky-200"
                        >
                            {children}
                        </a>
                    ),
                    code: ({ className, children }) => {
                        const isBlock = Boolean(className?.includes("language-"));
                        if (!isBlock) {
                            return (
                                <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-sm text-sky-200">
                                    {children}
                                </code>
                            );
                        }
                        return (
                            <code className="block overflow-x-auto font-mono text-sm text-slate-100">
                                {children}
                            </code>
                        );
                    },
                    pre: ({ children }) => (
                        <pre className="glass-panel overflow-x-auto rounded-2xl p-4">
                            {children}
                        </pre>
                    ),
                }}
            >
                {content}
            </ReactMarkdown>
        </div>
    );
}