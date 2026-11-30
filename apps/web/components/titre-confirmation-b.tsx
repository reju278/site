"use client";

import { dateLisible, useReservation } from "@/lib/reservation";
import { usePrenomVsl } from "@/lib/prenom-vsl";
import { insecables } from "@/lib/typographie";

/**
 * **Le titre de la confirmation B de Course modèle, à la personne** (Rémy,
 * 30 novembre 2026) : « Félicitations Julie, c'est réservé pour le mercredi
 * 2 décembre à 11 h ! ». Les mots de la démonstration (« Félicitations,
 * c'est réservé ! »), le prénom et la date en plus, comme le titre de la
 * version A (`TitreConfirmationForm`), qui tutoie là où celle-ci garde le
 * « c'est » de la démonstration.
 *
 * Le prénom vient de la réservation que Calendly transmet
 * (`invitee_first_name`), sinon de l'opt-in gardé dans le navigateur ; la
 * date, de la réservation seule (`event_start_time`). Rien n'arrive au rendu
 * serveur : le titre de la démonstration s'affiche, puis la version
 * personnelle le remplace. Sans prénom ni date, il reste tel quel.
 */
export function TitreConfirmationB({
  titre,
  className,
}: {
  /** Le titre de la démonstration, quand on ne sait rien. */
  titre: string;
  className: string;
}) {
  const reservation = useReservation();
  const quand = dateLisible(reservation?.debut);
  const prenomContact = usePrenomVsl();
  const prenom = reservation?.prenom ?? prenomContact ?? undefined;

  return (
    <h1 className={className}>
      {prenom || quand ? (
        <>
          Félicitations{prenom ? ` ${prenom}` : ""}, c&apos;est réservé
          {quand ? (
            <>
              {" "}
              pour le{" "}
              <span className="text-primary">{insecables(quand)}</span>
            </>
          ) : null}
          &nbsp;!
        </>
      ) : (
        insecables(titre)
      )}
    </h1>
  );
}
