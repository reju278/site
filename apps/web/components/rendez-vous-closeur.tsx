"use client";

import { hoteConnu, memeHote, nomPropre } from "@/components/rendez-vous";
import { confirmationCourseModele } from "@/contenu/course-modele";
import { equipeImmersion } from "@/contenu/immersion";
import { usePrenomVsl } from "@/lib/prenom-vsl";
import { dateLisible, useReservation } from "@/lib/reservation";
import { insecables } from "@/lib/typographie";

/**
 * **Le mot sous la vidéo de confirmation de Course modèle**, en texte
 * suivi, sur demande de Rémy : avec qui l'on a rendez-vous (son nom, le jour
 * et l'heure surlignés en bleu), le message qu'il enverra sur WhatsApp et par
 * e-mail, et la réponse attendue (surlignés en vert), puis sa notification
 * WhatsApp, qui ouvre la discussion avec lui (son numéro est dans
 * `whatsappHotes`, Calendly ne le transmet pas), le message de confirmation
 * prêt, et qu'il est une vraie personne. Il remplace, sur cette page
 * seulement, les consignes en cartes de `/thanks` (`ConsignesRendezVous`),
 * jugées trop chargées. L'ancienne dernière phrase, « Si tu souhaites
 * prendre les devants… cliquant ici », est retirée depuis la notification
 * (Rémy, 11 décembre 2026).
 *
 * Le closeur est l'hôte que Calendly transmet (`assigned_to`, relevé par
 * `useReservation`), sa photo celle de la rangée de l'équipe
 * (`equipeImmersion`) : un closeur ajouté à l'équipe a sa photo ici sans
 * rien de plus ; **son numéro, lui, s'ajoute à `whatsappHotes`**, sans quoi
 * la notification n'ouvre rien. Pas de prénom de la personne dans le
 * texte, sur demande de Rémy (le message WhatsApp, lui, le porte).
 * Au rendu serveur, et sans réservation lue, la version sans nom.
 *
 * Les surlignages sont ceux des tirets de l'opt-in : un fond plein qui suit
 * la ligne (`box-decoration-clone`), sans rayon.
 */
export function RendezVousCloseur() {
  const r = useReservation();
  const textes = confirmationCourseModele.rendezVous;

  const membre = r?.hote
    ? equipeImmersion.membres.find((m) => memeHote(m.nom, r.hote!))
    : undefined;
  const nomHote = membre?.nom ?? (r?.hote ? nomPropre(r.hote) : undefined);
  const prenomHote = nomHote?.split(/\s+/)[0];
  const quand = dateLisible(r?.debut);
  const prenomOptin = usePrenomVsl();

  // Le numéro du closeur, pour le lien WhatsApp de la notification.
  const numero = hoteConnu(r?.hote)?.numero;

  return (
    /* Sans trait de séparation sous la vidéo, retiré par Rémy le 11
       décembre 2026 : l'écart seul sépare le texte de la vidéo. Aligné à
       gauche partout : centré sur téléphone, essayé le même jour, refusé par
       Rémy. Le nom, et « le » avec la date et son point, ne se coupent plus
       d'une ligne à l'autre (`whitespace-nowrap`) : sur téléphone, leurs
       surlignages coupés en deux hachaient le texte. **15 px, interligne
       1,625**, la taille du texte de la citation et des témoignages, pour
       que la page n'ait qu'une taille de texte courant (Rémy, même jour). */
    <div className="mt-6 flex flex-col gap-3.5 text-left text-[15px] leading-relaxed text-[var(--genesis-encre)] sm:mt-8">
      {/* Sans la photo du closeur devant la phrase, sur demande de Rémy le
          11 décembre 2026 : elle est déjà dans la notification juste
          dessous. */}
      {nomHote ? (
        <p className="text-pretty">
          {textes.avec}{" "}
          {/* Le nom aussi en bleu, comme la date, sur demande de Rémy. */}
          <span className="bg-[var(--genesis-surligne-bleu)] px-1 font-semibold whitespace-nowrap box-decoration-clone">
            {nomHote}
          </span>
          {quand ? (
            <>
              {" "}
              <span className="whitespace-nowrap">
                {textes.le}{" "}
                <span className="bg-[var(--genesis-surligne-bleu)] px-1 font-semibold box-decoration-clone">
                  {insecables(quand)}
                </span>
                .
              </span>
            </>
          ) : (
            "."
          )}
        </p>
      ) : null}

      <p className="text-pretty">
        {nomHote ? textes.message.avant : textes.sansHote}{" "}
        <span className="bg-[var(--genesis-surligne-vert)] px-1 font-semibold whitespace-nowrap box-decoration-clone">
          {textes.message.whatsapp}
        </span>{" "}
        {textes.message.apres}{" "}
        {/* D'un seul tenant dès 370 px de large, où il tient sur sa ligne :
            coupé en deux, son surlignage hachait le texte (Rémy). */}
        <span className="bg-[var(--genesis-surligne-vert)] px-1 font-semibold box-decoration-clone min-[370px]:whitespace-nowrap">
          {textes.message.reponds}
        </span>{" "}
        {/* « …ou envoie-lui un message dès maintenant en cliquant sur
            l'illustration ci-dessous » seulement quand la notification
            ouvre WhatsApp, donc quand le numéro du closeur est connu. */}
        {nomHote && numero
          ? textes.message.validerOuEcrire
          : textes.message.valider}
      </p>

      {/* La notification sous la phrase qui l'annonce (Rémy, 11 décembre
          2026) : toute sa surface ouvre WhatsApp vers le closeur. */}
      {nomHote ? (
        <NotificationWhatsapp
          nom={nomHote}
          photo={membre?.photo ?? undefined}
          numero={numero ?? undefined}
          apercu={textes.apercuWhatsapp(prenomHote)}
          lien={
            numero
              ? `https://wa.me/${numero}?text=${encodeURIComponent(
                  textes.messageNotification({
                    hote: prenomHote,
                    prenom: r?.prenom ?? (prenomOptin || undefined),
                  }),
                )}`
              : undefined
          }
        />
      ) : null}

      <p className="text-pretty">
        {textes.personne.qui(prenomHote)}{" "}
        <strong>{textes.personne.vraie}</strong> {textes.personne.suite}.
      </p>
    </div>
  );
}

