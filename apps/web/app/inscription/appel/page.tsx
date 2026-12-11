import { AppelCourseModele } from "@/components/appel-course-modele";
import { appelCourseModele } from "@/contenu/course-modele";
import { CHEMINS_P } from "@/contenu/direct-webinar-p";
import type { Metadata } from "next";

/**
 * **La prise d'appel de Direct Webinar (P)**,
 * `go.funnels.club/inscription/appel` (« appel » dans l'adresse, Rémy), où
 * mènent le bouton de la vidéo et l'e-mail « Appel abandonné (P) » : la
 * page de N avec son formulaire à lui, « Candidature Funnels Club (P) »
 * (`appel-decouverte-l-clone`, 30 min, 11 décembre 2026), **prérempli**
 * par le contact de l'opt-in ou d'un lien d'e-mail (prénom, nom, e-mail,
 * téléphone).
 *
 * Calendly renvoie sur la confirmation de P, `/thanks/p`.
 */
export const metadata: Metadata = {
  title: { absolute: `${appelCourseModele.titrePage} · Funnels Club` },
  alternates: { canonical: `https://go.funnels.club${CHEMINS_P.appel}` },
};

export default function AppelP() {
  return <AppelCourseModele tunnel="direct-webinar-p" />;
}
