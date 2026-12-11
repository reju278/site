import {
  MerciCourseModele,
  metadataMerciPour,
} from "@/components/merci-course-modele";
import { CHEMINS_P } from "@/contenu/direct-webinar-p";

/**
 * **La confirmation de Direct Webinar (P)**,
 * `go.funnels.club/thanks/p`, sur demande de Rémy le 11 décembre
 * 2026 : la copie de celle de N, à son adresse à elle. P partageait
 * jusque-là la confirmation de N (`/course-modele/thanks`). **Calendly y
 * renverra** quand Rémy aura changé la redirection de l'événement de P.
 *
 * La visite compte toujours sous P (`tunnel`). Le corps est dans
 * `merci-course-modele.tsx`, partagé avec N et la version ClickFunnels.
 */
export const metadata = metadataMerciPour(CHEMINS_P.thanks);

export default function Page() {
  return <MerciCourseModele tunnel="direct-webinar-p" />;
}
