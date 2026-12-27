// Exercices au format des épreuves (fiche d'arrêt, syllogisme, questions de
// cours, analyse d'extrait, cas pratique, plan de dissertation…), construits à
// partir du corpus L1. Les arrêts et extraits sont fictifs et signalés comme tels.
import data from "./entrainement-exam.json";

export type ExerciceExam = {
  id: string;
  matiere: string;
  type: string;
  categorie: string;
  question: string;
  reponse: string;
};

export const exercicesExam: ExerciceExam[] = data.exercices;
export const formulesMethode: { id: string; titre: string; contenu: string }[] = data.formules;
export const conseilHistoire: string = data.conseilHistoire;

export const MATIERES_EXAM = [
  { id: "intro-droit", label: "Intro au droit" },
  { id: "constit", label: "Droit constitutionnel" },
  { id: "histoire", label: "Histoire du droit" },
  { id: "orga", label: "Organisation juridictionnelle" },
  { id: "methodo", label: "Méthodologie" },
] as const;
