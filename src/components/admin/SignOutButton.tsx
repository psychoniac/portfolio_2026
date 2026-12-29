"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

export function SignOutButton() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    async function handleSignOut() {
        setLoading(true);
        const supabase = createClient();

        await supabase.auth.signOut();

        router.push("/login");
        router.refresh();
    }

    return (
        <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleSignOut}
            disabled={loading}
            className="border-white/20 bg-white/5 text-slate-100 hover:bg-white/10"
        >
            <LogOut className="mr-2 h-4 w-4" />
            {loading ? "Déconnexion..." : "Déconnexion"}
        </Button>
    );
}