import { AppelCourseModele } from "@/components/appel-course-modele";
import { appelCourseModele } from "@/contenu/course-modele";
import { CHEMINS_P } from "@/contenu/direct-webinar-p";
import type { Metadata } from "next";

/**
 * **La prise d'appel de Direct Webinar (P)**,
 * `go.funnels.club/inscription/appel` (« appel » dans l'adresse, Rémy), où
 * mènent le bouton de la vidéo et l'e-mail « Appel abandonné (P) » : la
 * page de N, sans test A/B, avec son formulaire « One Call Close »
 * (`appel-decouverte-v-clone`, 45 min), **prérempli** par le contact de
 * l'opt-in ou d'un lien d'e-mail (prénom, nom, e-mail, téléphone).
 *
 * Calendly renvoie sur la confirmation de N, partagée : cette page lui dit
 * que la réservation vient de P (`MarqueTunnelAppel`).
 */
export const metadata: Metadata = {
  title: { absolute: `${appelCourseModele.titrePage} · Funnels Club` },
  alternates: { canonical: `https://go.funnels.club${CHEMINS_P.appel}` },
};

export default function AppelP() {
  return <AppelCourseModele tunnel="direct-webinar-p" />;
}
