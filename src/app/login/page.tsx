"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { GlassCard } from "@/components/glass/GlassCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError(null);
        setLoading(true);

        const supabase = createClient();
        const { error: authError } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (authError) {
            setError("Identifiants invalides.");
            setLoading(false);
            return;
        }

        router.push("/admin");
        router.refresh();
    }

    return (
        <main className="mx-auto flex min-h-dvh max-w-md items-center px-6 py-16">
            <GlassCard className="w-full space-y-6 p-8">
                <div className="space-y-1">
                    <h1 className="text-2xl font-semibold">Espace éditeur</h1>
                    <p className="text-sm text-slate-300">
                        Connecte-toi pour publier des articles ou ajouter des œuvres.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="border-white/15 bg-white/5"
                    />
                    <Input
                        type="password"
                        placeholder="Mot de passe"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="border-white/15 bg-white/5"
                    />

                    {error && <p className="text-sm text-rose-400">{error}</p>}

                    <Button type="submit" disabled={loading} className="w-full">
                        {loading ? "Connexion..." : "Se connecter"}
                    </Button>
                </form>
            </GlassCard>
        </main>
    );
}