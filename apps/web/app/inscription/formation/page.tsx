import { VslDirectWebinar } from "@/components/vsl-direct-webinar";
import { CHEMINS_P, TUNNEL_P, videoP } from "@/contenu/direct-webinar-p";
import type { Metadata } from "next";

/**
 * **La vidéo de Direct Webinar (P), à l'adresse des e-mails**,
 * `go.funnels.club/inscription/formation` : la même page que
 * `/inscription/vsl`, **sans « vsl » dans l'adresse**, sur demande de Rémy
 * le 2 décembre 2026 (« je ne veux pas le terme VSL dans les liens » des
 * séquences). Une page et non une redirection : l'adresse que la personne
 * voit reste celle-ci. La visite compte dans la même étape (`video`).
 */
export const metadata: Metadata = {
  title: { absolute: `${videoP.titrePage} · Funnels Club` },
  alternates: { canonical: `https://go.funnels.club${CHEMINS_P.formation}` },
};

export default function FormationP() {
  return (
    <VslDirectWebinar
      tunnel={TUNNEL_P}
      contenu={videoP}
      cheminAppel={CHEMINS_P.appel}
    />
  );
}
