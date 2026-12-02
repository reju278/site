import { VslDirectWebinar } from "@/components/vsl-direct-webinar";
import { CHEMINS_P, TUNNEL_P, videoP } from "@/contenu/direct-webinar-p";
import type { Metadata } from "next";

/**
 * **La vidéo de Direct Webinar (P)**, `go.funnels.club/inscription/vsl`
 * (« vsl » dans l'adresse, Rémy), où l'on arrive après l'opt-in : la page de
 * N au mot près, **avec la vidéo de `funnels.club/vsl-2025`** (« DIRECT
 * VSL - MOTION GRAPHICS », `di3bzcmi50`, `videoP`). Le lecteur reçoit
 * l'adresse de l'opt-in : le CRM sait qui a vu la vidéo, et jusqu'où (l'étape
 * `video` du tunnel suit ce média, `funnels.ts` : les deux changent
 * ensemble). Le bouton ouvre la prise d'appel dans un nouvel onglet.
 */
export const metadata: Metadata = {
  title: { absolute: `${videoP.titrePage} · Funnels Club` },
  alternates: { canonical: `https://go.funnels.club${CHEMINS_P.video}` },
};

export default function VideoP() {
  return (
    <VslDirectWebinar
      tunnel={TUNNEL_P}
      contenu={videoP}
      cheminAppel={CHEMINS_P.appel}
    />
  );
}
