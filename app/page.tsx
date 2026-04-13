import Link from "next/link";
import { ArrowRight, BarChart3, Shield, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="mesh-bg relative flex min-h-screen flex-col overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_hsl(var(--background))_70%)]" />
      <div className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 py-16 sm:px-10">
        <div className="mb-12 text-center sm:mb-16">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-primary/80">Edital 45/2026</p>
          <h1 className="font-display text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Sertão Inovador
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-balance text-base text-muted-foreground sm:text-lg">
            Avaliação e ranqueamento de projetos — acesso seguro para coordenação, avaliadores e consulta pública.
          </p>
        </div>

        <div className="mx-auto grid w-full max-w-3xl gap-4 sm:grid-cols-3">
          <Link
            href="/login?next=/admin"
            className="group flex flex-col rounded-xl border border-border/80 bg-card/80 p-5 shadow-soft backdrop-blur-sm transition hover:border-primary/25 hover:shadow-soft-lg"
          >
            <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <BarChart3 className="h-5 w-5" aria-hidden />
            </span>
            <span className="font-display text-base font-semibold text-foreground">Coordenação</span>
            <span className="mt-1 text-sm text-muted-foreground">Painel e indicadores</span>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
              Entrar
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
            </span>
          </Link>

          <Link
            href="/login?next=/avaliador"
            className="group flex flex-col rounded-xl border border-border/80 bg-card/80 p-5 shadow-soft backdrop-blur-sm transition hover:border-primary/25 hover:shadow-soft-lg"
          >
            <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 text-accent-foreground">
              <Shield className="h-5 w-5" aria-hidden />
            </span>
            <span className="font-display text-base font-semibold text-foreground">Avaliador</span>
            <span className="mt-1 text-sm text-muted-foreground">Suas atribuições</span>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
              Entrar
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
            </span>
          </Link>

          <Link
            href="/resultado"
            className="group flex flex-col rounded-xl border border-border/80 bg-card/80 p-5 shadow-soft backdrop-blur-sm transition hover:border-primary/25 hover:shadow-soft-lg"
          >
            <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
              <Trophy className="h-5 w-5" aria-hidden />
            </span>
            <span className="font-display text-base font-semibold text-foreground">Resultado</span>
            <span className="mt-1 text-sm text-muted-foreground">Consulta pública</span>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
              Ver lista
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
            </span>
          </Link>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg" className="min-w-[180px] shadow-soft">
            <Link href="/login?next=/admin">Painel coordenação</Link>
          </Button>
          <Button variant="secondary" asChild size="lg" className="min-w-[180px]">
            <Link href="/login?next=/avaliador">Área do avaliador</Link>
          </Button>
          <Button variant="outline" asChild size="lg" className="min-w-[180px] border-border/80 bg-background/50 backdrop-blur-sm">
            <Link href="/resultado">Resultado público</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
