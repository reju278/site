"use client";

import { ShineBorder } from "@repo/ui/components/shine-border";
import { PointGelule } from "@/components/pilules-hero";
import { confirmationThanks } from "@/contenu/thanks";
import { confirmationFormFunnel } from "@/contenu/immersion";
import { dateLisible, useReservation } from "@/lib/reservation";
import { usePrenomVsl } from "@/lib/prenom-vsl";
import { insecables } from "@/lib/typographie";

/**
 * Le haut de `/form-funnel-thanks`, et de `/thanks` depuis que Rémy l'y a
 * demandé : « Félicitations Rémy, ton appel est
 * réservé pour le mardi 3 novembre à 11 h », puis l'alerte de `/thanks`,
 * reprise à l'identique sur demande de Rémy : la gélule rouge, son point qui
 * pulse et son liseré qui tourne.
 *
 * Le prénom et la date arrivent du sondage dans l'adresse, sous les noms
 * que Calendly emploie (`invitee_first_name`, `event_start_time`) : le relevé
 * de `/thanks` les lit et les retire de l'adresse avant Google Tag Manager
 * (voir `lib/reservation-capture.ts`). Rien n'arrive au rendu serveur : le
 * titre générique s'affiche, puis la version personnelle le remplace.
 */
export function TitreConfirmationForm({
  classeTitre = "text-[2rem] sm:text-5xl lg:text-6xl",
  alerte = confirmationThanks.alerte,
  prenomOptin = false,
  sansAlerte = false,
  aConfirmer,
}: {
  /**
   * **Le titre « rendez-vous réservé, à confirmer »**, à la place de « ton
   * appel est réservé » : une phrase fixe, sans prénom ni date, dictée par
   * Rémy le 11 décembre 2026 (« Félicitations, ton rendez-vous est réservé,
   * tu dois encore le confirmer »), « confirmer » en bleu. La confirmation
   * de Course modèle.
   */
  aConfirmer?: {
    avant: string;
    /** En bleu (Rémy). */
    confirmer: string;
    apres: string;
  };
  /**
   * **Pas de gélule rouge sous le titre** : la confirmation de Course
   * modèle la remplace par une bande fixe en haut de l'écran, sur
   * téléphone comme sur ordinateur (Rémy, 11 décembre 2026).
   */
  sansAlerte?: boolean;
  /** La taille du titre. `/thanks` le veut plus petit, sur demande de Rémy. */
  classeTitre?: string;
  /**
   * À défaut du prénom transmis par Calendly, celui que l'opt-in a gardé
   * dans le navigateur (`usePrenomVsl`), sur demande de Rémy pour Course
   * modèle : la personne est saluée même si l'événement ne transmet rien.
   */
  prenomOptin?: boolean;
  /** Le texte de l'alerte : `/thanks` n'a plus qu'une vidéo. */
  alerte?: {
    important: string;
    avant: string;
    videos: string;
    milieu: string;
    confirmez: string;
    apres: string;
  };
} = {}) {
  const reservation = useReservation();
  const quand = dateLisible(reservation?.debut);
  const prenomContact = usePrenomVsl();
  const prenom =
    reservation?.prenom ??
    (prenomOptin ? prenomContact : undefined) ??
    undefined;

  return (
    <>
      <h1 className={`titre text-balance text-foreground ${classeTitre}`}>
        {aConfirmer ? (
          <>
            {aConfirmer.avant}{" "}
            <span className="text-primary">{aConfirmer.confirmer}</span>
            {aConfirmer.apres}
          </>
        ) : prenom || quand ? (
          <>
            Félicitations{prenom ? ` ${prenom}` : ""}, ton appel est réservé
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
          confirmationFormFunnel.titreGenerique
        )}
      </h1>
      {sansAlerte ? null : (
        <GeluleAlerte>
          <strong className="font-bold">{alerte.important}</strong>
          {alerte.avant}
          <strong className="font-bold underline decoration-white/70 decoration-2 underline-offset-4">
            {alerte.videos}
          </strong>
          {alerte.milieu}
          <strong className="font-bold underline decoration-white/70 decoration-2 underline-offset-4">
            {alerte.confirmez}
          </strong>
          {alerte.apres}
        </GeluleAlerte>
      )}
    </>
  );
}

/**
 * **La gélule rouge de la confirmation**, sous le titre : le liseré qui
 * tourne, le point qui palpite, le texte. Sortie de `TitreConfirmationForm`
 * le 30 novembre 2026 pour la version B de la confirmation de Course modèle,
 * qui y met sa propre consigne (« Regardez la rapide vidéo ci-dessous pour
 * CONFIRMER votre rendez-vous »).
 *
 * **`centre`** centre le texte sur téléphone, où il passe sur deux lignes :
 * la confirmation B le demande (Rémy, 30 novembre 2026). Les autres pages
 * gardent leur texte aligné à gauche.
 */
export function GeluleAlerte({
  children,
  centre,
  classe,
}: {
  children: React.ReactNode;
  centre?: boolean;
  /** Des classes de plus, posées en dernier. */
  classe?: string;
}) {
  return (
    /* `div` et non `p` : `ShineBorder` rend une `div`, qu'un paragraphe ne
       peut pas contenir (voir `app/thanks/(vsl)/page.tsx`). 16 px sur téléphone et
       non 14, sur demande de Rémy. */
    <div
      role="note"
      style={{ "--teinte": "#ffffff" } as React.CSSProperties}
      className={`relative mt-6 inline-flex max-w-full items-center gap-3 overflow-hidden rounded-[1.25rem] bg-[#dc2626] px-5 py-3 text-left text-base leading-snug font-medium text-white max-sm:mt-5 max-sm:gap-2.5 max-sm:px-4 max-sm:py-2.5 max-sm:text-sm shadow-[0_14px_34px_-14px_rgba(220,38,38,0.65)] sm:mt-7 sm:rounded-full sm:px-6 sm:py-3 sm:text-lg${centre ? " max-sm:text-center" : ""}${classe ? ` ${classe}` : ""}`}
    >
      {/* Le liseré en rouges clairs, et non dans les rouges presque noirs
          de /thanks : sur ce fond crème, ils se lisaient comme une ombre
          noire autour de la gélule (relevé par Rémy). */}
      <ShineBorder
        borderWidth={2}
        duration={8}
        shineColor={["#fca5a5", "#f87171"]}
      />
      <PointGelule />
      <span>{children}</span>
    </div>
  );
}
