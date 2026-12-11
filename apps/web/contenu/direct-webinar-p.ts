import {
  optinCourseModele,
  optinCourseModeleB,
  videoCourseModele,
  type Segment,
} from "@/contenu/course-modele";
import type { TunnelInscription } from "@/lib/tunnel-inscription";
import type { Metadata } from "next";

/**
 * **Direct Webinar (P)**, servi sur `go.funnels.club/inscription`, sur
 * demande de Rémy le 2 décembre 2026 : **la copie de Direct Webinar (N)**
 * (`contenu/course-modele.ts`), mêmes pages, même fenêtre d'inscription,
 * mêmes mesures, avec trois différences :
 *
 * - **la vidéo** : celle de `funnels.club/vsl-2025`, « DIRECT VSL - MOTION
 *   GRAPHICS » chez Wistia (`di3bzcmi50`), celle de `/video-vsl` ;
 * - **un test A/B/C de l'opt-in** : les deux versions de N (A et B, textes
 *   et dessin), plus une version C au dessin de la B avec le texte et
 *   l'image de `funnels.club/course-2026` ;
 * - **sa séquence e-mail** : « Direct Webinar (P) : séquence email (5
 *   jours) » (workflow `ZxXNpp`), la copie de celle de N, ses liens vers
 *   les pages de P, lancée par le tag « Inscription (P) ».
 *
 * La prise d'appel est celle de N, préremplie, avec son propre formulaire
 * (« Candidature Funnels Club (P) », 11 décembre 2026), sans test ; **la
 * page de préparation est celle de N**, la confirmation sa copie
 * (`/thanks/p`) ;
 * là où Calendly renvoie pour tout l'événement. Elles reconnaissent le
 * tunnel d'où vient la réservation par le cookie de la prise d'appel
 * (`lib/tunnel-appel.ts`) et comptent sous P.
 *
 * Dans le CRM, le tunnel `direct-webinar-p` (`funnels.ts`, dépôt
 * `Funnels-Club`) : une étape de plus se déclare là-bas aussi.
 */

/** Le tunnel dans le CRM : `TUNNELS`, `ETAPES_MESUREES`, `/<id>/optin`. */
export const TUNNEL_P = "direct-webinar-p";

/** La racine du tunnel, celle que portent les publicités (Rémy). */
export const RACINE_P = "/inscription";

/** Le cookie qui garde à un visiteur sa version de l'opt-in (test A/B/C). */
export const COOKIE_VERSION_OPTIN_P = "dwp-version";

/**
 * Le parcours. **`/inscription` répartit** entre les trois versions de
 * l'opt-in, dont les adresses sont des codes tirés au hasard : on ne
 * devine pas l'une depuis l'autre. « vsl » est dans l'adresse de la vidéo,
 * « appel » dans celle de la prise d'appel, sur demande de Rémy.
 */
export const CHEMINS_P = {
  optin: RACINE_P,
  optinA: `${RACINE_P}/wimot`,
  optinB: `${RACINE_P}/6dn9h`,
  optinC: `${RACINE_P}/6otdb`,
  video: `${RACINE_P}/vsl`,
  /* **La même vidéo, à l'adresse des e-mails** : sans « vsl », sur demande
     de Rémy le 2 décembre 2026. Une page, pas une redirection. */
  formation: `${RACINE_P}/formation`,
  appel: `${RACINE_P}/appel`,
  /* **Sa confirmation à elle** (Rémy, 11 décembre 2026) : la copie de
     celle de N. P partageait jusque-là `/course-modele/thanks`. */
  thanks: "/thanks/p",
} as const;

/**
 * **La part du trafic de chaque version de l'opt-in**, un tiers chacune au
 * lancement, **tout sur la B** depuis le 11 décembre 2026 (Rémy) : la page
 * de N, qui fait le mieux sur les deux tunnels réunis. Une version à 0
 * n'est plus servie, même à qui l'avait déjà vue (`lib/test-ab.ts`).
 * **Le CRM affiche la même** (`part` des `variantes`,
 * `funnels.ts`, en pour cent) : une part changée ici se change là-bas.
 */
export const PARTS_OPTIN_P = { a: 0, b: 1, c: 0 } as const;

/**
 * Le tag ClickFunnels posé à l'inscription : **« Inscription (P) »**, jaune
 * comme celui de N, créé par l'API le 2 décembre 2026. **C'est lui qui
 * déclenche la séquence** « Direct Webinar (P) : séquence email (5 jours) »
 * (workflow `ZxXNpp`), la copie de celle de N (CM1 à CM5 et le mail de
 * setting), ses liens vers `/inscription/vsl` et `/inscription/appel`.
 *
 * **Pas « inscription vsl »** : il lançait la « Séquence email (S) API
 * V2.0 », dont les e-mails mènent aux pages ClickFunnels de l'autre tunnel
 * (Rémy, le même jour).
 */
