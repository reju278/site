import {
  CHEMINS_COURSE_MODELE,
  COOKIE_VERSION_THANKS,
} from "@/contenu/course-modele";
import { repartir } from "@/lib/test-ab";
import type { NextRequest } from "next/server";

/**
 * **L'adresse du test A/B de la confirmation**,
 * `go.funnels.club/course-modele/thanks`, sur demande de Rémy le 30 novembre
 * 2026 : la moitié des visiteurs sur la version A (`/thanks/iehtr`), l'autre
 * sur la version B (`/thanks/mu2go`). **C'est là que Calendly renvoie** après
 * la réservation, détails de l'événement dans l'adresse : la version les
 * reçoit tels quels et les relève comme avant (`scriptCapture`). « thanks »
 * reste dans l'adresse des deux versions, sur demande expresse de Rémy. Voir
 * `lib/test-ab.ts`.
 *
 * Le CRM compte les visites de chaque version (`merci-a`, `merci-b`, en plus
 * de `merci`) et note la version de chaque personne qu'il connaît.
 */
export function GET(request: NextRequest) {
  return repartir(request, {
    cookie: COOKIE_VERSION_THANKS,
    a: CHEMINS_COURSE_MODELE.thanksA,
    b: CHEMINS_COURSE_MODELE.thanksB,
  });
}
