import {
  CHEMINS_COURSE_MODELE,
  COOKIE_VERSION_OPTIN,
  PART_B_COURSE_MODELE,
} from "@/contenu/course-modele";
import { repartir } from "@/lib/test-ab";
import type { NextRequest } from "next/server";

/**
 * **L'adresse du test A/B de l'opt-in**, `go.funnels.club/course-modele`, sur
 * demande de Rémy le 24 novembre 2026 : elle envoie la moitié des visiteurs
 * sur la version A (`/course-modele/o5dfv`), l'autre sur la version B
 * (`/course-modele/zvb5y`). C'est elle que portent les publicités et les
 * liens : les deux versions ne s'annoncent nulle part. La répartition
 * (cookie, paramètres, cache) est dans `lib/test-ab.ts`.
 *
 * Le CRM compte les visites et les inscriptions de chaque version (étapes
 * `optin-a` et `optin-b` du tunnel, en plus de `optin`).
 */
export function GET(request: NextRequest) {
  return repartir(request, {
    cookie: COOKIE_VERSION_OPTIN,
    a: CHEMINS_COURSE_MODELE.optinA,
    b: CHEMINS_COURSE_MODELE.optinB,
    partB: PART_B_COURSE_MODELE.optin,
  });
}
