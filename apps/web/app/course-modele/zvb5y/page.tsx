import { contenuCarteB, OptinCarte } from "@/components/optin-direct-webinar";
import {
  INSCRIPTION_N,
  optinCourseModele,
  optinCourseModeleB,
} from "@/contenu/course-modele";
import type { Metadata } from "next";

/**
 * **La version B de l'opt-in** de « Course modèle » (« Direct Webinar (N) »
 * dans le CRM), `go.funnels.club/course-modele/zvb5y`, pour le test A/B
 * demandé par Rémy le 24 novembre 2026. `/course-modele` y envoie la moitié
 * des visiteurs (`route.ts`).
 *
 * **La structure d'une page que Rémy a montrée**, avec les couleurs, les
 * polices et la photo du tunnel : le titre au milieu en haut, l'astérisque
 * dessous, puis une carte blanche à ombre douce (celle de la fenêtre
 * d'inscription), la photo à gauche, la promesse, la liste et le bouton à
 * droite. Empilés sur téléphone, dans le même ordre. La photo et le bouton
 * ouvrent **la même fenêtre** que la version A, qui dit au CRM de quelle
 * version vient l'inscription (`version="b"`).
 *
 * Le corps de la page est `OptinCarte` (`optin-direct-webinar.tsx`),
 * partagé avec les versions B et C de Direct Webinar (P) depuis le 2
 * décembre 2026.
 */
export const metadata: Metadata = {
  title: { absolute: optinCourseModele.titrePage },
  description: optinCourseModele.description,
  alternates: { canonical: "https://go.funnels.club/course-modele" },
};

export default function CourseModeleB() {
  return (
    <OptinCarte
      tunnel={INSCRIPTION_N}
      version="b"
      contenu={contenuCarteB(optinCourseModeleB)}
    />
  );
}
