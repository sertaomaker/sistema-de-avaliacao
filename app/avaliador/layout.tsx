import Link from "next/link";
import { Button } from "@/components/ui/button";
import { createServerSupabase } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AvaliadorLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="mesh-bg min-h-screen">
      <header className="sticky top-0 z-10 border-b border-border/80 bg-card/80 shadow-soft backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground sm:flex">
              SI
            </div>
            <div className="min-w-0">
              <Link href="/avaliador" className="font-display truncate text-base font-semibold text-foreground hover:text-primary sm:text-lg">
                Área do avaliador
              </Link>
              <p className="truncate text-xs text-muted-foreground">Edital 45/2026</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="hidden max-w-[200px] truncate text-sm text-muted-foreground sm:inline" title={user?.email ?? undefined}>
              {user?.email}
            </span>
            <form action="/auth/signout" method="post">
              <Button variant="outline" size="sm" className="border-border/80 bg-background/50" asChild>
                <Link href="/login">Sair</Link>
              </Button>
            </form>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</div>
    </div>
  );
}
