import { SdkClickFunnels } from "@/components/sdk-clickfunnels";
import { confirmationClickFunnels } from "@/contenu/course-modele";
import type { Metadata } from "next";

/**
 * Le compte ClickFunnels de `/thanks/classique`, la confirmation du tunnel
 * **« YouTube webinaire direct (P) »** (Rémy, 11 décembre 2026). Ce tunnel
 * n'est pas dans le CRM : **ses chiffres sont ceux de ClickFunnels**,
 * comptés par son SDK, comme sur `/thanks`.
 *
 * - **Le jeton de page externe** (`cf-page-token`) désigne cette page comme
 *   l'étape de confirmation du tunnel chez ClickFunnels : le SDK le lit dans
 *   le `head`. ClickFunnels le donne quand on y ajoute la page externe ;
 *   **tant qu'il manque** (`confirmationClickFunnels.jetonPage` vide), ni
 *   le jeton ni le SDK ne sont posés.
 * - **Le SDK ne tourne qu'en production** : voir `SdkClickFunnels`.
 * - Le gabarit vient du groupe (`(confirmations)/layout.tsx`).
 */
export const metadata: Metadata = confirmationClickFunnels.jetonPage
  ? { other: { "cf-page-token": confirmationClickFunnels.jetonPage } }
  : {};

export default function LayoutThanksClassique({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {children}
      {confirmationClickFunnels.jetonPage ? <SdkClickFunnels /> : null}
    </>
  );
}
