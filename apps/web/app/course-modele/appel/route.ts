import {
  CHEMINS_COURSE_MODELE,
  COOKIE_VERSION_APPEL,
  PART_B_COURSE_MODELE,
} from "@/contenu/course-modele";
import { repartir } from "@/lib/test-ab";
import type { NextRequest } from "next/server";

/**
 * **L'adresse du test A/B de la prise d'appel**,
 * `go.funnels.club/course-modele/appel`, sur demande de Rémy le 30 novembre
 * 2026 : entre la version A (`/appel/occhw`) et la version B
 * (`/appel/7sd92`), selon `PART_B_COURSE_MODELE.appel` (tout sur la B
 * depuis le 30 novembre, Rémy). C'est elle que portent le bouton de la
 * VSL et les e-mails (« Appel abandonné (N) ») : les versions reçoivent le
 * contact d'un lien d'e-mail tel quel. Voir `lib/test-ab.ts`.
 *
 * Le CRM compte les visites de chaque version (`appel-a`, `appel-b`, en plus
 * de `appel`), et la confirmation les réservations venues de chacune
 * (`appel-a-reserve`, `appel-b-reserve`), par le cookie de cette adresse.
 */
export function GET(request: NextRequest) {
  return repartir(request, {
    cookie: COOKIE_VERSION_APPEL,
    a: CHEMINS_COURSE_MODELE.appelA,
    b: CHEMINS_COURSE_MODELE.appelB,
    partB: PART_B_COURSE_MODELE.appel,
  });
}
