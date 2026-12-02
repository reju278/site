import { GabaritGenesis } from "@/components/gabarit-genesis";
import type { Metadata } from "next";

/**
 * Le cadre de Direct Webinar (P), servi sur `go.funnels.club/inscription`
 * (2 décembre 2026) : celui de Direct Webinar (N), le gabarit de Formation
 * Genesis, **le pied de page sur l'opt-in seulement** (posé par la page).
 *
 * Un tunnel : hors de l'en-tête et du pied du site (`lib/tunnels.ts`),
 * interdit d'index, absent de `sitemap.ts`, thème clair forcé.
 */
export const metadata: Metadata = {
  robots: { index: false, follow: false, nocache: true, noimageindex: true },
};

export default function LayoutDirectWebinarP({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <GabaritGenesis pied={false}>{children}</GabaritGenesis>;
}
