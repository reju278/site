import { VslDirectWebinar } from "@/components/vsl-direct-webinar";
import {
  CHEMINS_COURSE_MODELE,
  videoCourseModele,
} from "@/contenu/course-modele";
import type { Metadata } from "next";

/**
 * **La vidéo de Course modèle, à l'adresse des e-mails**,
 * `go.funnels.club/course-modele/formation` : la même page que
 * `/course-modele/vsl`, **sans « vsl » dans l'adresse**, sur demande de Rémy
 * le 2 décembre 2026 (les liens de la séquence « Direct Webinar (N) »). Une
 * page et non une redirection : l'adresse que la personne voit reste
 * celle-ci. La visite compte dans la même étape (`video`).
 */
export const metadata: Metadata = {
  title: { absolute: `${videoCourseModele.titrePage} · Funnels Club` },
  alternates: {
    canonical: `https://go.funnels.club${CHEMINS_COURSE_MODELE.formation}`,
  },
};

export default function FormationCourseModele() {
  return (
    <VslDirectWebinar
      tunnel="course-modele"
      contenu={videoCourseModele}
      cheminAppel={CHEMINS_COURSE_MODELE.appel}
    />
  );
}
