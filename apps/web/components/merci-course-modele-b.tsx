import { CompteurReservationAppel } from "@/components/compteur-reservation-appel";
import { CompteurVue } from "@/components/compteur-vue";
import { LecteurVideo } from "@/components/lecteur-video";
import { GeluleAlerte } from "@/components/titre-confirmation-form";
import { VisiteAppelCrm } from "@/components/visite-appel-crm";
import { confirmationCourseModeleB } from "@/contenu/course-modele";
import { CHEMIN_INSIDE_FORMATEURS } from "@/contenu/inside-formateurs";
import { scriptCapture } from "@/lib/reservation-capture";
import { insecables } from "@/lib/typographie";
import { Fragment } from "react";

/** La carte blanche à ombre douce du tunnel, celle de la version A. */
const CARTE = "bg-white p-4 shadow-[0_0_39px_-8px_rgba(0,0,0,0.15)] sm:p-7";

/**
 * **La version B de la confirmation de Course modèle**,
 * `go.funnels.club/course-modele/thanks/mu2go`, sur demande de Rémy le 30
 * novembre 2026 : **la page `funnels.club/thanks-demo`**, textes au mot près,
 * **au dessin de la version A** (fond, titres, gélule rouge, carte blanche,
 * lecteur carré), **sauf la carte de la page de préparation**, qui garde
 * celui de la démonstration pour mettre son bouton en avant (Rémy).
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
        <h1 className="titre text-center text-[clamp(1.5rem,6.5vw,2.375rem)] leading-[1.15] text-balance">
          {insecables(titre)}
        </h1>
        <GeluleAlerte>
          {consigne.avant}
          <strong className="font-bold underline decoration-white/70 decoration-2 underline-offset-4">
            {consigne.confirmer}
          </strong>
          {consigne.apres}
        </GeluleAlerte>
      </header>

      {/* La vidéo, puis l'avertissement dessous, dans la carte, comme la
          vidéo et le mot du closeur de la version A. */}
      <section className="mx-auto max-w-[960px] px-5 pt-8 sm:px-8 sm:pt-10">
        <div className={CARTE}>
          <LecteurVideo
            id={video.id}
            titre={video.titre}
            secondes={video.secondes}
            affiche={`/temoignages/${video.id}.jpg`}
            afficheAlt={video.titre}
            natif
            carre
          />
          {/* Sans filet entre la vidéo et l'avertissement, sur demande de
              Rémy. */}
          <p className="mt-6 text-center text-[17px] leading-[1.6] text-pretty sm:mt-8 sm:text-xl">
            <strong className="font-bold text-[#dc2626]">{important.mot}</strong>{" "}
            {insecables(important.texte)}
          </p>
        </div>
      </section>

      {/* **La page de préparation, mise en avant comme sur la page de
          démonstration**, sur demande de Rémy : sa carte grise bordée et son
          gros bouton jaune, à leurs couleurs à elle (relevées le 30 novembre
          2026 : fond #f8f8f8, bordure #cdcdcd, rayon 10 px ; bouton #f8cd5f,
          filet noir à 14 %, rayon 5 px, texte foncé en serif gras). C'est
          l'écart voulu au dessin du tunnel, et le seul de la page. */}
      <section className="mx-auto max-w-[960px] px-5 pt-6 sm:px-8 sm:pt-8">
        <div className="flex flex-col items-center gap-6 rounded-[10px] border border-[#cdcdcd] bg-[#f8f8f8] px-4 py-7 text-center sm:gap-7 sm:px-10 sm:py-9">
          <p className="text-[17px] leading-[1.6] text-pretty sm:text-xl">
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
          <a
            href={CHEMIN_INSIDE_FORMATEURS}
            target="_blank"
            rel="noopener"
            className="titre flex min-h-16 w-full items-center justify-center rounded-[5px] border border-black/[0.14] bg-[#f8cd5f] px-6 py-3 text-center text-[22px] leading-tight font-bold text-[#1a1a1a] transition-[filter,scale] duration-150 hover:brightness-[0.97] active:brightness-95 motion-safe:active:scale-[0.98] sm:min-h-[4.5rem] sm:w-fit sm:min-w-[32rem] sm:px-12 sm:text-[28px]"
          >
            {bouton}
            <span className="sr-only"> (nouvel onglet)</span>
          </a>
        </div>
      </section>
    </main>
  );
}
