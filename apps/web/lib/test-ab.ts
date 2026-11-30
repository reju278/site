import { NextResponse, type NextRequest } from "next/server";

import type { VersionAB } from "@/lib/version-ab";

/**
 * **La répartition d'un test A/B**, pour l'adresse que portent les liens et
 * les publicités : l'opt-in de Course modèle depuis le 24 novembre 2026, sa
 * prise d'appel et sa confirmation depuis le 30. **La part de la version B**
 * (`partB`, de 0 à 1) se règle test par test, dans `PART_B_COURSE_MODELE`
 * (`contenu/course-modele.ts`) : moitié-moitié, ou tout sur une version.
 *
 * - **Un visiteur garde sa version** (cookie de trente jours) : il revoit la
 *   même page s'il revient, et un test ne vaut que s'il ne passe pas de l'une
 *   à l'autre. **Sauf si sa version ne reçoit plus personne** (part à 0) :
 *   il part alors sur l'autre, sans quoi « tout le trafic sur la B » aurait
 *   laissé sur la A chacun de ceux qui l'avaient déjà vue.
 * - **L'adresse garde ses paramètres** (`utm_*`, `fbclid`, ceux de Hyros, le
 *   contact d'un lien d'e-mail, la réservation que Calendly transmet) : la
 *   version les reçoit tels quels.
 * - **Rien n'est mis en cache** : chaque visite tire son sort. Une
 *   redirection temporaire (307), jamais permanente.
 * - **Le cookie se lit dans la page** (pas `httpOnly`) : la confirmation lit
 *   celui de la prise d'appel pour dire au CRM d'où vient la réservation.
 */
export function repartir(
  request: NextRequest,
  {
    cookie,
    a,
    b,
    partB = 0.5,
  }: { cookie: string; a: string; b: string; partB?: number },
) {
  const gardee = request.cookies.get(cookie)?.value;
  const encoreServie =
    (gardee === "a" && partB < 1) || (gardee === "b" && partB > 0);
  const version: VersionAB = encoreServie
    ? (gardee as VersionAB)
    : Math.random() < partB
      ? "b"
      : "a";
  const cible = request.nextUrl.clone();
  cible.pathname = version === "a" ? a : b;
  const reponse = NextResponse.redirect(cible, 307);
  reponse.headers.set("Cache-Control", "no-store");
  if (gardee !== version) {
    reponse.cookies.set(cookie, version, {
      maxAge: 30 * 24 * 60 * 60,
      path: "/",
      sameSite: "lax",
    });
  }
  return reponse;
}