/** La police du téléphone, et non celle de la page : c'est un écran. */
const POLICE_TELEPHONE =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

/** « +33 6 89 12 34 56 » pour « 33689123456 », sans coupure de ligne. */
function numeroLisible(numero: string) {
  const chiffres = numero.replace(/\D/g, "");
  const groupes =
    chiffres.startsWith("33") && chiffres.length === 11
      ? ["+33", chiffres[2], ...(chiffres.slice(3).match(/../g) ?? [])]
      : [`+${chiffres}`];
  return groupes.join(" ");
}

/**
 * **Le message WhatsApp du closeur, tel qu'il paraîtra**, sur demande de
 * Rémy le 11 décembre 2026 : une ligne de la liste des discussions de
 * WhatsApp, dessinée d'après sa capture, juste au-dessus de « Il va
 * t'envoyer un message sur WhatsApp ». Sa photo, son nom complet et son
 * numéro, « Nouveau message de Geoffrey », et à droite l'heure et la
 * pastille de message non lu, en vert. Pour que la personne voie
 * concrètement qui va lui écrire, et à quoi ça ressemblera.
 *
 * **En clair, texte noir, et arrondie** (Rémy, même jour) : le thème clair
 * de WhatsApp, posé sur la carte blanche par un liseré et une ombre. Les
 * arrondis portent `data-rond`, sans quoi la règle des angles droits du
 * tunnel (`[data-genesis]`, `globals.css`) les rendrait carrés.
 *
 * L'heure est celle de l'ouverture de la page : le message vient d'arriver.
 * Rendue au navigateur seulement (le closeur n'est connu qu'une fois la
 * réservation lue), elle ne peut pas différer du rendu serveur.
 */
function NotificationWhatsapp({
  nom,
  photo,
  numero,
  apercu,
  lien,
}: {
  nom: string;
  photo?: string;
  numero?: string;
  apercu: string;
  /**
   * Le lien `wa.me` vers le closeur, le message prêt : **toute la
   * notification l'ouvre** (Rémy, 11 décembre 2026). Sans numéro connu,
   * elle reste une image.
   */
  lien?: string;
}) {
  const heure = new Intl.DateTimeFormat("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
  const initiales = nom
    .split(/\s+/)
    .map((mot) => mot[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const classe =
    "flex w-full max-w-[30rem] items-center self-center gap-3 rounded-[18px] bg-white text-left px-3.5 py-3 text-[#111b21] no-underline shadow-[0_12px_32px_-14px_rgba(0,0,0,0.28)] ring-1 ring-black/[0.07] sm:gap-3.5 sm:px-4 sm:py-3.5";

  const interieur = (
    <>
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          data-rond
          src={photo}
          alt=""
          width={112}
          height={112}
          className="size-[52px] shrink-0 rounded-full object-cover sm:size-14"
        />
      ) : (
        <span
          data-rond
          className="flex size-[52px] shrink-0 items-center justify-center rounded-full bg-[#dfe5e7] text-lg font-semibold text-[#54656f] sm:size-14"
        >
          {initiales}
        </span>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <span className="truncate text-[17px] leading-tight font-semibold">
            {nom}
          </span>
          <span className="shrink-0 text-[13px] text-[#1da851]">{heure}</span>
        </div>
        <div className="mt-0.5 flex items-end justify-between gap-3">
          <div className="min-w-0">
            {numero ? (
              <span className="block truncate text-[13px] leading-snug text-[#667781]">
                {numeroLisible(numero)}
              </span>
            ) : null}
            <span className="line-clamp-2 text-[15px] leading-snug text-[#111b21]">
              {apercu}
            </span>
          </div>
          <span
            data-rond
            className="mb-0.5 flex size-[22px] shrink-0 items-center justify-center rounded-full bg-[#25d366] text-[13px] font-semibold text-white"
          >
            1
          </span>
        </div>
      </div>
    </>
  );

  return lien ? (
    <a
      data-rond
      href={lien}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Écrire à ${nom} sur WhatsApp pour confirmer le rendez-vous`}
      style={{ fontFamily: POLICE_TELEPHONE }}
      className={`${classe} relative cursor-pointer overflow-hidden transition-[translate,box-shadow] duration-200 hover:shadow-[0_16px_36px_-14px_rgba(0,0,0,0.34)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25d366] motion-safe:hover:-translate-y-0.5`}
    >
      {interieur}
      {/* Le reflet léger qui passe de gauche à droite, pour dire que la
          notification se touche (Rémy). `reflet-notification`, `globals.css`. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-2/5 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-[#25d366]/[0.16] to-transparent motion-safe:animate-[reflet-notification_3.4s_ease-in-out_1s_infinite]"
      />
    </a>
  ) : (
    <div
      data-rond
      role="img"
      aria-label={`Aperçu : le message WhatsApp que ${nom} va vous envoyer`}
      style={{ fontFamily: POLICE_TELEPHONE }}
      className={classe}
    >
      {interieur}
    </div>
  );
}
