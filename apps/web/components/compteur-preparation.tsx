"use client";

import { CompteurVue } from "@/components/compteur-vue";
import { useTunnelAppel } from "@/lib/use-tunnel-appel";

/**
 * La page de préparation compte sa visite sous le tunnel de la réservation.
 *
 * À part de `tunnel-appel.tsx` : les compteurs de la confirmation emmenaient
 * avec eux les textes de Course modèle, que cette page n'affiche pas.
 */
export function CompteurPreparation() {
  const tunnel = useTunnelAppel();
  return tunnel ? <CompteurVue tunnel={tunnel} etape="preparation" /> : null;
}
