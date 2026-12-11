import { optinGenesis } from "@/contenu/formation-genesis";
import type { TunnelInscription } from "@/lib/tunnel-inscription";

/**
 * « Course modèle », servie sur `go.funnels.club/course-modele` : la copie de
 * l'optin ClickFunnels `funnels.club/course-2025-fb`, sur demande de Rémy,
 * **bâtie sur le dessin de Formation Genesis** (bannière, PT Serif, bouton
 * bleu à angles droits, champs d'Arc UI) et non sur celui du tunnel VSL.
 *
 * **Les textes sont recopiés au mot près** de la page ClickFunnels, relevée
 * le 24 novembre 2026 : le titre, le sous-titre, l'accroche, les quatre
 * points et la fenêtre d'inscription. Seuls les libellés d'interface ajoutés
 * pour nous (erreurs, envoi) sont de l'agent, marqués PROVISOIRES.
 */

/** Le cookie qui garde à un visiteur sa version de l'opt-in (test A/B). */
export const COOKIE_VERSION_OPTIN = "cm-version";

/**
 * Le cookie du test A/B de `/course-modele/thanks` (30 novembre 2026),
 * où Calendly renvoyait. Celui de la prise d'appel a disparu avec son
 * test, le 11 décembre 2026.
 */
export const COOKIE_VERSION_THANKS = "cm-version-thanks";

/**
 * **La part du trafic que reçoit la version B** de chaque test A/B, de 0
 * (tout sur A) à 1 (tout sur B). L'opt-in envoie **tout le trafic sur la
 * B** depuis le 11 décembre 2026 (Rémy, au vu des chiffres : 4,3 %
 * d'inscrits contre 3,7 % pour la A) ; `/course-modele/thanks` depuis le
 * 30 novembre 2026, sur demande de Rémy. La prise d'appel n'a plus de test
 * depuis le 11 décembre 2026.
 *
 * **Le CRM affiche la même répartition** (`part` des `variantes` de chaque
 * étape, `funnels.ts`, en pour cent) : une part changée ici se change
 * là-bas, sans quoi l'onglet Funnels annonce une répartition qui n'est plus
 * la vraie.
 */
export const PART_B_COURSE_MODELE = {
  optin: 1,
  thanks: 1,
} as const;

/** La racine du tunnel, écrite une fois. */
export const RACINE_COURSE_MODELE = "/course-modele";

/**
 * Le tag ClickFunnels posé sur chaque inscription : **« Inscription (N) »**,
 * jaune, sur demande de Rémy le 24 novembre 2026 (il remplace
 * « course-2025 », 483167, qui reste dans ClickFunnels sans rien
 * déclencher). **C'est lui qui déclenche la séquence e-mail**, « Direct
 * Webinar (N) : séquence email (5 jours) » (workflow `RyKwnB`).
 *
 * Créé par l'API dans le workspace « Funnels Club ». Comme celui de Genesis,
 * ce n'est pas un secret : c'est l'identifiant qui compte, un renommage du
 * tag là-bas ne casse rien.
 */
export const TAG_COURSE_MODELE = {
  id: 483202,
  nom: "Inscription (N)",
} as const;

/**
 * Le tag posé côté Hyros, par son script (`window.hrs.addLeadTag`), sur
 * l'adresse que la fenêtre lui donne. Le `!` est la marque des tags posés
 * depuis une page, comme le `!clicked` de son script universel.
 */
export const TAG_HYROS_COURSE_MODELE = "!course-2025";

/**
 * **Le tag du tunnel chez Hyros**, `!direct-webinar-n` (Rémy, 2 décembre
 * 2026), posé avec l'ancien : `!course-2025` reste, les rapports de Hyros
 * le lisent.
 */
export const TAGS_HYROS_COURSE_MODELE = [
  TAG_HYROS_COURSE_MODELE,
  "!direct-webinar-n",
] as const;

/**
 * Le parcours, de page en page, sur le modèle de ClickFunnels
 * (`course-2025-fb`, `vsl-2025-fb`, `appel-2025-fb`, `thanks`), sur demande
 * de Rémy : l'opt-in, la vidéo, la prise d'appel, la confirmation. Tout sous
 * la racine du tunnel, donc dans son gabarit, hors de l'en-tête du site,
 * interdit d'index et forcé au clair.
 */
