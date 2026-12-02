import { OptinCarte } from "@/components/optin-direct-webinar";
import {
  INSCRIPTION_P,
  metadataOptinP,
  optinP_C,
} from "@/contenu/direct-webinar-p";

/**
 * **La version C de l'opt-in de Direct Webinar (P)**,
 * `go.funnels.club/inscription/6otdb`, sur demande de Rémy le 2 décembre
 * 2026 : **le dessin de la version B de N**, avec **le texte et l'image de
 * `funnels.club/course-2026`**, à l'identique (`optinP_C`). L'image porte
 * déjà son bouton lecture et sa barre : rien ne s'y pose par-dessus.
 */
export const metadata = metadataOptinP;

export default function OptinPC() {
  return (
    <OptinCarte
      tunnel={INSCRIPTION_P}
      version="c"
      contenu={{ ...optinP_C, surImage: false, titreReference: true }}
    />
  );
}
