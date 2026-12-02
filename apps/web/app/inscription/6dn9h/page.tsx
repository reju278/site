import { contenuCarteB, OptinCarte } from "@/components/optin-direct-webinar";
import {
  INSCRIPTION_P,
  metadataOptinP,
  optinP_B,
} from "@/contenu/direct-webinar-p";

/**
 * **La version B de l'opt-in de Direct Webinar (P)**,
 * `go.funnels.club/inscription/6dn9h` (2 décembre 2026) : la version B de N,
 * textes, photo et dessin, dont la fenêtre inscrit dans P.
 */
export const metadata = metadataOptinP;

export default function OptinPB() {
  return (
    <OptinCarte
      tunnel={INSCRIPTION_P}
      version="b"
      contenu={contenuCarteB(optinP_B)}
    />
  );
}
