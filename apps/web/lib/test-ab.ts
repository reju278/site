import { NextResponse, type NextRequest } from "next/server";

import type { VersionTest } from "@/lib/version-ab";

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
  return repartirEntre(request, {
    cookie,
    versions: [
      { id: "a", chemin: a, part: 1 - partB },
      { id: "b", chemin: b, part: partB },
    ],
  });
}

/**
 * **La répartition entre plus de deux versions** : le test A/B/C de l'opt-in
 * de Direct Webinar (P), sur demande de Rémy le 2 décembre 2026. Les mêmes
 * règles que `repartir`, qui n'en est que le cas à deux versions : le cookie
 * de trente jours, une version qui ne reçoit plus personne rend ses
 * visiteurs, les paramètres gardés, rien en cache.
 *
 * `part` est la part du trafic de chaque version ; les parts sont lues
 * relativement à leur somme (un tiers chacune : `1`, `1`, `1` ou `1/3`…).
 */
export function repartirEntre(
  request: NextRequest,
  {
    cookie,
    versions,
  }: {
    cookie: string;
    versions: readonly { id: VersionTest; chemin: string; part: number }[];
  },
) {
  const servies = versions.filter((version) => version.part > 0);
  const gardee = request.cookies.get(cookie)?.value;
  const encoreServie = servies.find((version) => version.id === gardee);
  const tiree = () => {
    const total = servies.reduce((somme, version) => somme + version.part, 0);
    let tirage = Math.random() * total;
    for (const version of servies) {
      tirage -= version.part;
      if (tirage < 0) return version;
    }
    return servies.at(-1) ?? versions[0]!;
  };
  const version = encoreServie ?? tiree();
  const cible = request.nextUrl.clone();
  cible.pathname = version.chemin;
  const reponse = NextResponse.redirect(cible, 307);
  reponse.headers.set("Cache-Control", "no-store");
  if (gardee !== version.id) {
    reponse.cookies.set(cookie, version.id, {
      maxAge: 30 * 24 * 60 * 60,
      path: "/",
      sameSite: "lax",
    });
  }
  return reponse;
}