export const CHEMINS_COURSE_MODELE = {
  /* **L'adresse qui répartit 50 / 50** entre les deux versions de l'opt-in
     (test A/B, sur demande de Rémy le 24 novembre 2026) : c'est elle que
     portent les publicités et les liens. Voir `course-modele/route.ts`. */
  optin: RACINE_COURSE_MODELE,
  /* Les deux versions, qui ne diffèrent que par un code court tiré au
     hasard : on ne devine pas l'autre depuis l'une. */
  optinA: `${RACINE_COURSE_MODELE}/o5dfv`,
  optinB: `${RACINE_COURSE_MODELE}/zvb5y`,
  /* **« vsl » doit être dans l'adresse de la vidéo**, sur demande de Rémy
     (24 novembre 2026). L'ancienne, `/video`, y redirige. La clé reste
     `video`, comme l'étape du CRM. */
  video: `${RACINE_COURSE_MODELE}/vsl`,
  /* **La même vidéo, à l'adresse des e-mails de la séquence** : sans
     « vsl », sur demande de Rémy le 2 décembre 2026. Une page, pas une
     redirection (`app/course-modele/formation`). */
  formation: `${RACINE_COURSE_MODELE}/formation`,
  /* **La prise d'appel**, celle du bouton de la VSL et des e-mails. Plus
     de test A/B depuis le 11 décembre 2026 (Rémy) : les adresses de ses
     deux versions (`/appel/occhw`, `/appel/7sd92`) y renvoient
     (`lib/fin-test-appel.ts`). */
  appel: `${RACINE_COURSE_MODELE}/appel`,
  /* **« thanks » doit être dans l'adresse de la confirmation**, sur demande
     expresse de Rémy : ne pas la renommer. Elle répartit aussi 50 / 50
     (même jour, `course-modele/thanks/route.ts`) : c'est là que Calendly
     renvoie, et ses versions vivent dessous, « thanks » compris. */
  thanks: `${RACINE_COURSE_MODELE}/thanks`,
  thanksA: `${RACINE_COURSE_MODELE}/thanks/iehtr`,
  thanksB: `${RACINE_COURSE_MODELE}/thanks/mu2go`,
  /* **La confirmation de N à son adresse à elle** (Rémy, 11 décembre
     2026) : la version A, dupliquée pour N, P (`CHEMINS_P.thanks`) et
     le tunnel ClickFunnels (`confirmationClickFunnels`). Calendly y
     renverra une fois la redirection changée par Rémy. */
  thanksN: "/thanks/n",
} as const;

/**
 * **La confirmation du tunnel « YouTube webinaire direct (P) »** de
 * ClickFunnels (Rémy, 11 décembre 2026) : la même page que N et P, posée
 * dans ClickFunnels comme page externe. Ce tunnel n'est pas dans le CRM :
 * le SDK de ClickFunnels compte ses visites.
 */
export const confirmationClickFunnels = {
  chemin: "/thanks/classique",
  /** Le jeton de page externe (`cfp_…`) que ClickFunnels donne pour
   *  cette page. **À recevoir de Rémy** : vide, ni le jeton ni le SDK ne
   *  sont posés (`app/thanks/(confirmations)/classique/layout.tsx`). */
  jetonPage: "",
};

/** Où l'on arrive après l'inscription : la vidéo. */
export const APRES_INSCRIPTION = CHEMINS_COURSE_MODELE.video;

/** Un morceau de phrase : du texte, ou un passage en gras. */
export type Segment = string | { gras: string };

