export type RevisionCCConfig = {
  id: string;
  label: string;
  // Au format ISO (YYYY-MM-DD), heure locale Paris implicite à minuit. `null`
  // tant que la date exacte n'est pas connue — jamais inventée : la page
  // affiche alors "date pas encore communiquée" plutôt qu'un compte à rebours
  // fantaisiste. Voir app/revision-cc/[matiere]/page.tsx.
  ccDate: string | null;
  lessonSlugs: string[];
  // Ids de la matière "dates" (lib/corpus/parts/dates.*.json) dont les
  // définitions (terme = date, texte = événement) composent la chronologie
  // interactive de cette page — réutilise un contenu déjà écrit, jamais une
  // nouvelle frise à produire. Absent ou vide : pas de section chronologie
  // plutôt qu'un rapprochement de dates mal assorti.
  chronologieLessonIds?: string[];
};

export const REVISION_CC: Record<string, RevisionCCConfig> = {
  "droit-public": {
    id: "droit-public",
    label: "Introduction historique au droit public",
    // Pas de date affichée : les CC varient d'une université à l'autre, voir
    // le commentaire sur `ccDate` plus haut — l'appli doit rester utile à
    // n'importe quel étudiant de L1, pas seulement à ceux dont le CC tombe à
    // cette date précise.
    ccDate: null,
    lessonSlugs: [
      "histoire-01", "histoire-02", "histoire-03", "histoire-04", "histoire-05", "histoire-06",
      "histoire-07", "histoire-08", "histoire-09", "histoire-10", "histoire-11", "histoire-12",
      "histoire-13", "histoire-14", "histoire-15", "histoire-16", "histoire-17", "histoire-18",
    ],
    // dates-01 à dates-06 et dates-16 à dates-22 : toute la frise "dates" (lib/corpus/parts/dates.*.json)
    // qui relève de l'histoire du droit public, de l'Antiquité au Code civil
    // et ses réformes contemporaines — aucune leçon de la matière "dates"
    // rattachable à ce CC ne doit rester hors de la frise.
    chronologieLessonIds: ["dates-01", "dates-02", "dates-03", "dates-04", "dates-05", "dates-06",
      "dates-16", "dates-17", "dates-18", "dates-19", "dates-20", "dates-21", "dates-22"],
  },
  constit: {
    id: "constit",
    label: "Droit constitutionnel",
    ccDate: null,
    lessonSlugs: [
      "constit-01", "constit-02", "constit-03", "constit-04",
      "constit-05", "constit-06", "constit-07", "constit-08",
      "constit-09", "constit-10", "constit-11", "constit-12", "constit-13",
      "constit-14", "constit-15", "constit-16", "constit-17",
      "constit-18", "constit-19", "constit-20", "constit-21", "constit-22", "constit-23", "constit-24", "constit-25",
    ],
    // dates-07 (droit constitutionnel), dates-08 (bloc de conventionnalité), dates-14 et dates-15 (élaboration des constitutions, régime américain)
    // et dates-12 (État, nation, décentralisation) : les leçons de la
    // matière "dates" qui relèvent du programme de constit (cinq avec dates-14 et dates-15).
    chronologieLessonIds: ["dates-07", "dates-08", "dates-12", "dates-14", "dates-15"],
  },
  "intro-generale": {
    id: "intro-generale",
    label: "Introduction générale au droit",
    ccDate: null,
    lessonSlugs: [
      "intro-01", "intro-02", "intro-03", "intro-04", "intro-05", "intro-06", "intro-07", "intro-08",
      "intro-09", "intro-10", "intro-11", "intro-12", "intro-13", "intro-14", "intro-15", "intro-16",
      "intro-17", "intro-18", "intro-19", "intro-20", "intro-21", "intro-22",
      "intro-23", "intro-24", "intro-25", "intro-26", "intro-27", "intro-28", "intro-29", "intro-30",
    ],
    // dates-11 (construction européenne) et dates-13 (sources du droit) :
    // les deux leçons "dates" qui relèvent de l'intro générale au droit.
    chronologieLessonIds: ["dates-11", "dates-13"],
  },
  orga: {
    id: "orga",
    label: "Organisation juridictionnelle",
    // Date du CC1 pas encore communiquée (26/10/2026) — jamais inventée, voir
    // le commentaire sur `ccDate` plus haut.
    ccDate: null,
    lessonSlugs: [
      "orga-01", "orga-02", "orga-03", "orga-04", "orga-05", "orga-06", "orga-07", "orga-08",
      "orga-09", "orga-10", "orga-11", "orga-12", "orga-13", "orga-14", "orga-15", "orga-16",
      "orga-17", "orga-18", "orga-19", "orga-20",
    ],
    // dates-09 (organisation juridictionnelle) et dates-10 (juridictions
    // internationales et européennes) : les deux leçons "dates" du programme
    // d'organisation juridictionnelle.
    chronologieLessonIds: ["dates-09", "dates-10"],
  },
};

