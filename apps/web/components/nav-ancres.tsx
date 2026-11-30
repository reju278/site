"use client";

import { useEffect, useRef, useState } from "react";

/** Ce qui sépare le haut de l'écran du haut d'une section qu'on lit. */
const SEUIL = 96;

/**
 * **Les ancres de la barre du haut, avec l'onglet actif**, sur demande de
 * Rémy le 30 novembre 2026 (`/inside-formateurs`) : un clic l'active tout de
 * suite, et le défilement le fait suivre, pour savoir où l'on en est.
 *
 * - **La section active est la dernière dont le haut est passé sous la
 *   barre** (`SEUIL`), et la dernière de la liste quand on touche le bas de
 *   la page : une section courte en fin de page serait sinon inaccessible.
 * - **Un clic tient son onglet pendant le défilement qu'il lance** : sans
 *   cela, l'onglet passerait par chaque section traversée. Il se relâche à la
 *   fin du défilement (`scrollend`, sinon au bout d'une seconde).
 * - Rien ne glisse : l'onglet actif change de couleur et se souligne, sans
 *   animation. `aria-current="location"` le dit au lecteur d'écran.
 */
export function NavAncres({
  ancres,
  className,
}: {
  ancres: readonly { id: string; libelle: string }[];
  className?: string;
}) {
  const [actif, setActif] = useState<string | null>(null);
  const tenu = useRef<string | null>(null);

  useEffect(() => {
    /* Lu à chaque défilement, sans attendre d'image
       (`requestAnimationFrame`) : quatre positions ne coûtent rien, et un
       onglet du navigateur qui n'affiche pas d'images ne suivait plus. */
    const lire = () => {
      if (tenu.current) return;
      const enBas =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      let trouve: string | null = null;
      for (const { id } of ancres) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= SEUIL) trouve = id;
      }
      setActif(enBas ? (ancres.at(-1)?.id ?? trouve) : trouve);
    };
    const relacher = () => {
      tenu.current = null;
      lire();
    };
    lire();
    window.addEventListener("scroll", lire, { passive: true });
    window.addEventListener("resize", lire);
    window.addEventListener("scrollend", relacher);
    return () => {
      window.removeEventListener("scroll", lire);
      window.removeEventListener("resize", lire);
      window.removeEventListener("scrollend", relacher);
    };
  }, [ancres]);

  return (
    <ul className={className}>
      {ancres.map((ancre) => {
        const estActif = actif === ancre.id;
        return (
          <li key={ancre.id}>
            <a
              href={`#${ancre.id}`}
              aria-current={estActif ? "location" : undefined}
              onClick={() => {
                tenu.current = ancre.id;
                setActif(ancre.id);
                // Le repli de `scrollend` (Safari avant la 18) : relâché au
                // bout d'une seconde, le défilement fini.
                window.setTimeout(() => {
                  if (tenu.current === ancre.id) {
                    tenu.current = null;
                    window.dispatchEvent(new Event("scroll"));
                  }
                }, 1000);
              }}
              className={
                estActif
                  ? "text-[var(--genesis-bleu)] underline decoration-2 underline-offset-[6px]"
                  : "underline-offset-[6px] hover:text-[var(--genesis-bleu)] hover:underline"
              }
            >
              {ancre.libelle}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
