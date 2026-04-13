import PDFDocument from "pdfkit";
import type { SupabaseClient } from "@supabase/supabase-js";

function docHeader(doc: InstanceType<typeof PDFDocument>, titulo: string) {
  doc
    .save()
    .rect(40, 40, doc.page.width - 80, 64)
    .fill("#0b3a7e")
    .restore();
  doc.fillColor("#ffffff").fontSize(17).text("Sertão Inovador — Edital 45/2026", 50, 56, { align: "center" });
  doc.fillColor("#d7e7ff").fontSize(11).text(titulo, 50, 79, { align: "center" });
  doc.fillColor("#0f172a");
  doc.y = 120;
}

export async function gerarRelatorioPDFBuffer(
  supabase: SupabaseClient,
  tipo: "PRELIMINAR" | "FINAL"
): Promise<Buffer> {
  const { data: rows } = await supabase
    .from("resultados")
    .select("*, projetos(*)")
    .order("nota_final", { ascending: false });

  const list = [...(rows ?? [])].sort((a, b) => {
    const na = (a.projetos as { nome_projeto: string })?.nome_projeto ?? "";
    const nb = (b.projetos as { nome_projeto: string })?.nome_projeto ?? "";
    return na.localeCompare(nb, "pt-BR");
  });

  const chunks: Buffer[] = [];
  const doc = new PDFDocument({ margin: 50 });
  doc.on("data", (c) => chunks.push(c));
  const done = new Promise<Buffer>((resolve) => {
    doc.on("end", () => resolve(Buffer.concat(chunks)));
  });

  docHeader(
    doc,
    tipo === "FINAL" ? "Resultado final (ordem alfabética)" : "Resultado preliminar (ordem alfabética)"
  );

  const tableX = 50;
  const tableWidth = doc.page.width - 100;
  const columns = [tableWidth * 0.31, tableWidth * 0.23, tableWidth * 0.18, tableWidth * 0.11, tableWidth * 0.17];
  const rowHeight = 24;

  const drawHeaderRow = () => {
    doc.save().rect(tableX, doc.y, tableWidth, rowHeight).fill("#e7f0ff").restore();
    let x = tableX + 6;
    const labels = ["Projeto", "Responsável", "Município", "Nota", "Status"];
    doc.fillColor("#0b3a7e").fontSize(9).font("Helvetica-Bold");
    for (let i = 0; i < labels.length; i += 1) {
      doc.text(labels[i], x, doc.y + 8, { width: columns[i] - 12, align: i === 3 ? "right" : "left" });
      x += columns[i];
    }
    doc.font("Helvetica").fillColor("#0f172a");
    doc.moveDown();
  };

  drawHeaderRow();

  for (let i = 0; i < list.length; i += 1) {
    const r = list[i];
    const p = r.projetos as {
      nome_projeto: string;
      nome_responsavel: string;
      municipio: string;
    };
    if (doc.y > doc.page.height - 70) {
      doc.addPage();
      doc.y = 56;
      drawHeaderRow();
    }

    const y = doc.y;
    if (i % 2 === 0) doc.save().rect(tableX, y, tableWidth, rowHeight).fill("#f8fbff").restore();
    doc.save().rect(tableX, y, tableWidth, rowHeight).lineWidth(0.5).stroke("#d3deef").restore();

    let x = tableX + 6;
    const cells = [
      p?.nome_projeto ?? "—",
      p?.nome_responsavel ?? "—",
      p?.municipio ?? "—",
      Number(r.nota_final).toFixed(2),
      r.status_final ?? "—",
    ];
    for (let c = 0; c < cells.length; c += 1) {
      doc.text(String(cells[c]), x, y + 7, {
        width: columns[c] - 12,
        ellipsis: true,
        align: c === 3 ? "right" : "left",
      });
      x += columns[c];
    }
    doc.y = y + rowHeight;
  }

  doc.moveDown(0.8);
  doc.fontSize(9).fillColor("#475569").text(`Total de registros: ${list.length}`, tableX);

  doc.end();
  return done;
}

export async function gerarParecerProjetoPDFBuffer(
  supabase: SupabaseClient,
  projetoId: string
): Promise<Buffer> {
  const { data: p } = await supabase.from("projetos").select("*").eq("id", projetoId).single();
  const { data: res } = await supabase.from("resultados").select("*").eq("projeto_id", projetoId).maybeSingle();
  const { data: atribs } = await supabase.from("atribuicoes").select("id").eq("projeto_id", projetoId);
  const ids = atribs?.map((a) => a.id) ?? [];
  const { data: avs } = await supabase.from("avaliacoes").select("*").in("atribuicao_id", ids);

  const chunks: Buffer[] = [];
  const doc = new PDFDocument({ margin: 50 });
  doc.on("data", (c) => chunks.push(c));
  const done = new Promise<Buffer>((resolve) => {
    doc.on("end", () => resolve(Buffer.concat(chunks)));
  });

  docHeader(doc, "Parecer consolidado (dados da avaliação)");
  doc.fontSize(11);
  if (p) {
    doc.save().roundedRect(50, doc.y, doc.page.width - 100, 94, 8).fill("#f8fbff").restore();
    doc.fillColor("#0f172a").font("Helvetica-Bold").text("Dados do projeto", 62, doc.y + 10);
    doc.font("Helvetica").text(`Projeto: ${p.nome_projeto}`, 62, doc.y + 32);
    doc.text(`Responsável: ${p.nome_responsavel}`, 62, doc.y + 50);
    doc.text(`Município: ${p.municipio}`, 62, doc.y + 68);
    doc.y += 104;
  }
  if (res) {
    doc.save().roundedRect(50, doc.y, doc.page.width - 100, 80, 8).fill("#eef6ff").restore();
    doc.fillColor("#0f172a").font("Helvetica-Bold").text("Consolidação", 62, doc.y + 10);
    doc.font("Helvetica").text(`Nota final: ${Number(res.nota_final).toFixed(2)}`, 62, doc.y + 32);
    doc.text(`Status: ${res.status_final}`, 62, doc.y + 48);
    doc.text(`Posição geral: ${res.posicao_geral ?? "—"}`, 320, doc.y + 32);
    doc.y += 90;
    doc.moveDown();
  }
  doc.fillColor("#0b3a7e").font("Helvetica-Bold").fontSize(10).text("Síntese das notas por critério");
  doc.fillColor("#0f172a").font("Helvetica");
  if (res) {
    doc.text(`Equipe: ${res.media_equipe} | Mercado: ${res.media_mercado} | Produto: ${res.media_produto} | Tecnologia: ${res.media_tecnologia}`);
  }
  doc.moveDown();
  doc.font("Helvetica-Bold").text(`Quantidade de avaliações consolidadas: ${avs?.length ?? 0}`);
  doc.end();
  return done;
}
