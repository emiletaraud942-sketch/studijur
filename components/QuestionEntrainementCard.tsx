"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tag, Button } from "@/components/ui";
import { inlineMarkup } from "@/lib/format";
import { useStudiJur, estPremium, entrainementCorrectionCapReached, ENTRAINEMENT_CORRECTION_LIMIT, supabaseConfigured } from "@/lib/state";
import { authFetchHeaders } from "@/lib/supabase";
import { connexionHref } from "@/lib/nav";
import type { EntrainementFeedback } from "@/lib/types";
import MentionCorrectionIA from "@/components/MentionCorrectionIA";

type Carte = { id: string; categorie: string; question: string; reponse: string };

export default function QuestionCard({ q, rows = 3 }: { q: Carte; rows?: number }) {
  const pathname = usePathname();
  const { state, update, signedInAs } = useStudiJur();
  const [reponse, setReponse] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [correctionState, setCorrectionState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [feedback, setFeedback] = useState<EntrainementFeedback | null>(null);
  const [error, setError] = useState("");

  const capReached = entrainementCorrectionCapReached(state);
  const connexionRequise = supabaseConfigured && !signedInAs;
  const restantes = Math.max(0, ENTRAINEMENT_CORRECTION_LIMIT - (state.entrainementCorrectionsUsed ?? 0));
  const wordCount = reponse.trim() ? reponse.trim().split(/\s+/).filter(Boolean).length : 0;
  const abonne = estPremium(state);

  async function corriger() {
    setCorrectionState("loading");
    setError("");
    try {
      const res = await fetch("/api/entrainement-correction", {
        method: "POST",
        headers: { "content-type": "application/json", ...(await authFetchHeaders()) },
        body: JSON.stringify({ question: q.question, reponseAttendue: q.reponse, reponseEtudiant: reponse }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCorrectionState("error");
        setError(data.error ?? "La correction a échoué.");
        return;
      }
      setFeedback(data.feedback);
      setCorrectionState("done");
      update((d) => { d.entrainementCorrectionsUsed = (d.entrainementCorrectionsUsed ?? 0) + 1; });
    } catch {
      setCorrectionState("error");
      setError("Le serveur n'a pas répondu. Réessaie dans un instant.");
    }
  }

  const verdictColor = feedback?.verdict === "correct" ? "good" : feedback?.verdict === "partiel" ? "gold" : "bad";
  const verdictLabel = feedback?.verdict === "correct" ? "Correct" : feedback?.verdict === "partiel" ? "Partiellement correct" : "À revoir";

  return (
    <div className="card pop p-5">
      <Tag>{q.categorie}</Tag>
      <p className={`mt-2 whitespace-pre-line leading-snug ${q.question.length > 240 ? "text-[15px] leading-relaxed" : "text-[16.5px] font-semibold"}`}>{q.question}</p>

      <textarea
        value={reponse}
        onChange={(e) => setReponse(e.target.value)}
        rows={rows}
        placeholder="Réponds de tête, si tu veux (facultatif)…"
        className="mt-3 w-full resize-y rounded-xl border p-3 text-[14px] leading-relaxed outline-none focus:ring-2"
        style={{ background: "var(--surface-2)", borderColor: "var(--line)", color: "var(--ink)" }}
      />

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button onClick={() => setRevealed((v) => !v)}
          className="rounded-xl px-3.5 py-2 text-[13px] font-semibold active:scale-[0.98]"
          style={{ background: revealed ? "var(--accent)" : "var(--accent-soft)", color: revealed ? "var(--accent-ink)" : "var(--accent-strong)" }}>
          {revealed ? "Masquer la réponse" : "Montrer la réponse"}
        </button>

        {connexionRequise ? (
          <Link href={connexionHref(pathname)}
            className="rounded-xl px-3.5 py-2 text-[13px] font-semibold"
            style={{ background: "var(--gold-soft)", color: "var(--gold)" }}>
            Se connecter pour corriger par l&apos;IA
          </Link>
        ) : !capReached ? (
          <Button onClick={corriger} disabled={wordCount < 3 || correctionState === "loading"} variant="soft" size="sm">
            {correctionState === "loading" ? "Correction…" : "Faire corriger par l'IA"}
          </Button>
        ) : (
          <Link href="/abonnement"
            className="rounded-xl px-3.5 py-2 text-[13px] font-semibold"
            style={{ background: "var(--gold-soft)", color: "var(--gold)" }}>
            Corrections IA épuisées — voir les formules
          </Link>
        )}
      </div>

      {!abonne && !capReached && (
        <p className="mt-1.5 text-[11.5px]" style={{ color: "var(--muted)" }}>
          {restantes} correction{restantes > 1 ? "s" : ""} IA gratuite{restantes > 1 ? "s" : ""} restante{restantes > 1 ? "s" : ""}
        </p>
      )}

      {correctionState === "error" && (
        <p className="mt-2 text-[13px]" style={{ color: "var(--bad)" }}>{error}</p>
      )}

      {correctionState === "done" && feedback && (
        <div className="mt-3 rounded-xl p-3" style={{ background: `var(--${verdictColor}-soft)` }}>
          <div className="text-[11px] font-bold uppercase tracking-wide" style={{ color: `var(--${verdictColor})` }}>
            {verdictLabel}
          </div>
          <p className="mt-1 text-[13.5px] leading-relaxed" style={{ color: "var(--ink-2)" }}>{feedback.commentaire}</p>
          <div className="mt-2"><MentionCorrectionIA /></div>
        </div>
      )}

      {revealed && (
        <div className="mt-3 border-t pt-3" style={{ borderColor: "var(--line)" }}>
          <p className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--muted)" }}>Réponse attendue</p>
          <p className="mt-1 whitespace-pre-line text-[14px] leading-relaxed" style={{ color: "var(--ink-2)" }}
            dangerouslySetInnerHTML={{ __html: inlineMarkup(q.reponse) }} />
        </div>
      )}
    </div>
  );
}