// `rubrique` : segment de route sous /revision-cc/[matiere]/... vers lequel
// pointe l'étape (voir PlanDeBataille) — pour ne plus jamais répéter "lis la
// fiche" sans un moyen d'y aller en un tap depuis le plan lui-même. `null`
// pour l'étape quiz, qui n'a pas de route propre (le bouton "Lancer le quiz"
// du hub suffit, déjà sur la même page).
export type Etape = { seuil: number; titre: string; texte: string; rubrique: string | null };

// Seuils en jours restants avant le CC, du plus loin au plus proche —
// transforme le compte à rebours en programme concret plutôt qu'une date
// qu'on regarde passivement défiler. Utilisés par PlanDeBataille (page
// /revision-cc), ProchainCCBanner (bannière "J-" de l'accueil) et la cron de
// rappel push (contenu personnalisé de la notification).
export const ETAPES: Etape[] = [
  { seuil: 8, titre: "Fiche complète", texte: "Lis la fiche condensée, la chronologie et les schémas, leçon par leçon.", rubrique: "fiche" },
  { seuil: 4, titre: "Quiz complet", texte: "Fais le quiz en entier au moins une fois, sans regarder la fiche avant.", rubrique: null },
  { seuil: 2, titre: "Focus sur tes erreurs", texte: "Reprends la fiche à trous et uniquement les questions ratées au quiz.", rubrique: "trous" },
  { seuil: 0, titre: "Dernière ligne droite", texte: "Relis les plans de dissertation et les pièges classiques, pas de contenu nouveau.", rubrique: "pieges" },
];

export function joursAvant(ccDate: string): number {
  return Math.ceil((new Date(`${ccDate}T00:00:00+02:00`).getTime() - Date.now()) / 86400000);
}

export function etapeActuelle(jours: number): Etape | null {
  const i = ETAPES.findIndex((e) => jours >= e.seuil);
  return i === -1 ? null : ETAPES[i];
}

// Les CC à venir, triés par échéance — utilisé par ProchainCCBanner sur la
// page d'accueil. Fenêtre large (60 jours, pas 14) : le plan de bataille
// affiché avec donne déjà la bonne étape ("Fiche complète" tant qu'on est à
// J-8 ou plus), donc montrer le compte à rebours tôt encourage à s'y mettre
// avant la dernière semaine plutôt que de l'annoncer seulement quand il est
// presque trop tard (voir la stratégie de rétention du 2 octobre 2026).
// Tant qu'aucune date n'est connue, cette liste reste vide et aucun bandeau
// n'apparaît : pas de fausse urgence.
export function ccAVenir(dansLesJours = 60): RevisionCCConfig[] {
  const seuil = Date.now() + dansLesJours * 86400000;
  return Object.values(REVISION_CC)
    .filter((c) => c.ccDate && new Date(c.ccDate).getTime() <= seuil && new Date(c.ccDate).getTime() >= Date.now() - 86400000)
    .sort((a, b) => new Date(a.ccDate!).getTime() - new Date(b.ccDate!).getTime());
}

// Jours avant le CC le plus proche à partir d'aujourd'hui, ou -Infinity si
// aucune date n'est connue — brique commune à la durée de l'essai sans carte
// (trialDaysLeft, lib/state.tsx) et à celle de l'essai Stripe avec carte
// (app/api/checkout/route.ts) : les deux doivent s'arrêter au même moment,
// sans quoi renseigner sa carte plus tôt désavantagerait l'élève.
export function joursAvantProchainCC(): number {
  const prochainCC = ccAVenir()[0];
  return prochainCC?.ccDate ? joursAvant(prochainCC.ccDate) : -Infinity;
}
