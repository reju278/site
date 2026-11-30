/**
 * Les versions d'un test A/B, côté navigateur. La répartition elle-même vit
 * dans `test-ab.ts`, qui importe `next/server` et ne doit pas entrer dans le
 * paquet du navigateur.
 */

/** Une version d'un test A/B : `a` ou `b`. */
export type VersionAB = "a" | "b";

/** La version qu'un cookie de test garde à ce navigateur, sinon `null`. */
export function versionGardee(cookie: string): VersionAB | null {
  const trouve = document.cookie
    .split("; ")
    .find((paire) => paire.startsWith(`${cookie}=`))
    ?.slice(cookie.length + 1);
  return trouve === "a" || trouve === "b" ? trouve : null;
}