export const optinCourseModele = {
  /** Le titre d'onglet et la description, ceux de la page ClickFunnels. */
  titrePage: "Stop aux sites, place aux tunnels de vente",
  description:
    "Comment créer un tunnel de vente, pour vendre des offres digitales sur la durée",
  titre: "Stop aux sites, place aux tunnels de vente",
  /** Surligné en bleu pâle, sous le titre. Le texte de
   *  `funnels.club/course-2025`, version « Stop aux sites » (la page est
   *  en test A/B avec « Nous allons mettre en place… »), donné par Rémy le
   *  24 novembre 2026. */
  sousTitre: [
    "Comment créer un ",
    { gras: "tunnel de vente" },
    ", pour vendre des ",
    { gras: "offres digitales*" },
    " sur la durée. Pas de surpromesses, juste du franc-parler, par quelqu’un qui l’a\u00a0fait.",
  ] as Segment[],
  /** La photo de Rémy au micro, celle de la page, recadrée et compressée. */
  photo: {
    src: "/course-modele/remy-micro.jpg",
    largeur: 1120,
    hauteur: 630,
    alt: "Rémy Jupille assis à son bureau, devant un micro",
  },
  /** L'astérisque des « offres digitales* » du sous-titre se retrouve ici,
   *  en gras devant « formation en ligne », comme sur la page. */
  accroche: [
    "Comment développer un business de ",
    { gras: "*formation en ligne" },
    ", ",
    { gras: "coaching" },
    " ou de ",
    { gras: "prestation de service" },
    " qui dégage des bénéfices en toute saison, et sur la\u00a0durée.",
  ] as Segment[],
  /** Les quatre points ; `surligne` est le mot posé sur le rose. Partout,
   *  les deux derniers mots sont liés par une espace insécable : sans elle,
   *  « fait. » ou « faire » finissait seul sur sa ligne à 375 px. */
  points: [
    {
      surligne: "Sans",
      suite: "site internet complexe qui ne convertit\u00a0pas",
    },
    {
      surligne: "Sans",
      suite: "vendre son âme dans la création de\u00a0contenu",
    },
    { suite: "Avec un tunnel de vente qui attire les clients à\u00a0vous" },
    { suite: "Pour ainsi vous concentrer sur ce que vous aimez\u00a0faire" },
  ] as { surligne?: string; suite: string }[],
  /** Écrit en minuscules, rendu en capitales par le bouton. */
  bouton: "Apprendre",
  /**
   * La fenêtre d'inscription, **en trois temps comme l'optin de Genesis**, sur
   * demande de Rémy le 24 novembre 2026 : le prénom et le nom, l'e-mail et le
   * consentement, puis un choix (« ce qui te décrit le mieux ») à la place du
   * téléphone, suivi d'un petit chargement. Ses libellés, exemples, consentement et
   * erreurs sont ceux de Genesis, écrits une seule fois ; le bouton et le
   * premier titre sont à elle. La question de chaque temps est le titre de
   * la fenêtre ; au premier, le titre de la référence.
   */
  fenetre: {
    ...optinGenesis.formulaire,
    /* Le même bouton aux trois temps, sur demande de Rémy : « Voir la vidéo
       GRATUITE », jamais « Continuer ». */
    etapes: {
      /* Le premier titre est celui de la page ClickFunnels, sur deux
         lignes coupées là où elle les coupe, sur demande de Rémy ; les deux
         suivants sont les questions de Genesis. */
      nom: {
        question: ["Entrez vos informations", "pour découvrir la stratégie :"],
        bouton: "Voir la vidéo GRATUITE",
      },
      email: {
        question: [optinGenesis.formulaire.etapes.email.question],
        bouton: "Voir la vidéo GRATUITE",
      },
      /* Le dernier temps, de Rémy : un choix à la place du téléphone,
         tutoyé et au prénom. Pas de bouton : on choisit, et c'est parti. */
      situation: {
        question: [
          "Dernière étape, qu'est-ce qui te décrit le mieux, {prenom} ?",
        ],
        bouton: "Voir la vidéo GRATUITE",
      },
      /* Pour qui a déjà une activité seulement, de Rémy : son chiffre
         d'affaires, puis le chargement. */
      ca: {
        question: ["À quel niveau de chiffre d'affaires es-tu actuellement ?"],
        bouton: "Voir la vidéo GRATUITE",
      },
    },
    /** Les deux réponses du dernier temps, de Rémy, « PAS » et « DÉJÀ » en
     *  gras à sa demande. `libelle` est ce que
     *  gardent le CRM (colonne « Situation ») et ClickFunnels (champ
     *  personnalisé `course_modele_situation`) ; `suite`, la phrase du
     *  chargement qui suit, de Rémy. */
    situations: [
      {
        valeur: "zero",
        texte: [
          "Je n'ai ",
          { gras: "PAS" },
          " encore d'offre à vendre, je démarre de zéro",
        ] as Segment[],
        libelle: "Démarre de zéro",
        suite:
          "Cette formation va te présenter la stratégie exacte pour te lancer, regarde-la attentivement si ce projet est important pour toi.",
      },
      {
        valeur: "activite",
        texte: [
          "J'ai ",
          { gras: "DÉJÀ" },
          " une activité, et je veux la développer",
        ] as Segment[],
        libelle: "Activité à développer",
        suite:
          "Cette formation va te présenter la stratégie exacte pour développer ton activité, regarde-la attentivement pour passer au niveau supérieur avec ton activité.",
      },
    ],
    /** Les réponses de la question du chiffre d'affaires, de Rémy. `valeur`
     *  part au CRM, qui la range en étiquette dans la colonne « Situation »,
     *  et à ClickFunnels (`course_modele_ca`, le `libelle`). */
    chiffresAffaires: [
      { valeur: "moins-5k", libelle: "Moins de 5\u00a0000\u00a0€ / mois" },
      {
        valeur: "5k-10k",
        libelle: "Entre 5\u00a0000\u00a0€ et 10\u00a0000\u00a0€ / mois",
      },
      {
        valeur: "10k-50k",
        libelle: "Entre 10\u00a0000\u00a0€ et 50\u00a0000\u00a0€ / mois",
      },
      { valeur: "plus-50k", libelle: "Plus de 50\u00a0000\u00a0€ / mois" },
    ],
    /** Le chargement après le choix, de Rémy : le titre, la barre, puis la
     *  phrase de la réponse choisie (`suite`). La vidéo de la page suivante
     *  se charge pendant ce temps. */
    chargement: {
      titre: "Chargement de la formation…",
    },
    fermer: "Fermer",
  },
};

