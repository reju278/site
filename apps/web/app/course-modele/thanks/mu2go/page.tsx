import { metadataMerci } from "@/components/merci-course-modele";
import { MerciCourseModeleB } from "@/components/merci-course-modele-b";

/**
 * **La version B de la confirmation** de Course modèle,
 * `go.funnels.club/course-modele/thanks/mu2go`, pour le test A/B du 30
 * novembre 2026 : `/course-modele/thanks`, où Calendly renvoie, y envoie la
 * moitié des visiteurs (`route.ts`). La page `funnels.club/thanks-demo` au
 * dessin de la version A : voir `merci-course-modele-b.tsx`.
 */
export const metadata = metadataMerci;

export default function Page() {
  return <MerciCourseModeleB />;
}
