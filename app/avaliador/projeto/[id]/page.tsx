import { createServerSupabase } from "@/lib/supabase/server";
import { AvaliacaoForm } from "./avaliacao-form";

export default async function AvaliadorProjetoPage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { atribuicao?: string };
}) {
  const supabase = await createServerSupabase();
  const { data: projeto } = await supabase.from("projetos").select("*").eq("id", params.id).single();
  const atribId = searchParams.atribuicao;
  const { data: atrib } = atribId
    ? await supabase.from("atribuicoes").select("*").eq("id", atribId).single()
    : { data: null };

  const { data: exist } = atribId
    ? await supabase.from("avaliacoes").select("*").eq("atribuicao_id", atribId).maybeSingle()
    : { data: null };

  if (!projeto) return <p>Projeto não encontrado.</p>;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-balance text-2xl font-semibold tracking-tight sm:text-3xl">{projeto.nome_projeto}</h1>
        <p className="mt-2 text-muted-foreground">
          {projeto.nome_responsavel} — {projeto.municipio} — {projeto.fase}
        </p>
      </div>
      {projeto.url_video_pitch && (
        <div className="aspect-video w-full overflow-hidden rounded-xl border border-border/80 bg-black shadow-soft">
          <iframe title="pitch" className="h-full w-full" src={projeto.url_video_pitch} allowFullScreen />
        </div>
      )}
      <AvaliacaoForm
        projetoId={projeto.id}
        atribuicaoId={atrib?.id ?? ""}
        readOnly={!!exist || atrib?.status === "CONCLUIDA"}
        initial={exist ?? undefined}
      />
    </div>
  );
}
