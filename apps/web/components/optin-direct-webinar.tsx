import { BanniereGenesis } from "@/components/banniere-genesis";
import { PiedGenesis } from "@/components/gabarit-genesis";
import { CompteurVue } from "@/components/compteur-vue";
import {
  FenetreCourseModele,
  InscriptionCourseModele,
  OuvreInscription,
  type VersionOptin,
} from "@/components/inscription-course-modele";
import { optinCourseModele, type Segment } from "@/contenu/course-modele";
import type { SegmentC } from "@/contenu/direct-webinar-p";
import type { TunnelInscription } from "@/lib/tunnel-inscription";
import { insecables } from "@/lib/typographie";
import { Fragment } from "react";

/**
 * **Les pages d'opt-in des Direct Webinar**, sorties des pages de N le 2
 * décembre 2026 pour servir aussi Direct Webinar (P) : chaque page ne dit
 * plus que son tunnel, sa version et ses textes.
 *
 * - `OptinVersionA` : la version A de N (`/course-modele/o5dfv`), la copie de
 *   `funnels.club/course-2025-fb` sur le dessin de Formation Genesis ; la
 *   version A de P (`/inscription/wimot`) est la même page ;
 * - `OptinCarte` : la version B de N (`/course-modele/zvb5y`), le titre
 *   centré puis la carte photo, promesse, liste et bouton ; la version B de
 *   P la reprend telle quelle, et sa version C (`/inscription/6otdb`) au même
 *   dessin, avec le texte et l'image de `funnels.club/course-2026`.
 *
 * Chaque version compte sa visite deux fois dans le CRM (`optin`, puis
 * `optin-<version>`), et sa fenêtre dit au CRM de quelle version vient
 * l'inscription.
 */

/** Une phrase en morceaux : le texte, ses passages en gras ou soulignés. */
export function Phrase({ segments }: { segments: (Segment | SegmentC)[] }) {
  return segments.map((segment, i) =>
    typeof segment === "string" ? (
      <Fragment key={i}>{insecables(segment)}</Fragment>
    ) : "gras" in segment ? (
      <strong key={i}>{segment.gras}</strong>
    ) : (
      <u key={i} className="underline-offset-[0.12em]">
        {segment.souligne}
      </u>
    ),
  );
}

/** Les deux compteurs d'une version : l'opt-in, puis la version. */
function Compteurs({
  tunnel,
  version,
}: {
  tunnel: TunnelInscription;
  version: VersionOptin;
}) {
  return (
    <>
      <CompteurVue tunnel={tunnel.cle} etape="optin" />
      <CompteurVue tunnel={tunnel.cle} etape={`optin-${version}`} />
    </>
  );
}

/**
 * **La version A** : le titre et le sous-titre surligné, puis la photo à
 * gauche, l'accroche, la liste et le bouton à droite (voir la page de N
 * pour les mesures).
 */
