"use client";

import { cn } from "@repo/ui/lib/utils";
import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { preconnect } from "react-dom";

/**
 * Un lecteur vidéo Wistia, habillé par nous.
 *
 * L'iframe est servie depuis `fast.wistia.net`, donc d'une autre origine :
 * aucune de nos feuilles de style n'atteint son intérieur, et le lecteur
 * employé (E-v1) n'expose ni `::part` ni variable CSS. La seule chose qu'on
 * choisit à l'intérieur est `playerColor`, réglée sur le bleu de la marque.
 *
 * On habille donc **l'état que les gens regardent réellement**. Une vidéo passe
 * l'essentiel de sa vie à l'arrêt : ce qu'on voit, c'est une affiche et un
 * bouton, et ceux-là sont à nous. Le lecteur de Wistia n'apparaît qu'une fois
 * la lecture demandée.
 *
 * Deux effets de bord, tous deux souhaitables :
 *
 * - **Le poids.** Une iframe Wistia charge environ 505 Ko de JavaScript même si
 *   personne ne joue. Sur une page qui en affiche seize, cela déciderait du
 *   sort de la page. Ici, rien ne part avant le clic.
 * - **La vie privée.** Aucun contact avec un serveur tiers, aucune écriture
 *   dans le stockage local, tant que la personne n'a rien demandé.
 *
 * Le suivi d'audience de Wistia n'est pas désactivé : il alimente les
 * statistiques de Rémy, et le couper est une décision commerciale.
 */

/** Les options passées au lecteur, écrites ici et non laissées au compte. */
const OPTIONS = new URLSearchParams({
  // Répétée explicitement : elle est déjà enregistrée côté Wistia, mais un
  // réglage de compte qui change ne doit pas repeindre le site en silence.
  playerColor: "045ee6",
  // La lecture démarre parce qu'on vient de la demander, jamais toute seule.
  autoPlay: "true",
  // Rend transparent le fond que le lecteur peint lui-même dans l'iframe. Sans
  // cela il dessine un liseré clair tout autour de l'image, qu'aucune de nos
  // feuilles ne peut atteindre. Va nécessairement avec le fond noir du cadre.
  wmode: "transparent",
  // Sur téléphone, rester dans la page plutôt que de basculer en plein écran.
  playsinline: "true",
  // Retire la surcouche « copier le lien », qui ajoute un bouton dans un coin.
  copyLinkAndThumbnailEnabled: "false",
  // À la fin, revenir à l'affiche plutôt que de figer la dernière image.
  endVideoBehavior: "reset",

  /* Les commandes du lecteur, demandées **explicitement**.
   *
   * Elles sont réglées côté compte Wistia, donc elles peuvent y être coupées
   * sans que ce dépôt en sache rien : la vidéo se lançait alors sans barre de
   * lecture, sans son réglable et sans plein écran, et rien dans le code ne
   * l'expliquait. Les écrire ici, c'est refuser qu'un réglage distant décide
   * de ce que le site propose.
   *
   * C'est la même raison que `playerColor` juste au-dessus, et le même risque :
   * un réglage de compte qui change ne doit pas modifier le site en silence. */
  controlsVisibleOnLoad: "true",
  playbar: "true",
  volumeControl: "true",
  fullscreenButton: "true",
  settingsControl: "true",
  smallPlayButton: "true",
  /* Le gros bouton de lecture au centre, lui aussi coupé sur certains
     entretiens côté compte : Roland s'affichait sans rien pour le lancer. */
  playButton: "true",

  /* **Jamais au-delà de 1080p.** Sans plafond, Wistia servait la VSL en 4K
     (3840 × 2160, mesuré) dans un cadre de 375 px de large : le téléphone
     téléchargeait et décodait quatre fois plus de pixels qu'il n'en affiche,
     ce qui fait saccader en 4G. Mesuré à 1080p : démarrage en 7 ms, aucune
     attente de chargement, aucune image perdue. Aucun cadre du site ne
     dépasse 1216 px de large. */
  qualityMax: "1080",
});

/* Les mêmes options, **sans la lecture automatique**.
 *
 * Elles servent au mode `natif`, où le lecteur de Wistia est servi d'emblée au
 * lieu d'attendre un clic : il n'y a plus de clic préalable, donc plus rien qui
 * autorise la lecture. Un lecteur qui démarre tout seul à l'ouverture d'une
 * page est exactement ce que le reste du site évite.
 *
 * Copiées et non réécrites : deux listes à tenir d'accord divergent au premier
 * réglage, et celle-ci existe uniquement pour retirer une ligne de l'autre. */
const OPTIONS_NATIF = (() => {
  const o = new URLSearchParams(OPTIONS);
  o.delete("autoPlay");
  return o;
})();

