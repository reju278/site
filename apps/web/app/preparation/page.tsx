import { CartesTemoignageFixes } from "@/components/carte-temoignage";
import { CitationRisque } from "@/components/citation-risque";
import { ConsigneVideo } from "@/components/consigne-video";
import { EntretienEnAvant } from "@/components/entretien-en-avant";
import { FaqAccordeon } from "@/components/faq-accordeon";
import { GrilleEntretiens } from "@/components/grille-entretiens";
import { LecteurVideo } from "@/components/lecteur-video";
import { ParticulesHero } from "@/components/particules-hero";
import { SectionEquipe } from "@/components/section-equipe";
import { SemisPoints } from "@/components/semis-points";
import { TitreRoulant } from "@/components/titre-roulant";
import { confirmationCourseModele } from "@/contenu/course-modele";
import { entretiensPile } from "@/contenu/entretiens-pile";
import {
  identitePreparation,
  presentationPreparation,
} from "@/contenu/preparation";
import { insecables } from "@/lib/typographie";

import { cn } from "@repo/ui/lib/utils";
import type { Metadata } from "next";
import { avecReglages } from "@/lib/reglages-seo";

/**
 * La page de préparation, qu'on reçoit après avoir réservé un appel.
 *
 * Elle reprend `www.funnels.club/parfait-confirmation` dans le dessin
 * d'`/immersion`, sur demande de Rémy : **le hero est celui d'`/immersion`**,
 * mêmes composants et mêmes classes, pour que les deux pages suivent les
 * mêmes corrections. Seul son contenu change. Voir l'issue #4.
 *
 * **Sous le hero, les sections de la confirmation de Course modèle** (Rémy,
 * 11 décembre 2026) : les trois avis écrits, la citation de Warren Buffett,
 * Roland, la FAQ sans la formation gratuite, les autres histoires en vidéo et
 * l'équipe. Elles remplacent la galerie des entretiens d'`/immersion`.
 *
 * Tout ce qui est écrit dans le code d'`/immersion` sur le hero vaut ici et
 * n'est pas recopié : `data-hero` et `--jonction`, la lèvre posée hors du
 * conteneur de l'image, la vidéo inclinée qui se redresse au défilement.
 *
 * **Le plan de titres est refait**, comme sur `/immersion` : la page source
 * met sa bande et son titre en `h2`, et le titre des entretiens en `h1`. Ici un
 * seul `h1`, le titre de la vidéo, et les sections en `h2`.
 */

const metadonnees: Metadata = {
  title: identitePreparation.titrePage,
  description: identitePreparation.description,
};

export default function Preparation() {
  const { consigne, titre, sousTitre, video } = presentationPreparation;

  return (
    <>
      <div id="haut" />

      {/* La consigne de la page, en notification en bas de l'écran, sur
          demande de Rémy. */}
      <ConsigneVideo {...consigne} video={video.id} />

      {/* LE HERO, celui d'`/immersion` au caractère près. */}
      <section
        id="presentation"
        data-hero
        className="relative isolate flex flex-col px-5 pt-20 sm:min-h-[calc(100svh+var(--part-cachee))] sm:pt-24"
      >
        <div
          data-bande-sombre
          className="absolute inset-x-0 top-0 bottom-[calc(var(--jonction)-88px)] -z-10 overflow-hidden bg-[var(--fond-hero)]"
        >
          <picture>
            <source media="(min-width: 768px)" srcSet="/fond-hero.jpg" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/fond-hero-mobile.jpg"
              alt=""
              width={1920}
              height={1097}
              fetchPriority="high"
              className="size-full object-cover object-bottom"
            />
          </picture>
          <div aria-hidden className="absolute inset-0 bg-black/55" />
          <ParticulesHero />
        </div>

        <div
          aria-hidden
          className="absolute inset-x-0 -z-10 h-24 rounded-t-[var(--rayon-jonction)] bg-background"
          style={{ bottom: "calc(var(--jonction) - 96px)" }}
        />

        <div className="mx-auto flex w-full max-w-[var(--largeur-video)] flex-1 flex-col">
          <div className="mx-auto mt-auto flex max-w-4xl flex-col items-center text-center">
            {/* Le corps du titre d'`/immersion`, depuis que le sous-titre en
                est sorti : il ne reste que quarante caractères. */}
            <TitreRoulant
              as="h1"
              segments={titre}
              className="titre text-[2rem] text-balance text-white sm:text-5xl lg:text-6xl"
            />

            {/* Le sous-titre, sur la ligne suivante et en corps de texte, sur
                demande de Rémy : le titre s'arrête sur le sujet de la vidéo,
                ceci dit à qui elle s'adresse. Du blanc en dur à 90 % sur la
                photographie, comme le titre. */}
            <p className="mt-5 text-lg leading-snug text-balance text-white/90 sm:text-2xl">
              {insecables(sousTitre)}
            </p>
          </div>

          <div className="scene-video mt-8 w-full sm:mt-10">
            <LecteurVideo
              id={video.id}
              titre={video.titre}
              secondes={video.secondes}
              affiche={`/temoignages/${video.id}.jpg`}
              afficheAlt="Présentation du parfait tunnel de vente"
              natif
              className="video-bascule shadow-[0_30px_70px_-25px_rgba(0,0,0,0.55)]"
            />
          </div>
        </div>
      </section>

      {/* LES SECTIONS DE LA CONFIRMATION DE COURSE MODÈLE, dans son ordre,
          sur demande de Rémy le 11 décembre 2026, à la place de la galerie
          des entretiens d'`/immersion`. Mêmes composants que la confirmation
          (`merci-course-modele.tsx`), pour que les deux pages ne divergent
          pas ; leurs couleurs suivent ici le thème de la page (voir le
          gabarit). */}

      {/* Les trois avis écrits, sur le semis de points qui était derrière la
          galerie. Plus d'air au-dessus que le reste : la vidéo du hero
          déborde sur la page. */}
      <div className="relative isolate">
        <SemisPoints
          className={cn(
            "pointer-events-none absolute inset-0 -z-10 text-border",
            "[mask-image:linear-gradient(to_right,transparent,#000_14%,#000_86%,transparent),linear-gradient(to_bottom,transparent,#000_6%,#000_94%,transparent)]",
            "[mask-composite:intersect] [-webkit-mask-composite:source-in]",
          )}
        />
        <section
          id="avis"
          aria-label="Avis"
          className="mx-auto max-w-[960px] scroll-mt-24 px-5 pt-16 pb-4 sm:px-8 sm:pt-20"
        >
          <CartesTemoignageFixes />
        </section>
      </div>

      <CitationRisque />

      <EntretienEnAvant />

      {/* La FAQ sans sa première question, la formation gratuite : on arrive
          ici après l'avoir vue (Rémy). */}
      <FaqAccordeon formation={false} />

      {/* Les autres histoires en vidéo, sur deux colonnes, sans Roland (déjà
          au-dessus) ni ceux que Rémy a retirés, comme sur la confirmation.
          L'ancre « avis » reste aux trois avis écrits. */}
      <GrilleEntretiens
        id="histoires"
        entretiens={entretiensPile.filter(
          (e) =>
            e.id !== confirmationCourseModele.entretienEnAvant &&
            !confirmationCourseModele.entretiensRetires.includes(e.id),
        )}
        couleur={confirmationCourseModele.video1.couleur}
      />

      <SectionEquipe />
    </>
  );
}

/** Les métadonnées de la page, avec les réglages SEO du CRM par-dessus. */
export async function generateMetadata(): Promise<Metadata> {
  return avecReglages("/preparation", metadonnees);
}
