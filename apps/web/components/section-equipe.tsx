import { RangeeEquipe } from "@/components/rangee-equipe";
import { TitreRoulant } from "@/components/titre-roulant";
import { equipeImmersion } from "@/contenu/immersion";

/**
 * **« Notre équipe »**, le titre et la rangée de portraits, sortie de
 * `PreuvesTunnel` le 30 novembre 2026 pour la confirmation B de Course
 * modèle, qui la veut seule en bas de page (Rémy), sans les entretiens ni le
 * mur de la communauté. Les deux la tirent d'ici : elles ne divergent pas.
 */
export function SectionEquipe() {
  return (
    <section id="equipe" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 py-9 sm:py-12">
        <div className="mx-auto max-w-3xl pt-10 text-center sm:pt-16">
          <TitreRoulant
            as="h2"
            segments={[{ texte: equipeImmersion.titre }]}
            className="titre text-[1.625rem] text-balance text-foreground sm:text-4xl"
          />
        </div>

        <RangeeEquipe />
      </div>
    </section>
  );
}
