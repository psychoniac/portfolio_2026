import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

export async function middleware(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Exécute sur toutes les routes sauf :
     * - _next/static (assets statiques)
     * - _next/image (optimisation next/image)
     * - favicon.ico, sitemap.xml, robots.txt
     * - fichiers images courants
     */
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif)$).*)",
  ],
};