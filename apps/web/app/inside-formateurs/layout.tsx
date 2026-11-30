import { GabaritGenesis } from "@/components/gabarit-genesis";
import type { Metadata } from "next";

/**
 * Le cadre de `go.funnels.club/inside-formateurs` : le gabarit de Course
 * modèle (polices, jetons du tunnel), sans pied de page, comme sa
 * confirmation, d'où l'on y arrive. Un tunnel : hors de l'en-tête du site
 * (`lib/tunnels.ts`), interdit d'index, absent de `sitemap.ts`.
 */
export const metadata: Metadata = {
  robots: { index: false, follow: false, nocache: true, noimageindex: true },
};

export default function LayoutInsideFormateurs({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <GabaritGenesis pied={false}>{children}</GabaritGenesis>;
}
