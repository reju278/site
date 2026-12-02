/**
 * **Ce que la fenêtre d'inscription des Direct Webinar doit savoir de son
 * tunnel** (`FenetreCourseModele`) : la même fenêtre sert N
 * (`/course-modele`) et P (`/inscription`, 2 décembre 2026), et seuls ces
 * réglages changent. Le reste (les textes, les questions, le filtre des
 * faux e-mails) est commun.
 *
 * Les tags ClickFunnels ne passent pas par ici : la server action les lit
 * dans le contenu du tunnel, côté serveur, à partir de sa clé (`actions.ts`).
 */
export type TunnelInscription = {
  /**
   * Le tunnel dans le CRM (`/<cle>/optin`, `TUNNELS` de `funnels.ts`, dépôt
   * `Funnels-Club`), et la clé que la server action reconnaît.
   */
  cle: CleTunnelInscription;
  /** La page où l'on arrive après l'inscription : la vidéo. */
  apres: string;
  /**
   * Les tags posés par le script de Hyros, avant l'adresse : le nom du
   * tunnel (`!direct-webinar-n`, `!direct-webinar-p`, Rémy le 2 décembre
   * 2026), et pour N l'ancien (`!course-2025`), que ses rapports lisent.
   */
  hyros: readonly string[];
  /** La vidéo de la page suivante, préchargée pendant le chargement. */
  video: { id: string; couleur: string };
};

/** Les tunnels qui ont la fenêtre des Direct Webinar. */
export type CleTunnelInscription = "course-modele" | "direct-webinar-p";
