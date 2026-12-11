import { CHEMINS_COURSE_MODELE } from "@/contenu/course-modele";
import { NextResponse, type NextRequest } from "next/server";

/**
 * **Les adresses des deux versions de la prise d'appel de N**
 * (`/course-modele/appel/occhw` et `/7sd92`), gardées après la fin du test
 * A/B le 11 décembre 2026 : elles renvoient sur `/course-modele/appel`, pour
 * un onglet resté ouvert ou un lien copié. **Les paramètres suivent** : le
 * contact d'un lien d'e-mail et les `utm_*` y arrivent tels quels.
 */
export function versLaPriseDAppel(request: NextRequest) {
  const cible = request.nextUrl.clone();
  cible.pathname = CHEMINS_COURSE_MODELE.appel;
  return NextResponse.redirect(cible, 308);
}
