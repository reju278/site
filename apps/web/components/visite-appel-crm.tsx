"use client";

import { API_FUNNELS } from "@/contenu/vsl";
import { lireContactVsl } from "@/lib/prenom-vsl";
import { CLE_RESERVATION } from "@/lib/reservation-capture";
import type { VersionAB } from "@/lib/version-ab";
import { useEffect } from "react";

/** L'adresse que Calendly a transmise à la confirmation, s'il y en a une. */
function emailReservation() {
  try {
    const fenetre = window as unknown as Record<string, unknown>;
    const releve =
      (fenetre[CLE_RESERVATION] as Record<string, string> | undefined) ??
      (JSON.parse(sessionStorage.getItem(CLE_RESERVATION) ?? "null") as Record<
        string,
        string
      > | null);
    return releve?.invitee_email?.trim() ?? "";
  } catch {
    return "";
  }
}

/**
 * **Dit au CRM qui arrive sur la page d'appel d'un tunnel**, sur demande de
 * Rémy : la colonne « Page d'appel » de l'onglet Inscription (oui ou non, au
 * dessin des tableaux des closeurs). Course modèle (`/course-modele/appel`),
 * Formation Genesis (`/reservation`, depuis le 27 novembre 2026) et Direct
 * Webinar (P) (`/inscription/appel`, 2 décembre 2026), chacun vers son point
 * d'opt-in.
 *
 * **Et la version d'un test A/B** (30 novembre 2026) : celle de la prise
 * d'appel de Course modèle, et, posé sur sa confirmation (`etape="merci"`),
 * celle de la confirmation. Les colonnes « Version appel » et « Version
 * confirmation » de l'onglet Inscription.
 *
 * L'adresse est celle que le navigateur garde de l'opt-in (la même qui
 * préremplit Calendly), sinon, sur la confirmation, celle que Calendly a
 * transmise, sinon celle d'un lien d'e-mail (`?email=`). Sans adresse, rien
 * ne part : la visite reste comptée sans nom par `CompteurVue`. Le CRM ne
 * note que la première visite, et seulement pour une adresse déjà inscrite
 * (`funnelOptins.visiterAppel`, `visiterMerci`). Une ouverture depuis le CRM
 * (`?apercu=1`) ne compte pas.
 */
export function VisiteAppelCrm({
  tunnel = "course-modele",
  etape = "appel",
  version,
}: {
  /** Le point d'opt-in du tunnel dans le CRM : `/<tunnel>/optin`. */
  tunnel?: "course-modele" | "genesis" | "direct-webinar-p";
  /** La page : la prise d'appel, ou la confirmation (Course modèle). */
  etape?: "appel" | "merci";
  /** La version de la page, quand elle est en test A/B. */
  version?: VersionAB;
}) {
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.has("apercu")) return;
    const contact = lireContactVsl();
    const email =
      (typeof contact?.email === "string" ? contact.email.trim() : "") ||
      (etape === "merci" ? emailReservation() : "") ||
      params.get("email")?.trim() ||
      "";
    if (!email) return;
    void fetch(`${API_FUNNELS}/${tunnel}/optin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({ etape, email, ...(version ? { version } : {}) }),
    }).catch(() => {});
  }, [tunnel, etape, version]);
  return null;
}
