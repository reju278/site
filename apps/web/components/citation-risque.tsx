import { confirmationCourseModele } from "@/contenu/course-modele";
import { insecables } from "@/lib/typographie";
import { PT_Serif } from "next/font/google";
import Image from "next/image";
import { Fragment } from "react";

/**
 * L'italique de PT Serif, pour la citation seulement : la police du tunnel
 * (`police-genesis.tsx`) n'est chargée qu'en romain, et une italique
 * fabriquée par le navigateur penche les lettres sans les redessiner. Pas
 * de préchargement : le fichier ne vient que sur la page qui l'affiche.
 */
const italique = PT_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
  preload: false,
});

/**
 * **L'encadré « risque » de la confirmation de Course modèle**, sous les
 * trois témoignages, sur demande de Rémy le 11 décembre 2026, d'après celui
 * de Dan Henry (`getclients.com/mdw-call-ty`) : le portrait de Warren
 * Buffett à gauche de la citation en italique (la fin en bleu), son nom
 * dessous, puis, sur toute la largeur, pourquoi l'on a réservé et qui est
 * Rémy (disposition de Rémy).
 *
 * - **Le cadre** : le filet des cartes de témoignages (`#cdcdcd`) sur un
 *   fond blanc, **sans ombre** (Rémy : ajoutée, puis retirée le même jour).
 * - **Le texte à la taille des cartes de témoignages** (Rémy) : 15 px,
 *   interligne 1,625, mesuré sur leur citation.
 * - **Le portrait**, choisi pour ne pas être celui de Dan (Rémy) : « Warren
 *   Buffett at the 2015 SelectUSA Investment Summit (cropped) », Wikimedia
 *   Commons, **domaine public** (œuvre du gouvernement américain,
 *   International Trade Administration), recadré en carré et passé en noir
 *   et blanc comme chez Dan : `public/citations/warren-buffett.jpg`,
 *   264 px pour un affichage à 112 px au plus.
 *
 * Textes dans `confirmationCourseModele.citationRisque`.
 */
export function CitationRisque() {
  const { citation, auteur, paragraphes } =
    confirmationCourseModele.citationRisque;

  return (
    <section
      aria-label={`Citation de ${auteur}`}
      className="mx-auto max-w-[960px] px-5 pt-8 sm:px-8 sm:pt-10"
    >
      <div className="rounded-[25px] border border-[var(--genesis-bord,#cdcdcd)] bg-[var(--genesis-carte,#fff)] px-5 py-7 sm:px-10 sm:py-10">
        {/* La photo à gauche de la citation, le nom sous la citation, puis
            le texte sur toute la largeur de l'encadré (Rémy). */}
        <figure className="flex items-center gap-4 sm:gap-7">
          {/* `rounded-full` sur une photo : la règle des angles carrés du
              tunnel épargne les images (`:not(img)`, `globals.css`). */}
          <Image
            src="/citations/warren-buffett.jpg"
            alt={`Portrait de ${auteur}`}
            width={264}
            height={264}
            loading="lazy"
            className="size-16 shrink-0 rounded-full object-cover sm:size-28"
          />
          <div className="min-w-0 flex-1">
            <blockquote
              className={`${italique.className} text-[clamp(1.25rem,5vw,1.625rem)] leading-[1.25] text-pretty text-[var(--genesis-encre)]`}
            >
              {"« "}
              {citation.avant}
              <span className="text-[var(--genesis-bleu-texte)]">
                {citation.accent}
              </span>
              {citation.apres}
              {" »"}
            </blockquote>
            <figcaption className="mt-2.5 font-[family-name:var(--font-genesis-bouton)] text-[11px] font-bold tracking-[0.12em] text-[var(--genesis-gris)] uppercase sm:mt-3">
              {auteur}
            </figcaption>
          </div>
        </figure>

        <div className="mt-6 flex flex-col gap-3.5 text-[15px] leading-relaxed text-[var(--genesis-encre)] sm:mt-8">
          {paragraphes.map((paragraphe, i) => (
            <p key={i} className="text-pretty">
              {paragraphe.map((morceau, j) =>
                typeof morceau === "string" ? (
                  <Fragment key={j}>{insecables(morceau)}</Fragment>
                ) : (
                  <strong key={j} className="font-bold">
                    {morceau.livre ? (
                      <em>{insecables(morceau.gras)}</em>
                    ) : (
                      insecables(morceau.gras)
                    )}
                  </strong>
                ),
              )}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
