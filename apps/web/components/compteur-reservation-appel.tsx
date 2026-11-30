"use client";

import { envoyerVue } from "@/components/compteur-vue";
import { COOKIE_VERSION_APPEL } from "@/contenu/course-modele";
import { versionGardee } from "@/lib/version-ab";
import { useEffect } from "react";

/**
 * **La réservation, rangée sous la version de la prise d'appel d'où elle
 * vient** : posé sur la confirmation de Course modèle, il lit le cookie du
 * test A/B de la prise d'appel (30 novembre 2026) et compte la visite sous
 * `appel-a-reserve` ou `appel-b-reserve`. Un visiteur de la confirmation est
 * un appel réservé : le CRM en tire le taux de réservation de chaque
 * version. Sans cookie (passé par la prise d'appel avant le test), rien ne
 * part, et le CRM range la réservation dans la version A, la page d'avant.
 */
export function CompteurReservationAppel() {
  useEffect(() => {
    const version = versionGardee(COOKIE_VERSION_APPEL);
    if (version) envoyerVue("course-modele", `appel-${version}-reserve`);
  }, []);
  return null;
}
