"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Upload, Users, Link2, LineChart, Trophy, FileText, Scale, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

const items = [
  { href: "/admin", label: "Monitoramento", icon: LayoutDashboard },
  { href: "/admin/projetos", label: "Projetos", icon: LineChart },
  { href: "/admin/importar", label: "Importar CSV", icon: Upload },
  { href: "/admin/avaliadores", label: "Avaliadores", icon: Users },
  { href: "/admin/atribuicoes", label: "Atribuições", icon: Link2 },
  { href: "/admin/ranking", label: "Ranking / Resultado", icon: Trophy },
  { href: "/admin/recursos", label: "Recursos", icon: Scale },
  { href: "/admin/relatorios", label: "Relatórios", icon: FileText },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const supabase = createClient();

  return (
    <aside className="flex h-screen w-60 flex-col border-r border-border/80 bg-card/95 shadow-soft backdrop-blur-sm">
      <div className="border-b border-border/80 bg-muted/30 px-4 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
            SI
          </div>
          <div>
            <p className="font-display text-sm font-semibold leading-tight text-foreground">Coordenação</p>
            <p className="text-xs text-muted-foreground">Edital 45/2026</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">
        {items.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 rounded-r-lg border-l-2 border-transparent py-2.5 pl-3 pr-3 text-sm text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground",
              pathname === href && "border-primary bg-primary/10 font-medium text-foreground shadow-sm"
            )}
          >
            <Icon className="h-4 w-4 shrink-0 opacity-80" />
            {label}
          </Link>
        ))}
      </nav>
      <div className="border-t border-border/80 p-3">
        <Button
          variant="ghost"
          className="w-full justify-start gap-2"
          onClick={async () => {
            await supabase.auth.signOut();
            window.location.href = "/";
          }}
        >
          <LogOut className="h-4 w-4" />
          Sair
        </Button>
      </div>
    </aside>
  );
}
