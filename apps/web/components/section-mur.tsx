import { MurDefilant } from "@/components/mur-defilant";
import { TitreRoulant } from "@/components/titre-roulant";
import { confirmationThanks } from "@/contenu/thanks";

/**
 * **« Quelques résultats clients partagés dans notre groupe privé »**, le mur
 * de la communauté sous son titre, sortie de `PreuvesTunnel` le 30 novembre
 * 2026 pour la page de préparation de Course modèle (`/inside-formateurs`),
 * qui la veut sous ses vidéos (Rémy). Les deux la tirent d'ici.
 *
 * Le mur sans ses portraits flottants ni son en-tête, retirés sur demande de
 * Rémy, et sous un titre à lui, qu'il a dicté. **`MurDefilant` directement**,
 * et non `MurCommunaute` : celui-ci importe les portraits flottants, donc
 * toute la bibliothèque d'animation, même quand il ne les affiche pas.
 */
export function SectionMur() {
  return (
    <div className="pt-16 sm:pt-20">
      <div className="mx-auto max-w-3xl px-5 pb-8 text-center sm:pb-10">
        <TitreRoulant
          as="h2"
          segments={[{ texte: confirmationThanks.titreMur }]}
          className="titre text-[1.625rem] text-balance text-foreground sm:text-4xl"
        />
      </div>
      <div className="px-5">
        <MurDefilant />
      </div>
    </div>
  );
}
