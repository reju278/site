import { MerciCourseModele, metadataMerci } from "@/components/merci-course-modele";

/**
 * **La version A de la confirmation** de Course modèle, `go.funnels.club/course-modele/thanks/iehtr`,
 * pour le test A/B du 30 novembre 2026 : `/course-modele/thanks`, où Calendly renvoie, y envoie la moitié des
 * visiteurs (`route.ts`). Le corps est dans `merci-course-modele.tsx`.
 */
export const metadata = metadataMerci;

export default function Page() {
  return <MerciCourseModele version="a" />;
}
