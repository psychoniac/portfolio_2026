import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { GlassCard } from "@/components/glass/GlassCard";
import { Button } from "@/components/ui/button";
import { AdminForms } from "@/app/admin/AdminForms";
import { signOutAction } from "./actions";

export default async function AdminPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    return (
        <main className="mx-auto max-w-3xl space-y-6 px-6 py-16">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-semibold">Administration</h1>
                    <p className="text-sm text-slate-300">Connecté en tant que {user.email}</p>
                </div>
                <form action={signOutAction}>
                    <Button type="submit" variant="outline" size="sm" className="border-white/20 bg-white/5">
                        Déconnexion
                    </Button>
                </form>
            </div>

            <GlassCard className="p-6 md:p-8">
                <AdminForms />
            </GlassCard>
        </main>
    );
}