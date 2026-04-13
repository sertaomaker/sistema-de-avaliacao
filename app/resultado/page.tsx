"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Trophy } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Row = {
  nome_projeto: string;
  nome_responsavel: string;
  municipio: string;
  status_final: string;
};

export default function ResultadoPublicoPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [msg, setMsg] = useState("Carregando…");

  useEffect(() => {
    const supabase = createClient();
    void (async () => {
      const { data, error } = await supabase
        .from("resultados")
        .select("status_final, projetos(nome_projeto, nome_responsavel, municipio)")
        .in("status_final", ["SELECIONADO", "SUPLENTE"]);

      if (error) {
        setMsg(error.message);
        return;
      }
      const list: Row[] = (data ?? []).map((r) => {
        const p = r.projetos as unknown as { nome_projeto: string; nome_responsavel: string; municipio: string };
        return {
          nome_projeto: p.nome_projeto,
          nome_responsavel: p.nome_responsavel,
          municipio: p.municipio,
          status_final: r.status_final as string,
        };
      });
      list.sort((a, b) => a.nome_projeto.localeCompare(b.nome_projeto, "pt-BR"));
      setRows(list);
      setMsg(list.length ? "" : "Nenhum resultado público disponível ainda.");
    })();
  }, []);

  return (
    <div className="mesh-bg min-h-screen">
      <header className="border-b border-border/80 bg-card/80 shadow-soft backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:py-10">
          <div className="flex items-start gap-4">
            <span className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Trophy className="h-6 w-6" aria-hidden />
            </span>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary/80">Edital 45/2026</p>
              <h1 className="font-display text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                Resultado público
              </h1>
              <p className="mt-1 text-muted-foreground">Sertão Inovador — ordem alfabética por nome do projeto.</p>
            </div>
          </div>
          <Link href="/" className="text-sm font-medium text-primary underline-offset-4 hover:underline sm:shrink-0">
            ← Voltar ao início
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-10">
        {msg && <p className="mb-6 text-center text-sm text-muted-foreground">{msg}</p>}
        <Card className="overflow-hidden shadow-soft-lg">
          <CardHeader className="border-b border-border/60 bg-muted/20">
            <CardTitle className="font-display text-lg">Projetos</CardTitle>
            <CardDescription>Selecionados e suplentes publicados.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead>Projeto</TableHead>
                    <TableHead>Responsável</TableHead>
                    <TableHead>Município</TableHead>
                    <TableHead className="w-[140px]">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((r) => (
                    <TableRow key={r.nome_projeto + r.nome_responsavel}>
                      <TableCell className="font-medium">{r.nome_projeto}</TableCell>
                      <TableCell>{r.nome_responsavel}</TableCell>
                      <TableCell className="text-muted-foreground">{r.municipio}</TableCell>
                      <TableCell>
                        <span
                          className={
                            r.status_final === "SELECIONADO"
                              ? "inline-flex rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-800 dark:text-emerald-300"
                              : "inline-flex rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-900 dark:text-amber-200"
                          }
                        >
                          {r.status_final === "SELECIONADO" ? "Selecionado" : "Suplente"}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>

      <footer className="border-t border-border/80 py-6 text-center text-xs text-muted-foreground">
        Sertão Inovador — sistema de avaliação
      </footer>
    </div>
  );
}
