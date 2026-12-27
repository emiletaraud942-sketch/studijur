"use client";

import { useState } from "react";
import Link from "next/link";
import { Arrow, Chevron } from "@/components/icons";
import QuestionCard from "@/components/QuestionEntrainementCard";
import { exercicesExam, formulesMethode, conseilHistoire, MATIERES_EXAM } from "@/lib/entrainement-exam";

export default function EntrainementTypeExamPage() {
  const [matiere, setMatiere] = useState<string>(MATIERES_EXAM[0].id);
  const [type, setType] = useState("Tous");
  const [i, setI] = useState(0);

  const deLaMatiere = exercicesExam.filter((e) => e.matiere === matiere);
  const types = ["Tous", ...Array.from(new Set(deLaMatiere.map((e) => e.type)))];
  const list = type === "Tous" ? deLaMatiere : deLaMatiere.filter((e) => e.type === type);
  const total = list.length;
  const q = list[Math.min(i, total - 1)];

  function choisirMatiere(id: string) { setMatiere(id); setType("Tous"); setI(0); }
  function choisirType(t: string) { setType(t); setI(0); }

  return (
    <div className="space-y-6">
      <div>
        <Link href="/entrainement" className="text-[13px] font-semibold" style={{ color: "var(--muted)" }}>← Entraînement intero</Link>
        <h1 className="serif mt-1.5 text-[28px] font-bold tracking-tight">Exercices type examen</h1>
        <p className="mt-1.5 text-[14.5px]" style={{ color: "var(--muted)" }}>
          Fiches d&apos;arrêt, syllogismes, questions de cours, analyses d&apos;extraits, cas pratiques et plans de
          dissertation. Rédige ta réponse, fais-la corriger par l&apos;IA, puis compare avec la réponse attendue.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {MATIERES_EXAM.map((m) => (
          <button key={m.id} onClick={() => choisirMatiere(m.id)}
            className="rounded-xl px-3 py-2 text-[13px] font-semibold transition-all"
            style={{
              background: matiere === m.id ? "var(--accent)" : "var(--surface-2)",
              color: matiere === m.id ? "var(--accent-ink)" : "var(--muted)",
            }}>
            {m.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {types.map((t) => (
          <button key={t} onClick={() => choisirType(t)}
            className="rounded-full px-3 py-1.5 text-[12.5px] font-semibold"
            style={{
              background: type === t ? "var(--accent-soft)" : "transparent",
              color: type === t ? "var(--accent-strong)" : "var(--muted)",
              border: "1px solid var(--line)",
            }}>
            {t}
          </button>
        ))}
      </div>

      {(matiere === "intro-droit" || matiere === "methodo") && (
        <details className="card p-4">
          <summary className="cursor-pointer text-[14px] font-semibold">Formules clés de méthode (syllogisme, fiche d&apos;arrêt…)</summary>
          <div className="mt-3 space-y-4">
            {formulesMethode.map((f) => (
              <div key={f.id}>
                <p className="text-[13.5px] font-semibold">{f.titre}</p>
                <p className="mt-1 whitespace-pre-line text-[13px] leading-relaxed" style={{ color: "var(--ink-2)" }}>{f.contenu}</p>
              </div>
            ))}
          </div>
        </details>
      )}

      {matiere === "histoire" && (
        <div className="rounded-2xl p-4" style={{ background: "var(--accent-soft)" }}>
          <p className="text-[13.5px] leading-relaxed" style={{ color: "var(--accent-strong)" }}>{conseilHistoire}</p>
        </div>
      )}

      <div className="text-[12.5px] tabular" style={{ color: "var(--muted)" }}>Exercice {i + 1} sur {total}</div>

      <QuestionCard key={q.id} q={q} rows={8} />

      <div className="grid grid-cols-2 gap-3">
        <button onClick={() => setI((n) => Math.max(0, n - 1))} disabled={i === 0}
          className="flex items-center justify-center gap-1.5 rounded-xl py-3.5 text-[14px] font-semibold transition-all active:scale-[0.98] disabled:opacity-40"
          style={{ background: "var(--surface-2)", color: "var(--ink)" }}>
          <Chevron className="h-4 w-4 rotate-180" /> Précédent
        </button>
        <button onClick={() => setI((n) => Math.min(total - 1, n + 1))} disabled={i >= total - 1}
          className="flex items-center justify-center gap-1.5 rounded-xl py-3.5 text-[14px] font-semibold transition-all active:scale-[0.98] disabled:opacity-40"
          style={{ background: "var(--accent)", color: "var(--accent-ink)" }}>
          Suivant <Arrow className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
