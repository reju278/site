import {
  CHEMINS_P,
  COOKIE_VERSION_OPTIN_P,
  PARTS_OPTIN_P,
} from "@/contenu/direct-webinar-p";
import { repartirEntre } from "@/lib/test-ab";
import type { NextRequest } from "next/server";

/**
 * **L'adresse du test A/B/C de l'opt-in de Direct Webinar (P)**,
 * `go.funnels.club/inscription`, sur demande de Rémy le 2 décembre 2026 :
 * elle répartit les visiteurs entre la version A (`/inscription/wimot`), la
 * B (`/6dn9h`) et la C (`/6otdb`), un tiers chacune (`PARTS_OPTIN_P`).
 * C'est elle que portent les publicités et les liens. La répartition
 * (cookie, paramètres, cache) est dans `lib/test-ab.ts`.
 *
 * Le CRM compte les visites et les inscriptions de chaque version (étapes
 * `optin-a`, `optin-b` et `optin-c` du tunnel, en plus de `optin`).
 */
export function GET(request: NextRequest) {
  return repartirEntre(request, {
    cookie: COOKIE_VERSION_OPTIN_P,
    versions: [
      { id: "a", chemin: CHEMINS_P.optinA, part: PARTS_OPTIN_P.a },
      { id: "b", chemin: CHEMINS_P.optinB, part: PARTS_OPTIN_P.b },
      { id: "c", chemin: CHEMINS_P.optinC, part: PARTS_OPTIN_P.c },
    ],
  });
}