/**
 * La vidéo, `/course-modele/vsl` : la page de `funnels.club/vsl-2025-fb`,
 * au mot près (vouvoiement compris), sur le dessin de Genesis. La vidéo est
 * « VSL 2027 (N) » chez Wistia (`58ivuyq0at`), donnée par Rémy le 24
 * novembre 2026 à la place de celle de `/video-vsl` (`di3bzcmi50`). Son
 * affiche est la copie de `public/temoignages`, relayée depuis Wistia
 * (`app/affiches`). Le tunnel du CRM suit le visionnage de cette vidéo
 * (`wistia` de l'étape `video`, `funnels.ts`) : les deux changent ensemble.
 */
export const videoCourseModele = {
  video: {
    id: "58ivuyq0at",
    titre: "La formation gratuite Funnels Club",
    secondes: 1963,
    affiche: "/temoignages/58ivuyq0at.jpg",
    /** La couleur du lecteur et de son cadre, sur demande de Rémy : celle
     *  qui est réglée sur la vidéo chez Wistia, le bleu des boutons du
     *  tunnel (`--genesis-bleu`, #438bf7). */
    couleur: "438bf7",
  },
  titrePage: "Vidéo de formation gratuite",
  /* De Rémy, au tutoiement, suivi du prénom de l'opt-in : « Ta formation
     offerte Rémy ». La page ClickFunnels disait « Votre formation offerte ». */
  titre: "Ta formation offerte",
  appel: [
    /* 30 min : la durée de l'événement Calendly de N (`appelCourseModele.
       calendly`), sur demande de Rémy le 11 décembre 2026. P a la sienne
       (`videoP.appel`), celle de son événement. */
    "Postulez maintenant pour un appel gratuit de 30 min afin de savoir si vous êtes admissible au programme et au coaching ",
    { gras: "“Funnels Club”" },
  ] as Segment[],
  /* Tutoyé, sur demande de Rémy. */
  bouton: "Réserve ton appel gratuit",
};

/**
 * La prise d'appel, `/course-modele/appel` : Calendly intégré, prérempli
 * avec ce que l'opt-in a gardé dans le navigateur (prénom, e-mail ; nom et
 * téléphone quand on les a), comme `/reservation` de Genesis.
 */
