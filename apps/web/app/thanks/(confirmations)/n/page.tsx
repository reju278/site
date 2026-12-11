import {
  MerciCourseModele,
  metadataMerciPour,
} from "@/components/merci-course-modele";
import { CHEMINS_COURSE_MODELE } from "@/contenu/course-modele";

/**
 * **La confirmation de Direct Webinar (N)**,
 * `go.funnels.club/thanks/n`, sur demande de Rémy le 11
 * décembre 2026 : la page de la version A (`/thanks/iehtr`), à son adresse
 * à elle, pour que N et P aient chacun la leur. **Calendly y renverra**
 * quand Rémy aura changé la redirection de l'événement de N.
 *
 * La visite compte toujours sous N, quel que soit le tunnel gardé dans le
 * navigateur (`tunnel`). Le corps est dans `merci-course-modele.tsx`,
 * partagé avec P et la version ClickFunnels.
 */
export const metadata = metadataMerciPour(CHEMINS_COURSE_MODELE.thanksN);

export default function Page() {
  return <MerciCourseModele tunnel="course-modele" />;
}
