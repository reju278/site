import {
  MerciCourseModele,
  metadataMerciPour,
} from "@/components/merci-course-modele";
import { confirmationClickFunnels } from "@/contenu/course-modele";

/**
 * **La confirmation du tunnel « YouTube webinaire direct (P) »** de
 * ClickFunnels, `go.funnels.club/thanks/classique`, sur demande de
 * Rémy le 11 décembre 2026 : la copie de celle de N et de P, posée dans
 * ClickFunnels comme page externe. **Rien n'est compté dans le CRM** : le
 * SDK de ClickFunnels s'en charge (voir le `layout`).
 */
export const metadata = metadataMerciPour(confirmationClickFunnels.chemin);

export default function Page() {
  return <MerciCourseModele tunnel="clickfunnels" />;
}
