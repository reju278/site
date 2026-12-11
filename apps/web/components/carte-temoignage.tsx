import { Apparition } from "@/components/apparition";
import { temoignagesImmersion } from "@/contenu/immersion";
import { insecables } from "@/lib/typographie";
import Image from "next/image";

type Personne = (typeof temoignagesImmersion)[number];

/* Leur `color(srgb 1 1 1 / 0.04)`, rendu aux deux thèmes. `color-mix` sur
   `currentColor` donne du clair sur le sombre et du sombre sur le clair sans
   qu'on écrive deux valeurs : c'est déjà l'adaptation faite pour le panneau
   des menus relevé chez eux, et elle est écrite dans `AGENTS.md`. */
export const FOND_TEMOIGNAGE = {
  backgroundColor: "color-mix(in srgb, currentColor 4%, transparent)",
};

/** La carte, cliquable ou non : voir plus bas pour chaque valeur. */
export const CARTE_TEMOIGNAGE =
  "relief-verre flex h-full flex-col justify-between rounded-[25px] px-[18px] py-5 text-left text-foreground";

/** Le contenu d'une carte : le portrait, le nom, la citation, le résultat. */
export function CorpsCarteTemoignage({ personne }: { personne: Personne }) {
  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          {/* `rounded-full` sur une photo de profil : la seule exception
              que la règle des 5 px autorise depuis toujours. */}
          <Image
            src={personne.portrait}
            alt={`Portrait de ${personne.nom}`}
            width={96}
            height={96}
            loading="lazy"
            className="size-11 shrink-0 rounded-full object-cover"
          />

          <div className="min-w-0">
            {/* Le nom complet quand il existe, sur demande de Rémy, et
                les trois cartes du hero suivent les vingt-deux de la
                galerie : ce sont les mêmes entretiens, et deux façons de
                nommer les mêmes gens sur une seule page se lisent comme
                une inattention. Le titre de la vidéo garde le prénom,
                lui : il annonce une conversation, pas une fiche. */}
            <p className="font-medium">{personne.nom}</p>
            {/* Une seule ligne, comme leur `u-text-clamp-1` : dans une
                rangée de trois, un métier qui passe à deux lignes décale
                la citation de sa voisine et le peigne est perdu.
                `text-white/50`, leur `text-a50`. */}
            <p className="line-clamp-1 text-sm text-muted-foreground">
              {personne.metier}
            </p>
          </div>
        </div>

        {/* Les guillemets français sont dans le contenu, et `insecables`
            y pose l'espace qui va avec : sans elle, un « peut finir seul
            en bout de ligne. */}
        <blockquote className="text-[0.9375em] leading-relaxed font-medium text-pretty">
          {insecables(`« ${personne.citation} »`)}
        </blockquote>
      </div>

      {/* La ligne du résultat, leur `hero_review__data` : le chiffre en
          gros, sa légende en petit et atténuée, sur la même ligne et
          calés sur la même base.

          **Le `pt-6` n'est pas un `mt-*`.** Le bloc est déjà poussé en
          bas par `justify-between` ; une marge haute automatique entrerait
          en conflit avec elle, et c'est la règle que le dépôt écrit déjà
          pour `mt-auto`.

          Le chiffre et sa légende viennent de l'accroche déjà relue dans
          `temoignages`, coupée en deux dans `contenu/immersion.ts` et
          jamais réécrite : ce sont les mots de Rémy, et chaque chiffre
          qu'ils portent est prononcé dans l'entretien. */}
      <p className="flex items-baseline gap-2 pt-6">
        <span className="titre text-2xl tracking-tight sm:text-3xl">
          {insecables(personne.chiffre)}
        </span>
        <span className="text-sm text-muted-foreground">
          {insecables(personne.legende)}
        </span>
      </p>
    </>
  );
}

/**
 * Les trois mêmes cartes **qui ne s'ouvrent pas**, sur la page de préparation
 * de Course modèle (`/inside-formateurs`, Rémy, 30 novembre 2026), qui montre
 * déjà les entretiens plus bas : ni fenêtre, ni grossissement au survol, et le
 * filet de la carte grise de la confirmation B autour (1 px, `#cdcdcd`).
 *
 * **Un composant à part, et non une option de `CartesTemoignage`**, depuis le
 * 10 décembre 2026 : importer la fenêtre, même sans l'afficher, envoyait dans
 * le navigateur le texte de tous les entretiens (`contenu/avis.ts`).
 */
export function CartesTemoignageFixes() {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {temoignagesImmersion.map((personne, rang) => (
        <li key={personne.id} className="h-full">
          <Apparition delai={rang * 80} className="h-full">
            <div
              style={FOND_TEMOIGNAGE}
              className={`${CARTE_TEMOIGNAGE} border border-[var(--genesis-bord,#cdcdcd)]`}
            >
              <CorpsCarteTemoignage personne={personne} />
            </div>
          </Apparition>
        </li>
      ))}
    </ul>
  );
}
