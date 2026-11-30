import { AppelCourseModele, metadataAppel } from "@/components/appel-course-modele";

/**
 * **La version B de la prise d'appel** de Course modèle, `go.funnels.club/course-modele/appel/7sd92`,
 * pour le test A/B du 30 novembre 2026 : `/course-modele/appel` y envoie la moitié des
 * visiteurs (`route.ts`). Le corps est dans `appel-course-modele.tsx`.
 */
export const metadata = metadataAppel;

export default function Page() {
  return <AppelCourseModele version="b" />;
}
