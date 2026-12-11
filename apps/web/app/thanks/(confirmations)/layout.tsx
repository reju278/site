import { GabaritGenesis } from "@/components/gabarit-genesis";
import type { Metadata } from "next";

/**
 * **Les confirmations à adresse courte**, sur demande de Rémy le 11 décembre
 * 2026 : une même page (`merci-course-modele.tsx`) sous `/thanks/<tunnel>`.
 *
 * - `/thanks/n` : Direct Webinar (N).
 * - `/thanks/p` : Direct Webinar (P).
 * - `/thanks/classique` : le tunnel « YouTube webinaire direct (P) » de
 *   ClickFunnels, hors du CRM, compté par le SDK de ClickFunnels (son
 *   `layout`).
 *
 * **Un groupe à part** (`(confirmations)`), comme `/thanks` dans `(vsl)` :
 * sans lui, ces pages prendraient le cadre de `/thanks`, donc son jeton de
 * page ClickFunnels, et compteraient dans l'étape du tunnel VSL.
 *
 * Le gabarit de Course modèle (Formation Genesis), sans pied de page ; un
 * tunnel (`lib/tunnels.ts`, par `/thanks`) : hors de l'en-tête du site,
 * interdit d'index, absent du plan du site, thème clair forcé.
 */
export const metadata: Metadata = {
  robots: { index: false, follow: false, nocache: true, noimageindex: true },
};

export default function LayoutConfirmations({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <GabaritGenesis pied={false}>{children}</GabaritGenesis>;
}
