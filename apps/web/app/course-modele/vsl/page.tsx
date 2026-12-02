import { VslDirectWebinar } from "@/components/vsl-direct-webinar";
import {
  CHEMINS_COURSE_MODELE,
  videoCourseModele,
} from "@/contenu/course-modele";
import type { Metadata } from "next";

/**
 * La vidéo de Course modèle, `go.funnels.club/course-modele/vsl`, où l'on
 * arrive après l'opt-in : la page de `funnels.club/vsl-2025-fb`, au mot près,
 * sur la structure de Formation Genesis (bannière, PT Serif, angles droits,
 * bouton bleu), sur demande de Rémy.
 *
 * Le titre, la vidéo (« VSL 2027 (N) », `videoCourseModele.video`), la
 * phrase d'appel et le bouton. **Le bouton mène à la prise
 * d'appel dans un nouvel onglet**, comme sur `/video-vsl` et dans l'espace de
 * Genesis : la vidéo reste ouverte derrière. Le nouvel onglet partage le
 * contact gardé par l'opt-in, dont Calendly se préremplit.
 *
 * Sur la page ClickFunnels, ce bouton ouvrait une ancienne fenêtre d'opt-in
 * (« Accéder à la vidéo GRATUITE ») : un reste, qu'on ne reprend pas.
 *
 * Le corps de la page est `VslDirectWebinar` (`vsl-direct-webinar.tsx`),
 * partagé avec Direct Webinar (P) depuis le 2 décembre 2026.
 */
export const metadata: Metadata = {
  title: { absolute: `${videoCourseModele.titrePage} · Funnels Club` },
  alternates: { canonical: `https://go.funnels.club${CHEMINS_COURSE_MODELE.video}` },
};

export default function VideoCourseModele() {
  return (
    <VslDirectWebinar
      tunnel="course-modele"
      contenu={videoCourseModele}
      cheminAppel={CHEMINS_COURSE_MODELE.appel}
    />
  );
}
