/**
 * **De quel tunnel vient une réservation**, pour la confirmation et la page
 * de préparation, partagées par Direct Webinar (N) et (P) (2 décembre 2026).
 *
 * Calendly renvoie tout l'événement « One Call Close » sur la même
 * confirmation (`/course-modele/thanks`) : la page ne sait pas, d'elle-même,
 * d'où vient la personne. **La prise d'appel le lui dit** par ce cookie,
 * posé à chaque visite (`MarqueTunnelAppel`) : la dernière prise d'appel
 * vue l'emporte. Sans cookie (un lien venu d'ailleurs, `/appel`, un quiz),
 * la confirmation compte sous N, comme avant.
 *
 * Lisible par la page (pas `httpOnly`), comme les cookies des tests A/B.
 */
export const COOKIE_TUNNEL_APPEL = "tunnel-appel";

/** Les tunnels qui partagent la confirmation, N d'abord (le défaut). */
export const TUNNELS_APPEL = ["course-modele", "direct-webinar-p"] as const;
export type TunnelAppel = (typeof TUNNELS_APPEL)[number];

/** Sept jours : le temps de revenir réserver depuis un e-mail. */
const DUREE = 7 * 24 * 60 * 60;

/** Le tunnel de la dernière prise d'appel vue dans ce navigateur. */
export function tunnelAppelGarde(): TunnelAppel {
  const trouve = document.cookie
    .split("; ")
    .find((paire) => paire.startsWith(`${COOKIE_TUNNEL_APPEL}=`))
    ?.slice(COOKIE_TUNNEL_APPEL.length + 1);
  return TUNNELS_APPEL.find((tunnel) => tunnel === trouve) ?? "course-modele";
}

/** Pose le cookie : appelé par la prise d'appel, à chaque visite. */
export function marquerTunnelAppel(tunnel: TunnelAppel) {
  document.cookie = `${COOKIE_TUNNEL_APPEL}=${tunnel}; Max-Age=${DUREE}; Path=/; SameSite=Lax`;
}