export const appelCourseModele = {
  titrePage: "Réservez votre appel",
  /* De Rémy, au tutoiement, suivi du prénom de l'opt-in : « Réserve ton
     appel ci-dessous Rémy ». La page ClickFunnels n'a que le formulaire. */
  titre: "Réserve ton appel ci-dessous",
  titreFormulaire: "Formulaire de réservation de l'appel",
  /**
   * **« Candidature Funnels Club (N) »** (`candidature-funnels-club-yt-clone-2`,
   * 30 min), l'événement de N, **ses deux versions** : redonné par Rémy le 11
   * décembre 2026, à la place de `appel-decouverte-v-clone` (45 min). Ses
   * questions sont dans l'ordre de celui du VSL
   * (téléphone, produit, objectif, obstacle, investissement) : la
   * confirmation, qui lit les réponses par leur rang (`answer_1`…), les
   * nomme juste. Chez Calendly, sa page de confirmation se règle sur
   * `go.funnels.club/thanks/n`, détails de l'événement transmis, sans quoi
   * la confirmation ne connaît ni la date ni l'hôte. Le CRM reconnaît
   * l'événement pour poser « Appel réservé » dans ClickFunnels
   * (`EVENEMENTS_APPEL_RESERVE`, dépôt `Funnels-Club`) : changer d'événement
   * oblige à changer les deux. **Sa durée est annoncée sous la VSL**
   * (`videoCourseModele.appel`) : elles changent ensemble.
   */
  calendly:
    "https://calendly.com/funnels-club/candidature-funnels-club-yt-clone-2",
  /**
   * **Le formulaire de P** (`/inscription/appel`) : « Candidature Funnels
   * Club (P) » (`appel-decouverte-l-clone`, 30 min), donné par Rémy le 11
   * décembre 2026 à la place du « One Call Close »
   * (`appel-decouverte-v-clone`, 45 min). Les mêmes questions dans le même
   * ordre, téléphone en `a1`. Sa page de confirmation se règle chez
   * Calendly sur `go.funnels.club/thanks/p`. Le CRM le reconnaît pour poser
   * « Appel réservé » (`EVENEMENTS_APPEL_RESERVE`). Sa durée est annoncée
   * sous la VSL de P (`videoP.appel`).
   */
  calendlyP: "https://calendly.com/funnels-club/appel-decouverte-l-clone",
  /** « Téléphone / WhatsApp », la première question (`a1`), relevée par
   *  l'API de Calendly le 24 novembre 2026. */
  questionTelephone: "a1",
};

/**
 * **La version B de la confirmation** (`/course-modele/thanks/mu2go`), sur
 * demande de Rémy le 30 novembre 2026 : la page `funnels.club/thanks-demo`,
 * textes **au mot près** (au vouvoiement, comme elle), au dessin de la
 * version A. Un titre, la consigne dans la gélule rouge, la vidéo de
 * confirmation, l'avertissement, puis la carte qui mène à la page de
 * préparation (`/inside-formateurs`, reproduite sur go.funnels.club).
 */
export const confirmationCourseModeleB = {
  titre: "Félicitations, c'est réservé !",
  /* La consigne, en rouge sur la page de démonstration : ici dans la gélule
     de la version A. « CONFIRMER » souligné, comme là-bas. */
  consigne: {
    avant: "Regardez la rapide vidéo ci-dessous pour ",
    confirmer: "CONFIRMER",
    apres: " votre rendez-vous :",
  },
  /* « Confirmation appel visioconférence » chez Wistia (3 min 10), donnée
     par Rémy à la place de « Page de confirmation : 2027 (N) ». */
  video: {
    id: "iy1oc7x94s",
    titre: "La vidéo pour confirmer votre rendez-vous",
    secondes: 190,
  },
  important: {
    mot: "IMPORTANT :",
    texte:
      "Ce rendez-vous est une VISIOCONFÉRENCE, le lien de connexion se trouve dans l'email de confirmation. Pensez à être sur votre ordinateur, dans un endroit calme.",
  },
  /* Le texte de la carte : du texte, du gras, du souligné. */
  preparation: [
    "Cliquez sur le bouton ci-dessous pour accéder à la page de préparation à votre appel de démonstration, sur laquelle se trouve une ",
    { gras: "formation GRATUITE" },
    " qui présente notre « ",
    { souligne: "modèle" },
    " » ainsi qu'une ",
    { souligne: "présentation de la plateforme" },
    " et de ",
    { souligne: "l'accompagnement" },
    " ",
    { gras: "Funnels Club" },
    ".",
  ] as (Segment | { souligne: string })[],
  bouton: "Accéder à la page de préparation",
};

