import { FormulaireCalendly } from "@/components/formulaire-calendly";
import { identiteAppel, reservationAppel } from "@/contenu/appel";
import { appelCourseModele } from "@/contenu/course-modele";

import type { Metadata } from "next";
import { scriptContactLien } from "@/lib/contact-lien";
import { partageTunnel } from "@/lib/partage";
import { avecReglages } from "@/lib/reglages-seo";

/**
 * La page de réservation d'appel, servie sur `go.funnels.club/appel`.
 *
 * **Le formulaire Calendly de `/inscription/appel`**, sur demande de Rémy le
 * 14 décembre 2026 : « Candidature Funnels Club (P) »
 * (`appelCourseModele.calendlyP`, 30 min), avec les mêmes réglages
 * (préremplissage, hauteur, téléphone en `a1`). Il remplace notre
 * réservation par l'API de Calendly (`BlocReservation`, sur l'événement de
 * 45 min), que garde `/appel-relance-newsletter`.
 *
 * **Le formulaire seul, sans les compteurs de P** : la page n'est pas une
 * étape de son tunnel et ne pose pas son cookie (`MarqueTunnelAppel`). Mais
 * une réservation part sur l'événement de P, et Calendly la renvoie sur la
 * confirmation de P, qui la compte sous P.
 */

const metadonnees: Metadata = {
  title: identiteAppel.titrePage,
  description: identiteAppel.description,
  ...partageTunnel({
    titre: `${identiteAppel.titrePage} · Funnels Club`,
    description: identiteAppel.description,
    image: "appel",
    alt: "Réserve ton appel avec l'équipe Funnels Club",
  }),
};

export default function Appel() {
  return (
    <main id="reservation">
      {/* **Le relevé du lien d'e-mail**, en HTML brut et avant le formulaire :
          Calendly lit le contact pendant la lecture du HTML, il doit donc y
          être rangé avant. Prénom, nom, e-mail et téléphone sortent de
          l'adresse ; `he` et `el` y restent pour Hyros. Voir
          `lib/contact-lien.ts`. */}
      <div
        hidden
        dangerouslySetInnerHTML={{
          __html: `<script>${scriptContactLien}</script>`,
        }}
      />
      {/* Le formulaire d'abord, sans bannière ni logo ni titre, comme sur
          `/inscription/appel`. */}
      <div className="mx-auto max-w-[72rem] px-5 pt-6 sm:px-8 sm:pt-10">
        <FormulaireCalendly
          url={appelCourseModele.calendlyP}
          titre={appelCourseModele.titreFormulaire}
          hauteurMin={reservationAppel.hauteurMin}
          telephone={appelCourseModele.questionTelephone}
          reponsesVsl={false}
          clair
        />
      </div>
    </main>
  );
}

/** Les métadonnées de la page, avec les réglages SEO du CRM par-dessus. */
export async function generateMetadata(): Promise<Metadata> {
  return avecReglages("/appel", metadonnees);
}