/**
 * L'adresse du lecteur de Wistia d'une vidéo, avec les options du mode
 * `natif` (celles de la page vidéo de Course modèle), plus `extra`.
 *
 * Pour **précharger** une vidéo avant d'arriver sur sa page : la fenêtre
 * d'inscription de Course modèle pose ce lecteur, caché, pendant son
 * chargement, avec `doNotTrack` (Wistia ne compte ni chargement ni séance)
 * et `preload=auto` (le début de la vidéo se met en mémoire). Les scripts du
 * lecteur, les données de la vidéo et ses premiers morceaux sont alors dans
 * le cache du navigateur quand la page s'ouvre : elle démarre aussitôt.
 */
export const adresseLecteurWistia = (
  id: string,
  extra: Record<string, string> = {},
) => {
  const o = new URLSearchParams(OPTIONS_NATIF);
  for (const [cle, valeur] of Object.entries(extra)) o.set(cle, valeur);
  return `https://fast.wistia.net/embed/iframe/${id}?${o.toString()}`;
};

/* **Ce que Wistia décide quand ses réglages l'emportent** (`reglagesWistia`) :
 * la couleur du lecteur, et ce qui se passe à la fin. Forcer `reset` ramenait
 * l'affiche à la dernière seconde, là où Rémy pose son appel à l'action de fin
 * (`postRoll`). Le reste ne bouge pas : la transparence, la lecture dans la
 * page et le plafond de 1080p sont des contraintes du site, pas des goûts. */
const sansReglagesForces = (o: URLSearchParams) => {
  const c = new URLSearchParams(o);
  c.delete("playerColor");
  c.delete("endVideoBehavior");
  return c;
};
const OPTIONS_WISTIA = sansReglagesForces(OPTIONS);
const OPTIONS_NATIF_WISTIA = sansReglagesForces(OPTIONS_NATIF);

/**
 * L'événement qui demande à un lecteur `natif` de démarrer, avec l'identifiant
 * Wistia de la vidéo en `detail.id`.
 *
 * **Il existe parce que l'iframe est d'une autre origine** : la page ne peut pas
 * appuyer sur son bouton de lecture. Le lecteur se recharge donc avec la
 * lecture automatique, ce qui ne marche que parce que la demande part d'un clic
 * du visiteur : c'est ce geste qui autorise le son. Sans lui, le navigateur
 * refuserait, ou démarrerait sans le son.
 *
 * Un événement de fenêtre et non une propriété : celui qui demande, la
 * notification de `/preparation`, n'a aucun lien de parenté avec le lecteur.
 */
export const LIRE_VIDEO = "lecteur-video:lire";

/**
 * Les sources de l'affiche, **relayées depuis Wistia** quand l'affiche est la
 * copie de `public/temoignages` de cette même vidéo : voir
 * `app/affiches/[fichier]/route.ts`. La copie avait cessé de correspondre à la
 * miniature de Wistia sur trois vidéos, et le site montrait l'ancienne image
 * avant que le lecteur ne peigne la nouvelle.
 *
 * Toute autre affiche, choisie exprès (celle de l'accueil, celles du hub
 * nettoyées de leurs montants), reste servie telle quelle.
 */
function sourcesAffiche(id: string, affiche: string) {
  if (affiche !== `/temoignages/${id}.jpg`) return null;
  return {
    src: `/affiches/${id}.webp`,
    srcSet: `/affiches/${id}-640.webp 640w, /affiches/${id}-960.webp 960w, /affiches/${id}.webp 1280w`,
  };
}

/** La largeur d'affichage la plus grande d'un lecteur : la vidéo la plus large du site fait 76 rem. */
const TAILLES = "(min-width: 1216px) 1216px, 100vw";

/**
 * Les largeurs d'affiche d'une vidéo en grille (`enGrille`), deux par rangée :
 * 440 px sur ordinateur. Sur téléphone, l'affiche de 640 px et non celle de
 * 1 280 que demanderait un écran à trois pixels par point : elle ne tient la
 * place que le temps que Wistia peigne la sienne.
 */
const TAILLES_GRILLE = "(min-width: 768px) 440px, 50vw";

/**
 * Celles de l'affiche qui part avant son lecteur (`afficheDabord`) : 896 px
 * sur ordinateur, la largeur de la colonne, et sur téléphone la version de
 * 960 px, qu'un écran à trois pixels par point affiche sans perte visible.
 */
const TAILLES_DABORD = "(min-width: 960px) 896px, 80vw";

/** Combien de temps une vidéo en grille reste à l'approche avant de se charger. */
const POSE_GRILLE = 250;

/**
 * L'écoute des iframes Wistia prêtes, **écrite dans le HTML** et non par React.
 *
 * L'iframe du haut de page est rendue par le serveur : elle peut finir de se
 * mettre en place avant l'hydratation, donc avant qu'un effet React n'écoute,
 * et son `transitiondone` serait perdu. Ce script, posé juste avant elle, note
 * dans `window.__wistiaPret` l'identifiant de chaque iframe prête et prévient
 * par un événement `wistia-pret`. Idempotent : posé deux fois, il ne s'installe
 * qu'une.
 */