export function OptinVersionA({ tunnel }: { tunnel: TunnelInscription }) {
  const { titre, sousTitre, photo, accroche, points } = optinCourseModele;

  return (
    <>
    <main className="bg-[var(--genesis-fond)] text-[var(--genesis-encre)]">
      {/* Une seule fenêtre d'inscription pour toute la page : les boutons,
          la photo et la tuile du logo l'ouvrent, sur demande de Rémy. */}
      <FenetreCourseModele version="a" tunnel={tunnel}>
      {/* La visite compte dans l'opt-in du CRM, et dans sa version A. */}
      <Compteurs tunnel={tunnel} version="a" />
      <BanniereGenesis
        autourDuLogo={(tuile) => (
          <OuvreInscription libelle="Voir la vidéo gratuite">
            {tuile}
          </OuvreInscription>
        )}
      />

      <header className="mx-auto max-w-[960px] px-5 pt-5 sm:px-8 sm:pt-6">
        {/* Le seul `h1` de la page : le titre de la page ClickFunnels.
            **Sur une ligne en large**, comme la référence : à 44 px et à
            l'espacement de Genesis, il demande 930 px pour 896 de colonne
            et passait sur deux lignes jusque sur un grand écran. 40 px le
            font tenir dès 1 024 px de large. */}
        <h1 className="text-[clamp(1.75rem,7.5vw,2.75rem)] leading-[1.1] font-bold tracking-[0.02em] text-balance lg:text-[2.5rem]">
          {insecables(titre)}
        </h1>
        <p className="mt-3 text-lg leading-[1.6] tracking-[0.02em] text-pretty sm:text-2xl">
          <span className="bg-[var(--genesis-surligne)] box-decoration-clone">
            <Phrase segments={sousTitre} />
          </span>
        </p>
      </header>

      {/* La photo à gauche, l'accroche, la liste et le bouton à droite.
          Empilés sur téléphone, la photo en premier comme sur la page
          ClickFunnels, **et un premier bouton juste sous elle** : sur
          téléphone, la page en a deux, l'un sous la photo, l'autre au
          bout de la liste. */}
      {/* Les mesures de la référence, relevées à 1 395 px : deux colonnes
          de 523 px à 32 px l'une de l'autre, la colonne de texte centrée
          sur la photo, son bouton au ras du bas de l'image. À 1 065 px de
          large, les colonnes ne faisaient que 485 px : le dernier point
          passait sur deux lignes et le bouton tombait 68 px sous la photo. */}
      <section
        aria-label="Inscription"
        className="mx-auto grid max-w-[1142px] grid-cols-1 items-start gap-6 px-5 pt-6 sm:px-8 md:grid-cols-2 md:items-center md:gap-8 md:pt-8"
      >
        <OuvreInscription libelle="Voir la vidéo gratuite" className="w-full">
          <img
            src={photo.src}
            alt={photo.alt}
            width={photo.largeur}
            height={photo.hauteur}
            fetchPriority="high"
            className="aspect-video w-full object-cover"
          />
        </OuvreInscription>
        <div className="md:hidden">
          <InscriptionCourseModele />
        </div>
        <div className="flex flex-col gap-4 text-[17px] leading-[1.5] sm:text-xl">
          <p className="text-pretty">
            <Phrase segments={accroche} />
          </p>
          <ul className="flex list-disc flex-col gap-1 pl-7 marker:text-[var(--genesis-encre)]">
            {points.map((point) => (
              <li key={point.suite} className="text-pretty">
                {point.surligne ? (
                  <>
                    <span className="bg-[var(--genesis-rose)] box-decoration-clone">
                      {point.surligne}
                    </span>{" "}
                  </>
                ) : null}
                {insecables(point.suite)}
              </li>
            ))}
          </ul>
          <InscriptionCourseModele />
        </div>
      </section>
      </FenetreCourseModele>
    </main>
    {/* Le pied de page, sur l'opt-in seulement : le gabarit du tunnel ne le
        pose plus (voir `layout.tsx`). */}
    <PiedGenesis />
    </>
  );
}

/** Ce qu'une page au dessin de la version B affiche. */
export type ContenuCarte = {
  titre: (Segment | SegmentC)[];
  /** L'astérisque sous le titre. */
  note: string | (Segment | SegmentC)[];
  image: { src: string; largeur: number; hauteur: number; alt: string };
  /**
   * La pastille « Cliquez pour activer le son » et le bouton lecture posés
   * sur la photo (la B de N). L'image de la C les porte déjà, dessinés.
   */
  surImage: boolean;
  promesse: string;
  points: string[];
  bouton: string;
  /**
   * **Le titre aux proportions de sa référence** (la version C de P,
   * `funnels.club/course-2026`, Rémy le 2 décembre 2026) : sur toute la
   * largeur de la carte, **trois lignes sur ordinateur** (40 px, la plus
   * grande taille qui y tienne en PT Serif ; 45 px en Source Sans là-bas),
   * 28 px sur téléphone comme là-bas, et **les mots en gras en bleu**, dans
   * le titre comme dans l'astérisque. Sans lui, le titre de la B.
   */
  titreReference?: boolean;
};

/**
 * **Le dessin de la version B** : le titre au milieu en haut, l'astérisque
 * dessous, puis une carte blanche à ombre douce (celle de la fenêtre
 * d'inscription), l'image à gauche, la promesse, la liste et le bouton à
 * droite. Empilés sur téléphone, dans le même ordre. L'image et le bouton
 * ouvrent **la même fenêtre** que la version A.
 */
