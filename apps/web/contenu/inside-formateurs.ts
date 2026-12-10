/**
 * **`go.funnels.club/inside-formateurs`**, la page de préparation à l'appel
 * de démonstration, sur demande de Rémy le 30 novembre 2026 : la copie de
 * `www.funnels.club/inside-formateurs` (ClickFunnels), **à peu près telle
 * quelle**, au dessin de la confirmation de Course modèle. C'est là que mène
 * le bouton de la version B de la confirmation.
 *
 * **Depuis le 10 décembre 2026 (Rémy)**, l'extrait de formation (la vidéo du
 * modèle, sa fiche, son schéma) a laissé sa place à la FAQ en vidéo.
 *
 * **Les textes sont relevés au mot près** sur la page ClickFunnels le 30
 * novembre 2026, au vouvoiement comme elle. `/immersion`, une autre copie de
 * la même page, s'en est éloignée sur demande de Rémy (titre, points,
 * entretiens) : ses textes ne valent pas ici. Les portraits, affiches et
 * vidéos, eux, sont les mêmes fichiers.
 */

/** L'adresse de la page, écrite une fois : le bouton de la confirmation B y mène. */
export const CHEMIN_INSIDE_FORMATEURS = "/inside-formateurs";

export const identiteInsideFormateurs = {
  /* Le titre d'onglet de la page ClickFunnels. */
  titrePage: "Page d'immersion de Funnels Club : formation, accompagnement",
  description:
    "La plateforme de formation, les réponses en vidéo à vos questions, des extraits de coaching et les histoires des membres accompagnés.",
} as const;

/**
 * Les ancres du haut, **dans l'ordre de la page** (Rémy, 30 novembre
 * 2026) : la page source mettait Avis avant Coaching, que la page montre
 * pourtant d'abord.
 */
export const ancresInsideFormateurs = [
  { id: "programme", libelle: "Programme" },
  { id: "faq", libelle: "FAQ" },
  { id: "coaching", libelle: "Coaching" },
  { id: "avis", libelle: "Avis" },
] as const;

export const plateformeInsideFormateurs = {
  titre: "Présentation de la plateforme de formation",
  points: ["Votre espace privé", "Fiche de cours", "Groupe d'entraide"],
  video: {
    id: "xs24rsgnuy",
    titre: "Présentation de la plateforme de formation Funnels Club",
    secondes: 1581,
  },
} as const;

/**
 * **La FAQ en vidéo** (Rémy, 10 décembre 2026) : chaque question en toutes
 * lettres, sa réponse en vidéo juste dessous. Les vidéos du dossier Wistia
 * « Vidéo FAQ Funnels Club », **dans son ordre**, et la question est le nom de
 * la vidéo, au mot près.
 *
 * Une vidéo de plus : sa ligne ici, et sa miniature dans
 * `public/temoignages/<id>.jpg`, sans quoi `/affiches` ne la sert pas.
 */
export const faqInsideFormateurs = {
  titre: "Réponses aux questions les plus fréquentes",
  questions: [
    {
      id: "mykt37wz80",
      question: "Est-ce que ça fonctionnera pour moi ?",
      secondes: 174,
    },
    {
      id: "yeuiaqcu08",
      question: "Et si je suis « nul » en technique ?",
      secondes: 271,
    },
    {
      id: "tx6oo6dpnz",
      question: "Et si je n'y connais rien au marketing et en vente ?",
      secondes: 166,
    },
    {
      id: "3wdv1twxn1",
      question: "Et si je ne sais pas quoi vendre ?",
      secondes: 257,
    },
    {
      id: "abn2zo6ou4",
      question: "Et si je veux essayer par moi-même ?",
      secondes: 302,
    },
    {
      id: "m3wq2mui5f",
      question: "Et si mes clients n'ont pas les moyens ?",
      secondes: 323,
    },
    {
      id: "3n5gmsiods",
      question: "Je ne me sens pas légitime",
      secondes: 362,
    },
    {
      id: "lo1qkpcgfi",
      question: "Vais-je réussir à trouver mes clients en ligne ?",
      secondes: 337,
    },
    {
      id: "o4hjeqgqh3",
      question: "Et si je n'ai pas beaucoup de temps ?",
      secondes: 235,
    },
    {
      id: "5074qji42b",
      question: "Vais-je devoir investir beaucoup en publicité ?",
      secondes: 354,
    },
  ],
} as const;

export const coachingInsideFormateurs = {
  titre: "Extraits de Coaching Funnels Club",
  /* « actuelles » et « futures » en gras, comme sur la page source. */
  texte: [
    "Découvrez par vous-même, comment les coachings hebdomadaires répondront à toutes vos questions ",
    { gras: "actuelles" },
    " et ",
    { gras: "futures" },
    " pour développer votre business.",
  ],
  extraits: [
    {
      id: "zqgsozxa89",
      titre: "Sébastien partage ses résultats dans un coaching de groupe",
      secondes: 456,
    },
    {
      id: "5o8aqluqeg",
      titre: "Pascal et la construction de son offre",
      secondes: 537,
    },
  ],
} as const;

/**
 * Les entretiens, **les quatorze de la page source, dans son ordre**. On ne
 * nomme que les identifiants : nom et durée sont lus dans `temoignages`
 * (`site.ts`), comme sur `/immersion`.
 */
export const avisInsideFormateurs = {
  titre: "Nous les avons accompagnés à développer leur offre digitale",
  sousTitre: "Ils ont répondu à nos questions pour vous partager leurs histoires",
  entretiens: [
    "rgio4y4o8f",
    "j0vbkt570k",
    "f2ie1v99b8",
    "gcfo8miafe",
    "2vtsinplyx",
    "4lkp9f6lm4",
    "brvvtbkmfo",
    "vtfaka0m80",
    "abj3v8v8ek",
    "ive07co9xm",
    "tvy3jbhml9",
    "2xege6bt0u",
    "s3npr5izhy",
    "b5taio9plc",
  ],
} as const;
