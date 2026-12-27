"use client";

import { useState } from "react";
import Link from "next/link";
import { Arrow, Chevron } from "@/components/icons";
import { introGeneraleEntrainement } from "@/lib/entrainement";
import QuestionCard from "@/components/QuestionEntrainementCard";
import CompteApresQuiz from "@/components/CompteApresQuiz";

const cc1Questions = introGeneraleEntrainement.filter((q) => q.categorie === "Entraînement CC1");
const reviserQuestions = introGeneraleEntrainement.filter((q) => q.categorie !== "Entraînement CC1");

type Onglet = "cc1" | "reviser";

export default function EntrainementIntroGeneralePage() {
  const [onglet, setOnglet] = useState<Onglet>("cc1");
  const [iCc1, setICc1] = useState(0);
  const [iReviser, setIReviser] = useState(0);

  const list = onglet === "cc1" ? cc1Questions : reviserQuestions;
  const i = onglet === "cc1" ? iCc1 : iReviser;
  const setI = onglet === "cc1" ? setICc1 : setIReviser;
  const total = list.length;
  const q = list[i];

  return (
    <div className="space-y-6">
      <div>
        <Link href="/entrainement" className="text-[13px] font-semibold" style={{ color: "var(--muted)" }}>← Entraînement intero</Link>
        <h1 className="serif mt-1.5 text-[28px] font-bold tracking-tight">Introduction générale au droit</h1>
        <p className="mt-1.5 text-[14.5px]" style={{ color: "var(--muted)" }}>
          Deux parcours séparés : l&apos;entraînement pour le CC1 d&apos;un côté, les questions de révision
          générale de l&apos;autre. Écris ta réponse si tu veux, fais-la corriger par l&apos;IA, puis révèle la
          réponse attendue.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-1.5 rounded-2xl p-1.5" style={{ background: "var(--surface-2)" }}>
        <button
          onClick={() => setOnglet("cc1")}
          className="rounded-xl py-2.5 text-[13.5px] font-semibold transition-all"
          style={{
            background: onglet === "cc1" ? "var(--accent)" : "transparent",
            color: onglet === "cc1" ? "var(--accent-ink)" : "var(--muted)",
          }}
        >
          Entraînement CC1
        </button>
        <button
          onClick={() => setOnglet("reviser")}
          className="rounded-xl py-2.5 text-[13.5px] font-semibold transition-all"
          style={{
            background: onglet === "reviser" ? "var(--accent)" : "transparent",
            color: onglet === "reviser" ? "var(--accent-ink)" : "var(--muted)",
          }}
        >
          Réviser
        </button>
      </div>

      {onglet === "cc1" ? (
        <div className="rounded-2xl p-4" style={{ background: "var(--accent-soft)" }}>
          <p className="text-[13.5px] leading-relaxed" style={{ color: "var(--accent-strong)" }}>
            <strong>Basées sur le sujet d&apos;entraînement distribué par le professeur</strong> pour le CC1
            (45 minutes, 5 questions notées sur 20). Ces 30 questions reprennent exactement
            les mêmes thèmes et le même type de question que celles de l&apos;épreuve — définitions et
            distinctions, question de compréhension, question de méthode : c&apos;est donc le même genre de
            question qui tombera à l&apos;examen.
          </p>
        </div>
      ) : (
        <p className="text-[13px]" style={{ color: "var(--muted)" }}>
          Vocabulaire des procès, questions de cours, méthodologie — pour réviser tout au long de l&apos;année,
          au-delà du seul CC1.
        </p>
      )}

      <div className="flex items-center justify-between text-[12.5px]" style={{ color: "var(--muted)" }}>
        <span className="tabular">Question {i + 1} sur {total}</span>
      </div>

      <QuestionCard key={q.id} q={q} />

      <div className="grid grid-cols-2 gap-3">
        <button onClick={() => setI((n) => Math.max(0, n - 1))} disabled={i === 0}
          className="flex items-center justify-center gap-1.5 rounded-xl py-3.5 text-[14px] font-semibold transition-all active:scale-[0.98] disabled:opacity-40"
          style={{ background: "var(--surface-2)", color: "var(--ink)" }}>
          <Chevron className="h-4 w-4 rotate-180" /> Précédent
        </button>
        <button onClick={() => setI((n) => Math.min(total - 1, n + 1))} disabled={i === total - 1}
          className="flex items-center justify-center gap-1.5 rounded-xl py-3.5 text-[14px] font-semibold transition-all active:scale-[0.98] disabled:opacity-40"
          style={{ background: "var(--accent)", color: "var(--accent-ink)" }}>
          Suivant <Arrow className="h-4 w-4" />
        </button>
      </div>

      {/* Dernière question du parcours : le moment où l'attention est la plus
          forte pour montrer ce que fait StudiJur au-delà de cet entraînement
          gratuit — pas avant, ça distrairait de la révision en cours. */}
      {i === total - 1 && <CompteApresQuiz />}
      {i === total - 1 && <DecouvrirStudiJur />}
    </div>
  );
}

function DecouvrirStudiJur() {
  return (
    <Link href="/presentation" className="rise flex items-start gap-3.5 rounded-2xl p-5 transition-transform hover:-translate-y-0.5"
      style={{ background: "var(--ink)" }}>
      <div className="min-w-0 flex-1">
        <span className="inline-block rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em]"
          style={{ background: "color-mix(in srgb, var(--paper) 18%, transparent)", color: "var(--paper)" }}>
          T&apos;as fini le parcours
        </span>
        <h3 className="mt-2 text-[16px] font-semibold" style={{ color: "var(--paper)" }}>
          Ce que tu viens de faire n&apos;est qu&apos;un aperçu
        </h3>
        <p className="mt-1.5 text-[13px] leading-relaxed" style={{ color: "color-mix(in srgb, var(--paper) 78%, transparent)" }}>
          StudiJur génère aussi des quiz, des flashcards et des cartes mentales depuis tes propres cours, avec
          une révision espacée qui te fait retenir pour de vrai. Deux minutes pour voir comment ça marche.
        </p>
        <span className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-bold" style={{ color: "var(--paper)" }}>
          Découvrir StudiJur <Arrow className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
