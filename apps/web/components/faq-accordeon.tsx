import { LecteurVideo } from "@/components/lecteur-video";
import {
  confirmationCourseModele,
  videoCourseModele,
} from "@/contenu/course-modele";
import { faqInsideFormateurs } from "@/contenu/inside-formateurs";
import { insecables } from "@/lib/typographie";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@repo/ui/components/accordion";

/**
 * **La FAQ en accordéon de la confirmation de Course modèle**, sous la
 * citation de Warren Buffett, sur demande de Rémy le 11 décembre 2026 :
 * son titre (Rémy), puis les questions ; un clic sur une question l'ouvre
 * et montre sa réponse en vidéo, celle de la FAQ de la page de préparation.
 *
 * - **La première question est la formation gratuite**, sur demande de
 *   Rémy le 11 décembre 2026 : « Comment fonctionne votre tunnel de
 *   vente ? » s'ouvre sur une phrase qui invite à la finir avant le
 *   rendez-vous, puis sur la VSL. Elle avait jusque-là son bloc à part sous
 *   la FAQ (« Finis la vidéo de formation avant ton rendez-vous »). **Un
 *   fond bleuté** la distingue des autres. Son lecteur est celui de la VSL,
 *   tel quel : Wistia la reprend là où la personne l'a laissée.
 * - **Les autres questions et leurs vidéos sont celles de
 *   `/inside-formateurs`** (`faqInsideFormateurs`), lues au même endroit :
 *   une question ajoutée là-bas arrive ici aussi. Le titre, la phrase
 *   dessous et la question de la formation sont propres à cette page
 *   (`confirmationCourseModele.faq`).
 * - **Une seule ouverte à la fois** (`type="single"`), et on peut tout
 *   refermer (`collapsible`). Radix démonte le contenu d'une question
 *   fermée : ouvrir la suivante coupe la vidéo de la précédente, et **aucun
 *   lecteur Wistia n'est chargé tant qu'on n'a rien ouvert**.
 * - **Le dessin des encadrés de la page** : fond blanc, filet `#cdcdcd`,
 *   angles droits ; la question en gras, la flèche en bleu. Le lecteur de
 *   Wistia tel quel (`natif`), comme sur la page de préparation, au bleu
 *   des autres vidéos de la page (Rémy).
 */

/** L'encadré d'une question : le filet gris et le fond blanc de la page. */
const ENCADRE =
  "rounded-2xl border border-[var(--genesis-bord,#cdcdcd)] bg-[var(--genesis-carte,#fff)] last:border-b";

/** L'encadré de la question mise en avant : le bleu des boutons (#438bf7),
 *  éclairci à 12 % pour le fond et à 45 % pour le filet. */
const ENCADRE_BLEUTE =
  "border border-[color-mix(in_srgb,var(--genesis-bleu)_45%,white)] bg-[color-mix(in_srgb,var(--genesis-bleu)_12%,white)]";

const DECLENCHEUR =
  "cursor-pointer items-center px-4 py-4 text-[17px] leading-snug font-bold text-[var(--genesis-encre)] hover:no-underline sm:px-6 sm:py-5 sm:text-[19px] [&>svg]:size-5 [&>svg]:translate-y-0 [&>svg]:text-[var(--genesis-bleu-texte)]";

const CONTENU = "px-4 pb-4 sm:px-6 sm:pb-6";

export function FaqAccordeon({
  formation: avecFormation = true,
}: {
  /** La première question, la formation gratuite en vidéo. `/preparation`
      s'en passe : on y arrive après l'avoir vue (Rémy, 11 décembre 2026). */
  formation?: boolean;
} = {}) {
  const { questions } = faqInsideFormateurs;
  const { titre, sousTitre, formation } = confirmationCourseModele.faq;
  const { video } = videoCourseModele;
  /* Le bleu des autres lecteurs de la page, la vidéo de confirmation et la
     VSL (#438bf7), au lieu du bleu par défaut du site. */
  const couleur = confirmationCourseModele.video1.couleur;

  return (
    <section
      aria-labelledby="faq-titre"
      className="mx-auto max-w-[960px] px-5 pt-12 sm:px-8 sm:pt-16"
    >
      <h2
        id="faq-titre"
        className="titre text-center text-[1.375rem] leading-tight text-balance sm:text-3xl"
      >
        {insecables(titre)}
      </h2>
      <p className="mt-3 text-center text-[17px] leading-[1.5] text-balance sm:text-xl">
        {insecables(sousTitre)}
      </p>

      <Accordion
        type="single"
        collapsible
        className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:gap-3"
      >
        {avecFormation ? (
          <AccordionItem value={video.id} className={ENCADRE_BLEUTE}>
            <AccordionTrigger className={DECLENCHEUR}>
              <Question texte={formation.question} />
            </AccordionTrigger>
            <AccordionContent className={CONTENU}>
              <p className="mb-4 text-[15px] leading-relaxed text-[var(--genesis-encre)] sm:mb-5">
                {insecables(formation.reponse)}
              </p>
              <LecteurVideo
                id={video.id}
                titre={video.titre}
                secondes={video.secondes}
                affiche={video.affiche}
                afficheAlt={video.titre}
                couleur={video.couleur}
                natif
                carre
                pilotable
              />
            </AccordionContent>
          </AccordionItem>
        ) : null}

        {questions.map(({ id, question, secondes }) => (
          <AccordionItem key={id} value={id} className={ENCADRE}>
            <AccordionTrigger className={DECLENCHEUR}>
              <Question texte={question} />
            </AccordionTrigger>
            <AccordionContent className={CONTENU}>
              <LecteurVideo
                id={id}
                titre={question}
                secondes={secondes}
                affiche={`/temoignages/${id}.jpg`}
                afficheAlt={question}
                couleur={couleur}
                natif
                carre
              />
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

/** Le texte d'une question : lignes équilibrées, et pas de coupure au trait
 *  d'union (« moi-même » finissait en « moi- », vu à 375 px). */
function Question({ texte }: { texte: string }) {
  return (
    <span className="text-balance">{insecables(texte).replace(/-/g, "‑")}</span>
  );
}
