import { Apparition } from "@/components/apparition";
import { EntretienCharge } from "@/components/entretien-charge";
import { ModaleAvis } from "@/components/modale-avis";
import {
  CARTE_TEMOIGNAGE,
  CorpsCarteTemoignage,
  FOND_TEMOIGNAGE,
} from "@/components/carte-temoignage";
import { temoignagesImmersion } from "@/contenu/immersion";
import { avisDe } from "@/contenu/avis";
import { sansNoms } from "@/lib/anonymat";
import { prenom } from "@/lib/prenom";

/**
 * Les trois cartes de témoignage court, dans le hero.
 *
 * **Le dessin est relevé sur trendtrack.io, pas approché**, sur demande de
 * Rémy, qui a fourni la carte `hero_review__card` et sa feuille de style. Les
 * valeurs viennent de là :
 *
 * - **Fond blanc à quatre pour cent**, leur `color(srgb 1 1 1 / 0.04)`.
 * - **Aucune bordure.** Leur `border-width` vaut zéro, et c'était le piège de
 *   ce relevé : le liseré lumineux qu'on voit sur leur carte n'est pas un
 *   filet, ce sont trois ombres **intérieures**. Une bordure aurait cerné la
 *   carte là où ces ombres la creusent, et le rendu n'aurait pas été le même.
 * - **Rayon de 25 px**, leur `border-radius: 25.06px`.
 * - **Rembourrage de 20 px sur 18**, leurs 19,69 et 17,90.
 * - **`justify-between`**, qui pousse la ligne du résultat en bas.
 * - **La citation à 0,9375 em** et en demi-gras, comme leur `p_wrap`.
 * - **Le métier sur une ligne**, leur `u-text-clamp-1`.
 *
 * **Le relief est déjà chez nous.** Leur `--sh-glass` est le jeton
 * `--ombre-verre` de `globals.css`, posé par l'utilitaire `relief-verre` : un
 * filet en haut, un halo très large, un halo court. `AGENTS.md` le décrit déjà,
 * pour le panneau des menus relevé chez eux. On ne le réécrit donc pas.
 *
 * **Le rayon de 25 px est une quatrième exception à la règle des 5 px**, et
 * elle est écrite dans `AGENTS.md` comme les trois du panneau de menu. Elle ne
 * s'étend à rien d'autre.
 *
 * **La seule adaptation est la couleur, et elle était obligatoire.** Leur site
 * n'a qu'un thème sombre : le fond de leur carte est un blanc à quatre pour
 * cent, qui ne se verrait pas sur notre page claire. Il passe donc par
 * `color-mix(in srgb, currentColor 4%, transparent)`, qui donne du clair sur le
 * sombre et du sombre sur le clair sans qu'on écrive deux valeurs. C'est déjà
 * l'adaptation faite pour leur panneau de menus, et elle est dans `AGENTS.md`.
 *
 * Les cartes se posent sur la couleur de page, sous la jonction, et non sur la
 * photographie : la vidéo reste à cheval sur la jonction, les trois clients
 * viennent en dessous d'elle. Un blanc en dur y serait invisible en thème
 * clair.
 *
 * **Ce qui n'a pas pu être repris, et pourquoi.** Leur carte porte une pastille
 * de logo d'entreprise en bas à droite du portrait. Roland, Valérie et
 * Christian n'ont pas de logo dans ce dépôt, et en fabriquer un serait inventer
 * la marque de quelqu'un. La pastille est donc absente tant que les trois
 * fichiers n'existent pas.
 *
 * Le dessin de la carte vit dans `carte-temoignage.tsx`, avec la rangée qui
 * ne s'ouvre pas de `/inside-formateurs`.
 */
export function CartesTemoignage() {
  return (
    <ul /* Pas de marge haute : l'écart avec la vidéo est tenu par le
         rembourrage de la section, à un seul endroit. Les deux s'ajoutaient. */
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {temoignagesImmersion.map((personne, rang) => {
        const article = avisDe(personne.id);

        return (
        <li key={personne.id} className="h-full">
          {/* **Elles montent à l'entrée dans la vue**, comme les cartes du mur
              et les titres de section, sur demande de Rémy.

              Le décalage est de quatre-vingts millisecondes par carte : elles
              se suivent au lieu d'arriver ensemble, ce qui se lit comme une
              rangée qui se pose plutôt que comme un bloc qui apparaît. Trois
              cartes d'un coup, c'est un clignotement.

              `h-full` sur l'`Apparition` : sans lui, le conteneur qu'elle
              ajoute casserait l'égalisation des hauteurs de la grille, et les
              lignes du résultat cesseraient de s'aligner. */}
          <Apparition delai={rang * 80} className="h-full">
          {/* **La carte ouvre l'entretien dans une fenêtre**, sur demande de
              Rémy, comme les cartes de la galerie. Elle renvoyait à l'ancre du
              lecteur, plus bas : on arrivait sur la bonne carte mais il fallait
              cliquer une seconde fois.

              Le contenu vient de `ContenuEntretien`, le même composant que la
              galerie : le texte n'existe qu'une fois en code.

              Un `button` et non un lien : ça n'emmène nulle part, ça ouvre une
              fenêtre. Et la carte entière est la cible, donc pas de bouton à
              l'intérieur, ce serait une cible dans une cible. */}
          <ModaleAvis
            precharge={personne.id}
            titre={`Entretien avec ${prenom(personne.nom)}`}
            description={article ? sansNoms(article.chapo) : personne.citation}
            declencheur={
          <button
            type="button"
            style={FOND_TEMOIGNAGE}
            /* `grossit-au-survol` : la même règle que les gélules du hero, dans
               `globals.css`, sur demande de Rémy. Deux pour cent et non quatre :
               une carte fait trois cent cinquante pixels, la proportion des
               gélules lui en ferait gagner quatorze et elle cognerait sa
               voisine.

               Le `brightness` du survol reste, et les deux transitions sont
               écrites séparément : celle de l'échelle vit dans `globals.css`
               avec sa garde de mouvement réduit, celle de la couleur ici. */
            className={`${CARTE_TEMOIGNAGE} grossit-au-survol transition-colors hover:brightness-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
          >
            <CorpsCarteTemoignage personne={personne} />
          </button>
            }
          >
            {/* Chargé à l'ouverture et non rendu d'avance : voir
                `EntretienCharge`. */}
            <EntretienCharge id={personne.id} />
          </ModaleAvis>
          </Apparition>
        </li>
        );
      })}
    </ul>
  );
}
