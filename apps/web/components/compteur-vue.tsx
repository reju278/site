"use client";

import { API_FUNNELS } from "@/lib/api-funnels";
import { useEffect } from "react";

/**
 * Envoie une visite de la page au CRM Funnels Club (onglet Funnels).
 *
 * Un identifiant de visiteur tiré au hasard et gardé dans le navigateur —
 * ni cookie, ni donnée personnelle — pour distinguer les visiteurs des
 * pages vues. `sendBeacon` part sans attendre de réponse et sans
 * pré-vérification CORS. Une ouverture depuis le CRM (`?apercu=1`) ne
 * compte pas.
 */
export function envoyerVue(tunnel: string, etape: string) {
  if (new URLSearchParams(location.search).has("apercu")) return;
  let visiteur = "";
  try {
    visiteur = localStorage.getItem("funnel-visiteur") ?? "";
    if (!/^[a-z0-9]{16,40}$/.test(visiteur)) {
      visiteur = Array.from(crypto.getRandomValues(new Uint8Array(12)), (o) =>
        o.toString(36).padStart(2, "0"),
      )
        .join("")
        .slice(0, 24);
      localStorage.setItem("funnel-visiteur", visiteur);
    }
  } catch {
    return;
  }
  const corps = JSON.stringify({ tunnel, etape, visiteur });
  navigator.sendBeacon?.(
    `${API_FUNNELS}/challenge/vue`,
    new Blob([corps], { type: "text/plain" }),
  );
}

/** Compte une visite de la page dans le CRM, à son affichage. */
export function CompteurVue({
  tunnel,
  etape,
}: {
  tunnel: string;
  etape: string;
}) {
  useEffect(() => {
    envoyerVue(tunnel, etape);
  }, [tunnel, etape]);
  return null;
}