export const TAGS_P = [{ id: 485787, nom: "Inscription (P)" }] as const;

/**
 * **Le tag posé côté Hyros par son script** : `!direct-webinar-p` (Rémy, 2
 * décembre 2026). `!course-2026`, le nom de la page ClickFunnels dont P
 * reprend la version C, ne s'accrochait à aucun inscrit ; le nouveau
 * s'accroche (vérifié le même jour sur un lead de test).
 */
export const TAG_HYROS_P = "!direct-webinar-p";

/** Les champs personnalisés du contact ClickFunnels, créés au premier envoi. */
export const CHAMPS_CLICKFUNNELS_P = {
  situation: "direct_webinar_p_situation",
  ca: "direct_webinar_p_ca",
} as const;

/** La vidéo, `/inscription/vsl` : celle de `funnels.club/vsl-2025`. */
export const videoP = {
  ...videoCourseModele,
  /* La durée de son événement Calendly (`appelCourseModele.calendlyP`),
     30 min depuis le 11 décembre 2026, comme N : elles changent
     ensemble. */
  appel: [
    "Postulez maintenant pour un appel gratuit de 30 min afin de savoir si vous êtes admissible au programme et au coaching ",
    { gras: "“Funnels Club”" },
  ] as Segment[],
  video: {
    id: "di3bzcmi50",
    titre: "La formation gratuite Funnels Club",
    secondes: 981,
    /* La copie de l'affiche, que `app/affiches` relaie depuis Wistia. */
    affiche: "/temoignages/di3bzcmi50.jpg",
    /* Le bleu des boutons du tunnel, comme la VSL de N. */
    couleur: "438bf7",
  },
};

/**
 * Ce que la fenêtre d'inscription doit savoir du tunnel (voir
 * `FenetreCourseModele`) : où envoyer l'inscription, où aller ensuite,
 * quelle vidéo précharger.
 */
export const INSCRIPTION_P: TunnelInscription = {
  cle: TUNNEL_P,
  apres: CHEMINS_P.video,
  hyros: [TAG_HYROS_P],
  video: { id: videoP.video.id, couleur: videoP.video.couleur },
};

/** Le titre d'onglet et la description de l'opt-in : ceux de N. */
export const optinP = {
  titrePage: optinCourseModele.titrePage,
  description: optinCourseModele.description,
};

/** Un morceau de titre : du texte, du gras, ou du souligné. */
export type SegmentC = Segment | { souligne: string };

/**
 * **La version C de l'opt-in** (`/inscription/6otdb`), sur demande de Rémy
 * le 2 décembre 2026 : **le dessin de la version B de N**, avec **le texte
 * et l'image de `funnels.club/course-2026`, à l'identique**, relevés le même
 * jour (gras et souligné compris). L'image est celle de la page, un lecteur
 * vidéo dessiné (bouton lecture, son, barre) : elle porte déjà ce que la B
 * pose par-dessus sa photo, rien ne s'y ajoute.
 */
export const optinP_C = {
  titre: [
    "Nous allons mettre en place le ",
    { gras: "parfait tunnel de vente" },
    " pour ",
    { gras: "attirer" },
    " des ",
    { souligne: "clients qualifiés" },
    " à vous et vendre votre ",
    { gras: "offre digitale*" },
    " (même si vous ne l'avez pas encore créée)",
  ] as SegmentC[],
  note: [
    "*",
    { gras: "Offre digitale" },
    " : formation en ligne, coaching ou prestation de service",
  ] as SegmentC[],
  image: {
    src: "/direct-webinar-p/lecteur-course-2026.jpg",
    largeur: 1120,
    hauteur: 630,
    alt: "Rémy Jupille face caméra, devant un micro, dans la vidéo de formation",
  },
  promesse: "Vidéo gratuite qui présente la solution pour :",
  points: [
    "Valider votre niche, définir votre positionnement et identifier parfaitement votre client de rêve.",
    "Créer une offre digitale de A à Z ou à améliorer celle que vous avez déjà afin d'augmenter vos prix jusqu'à plusieurs milliers d'euros, même si vous démarrez de zéro",
    "Vendre votre offre digitale grâce au parfait tunnel de vente",
  ],
  bouton: "Accéder à la vidéo GRATUITE",
};

/** La version B de P est celle de N, textes compris. */
export const optinP_B = optinCourseModeleB;

/** Les trois versions de l'opt-in renvoient à l'adresse qui répartit. */
export const metadataOptinP: Metadata = {
  title: { absolute: optinP.titrePage },
  description: optinP.description,
  alternates: { canonical: `https://go.funnels.club${CHEMINS_P.optin}` },
};
