import { BoutonGenesis } from "@/components/bouton-genesis";
import { CartesTemoignage } from "@/components/cartes-temoignage";
import { CompteurPreparation } from "@/components/tunnel-appel";
import { LecteurVideo } from "@/components/lecteur-video";
import { LogoFunnels } from "@/components/logo-funnels";
import { NavAncres } from "@/components/nav-ancres";
import { SectionEquipe } from "@/components/section-equipe";
import { SectionMur } from "@/components/section-mur";
import {
  ancresInsideFormateurs,
  avisInsideFormateurs,
  coachingInsideFormateurs,
  identiteInsideFormateurs,
  modeleInsideFormateurs,
  plateformeInsideFormateurs,
} from "@/contenu/inside-formateurs";
import { temoignages } from "@/contenu/site";
import { insecables } from "@/lib/typographie";
import { CircleCheck } from "lucide-react";
import type { Metadata } from "next";
import { Fragment } from "react";

/**
 * **`go.funnels.club/inside-formateurs`**, la page de préparation à l'appel
 * de démonstration (Rémy, 30 novembre 2026) : la copie de la page
 * ClickFunnels du même nom, **à peu près telle quelle**, dans le même ordre
 * (la plateforme, trois témoignages, le modèle, le coaching, les
 * entretiens), mais **au dessin de la confirmation de Course modèle** : fond
 * et titres du tunnel, lecteurs carrés, bouton bleu à angles droits. Le
 * bouton de la confirmation B y mène.
 *
 * **C'est l'étape #5 de Course modèle dans le CRM** (« Page de
 * préparation », `funnels.ts`) : ses visites s'y comptent sous l'étape
 * `preparation`, déclarée dans `ETAPES_MESUREES`.
 *
 * **Les vidéos sont les lecteurs Wistia tels quels** (Rémy, 30 novembre
 * 2026) : ni carte blanche autour, ni affiche ni bouton à nous par-dessus,
 * seulement l'ombre légère de la vidéo de la confirmation B. Chaque lecteur
 * ne se charge qu'à l'approche de l'écran (`loading="lazy"` du mode
 * `natif`) : les dix-huit ne partent pas à l'ouverture de la page.
 */
export const metadata: Metadata = {
  title: { absolute: identiteInsideFormateurs.titrePage },
  description: identiteInsideFormateurs.description,
  alternates: { canonical: "https://go.funnels.club/inside-formateurs" },
};

/** L'ombre légère sous une vidéo, celle de la confirmation B. */
const OMBRE = "shadow-[0_6px_24px_-8px_rgba(0,0,0,0.22)]";

/** Un titre de section, celui de la carte de la confirmation. */
const TITRE =
  "titre text-center text-[1.625rem] leading-tight text-balance sm:text-4xl";

/** Les ancres sous la barre du haut, qui reste collée. */
const SECTION = "scroll-mt-16 mx-auto max-w-[960px] px-5 sm:px-8";

/** La durée et le nom d'un entretien, lus là où ils sont écrits. */
const entretien = (id: string) => temoignages.find((t) => t.id === id);

