import { LecteurVideo } from "@/components/lecteur-video";
import { confirmationCourseModele } from "@/contenu/course-modele";
import { entretiensPile } from "@/contenu/entretiens-pile";
import { insecables } from "@/lib/typographie";

/**
 * **L'histoire de Roland, sous la citation de Warren Buffett**, sur demande
 * de Rémy le 11 décembre 2026 : le titre et la vidéo de tête de la pile
 * d'entretiens (`PileEntretiens`, en bas de la page), sortis de la pile et
 * remontés ici. La pile de cette page ne le reprend plus
 * (`PreuvesTunnel sauf`) : la même vidéo deux fois sur une page se lirait
 * comme une erreur.
 *
 * - **Le titre et la durée sont ceux de la pile** (`entretiensPile`), lus
 *   au même endroit : « Découvre l'histoire de Roland… », dicté par Rémy.
 * - **Le lecteur des autres vidéos de la page** (Rémy) : celui de Wistia
 *   (`natif`), au bleu de la vidéo de confirmation et de la VSL (#438bf7),
 *   angles droits, le filet gris des encadrés de la page, sans la grande
 *   ombre ni l'anneau qu'il a dans la pile.
 * - **Le titre à la taille des autres titres de section** de la page.
 */
export function EntretienEnAvant() {
  const id = confirmationCourseModele.entretienEnAvant;
  const entretien = entretiensPile.find((e) => e.id === id);
  if (!entretien) return null;
  /* Le titre propre à cette page, au vouvoiement, à défaut celui de la pile. */
  const titre =
    confirmationCourseModele.titreEntretienEnAvant ??
    entretien.titre ??
    `${entretien.nom} : ${entretien.description}`;

  return (
    <section
      aria-labelledby="entretien-titre"
      className="mx-auto max-w-[960px] px-5 pt-12 sm:px-8 sm:pt-16"
    >
      <h2
        id="entretien-titre"
        className="titre text-center text-[1.375rem] leading-tight text-balance sm:text-3xl"
      >
        {insecables(titre)}
      </h2>
      <div className="mt-6 border border-[var(--genesis-bord,#cdcdcd)] sm:mt-8">
        <LecteurVideo
          id={entretien.id}
          titre={`Entretien avec ${entretien.nom}`}
          secondes={entretien.secondes}
          affiche={`/temoignages/${entretien.id}.jpg`}
          afficheAlt={`Entretien avec ${entretien.nom}`}
          couleur={confirmationCourseModele.video1.couleur}
          natif
          carre
        />
      </div>
    </section>
  );
}