const ECOUTE_WISTIA = `(function(){if(window.__wistiaPret)return;var p=window.__wistiaPret=new Set();window.addEventListener("message",function(e){if(typeof e.data!=="string"||e.data.indexOf('"transitiondone"')<0)return;var f=document.querySelectorAll("iframe[data-wistia]");for(var i=0;i<f.length;i++){if(f[i].contentWindow===e.source){var id=f[i].getAttribute("data-wistia");if(!p.has(id))(window.__wistiaPretA=window.__wistiaPretA||{})[id]=Math.round(performance.now());p.add(id);window.dispatchEvent(new CustomEvent("wistia-pret",{detail:id}));}}});})();`;

/**
 * **L'adresse de l'opt-in donnée au lecteur**, pour que Wistia sache qui
 * regarde (`emailContact`) : le CRM relit ensuite, personne par personne, la
 * part de la vidéo vue (dépôt `Funnels-Club`, `wistia.ts`).
 *
 * C'est l'option `email` de Wistia, passée comme toutes les options d'une
 * iframe, dans son adresse. **Écrite dans le HTML, juste après l'iframe**, et
 * non par React : l'adresse vit dans le navigateur (le contact de l'opt-in,
 * `vsl-contact`, sept jours, recopiés ici parce que le script ne doit rien
 * importer), et la poser après l'hydratation rechargerait un lecteur déjà
 * prêt. Pendant la lecture du HTML, l'iframe n'a encore rien chargé : changer
 * son adresse ne coûte rien. Même principe que `FormulaireCalendly`.
 */
const scriptEmailWistia = (id: string) =>
  `(function(){try{var c=JSON.parse(localStorage.getItem("vsl-contact")||"null");if(!c||typeof c.email!=="string"||c.email.indexOf("@")<0||Date.now()-(c.t||0)>=6048e5)return;var f=document.querySelector('iframe[data-wistia="${id}"]');if(!f||/[?&]email=/.test(f.src))return;f.src=f.src+(f.src.indexOf("?")<0?"?":"&")+"email="+encodeURIComponent(c.email.trim());}catch(e){}})();`;

declare global {
  interface Window {
    __wistiaPret?: Set<string>;
  }
}