/**
 * La confirmation, `/course-modele/thanks` : `/thanks`, au dessin du tunnel.
 *
 * **Au vouvoiement**, sur demande de Rémy le 11 décembre 2026 : le titre,
 * le mot sur le rendez-vous, la bande rouge, l'encadré de la citation, la
 * FAQ et le titre de Roland. Les textes dictés au tutoiement plus bas
 * (commentaires) l'ont été avant ce changement.
 */
export const confirmationCourseModele = {
  titrePage: "Votre appel est réservé",
  barre: "Votre appel est réservé",
  /* La vidéo du haut, « Page de remerciement 2.0 » chez Wistia, donnée
     par Rémy le 11 décembre 2026 à la place de « Page de confirmation :
     2027 (N) » (`2f33p4uyzi`). **Sa lecture automatique est réglée chez
     Wistia** (Rémy, même jour) : le lecteur `natif` n'envoie pas
     `autoPlay`, il laisse donc passer ce réglage. Les navigateurs
     refusent le son sans clic : elle démarre muette, avec le bouton de
     Wistia pour mettre le son. */
  video1: {
    id: "mfcr8s506m",
    titre: "La vidéo de confirmation de votre appel",
    secondes: 165,
    /** La couleur réglée sur la vidéo chez Wistia, #438bf7, au lieu du
     *  #045ee6 que le lecteur impose par défaut : Rémy l'a vue différente
     *  de son réglage le 11 décembre 2026. C'est aussi celle de la VSL
     *  juste en dessous (`videoCourseModele.video.couleur`). */
    couleur: "438bf7",
  },
  /* **Le mot sous la vidéo de l'étape 1**, en texte suivi, dicté par Rémy le
     24 novembre 2026 à la place des consignes de `/thanks`
     (`RendezVousCloseur`). Le closeur est l'hôte que Calendly transmet
     (`assigned_to`), sa photo celle de l'équipe ; pas de prénom de la
     personne à la fin, retiré par Rémy. Sans réservation lue, la version
     sans nom. */
  rendezVous: {
    avec: "Vous avez rendez-vous avec",
    le: "le",
    message: {
      avant: "Il va vous envoyer un message sur",
      whatsapp: "WhatsApp",
      /* « et » en minuscule et sans gras, sur demande de Rémy. Deux-points
         et non point, puis « réponds » en minuscule : une seule phrase, la
         ponctuation relevée par Rémy le 11 décembre 2026. */
      apres: "et par e-mail pour confirmer\u00a0:",
      /* Surligné en vert comme « WhatsApp », sur demande de Rémy. */
      reponds: "répondez simplement à son message",
      valider: "pour valider.",
      /* Quand la notification WhatsApp ouvre la discussion avec le closeur
         (son numéro connu), dicté par Rémy le 11 décembre 2026. */
      validerOuEcrire:
        "pour valider ou envoyez‑lui un message dès maintenant en cliquant sur l'illustration ci‑dessous.",
    },
    sansHote: "Un conseiller de l'équipe va vous envoyer un message sur",
    personne: {
      /* « Sébastien est une VRAIE personne », « ton conseiller » sans nom. */
      qui: (prenomHote?: string) =>
        `Pour information, ${prenomHote ?? "votre conseiller"} est une`,
      vraie: "VRAIE",
      suite:
        "personne (pas un robot ou une IA), il va prendre de son temps personnel pour ce rendez-vous avec vous et répondre à toutes vos questions",
    },
    /* « Si tu souhaites prendre les devants… cliquant ici », l'ancienne
       dernière phrase, et son message, sont retirés depuis la notification
       WhatsApp (Rémy, 11 décembre 2026). */
    /* **L'aperçu de la notification WhatsApp**, dessinée au-dessus de « Il
       va t'envoyer un message » : « Nouveau message de Geoffrey », sur
       demande de Rémy le 11 décembre 2026, plutôt que le texte du message. */
    apercuWhatsapp: (prenomHote?: string) =>
      prenomHote ? `Nouveau message de ${prenomHote}` : "Nouveau message",
    /* **Le message prêt quand on touche la notification** (lien `wa.me`
       vers le closeur), dicté par Rémy le 11 décembre 2026 : « Bonjour
       Geoffrey, c'est Jean, ce message simplement pour confirmer le
       rendez-vous. » Chaque nom tombe s'il manque. */
    messageNotification: (r: { hote?: string; prenom?: string }) =>
      `Bonjour${r.hote ? ` ${r.hote}` : ""}${r.prenom ? `, c'est ${r.prenom}` : ""}, ce message simplement pour confirmer le rendez-vous.`,
  },
  /* **Le titre de la page**, dicté par Rémy le 11 décembre 2026 :
     « Félicitations, ton rendez-vous est réservé, tu dois encore le
     confirmer », sans prénom ni date. « confirmer » en bleu, sur demande
     de Rémy. */
  titreAConfirmer: {
    avant:
      "Félicitations, votre rendez\u2011vous est réservé, vous devez encore le",
    confirmer: "confirmer",
    apres: "",
  },
  /* **La bande rouge fixe en haut de l'écran**, à la place de la gélule
     rouge sous le titre : dictée par Rémy le 11 décembre 2026, sur
     téléphone d'abord, puis sur ordinateur aussi, et la gélule retirée
     (Rémy, même jour). La clé garde son nom d'origine. */
  bandeTelephone: {
    important: "Important",
    avant: " : ",
    confirme: "confirmez votre rendez‑vous",
    apres: ", sinon il risque d'être annulé.",
  },
  /* **L'encadré « risque », sous les trois témoignages**, sur demande de
     Rémy le 11 décembre 2026, d'après celui de la confirmation de Dan Henry
     (`getclients.com/mdw-call-ty`). La citation de Warren Buffett (« Risk
     comes from not knowing what you're doing ») dans sa traduction
     française courante, la première version de Rémy lui paraissant
     maladroite, puis le texte qui suit chez Dan, en français, avec
     la preuve sociale de Rémy, chiffres donnés par lui : une entreprise à
     plusieurs millions d'euros, plus de 1 000 entrepreneurs accompagnés,
     dont des prestataires de services digitaux (ajouté par Rémy le même
     jour), le livre « Digital Self Made » à plus de 5 000 exemplaires,
     plusieurs centaines de vidéos sur ses chaînes YouTube et ses réseaux
     sociaux (corrigé par Rémy), des dizaines de milliers d'abonnés.
     Mots de l'agent pour les phrases autour (« un truc du genre »).
     Chaque paragraphe : du texte, et `{ gras }` pour ce qui ressort. */
  citationRisque: {
    citation: {
      avant: "Le risque vient du fait de ",
      /* En bleu, comme « not knowing what you're doing » chez Dan. */
      accent: "ne pas savoir ce que l'on fait",
      apres: ".",
    },
    auteur: "Warren Buffett",
    paragraphes: [
      [
        "Vous n'avez pas réservé cet appel parce qu'il vous manque de la motivation. Vous l'avez réservé pour ",
        { gras: "prendre le moins de risques possible" },
        ", et la seule façon d'y arriver, c'est de vous faire accompagner par quelqu'un qui a déjà fait les erreurs avant vous.",
      ],
      [
        "Rémy a construit ",
        { gras: "une entreprise à plusieurs millions d'euros" },
        ". Il a accompagné ",
        { gras: "plus de 1 000 entrepreneurs" },
        " à vendre leur formation, leur coaching, leur accompagnement ou leurs prestations de services digitaux. Il est l'auteur du livre ",
        { gras: "Digital Self Made", livre: true },
        ", vendu à plus de 5 000 exemplaires, et a publié plusieurs centaines de vidéos sur ses différentes chaînes YouTube et ses réseaux sociaux, suivis par ",
        { gras: "plusieurs dizaines de milliers d'abonnés" },
        ".",
      ],
      [
        "Pas parce qu'il est exceptionnel. Parce qu'il a pratiqué, encore et encore, sans jamais lâcher.",
      ],
    ] as ReadonlyArray<
      ReadonlyArray<string | { gras: string; livre?: boolean }>
    >,
  },
  /* **L'entretien remonté sous la citation** (Rémy, 11 décembre 2026) :
     Roland, la tête de la pile d'entretiens (`entretiensPile`), sorti de
     la pile du bas de cette page (`EntretienEnAvant`). */
  entretienEnAvant: "rgio4y4o8f",
  /* Son titre sur cette page, au vouvoiement (Rémy, 11 décembre 2026) :
     celui de la pile (« Découvre l'histoire de Roland… ») reste au
     tutoiement sur les autres pages. */
  titreEntretienEnAvant:
    "Découvrez l'histoire de Roland, qui est passé de 0 à 109\u00a0778\u00a0€ en 6 mois avec ce système",
  /* **Les histoires retirées de la grille du bas** de cette page : Lilian
     (Rémy, 11 décembre 2026). Les autres pages le gardent. */
  entretiensRetires: [
    "9a6g6hsyzp", // Lilian
  ] as readonly string[],
  /* **La FAQ en accordéon**, sous la citation (Rémy, 11 décembre 2026) :
     les questions sont celles de la page de préparation
     (`faqInsideFormateurs`). Le titre est de Rémy, mot pour mot ; la
     phrase dessous reformulée à sa demande (« je te laisse adapter »),
     sans redire « plus grandes questions » du titre. */
  faq: {
    /* La première question, mise en avant d'un fond bleuté (Rémy, 11
       décembre 2026) : la formation gratuite, qui avait son bloc à part
       sous la FAQ. La question est de Rémy, mot pour mot ; la réponse,
       la sienne, au vouvoiement de la page et sans « L'explication
       … est expliquée ». */
    formation: {
      question: "Comment fonctionne votre tunnel de vente ?",
      reponse:
        "Notre stratégie de tunnel de vente est expliquée dans la formation gratuite que vous avez commencé à regarder. Finissez-la avant votre rendez-vous pour en savoir plus.",
    },
    titre:
      "La réponse aux plus grandes questions qu'on nous pose pour préparer votre appel",
    sousTitre:
      "Rémy y répond en vidéo : ce sont les questions que nous ont posées, avant de nous rejoindre, des personnes exactement dans votre situation.",
  },
};

