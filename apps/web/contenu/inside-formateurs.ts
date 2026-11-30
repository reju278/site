import { avecTag } from "./site";

/**
 * **`go.funnels.club/inside-formateurs`**, la page de préparation à l'appel
 * de démonstration, sur demande de Rémy le 30 novembre 2026 : la copie de
 * `www.funnels.club/inside-formateurs` (ClickFunnels), **à peu près telle
 * quelle**, au dessin de la confirmation de Course modèle. C'est là que mène
 * le bouton de la version B de la confirmation.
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
    "La plateforme de formation, le modèle de Funnels Club, des extraits de coaching et les histoires des membres accompagnés.",
} as const;

/** Les quatre ancres du haut, dans l'ordre de la page source. */
export const ancresInsideFormateurs = [
  { id: "programme", libelle: "Programme" },
  { id: "strategie", libelle: "Stratégie" },
  { id: "avis", libelle: "Avis" },
  { id: "coaching", libelle: "Coaching" },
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

/** Les trois témoignages courts, sous la vidéo, relevés sur la page source. */
export const temoignagesInsideFormateurs = [
  {
    nom: "Roland Buffet",
    metier: "Formateur dans le Bâtiment",
    citation:
      "C'est incroyable comme c'est mathématique [...]. Je suis épaté par leur capacité à accompagner",
    portrait: "/immersion/temoignage-roland-buffet.jpg",
  },
  {
    nom: "Valérie Di Falco",
    metier: "Psychologue clinicienne",
    citation: "C'est l'explosion, j'ai presque doublé mon nombre de client.",
    portrait: "/immersion/temoignage-valerie-di-falco.jpg",
  },
  {
    nom: "Christian Joyce",
    metier: "Formateur en société de nettoyage",
    citation:
      "Grâce à Rémy, j'ai pu réaliser plus de 160'000€ en commençant de zéro",
    portrait: "/immersion/temoignage-christian-joyce.jpg",
  },
] as const;

export const modeleInsideFormateurs = {
  titre: "Extrait de Formation : Présentation du modèle de Funnels Club",
  video: {
    id: "wgtwixbfof",
    titre: "Extrait de formation : le modèle de Funnels Club",
    secondes: 5189,
  },
  /* `docs.funnels.club` est à Rémy : sa balise de provenance, par `avecTag`
     (voir `contenu/immersion.ts`). Miro ne l'est pas. */
  fiche: {
    libelle: "Fiche Modèle de Funnels Club",
    action: "Cliquez ici pour accéder la fiche",
    href: avecTag("https://docs.funnels.club/modele"),
  },
  schema: {
    avant: "Pour accéder au schéma de la vidéo : ",
    lien: "Schéma",
    href: "https://miro.com/app/board/uXjVIXZgwNE=/",
  },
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
