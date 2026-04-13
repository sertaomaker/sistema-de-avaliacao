import { createServerSupabase } from "@/lib/supabase/server";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default async function AvaliadorHomePage() {
  const supabase = await createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const { data: av } = await supabase
    .from("avaliadores")
    .select("id")
    .ilike("email", (user?.email ?? "").trim().toLowerCase())
    .maybeSingle();

  if (!av) {
    return (
      <div className="rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
        Seu e-mail não está cadastrado como avaliador. Solicite inclusão à coordenação.
      </div>
    );
  }

  const { data: atribs } = await supabase
    .from("atribuicoes")
    .select("id, status, projeto_id, ordem")
    .eq("avaliador_id", av.id)
    .order("data_atribuicao", { ascending: false });

  const projetoIds = Array.from(new Set((atribs ?? []).map((a) => a.projeto_id)));
  const { data: projetos } = await supabase.from("projetos").select("id, nome_projeto, status").in("id", projetoIds);

  const mapP = new Map(projetos?.map((p) => [p.id, p]));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-tight">Meus projetos</h1>
        <p className="mt-1 text-muted-foreground">Apenas atribuições vinculadas ao seu e-mail.</p>
      </div>
      <Card>
        <CardHeader className="border-b border-border/60 pb-4">
          <CardTitle className="font-display text-lg">Atribuições</CardTitle>
          <CardDescription>Status da atribuição e do projeto; abra para avaliar.</CardDescription>
        </CardHeader>
        <CardContent className="p-0 sm:p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Projeto</TableHead>
                  <TableHead className="w-[72px]">Ordem</TableHead>
                  <TableHead>Status atribuição</TableHead>
                  <TableHead>Projeto (status)</TableHead>
                  <TableHead className="text-right">Ação</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(atribs ?? []).map((a) => {
                  const p = mapP.get(a.projeto_id);
                  return (
                    <TableRow key={a.id}>
                      <TableCell className="font-medium">{p?.nome_projeto ?? a.projeto_id}</TableCell>
                      <TableCell className="tabular-nums">{a.ordem}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="font-normal">
                          {a.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{p?.status}</TableCell>
                      <TableCell className="text-right">
                        <Button asChild size="sm">
                          <Link href={`/avaliador/projeto/${a.projeto_id}?atribuicao=${a.id}`}>Abrir</Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
