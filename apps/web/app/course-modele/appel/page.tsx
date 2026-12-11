import {
  AppelCourseModele,
  metadataAppel,
} from "@/components/appel-course-modele";

/**
 * **La prise d'appel de Direct Webinar (N)**,
 * `go.funnels.club/course-modele/appel`, où mènent le bouton de la VSL et
 * les e-mails (« Appel abandonné (N) »). Le corps est dans
 * `appel-course-modele.tsx`.
 *
 * **Plus de test A/B** depuis le 11 décembre 2026, sur demande de Rémy :
 * l'adresse répartissait le trafic entre `/appel/occhw` (A) et
 * `/appel/7sd92` (B), tout sur la B depuis le 30 novembre, et les deux
 * versions avaient pris le même formulaire. Ces deux adresses renvoient
 * ici (`occhw/route.ts`, `7sd92/route.ts`).
 */
export const metadata = metadataAppel;

export default function Page() {
  return <AppelCourseModele />;
}