/**
 * **La version B de l'opt-in** (test A/B), sur demande de Rémy le 24 novembre
 * 2026 : la structure d'une page qu'il a montrée (le titre centré en haut,
 * l'astérisque dessous, puis une carte : la photo à gauche, la promesse, la
 * liste et le bouton à droite), avec les couleurs, les polices et la photo
 * du tunnel. Le titre s'arrête à « produits digitaux », sur sa demande. La
 * fenêtre d'inscription est la même.
 *
 * La durée : la formation fait 33 minutes (`videoCourseModele.secondes`),
 * d'où « 30 minutes » et non les « 40 min » de la page d'origine.
 */
export const optinCourseModeleB = {
  /* Le titre de Rémy, le 24 novembre 2026 ; l'astérisque renvoie à la
     note. */
  titre: [
    "Comment créer un ",
    { gras: "tunnel de vente" },
    " qui attire des ",
    { gras: "clients qualifiés" },
    " pour vendre des ",
    { gras: "produits digitaux*" },
  ] as Segment[],
  note: "*Produits digitaux : formation en ligne, coaching, consulting, prestation de service digital, etc.",
  /* De Rémy, mot pour mot, puis la liste. */
  promesse: "30 minutes de formation pour apprendre :",
  points: [
    "Créer une offre digitale irrésistible qui vous ressemble sans avoir besoin d'être un expert.",
    "La méthode simple pour créer le meilleur tunnel de vente pour vous, adapté à votre offre, vos clients et votre marché.",
    "Vendre avec de gros profits en fixant des prix justes afin de vivre confortablement de votre activité en ligne.",
  ],
  bouton: "Voir la formation GRATUITE",
};

/**
 * Ce que la fenêtre d'inscription doit savoir de N (`FenetreCourseModele`) :
 * la même fenêtre sert Direct Webinar (P), avec ses propres réglages
 * (`INSCRIPTION_P`, `contenu/direct-webinar-p.ts`).
 */
export const INSCRIPTION_N: TunnelInscription = {
  cle: "course-modele",
  apres: APRES_INSCRIPTION,
  hyros: TAGS_HYROS_COURSE_MODELE,
  video: {
    id: videoCourseModele.video.id,
    couleur: videoCourseModele.video.couleur,
  },
};
