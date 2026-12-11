import { LecteurVideo } from "@/components/lecteur-video";
import type { EntretienPile } from "@/components/pile-entretiens";
import { insecables } from "@/lib/typographie";

/**
 * **Toutes les histoires en vidéo, affichées d'emblée**, deux colonnes sur
 * ordinateur et une sur téléphone : la confirmation de Course modèle, sur
 * demande de Rémy le 11 décembre 2026, à la place de la pile qui les
 * ouvrait trois par trois (« Découvrir 3 autres histoires en vidéo »,
 * `PileEntretiens`, que les autres pages gardent).
 *
 * - **Le lecteur des autres vidéos de la page** : celui de Wistia (`natif`),
 *   angles droits, au bleu de la page (`couleur`), dans le filet gris des
 *   encadrés (`#cdcdcd`).
 * - **Les performances, avec une vingtaine de vidéos** : rien de Wistia ne
 *   part à l'ouverture. Chaque case montre d'abord son affiche, servie à la
 *   taille de la case et chargée à l'approche de l'écran ; le lecteur de
 *   Wistia n'est créé que si l'on **s'arrête** près d'elle (`enGrille`,
 *   comme les vidéos de `/inside-formateurs`). Un grand coup de molette
 *   traverse la grille sans charger un seul lecteur.
 * - **Les vidéos d'une même rangée restent alignées** quand leurs titres
 *   n'ont pas le même nombre de lignes : chaque case partage les deux
 *   rangées de la grille (`subgrid`), et le titre se pose au bas de la
 *   sienne, juste au-dessus de sa vidéo.
 */
export function GrilleEntretiens({
  entretiens,
  couleur,
  id = "avis",
}: {
  entretiens: readonly EntretienPile[];
  /** La couleur du lecteur (`playerColor`, sans `#`). */
  couleur: string;
  /** L'ancre de la section : `/preparation` garde « avis » pour ses trois
      avis écrits. */
  id?: string;
}) {
  if (entretiens.length === 0) return null;
  return (
    <section
      id={id}
      aria-label="Histoires de membres en vidéo"
      className="mx-auto max-w-[960px] scroll-mt-24 px-5 pt-12 sm:px-8 sm:pt-16"
    >
      <ul className="grid gap-x-6 gap-y-10 md:grid-cols-2 md:gap-y-12">
        {entretiens.map((e) => {
          /* Insécables : « 17 000 € » ne se coupe plus en « 17 / 000 € »
             (vu sur François Daoud, 11 décembre 2026). */
          const titre = insecables(e.titre ?? `${e.nom} : ${e.description}`);
          return (
            <li key={e.id} className="row-span-2 grid grid-rows-subgrid gap-3">
              <h3 className="titre self-end text-[1.125rem] leading-snug text-balance sm:text-xl">
                {titre}
              </h3>
              <div className="border border-[var(--genesis-bord,#cdcdcd)]">
                <LecteurVideo
                  id={e.id}
                  titre={`Entretien avec ${e.nom}`}
                  secondes={e.secondes}
                  affiche={`/temoignages/${e.id}.jpg`}
                  afficheAlt={`Entretien avec ${e.nom}`}
                  couleur={couleur}
                  natif
                  enGrille
                  carre
                />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
