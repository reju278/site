/**
 * Les versions d'un test A/B, côté navigateur. La répartition elle-même vit
 * dans `test-ab.ts`, qui importe `next/server` et ne doit pas entrer dans le
 * paquet du navigateur.
 */

/** Une version d'un test A/B : `a` ou `b`. */
export type VersionAB = "a" | "b";

/**
 * Une version d'un test à trois pages, A/B/C : l'opt-in de Direct Webinar
 * (P), sur demande de Rémy le 2 décembre 2026. Un test A/B en est le cas
 * à deux versions.
 */
export type VersionTest = VersionAB | "c";

const VERSIONS: readonly VersionTest[] = ["a", "b", "c"];

/** La version qu'un cookie de test garde à ce navigateur, sinon `null`. */
export function versionGardee(cookie: string): VersionTest | null {
  const trouve = document.cookie
    .split("; ")
    .find((paire) => paire.startsWith(`${cookie}=`))
    ?.slice(cookie.length + 1);
  return VERSIONS.find((version) => version === trouve) ?? null;
}
