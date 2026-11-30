import { AppelCourseModele, metadataAppel } from "@/components/appel-course-modele";

/**
 * **La version A de la prise d'appel** de Course modèle, `go.funnels.club/course-modele/appel/occhw`,
 * pour le test A/B du 30 novembre 2026 : `/course-modele/appel` y envoie la moitié des
 * visiteurs (`route.ts`). Le corps est dans `appel-course-modele.tsx`.
 */
export const metadata = metadataAppel;

export default function Page() {
  return <AppelCourseModele version="a" />;
}
