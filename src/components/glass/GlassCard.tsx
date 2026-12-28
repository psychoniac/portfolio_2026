import { cn } from "@/lib/utils";

type GlassCardProps = {
    children: React.ReactNode;
    className?: string;
};

export function GlassCard({ children, className }: GlassCardProps) {
    return (
        <div className={cn("glass-panel rounded-2xl p-6 transition", className)}>
            {children}
        </div>
    );
}