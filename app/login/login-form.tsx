"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

export function LoginForm() {
  const search = useSearchParams();
  const next = search.get("next") || "/avaliador";
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function magicLink() {
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
      },
    });
    setLoading(false);
    if (error) toast.error(error.message);
    else toast.success("Verifique seu e-mail para o link de acesso.");
  }

  async function passwordLogin() {
    setLoading(true);
    const supabase = createClient();
    const password = (document.getElementById("password") as HTMLInputElement)?.value ?? "";
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    const { data: profile } = await supabase.from("profiles").select("role").eq("id", data.user.id).single();
    const dest = profile?.role === "COORDENADOR" ? "/admin" : next;
    window.location.href = dest;
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-primary p-10 text-primary-foreground lg:flex">
        <div
          className="pointer-events-none absolute inset-0 opacity-90"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 80% 60% at 20% 20%, hsl(42 40% 97% / 0.12), transparent), radial-gradient(ellipse 60% 50% at 80% 80%, hsl(32 88% 48% / 0.15), transparent)",
          }}
        />
        <div className="relative">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground/70">Edital 45/2026</p>
          <h2 className="font-display mt-4 max-w-md text-3xl font-semibold leading-tight tracking-tight">
            Sertão Inovador
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-primary-foreground/85">
            Acesse com magic link ou senha. O painel depende do seu perfil (coordenação ou avaliador).
          </p>
        </div>
        <div className="relative flex items-center gap-2 text-sm text-primary-foreground/75">
          <Sparkles className="h-4 w-4 shrink-0" aria-hidden />
          <span>Ambiente seguro para avaliação de projetos.</span>
        </div>
      </div>

      <div className="mesh-bg flex items-center justify-center p-4 sm:p-8">
        <Card className="w-full max-w-md border-border/80 shadow-soft-lg">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle className="font-display text-2xl">Entrar</CardTitle>
            <CardDescription>Edital 45/2026 — use o e-mail cadastrado no sistema.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="h-11 bg-background/80"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Senha (opcional)</Label>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                className="h-11 bg-background/80"
              />
            </div>
            <Button className="h-11 w-full" disabled={loading || !email} onClick={magicLink}>
              Enviar magic link
            </Button>
            <Button variant="secondary" className="h-11 w-full" disabled={loading || !email} onClick={passwordLogin}>
              Entrar com senha
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              <Link href="/resultado" className="font-medium text-primary underline-offset-4 hover:underline">
                Resultado público
              </Link>
              {" · "}
              <Link href="/" className="underline-offset-4 hover:underline">
                Início
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
