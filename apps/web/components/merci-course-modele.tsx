import { CompteurReservationAppel } from "@/components/compteur-reservation-appel";
import { CompteurVue } from "@/components/compteur-vue";
import { LecteurVideo } from "@/components/lecteur-video";
import { ReprendreVsl } from "@/components/reprendre-vsl";
import { PreuvesTunnel } from "@/components/preuves-tunnel";
import { RendezVousCloseur } from "@/components/rendez-vous-closeur";
import { TitreConfirmationForm } from "@/components/titre-confirmation-form";
import { VideoDepartZero } from "@/components/video-depart-zero";
import { VisiteAppelCrm } from "@/components/visite-appel-crm";
import {
  CHEMINS_COURSE_MODELE,
  confirmationCourseModele,
} from "@/contenu/course-modele";
import { confirmationThanks, identiteThanks } from "@/contenu/thanks";
import { scriptCapture } from "@/lib/reservation-capture";
import { insecables } from "@/lib/typographie";
import type { VersionAB } from "@/lib/version-ab";
import type { Metadata } from "next";

/**
 * **La confirmation de Course modèle**, servie par ses deux versions du test
 * A/B (30 novembre 2026) : `/course-modele/thanks/iehtr` (A) et
 * `/course-modele/thanks/mu2go` (B), où `/course-modele/thanks`, l'adresse
 * où Calendly renvoie, répartit (`app/course-modele/thanks/route.ts`). La
 * version B est pour l'instant la copie de la A : elle s'en écartera quand
 * Rémy dira quoi changer.
 *
 * La confirmation, `go.funnels.club/course-modele/thanks`,
 * où Calendly renverra une fois l'appel réservé : **`go.funnels.club/thanks`
 * sous une autre adresse**, sur demande de Rémy, au dessin du tunnel (comme
 * `/reservation-thanks` pour Genesis).
 *
 * **Tout ce qui personnalise `/thanks` est gardé, par les mêmes composants** :
 * le relevé de la réservation que Calendly met dans l'adresse (prénom, date,
 * téléphone, hôte, réponses), fait avant Google Tag Manager par
 * `scriptCapture` ; « Félicitations Rémy, ton appel est réservé pour le… »
 * et l'alerte rouge (`TitreConfirmationForm`). Sous la vidéo de l'étape 1,
 * le mot de Rémy en texte suivi, à la place des consignes en cartes
 * (`RendezVousCloseur`). **À défaut du prénom de Calendly,
 * celui de l'opt-in** (`prenomOptin`), gardé dans le navigateur depuis la
 * fenêtre d'inscription.
 *
 * **Les deux vidéos de `/thanks`**, puis la vidéo de qui démarre de zéro
 * (conditionnelle) et les preuves (entretiens, mur, équipe), boutons au
 * dessin du tunnel.
 *
 * **Calendly doit y renvoyer** : réglage de l'événement à faire par Rémy
 * (page de confirmation externe, détails de l'événement transmis).
 */
export const metadataMerci: Metadata = {
  title: { absolute: `${confirmationCourseModele.titrePage} · Funnels Club` },
  description: identiteThanks.description,
  alternates: { canonical: `https://go.funnels.club${CHEMINS_COURSE_MODELE.thanks}` },
};

/**
 * **La largeur des témoignages, celle de la VSL** (`ReprendreVsl`), sur
 * demande de Rémy : Roland et les suivants s'alignent sur la vidéo de
 * formation, et non sur celle de la carte comme sur `/thanks`. La section de
 * la VSL a 20 px de marge sur téléphone, 32 au-delà, et 56 rem au plus ;
 * celle des témoignages, 20 px partout.
 */
const LARGEUR_VSL =
  "mx-auto w-full max-w-[min(100vw-2.5rem,56rem)] sm:max-w-[min(100vw-4rem,56rem)]";

/** La carte blanche à ombre douce du tunnel, celle de la fenêtre d'inscription. */
const CARTE = "bg-white p-4 shadow-[0_0_39px_-8px_rgba(0,0,0,0.15)] sm:p-7";

export function MerciCourseModele({ version }: { version: VersionAB }) {
  const { etape1 } = confirmationThanks;
  const { video1 } = confirmationCourseModele;

  return (
    <main
      className="bg-[var(--genesis-fond)] text-[var(--genesis-encre)]"
      /* La largeur de `/thanks`, 56 rem, que ses blocs de preuves attendent,
         comme sur `/reservation-thanks`. */
      style={
        {
          "--largeur-video": "min(100vw - 2.5rem, 56rem)",
        } as React.CSSProperties
      }
    >
      {/* La visite compte dans le tunnel « Course modèle » du CRM : un
          visiteur de cette page est un appel réservé. Puis dans sa version
          du test A/B, et dans la version de la prise d'appel d'où vient la
          réservation (`appel-a-reserve`, `appel-b-reserve`). */}
      <CompteurVue tunnel="course-modele" etape="merci" />
      <CompteurVue tunnel="course-modele" etape={`merci-${version}`} />
      <CompteurReservationAppel />
      {/* Et la version de chaque personne que le CRM connaît : la colonne
          « Version confirmation » de l'onglet Inscription. */}
      <VisiteAppelCrm etape="merci" version={version} />
      {/* **Le relevé de la réservation**, en HTML brut et en tête de page,
          comme sur `/thanks` : il lit ce que Calendly a mis dans l'adresse et
          l'en retire pendant la lecture du HTML, donc avant Google Tag
          Manager. Voir `lib/reservation-capture.ts`. */}
      <div
        hidden
        dangerouslySetInnerHTML={{ __html: `<script>${scriptCapture}</script>` }}
      />

      {/* Sans bannière ni logo, et centrée, comme la vidéo et la prise
          d'appel, sur demande de Rémy. */}
      <header className="mx-auto max-w-[960px] px-5 pt-8 text-center sm:px-8 sm:pt-12">
        <TitreConfirmationForm
          classeTitre="text-center text-[clamp(1.5rem,6.5vw,2.375rem)] leading-[1.15]"
          alerte={confirmationThanks.alerte}
          prenomOptin
        />
      </header>

      {/* L'étape 1 : la vidéo de confirmation et le mot sur le rendez-vous. */}
      <section className="mx-auto max-w-[960px] px-5 pt-8 sm:px-8 sm:pt-10">
        <div className={CARTE}>
          {/* Sans « Vidéo 1/2 », sur demande de Rémy : le titre seul. */}
          <h2 className="titre text-center text-[1.375rem] leading-tight text-balance sm:text-3xl">
            {insecables(etape1.titre)}
          </h2>
          <div className="mt-4 w-full sm:mt-6">
            {/* La vidéo de Course modèle, à la place de celle de `/thanks`. */}
            <LecteurVideo
              id={video1.id}
              titre={video1.titre}
              secondes={video1.secondes}
              affiche={`/temoignages/${video1.id}.jpg`}
              afficheAlt={video1.titre}
              natif
              carre
            />
          </div>
          <RendezVousCloseur />
        </div>
      </section>

      {/* À la place de la vidéo 2/2 de `/thanks`, sans carte ni ombre, sur
          demande de Rémy : la VSL, reprise là où la personne s'est arrêtée. */}
      <ReprendreVsl />

      {/* Tout ce qui suit sur `/thanks` : la vidéo de qui démarre de zéro
          (si le quiz le dit), puis les entretiens, le mur et l'équipe, aux
          boutons du tunnel. */}
      <VideoDepartZero classeLargeur={LARGEUR_VSL} />
      <PreuvesTunnel boutonsGenesis classeLargeur={LARGEUR_VSL} />
    </main>
  );
}
