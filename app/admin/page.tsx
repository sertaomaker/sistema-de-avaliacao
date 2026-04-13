import { createServerSupabase } from "@/lib/supabase/server";
import { BarChart3, CheckCircle2, Clock3, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function AdminDashboardPage() {
  const supabase = await createServerSupabase();

  const { count: total } = await supabase.from("projetos").select("*", { count: "exact", head: true });
  const { count: desc } = await supabase
    .from("projetos")
    .select("*", { count: "exact", head: true })
    .eq("status", "DESCLASSIFICADO");
  const { count: aval } = await supabase.from("projetos").select("*", { count: "exact", head: true }).eq("status", "AVALIADO");
  const { count: em } = await supabase
    .from("projetos")
    .select("*", { count: "exact", head: true })
    .eq("status", "EM_AVALIACAO");
  const { count: ag3 } = await supabase
    .from("projetos")
    .select("*", { count: "exact", head: true })
    .eq("status", "AGUARDANDO_3O_AVALIADOR");

  const { data: pends } = await supabase
    .from("atribuicoes")
    .select("avaliador_id")
    .in("status", ["PENDENTE", "EM_ANDAMENTO"]);

  const pendPorAval = new Map<string, number>();
  for (const p of pends ?? []) {
    pendPorAval.set(p.avaliador_id, (pendPorAval.get(p.avaliador_id) ?? 0) + 1);
  }

  const eleg = Math.max(0, (total ?? 0) - (desc ?? 0));
  const pct = eleg > 0 ? Math.round(((aval ?? 0) / eleg) * 100) : 0;

  return (
    <div className="space-y-8 p-6 md:p-8">
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-tight">Monitoramento</h1>
        <p className="mt-1 text-muted-foreground">Indicadores gerais da avaliação</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="transition-shadow hover:shadow-soft-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Inscritos</CardTitle>
            <span className="rounded-md bg-primary/10 p-2 text-primary">
              <BarChart3 className="h-4 w-4" aria-hidden />
            </span>
          </CardHeader>
          <CardContent>
            <p className="font-display text-3xl font-semibold tabular-nums">{total ?? 0}</p>
          </CardContent>
        </Card>
        <Card className="transition-shadow hover:shadow-soft-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Desclassificados</CardTitle>
            <span className="rounded-md bg-destructive/10 p-2 text-destructive">
              <XCircle className="h-4 w-4" aria-hidden />
            </span>
          </CardHeader>
          <CardContent>
            <p className="font-display text-3xl font-semibold tabular-nums">{desc ?? 0}</p>
          </CardContent>
        </Card>
        <Card className="transition-shadow hover:shadow-soft-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avaliados</CardTitle>
            <span className="rounded-md bg-emerald-500/10 p-2 text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" aria-hidden />
            </span>
          </CardHeader>
          <CardContent>
            <p className="font-display text-3xl font-semibold tabular-nums">{aval ?? 0}</p>
          </CardContent>
        </Card>
        <Card className="transition-shadow hover:shadow-soft-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Em avaliação</CardTitle>
            <span className="rounded-md bg-amber-500/10 p-2 text-amber-700 dark:text-amber-400">
              <Clock3 className="h-4 w-4" aria-hidden />
            </span>
          </CardHeader>
          <CardContent>
            <p className="font-display text-3xl font-semibold tabular-nums">{em ?? 0}</p>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-display text-lg">Progresso estimado</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-3 w-full overflow-hidden rounded-full bg-muted shadow-inner">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all"
              style={{ width: `${Math.min(100, pct)}%` }}
            />
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            {pct}% dos elegíveis com ciclo encerrado (aproximação por status “Avaliado”).
          </p>
        </CardContent>
      </Card>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-display text-lg">Aguardando 3º avaliador</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-bold">{ag3 ?? 0}</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-display text-lg">Avaliadores com pendências</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm text-muted-foreground">
              {Array.from(pendPorAval.entries())
                .slice(0, 8)
                .map(([id, n]) => (
                <li key={id}>
                  {id.slice(0, 8)}… — {n} pendência(s)
                </li>
              ))}
              {pendPorAval.size === 0 && <li>Nenhuma pendência registrada.</li>}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
