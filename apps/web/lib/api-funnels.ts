/**
 * Le serveur du CRM : l'opt-in et le compteur de visites.
 *
 * **Seule dans son fichier** : le compteur de visites est sur toutes les pages
 * des tunnels, et la lire dans `contenu/vsl.ts` y emmenait les textes du VSL,
 * du hub et du site.
 */
export const API_FUNNELS =
  /* Un CRM lancé en local, pour un essai de bout en bout : jamais posé sur
     Vercel. */
  process.env.NEXT_PUBLIC_API_FUNNELS ||
  (process.env.NODE_ENV === "production"
    ? "https://lovely-pheasant-821.eu-west-1.convex.site"
    : "https://savory-herring-410.eu-west-1.convex.site");
