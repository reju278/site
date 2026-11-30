import { BoutonGenesis } from "@/components/bouton-genesis";
import { CompteurReservationAppel } from "@/components/compteur-reservation-appel";
import { CompteurVue } from "@/components/compteur-vue";
import { LecteurVideo } from "@/components/lecteur-video";
import { SectionEquipe } from "@/components/section-equipe";
import { TitreConfirmationB } from "@/components/titre-confirmation-b";
import { GeluleAlerte } from "@/components/titre-confirmation-form";
import { VisiteAppelCrm } from "@/components/visite-appel-crm";
import { confirmationCourseModeleB } from "@/contenu/course-modele";
import { CHEMIN_INSIDE_FORMATEURS } from "@/contenu/inside-formateurs";
import { scriptCapture } from "@/lib/reservation-capture";
import { insecables } from "@/lib/typographie";
import { Fragment } from "react";

/**
 * **La version B de la confirmation de Course modèle**,
 * `go.funnels.club/course-modele/thanks/mu2go`, sur demande de Rémy le 30
 * novembre 2026 : **la page `funnels.club/thanks-demo`**, textes au mot près,
 * **au dessin de la version A** (fond, titres, gélule rouge, lecteur carré,
 * bouton du tunnel), **sauf la carte de la page de préparation**, qui garde
 * celle de la démonstration pour mettre son bouton en avant (Rémy). La
 * vidéo n'est pas dans une carte blanche : une ombre légère, sans plus.
 *
 * Plus courte que la A : un titre, la consigne dans la gélule, la vidéo de
 * confirmation (« Confirmation appel visioconférence », à la place de celle
 * de la A), l'avertissement sur la visioconférence, puis la carte qui mène à
 * la page de préparation, `/inside-formateurs`, reproduite sur
 * go.funnels.club (nouvel onglet). Ni le mot du closeur, ni la VSL, ni les
 * preuves : la page de démonstration n'en a pas.
 *
 * **Tout ce qui compte est gardé** : la visite (`merci`, `merci-b`), la
 * réservation rangée sous la version de la prise d'appel, la version de la
 * personne, et le relevé de la réservation que Calendly met dans l'adresse
 * (`scriptCapture`), qui l'en retire et donne au CRM l'adresse e-mail.
 */
export function MerciCourseModeleB() {
  const { titre, consigne, video, important, preparation, bouton } =
    confirmationCourseModeleB;

  return (
    <main className="bg-[var(--genesis-fond)] pb-16 text-[var(--genesis-encre)] sm:pb-24">
      <CompteurVue tunnel="course-modele" etape="merci" />
      <CompteurVue tunnel="course-modele" etape="merci-b" />
      <CompteurReservationAppel />
      <VisiteAppelCrm etape="merci" version="b" />
      <div
        hidden
        dangerouslySetInnerHTML={{ __html: `<script>${scriptCapture}</script>` }}
      />

      <header className="mx-auto max-w-[960px] px-5 pt-8 text-center sm:px-8 sm:pt-12">
        {/* Le prénom et la date de la réservation, quand on les a (Rémy). */}
        <TitreConfirmationB
          titre={titre}
          className="titre text-center text-[clamp(1.5rem,6.5vw,2.375rem)] leading-[1.15] text-balance"
        />
        {/* Texte centré sur téléphone (Rémy). */}
        <GeluleAlerte centre>
          {consigne.avant}
          <strong className="font-bold underline decoration-white/70 decoration-2 underline-offset-4">
            {consigne.confirmer}
          </strong>
          {consigne.apres}
        </GeluleAlerte>
      </header>

      {/* La vidéo, puis l'avertissement dessous, **à même la page** : plus
          de carte blanche autour d'eux, seulement une ombre légère sous la
          vidéo (Rémy, 30 novembre 2026). Sans filet entre les deux. */}
      <section className="mx-auto max-w-[960px] px-5 pt-8 sm:px-8 sm:pt-10">
        <div className="shadow-[0_6px_24px_-8px_rgba(0,0,0,0.22)]">
          <LecteurVideo
            id={video.id}
            titre={video.titre}
            secondes={video.secondes}
            affiche={`/temoignages/${video.id}.jpg`}
            afficheAlt={video.titre}
            natif
            carre
          />
        </div>
        {/* 15 px sur téléphone, pour tenir sur moins de lignes ; 22 px sur
            ordinateur, où ses deux lignes font à peu près la largeur de la
            vidéo (884 et 850 px sur 896, mesuré). Rémy, 30 novembre 2026. */}
        <p className="mt-5 text-center text-[15px] leading-[1.55] text-pretty sm:mt-7 sm:text-[22px] sm:leading-[1.5]">
          <strong className="font-bold text-[#dc2626]">{important.mot}</strong>{" "}
          {insecables(important.texte)}
        </p>
      </section>

      {/* **La page de préparation, mise en avant comme sur la page de
          démonstration**, sur demande de Rémy : sa carte grise bordée, à ses
          couleurs à elle (relevées le 30 novembre 2026 : fond #f8f8f8,
          bordure #cdcdcd, rayon 10 px). C'est l'écart voulu au dessin du
          tunnel, et le seul de la page : **son bouton est celui du tunnel**
          (`BoutonGenesis`), plus le jaune de la démonstration (Rémy, le même
          jour). */}
      <section className="mx-auto max-w-[960px] px-5 pt-6 sm:px-8 sm:pt-8">
        <div className="flex flex-col items-center gap-6 rounded-[10px] border border-[#cdcdcd] bg-[#f8f8f8] px-4 py-7 text-center sm:gap-7 sm:px-10 sm:py-9">
          {/* Mesuré (Rémy veut un texte « ultra optimisé ») : 19 px sur
              ordinateur tiennent en trois lignes pleines, là où 20 px en
              laissaient une quatrième pour « Funnels Club. » ; 16 px sur
              téléphone, sept lignes comme à 15 ou 17 (les mots longs fixent
              les coupures), au corps de lecture d'un téléphone. */}
          <p className="text-[16px] leading-[1.55] text-pretty sm:text-[19px] sm:leading-[1.6]">
            {preparation.map((morceau, i) =>
              typeof morceau === "string" ? (
                <Fragment key={i}>{insecables(morceau)}</Fragment>
              ) : "gras" in morceau ? (
                <strong key={i}>{morceau.gras}</strong>
              ) : (
                <span key={i} className="underline underline-offset-[3px]">
                  {morceau.souligne}
                </span>
              ),
            )}
          </p>
          {/* Le bouton du tunnel, comme les autres (Rémy, 30 novembre
              2026), à la taille de celui de la VSL sur ordinateur. */}
          <BoutonGenesis
            href={CHEMIN_INSIDE_FORMATEURS}
            nouvelOnglet
            className="w-full sm:min-h-16 sm:w-fit sm:min-w-[32rem] sm:px-14 sm:text-[21px]"
          >
            {bouton}
          </BoutonGenesis>
        </div>
      </section>

      {/* « Notre équipe », celle de la confirmation A, seule en bas de page
          (Rémy, 30 novembre 2026). */}
      <SectionEquipe />
    </main>
  );
}