export default function InsideFormateurs() {
  const plateforme = plateformeInsideFormateurs;
  const modele = modeleInsideFormateurs;
  const coaching = coachingInsideFormateurs;
  const avis = avisInsideFormateurs;

  return (
    <main className="bg-[var(--genesis-fond)] pb-16 text-[var(--genesis-encre)] sm:pb-24">
      {/* L'étape #5 de Course modèle dans le CRM, « Page de préparation »
          (Rémy, 30 novembre 2026) : la visite compte sous `preparation`, et
          sous Direct Webinar (P) pour qui vient de sa prise d'appel (2
          décembre 2026, `lib/tunnel-appel.ts`). */}
      <CompteurPreparation />
      {/* La barre du haut de la page source : le logo, puis les quatre
          ancres, dans l'ordre de la page, l'onglet actif souligné en bleu.
          Collée en haut, sur le fond du tunnel. */}
      <nav
        aria-label="Sections de la page"
        className="sticky top-0 z-30 border-b border-black/10 bg-[var(--genesis-fond)]"
      >
        <div className="mx-auto flex h-12 max-w-[960px] items-center justify-between gap-3 px-5 sm:px-8">
          <span className="flex shrink-0 items-center gap-1.5 font-[family-name:var(--font-genesis-bouton)] text-[13px]">
            <LogoFunnels className="size-[18px]" />
            <span className="max-sm:sr-only">Funnels.club</span>
          </span>
          {/* L'onglet de la section où l'on est, au clic comme au défilement
              (Rémy) : `NavAncres`. */}
          <NavAncres
            ancres={ancresInsideFormateurs}
            className="flex items-center gap-3.5 font-[family-name:var(--font-genesis-bouton)] text-[12px] font-bold tracking-[0.04em] uppercase sm:gap-7 sm:text-[13px]"
          />
        </div>
      </nav>

      {/* LA PLATEFORME : le titre, ses trois points, la vidéo. */}
      <section id="programme" className={`${SECTION} pt-8 sm:pt-12`}>
        <h1 className={TITRE}>{insecables(plateforme.titre)}</h1>
        {/* Sur une seule rangée, ordinateur comme téléphone (Rémy). Sur
            téléphone, **un bandeau blanc, trois mots sur une ligne chacun,
            séparés par un filet, sans la coche** (Rémy) : à 12 px, les trois
            mots font 290 px pour 335 disponibles à 375 px d'écran (mesuré).
            La taille suit la largeur de l'écran (12 px à 375, 13 px dès
            406), pour tenir aussi sur un téléphone de 360 px. Sur
            ordinateur, les trois pastilles de toujours, coche comprise. */}
        <ul className="mt-5 flex divide-x divide-black/[0.08] bg-white shadow-[0_0_24px_-8px_rgba(0,0,0,0.18)] sm:mt-6 sm:flex-wrap sm:justify-center sm:gap-4 sm:divide-x-0 sm:bg-transparent sm:shadow-none">
          {plateforme.points.map((point) => (
            <li
              key={point}
              className="flex flex-auto items-center justify-center gap-2 px-1.5 py-3 text-[clamp(11px,3.2vw,13px)] font-bold whitespace-nowrap sm:flex-none sm:bg-white sm:px-3.5 sm:py-2 sm:text-[17px] sm:shadow-[0_0_24px_-8px_rgba(0,0,0,0.18)]"
            >
              <CircleCheck
                aria-hidden
                className="size-[18px] shrink-0 text-[var(--genesis-bleu)] max-sm:hidden"
                strokeWidth={2.25}
              />
              {point}
            </li>
          ))}
        </ul>
        <div className={`${OMBRE} mt-6 sm:mt-8`}>
          <LecteurVideo
            id={plateforme.video.id}
            titre={plateforme.video.titre}
            secondes={plateforme.video.secondes}
            affiche={`/temoignages/${plateforme.video.id}.jpg`}
            afficheAlt={plateforme.video.titre}
            natif
            carre
          />
        </div>
      </section>

      {/* LES TROIS TÉMOIGNAGES, sous la vidéo : les cartes de `/immersion`
          (Rémy, 30 novembre 2026), le résultat de chacun en gros, **sans la
          fenêtre de l'entretien** qu'elles y ouvrent : la carte ne se clique
          pas et ne grossit pas au survol. Les entretiens sont plus bas. Le
          filet de la carte grise de la confirmation B autour (Rémy). */}
      <section aria-label="Témoignages" className={`${SECTION} pt-8 sm:pt-10`}>
        <CartesTemoignage fenetre={false} bordure />
      </section>

      {/* LE MODÈLE : la vidéo, la fiche, le schéma. */}
      <section id="strategie" className={`${SECTION} pt-14 sm:pt-20`}>
        <h2 className={TITRE}>{insecables(modele.titre)}</h2>
        <div className="mt-6 flex flex-col items-center gap-6 sm:mt-8">
          <div className={`${OMBRE} w-full`}>
            <LecteurVideo
              id={modele.video.id}
              titre={modele.video.titre}
              secondes={modele.video.secondes}
              affiche={`/temoignages/${modele.video.id}.jpg`}
              afficheAlt={modele.video.titre}
              natif
              carre
            />
          </div>
          <BoutonGenesis
            href={modele.fiche.href}
            nouvelOnglet
            // Sur une ligne sur téléphone (Rémy) : à 19 px, le plancher du
            // bouton, sans l'espacement des lettres et à 8 px des bords, le
            // libellé tient dès 354 px d'écran (mesuré : 298 px).
            className="w-full flex-col gap-1 max-sm:px-2 max-sm:tracking-normal sm:w-fit sm:min-w-[26rem] sm:px-12"
          >
            {modele.fiche.libelle}
            <span className="font-[family-name:var(--font-genesis)] text-[14px] font-normal tracking-normal normal-case opacity-90">
              {modele.fiche.action}
            </span>
          </BoutonGenesis>
          <p className="text-center text-[16px] sm:text-[17px]">
            {modele.schema.avant}
            <a
              href={modele.schema.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[var(--genesis-bleu)] underline underline-offset-[3px] hover:no-underline"
            >
              {modele.schema.lien}
            </a>
          </p>
        </div>
      </section>

      {/* LE COACHING : le texte, puis les deux extraits côte à côte. */}
      <section id="coaching" className={`${SECTION} pt-14 sm:pt-20`}>
        <h2 className={TITRE}>{insecables(coaching.titre)}</h2>
        {/* Sur deux lignes égales sur ordinateur (Rémy) : 46 rem de large,
            lignes équilibrées (mesuré : 699 et 669 px). */}
        <p className="mx-auto mt-4 max-w-[36rem] text-center text-[17px] leading-[1.6] text-pretty sm:max-w-[46rem] sm:text-xl sm:text-balance">
          {coaching.texte.map((morceau, i) =>
            typeof morceau === "string" ? (
              <Fragment key={i}>{insecables(morceau)}</Fragment>
            ) : (
              <strong key={i}>{morceau.gras}</strong>
            ),
          )}
        </p>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-5 md:grid-cols-2">
          {coaching.extraits.map((extrait) => (
            <div key={extrait.id} className={OMBRE}>
              <LecteurVideo
                id={extrait.id}
                titre={extrait.titre}
                secondes={extrait.secondes}
                affiche={`/temoignages/${extrait.id}.jpg`}
                afficheAlt={extrait.titre}
                natif
                carre
              />
            </div>
          ))}
        </div>
      </section>

      {/* LES ENTRETIENS : les quatorze de la page source, deux par rangée. */}
      <section id="avis" className={`${SECTION} pt-14 sm:pt-20`}>
        <h2 className={TITRE}>{insecables(avis.titre)}</h2>
        {/* Sur une ligne sur ordinateur (Rémy) : sans la largeur maximale,
            la phrase tient dans la colonne. */}
        <p className="mx-auto mt-3 max-w-[36rem] text-center text-[17px] leading-[1.6] text-pretty sm:max-w-none sm:text-xl">
          {insecables(avis.sousTitre)}
        </p>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-5 md:grid-cols-2">
          {avis.entretiens.map((id) => {
            const t = entretien(id);
            if (!t) return null;
            const titre = `Entretien avec ${t.nom}`;
            return (
              <div key={id} className={OMBRE}>
                <LecteurVideo
                  id={id}
                  titre={titre}
                  secondes={t.secondes}
                  affiche={`/temoignages/${id}.jpg`}
                  afficheAlt={titre}
                  natif
                  carre
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* LE MUR DE LA COMMUNAUTÉ, sous les vidéos (Rémy, 30 novembre 2026) :
          celui des confirmations, « Quelques résultats clients partagés dans
          notre groupe privé ». */}
      <SectionMur />

      {/* « Notre équipe », sous le mur, dans l'ordre des confirmations
          (Rémy, 30 novembre 2026). */}
      <SectionEquipe />
    </main>
  );
}
