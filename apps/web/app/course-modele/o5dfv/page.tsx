import { OptinVersionA } from "@/components/optin-direct-webinar";
import { INSCRIPTION_N, optinCourseModele } from "@/contenu/course-modele";
import type { Metadata } from "next";

/**
 * **La version A de l'opt-in** de « Course modèle » (« Direct Webinar (N) »
 * dans le CRM), `go.funnels.club/course-modele/o5dfv` : la copie de
 * `funnels.club/course-2025-fb`, sur demande de Rémy. Depuis le test A/B
 * (24 novembre 2026), on n'y arrive plus que par `/course-modele`, qui
 * répartit 50 / 50 avec la version B (`zvb5y`), ou directement.
 *
 * **Le contenu est celui de la page ClickFunnels** (titre, sous-titre,
 * accroche, quatre points, photo, fenêtre d'inscription) ; **la structure est
 * celle de Formation Genesis** : son gabarit, sa bannière, ses polices, son
 * bouton, ses champs, son compteur de visites et son tunnel dans le CRM. La
 * mise en page est celle que Genesis avait à sa première version, relevée
 * sur la même famille de pages ClickFunnels : le titre et le sous-titre
 * surligné, puis la photo à gauche, l'accroche, la liste et le bouton à
 * droite. Le bouton ouvre la fenêtre (`InscriptionCourseModele`).
 *
 * Le corps de la page est `OptinVersionA` (`optin-direct-webinar.tsx`),
 * partagé avec la version A de Direct Webinar (P) depuis le 2 décembre 2026.
 */
export const metadata: Metadata = {
  title: { absolute: optinCourseModele.titrePage },
  description: optinCourseModele.description,
  alternates: { canonical: "https://go.funnels.club/course-modele" },
  openGraph: {
    title: optinCourseModele.titrePage,
    description: optinCourseModele.description,
    url: "https://go.funnels.club/course-modele",
    images: [
      {
        url: optinCourseModele.photo.src,
        width: optinCourseModele.photo.largeur,
        height: optinCourseModele.photo.hauteur,
        alt: optinCourseModele.photo.alt,
      },
    ],
  },
};

export default function CourseModele() {
  return <OptinVersionA tunnel={INSCRIPTION_N} />;
}
