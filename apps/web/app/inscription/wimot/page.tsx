import { OptinVersionA } from "@/components/optin-direct-webinar";
import { INSCRIPTION_P, metadataOptinP } from "@/contenu/direct-webinar-p";

/**
 * **La version A de l'opt-in de Direct Webinar (P)**,
 * `go.funnels.club/inscription/wimot` (2 décembre 2026) : la version A de N,
 * textes et dessin, dont la fenêtre inscrit dans P. On y arrive par
 * `/inscription`, qui répartit entre A, B et C.
 */
export const metadata = metadataOptinP;

export default function OptinPA() {
  return <OptinVersionA tunnel={INSCRIPTION_P} />;
}