/** « 981 » devient « 16:21 ». */
export function duree(secondes: number): string {
  const m = Math.floor(secondes / 60);
  const s = Math.round(secondes % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function LecteurVideo({
  id,
  titre,
  secondes,
  affiche,
  afficheMobile,
  legende,
  actif = true,
  natif = false,
  prioritaire = false,
  afficheDabord = false,
  enGrille = false,
  afficheAlt,
  format,
  reglagesWistia = false,
  couleur,
  debut,
  carre = false,
  pilotable = false,
  emailContact = false,
  className,
}: {
  /**
   * Donne au lecteur l'adresse laissée à l'opt-in (option `email` de
   * Wistia), pour suivre le visionnage par personne : voir
   * `scriptEmailWistia`. Seulement avec `natif` et `prioritaire`, où l'iframe
   * est dans le HTML du serveur.
   */
  emailContact?: boolean;
  /**
   * L'iframe se laisse piloter par l'API de Wistia (`E-v1.js`), pour la
   * vitesse de lecture de la vidéo de Course modèle (`VitesseVideo`). Elle
   * porte alors la classe et le nom `wistia_embed` **dès sa création** : le
   * script ne reconnaît que les iframes ainsi marquées quand il démarre, et
   * il démarre au premier choix d'une vitesse, pas avant.
   */
  pilotable?: boolean;
  id: string;
  titre: string;
  secondes: number;
  affiche: string;
  /** Une seconde source, plus légère, pour les écrans étroits. */
  afficheMobile?: string;
  /** Angles droits au lieu des 5 px du site : le tunnel Formation Genesis,
   *  où Rémy veut tout carré. Le rayon est écrit à deux endroits (le cadre
   *  et l'enfant qui rogne), d'où une propriété plutôt qu'une classe. */
  carre?: boolean;
  /**
   * Un bloc posé en bas de l'affiche, sur un voile qui garantit son contraste.
   *
   * Il est rendu **dans** le bouton, donc il ne doit contenir que du contenu
   * de phrase, des `span`, et aucun élément interactif : un bouton dans un
   * bouton est du HTML invalide et donnerait deux cibles au clavier.
   */
  legende?: React.ReactNode;
  /**
   * `false` remet le lecteur à son affiche et **coupe la lecture**.
   *
   * C'est ce qui empêche une vidéo de continuer à parler quand on passe au
   * témoignage suivant. La coupure passe par le démontage de l'iframe et non
   * par l'API de Wistia : c'est plus radical, ça ne dépend d'aucun script
   * tiers, et ça rend au passage la mémoire du lecteur.
   */
  actif?: boolean;
  /**
   * La description de l'affiche.
   *
   * Vide par défaut, et c'est le bon défaut : dans un carrousel ou une grille,
   * le nom et le résultat sont déjà écrits à côté, et décrire l'image les
   * ferait annoncer deux fois. Sur une page d'avis, où l'affiche est la seule
   * image du document, elle mérite d'être décrite.
   */
  afficheAlt?: string;
  /**
   * Sert le lecteur de Wistia tout de suite, avec son affiche et son bouton à
   * lui, au lieu de notre affiche cliquable.
   *
   * **C'est l'inverse du choix par défaut du site, et il faut le savoir.** Notre
   * affiche existe pour que rien ne parte chez Wistia tant que personne n'a
   * demandé à regarder : une iframe charge environ 505 Ko de JavaScript et
   * prend contact avec un tiers à l'ouverture de la page, qu'on joue ou non.
   *
   * Réservé à la vidéo du haut de `/immersion`, sur demande de Rémy, qui veut
   * l'affiche de Wistia. Une page qui en aligne vingt-deux ne peut pas se le
   * permettre.
   */
  natif?: boolean;
  /**
   * En mode natif, pour la vidéo qui est **le sujet de la page** (`/video-vsl`) :
   * l'iframe est écrite dans le HTML du serveur au lieu d'attendre
   * l'hydratation et l'observateur, et l'affiche part en priorité. Mesuré en
   * local : l'iframe partait à 238 ms, elle part à 71 ms.
   *
   * **Pas de `preload=auto`**, essayé puis retiré : il avait chargé 126
   * secondes de vidéo avant le moindre clic, ce qu'un forfait de téléphone
   * paie pour rien. Le préchargement par défaut de Wistia suffit, le
   * démarrage est mesuré à 7 ms.
   */
  prioritaire?: boolean;
  /**
   * En mode natif, pour la vidéo du haut d'une page **qu'on ne lance pas
   * d'emblée** (`/inside-formateurs`, 10 décembre 2026) : l'affiche part en
   * priorité, et le lecteur de Wistia seulement une fois l'affiche arrivée.
   * Avec `prioritaire`, les deux partent ensemble et le lecteur prend la
   * connexion de l'image : sur un téléphone en 4G lente, elle arrivait 0,6 s
   * plus tard (mesuré).
   */
  afficheDabord?: boolean;
  /**
   * En mode natif, **une vidéo parmi beaucoup d'autres**, deux par rangée
   * (`/inside-formateurs`, 10 décembre 2026) : son affiche est servie à la
   * taille de sa case (`TAILLES_GRILLE`), et le lecteur de Wistia n'est créé
   * que si la vidéo **reste** à l'approche de l'écran (`POSE_GRILLE`). Une
   * ancre ou un grand coup de molette en traverse vingt sans s'arrêter :
   * chacune chargeait son lecteur au passage.
   */
  enGrille?: boolean;
  /**
   * Les dimensions d'origine, quand la vidéo n'est pas en 16/9 : le cadre
   * les suit au lieu de la loger dans le 16/9 avec deux bandes noires. Une
   * vidéo verticale (la vidéo 1/2 de `/form-funnel-thanks`, tournée au
   * téléphone) tient alors dans la hauteur de l'écran, centrée.
   */
  format?: { largeur: number; hauteur: number };
  /**
   * Laisse à Wistia la couleur du lecteur et la fin de la vidéo, réglées
   * vidéo par vidéo dans son interface, au lieu du bleu du site et du retour à
   * l'affiche. Pour les modules de Formation Genesis, sur demande de Rémy, qui
   * y règle sa couleur et ses appels à l'action.
   */
  reglagesWistia?: boolean;
  /**
   * La couleur du lecteur (`playerColor`, sans `#`), quand une page veut la
   * sienne : la VSL de Course modèle prend le bleu de ses boutons, celui
   * qui est aussi réglé sur la vidéo chez Wistia.
   */
  couleur?: string;
  /**
   * La seconde où la vidéo démarre (option `time` de Wistia) : la
   * confirmation de Course modèle reprend la VSL là où la personne s'était
   * arrêtée (`useArretVideo`).
   */
  debut?: number;
  className?: string;
}) {
  const [lance, setLance] = useState(false);
  const [proche, setProche] = useState(prioritaire);
  /* En mode natif, la lecture demandée de l'extérieur par `LIRE_VIDEO`. */
  const [demandee, setDemandee] = useState(false);
  const cadre = useRef<HTMLDivElement>(null);
  /* L'iframe a fini de se mettre en place : voir l'effet plus bas. */
  const [pret, setPret] = useState(false);

  useEffect(() => {
    if (!natif) return;
    const ecouter = (evenement: Event) => {
      if ((evenement as CustomEvent<{ id: string }>).detail?.id !== id) return;
      setProche(true);
      setDemandee(true);
    };
    window.addEventListener(LIRE_VIDEO, ecouter);
    return () => window.removeEventListener(LIRE_VIDEO, ecouter);
  }, [natif, id]);

  useEffect(() => {
    if (!actif) setLance(false);
  }, [actif]);

  /* **En mode natif, l'iframe attend d'approcher de l'écran.**

     Mesuré : la page d'immersion en pose trois, et les trois se chargeaient à
     l'ouverture, chacune avec le JavaScript de Wistia et son contact avec un
     tiers, pour deux vidéos que personne ne voit avant d'avoir beaucoup
     défilé. Rien ne change à l'écran : c'est toujours le lecteur de Wistia qui
     est servi, avec son affiche et son bouton, et `rootMargin` le fait arriver
     trois cents pixels avant d'être visible, donc prêt quand on l'atteint.

     Celle du hero est dans la fenêtre dès le départ : l'observateur la
     déclenche à la première image, et l'affiche tient la place entre-temps.

     **Ce n'est pas le repli du reste du site**, qui remplace l'iframe par une
     affiche cliquable tant qu'on n'a rien demandé : ici, le lecteur de Wistia
     apparaît sans clic, comme Rémy l'a demandé. On ne change que le moment où
     l'iframe est créée. */
  useEffect(() => {
    if (!natif || prioritaire) return;
    const el = cadre.current;
    if (!el) return;

    if (afficheDabord) {
      const image = el.querySelector("img");
      if (!image || image.complete) {
        setProche(true);
        return;
      }
      const lancer = () => setProche(true);
      image.addEventListener("load", lancer);
      image.addEventListener("error", lancer);
      return () => {
        image.removeEventListener("load", lancer);
        image.removeEventListener("error", lancer);
      };
    }
    const charger = () => {
      setProche(true);
      observateur.disconnect();
    };
    let pose = 0;
    const observateur = new IntersectionObserver(
      (entrees) => {
        if (!enGrille) {
          if (entrees.some((e) => e.isIntersecting)) charger();
          return;
        }
        window.clearTimeout(pose);
        // La dernière entrée fait foi : un passage rapide en livre plusieurs.
        if (entrees.at(-1)?.isIntersecting) {
          pose = window.setTimeout(charger, POSE_GRILLE);
        }
      },
      { rootMargin: "300px" },
    );
    observateur.observe(el);
    return () => {
      window.clearTimeout(pose);
      observateur.disconnect();
    };
  }, [natif, prioritaire, afficheDabord, enGrille]);

  /* **L'iframe reste invisible jusqu'à ce que Wistia ait fini de peindre.**

     C'est la réparation du saut que Rémy a vu sur `/lancement-appel` : « pendant
     un quart de seconde, on voit très bien le truc, et après, la miniature ».
     En se chargeant, le lecteur démarre son moteur vidéo et peint **une image
     de la vidéo**, puis pose sa miniature par-dessus. Relevé sur les messages
     que l'iframe envoie à la page : le moteur part (`engine-initialized`), et
     c'est environ 180 ms plus tard qu'arrive `transitiondone`, une fois la
     miniature en place. Le saut vit entre les deux.

     Notre affiche, dessous, est **la même image que la miniature de Wistia**
     (`app/affiches`) : tant que l'iframe est transparente, on voit donc déjà
     l'état final, et son apparition ne change rien à l'écran. Un clic reçu
     pendant ce temps atteint quand même l'iframe, l'opacité ne coupe pas les
     clics.

     **Un délai de secours** la montre deux secondes et demie après son entrée
     dans l'écran si le message n'arrive jamais, un changement de Wistia par exemple : une vidéo qu'on ne
     voit plus serait pire que le saut. La lecture demandée (`demandee`) la
     montre tout de suite, puisque c'est un rechargement qui démarre. */
  useEffect(() => {
    if (!natif || !(proche || lance)) return;
    /* L'écoute est installée ici aussi pour les iframes créées après coup
       (celles qui attendent d'approcher de l'écran) : le script est idempotent. */
    if (!window.__wistiaPret) new Function(ECOUTE_WISTIA)();
    if (window.__wistiaPret?.has(id)) {
      setPret(true);
      return;
    }
    const ecouter = (evenement: Event) => {
      if ((evenement as CustomEvent<string>).detail === id) setPret(true);
    };
    window.addEventListener("wistia-pret", ecouter);
    /* Le secours ne compte qu'à partir du moment où le lecteur est **dans
       l'écran** : Wistia n'envoie `transitiondone` qu'une fois entré dans la
       fenêtre, et une iframe préparée trois cents pixels plus bas l'attend
       légitimement. Un délai parti dès la création la montrait trop tôt, et le
       saut se produisait sous les yeux de qui défilait jusqu'à elle. */
    let secours = 0;
    const visible = new IntersectionObserver((entrees) => {
      if (entrees.some((e) => e.isIntersecting) && !secours) {
        secours = window.setTimeout(() => setPret(true), 2500);
        visible.disconnect();
      }
    });
    if (cadre.current) visible.observe(cadre.current);
    /* Et un dernier recours absolu, qui ne dépend de rien : un onglet qui ne
       se dessine pas ne déclenche ni l'observateur ni le message de Wistia, et
       une vidéo ne doit jamais pouvoir rester invisible. */
    const dernier = window.setTimeout(() => setPret(true), 5000);
    return () => {
      window.removeEventListener("wistia-pret", ecouter);
      visible.disconnect();
      window.clearTimeout(secours);
      window.clearTimeout(dernier);
    };
  }, [natif, proche, lance, id]);

  const optionsDeBase =
    natif && !demandee
      ? reglagesWistia
        ? OPTIONS_NATIF_WISTIA
        : OPTIONS_NATIF
      : reglagesWistia
        ? OPTIONS_WISTIA
        : OPTIONS;
  const options =
    couleur || debut
      ? (() => {
          const o = new URLSearchParams(optionsDeBase);
          if (couleur) o.set("playerColor", couleur);
          if (debut && debut > 0) o.set("time", String(Math.floor(debut)));
          return o;
        })()
      : optionsDeBase;
  const relais = sourcesAffiche(id, affiche);

  /* **La préconnexion aux serveurs de Wistia**, en mode natif seulement, là où
     l'iframe part sans clic. Elle ouvre la connexion (DNS, TCP, TLS) pendant
     que la page se charge au lieu d'attendre que l'iframe la demande : c'est
     plusieurs allers-retours de gagnés sur un téléphone en 4G. `fast.wistia.net`
     sert l'iframe, `fast.wistia.com` ses scripts, `embed-ssl.wistia.com` les
     morceaux de vidéo. React les remonte dans le `head` au rendu serveur. */
  if (natif) {
    preconnect("https://fast.wistia.net");
    preconnect("https://fast.wistia.com");
    preconnect("https://embed-ssl.wistia.com");
  }

  return (
    <div
      ref={cadre}
      className={cn(
        // Fond noir et non `bg-card` : le rapport 16/9 du cadre et celui de la
        // vidéo ne tombent jamais au pixel près, et le cheveu qui reste
        // laisserait voir la couleur du thème tout autour de l'image.
        // Le rayon est celui du reste du site, 5 px : une vidéo est un objet
        // qu'on regarde de près, pas une jonction pleine largeur.
        // Le rapport est toujours 16/9, celui dans lequel Wistia sert ses
        // vidéos. Un cadre de 2,4/1 a été essayé pour masquer les bandes
        // noires des enregistrements ; Rémy a tranché pour le 16/9.
        "relative isolate",
        carre ? "rounded-none" : "rounded-md",
        format ? "mx-auto" : "aspect-16/9",
        className,
      )}
      // Des dimensions lues à l'exécution : Tailwind ne génère pas de classe
      // pour elles, d'où le style.
      style={
        format
          ? {
              aspectRatio: `${format.largeur} / ${format.hauteur}`,
              maxWidth: `calc(85svh * ${format.largeur} / ${format.hauteur})`,
            }
          : undefined
      }
    >
      {/* **Le rognage vit dans un enfant, et pas sur le cadre lui-même.**

          C'est la réparation d'un vrai défaut, et il a demandé trois essais.
          Sur la page d'immersion, le cadre porte une rotation 3D : il devient
          alors son propre calque de composition, et **un `overflow: hidden`
          posé là ne rogne plus l'iframe qu'il contient**. Les quatre angles
          carrés du lecteur dépassaient de l'arrondi, puis, une fois l'iframe
          arrondie elle-même, c'est le filet clair qu'elle peint qui suivait la
          courbe.

          Un enfant qui ne porte, lui, aucune transformation rogne normalement.
          Le cadre garde donc la rotation et l'ombre, cet enfant garde le fond,
          le rayon et le rognage, et le débordement de trois pixels de l'iframe
          redevient ce qu'il a toujours été : un filet rentré sous un bord qui
          coupe vraiment.

          Le rayon est écrit aux deux endroits : dehors pour que l'ombre portée
          suive la forme, dedans pour rogner. */}
      <div
        className={cn(
          "absolute inset-0 overflow-hidden bg-black",
          carre ? "rounded-none" : "rounded-md",
        )}
      >
        {/* **L'affiche tient la place tant que l'iframe n'est pas là**, en mode
          natif : sans elle, on verrait un rectangle noir le temps que Wistia
          réponde. Elle est déjà servie par nous, donc elle ne coûte rien de
          plus. */}
        {/* **Elle reste sous l'iframe une fois celle-ci créée.** Retirée au
          moment où l'iframe arrivait, elle laissait un rectangle noir le temps
          que Wistia peigne son lecteur, soit plusieurs centaines de
          millisecondes sur un téléphone. Le lecteur est transparent
          (`wmode`) jusqu'à ce qu'il peigne, donc l'affiche se voit au travers
          et le passage de l'une à l'autre ne montre aucun trou. */}
        {natif ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={relais?.src ?? affiche}
            /* Sur téléphone, la version de 640 px : quatre fois moins de pixels
             pour un cadre de 375 px de large. */
            srcSet={
              relais?.srcSet ??
              (afficheMobile
                ? `${afficheMobile} 640w, ${affiche} 1280w`
                : undefined)
            }
            sizes={
              relais
                ? enGrille
                  ? TAILLES_GRILLE
                  : afficheDabord
                    ? TAILLES_DABORD
                    : TAILLES
                : afficheMobile
                  ? "(min-width: 896px) 832px, 100vw"
                  : undefined
            }
            alt=""
            aria-hidden
            width={1280}
            height={720}
            fetchPriority={prioritaire || afficheDabord ? "high" : undefined}
            /* Différée hors du haut de page : sans cela, l'affiche de Roland,
               deux écrans plus bas sur `/debuts`, partait à la même
               milliseconde que celle du haut et lui prenait la bande passante
               de l'image que Google chronomètre. */
            loading={prioritaire || afficheDabord ? undefined : "lazy"}
            className="absolute inset-0 size-full object-cover"
          />
        ) : null}

        {(natif && proche) || lance ? (
          // L'iframe déborde de trois pixels de chaque côté, et `overflow-hidden`
          // coupe ce qui dépasse.
          //
          // C'est un contournement, assumé comme tel. Trois mesures ont établi
          // d'où vient le liseré clair : le cadre et l'iframe ont exactement les
          // mêmes dimensions, avec zéro écart des quatre côtés ; en colorant le
          // cadre en rouge vif, aucun rouge n'apparaît, donc l'iframe le couvre
          // entièrement ; et en ouvrant l'URL de l'iframe en page principale, où
          // elle cesse d'être d'une autre origine, on voit que le lecteur peint
          // lui-même cette zone. Le faire déborder est la seule prise qui reste.
          //
          // Le prix est un rognage de moins d'un pour cent de l'image.
          <>
          {natif && prioritaire ? (
            <script dangerouslySetInnerHTML={{ __html: ECOUTE_WISTIA }} />
          ) : null}
          <iframe
            /* Une lecture demandée change la clé, donc remonte l'iframe avec
             `autoPlay` : c'est le rechargement qui la fait démarrer. */
            key={demandee ? "lecture" : "repos"}
            data-wistia={id}
            src={`https://fast.wistia.net/embed/iframe/${id}?${options}`}
            title={titre}
            allow="autoplay; fullscreen"
            allowFullScreen
            name={pilotable ? "wistia_embed" : undefined}
            /* L'adresse de l'iframe change avant l'hydratation quand le
               contact y est ajouté : voulu, voir `scriptEmailWistia`. */
            suppressHydrationWarning={emailContact}
            className={cn(
              pilotable && "wistia_embed",
              "absolute -inset-[3px] size-[calc(100%+6px)] border-0",
              natif && !pret && !demandee && "opacity-0",
            )}
          />
          {emailContact && natif && prioritaire ? (
            <script
              dangerouslySetInnerHTML={{ __html: scriptEmailWistia(id) }}
            />
          ) : null}
          </>
        ) : null}

        {!natif && !lance ? (
          <button
            type="button"
            onClick={() => setLance(true)}
            // Le libellé porte le titre et la durée : on décide de lancer une
            // vidéo de seize minutes autrement qu'une de trente secondes.
            aria-label={`Lire la vidéo, ${titre}, ${duree(secondes)}`}
            className="group absolute inset-0 cursor-pointer"
          >
            {/* L'image zoome au survol. C'est elle qui bouge, pas le cadre :
              `overflow-hidden` sur le parent la recadre, ce qui donne un
              mouvement contenu au lieu d'un bloc qui pousse ses voisins. */}
            <picture>
              {afficheMobile && !relais ? (
                <source media="(min-width: 768px)" srcSet={affiche} />
              ) : null}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={relais?.src ?? afficheMobile ?? affiche}
                srcSet={relais?.srcSet}
                sizes={relais ? TAILLES : undefined}
                alt={afficheAlt ?? ""}
                width={1280}
                height={720}
                loading="lazy"
                className="size-full scale-100 object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </picture>

            {/* Le voile global a disparu, sur décision de Rémy : il ternissait
              l'affiche, et c'est elle qu'on est venu regarder.

              Il portait un vrai rôle et il a fallu le remplacer, pas
              seulement le retirer. Il assombrissait toute l'image pour que le
              libellé blanc de la pilule tienne son contraste où qu'il tombe ;
              sans lui, c'est **la pilule qui doit le porter seule**, donc son
              fond passe de blanc translucide à noir à 55 %. Un texte sur une
              photo se mesure au pire cas, image entièrement blanche dessous :
              à 55 %, le blanc tient 4,76:1 ; à 50 %, il tombe à 3,98 et passe
              sous le seuil.

              Il ne reste qu'un voile au survol, comme réponse au geste. */}
            <span
              aria-hidden
              className="absolute inset-0 transition-colors duration-300 group-hover:bg-black/15"
            />

            {/* Ce n'est pas un vrai bouton : toute l'affiche est cliquable, et
              ceci n'en est que la marque visible. Un bouton dans un bouton
              serait du HTML invalide et donnerait deux cibles au clavier. */}
            <span
              aria-hidden
              className="absolute inset-0 flex items-center justify-center"
            >
              {/* Le disque.

                Il est la seule marque de lecture du site : la pilule portant
                « Voir la vidéo » a été retirée, sur décision de Rémy, y compris
                sur la vidéo du hero. Un disque de lecture se comprend sans
                qu'on l'écrive.

                `rounded-full` est une exception à la règle des 5 px, consignée
                dans `AGENTS.md` avec les autres commandes rondes du site.

                **Le disque est foncé et le triangle blanc**, et c'est la
                réparation d'une panne, pas un changement de goût.

                Le triangle était peint en `var(--bande-nuit)`, un jeton qui
                **n'existe plus** : il est parti avec la bande bleue qu'il
                servait. Une référence `var()` sans valeur de repli ne tombe pas
                en erreur, elle laisse la propriété à sa valeur héritée : le
                remplissage retombait donc sur le noir par défaut et le contour
                sur la couleur de texte courante, claire en thème sombre. Ce que
                Rémy voyait, un triangle noir cerné d'un liseré blanc, n'avait
                jamais été choisi par personne. **Un jeton retiré doit être
                cherché partout où il est écrit**, sinon il laisse derrière lui
                des couleurs que personne n'a décidées et que rien ne signale.

                Le triangle est blanc dans les deux thèmes, sur décision de
                Rémy, et un triangle blanc demande un fond foncé : le disque
                repasse donc à 45 % de noir. Ce nombre est mesuré. Un signe posé
                sur une photo se mesure au pire cas, image entièrement blanche
                dessous : à 45 %, le blanc y tient 3,35:1 ; à 35 %, il tombe à
                2,46 et disparaît sur un visage en pleine lumière.

                **Pas de filet**, et pas de changement d'échelle au survol : les
                deux dessinaient un bord au moment précis où le disque bouge, et
                sur une surface floutée ce bord se voit. La réponse au geste est
                la couleur, qui passe au bleu du site, et rien d'autre.

                Le flou est la troisième exception du projet à « le flou va
                derrière, jamais devant ». Il est ici chez lui : ce qui passe
                dessous est justement l'image. Mais il n'apporte **aucun**
                contraste, un flou ne changeant pas la luminosité moyenne de ce
                qu'il brouille : il s'ajoute à la densité du fond, il ne la
                remplace pas. */}
              <span className="flex size-20 items-center justify-center rounded-full bg-black/45 backdrop-blur-md transition-colors duration-300 group-hover:bg-primary sm:size-24">
                {/* Le triangle est décalé d'un cheveu : son centre optique n'est
                  pas son centre géométrique, et centré au pixel il paraît collé
                  à gauche.

                  **Le remplissage et le trait sont blancs tous les deux**, et
                  c'est ce qui retire le liseré : les icônes Lucide sont des
                  tracés, donc un remplissage d'une couleur et un contour d'une
                  autre dessinent un cerne. Une seule couleur donne une forme
                  pleine.

                  Rien ne change au survol : le disque passe au bleu du site, où
                  le blanc tient 5,6:1. La couleur du signe n'a donc pas à
                  suivre celle de son fond, comme c'était le cas quand le
                  triangle était sombre. */}
                <Play className="ml-[4px] size-8 fill-white text-white sm:size-9" />
              </span>
            </span>

            {/* La légende, sur son voile.

              Le voile n'est pas décoratif : un texte posé sur une photo se
              mesure au pire cas, image entièrement blanche dessous. À 70 % de
              noir, le blanc y tient 8,5:1, et c'est ce qui garantit le seuil,
              pas le hasard du cadrage.

              `aria-hidden` : le nom et la durée sont déjà dans l'`aria-label`
              du bouton, et les répéter ferait tout annoncer deux fois. */}
            {legende ? (
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 block bg-gradient-to-t from-black/95 via-black/70 to-transparent px-4 pt-20 pb-4 text-left sm:px-6 sm:pb-5"
              >
                {legende}
              </span>
            ) : null}

            {/* La durée ne s'affiche que si rien d'autre n'occupe le bas.

              Sur une carte de témoignage, la légende y est déjà et la référence
              n'en porte pas. Sur le hero, le coin est libre et l'information
              vaut d'être lue : on décide de lancer une vidéo de seize minutes
              autrement qu'une de trente secondes. Dans les deux cas elle reste
              annoncée par l'`aria-label` du bouton, donc rien n'est perdu pour
              qui ne voit pas l'écran. */}
            {legende ? null : (
              <span
                aria-hidden
                className="absolute right-3 bottom-3 rounded-md bg-black/70 px-2 py-1 text-xs font-semibold text-white tabular-nums"
              >
                {duree(secondes)}
              </span>
            )}
          </button>
        ) : null}
      </div>
    </div>
  );
}
