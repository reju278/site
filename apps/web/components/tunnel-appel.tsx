"use client";

import { CompteurReservationAppel } from "@/components/compteur-reservation-appel";
import { CompteurVue } from "@/components/compteur-vue";
import { VisiteAppelCrm } from "@/components/visite-appel-crm";
import { marquerTunnelAppel, type TunnelAppel } from "@/lib/tunnel-appel";
import { useTunnelAppel } from "@/lib/use-tunnel-appel";
import type { VersionAB } from "@/lib/version-ab";
import { useEffect } from "react";

/**
 * **Les pages partagées par Direct Webinar (N) et (P)** : la prise d'appel
 * dit de quel tunnel elle est (`MarqueTunnelAppel`), la confirmation et la
 * page de préparation comptent sous ce tunnel (`SuiviConfirmation`, et
 * `CompteurPreparation` dans son fichier). Voir `lib/tunnel-appel.ts`.
 */

/** Posé sur une prise d'appel : la confirmation saura d'où vient la personne. */
export function MarqueTunnelAppel({ tunnel }: { tunnel: TunnelAppel }) {
  useEffect(() => {
    // Une ouverture depuis le CRM ne change rien au parcours de qui la fait.
    if (new URLSearchParams(location.search).has("apercu")) return;
    marquerTunnelAppel(tunnel);
  }, [tunnel]);
  return null;
}

/**
 * **Ce que compte la confirmation** : un visiteur est un appel réservé.
 *
 * - **Venu de N** (ou de nulle part, comme avant) : la visite (`merci`), sa
 *   version du test A/B de la confirmation (`merci-a`, `merci-b`), la
 *   réservation sous la version de la prise d'appel d'où elle vient
 *   (`CompteurReservationAppel`), et la version de la personne
 *   (`VisiteAppelCrm`).
 * - **Venu de P** : la visite sous P (`merci`), et qui est passé, sous
 *   l'adresse de son opt-in. P n'a pas de test sur ces pages.
 *
 * **`tunnel` impose le tunnel**, sans lire le navigateur : les
 * confirmations de N et de P à leur adresse à elles (Rémy, 11 décembre
 * 2026) savent d'où vient la personne. Sans test A/B (`version`
 * absente), pas de compte par version de la confirmation.
 */
export function SuiviConfirmation({
  version,
  tunnel: impose,
}: {
  version?: VersionAB;
  tunnel?: TunnelAppel;
}) {
  const garde = useTunnelAppel();
  const tunnel = impose ?? garde;
  if (!tunnel) return null;
  if (tunnel === "direct-webinar-p") {
    return (
      <>
        <CompteurVue tunnel={tunnel} etape="merci" />
        <VisiteAppelCrm tunnel={tunnel} etape="merci" />
      </>
    );
  }
  return (
    <>
      <CompteurVue tunnel="course-modele" etape="merci" />
      {version ? (
        <CompteurVue tunnel="course-modele" etape={`merci-${version}`} />
      ) : null}
      <CompteurReservationAppel />
      <VisiteAppelCrm etape="merci" version={version} />
    </>
  );
}