export function OptinCarte({
  tunnel,
  version,
  contenu,
}: {
  tunnel: TunnelInscription;
  version: VersionOptin;
  contenu: ContenuCarte;
}) {
  const { titre, note, image, surImage, promesse, points, bouton, titreReference } =
    contenu;

  return (
    <>
      <main className="bg-[var(--genesis-fond)] text-[var(--genesis-encre)]">
        <FenetreCourseModele version={version} tunnel={tunnel}>
          {/* La visite compte dans l'opt-in du CRM, et dans sa version. */}
          <Compteurs tunnel={tunnel} version={version} />

          <header
            className={
              titreReference
                ? "mx-auto max-w-[1142px] px-5 pt-10 text-center sm:px-8 sm:pt-16"
                : "mx-auto max-w-[1000px] px-5 pt-10 text-center sm:px-8 sm:pt-16"
            }
          >
            {/* Le titre au milieu, en grand, ses mots-clés en gras. Aux
                proportions de sa référence pour la C (`titreReference`) :
                trois lignes sur ordinateur, le gras en bleu. */}
            <h1
              className={
                titreReference
                  ? "text-[28px] leading-[1.2] font-normal text-balance md:text-[clamp(2rem,3.5vw,2.5rem)] md:leading-[1.1] [&_strong]:text-[var(--genesis-bleu-texte)]"
                  : "text-[clamp(1.875rem,7.2vw,3.25rem)] leading-[1.15] font-normal tracking-[0.01em] text-balance"
              }
            >
              <Phrase segments={titre} />
            </h1>
            {/* Bien plus gros que la référence pour la B, sur demande de
                Rémy ; à la taille de la sienne pour la C (26 px, 20 px). */}
            <p
              className={
                titreReference
                  ? "mt-3 text-[20px] leading-[1.2] sm:mt-4 md:text-[26px] [&_strong]:text-[var(--genesis-bleu-texte)]"
                  : "mt-3 text-xl sm:mt-4 sm:text-3xl"
              }
            >
              {typeof note === "string" ? note : <Phrase segments={note} />}
            </p>
          </header>

          <section
            aria-label="Inscription"
            className="mx-auto max-w-[1142px] px-5 pt-8 pb-12 sm:px-8 sm:pt-10 sm:pb-16"
          >
            <div className="grid grid-cols-1 gap-6 bg-white p-4 shadow-[0_0_39px_-8px_rgba(0,0,0,0.15)] sm:p-6 md:grid-cols-[1.1fr_1fr] md:items-center md:gap-8">
              {/* L'image, avec le bouton lecture de la référence : elle
                  ouvre la fenêtre, comme celle de la version A. */}
              <OuvreInscription libelle={bouton} className="relative w-full">
                <img
                  src={image.src}
                  alt={image.alt}
                  width={image.largeur}
                  height={image.hauteur}
                  fetchPriority="high"
                  className="aspect-video w-full object-cover"
                />
                {surImage ? (
                  <>
                    {/* « Cliquez pour activer le son », comme sur la
                        référence, sur demande de Rémy : la photo se lit
                        comme une vidéo. **En bas à droite et plus petite sur
                        téléphone** : en haut, elle masquait le visage. */}
                    <span
                      aria-hidden
                      data-rond
                      className="absolute right-2 bottom-2 flex items-center gap-1.5 rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-medium text-white sm:top-4 sm:right-4 sm:bottom-auto sm:gap-2 sm:px-3 sm:py-1.5 sm:text-sm"
                    >
                      Cliquez pour activer le son
                      <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 sm:size-4">
                        <path
                          d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"
                          fill="currentColor"
                        />
                      </svg>
                    </span>
                    <span
                      aria-hidden
                      className="absolute top-1/2 left-1/2 flex h-[18%] min-h-11 w-[15%] min-w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-[color-mix(in_srgb,var(--genesis-bleu)_88%,transparent)]"
                    >
                      <svg viewBox="0 0 24 24" className="h-1/2 w-auto text-white">
                        <path d="M8 5v14l11-7z" fill="currentColor" />
                      </svg>
                    </span>
                  </>
                ) : null}
              </OuvreInscription>
              {/* Sur téléphone, un premier bouton juste sous l'image, comme
                  sur la version A, sur demande de Rémy. */}
              <div className="md:hidden">
                <InscriptionCourseModele
                  libelle={bouton}
                  className="min-h-14 px-4 text-[18px] normal-case"
                />
              </div>

              <div className="flex flex-col gap-3">
                <p className="text-lg leading-snug font-bold sm:text-xl">
                  {promesse}
                </p>
                <ul className="flex flex-col gap-2 text-[17px] leading-[1.5] sm:text-lg">
                  {points.map((point) => (
                    <li key={point} className="flex gap-2 text-pretty">
                      {/* La petite flèche de la référence, au bleu du
                          tunnel. */}
                      <span
                        aria-hidden
                        className="mt-[0.55em] size-0 shrink-0 border-y-[5px] border-l-[7px] border-y-transparent border-l-[var(--genesis-bleu)]"
                      />
                      <span>{insecables(point)}</span>
                    </li>
                  ))}
                </ul>
                <InscriptionCourseModele
                  libelle={bouton}
                  className="mt-2 min-h-14 px-4 text-[18px] normal-case sm:min-h-16 sm:text-2xl"
                />
              </div>
            </div>
          </section>
        </FenetreCourseModele>
      </main>
      {/* Le pied de page, comme sur la version A. */}
      <PiedGenesis />
    </>
  );
}

/** Le contenu de la version B de N, photo et pastilles comprises. */
export const contenuCarteB = (
  b: {
    titre: Segment[];
    note: string;
    promesse: string;
    points: string[];
    bouton: string;
  },
): ContenuCarte => ({
  ...b,
  image: optinCourseModele.photo,
  surImage: true,
});
