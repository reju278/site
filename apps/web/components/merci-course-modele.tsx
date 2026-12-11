import { CartesTemoignageFixes } from "@/components/carte-temoignage";
import { CitationRisque } from "@/components/citation-risque";
import { EntretienEnAvant } from "@/components/entretien-en-avant";
import { FaqAccordeon } from "@/components/faq-accordeon";
import { GrilleEntretiens } from "@/components/grille-entretiens";
import { LecteurVideo } from "@/components/lecteur-video";
import { LogoFunnels } from "@/components/logo-funnels";
import { RendezVousCloseur } from "@/components/rendez-vous-closeur";
import { SectionEquipe } from "@/components/section-equipe";
import { TitreConfirmationForm } from "@/components/titre-confirmation-form";
import { SuiviConfirmation } from "@/components/tunnel-appel";
import {
  CHEMINS_COURSE_MODELE,
  confirmationCourseModele,
} from "@/contenu/course-modele";
import { entretiensPile } from "@/contenu/entretiens-pile";
import { identiteThanks } from "@/contenu/thanks";
import { scriptCapture } from "@/lib/reservation-capture";
import type { TunnelAppel } from "@/lib/tunnel-appel";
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
 * **La vidéo de confirmation et la VSL**, puis les preuves (entretiens,
 * mur, équipe), boutons au dessin du tunnel. Plus de vidéo de qui démarre
 * de zéro depuis le 11 décembre 2026 (Rémy).
 *
 * **Calendly doit y renvoyer** : réglage de l'événement à faire par Rémy
 * (page de confirmation externe, détails de l'événement transmis).
 */
export const metadataMerci: Metadata = {
  title: { absolute: `${confirmationCourseModele.titrePage} · Funnels Club` },
  description: identiteThanks.description,
  alternates: {
    canonical: `https://go.funnels.club${CHEMINS_COURSE_MODELE.thanks}`,
  },
};

/** Les mêmes, à l'adresse d'une des copies (N, P, ClickFunnels). */
export const metadataMerciPour = (chemin: string): Metadata => ({
  ...metadataMerci,
  alternates: { canonical: `https://go.funnels.club${chemin}` },
});

/** La carte blanche à ombre douce du tunnel, celle de la fenêtre d'inscription,
 * et le filet des cartes de témoignages (`#cdcdcd`) autour (Rémy, 11 décembre 2026). */
const CARTE =
  "border border-[#cdcdcd] bg-white p-4 shadow-[0_0_39px_-8px_rgba(0,0,0,0.15)] sm:p-7";

export function MerciCourseModele({
  version,
  tunnel,
}: {
  /** La version du test A/B de `/course-modele/thanks` (`iehtr`). */
  version?: VersionAB;
  /**
   * **Le tunnel de la copie** (Rémy, 11 décembre 2026) : N
   * (`/thanks/n`) ou P (`/thanks/p`) comptent
   * sous le leur dans le CRM ; `clickfunnels`
   * (`/thanks/classique`) n'y compte rien, le SDK de
   * ClickFunnels s'en charge. Absent (`iehtr`), le tunnel gardé dans le
   * navigateur par la prise d'appel, comme avant.
   */
  tunnel?: TunnelAppel | "clickfunnels";
}) {
  const { video1 } = confirmationCourseModele;

  return (
    <main
      /* Blanc pur en haut, et non le presque-blanc du tunnel
         (`--genesis-fond`), sur demande de Rémy : le gris du dessous
         tranche mieux. */
      className="bg-white pt-16 text-[var(--genesis-encre)] sm:pt-[3.25rem]"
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
      {/* Sous le tunnel d'où vient la réservation : N, ou P depuis le 2
          décembre 2026 (`SuiviConfirmation`). */}
      {tunnel === "clickfunnels" ? null : (
        <SuiviConfirmation version={version} tunnel={tunnel} />
      )}
      {/* **Le relevé de la réservation**, en HTML brut et en tête de page,
          comme sur `/thanks` : il lit ce que Calendly a mis dans l'adresse et
          l'en retire pendant la lecture du HTML, donc avant Google Tag
          Manager. Voir `lib/reservation-capture.ts`. */}
      <div
        hidden
        dangerouslySetInnerHTML={{
          __html: `<script>${scriptCapture}</script>`,
        }}
      />

      {/* Sans bannière ni logo, et centrée, comme la vidéo et la prise
          d'appel, sur demande de Rémy. */}
      <header className="mx-auto max-w-[960px] px-5 pt-8 pb-8 text-center sm:px-8 sm:pt-12 sm:pb-10">
        {/* **Le logo, discret, au-dessus du titre**, sur demande de Rémy le
            11 décembre 2026 : celui de la barre de la page de préparation
            (`/inside-formateurs`), l'icône et « Funnels.club » en petit,
            mais le nom toujours écrit, téléphone compris. */}
        <p className="mb-5 flex items-center justify-center gap-1.5 font-[family-name:var(--font-genesis-bouton)] text-[13px] text-black/70 sm:mb-6">
          <LogoFunnels className="size-[18px]" />
          <span>Funnels.club</span>
        </p>
        {/* Plus de gélule rouge sous le titre : la bande fixe du haut
            d'écran la remplace, sur téléphone puis aussi sur ordinateur
            (Rémy, 11 décembre 2026, `BandeConfirmation`). */}
        <TitreConfirmationForm
          classeTitre="text-center text-[clamp(1.5rem,6.5vw,2.375rem)] leading-[1.15]"
          prenomOptin
          sansAlerte
          aConfirmer={confirmationCourseModele.titreAConfirmer}
        />
      </header>

      {/* L'étape 1 : la vidéo de confirmation et le mot sur le rendez-vous.
          **Le fond change au milieu de la carte**, sur demande de Rémy le 11
          décembre 2026 : blanc au-dessus, gris en dessous, et gris jusqu'en
          bas de la page. La carte, coupée en deux par le changement, marque
          l'entrée dans la partie de contenu. Le dégradé à arrêt net prend
          toute la largeur ; la section, sans marge en haut ni en bas (celle
          du haut est passée au `header`), pour que la moitié tombe au milieu
          exact de la carte. */}
      {/* Un trait de 1 px à la séparation, sur demande de Rémy. */}
      <div className="bg-[linear-gradient(to_bottom,transparent_50%,var(--genesis-trait-gris)_50%,var(--genesis-trait-gris)_calc(50%+1px),var(--genesis-fond-gris)_calc(50%+1px))]">
        <section className="mx-auto max-w-[960px] px-5 sm:px-8">
          <div className={CARTE}>
            {/* Sans titre au-dessus de la vidéo : « Informations à propos de
              ton rendez-vous » retiré par Rémy le 11 décembre 2026. */}
            <div className="w-full">
              {/* La vidéo de Course modèle, à la place de celle de `/thanks`. */}
              <LecteurVideo
                id={video1.id}
                titre={video1.titre}
                secondes={video1.secondes}
                affiche={`/temoignages/${video1.id}.jpg`}
                afficheAlt={video1.titre}
                couleur={video1.couleur}
                natif
                carre
                /* Écrite dans le HTML du serveur : elle se lance toute
                   seule (réglage Wistia de Rémy), sans attendre le
                   JavaScript de la page. */
                prioritaire
              />
            </div>
            <RendezVousCloseur />
          </div>
        </section>
      </div>

      {/* La partie de contenu, sur le fond gris commencé sous la carte. */}
      <div className="bg-[var(--genesis-fond-gris)] pb-16 sm:pb-24">
        {/* LES TROIS TÉMOIGNAGES (Roland, Valérie, Christian), juste sous la
            carte, sur demande de Rémy le 11 décembre 2026 : le bloc de la
            page de préparation (`/inside-formateurs`), même composant, même
            largeur, pour que les deux pages ne divergent pas. */}
        <section
          aria-label="Témoignages"
          className="mx-auto max-w-[960px] px-5 pt-8 sm:px-8 sm:pt-10"
        >
          <CartesTemoignageFixes />
        </section>

        {/* La citation de Warren Buffett et qui est Rémy, dans un encadré
            blanc, sous les trois témoignages (Rémy, 11 décembre 2026). */}
        <CitationRisque />

        {/* L'histoire de Roland, sortie de la pile du bas et remontée
            sous la citation (Rémy, 11 décembre 2026). */}
        <EntretienEnAvant />

        {/* La FAQ en accordéon, sous la citation (Rémy, 11 décembre
            2026) : la question s'ouvre sur sa réponse en vidéo. */}
        <FaqAccordeon />

        {/* Toutes les autres histoires en vidéo, affichées d'emblée sur
            deux colonnes, au lieu de la pile qui les ouvrait trois par
            trois (Rémy, 11 décembre 2026). Sans Roland, déjà montré sous
            la citation, ni Lilian, retiré par Rémy. */}
        <GrilleEntretiens
          entretiens={entretiensPile.filter(
            (e) =>
              e.id !== confirmationCourseModele.entretienEnAvant &&
              !confirmationCourseModele.entretiensRetires.includes(e.id),
          )}
          couleur={confirmationCourseModele.video1.couleur}
        />

        {/* L'équipe. Ni la pile à boutons ni le mur de la communauté
            (retiré par Rémy le 11 décembre 2026), d'où `SectionEquipe`
            seule, et non `PreuvesTunnel`. */}
        <SectionEquipe />
      </div>

      <BandeConfirmation />
    </main>
  );
}

/**
 * **La bande rouge fixe en haut de l'écran**, à la place de
 * la gélule sous le titre, dictée par Rémy le 11 décembre 2026 : « Important :
 * confirme ton rendez-vous, sinon il risque d'être annulé. » D'abord en bas,
 * remontée en haut le même jour (Rémy). Le rouge et le soulignement de la
 * gélule, sans son point qui pulse ; le texte plus gros, centré, sur deux
 * lignes au plus (Rémy). **Sur ordinateur aussi**, toute la largeur, à la
 * place de la gélule (Rémy, même jour). La page garde en haut la place
 * de la bande (`pt-16` du `main`, une ligne de moins sur ordinateur),
 * pour que le titre ne passe pas dessous.
 */
function BandeConfirmation() {
  const bande = confirmationCourseModele.bandeTelephone;
  return (
    <div
      role="note"
      className="fixed inset-x-0 top-0 z-40 bg-[#dc2626] px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 text-center text-[clamp(15px,4.6vw,18px)] leading-snug font-medium text-balance text-white shadow-[0_10px_30px_-14px_rgba(220,38,38,0.65)]"
    >
      <span>
        <strong className="font-bold">{bande.important}</strong>
        {bande.avant}
        <strong className="font-bold underline decoration-white/70 decoration-2 underline-offset-4">
          {bande.confirme}
        </strong>
        {bande.apres}
      </span>
    </div>
  );
}
