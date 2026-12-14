# Conventions du projet

Instructions permanentes pour toute contribution à ce dépôt, humaine ou
automatique. Ce fichier s'appelle `AGENTS.md` et non `CLAUDE.md` parce qu'il
vaut pour **tous** les agents ; le `CLAUDE.md` de la racine ne contient qu'une
ligne, `@AGENTS.md`, pour que la règle ne s'écrive qu'une fois.

> **Ce fichier se met à jour dans le même commit que le changement qu'il
> décrit.** C'est la seule mémoire qui traverse les sessions. Un `AGENTS.md`
> périmé est pire que pas de fichier : l'agent raisonne avec assurance sur un
> projet qui n'existe plus.

---

## Avant d'écrire une ligne

1. **Relire le `README.md`.** Il dit ce qu'est le logiciel et comment on le lance.
2. **Relire l'issue GitHub concernée**, commentaires compris. C'est là que vit
   l'intention, ce qui a déjà été essayé et ce qui a été écarté.
   `gh issue view <numéro> --comments`
3. **Ne rien réinjecter d'inutile.** Le README et l'issue suffisent à démarrer.
   Le reste du dépôt se lit à la demande, fichier par fichier, pas en bloc.
4. **Consigner dans l'issue**, pas dans la discussion : les décisions et les
   impasses doivent survivre à la fermeture de la fenêtre.

Toute fonctionnalité a son issue **avant** d'avoir son code. Une issue dit ce
qu'on veut et pourquoi, pas comment.

---

## La pile ne change pas

Turborepo + pnpm, Next.js (App Router, React 19), Tailwind v4, shadcn/ui,
Vercel.

**Ce projet est un site vitrine : il n'a ni base de données, ni
authentification, ni envoi d'emails.** Convex, Better Auth et Resend font partie
de la stack de départ mais ne sont pas installés ici. Le jour où le site a
vraiment quelque chose à lire ou à écrire, on les remonte depuis
`MONTER-LA-STACK.md` plutôt que d'improviser autre chose.

Vercel sert les pages, et c'était déjà vrai quand Convex était là : Convex ne
servait pas le site, il gardait des données. Un vitrine n'en a pas.

**Ne jamais introduire une brique concurrente** parce qu'elle paraît plus
pratique sur le moment : pas d'autre ORM, pas d'autre bibliothèque de
graphiques, pas d'autre système de styles, pas de `.module.css`. Si une brique
manque vraiment, en discuter dans l'issue avant de l'installer.

---

## Git

**Ne jamais `git push` sans validation explicite.** Committer est libre ;
pousser demande le feu vert, parce que chaque push sur `main` déclenche un
déploiement de production sur Vercel.

---

## Un écran neuf commence par une visite aux registres

**Avant de dessiner quoi que ce soit, aller voir si le composant existe.** Ce
n'est pas une préférence, c'est une étape obligatoire. Tout module d'interface
demandé, un choix de date, un sélecteur, une fenêtre, commence par une commande
`shadcn add`, pas par un fichier vierge. **Si l'on n'a rien installé, c'est
qu'on n'a pas cherché.**

L'ordre compte :

1. [ui.shadcn.com](https://ui.shadcn.com) : le socle. Bouton, champ, fenêtre, menu, tableau.
2. [reui.io](https://reui.io) : la couche au-dessus, les compositions qu'on écrirait sinon à la main.
3. [bklit.com](https://bklit.com) : les graphiques, et eux seuls.

**ReUI demande désormais une clé de licence.** Le registre répond
`{"error":"Authentication required"}` sur toutes ses adresses, y compris la
variante `radix-nova`. Les trois composants déjà dans `packages/ui/src/components/reui/`
ont été installés avant ce changement et restent utilisables ; **on ne peut plus
en ajouter** tant que Rémy n'a pas de clé. Ce n'est donc plus la deuxième étape
de la visite aux registres, c'est une porte fermée : il faut le savoir avant
d'aller y chercher quelque chose. La règle ci-dessous vaut pour le jour où la
clé existe.

**21st.dev est fermé de la même façon**, relevé et non supposé : ses adresses de
registre rendent un 403 `{"error":"authentication_required"}`, et la page d'un
composant n'affiche que la commande `shadcn add` avec un `?api_key=$API_KEY_21ST`.
Un composant de chez eux ne s'installe donc pas tant que Rémy n'a pas de clé, et
**il ne se réécrit pas de mémoire** : on ne connaît ni son dessin ni son
animation, et ce qu'on en produirait serait une invention portant le nom de
quelqu'un d'autre. Ce qui débloque le cas sans clé, c'est le code que Rémy colle
depuis la page du composant.

**ReUI s'installe en variante `radix-nova`, jamais par l'URL courte.**
`https://reui.io/r/<nom>.json` redirige vers une version bâtie sur Base UI, qui
ferait doublon avec `radix-ui`, déjà là. L'adresse à utiliser est
`https://reui.io/r/styles/radix-nova/<nom>.json`, qui s'appuie sur les briques
du projet. Ces fichiers atterrissent dans
`packages/ui/src/components/reui/`, à part, pour qu'on sache d'où ils viennent.

Le build par style de ReUI laisse au passage des fragments de classes tronqués
(`"(1)] (1)] (1.25)]"` dans `frame.tsx`). Ils sont inertes, Tailwind ne les
reconnaît pas, et ils ne se corrigent pas : c'est du code de registre.

On n'écrit à la main que ce qu'aucun des trois ne donne.

- Les composants vivent dans `packages/ui/src/components/`, importés via
  `@repo/ui/components/<nom>`.
- Pour ajouter : `cd packages/ui && pnpm dlx shadcn@latest add <nom>`.
- Le code repris d'un registre reste **tel quel**, pour rester alignable sur
  leurs mises à jour. Il n'est pas passé au linter et ne se corrige pas à la main.
- **Après chaque `add`, lire `git diff`.** Un ajout réécrit sans prévenir
  `dialog.tsx`, `command.tsx`, `dropdown-menu.tsx` et `select.tsx`, et y remet
  un `cursor-default` qui casse la règle de curseur du projet. Rendre ce qui
  est à nous.
- **Vérifier les imports de `cn` après un `add`.** Dans un monorepo, shadcn
  n'arrive pas à résoudre l'alias depuis `packages/ui` lui-même et écrit
  `import { cn } from "cn"`, qui installe un paquet npm sans rapport. La bonne
  ligne est `import { cn } from "@repo/ui/lib/utils"`, et le paquet `cn` n'a
  rien à faire dans les dépendances.

---

## Tout lien sortant porte sa balise de provenance

Rémy suit ses ventes avec Hyros. Un lien qui quitte ce site vers une de ses
propriétés doit porter **`?el=site`**, sinon la vente est attribuée ailleurs.

La balise ne s'écrit **jamais à la main** : `apps/web/contenu/site.ts` expose
`avecTag()`, et tous les liens passent par elle. C'est une fonction et non une
consigne parce qu'une balise oubliée ne se voit pas. Le lien marche, la page
s'affiche, rien n'échoue : on s'en aperçoit des semaines plus tard, en lisant
des chiffres devenus faux.

`avecTag()` choisit `?` ou `&` selon que l'URL a déjà une requête, et ne double
pas la balise si elle est déjà là.

**Une page de témoignage porte sa propre provenance**, sur demande de Rémy :
son bouton d'appel envoie `el=<prénom>` et non `el=site`, pour qu'Hyros dise
quelle page a amené l'appel. `go.funnels.club/roland` envoie `el=roland`. Le
lien s'écrit avec `appelDepuis("<clé>")`, jamais `liens.appel`, et la
provenance est le dernier segment de l'adresse de la page : on retrouve l'une
à partir de l'autre sans table. Toute nouvelle page de témoignage suit la règle.

Exception : les plateformes tierces qu'Hyros ne suit pas, YouTube par exemple.
Un paramètre inconnu dans une URL de chaîne n'apporte rien. L'exception se
justifie en commentaire à côté du lien.

---

## Une variable ClickFunnels dans un lien s'écrit avec `| url_encode`

Règle écrite aussi dans les consignes globales (`~/.claude/CLAUDE.md`) et dans
le CRM, parce qu'elle vaut partout où un lien part dans un e-mail ClickFunnels.

```text
?prenom={{contact.first_name | url_encode}}&email={{contact.email_address | url_encode}}
```

**Jamais la variable nue.** ClickFunnels la remplace à l'envoi telle quelle :
« Rémy » arrive brut dans l'adresse, son compteur de clics
(`www.funnels.club/_tracking/email_click/…`) la rejette et le clic finit sur
`www.funnels.club/404`. Le lien a l'air juste et la page marche quand on
l'ouvre directement : rien ne le signale avant qu'un contact accentué clique.
Constaté le 20 novembre 2026 sur Formation Genesis, réparé par le filtre et
testé par Rémy.

Le filtre vaut pour **toutes** les variables, le `+` d'un e-mail ou d'un
indicatif se lisant sinon comme une espace. Un accent tapé à la main dans un
lien passe, l'éditeur l'encode à l'enregistrement. L'aperçu de l'éditeur
échoue de toute façon : un lien se vérifie par un vrai e-mail de test. Côté
site, rien à faire : `lib/contact-lien.ts` lit l'adresse par `URLSearchParams`,
qui décode.

**Tout exemple de lien d'e-mail écrit dans ce dépôt porte le filtre**, ici
comme dans les commentaires de code : un exemple nu se recopie tel quel.

---

## Le SEO n'est pas une passe de fin, c'est une contrainte d'écriture

Un site vitrine sert à être trouvé. Ce qui suit n'est pas une liste de bonnes
intentions à repasser avant la mise en ligne : ce sont des conditions pour
qu'une page soit considérée comme terminée, au même titre que les deux thèmes
et les deux tailles d'écran.

### Un texte de page ne compte jamais ses éléments

Le sous-titre de la page des résultats disait « quinze membres racontent ». Ils
ont été quinze, puis dix-huit, puis vingt-deux, **et personne ne pense à corriger
une phrase en ajoutant une vignette**. Un compte écrit en toutes lettres est juste
le jour où on l'écrit et faux au suivant.

Sur décision de Rémy : pas de nombre dans le texte, ni maintenant ni plus tard.
« Les membres racontent », et c'est la grille qui compte, puisqu'elle est
calculée à partir des données.

La règle vaut pour tout ce qui se compte et qui bouge : le nombre d'articles, le
nombre d'épisodes, le nombre d'offres. Si un chiffre doit vraiment apparaître, il
se calcule dans le JSX, il ne s'écrit pas dans une phrase.

**Même prudence avec un nom propre dans une description.** Celle de la page des
résultats annonçait « en entretien avec Rémy Jupille » : c'est faux depuis que
Geoffrey en mène la moitié. Une description qui nomme quelqu'un se vérifie comme
un chiffre.

### Chaque page déclare son identité

- **Un `export const metadata`** par page, avec son `title` et sa
  `description`. Le gabarit du titre est posé dans `layout.tsx` ; une page qui
  n'exporte rien hérite du titre d'accueil et devient un doublon aux yeux de
  Google.
- **La description fait entre 120 et 160 caractères** et décrit la page, pas le
  site. Au-delà, elle est tronquée dans les résultats.
- **Une seule balise `h1` par page**, et c'est le titre visible. Les niveaux
  suivants descendent sans sauter de marche : un `h3` sous un `h1` casse le
  plan que les robots lisent.
- **`alternates.canonical`** sur toute page atteignable par plusieurs adresses.
- **`robots: { index: false }`** sur les pages légales : elles diluent le site
  sans jamais amener personne.

### Le titre d'onglet et le `h1` ne sont pas le même texte

Ils ne s'adressent pas aux mêmes gens. Le `h1` parle à quelqu'un qui est déjà sur
la page et peut courir sur deux lignes ; le `title` s'affiche dans une liste de
résultats qui coupe autour de **soixante caractères**, et le gabarit du site lui
ajoute encore « · Rémy Jupille ». Un `h1` de cent dix caractères recopié dans le
`title` devient une phrase tronquée au milieu d'un mot.

Une page dont le `h1` est long porte donc **deux titres** : le long pour l'écran,
le court pour l'onglet. C'est ce que fait `titrePage` dans `avis.ts`.

### Un bloc d'appel n'est jamais un `h2`

Le plan que les robots lisent doit décrire **le sujet de la page**. Un article de
sept chapitres en `h2` qui finit par deux cartes d'offres en `h2` annonce neuf
sujets, dont deux qui parlent d'autre chose. Les blocs d'appel, les encarts et
les cartes de fin descendent en `h3`, ou n'ont pas de titre du tout.

### Une page enfant déclare son fil d'Ariane

Toute page qui a un parent évident porte un `BreadcrumbList` en données
structurées. C'est lui qui fait afficher « Résultats › Roland Buffet » dans les
résultats de recherche au lieu de l'adresse brute. Deux échelons suffisent quand
le parent est unique : remonter jusqu'à l'accueil n'ajoute qu'une ligne que tout
le monde connaît.

### Les avis : `VideoObject` oui, `Review` jamais

**Les avis qu'une entreprise publie sur elle-même sont exclus des résultats
enrichis de Google depuis 2019.** Poser un balisage `Review` ou
`AggregateRating` sur un témoignage client n'apporte aucune étoile et expose à
une pénalité manuelle. Ce qui est éligible, et réel, c'est le `VideoObject` :
vignette, durée, date de mise en ligne.

**La date de mise en ligne se relève, elle ne s'approche pas.** Une date fausse
déclarée à Google est pire qu'une date absente.

**La transcription se déclare** dans la propriété `transcript` du `VideoObject`
quand la page la publie. La donner évite à Google d'avoir à deviner que le texte
replié sous l'article est la parole de la vidéo.

### La transcription d'une vidéo se publie, nettoyée

Un moteur indexe normalement ce qui est replié dans un `details`, depuis
l'indexation mobile d'abord : c'est donc mille mots de plus par page, sur le bon
sujet et dans les mots de la personne. Et c'est d'abord de l'accessibilité, que
ce fichier réclame déjà pour toute vidéo qui porte le message d'une page.

**Mais jamais brute.** La reconnaissance vocale écorche les noms propres, pose la
ponctuation au hasard et répète les hésitations. Quinze pages de transcription
brute n'ont pas l'air riches, elles ont l'air automatiques, et c'est exactement
ce que les signaux de contenu utile cherchent. Ce qui se corrige : les noms
propres, la ponctuation, les répétitions d'oral, les nombres écrits en lettres,
et les tours de parole rendus à qui les dit. **Aucun mot remplacé, aucune phrase
reformulée** : ce qui est mal dit reste mal dit, c'est de la parole.

`details` et `summary` natifs, jamais un accordéon écrit à la main : le texte est
dans le document dès le premier octet, et un composant React retirerait le
contenu du DOM tant qu'il est fermé, ce qui est l'inverse du but.

### Un entretien se rend à qui l'a mené, même quand c'est moins commode

Les quinze entretiens d'avis ne sont pas tous menés par Rémy : Geoffrey en mène
la moitié, et plusieurs intervieweurs ne se nomment jamais. **Les tours de
parole vont à qui les dit**, donc « Geoffrey » quand le client le nomme et
« Funnels Club » quand personne ne le nomme. On ne devine pas un prénom à
l'oreille d'une reconnaissance vocale : elle écrit « Jean-Fré », « Getty »,
« Jean-Pierre », et un intervieweur mal attribué est une erreur de fait sur une
page qui porte le nom de vraies personnes.

Corollaire : le chapô ne dit « en entretien avec Rémy Jupille » que lorsque
c'est vrai, et l'`alt` de l'affiche non plus.

### Un chiffre qu'on n'entend pas clairement ne se publie pas

La reconnaissance vocale écorche les montants avant tout le reste : elle écrit
« trois cas » pour trois mille, « on a fait cent-quatre » pour une phrase qu'on
ne reconstitue pas. **Ces passages ne se devinent pas, et rien de ce qui en
vient n'est publié.** Sur l'entretien de Yannick et Sylvie, le seul résultat
annoncé est celui que Sylvie énonce en toutes lettres.

Même règle pour une réserve : quand Jérémy dit avoir passé les dix mille euros
puis ajoute qu'il devrait vérifier ses statistiques, **l'article dit les deux**.
Retirer la réserve pour ne garder que le montant, c'est faire dire à quelqu'un
ce qu'il n'a pas dit.

### On ne publie pas un client qui descend un concurrent nommé

Une cliente cite deux formateurs chez qui elle avait acheté avant, et dit de
l'un que ça ne lui a servi à rien. C'est son opinion et elle a le droit de
l'avoir. La publier sur une page commerciale qui vend le programme concurrent,
c'est du dénigrement de personnes nommées, et **ce n'est pas à un agent
d'engager la société là-dessus**. Le tour de parole est conservé, sans les noms,
et le retrait est signalé en commentaire. Rémy décide s'il les remet.

### Une page qui parle de santé parle du business, pas du soin

Trois membres travaillent sur la santé ou le bien-être : un psychologue, un
sexologue, une accompagnante qui part de ses propres maladies chroniques. Leurs
articles disent leur métier, parce que c'est le sujet de la page, et **s'arrêtent
là** : aucune description de ce qu'ils proposent, aucune promesse d'effet, aucun
vocabulaire de soin. Ce qui est raconté, c'est la façon dont ils ont organisé et
tarifé leur activité.

### Deux entretiens d'une même personne font deux pages, reliées structurellement

Trois membres ont témoigné deux fois, à un an d'écart. **Deux pages et non une
seule**, parce qu'elles ne portent pas sur le même sujet : la première raconte le
lancement, la seconde le palier suivant. Les fusionner demanderait un gabarit à
deux vidéos et noierait deux récits distincts dans une page unique.

Mais deux pages sur la même personne ne peuvent pas s'ignorer. Le lien est donc
**structurel et pas seulement écrit dans une phrase** : le champ `autreEntretien`
de `avis.ts` rend un bandeau en haut de l'article, dans les deux sens, et un
contrôle vérifie que la relation est réciproque. Les paragraphes se citent aussi
l'un l'autre, ce qui vaut pour un moteur, mais un lien noyé dans un paragraphe se
rate à la lecture.

Le bandeau est **en haut et non en bas** : le lecteur vient de voir la vidéo et
sait de qui il s'agit, c'est là que « il y en a un second » a du sens. Son
libellé dit **ce qu'on va lire**, jamais « lire aussi ».

### Une page d'avis ne vend pas un programme qui n'existe plus

Le mastermind est en pause, remplacé par le consulting privé en tête-à-tête.
Trois articles racontent des résultats obtenus dedans : ils gardent leur sujet,
parce que c'est là que ces résultats ont eu lieu et qu'une page d'avis raconte ce
qui s'est passé. Mais **elles le disent dès le chapô et y consacrent leur
dernière section**.

Laisser croire qu'on peut encore rejoindre un programme arrêté, c'est vendre ce
qui n'existe plus, et une page d'avis fait vivre cette erreur des années. Le jour
où le mastermind rouvre, ça se corrige dans ces trois fichiers.

### Les pages d'une même famille se citent entre elles

**C'est le levier le plus fort, et il ne se voit pas sur une page seule.** Quinze
articles qui ne se citent pas sont quinze pages isolées ; les mêmes qui se citent
forment un groupe où chacune renforce les autres.

Les voisins se prennent **à la suite dans la liste, en bouclant** : chaque page
en cite trois, et chacune est citée autant de fois. Un tirage au hasard fait des
orphelins ; un tri par date laisse les plus anciennes sans personne pour les
pointer.

### Un lien interne vit dans une phrase

C'est là que l'ancre porte du sens, pour un lecteur comme pour un moteur : un
lien au milieu d'une phrase dit de quoi parle la page d'arrivée, une liste de
liens en bas de page ne dit rien. Un article vise **quatre à cinq liens internes
en contexte**, en plus de ceux du pied de page, qui ne comptent pas.

Le texte du lien s'écrit dans le contenu et non dans le JSX : voir `TexteLie` et
sa syntaxe `[libellé](adresse)`.

### Les images

- **Tout `alt` est décidé, jamais oublié.** Une image qui porte du sens décrit
  ce qu'elle montre, en une phrase courte et sans « image de » ni « photo de ».
  Une image purement décorative prend `alt=""`, ce qui la retire explicitement
  du plan de lecture. Un `alt` absent est un défaut ; un `alt=""` assumé n'en
  est pas un.
- **`width` et `height` toujours déclarés**, même quand la taille finale vient
  du CSS. Sans eux, le navigateur ne réserve pas la place et la page saute au
  chargement : c'est le décalage de mise en page, et il est mesuré.
- **L'image du haut de page prend `fetchPriority="high"` et pas de
  `loading="lazy"`.** C'est elle que Google chronomètre. Toutes les autres
  prennent `loading="lazy"`.
- **Deux fichiers par image de fond**, un par largeur, servis par `<picture>`.
  Envoyer 1920 px à un écran de 375 fait payer six fois le poids pour rien.
- **Compresser avant de committer.** Une image de plus de 300 Ko dans
  `public/` doit être justifiée.

### Les liens et les boutons

- **Ce qui navigue est un lien, ce qui agit est un bouton.** Un `<button>` qui
  change de page n'est pas suivi par les robots, perd le clic du milieu,
  l'ouverture dans un onglet et l'aperçu de la destination.
- **Le texte du lien dit où il mène.** Jamais « cliquez ici », « en savoir
  plus » ni « lire la suite » seuls : c'est ce texte qui décrit la page
  d'arrivée. Si la mise en page impose un libellé court, l'`aria-label` porte
  la version complète.
- **Les liens sortants prennent `rel="noreferrer"`** et leur balise de
  provenance, voir la section Hyros.
- **Une icône seule a toujours un `aria-label`.**

### La vidéo

- **Un `title` sur chaque `iframe`**, décrivant la vidéo et non le lecteur.
- **Des données structurées `VideoObject`** quand la vidéo porte le message de
  la page : sans elles, Google ne sait pas qu'il y a une vidéo et ne peut pas
  l'afficher dans ses résultats. Il lui faut au minimum le nom, la description,
  la vignette, la date de publication et la durée au format ISO 8601.
- **Sous-titres ou transcription.** C'est de l'accessibilité, et c'est aussi le
  seul texte qu'un robot peut lire dans une vidéo.
- **Une affiche, pas un cadre noir.** Elle sert de vignette dans les partages.

### Le socle du site

- **`sitemap.ts` et `robots.ts`** dans `apps/web/app/`. Next les génère ; toute
  page publique nouvelle doit apparaître dans le premier.
- **Le pied de page se met à jour en même temps que les pages.** Il tient la
  carte du site : ses trois colonnes viennent de `colonnesPiedDePage` dans
  `site.ts` et reprennent les menus de l'en-tête entrée pour entrée. Créer une
  page publique, en renommer une, en déplacer une ou en supprimer une **oblige**
  à passer par ce tableau, au même titre que par `sitemap.ts`. Un pied de page
  qui pointe vers une page disparue rend un 404 à Google et à un visiteur qui
  arrivait au bout de la page, et c'est la pire des deux fins.
- **`metadataBase`** est déclaré une fois dans `layout.tsx` pour que les URL
  d'`openGraph` soient absolues. Sans lui, les aperçus de partage sont vides.
- **Une image `openGraph`** de 1200 sur 630. C'est ce qui s'affiche quand
  quelqu'un colle un lien du site dans une conversation.
- **`lang="fr"`** sur `<html>`, déjà posé, à ne pas perdre.
- **Des données structurées `Person`** sur l'accueil, reliant le nom aux
  profils de réseaux sociaux. C'est ce qui permet à Google de rattacher le site
  à la personne.

### Ce qu'on ne fait pas

Pas de texte caché, pas de mots-clés empilés, pas de page bâtie pour un moteur
plutôt que pour un lecteur. Un site de formation qui triche se fait déclasser,
et le mal est bien plus long à réparer que le gain.

---

## Affichage

### Rayon des angles : 5 px, partout

Toute l'échelle (`rounded-sm`, `rounded-md`, `rounded-lg`) vaut 5 px, défini
dans `packages/ui/src/styles/globals.css`. Jamais de rayon en dur
(`rounded-[8px]`, `rounded-xl`). Seule exception : `rounded-full` pour les
photos de profil.

**Une exception d'échelle : les jonctions pleine largeur.** Le hero ne se fond
plus dans la page par un dégradé, il s'arrête sous une lèvre de la couleur de
page aux deux angles hauts arrondis. Un rayon de 5 px sur 1400 px de large ne
se voit pas : 5 px sert à adoucir l'angle d'un objet qu'on regarde de près, un
bouton, un champ, une carte. Le rayon de ces jonctions est donc
`--rayon-jonction`, dans `apps/web/app/globals.css`, écrit une fois pour que
deux jonctions ne divergent jamais. Ce n'est pas une licence pour arrondir plus
ailleurs : à l'intérieur de la page, tout reste à 5 px.

**`--rayon-jonction` sert aux deux lèvres et à deux panneaux.** Les lèvres,
celle du hero et celle de la bande ; la carte du pied de page ; et, depuis la
page d'immersion, **la fenêtre des entretiens et sa jonction interne**, sur
décision de Rémy. J'avais d'abord ramené cette jonction à 5 px pour l'accorder
aux angles de la fenêtre ; il a tranché dans l'autre sens, et c'est la fenêtre
qui prend le grand rayon. Le raisonnement est celui du pied de page : un panneau
qui fait presque toute la largeur de l'écran est l'objet qu'on regarde, pas un
bouton qu'on vise.

Il a longtemps servi aussi au cadre de la vidéo et aux cartes de
témoignage : c'était une erreur de lecture de l'exception. Une vidéo et une
carte sont des objets qu'on regarde de près, exactement ce que la règle des
5 px décrit ; elles sont revenues à `rounded-md`, sur décision de Rémy. Une
surface neuve qui fait toute la largeur de son cadre aurait droit au jeton ;
rien d'autre, et elle s'ajoute à la liste ci-dessus.

### Le menu déroulant est relevé sur TrendTrack, cotes comprises

Le panneau des menus de l'en-tête reprend celui de trendtrack.io, sur demande de
Rémy et à sa troisième formulation : « je veux exactement, à la lettre près, la
même chose ». Les valeurs ne sont donc pas approchées à l'œil, elles sont lues
dans leur feuille de style, sur les classes `nav_mega__wrap`, `nav_mega__layout`,
`nav_mega__link` et `nav_menu__icon`.

**Elles sont toutes en `em` chez eux**, donc proportionnelles au corps du texte,
et c'est ce qui rend le relevé transposable : panneau à 1,75 em de rayon, grille
de deux colonnes, entrée à 1 em de rayon, tuile de 2,75 em à 0,875 em de rayon.

**Les rayons, eux, ont été rentrés**, sur correction de Rémy : 16 px pour le
panneau, 12 pour l'entrée, 10 pour la tuile, au lieu des 28, 16 et 14 du relevé.
Les leurs sont justes chez eux, sur un panneau de 864 px ; sur le nôtre,
l'arrondi devenait le premier objet qu'on voyait. À 16, le panneau reste dans la
famille des 12 px des capsules dont il sort, et la tuile tombe pile sur le rayon
du logo Funnels Club, qui est à 22 % de son côté.

**Ce sont donc trois rayons de plus que 5 px**, et ils ne s'étendent à rien
d'autre. La règle des 5 px décrit un objet qu'on regarde de près ; un panneau de
menu est une surface flottante, de la même famille que les capsules.

**Et un quatrième, sur la page d'immersion : 25 px.** Les trois cartes d'avis du
hero sont relevées sur la carte `hero_review__card` de TrendTrack, fournie par
Rémy avec sa feuille de style et sa consigne : « exactement à la lettre, aucune
interprétation ». Leur rayon y vaut 25,06 px, et il n'a pas été rentré comme les
trois du panneau : une carte de 348 px porte cet arrondi sans qu'il devienne le
premier objet qu'on voit, ce qui n'était pas vrai du panneau de 864.

**Les vingt-deux cartes d'entretien l'ont rejoint**, sur décision de Rémy, avec
le reste du dessin : le fond de verre en `color-mix`, le relief intérieur, et
**aucune bordure**. C'est la même famille d'objets, des cartes d'avis sur la même
page, et deux dessins différents pour la même chose se lisaient comme une
inattention. Elles ont perdu au passage leur `rounded-md`, leur `border-border`
et leur `bg-card`.

**Et le bouton « voir plus » du mur de la communauté porte ce même 25 px**, sur
demande de Rémy. C'est un bouton, donc la règle des 5 px le vise ; mais il
flotte au milieu des cartes du mur, à moitié posé dessus, et deux arrondis
différents à cet endroit se lisent comme une pièce rapportée. Il ne s'étend à
rien d'autre : le reste des appels du site garde le 5 px, qui est le défaut de
`BoutonScintillant`.

L'absence de bordure est le piège du relevé, déjà décrit plus bas : le liseré
qu'on croit voir n'est pas un filet, ce sont les ombres **intérieures** de
`relief-verre`. En ajouter un cerne la carte là où ces ombres la creusent.

Deux choses se sont apprises sur ce relevé, et elles valent pour le prochain :

- **Le liseré lumineux d'une carte de verre n'est pas une bordure.** Leur
  `border-width` vaut zéro ; ce qu'on prend pour un filet, ce sont les trois
  ombres **intérieures** de `--sh-glass`. Poser une bordure aurait cerné la
  carte là où ces ombres la creusent, et personne n'aurait su dire pourquoi le
  rendu diffère. Le jeton est déjà chez nous, `--ombre-verre`, et l'utilitaire
  `relief-verre` le pose.
- **Leur carte finit par un chiffre et sa légende**, pas par une phrase. Nos
  accroches sont des phrases : elles se **coupent** en deux dans
  `contenu/immersion.ts`, aux mots près, et ne se réécrivent jamais. Un résultat
  reformulé pour tenir dans une maquette est un résultat inventé.

Une cinquième valeur ne s'ajoute pas sans se décider ici.

**Le relief est leur `--sh-glass`**, trois ombres intérieures : un filet en haut,
un halo très large, un halo court. C'est ce triplé qui fait qu'une tuile a l'air
taillée dans la matière ; une bordure ne le remplace pas, elle cerne au lieu de
creuser. Il vit chez nous dans `--ombre-verre`.

**La seule adaptation est la couleur, et elle était obligatoire.** Leur site n'a
qu'un thème sombre : fond de tuile, filet et reliefs y sont écrits en blanc
translucide. Sur notre thème clair, un blanc à quatre pour cent ne se voit pas.
Tout passe donc par `color-mix(in srgb, currentColor …%, transparent)`, qui donne
du clair sur le sombre et du sombre sur le clair sans qu'on écrive deux valeurs.

**La description de chaque entrée tient sur une ligne**, `line-clamp-1`, comme
leur `u-text-clamp-1`. Ce n'est pas cosmétique : dans une grille à deux colonnes,
une entrée qui déborde sur deux lignes décale sa voisine et le peigne est perdu.

Ce qui ne se relève pas dans une feuille de style : **leurs pictogrammes sont des
dessins**, onze illustrations pleines. Les nôtres sont des tracés Lucide. Le
relief vient de la tuile et non du glyphe, donc l'écart se voit peu, mais le
combler demande des dessins, pas du code.

### Le menu « Ressources » se lit en colonnes, et ses tuiles sont des marques

Rémy l'a dicté colonne par colonne, puis corrigé : **ce qui est chez nous à
gauche**, le livre, les résultats et le blog ; **les trois chaînes YouTube à
droite**. La grille remplit donc **les colonnes avant les lignes**, `grid-flow-col` et un nombre de rangées
calculé, et l'ordre du tableau de `site.ts` est celui qu'on lit à l'écran. Écrire
cet ordre en remplissage par lignes aurait demandé d'entrelacer le tableau,
c'est-à-dire d'y ranger une mise en page.

Deux conséquences mécaniques, toutes deux rencontrées :

- **La rangée des réseaux sort de la liste.** Un `col-span-2` dans une grille qui
  coule en colonnes ne s'ajoute pas sous les entrées, il s'insère au milieu du
  peigne.
- **Le menu « Programmes » ne change pas.** Deux entrées donnent une rangée, donc
  les deux colonnes côte à côte qu'il avait déjà.

**Les tuiles portent des couleurs, et chacune se justifie.** Elles étaient toutes
en `--primary`. Sur demande de Rémy : le rouge de YouTube sur les chaînes, le
vert sur la flèche des résultats, le blog inchangé. Ce ne sont pas des couleurs
de plus dans la palette. `--youtube` est **une marque citée** et ne colore que
son propre glyphe ; `--icone-resultats` est le vert de la courbe vivante, déjà
là, et il signifie la même chose qu'elle, une ligne qui monte. Il **change de
valeur selon le thème**, #059669 en clair et #10b981 en sombre : le vert franc ne
tient que 2,45:1 sur la page claire, en dessous des 3:1 d'un glyphe.

**Les glyphes de marque ne viennent pas de Lucide**, qui a retiré ses icônes de
marque à partir de sa version 1, mais de `simple-icons`, comme la rangée des
réseaux. Un écran de télévision générique ne dit pas « YouTube ».

**Digital Selfmade porte son logo, et pas la couverture du livre.** Quatre
passes ont mené là : un `BookOpen` sur un rose choisi à l'œil, puis « le vrai
icône et la vraie couleur », puis « la petite icône comme dans le footer », puis
« la photo dans le menu pour le livre est cassée ».

**Une image large ne devient pas une icône en la recadrant.** Le fichier de la
couverture est un rendu de 1200 sur 832 montrant trois exemplaires côte à côte :
recadré en carré de 34 px, il n'en restait qu'un fragment du milieu. Rien
n'échouait, l'image se chargeait, elle était simplement rognée jusqu'à ne plus
rien dire. Une icône se dessine carrée, et c'est le logo de la marque qui l'est,
pas la photo de l'objet. Il est servi par nous, donc rien ne part chez
ClickFunnels à l'ouverture d'un menu.

Et il reste **dans la tuile de verre**, sur demande de Rémy : c'est le cadre qui
le fait ressortir au milieu des autres, pas son absence.

**La même image était cassée dans le pied de page**, où la carte du livre la
posait dans un carré d'un cadratin, et elle l'était depuis le début : personne ne
l'avait vue parce qu'un fragment de couverture rouge à cette taille ressemble à
une vignette. Les deux endroits portent désormais le même fichier.

**Une entrée dont le logo annonce une plateforme mène à cette plateforme.**
Esprits Maverick affichait Ausha ; depuis qu'il porte le logo YouTube, il mène à
la chaîne. Le pied de page, lui, reste sur Ausha, où sont les épisodes.

### La rangée du bas du menu s'appelle « Autres réseaux » et s'écrit en toutes lettres

Sur demande de Rémy. Deux choses, qui tiennent ensemble : les noms s'écrivent au
lieu de se déchiffrer, donc LinkedIn cesse d'avoir l'air de l'exception qu'il
était faute de glyphe ; et **YouTube sort de la rangée**, parce que les trois
chaînes ont leur entrée juste au-dessus et qu'un sixième lien YouTube renverrait
à la même maison sans dire laquelle.

Le pied de page garde ses pastilles rondes et son YouTube : il n'a pas d'entrées
de chaînes au-dessus, et c'est là que la rangée de signes est à sa place.

### Une adresse qu'on a distribuée ne se corrige plus, elle se sert

La politique de confidentialité vit à **`/confidentialites`**, au pluriel, parce
que c'est l'adresse que Rémy a déjà posée dans ses tunnels. Le singulier, qu'on
avait choisi et que sert le site actuel, est redirigé en 308 : il traîne
forcément ailleurs, et une redirection permanente coûte moins qu'un 404.

La règle vaut pour toute page légale et pour toute page dont l'adresse circule
hors du site : **on ne renomme pas une route parce qu'une autre orthographe
paraît plus juste.** Les CGV et les mentions ne bougent pas.

**Attention à ce que dit le site en ligne.** `remy-jupille.com/confidentialites`
rend un 404 aujourd'hui et `/confidentialite` un 200 : c'est l'ancien site, et
c'est précisément ce que ce changement répare. Vérifier une adresse en ligne ne
dit pas ce que le nouveau site doit servir.

### On découvre en regardant, on appelle après

Deux destinations et pas une, et c'est ce qui décide de chaque bouton :
`www.funnels.club/course-2025`, la formation gratuite, pour **découvrir**, et
`/appel` pour **parler**. Ils visaient avant `/` et `/direct`.

- **« Découvrir » de l'en-tête**, à côté de Connexion, sur les deux largeurs :
  la formation.
- **Le plein du hero** : la formation, avec un creux à côté pour l'appel.
- **La carte du pied de page et l'entrée du menu** : l'appel.

Le pied de page écrit `liens.appel` **en toutes lettres** plutôt que de partager
la constante du bouton de l'en-tête. Les deux ont pointé au même endroit pendant
une heure, et c'est exactement ce qui fait qu'un bouton suit en douce le
changement d'avis porté sur un autre.

**`/course-2025` redirige en 302 vers `/course-2026`, et la balise survit**,
vérifié. C'est l'adresse que Rémy donne, donc c'est elle qu'on écrit ; il faut
juste savoir que la page d'arrivée porte l'autre millésime.

**Le hero porte une paire.** Son plein mène à la formation, son creux à l'appel :
ce sont deux moments différents, on regarde d'abord, on parle ensuite. C'est la même paire que
l'encart au milieu des articles d'avis, et la règle des deux actions d'importance
comparable s'applique telle quelle, même hauteur et même rayon.

Son creux porte **du blanc en dur**, comme les capsules de l'en-tête et pour la
même raison : il ne se pose pas sur une couleur de thème mais sur une
photographie, sombre dans les deux thèmes et déjà voilée. Un jeton de texte y
serait noir en clair.

Ils restent **trois noms dans `liens` et non un seul**, `decouvrir`,
`funnelsClub` et `appel`, chacun disant à quel endroit du site il sert : le jour
où l'un doit repartir ailleurs, il suffit de changer sa ligne au lieu de
retrouver lequel des boutons était lequel. La valeur est écrite une fois dans
`APPEL` pour qu'ils ne puissent pas diverger par accident.

### Les commandes rondes du lecteur de témoignages

`rounded-full` est réservé aux photos de profil. Il a maintenant une seconde
famille, décidée par Rémy sur deux références qu'il a fournies, le lecteur de
functionhealth.com et le pied de page du même site :

- le **disque de lecture** au centre d'une affiche de témoignage,
- les **deux flèches** du carrousel, qui sont rondes dans le fichier de registre
  shadcn lui-même et qu'on ne corrige donc pas,
- les **pastilles de réseaux** du pied de page.

- les **jours et les flèches de semaine** de `ChoixJour`, dans la réservation,
  sur une référence collée par Rémy, `BookingSlotCalendar` : son dessin est
  repris dans celui du formulaire, le composant n'est pas installé.

Ces quatre-là sont des commandes rondes qui forment un même vocabulaire. Rien
d'autre n'a le droit d'être rond, et une cinquième famille se décide et s'écrit
ici.

### Le flou du disque de lecture est la troisième exception

Après les capsules de l'en-tête et la carte de cookies, le disque de lecture
porte un `backdrop-blur`. Décidé par Rémy, qui veut le lecteur de sa référence.

Le flou y est chez lui : ce qui passe dessous est justement l'image, et c'est
elle qu'on brouille. Mais **le flou n'apporte aucun contraste** : il ne change
pas la luminosité moyenne de ce qu'il brouille. C'est le fond du disque qui
porte le seuil, et il est à 45 % de noir, pas moins. Un signe posé sur une photo
se mesure au pire cas, image entièrement blanche dessous : à 45 %, le triangle
blanc tient 3,35:1 ; à 35 %, il tombe à 2,46 et disparaît sur un visage en
pleine lumière. Le disque de la référence est plus clair que le nôtre pour
exactement cette raison.

### Tout ce qui se clique porte le curseur de désignation

Les navigateurs donnent au `<button>` le curseur de flèche, et plusieurs
composants de registre posent `cursor-default` par-dessus. Sur la moitié des
commandes du site, rien ne signalait qu'on pouvait cliquer, et c'est le seul
retour qu'on ait avant d'appuyer.

La règle est écrite **une fois** dans `globals.css`, sur `button`, `[role=button]`,
`a[href]`, `label[for]` et `summary`, et non classe par classe. Deux raisons : une
classe oubliée sur un bouton ne se voit pas, le bouton marche et a juste l'air
inerte ; et un `shadcn add` remet son `cursor-default` à chaque mise à jour,
alors que le code de registre ne se corrige pas à la main. Un sélecteur
d'élément combiné à `:not()` passe devant et survit aux réinstallations.

`:disabled` et `aria-disabled` sont exclus : sur une commande hors service, la
flèche est le bon signe, elle dit que rien ne se passera.

### Thème clair et sombre : toujours les deux

Chaque écran doit fonctionner dans les deux. Ce n'est pas une finition de fin de
projet, c'est une contrainte de chaque modification.

- Uniquement des jetons sémantiques : `bg-background`, `text-foreground`,
  `bg-card`, `text-muted-foreground`, `border-border`, `bg-primary`.
- **Jamais de couleur en dur** (`bg-white`, `#111`, `text-gray-500`) : illisible
  dans l'autre thème. Si un jeton manque, l'ajouter pour `:root` **et** `.dark`.
- Vérifier l'écran dans les deux thèmes avant de le considérer terminé.

**Le thème d'arrivée est le sombre**, sur décision de Rémy. `defaultTheme="dark"`
est passé au `ThemeProvider` depuis `layout.tsx`, et non dans `packages/ui` : le
fournisseur partagé reste générique, c'est le site qui dit ce qu'il veut. Il ne
s'applique qu'à quelqu'un qui n'a rien enregistré ; un visiteur qui a basculé
garde son choix.

`enableSystem` reste actif, et ce n'est pas une contradiction : il ne décide plus
de l'accueil, il fait encore vivre la valeur « système » déjà écrite dans le
navigateur des visiteurs précédents. Le retirer les ferait retomber sur un thème
non résolu, donc sur le clair, c'est-à-dire l'inverse de ce qu'on vient de
décider. **Le thème par défaut ne dispense de rien** : les deux restent à
vérifier, écran par écran.

### Le contraste se mesure sur toutes les surfaces, pas sur le fond de page

Un texte atténué reste du texte courant : il lui faut **4,5:1 sur chacune des
surfaces où il peut se poser**, pas seulement sur `--background`. C'est ce que
l'ancien `--muted-foreground` ratait, à 4,47:1 sur le fond et 3,62:1 sur
`--accent`.

- Un indicateur de focus et une bordure de contrôle demandent **3:1**.
- Les composants de registre dessinent `focus-visible:ring-ring/50`. Fondu à
  moitié, le bleu ne vaut que 2,14:1 en clair et 1,67:1 en sombre. On ne
  corrige pas les fichiers de registre : `globals.css` pose par-dessus un
  contour opaque de deux pixels, et c'est **lui** l'indicateur qui compte.
- Un texte posé sur une photo se mesure **au pire cas**, c'est-à-dire en
  supposant l'image entièrement blanche sous le texte. Le voile assombri est ce
  qui garantit le seuil, pas le hasard du cadrage.

### Le fond des résultats vient du deck publicitaire

La bande bleue en dégradé a été remplacée, sur décision de Rémy, par le fond du
deck publicitaire Funnels Club : un fond très clair légèrement bleuté, trois
halos bleus décentrés, un grain très fin. Les valeurs sont relevées dans le
fichier du deck, pas approchées à l'œil.

**Le deck est toujours clair ; le site a deux thèmes.** Les halos sont donc
remontés en opacité pour le sombre : sur un fond presque noir, un bleu à 10 %
ne se voit pas du tout, alors qu'il suffit à donner sa profondeur au blanc.

**Il sert aussi en tête des pages intérieures et sous le pied de page.** Trois
emplacements, une seule couche : `fond-resultats` et `grain-resultats`, écrits
une fois dans `globals.css`. Ce qui change d'un endroit à l'autre, c'est
seulement le sens du fondu, et il se déduit de la position du bloc. Un bloc qui a
du contenu **en dessous** s'éteint par le bas, c'est l'en-tête de page ; un bloc
qui n'a rien en dessous s'allume par le haut et va jusqu'au bord, c'est le pied
de page. La lèvre et son filet n'appartiennent qu'à l'accueil, où la page
**descend** sur la section : ailleurs, il n'y a aucune arête à rendre lisible.

**Le fond couvre les résultats et le livre d'un seul tenant**, et c'est ce qui
fait une transition plutôt qu'une frontière : il s'éteint derrière la carte du
livre, donc il n'y a aucun endroit où l'on puisse dire qu'il s'arrête.

**Ses deux bouts ne font pas la même chose, et c'est voulu.** En haut, une
coupure nette : une lèvre de la couleur de page descend sur le bloc, ses deux
angles bas arrondis. En bas, aucune arête : un masque fond la couche jusqu'à
rien. Ce n'est pas une incohérence — **un raccord ne se voit que lorsqu'il
essaie de se cacher.** Celui du haut ne s'en cache pas, il se dessine ; celui du
bas disparaît vraiment, parce qu'un masque retire des pixels au lieu de faire
coïncider deux couleurs.

Le filet en `--border` de la lèvre n'est pas décoratif. L'ancienne bande était
bleu nuit sur du beige, la coupure se lisait toute seule. Ce fond-ci est à un
cheveu de la couleur de page, `#fbfcff` contre `#fcfbf8` : sans filet, l'arrondi
ne se verrait pas.

### Sur `/immersion`, c'est le lecteur de Wistia qui est servi, et c'est un choix payé

Le site habille l'état qu'on regarde vraiment, une affiche et un bouton à nous,
et ne charge l'iframe qu'au clic : environ 505 Ko de JavaScript tiers et un
contact avec Wistia évités tant que personne n'a rien demandé.

**Rémy a demandé l'inverse pour toute la page d'immersion** : le lecteur de
Wistia partout, avec son affiche et son bouton. `LecteurVideo` a donc une
propriété `natif`, fausse par défaut, et cette page la pose sur ses quatre
lecteurs. Les options perdent au passage la lecture automatique : elle n'avait
de sens que derrière un clic, et il n'y a plus de clic préalable.

**Le prix se chiffre, et il faut le connaître avant d'étendre ce choix.** Trois
iframes se chargent à l'ouverture de la page, le hero, le modèle et l'extrait de
coaching, soit environ un mégaoctet et demi de JavaScript tiers. La quatrième,
celle des entretiens, ne coûte rien : la fenêtre ne monte son contenu qu'à
l'ouverture et le démonte à la fermeture, donc une seule existe à la fois.

**C'est exactement ce qui interdit de généraliser.** Une page qui alignerait ses
vingt-deux entretiens en lecteurs natifs chargerait onze mégaoctets. Le reste du
site garde donc l'affiche cliquable, et `natif` reste une exception qui se
décide écran par écran.

### L'extrait de coaching : la vidéo seule, et un repère d'enregistrement

La fenêtre `Safari` de MagicUI a été essayée et retirée, sur demande de Rémy :
le lecteur revient au centre, seul, avec une pastille « Rec » dans un coin.

**Le retrait supprime une dette que ce fichier documentait déjà.** Le composant
de registre n'accepte ni enfants ni lecteur : les quatre pourcentages de son
écran étaient **recopiés** de son fichier, et une copie de géométrie devient
fausse en silence le jour où l'original change. Le `rounded-b-[11px]` qu'il
fallait mettre sur l'écran et le `z-20` qui passait devant son châssis partent
avec elle, et le lecteur retrouve son 16/9 et le rayon du site : l'écran de
Safari est en 12/7, ce qui obligeait à lui retirer les deux.

**Le repère est discret, et c'est le mot de Rémy.** Une pastille qui bat et trois
lettres, sur le verre des gélules du hero, dans le coin haut gauche : de quoi
dire « c'est une séance filmée » sans dessiner une caméra. Il ne recouvre rien,
les coachings commençant sur un partage d'écran. Le rouge est `--destructive`,
celui du bouton « Fermer » de la fenêtre des entretiens, et non une couleur de
plus.

**`pointer-events-none`**, sinon il prend le clic qui revient au bouton de
lecture. **`aria-hidden`**, parce que trois lettres clignotantes n'apprennent
rien à l'oreille et que le titre du lecteur dit déjà ce qu'on regarde. Et la
pastille se fige sous mouvement réduit par la règle globale, ce qui suffit : une
pastille immobile reste une pastille, contrairement au dégradé conique des
gélules.

**Le semis de points reste**, dans `page.tsx` : il traverse le coaching et les
entretiens, et il ne dépendait pas de la fenêtre.

### Les rayons de lumière du fond des résultats, et pourquoi ils sont facultatifs

`LightRays` de MagicUI, posé sur le fond du deck, sur demande de Rémy et
**seulement dans la section du modèle d'`/immersion`**. Le fond sert à quatre
endroits ; les allumer partout ferait bouger trois écrans qu'il n'a pas
regardés, et un fond qui s'anime sous un en-tête de page n'a pas le même sens
qu'un fond qui s'anime derrière une vidéo. D'où la propriété `rayons`, fausse
par défaut.

**Leur teinte est un quatrième halo.** `--halo-rayons` entre dans la famille de
`--halo-a`, `b` et `c` et se règle comme eux : discret sur la page claire, où le
fond est presque blanc, plus franc sur la sombre. Un bleu en dur aurait été trop
pâle d'un côté et trop terne de l'autre.

**Ils portent le même masque que le fond qu'ils éclairent.** Celui-ci s'éteint
par le bas sur son dernier tiers ; des rayons qui s'arrêteraient net y
dessineraient exactement la ligne que ce fondu existe pour supprimer. C'est la
règle du raccord déjà écrite plus haut : quand deux surfaces se touchent, tout
se raccorde, la couleur, le grain et ce qu'on pose dessus.

**Le mélange « screen » a dû être repris pour le thème clair.** Le composant
peint ses rayons en `mix-blend-mode: screen`, ce qui est juste sur un fond
sombre : éclaircir y fait apparaître la lumière. Sur #fbfcff, éclaircir du
presque blanc ne donne rien, et les rayons y étaient **entièrement invisibles**,
ce qu'aucune erreur ne signale. En clair, ils peignent donc leur bleu
normalement, par une règle de `globals.css` visant `[data-rayons]` plutôt que par
une retouche de leur fichier, qui reste ainsi alignable. C'est la même
adaptation que celle du verre relevé chez TrendTrack, et la même leçon : une
recette écrite pour un site qui n'a qu'un thème sombre ne se transpose pas telle
quelle.

**Et ils ne sont pas rendus sous mouvement réduit.** Ils sont animés par Motion,
donc en JavaScript, hors de portée de la règle globale ; et leur classe de départ
est `opacity-0`, donc un rayon non animé est un rayon invisible. Il n'y a rien à
figer, seulement à ne pas rendre.

### La courbe vivante, et ce qu'elle a le droit de dire

C'est le « Live Line » du registre Bklit, porté du deck. Le tracé est dessiné
une fois pour toutes, en entier, et c'est un `translateX` qui le fait défiler :
redessiner le chemin à chaque image sous deux masques faisait saccader la page
du deck.

Deux contraintes propres au site, qui n'existaient pas dans le deck :

- **Ce qui passe derrière une carte opaque est invisible.** Le deck faisait
  passer sa courbe derrière du texte ; la nôtre passe derrière une carte vidéo.
  La tête de courbe et sa pastille se posent donc dans la **marge mesurée** à
  droite de la carte, et s'effacent en dessous de `lg`, où cette marge n'existe
  plus. Une abscisse en pixels fixes, comme dans le deck, tombait hors champ sur
  tout écran de moins de 1 500 px.
- **La pastille affiche un montant en euros.** Elle avait été écartée pour cette
  raison et Rémy l'a demandée : à côté de témoignages de clients, un montant qui
  défile peut se lire comme une promesse de revenus plutôt que comme une
  décoration, et sur un site de formation c'est une allégation commerciale. Si
  la question revient, ce qui se retire est la pastille, pas la courbe : le
  mouvement ne chiffre rien de lui-même.

Le voile flouté entre la courbe et la vidéo est la **quatrième exception** à
« le flou va derrière, jamais devant », et la plus justifiée : le flou n'y sert
pas d'habillage, il sert à effacer ce qui gênerait la lecture.

### Un effet d'apparition ne doit jamais pouvoir cacher un titre

Les titres de section montent de dessous quand ils entrent dans la vue, mot par
mot, chacun dans son propre masque. C'est l'effet des titres du deck.

Le mot à mot n'est pas un raffinement : c'est ce qui le fait marcher sur
plusieurs lignes. Un titre masqué d'un seul bloc voit sa dernière ligne monter
depuis trois hauteurs de ligne plus bas, et les lignes se croisent.

**Deux pièges, tous deux rencontrés :**

- **L'espace se met en dehors du bloc masqué.** À l'intérieur d'un
  `inline-block`, un espace en fin de contenu est supprimé par le moteur de
  rendu : le titre s'affichait « Devraiespersonnes. Devraisrésultats. » et se
  copiait comme ça.
- **La contre-règle sans JavaScript ne se met pas dans le titre.** React
  sérialise le contenu d'un `noscript` comme du texte : la feuille de style se
  retrouvait dans le `textContent` du `h2`, invisible à l'écran mais lue par un
  robot. Elle vit dans `layout.tsx`, écrite une fois. Sans elle, un titre dont
  le script n'a pas tourné reste sous son masque, et c'est un niveau entier du
  plan que Google ne voit plus.

### L'écart entre un en-tête de page et son contenu s'écrit une seule fois

`EnTetePage` porte un rembourrage bas, `Section` un rembourrage haut, et aucun
des deux ne sait que l'autre existe : ils s'additionnaient à **144 px sur
téléphone et 192 en large** entre un sous-titre et la première rangée de
contenu. Rémy a demandé de resserrer.

La correction avait d'abord été posée page par page, ce qui la condamnait à être
oubliée sur la page suivante. Elle vit donc **dans `globals.css`**, sur le voisin
immédiat de l'en-tête :

```css
[data-entete-page] + section > div { padding-top: 0; }
```

D'où le `data-entete-page` sur le bloc racine d'`EnTetePage`. Le reste de l'écart
est le `pb-10 sm:pb-12` de l'en-tête lui-même. **Total : 40 px et 48 px**, et
c'est vrai sur les résultats, le blog, le podcast et la page d'erreur sans que
personne ait à y penser en créant la page suivante.

Deux garde-fous dans le sélecteur. Il ne vise que la **première** section : les
suivantes gardent le rythme vertical du site, qui n'a aucune raison de changer au
milieu d'une page. Et il ne vise que `section`, donc il épargne les pages
légales, dont le bloc suivant est un `div` sans rembourrage haut.

Le `> div` n'est pas une coquetterie : dans `Section`, le rembourrage vit sur le
bloc intérieur et non sur la balise qui reçoit la classe. Un `className` nu
n'écrase rien.

### Une photographie transparente a besoin d'un fond à elle

Ce fichier affirmait que le hero d'`/immersion` est « sombre dans les deux
thèmes », et c'est ce qui justifie le blanc en dur de son titre, de ses gélules
et de leurs filets lumineux. **Ce n'était pas vrai.** Les paysages du site
portent leur propre transparence dans leur tiers haut : la photographie laissait
donc paraître la couleur de page au travers. En thème clair, du blanc sous un
voile noir à 55 % donne un gris moyen, et tout ce qui est posé dessus y perd son
relief. Rémy l'a décrit comme « plat », et la mesure lui a donné raison : c'est
le même écran, avec le même voile, qui rend deux fonds différents selon le thème.

La bande porte donc `--fond-hero`, opaque et fixe d'un thème à l'autre, et
l'affirmation devient vraie. Rien n'est au-dessus d'elle, elle part du premier
pixel de la page : aucun raccord à soigner en haut, et la lèvre couvre celui du
bas.

**La leçon est générale : une couleur en dur posée sur une image se justifie par
ce qu'il y a sous l'image, pas par l'image.** Tant que la photographie était
transparente, « le fond est sombre » décrivait une intention et non un fait, et
rien ne le signalait : la page s'affichait, elle était simplement terne d'un
côté.

Les heros de l'accueil et du hub n'ont pas reçu ce fond. Ils posent la même
image et méritent le même examen, mais ils n'ont pas été mesurés.

### Une image rognée perd son fondu, et ça se voit

Les deux paysages du site portent leur propre transparence, qui s'éteint dans
leur tiers haut. Cadrer une telle image par le bas, avec `object-cover
object-bottom`, supprime exactement la partie qui fondait : le bord redevient
une ligne droite en travers d'un paysage, et une ligne droite dans une montagne
se lit comme un défaut d'affichage.

**Le raccord se refait au masque**, `mask-image`, et non par un voile de la
couleur de page posé par-dessus. Le voile ne tient que tant que le fond ne bouge
pas ; le masque retire des pixels, donc il vaut dans les deux thèmes et quoi
qu'on mette derrière. Les deux écritures s'écrivent, `mask-image` et
`-webkit-mask-image` : Safari n'a levé son préfixe qu'en 15.4.

### La vidéo du hero d'immersion est relevée sur wistia.com, et son cadrage est calculé

Rémy a demandé « exactement le même effet » que la carte vidéo de wistia.com :
inclinée vers l'avant au repos, redressée à plat quand on défile. Les valeurs
sont **lues dans leur feuille de style**, pas approchées : `rotateX(16deg)
scale(0.92)`, `perspective: 1200px` sur le conteneur, origine à `center 80%`.

**C'est une animation pilotée par le défilement, sans JavaScript.** Le
navigateur avance lui-même la ligne de temps, sur le compositeur : ni écouteur
de défilement, ni image calculée en JS. C'est la première du projet.

Trois choses se sont apprises, et elles valent pour la prochaine :

- **`prefers-reduced-motion` ne l'attrape pas toute seule.** La règle globale
  du projet ramène `animation-duration` à 0,01 ms, ce qui suffit à neutraliser
  une animation minutée. Une animation pilotée par le défilement **ignore sa
  durée** : c'est la ligne de temps qui avance. Sans une règle explicite, elle
  aurait basculé la vidéo malgré la demande. Rien n'échoue, la règle est là et
  n'agit pas : c'est la même famille de panne muette que `nth-child` avec une
  variable ou le rayon de flou écrit en jeton.
- **`animation-timeline` et `animation` tiennent ensemble ou pas du tout.** Un
  navigateur qui ne connaît pas la première jette cette seule ligne et garde la
  seconde : l'animation retombe sur la ligne de temps du document, de durée
  nulle, et `both` fige l'élément sur une image de l'animation. D'où le
  `@supports`, qui n'est pas une précaution de style.
- **Une plage relevée ailleurs ne se recopie pas.** La leur est `view()` sur
  `entry`, ce qui n'a de sens que parce que leur carte est sous la ligne de
  flottaison : l'animation se joue pendant qu'elle entre dans l'écran. La nôtre
  est en haut de page, donc `entry` serait terminée avant d'avoir commencé.

**Le cadrage se calcule, il ne se règle pas.** Le hero fait une hauteur d'écran
plus un tiers de vidéo, donc on en voit les deux tiers au chargement, décidé par
Rémy après avoir essayé la moitié. Le centre de la vidéo est alors à
`100svh - --video-h / 6`, et il atteint le milieu de l'écran après exactement
`50svh - --video-h / 6` : c'est la plage de l'animation, et c'est pour ça que la
vidéo se redresse pile au moment où elle se centre, à toutes les largeurs.
Mesuré : un pixel d'écart. Une distance exprimée en hauteur de vidéo, essayée
d'abord, était juste sur un écran large et deux fois trop courte sur un
téléphone.

`svh` et non `dvh` : la hauteur dynamique change quand la barre d'adresse d'un
téléphone se rétracte, et la plage se serait déplacée en cours de défilement.

**Plus la vidéo est grande, moins il y a de vide sous le titre**, et c'est ce
qui a décidé de sa largeur. Le haut de la vidéo se pose à
`100svh - 2 × --video-h / 3` : l'agrandir la fait remonter. Elle est passée de
56 à 76 rem pour cette raison, pas pour le confort de lecture, et `76rem` est
la largeur maximale relevée sur leur conteneur.

**Rien de tout ça n'existe en dessous de `sm`**, sur décision de Rémy. Sur
375 px, une vidéo de 188 px de haut est trop petite devant la fenêtre pour
qu'une inclinaison se lise, et la couper aux deux tiers laisserait un écran
presque vide au-dessus d'elle. Le gabarit et l'animation se coupent **au même
endroit**, `40rem` : ils décrivent une seule mise en page et ne peuvent pas
diverger.

### Une carte qui est un bouton centre son texte

Les trois cartes d'avis du hero d'immersion et celles de la galerie sont des
`button`, puisqu'elles ouvrent une fenêtre au lieu de mener à une page. Un
bouton centre son texte par défaut, et aucun héritage ne le dit : il leur faut
`text-left`, sans quoi le nom, le métier, la citation et le résultat se
retrouvent centrés. La galerie le portait déjà, les cartes du hero non.

### Le mouvement réduit est un contrat, pas une option

`globals.css` neutralise transitions et animations sous
`prefers-reduced-motion: reduce`. On neutralise, on n'accélère pas : quelqu'un
qui demande moins de mouvement demande que rien ne bouge, pas que tout aille
vite.

### Téléphone et ordinateur : toujours les deux

Même règle, même exigence. Un écran n'est pas terminé parce qu'il est beau en
1440 px de large : la moitié des gens qui arrivent sur ce site le lisent sur un
téléphone tenu à la main.

- **On écrit le téléphone d'abord.** Les classes nues valent pour l'écran
  étroit, `sm:` et `lg:` élargissent ensuite. L'inverse oblige à défaire au
  lieu d'ajouter.
- **Le corps de page ne défile jamais horizontalement.** Ce qui est large par
  nature, un tableau, un bloc de code, un schéma, défile dans son propre
  conteneur en `overflow-x-auto`.
- Une grille se déclare toujours avec son état étroit : `grid-cols-1` puis
  `sm:grid-cols-2`. Une grille qui ne s'effondre pas produit des colonnes de
  quarante pixels.
- Pas de largeur en dur (`w-[720px]`), pas de `whitespace-nowrap` sur du texte
  courant. Les titres prennent `text-balance`, les paragraphes `text-pretty`.
- **Une cible carrée fait au moins 40 px de côté sur téléphone.** Les boutons
  d'icône de shadcn valent 36 px : les repasser à `size-10` sur mobile
  (`className="size-10 sm:size-9"`). Un bouton de texte garde la hauteur du
  système, sa largeur porte déjà la cible.
- Ce qui ne se déclenche qu'au survol doit exister autrement : sur un
  téléphone, il n'y a pas de survol.
- **Vérifier les deux avant de conclure**, à 375 px et en large, dans les deux
  thèmes. Le panneau navigateur émule le téléphone avec `resize_window`, il n'y
  a pas d'excuse à ne pas regarder.

### Un pourcentage identique ne donne pas la même image à deux largeurs

La vidéo du hero chevauche le bas de l'image, et le chevauchement est écrit une
fois, en proportion de la hauteur du cadre : `--video-h`. Il valait la moitié
partout, et c'était vérifié, 50 % mesurés sur téléphone comme sur grand écran.

**Rémy l'a quand même trouvée « posée sous l'image » sur son iPhone, et il avait
raison.** Une moitié de vidéo de 432 px laisse 216 px de montagne de chaque côté
d'elle : on voit un cadre posé dans un paysage. La même moitié sur 375 px n'en
laisse que 94 pour une vidéo de 188, et il n'en reste presque rien à regarder.
Le rapport est le même, l'image ne l'est pas.

La ligne visible n'est d'ailleurs **pas le bord de l'image** : c'est le haut de
la lèvre, un bandeau de 96 px de la couleur de page qui recouvre l'image pour
masquer son bord rogné. Chercher la jonction du côté de l'image menait donc à
corriger la mauvaise valeur.

**Elle s'écrit une fois, dans `--jonction`.** Elle était écrite deux fois, une
sur l'image et une sur la lèvre, et les deux ont divergé à la première
correction : l'image a bougé, la lèvre est restée, et la lèvre a dessiné sa
jonction en travers de l'image. C'est exactement ce que la règle sur les valeurs
partagées annonce, et ça s'est produit à un jour d'intervalle.

Sur téléphone la jonction passe **au milieu de la vidéo**, sur demande de Rémy ;
au-dessus de `sm` elle reste à 30 % de sa hauteur, la valeur d'avant au pixel
près.

La leçon dépasse ce cas : **une valeur relative qui tient à une largeur ne tient
pas forcément à l'autre**, parce que ce qu'on regarde n'est pas le rapport, c'est
ce qui reste autour.

### Le débordement horizontal se mesure, il ne se regarde pas

Rémy a décrit « une bande sur la droite » sur son iPhone. C'était **23 px de
débordement** du document, et deux causes sans rapport l'une avec l'autre, dont
aucune ne se voit sur l'élément fautif :

- **Un `whitespace-nowrap` sur `BoutonScintillant`.** « Réservez votre appel
  découverte » demande 313 px ; le bouton refusait de descendre en dessous, la
  carte qui le porte passait de 335 à 377 px, et c'est **la page** qui
  s'élargissait. Le bouton, lui, avait l'air normal.
- **Une couche inclinée dans `CourbeVivante`.** Une rotation élargit la boîte
  d'un élément : `inset-x-0` sur 335 px donnait 420 px à partir de moins 22.
  Aucun parent ne la coupait.

D'où deux règles. `whitespace-nowrap` ne s'écrit jamais sans borne, c'est
`sm:whitespace-nowrap`, et la hauteur va avec, `min-h-*` et non `h-*`, sinon un
libellé qui passe à deux lignes est rogné. Et **tout bloc qui contient une
rotation porte `overflow-x-clip`** : `clip` et non `hidden`, qui ferait du bloc
un conteneur de défilement et casserait les éléments collants.

Le contrôle tient en une ligne, et il vaut pour chaque page :

```js
document.documentElement.scrollWidth === document.documentElement.clientWidth
```

### La typographie française ne se coupe pas n'importe où

Trois coupures interdites sont apparues le même jour sur le téléphone de Rémy, et
les trois sont des fautes de français, pas des gênes de mise en page :

- `Place au parfait «` en fin de ligne, `tunnel de vente ».` à la suivante ;
- `Avis Funnels Club` puis `: Christian Joyce` ;
- `160` puis `000 €`, c'est-à-dire **un nombre coupé en deux** sur une page qui
  annonce un chiffre d'affaires.

`lib/typographie.ts` pose les espaces insécables **à l'affichage** : devant
`: ; ! ?` et `»`, derrière `«`, entre les groupes de chiffres et entre un nombre
et son unité. Au rendu et non dans le contenu, parce que `avis.ts` porte
vingt-deux titres et que les flux Substack et YouTube en apportent de nouveaux
chaque semaine : une règle appliquée au rendu vaut pour ce qui arrivera.

`TitreRoulant` a sa propre version du problème et sa propre réparation : il
découpe le titre en mots pour les masquer un par un, donc un guillemet seul
devenait un mot, et un mot est une boîte qui peut passer à la ligne. Les signes y
sont recollés à leur mot avant le découpage.

**Et un segment de `TitreRoulant` occupe sa ligne.** Sa documentation le disait
déjà, « un segment par phrase ou par ligne voulue », mais le rendu les mettait
bout à bout et laissait la fenêtre décider. Sur grand écran `text-balance`
tombait juste par chance ; sur 375 px le titre des résultats donnait « De vraies
/ personnes. De / vrais résultats. »

### Un titre de section se dimensionne pour la largeur du téléphone

`text-balance` répartit ce qui tient, il ne change pas ce qui ne tient pas. Trois
titres de l'accueil laissaient un mot seul sur la dernière ligne à 36 px sur
375 px de large, ce que la règle de forme interdit. Les tailles sont donc
mesurées et non choisies : « accompagnement humain » demande 365 px à 30 px de
corps pour une colonne de 335, d'où `text-[1.7rem]` et non une taille de
l'échelle. Les autres descendent à `text-3xl`.

### Un rayon de jonction se juge en proportion de la largeur

`--rayon-jonction` valait 28 px partout. Sur 1400 px c'est discret ; sur 375 px
c'est 7,5 % de la largeur, et l'arrondi devient le premier objet qu'on voit,
ce que Rémy a signalé pour la lèvre posée derrière la vidéo. Le jeton descend
donc à 1 rem en dessous de 480 px, ce qui lui rend à peu près la proportion
qu'il a en grand.

### Une hauteur fixe partagée entre deux blocs se vérifie à la largeur la plus étroite

`HAUTEUR_ANIMATION` est partagée par les deux cartes d'offres pour que leurs
descriptions démarrent à la même ligne. À 160 px, la conversation du consulting
tenait tant que la carte était large ; à 269 px de large, ses bulles demandent
192 px mesurés. Le bloc est en `overflow-hidden` avec `justify-end`, donc le
dépassement ne débordait pas : **il coupait le haut de la conversation**, et la
carte montrait une boîte presque vide.

La hauteur ne revient à sa valeur d'origine qu'à partir de `lg`, là où les deux
cartes sont côte à côte. En dessous elles sont empilées, et deux blocs empilés
n'ont aucune raison d'avoir la même hauteur.

### La forme d'un bloc de texte se décide, elle ne se subit pas

Un titre mal coupé ne produit pas une erreur : il produit une gêne que le
lecteur ne sait pas nommer. Un mot seul sur sa ligne, une ligne du milieu deux
fois plus courte que ses voisines, et l'ensemble a l'air négligé sans qu'on
puisse dire pourquoi.

**Jamais un mot seul sur une ligne**, ni au milieu ni à la fin. Et pas de ligne
qui fasse moins de la moitié de la plus longue.

**`text-balance` ne s'emploie que sur du texte centré**, et il ne suffit pas.
Il équilibre les lignes autour d'un axe ; sur un texte ferré à gauche, le bord
est déjà l'axe et l'équilibrage ne fait que raccourcir la première ligne sans
raison. Même centré, il se relit : le moteur remplit la première ligne avant de
répartir, et produit volontiers une ligne longue suivie de deux courtes.

**Quand la césure compte, elle s'écrit.** Si aucune largeur ne donne la forme
voulue, la coupure devient du contenu : le texte est stocké ligne par ligne
dans `site.ts` et chaque ligne est rendue en `block`. C'est le cas du titre des
offres. Ce n'est pas de la mise en forme déguisée en contenu : c'est Rémy qui
décide où sa phrase se coupe.

**Ça se vérifie en mesurant, pas à l'œil.** On relève les rectangles de chaque
ligne (`Range.getClientRects()`), on compte les lignes, on compare la plus
courte à la plus longue, et on regarde combien de mots porte chaque ligne. Aux
deux largeurs, 375 px et grand écran. Un titre juste en large peut être
catastrophique sur un téléphone.

**Un signe posé dans une ligne de texte s'aligne sur la hauteur de capitale**,
et par `vertical-align`, pas par `translate-y`.

**Et le conteneur ne doit pas être un `flex`.** Dans un conteneur `flex`,
`vertical-align` est simplement ignoré : l'alignement retombe sur `align-items`,
qui cale sur le haut ou le centre de la ligne et non sur la hauteur de capitale,
et la tuile flotte d'un ou deux pixels au-dessus des lettres. Rien ne le
signale, la propriété est là et n'agit pas. Le titre reste donc un bloc de texte
ordinaire, et l'écart se fait au `margin` en `em`, pas au `gap`. Une translation déplace le
dessin sans rien dire à la ligne : le réglage est juste à un seul corps et se
refait à chaque changement de taille. `vertical-align` s'exprime en `em` par
rapport à la ligne de base, donc il tient à toutes les tailles.

### Une seule fenêtre pour vingt-deux entretiens

Il y en avait une par carte. Rémy a demandé des flèches pour passer d'un
témoignage au suivant sans refermer, et une fenêtre par carte ne peut pas le
faire : chacune ignore les autres, et passer de l'une à l'autre demanderait d'en
fermer une et d'en ouvrir une autre, donc de faire clignoter le voile entre les
deux. Il n'y a donc **qu'une** fenêtre, et c'est son contenu qui change.

**La coupure serveur/client est le point délicat.** `GalerieEntretiens` reste un
composant serveur : il prépare les données et **rend les vingt-deux articles**,
qu'il passe déjà faits. `GalerieFenetre`, client, ne fait que choisir lequel
montrer. C'est ce qui garde `avis.ts` et ses cinq cents kilooctets hors du paquet
JavaScript, et ça n'a pas changé avec la refonte : un seul article est dans le
DOM à la fois, donc **un seul lecteur Wistia peut exister**.

**Une `key` sur le bloc de contenu**, et elle fait deux choses : elle démonte le
lecteur du précédent, ce qui coupe son son, et elle remet le défilement en haut.
Sans elle, on arrive au milieu de l'article suivant.

**Un renvoi vers un autre entretien change la fenêtre au lieu de la fermer.** Les
articles se citent entre eux, et `versImmersion` transforme ces renvois en ancres
vers la carte. Tant qu'il y avait une fenêtre par carte, tout ce qu'on pouvait
faire était fermer et laisser le navigateur sauter à la carte, qu'il fallait
ensuite rouvrir. Les autres ancres, `#avis`, gardent l'ancien sort : il n'y a pas
de fenêtre à ouvrir, on ferme et on ne bloque pas le saut.

**Un état et non deux.** `index: number | null` plutôt qu'un booléen et un index
séparés : un seul état ne peut pas se contredire, là où deux finissent par dire
« fermée sur l'entretien 7 ».

**La hauteur de la fenêtre est comptée, pas choisie.** Le bouton « Fermer » fait
36 px, son écart au panneau 12, et on laisse 12 px au-dessus et en dessous : le
panneau vaut la hauteur d'écran moins 72. Les proportions rondes, 82 % puis 90,
ne valaient rien ici : ce qu'on doit loger sous le panneau est un bouton, et un
bouton a une hauteur en pixels, pas en pourcentage d'écran.

**Et une carte qui ouvre une fenêtre ne reçoit jamais son `pointerleave`.** La
fenêtre la recouvre, donc le pointeur n'en sort pas : elle restait inclinée
derrière le voile, et on la retrouvait de travers au milieu de vingt et une
cartes à plat. `CarteInclinable` se remet donc à plat **au clic**, qui est le
moment où l'on passe à autre chose.

### La gélule sait sur quoi elle est posée, et c'est ce qui décide de son encre

Trois surfaces, trois traitements, et la troisième vient d'une erreur. `image`
est la photographie du hero, sombre dans les deux thèmes : blanc en dur. `page`
est une surface de thème : jetons de thème, fond presque transparent. `voile` est
le voile d'une fenêtre ouverte, et c'est le cas piégeux : **il est sombre dans
les deux thèmes, mais l'encre, elle, suit le thème.** Une gélule `page` y devenait
de l'encre sombre sur du sombre en thème clair, et on ne lisait plus rien. Elle
prend donc une vraie surface sous le texte, `bg-card/85` et son flou, qui est le
verre du bouton de fermeture d'origine.

Le bouton « Fermer » de la fenêtre des entretiens est cette gélule, sur demande
de Rémy, avec sa lumière qui tourne en `--destructive`. Pas le rouge du livre :
celui-là est la couleur d'un objet, une couverture, et ce fichier interdit de
l'étendre.

### Le geste d'inclinaison est écrit une fois, et sa lueur se décide par carte

Les cartes d'offres de l'accueil s'inclinent sous le pointeur depuis longtemps.
Rémy a demandé le même geste sur les cartes d'entretien d'`/immersion`, en citant
celles-là : il est donc **sorti dans `CarteInclinable`** plutôt que recopié. La
formule des angles, le signe inversé de l'axe X, les deux durées de transition et
la pose de la lueur avant son allumage sont des réglages trouvés une fois, qui
n'ont aucune raison d'exister en deux exemplaires.

**`carte-offre.tsx` garde encore sa propre copie**, et c'est une dette assumée :
la porter au composant partagé touche l'accueil, que Rémy n'a pas demandé à
modifier. Le jour où on y revient, c'est le même geste qu'on retire.

**La couleur de la lueur n'est pas la même aux deux endroits, et les deux se
tiennent.** Sur les cartes d'offres elle est blanche, sur décision de Rémy : le
fond y a déjà ses trois halos, et un halo coloré de plus teinte la carte. Sur les
cartes d'entretien elle est **bleutée en thème clair**, sur sa demande : elles
sont posées sur `bg-card`, une surface neutre, que le reflet éclaire sans rien
salir. Ce qui teinte une carte déjà colorée éclaire une carte qui ne l'est pas.

**L'intensité se règle par thème, et c'est contre l'intuition** : sur un fond
presque noir, un reflet à trente pour cent est déjà une lampe, là où sur un fond
presque blanc il s'efface. Le réglage tient dans une variable et non dans deux
dégradés écrits côte à côte.

**Et sur les cartes d'entretien, ce n'est pas seulement la force qui change d'un
thème à l'autre, c'est le sens.** Rémy voulait « la sensation qu'on joue avec la
lumière ». Une seule tache claire ne pouvait pas y arriver sur une carte presque
blanche : **il n'y a pas de place au-dessus du blanc.** La lueur y est donc
double, une tache claire sous le pointeur et une tache sombre au point opposé,
`calc(100% - x)`. Ensemble elles font basculer la carte du clair au sombre selon
l'endroit qu'on vise, ce que l'œil lit comme une surface qui prend la lumière.
L'ombre porte l'effet sur fond clair, la clarté sur fond sombre.

**La lueur passe au-dessus du contenu, pas dessous**, et c'est une correction.
Dessous, elle n'éclairait que les marges : le fond de la carte et l'affiche sont
opaques et la cachaient là où il y a justement quelque chose à regarder. Elle
porte donc `pointer-events-none`, sans quoi elle prendrait le clic.

**Et un seul geste par objet.** La carte montait aussi de deux pixels au survol
et son affiche zoomait : trois mouvements pour un même objet se contrarient.
L'inclinaison les remplace tous, et elle porte déjà son ombre.

### Dans une grille, les actions s'alignent entre elles

Deux cartes côte à côte n'ont jamais des textes de même longueur. Si le bouton
suit son paragraphe, il se retrouve dix pixels plus haut dans une carte que
dans l'autre, et l'œil le voit immédiatement.

La recette tient en deux classes, et elle vaut pour toute grille de cartes,
d'offres ou de tarifs :

- **`h-full` sur la carte**, pour qu'elle occupe toute la hauteur de sa cellule
  au lieu de s'arrêter à son contenu.
- **`mt-auto` sur le bloc d'action**, pour qu'il soit poussé au bas de cette
  hauteur. L'espace au-dessus se règle avec un `pt-*` sur ce bloc, pas avec un
  `mt-*`, qui entrerait en conflit avec le `mt-auto`.

Même principe pour les autres éléments répétés d'une carte à l'autre : un titre
sur deux lignes ne doit pas décaler ce qui le suit dans la carte voisine.

### Une valeur partagée n'habite jamais dans un module `"use client"`

Un composant serveur qui importe une constante d'un fichier marqué
`"use client"` **ne reçoit pas la valeur**. Next remplace chaque export d'un
module client par une **référence client**, c'est-à-dire une fonction qui
désigne l'export à travers la frontière. La constante arrive donc sous forme de
fonction.

C'est arrivé à `HAUTEUR_ENTETE`, qui vivait dans `en-tete.tsx`. La page d'un
avis s'en servait pour caler un élément collant : `top: HAUTEUR_ENTETE + 16`
rendait `style="top:function() {…}"`, que le navigateur jette. L'élément n'avait
donc plus de décalage, et **un élément collant sans décalage ne colle jamais**.

**Rien n'échouait.** Pas d'erreur de type, pas d'avertissement au build, pas de
message dans la console : simplement, l'effet ne se produisait pas, et on le
cherche dans le CSS pendant des heures. Le seul endroit où ça se voyait était le
HTML servi.

La valeur vit donc dans `lib/entete.ts`, un module neutre que les deux côtés
importent. La règle vaut pour toute donnée partagée, pas seulement pour celle-là.

### `tailwind-merge` ne voit pas `dark:` comme un conflit

Une classe passée de l'extérieur à un composant de registre **ne gagne pas
toujours**. `cn()` résout les conflits par groupe de propriété, mais il traite
`bg-white` et `dark:bg-input/30` comme deux groupes distincts : les deux
survivent, et en thème sombre c'est la préfixée qui l'emporte.

C'est arrivé aux flèches du carrousel. La variante `outline` du bouton shadcn
pose `dark:bg-input/30` et `dark:border-input` ; le `bg-white` posé par-dessus
n'a rien écrasé du tout en sombre, le fond est retombé à 30 % d'opacité, et le
glyphe en `--bande-nuit` par-dessus valait **1,14:1**, c'est-à-dire rien. À
l'œil, la pastille avait simplement l'air un peu grise : c'est la mesure qui
l'a trouvé, pas le regard.

**Donc : dès qu'on repeint un composant de registre, on double la classe en
`dark:`.** Et on vérifie la couleur calculée dans les deux thèmes plutôt que de
regarder une capture.

**Le même piège vaut entre un fond et un dégradé.** `ScrollProgress` de MagicUI
pose `bg-linear-to-r` avec trois teintes, c'est-à-dire une `background-image` ;
`bg-primary` pose une `background-color`. Deux propriétés différentes, donc
aucun conflit aux yeux de `cn()` : les deux survivent et l'image l'emporte. Il
faut `bg-none` pour que le bleu se voie.

**Et un troisième, dans la même famille : Tailwind v4 pose les translations sur
la propriété `translate` et non sur `transform`.** Une transition écrite
`transition-[transform,…]` n'anime donc rien, la montée se produit d'un coup, et
`getComputedStyle` rend `transform: none`. Ça ne lève aucune erreur. C'est
`transition-[translate,…]` qu'il faut.

### Un carrousel centré ne peut pas avoir à la fois une grande carte et des voisins entiers

C'est de la géométrie, pas du goût, et ça évite d'y revenir. Dans un carrousel
centré, le voisin commence exactement là où finit la carte courante : son centre
est à une largeur de carte du centre de l'écran. Pour qu'il tienne entier, il
faut `largeur × (1 + échelle ∕ 2) ≤ 50 %`, soit **36 % de la zone au maximum**,
390 px sur un écran de 1440.

On a donc le choix entre une carte étroite et des voisins tranchés par le bord.
Le site a essayé les deux : les voisins coupés donnaient des demi-visages
sectionnés à la verticale. La troisième voie est de renoncer aux voisins,
`basis-full`, et de dire autrement qu'il y en a d'autres. Le rang de miniatures
le dit mieux : on ne devine plus combien il y en a, on les voit.

Calendly, dont la forme est reprise, s'en tire parce que ses tuiles sont des
portraits étroits. Une vidéo en 16/9 n'a pas cette chance.

### Une bande noire dans une vidéo se recadre des deux côtés, ou pas du tout

Les témoignages sont des appels à deux : l'enregistrement porte ses propres
bandes noires, la moitié de la hauteur sur huit d'entre elles. Wistia n'expose
qu'une image, celle-là, donc « prendre une autre miniature » n'existe pas.

Le cadre est en **2,4/1** plutôt qu'en 16/9, ce qui les fait disparaître sans
toucher au fichier. Mais recadrer l'affiche seule ne suffit pas : au clic, le
lecteur reprend la main, sert sa vidéo en 16/9 et soit fait sauter la hauteur du
cadre, soit rétrécit l'image pour la faire tenir, ce qui remet des bandes sur
les côtés. L'iframe reçoit donc `fitStrategy=cover`, qui lui demande de remplir
en rognant. **Affiche et lecteur se recadrent ensemble, ou on a juste déplacé le
problème d'un quart de tour.**

Le rapport n'est pas choisi à l'œil : les affiches ont été relevées au
pixel en lisant leur luminance ligne par ligne. Leur contenu finit toutes à la
même ligne et la plus haute commence à 48 sur 360 ; 2,4/1 découvre la bande 47 à
313, donc ne coupe le contenu d'aucune. Ce qui reste de noir est dans la vidéo
et ne s'enlève qu'en la réexportant.

### Un raccord se juge aussi sur la matière, pas seulement sur la couleur

La bande des résultats se raccorde à la page par le bas sans lèvre ni voile :
c'est la progression elle-même qui finit sur `--background`. Elle ne le faisait
pas. Le commentaire de `globals.css` l'affirmait déjà, mais la progression
s'arrêtait sur `--bande-pale`, un lavande clair, contre le beige de la page :
il restait une couture nette que personne n'avait vérifiée parce que le
commentaire disait le contraire. **Un commentaire n'est pas une vérification.**

Une fois la couleur corrigée, le trait était toujours là, et pour une autre
raison : **le grain**. Il couvrait la bande d'`inset: 0` et s'arrêtait net à son
bord. Sur la dernière ligne de pixels, la couleur était déjà celle de la page
des deux côtés, mais texturée d'un côté et lisse de l'autre, et cette
différence de matière dessinait exactement la ligne que la couleur ne dessinait
plus. Le grain s'éteint donc au masque sur son dernier cinquième.

La leçon vaut pour tout raccord : quand deux surfaces se touchent, il faut que
**tout** se raccorde, la couleur, le grain, l'ombre, le flou. Une seule couche
qui s'arrête franchement suffit à produire une ligne, et on la cherche
longtemps dans la couleur.

### Le flou va derrière, jamais devant

Ce qui passe **sous** une fenêtre se brouille ; la fenêtre elle-même reste opaque.

- `backdrop-blur` de six pixels sur le **voile** de `dialog`, `alert-dialog` et `sheet`.
- Fonds pleins partout ailleurs : `bg-popover` pour les menus, bulles et listes,
  `bg-background` pour les fenêtres et panneaux.
- Le rayon du flou s'écrit **en toutes lettres** : `blur(var(--x))` est
  silencieusement jeté par le compilateur CSS.

**Première exception : les deux capsules de l'en-tête.** Elles sont reprises de
passionfroot à l'identique, sur décision de Rémy : rayon de 12 px et non 5,
dégradé blanc translucide, `backdrop-blur-md` et filet intérieur. Elles flottent
au-dessus de l'image du hero, et c'est le flou qui les fait tenir. L'exception ne
couvre **que** les deux capsules : à l'intérieur, les entrées, le bouton et le
panneau déroulant sont à 5 px comme partout.

**Seconde exception : la notification de `/preparation`**, décrite plus bas.
La carte de cookies en a longtemps été une, et elle ne l'est plus : c'est
désormais une bannière opaque collée au bas de l'écran, sur le modèle fourni par
Rémy : une carte pleine largeur sur téléphone, une barre sur ordinateur. Son dessin vit **dans `public/cookies.css` et nulle part ailleurs** : GTM
pose CookieScript sur plusieurs domaines, dont ClickFunnels, où le CSS de ce site
n'existe pas. Une balise de GTM y charge ce fichier, qui ne doit donc dépendre de
rien : chaque jeton y a sa valeur de repli.

**Troisième exception : le panneau des menus déroulants de l'en-tête.** Même
`card/85`, même flou de douze pixels, sur insistance de Rémy. C'est celle des
trois qui se justifie le mieux : ce panneau **sort** d'une capsule en verre, il
lui est accroché, et un panneau opaque accroché à une capsule translucide se lit
comme deux objets étrangers posés l'un sous l'autre.

**Quatrième exception : le disque de lecture**, décrit plus haut.

**Cinquième : le bouton « Fermer » de la fenêtre des entretiens.** Une pilule de
verre, centrée sous le panneau, sur demande de Rémy. Elle se justifie comme les
capsules : ce bouton flotte au-dessus du contenu de la page, déjà flouté par le
voile du dialogue, et c'est le verre qui le fait tenir sur un fond dont on ne
sait rien. Il est **sous** le panneau et non au-dessus : on ferme une fenêtre
quand on a fini de lire, et on finit de lire en bas.

**La notification de `/preparation`** flotte en bas de l'écran et porte le verre
des capsules au pixel : `card/85`, flou de 12 px, filet intérieur en `--border`. Deux essais l'ont précédée et ont été écartés par Rémy, une
bande bleue fixée en haut puis la gélule du hero posée au-dessus de l'en-tête :
le haut appartient à l'en-tête. Elle est faite de briques de registre, sur
demande de Rémy : Sonner pour la notification, et pour « Fermer » le bouton
« Voir plus » du mur d'`/immersion`, `BoutonScintillant` à 25 px. Le texte porte
le surligneur jaune de l'accueil et son animation, par `surligner` et
`Apparition`. La vignette de la vidéo tient la place d'une icône, et en large
elle prend la hauteur du texte. Une lumière `BorderBeam` a fait le tour de la
carte, puis a été retirée par Rémy.

Elle joue un « toudoum » synthétisé à son arrivée, trois secondes après le
chargement. **Il ne sonne que si le navigateur le permet** : sans un clic ou une
touche préalable, Chrome, Safari et Firefox gardent le son coupé, et on ne
rejoue pas au premier clic, ce qui ferait sonner la page au mauvais moment.

Ces cinq exceptions couvrent tout ce qui a le droit de flouter par-devant. Une
sixième ne s'ajoute pas parce qu'elle irait bien : elle se décide, et elle
s'écrit ici.

### L'habillage de l'en-tête suit la page, jamais le défilement

L'en-tête s'habille en blanc translucide **seulement quand une bande sombre
passe réellement dessous**. Le hero marque la sienne d'un `data-bande-sombre`,
et l'en-tête observe cet élément ; une page qui n'en déclare pas démarre et
reste en habillage de page.

La première version comparait `scrollY` à 120 px. Ce seuil décrivait le hero de
l'accueil et rien d'autre : en haut des cinq autres pages, qui n'ont pas de
bande sombre, l'en-tête restait blanc sur beige, soit **1,17:1**. Un nombre nu
qui décrit implicitement une page ne survit pas à la deuxième page.

### Une section peut avoir sa couleur, si l'objet qu'elle montre en a une

Le site est bleu, `--primary`. La section du livre est rouge, `--livre`, et
c'est la seule exception : c'est le seul écran qui montre un **objet ayant déjà
sa couleur**. La couverture de `Digital Selfmade` est d'un rouge franc, et
poser un bouton bleu à côté aurait fait cohabiter deux couleurs dont aucune ne
répond à l'autre.

Le rouge n'est pas choisi, il est **relevé dans l'image** : #e40d3a, au
compte-gouttes dans l'aplat de la couverture.

**Deux jetons, pas un.** Un plein et un creux ne demandent pas la même chose au
même rouge.

- `--livre` porte le plein, donc du blanc dessus : 4,75:1, juste au-dessus du
  seuil. Il ne change pas d'un thème à l'autre, parce qu'une couverture de livre
  n'a pas deux couleurs selon l'heure.
- `--livre-texte` porte le creux, donc le rouge sur la carte. En clair il
  descend à #c4092f pour tenir 6,13:1 sur `--card` ; en sombre il **remonte** à
  #ff5c7a, un rouge foncé sur #16161a étant illisible.

Le jour où une autre section montrerait un objet ayant sa couleur, elle se
décide et elle s'écrit ici. Ce n'est pas une permission d'ouvrir une palette.

### Les gélules du hero d'immersion : une lumière qui tourne, et un violet qui dit « IA »

Les quatre gélules du hero d'immersion portent une lumière qui fait le tour de
leur bord, sur demande de Rémy. **La recette est celle de `ShimmerButton`**, le
composant MagicUI dont le bouton scintillant du site se sert déjà : un dégradé
conique qui tourne sur lui-même dans une boîte qui glisse d'un bord à l'autre.
Ses deux animations et leurs images-clés sont donc déjà dans `packages/ui`, il
n'y avait rien à installer.

**Ce n'est pas le composant lui-même, et ça ne pouvait pas l'être** : c'est un
`button`, et une gélule ne se clique pas. Poser un bouton là aurait annoncé une
action qui n'existe pas. La recette est reprise en trois `span` décoratifs.

**Le voile de verre couvre toute la gélule d'un seul tenant, et la lumière passe
derrière lui.** Le verre étant très translucide, elle le traverse et fait le tour
du bord ; il n'y a aucun espace ménagé pour la laisser voir.

**Il y en a eu un, et il a coûté trois tentatives.** Le `backdrop` du bouton de
registre est rentré d'un pixel, et la première version a fait pareil : la lumière
passait dans cet anneau. Mais un anneau ménagé pour un effet **existe aussi les
trois secondes où l'effet est ailleurs**, et celui-là laissait voir la
photographie au travers, ce qui se lisait comme une rainure sombre.

Le remplir du même blanc n'a pas suffi, et c'est la leçon qui mérite d'être
écrite : **un blanc à six pour cent posé sur une photographie nette n'a pas la
couleur du même blanc posé sur la même photographie floutée.** Un pixel suffit à
voir la différence. Tant que l'anneau n'avait pas le `backdrop-blur` du voile, il
restait plus sombre que ce qui l'entourait ; et le lui donner aurait fait deux
couches de verre à l'intérieur pour une seule sur l'anneau, donc une couture
inverse. La seule sortie était de supprimer l'anneau.

**Ce qui a été essayé et jeté : rogner la lumière au filet par un masque**, à la
façon de `BorderBeam`. Le masque était juste, mais `@container-[size]` pose
`contain: paint`, qui interdit à l'enfant de peindre dans la bande de bordure :
le masque ne gardait que cette bande, l'enfant ne pouvait pas y aller, et
**l'effet disparaissait entièrement**. Rien n'échouait, rien ne s'affichait. La
famille est connue dans ce fichier : une règle qui est là et n'agit pas.


**Une seule teinte par gélule, et elle sert à tout.** Le point, l'étoile et la
lumière la lisent dans `--teinte`, donc ils ne peuvent pas se désaccorder. Vert
`--icone-resultats` sur trois, violet `--etincelle` sur la quatrième.

**`--etincelle` est un jeton de plus, et il se justifie comme `--livre`.** Le
site est bleu ; ce violet dit « IA » et ne dit que ça, à un seul endroit. Il **ne
change pas d'un thème à l'autre**, comme `--or` et pour la même raison : la
gélule flotte sur la photographie du hero, sombre dans les deux thèmes, et une
valeur qui s'assombrirait en thème clair y disparaîtrait. C'est exactement le
sort qu'aurait connu `--etoile`, qui vaut #9a7200 en clair. Un deuxième emploi de
ce violet se décide et s'écrit ici.

**C'est le contenu qui dit quelle gélule porte l'étoile**, un champ `etincelles`
dans `contenu/immersion.ts`, et non le composant qui reconnaîtrait « IA » dans un
libellé. Un motif sur du texte aurait marché jusqu'au premier renommage, et
personne n'aurait su pourquoi la gélule a changé d'allure.

**Deux effets, deux raisons de les couper sous mouvement réduit**, et aucune des
deux n'est celle qu'on croit :

- **La lumière est en CSS**, donc la règle globale la neutraliserait toute
  seule. Mais neutralisée, il resterait **un quart de dégradé conique figé en
  travers de la gélule**. On ne la ralentit pas, on ne la rend pas : une
  animation arrêtée n'est pas toujours une image acceptable.
- **Le grossissement au survol** est une transition, donc ramené à 0,01 ms par
  la même règle : la gélule grossirait quand même, d'un coup. C'est la
  réparation déjà faite pour le texte roulant, et elle vaut ici. Les classes de
  survol ne sont posées que si la préférence ne demande rien.

**Et la mise à l'échelle s'anime sur `scale`, pas sur `transform`.** Tailwind v4
pose les échelles sur la propriété `scale`, comme il pose les translations sur
`translate` : `transition-[transform]` n'anime rien et la gélule saute. C'est la
troisième fois que ce piège se présente dans ce dépôt.

### Deux actions d'importance comparable font deux boutons, un plein et un creux

C'est la paire de l'en-tête, « Découvrir » plein et « Connexion » creux, et elle
vaut partout. Un lien souligné à côté d'un bouton de 56 px se lit comme une note
de bas de page : il est légitime quand la seconde action est secondaire, il ment
quand elle ne l'est pas. Acheter le livre et en télécharger le chapitre offert
sont deux chemins comparables, et beaucoup prendront le second d'abord.

Le creux a la **même hauteur et le même rayon** que le plein, sinon les deux se
lisent comme deux objets voisins et non comme une paire. Sa bordure est en
`currentColor` : elle ne peut donc pas diverger de son texte, et elle tient
d'office ses 3:1 dès que le texte tient ses 4,5.

`BoutonScintillant` prend sa couleur par la propriété `fond`, une valeur CSS,
jamais une classe : le fond est écrit à deux endroits, le bouton et le masque
qui rentre son liseré de `--cut`, et ces deux-là doivent être la même couleur
au bit près, sinon le liseré change de teinte au lieu de scintiller.

**Un libellé long ne se coupe pas tout seul sans qu'on le vérifie.**
`whitespace-nowrap` sur un bouton posé dans une carte en `overflow-hidden`
produit la pire panne qui soit : le texte sort du bouton, la carte le coupe en
plein mot, et **la page ne déborde pas**, donc rien ne le signale. Un `nowrap`
se borne toujours à la largeur où il tient, `sm:whitespace-nowrap` et pas
davantage, et la hauteur se déclare en `min-h-*` pour que le bouton grandisse au
lieu de rogner son propre texte.

### La preuve autour de la couverture du livre

Sur demande de Rémy : le nombre de commandes au-dessus de l'image, la note en
dessous, avec ses étoiles et la mention de la source.

**Les deux chiffres sont les siens et restent à confirmer.** Il a dicté « plus de
5 000 commandes » et « genre 4,7 sur 5 ». Le « genre » est le problème : sur une
page commerciale, une note affichée est une allégation, et le droit européen
demande qu'elle corresponde à des avis réels et vérifiables. Amazon refuse les
requêtes automatiques, donc **la note n'a pas pu être relevée à la source** : elle
est écrite telle qu'il l'a dite, et c'est à lui de la vérifier sur sa fiche.

**Aucun balisage `AggregateRating`, et il ne faut pas en ajouter.** La règle des
avis vaut ici comme ailleurs : une note qu'une entreprise publie sur elle-même
est exclue des résultats enrichis depuis 2019 et expose à une pénalité manuelle.
La note est affichée pour un lecteur, pas déclarée à un moteur.

Deux points de fabrication :

- **Le remplissage des étoiles est calculé depuis le nombre**, pas dessiné : la
  rangée pleine est coupée à `note / 5` au-dessus d'une rangée vide. Le dessin ne
  peut donc pas dire autre chose que le texte le jour où la note change.
- **La note est aussi écrite en toutes lettres**, « 4,7 sur 5 ». C'est ce qui la
  rend lisible d'un lecteur d'écran et ce qui dispense les étoiles d'atteindre
  seules le seuil d'une information graphique. Elles le tiennent quand même :
  `--or` tombe à 1,89:1 sur `--accent` en thème clair, d'où `--etoile`, qui
  change de valeur selon le thème.

### « Mes dernières vidéos » : trois chaînes, une vidéo chacune

Sur demande de Rémy, sous la section du livre. Trois fiches, une par chaîne, au
dessin de celles du blog : image en 16/9, date, titre, et une ligne en bas qui
porte le nom de la chaîne, puisque c'est ce qui distingue les trois.

**Ces fiches mènent à YouTube et n'ont pas de page ici, contrairement aux
articles de la lettre, et ce n'est pas une inconséquence.** Le flux Substack
porte le corps entier de l'article, donc il y a de quoi faire une page. Le flux
Atom de YouTube ne porte qu'un titre, une date, une vignette et une description :
**ni la durée, ni les sous-titres**, ce qui interdit au passage le `VideoObject`
que le projet exige. Une page par vidéo ne contiendrait qu'un lecteur embarqué et
trois lignes, c'est-à-dire une page vide pour un moteur.

Le flux n'expose que **les quinze dernières vidéos**, ce qui suffit pour n'en
prendre qu'une. Il est public et sans quota, contrairement à l'API Data v3.

Trois détails qui se sont décidés en écrivant :

- **Les trois flux se lisent en parallèle.** Trois attentes qui se suivent
  s'additionnent dans le rendu ; lancées ensemble, elles coûtent la plus lente.
  Et une chaîne qui tombe n'emporte pas les deux autres.
- **Les shorts sont écartés.** Leur vignette est un portrait, recadré de force
  dans une fiche en 16/9.
- **La vignette est `hqdefault`, recadrée en 16/9 par la fiche.** Elle existe
  pour toute vidéo, là où `maxresdefault` manque sur celles qui n'ont jamais été
  servies en haute définition, et une vignette absente rend une image cassée sans
  que rien ne le signale. Elle est en 4/3, donc c'est le cadre qui porte le
  rapport et l'image qui le remplit.
- **La section ne s'affiche pas si elle n'a rien.** Un titre seul au-dessus du
  vide est pire que pas de section.

### Le pied de page suit l'en-tête, entrée pour entrée

Sur demande de Rémy, et c'était déjà la règle. Sa troisième colonne s'appelle
« Chaînes YouTube » et reprend la colonne droite du menu ; « Espace membre » en
est sorti, parce que ce n'est pas une page du site mais la porte d'entrée des
clients, et qu'elle reste dans l'en-tête à côté de « Connexion ».

**Mais le pied de page tient la carte du site, donc il porte ce que l'en-tête ne
porte plus.** `/podcast` a quitté le menu quand « Profit, liberté, no stress » est
devenu un lien vers la chaîne : la page existe toujours et liste tous les
épisodes, elle est donc dans la colonne « Ressources » sous « Épisodes du
podcast », et c'est son seul chemin. Suivre l'en-tête ne veut pas dire s'y
réduire.

### La page des résultats est un sommaire, pas une page de vente

Trois décisions de Rémy, prises ensemble et qui se tiennent.

**Deux témoignages par ligne**, et la grille est plus étroite que la section qui
la porte, recentrée en `max-w-4xl`. Chaque carte porte désormais une phrase sous
le nom : à trois colonnes, cette phrase tombait sur trois lignes et les cartes
cessaient d'avoir la même hauteur de texte.

**Chaque carte porte sa phrase**, et elle n'est pas facultative : `description`
dans `temoignages`. Elle est **tirée de l'article de la personne**, jamais
inventée, et chaque chiffre qui y figure est prononcé dans l'entretien. Elle
reste courte parce qu'elle sert aussi de légende sur l'affiche du carrousel
d'accueil, où deux lignes de texte blanc sur une image deviennent illisibles.

**Aucun appel à l'action en bas de page.** Quelqu'un qui arrive au bout de ce
sommaire n'a pas encore lu un seul témoignage : lui proposer de réserver un
appel à cet endroit lui demande de décider avant de savoir. L'appel est au bon
endroit dans chaque article, au milieu et à la fin, une fois le parcours
raconté.

### Le pied de page est une carte, et ce qui est légal en sort

La forme vient du pied de page de functionhealth.com, fournie par Rémy : une
grande carte à ombre détachée des bords, le nom en haut à gauche, les colonnes
de liens en dessous, puis une rangée basse avec les réseaux à gauche et les
mentions à droite. Le copyright et les avertissements se posent **sous** la
carte, en petit.

**C'est ce découpage qui fait le travail, pas l'ombre.** Un pied de page
classique met les mentions, les liens et l'avertissement sur le même rang, et
le regard ne sait plus ce qu'il doit lire. Ici la carte contient ce qui sert à
naviguer ; ce qui est dessous n'est plus de la navigation, et la mise en page le
dit avant qu'on ait lu un mot. Les mentions restent **dans** la carte parce que
ce sont des pages du site, donc de la navigation ; l'avertissement est un texte
qu'on ne clique pas.

Il n'y a **pas de filet** entre la carte et les avertissements. La carte a déjà
son bord, son ombre et sa couleur : un trait de plus au même endroit ne sépare
pas mieux, il ajoute une ligne à regarder.

La dernière colonne ne porte **pas de formulaire**, contrairement à la
référence. Le site n'a ni base ni envoi d'emails, et un champ qui ressemble à
une inscription sans en être une est pire que pas de champ. Elle porte l'appel
vers Funnels Club, qui est ce que le pied de page a de plus utile à proposer à
quelqu'un arrivé jusqu'en bas.

Le rayon de la carte est `--rayon-jonction` et non 5 px : elle fait presque
toute la largeur de l'écran, c'est exactement le cas que l'exception d'échelle
décrit.

### Pas de tiret cadratin

Aucun `—` ni `–` dans un texte affiché à l'écran : libellés, messages, titres.
Une incise devient une virgule ou des parenthèses, une rupture un deux-points ou
deux phrases, un séparateur `Nom — Titre` un point médian `Nom · Titre`.

---

## Le hub de retargeting : `/hub`, fermé, non indexé, sans un montant

Le hub est la page d'arrivée des publicités de reciblage. Trois routes :
`/hub` porte **la formation gratuite**, `/hub/resultats` le sommaire des
entretiens, `/hub/<nom>` chacun d'eux. Le dessin est celui du site au pixel
près ; tout ce qui l'en distingue vient de deux contraintes, les règles
publicitaires de Meta et le fait qu'on n'en sorte pas.

**L'accueil du hub est la formation et non le sommaire**, sur décision de Rémy :
un visiteur de reciblage a souvent déjà vu cette vidéo, et c'est par elle qu'on
le reprend. Les entretiens viennent après.

### La conformité est mécanique, jamais surveillée

**Meta examine la page d'arrivée, pas seulement l'annonce.** Ce qui déclenche le
refus n'est pas le témoignage, c'est le témoignage **centré sur l'argent gagné
plutôt que sur le problème résolu**. Dix-huit des vingt-deux articles portaient
un montant dans leur `h1`.

**On retire, on ne réécrit pas.** Un paragraphe, une citation ou un tour de
parole qui porte un montant est retiré en entier ; il n'est jamais reformulé.
Ce sont les mots de vraies personnes. Seuls les en-têtes, qui ne peuvent pas
disparaître sans laisser une page sans titre, ont une version propre au hub dans
`contenu/hub.ts`. **Elle est écrite par l'agent, ce que ce fichier interdit
partout ailleurs**, sur consigne explicite de Rémy, et elle est à valider par
lui.

**Ce qui se reformule ne se dénature pas.** Le sous-titre de la formation
annonçait « du lancement jusqu'à 6 ou 7 chiffres par an ». Une première
correction l'avait remplacé par une description de ce que la vidéo contient ;
Rémy l'a refusée. Ce qui n'est pas publiable, c'est la destination chiffrée, pas
la promesse d'accompagnement : **seule la fin de la phrase change**.

**Le contrôle jette au build.** `controlerLeHub` relit tout ce que chaque page
s'apprête à servir, `controlerLesPassages` vérifie que les passages désignés
existent encore dans `avis.ts`. Ils ont déjà attrapé trois fuites que le serveur
de développement ne montrait pas : le libellé du bandeau « l'autre entretien »,
et deux titres de section d'Olga et de Sandrine. Corollaire : **on ne contrôle
que ce qu'on affiche**, la valeur qui décide du rendu et celle qui part au
contrôle étant la même variable.

**Le mot « euro » compte autant que le symbole.** La moitié des montants sont
écrits en lettres. Une expression qui ne cherchait que des chiffres annonçait
deux paragraphes à retirer ; il y en avait soixante-cinq.

**Et un motif malin vaut moins qu'une liste écrite.** Les résultats relatifs,
« leur chiffre a triplé », échappent au filtre. Un motif « chiffre » près de
« triplé » attrapait aussi « doubler la publicité ne doublait pas le chiffre »,
qui dit exactement le contraire. `passagesRetires` les liste donc un par un,
avec leur raison : une règle qui retire du texte juste ne se voit pas non plus.

### Le piège que le texte ne montre pas : treize affiches sur vingt-deux

**Treize affiches portent le résultat incrusté dans l'image**, et aucun contrôle
sur des chaînes de caractères ne pouvait les voir. Meta lit le texte des images,
et c'est même le premier endroit où il le cherche.

**Elles ne sont pas un seul et même problème**, et c'est ce qu'un relevé à l'œil
avait manqué. La luminance lue ligne par ligne sur les vingt-deux fichiers
sépare deux familles : **huit** portent leur phrase dans la bande noire
au-dessus de l'image, **cinq** sont des captures plein cadre où la phrase est
posée sur les visages.

Les huit ont donc une affiche à elles dans `public/temoignages-hub`, fabriquée
en deux temps avec `sips` : recadrage sur la bande d'image, puis remise aux
cotes d'origine sur du noir pur. Le résultat est **l'affiche d'origine dont les
bandes ont été repeintes** : mêmes cotes, même cadrage, rien de déformé, et plus
une lettre. Les cinq autres restent écartées ; leur réparation est une
réexportation des vidéos, pas du code.

**Tout passe par `afficheHub`**, la vignette du sommaire comme le lecteur de
l'article : si la carte prenait la version nettoyée et le lecteur l'originale,
la phrase reparaîtrait à l'endroit précis où l'on regarde la page.

### Rien ne sort du hub, sauf l'appel et les mentions légales

`versHub` réécrit les liens de contenu : les avis restent dans le hub, l'appel
est conservé avec sa balise Hyros, **et tout le reste est déshabillé**, le
libellé restant en texte. Liste blanche, pour la même raison qu'ailleurs : une
adresse qu'on n'avait pas prévue ne peut pas passer.

**Les trois liens légaux sont l'exception, et elle est assumée.** Une page
commerciale européenne sans accès à ses conditions et à sa politique de
confidentialité est moins conforme, pas plus.

**L'en-tête et le pied de page du site s'effacent par `HorsHub`**, un composant
client posé dans `layout.tsx`. Un second layout racine par groupe de routes
serait plus étanche mais demanderait de déplacer toutes les pages existantes.
Conséquence connue : le pied de page reste rendu côté serveur puis jeté, donc
son texte figure dans la charge utile sans être ni visible ni cliquable.

### Le hub ne publie pas les transcriptions

Elles restent sur `/resultats/<nom>`, où elles font tout leur travail : mille
mots de plus sur le bon sujet, et l'accessibilité d'une vidéo pour qui ne peut
pas l'écouter. **Sur le hub, ni l'un ni l'autre ne s'applique** : la page est
interdite d'index, donc aucun moteur ne les lira, et mille mots de parole non
relue sur une page de publicité sont autant d'occasions de retomber sur un
montant ou sur une promesse qu'aucun contrôle n'attrape. Décidé par Rémy.

`AvisHub` ne porte donc plus le champ du tout : une donnée qu'on ne montre pas
n'a pas à traverser la fonction, et la retirer du type est ce qui garantit
qu'elle ne réapparaîtra pas par distraction dans une page future.

### Cinq passages de la lettre changent sur le hub, et aucun ailleurs

La relecture de la lettre avec les règles publicitaires en main a sorti cinq
passages, tous validés par Rémy. Le site principal n'est pas touché : sa lettre
reste mot pour mot celle qu'il a écrite.

- **« des résultats réguliers et prévisibles »** était le passage le plus exposé
  de toute la page, plus que les montants qu'on avait retirés : Meta vise
  explicitement les offres promettant un résultat prévisible ou garanti. La
  phrase parle désormais de la méthode, « simple et répétable », et non du
  résultat.
- **« sur lequel toute une vie peut reposer »** est une promesse de vie.
- **« plus de 1 000 business »** n'est pas une promesse de gain, mais c'est une
  allégation chiffrée à prouver, et elle tombe sous la règle du dépôt sur les
  textes qui comptent leurs éléments.
- **Deux absolus invérifiables**, « les sites internet ne fonctionnent plus » et
  « vous n'obtiendrez jamais aucun client » : le droit de la consommation traite
  une affirmation catégorique comme une allégation à prouver.
- **« très bien vivre de vos connaissances »**, en première phrase, orientait
  toute la lettre vers le revenu.

**Aucun de ces cinq passages n'a d'unité monétaire**, donc `controlerLeHub` ne
les voit pas et ne les verra jamais. C'est la limite du contrôle mécanique, et
elle est structurelle : il cherche une unité, pas une intention. Ce qui ressemble
à une promesse se relit à la main.

**`MessageRemy` prend une couture unique**, `contenu`, plutôt qu'une propriété
par passage : six propriétés facultatives auraient fait six endroits à tenir
d'accord, et la septième correction aurait ajouté la septième. `messageRemy`
étant déclaré `as const`, le type de chaque champ est la phrase elle-même : le
type `Elargi` élargit les littéraux en gardant la forme de l'objet, donc un
champ mal nommé reste une erreur de compilation.

### Ce que le hub a en propre

**Son en-tête** reprend les capsules du site, avec **Funnels.Club et son logo**
à gauche, sans italique : un nom de marque se pose droit, là où le logo du site
reprend un mot penché du hero. À droite, un menu de **deux entrées seulement**,
la formation en tête avec le logo Funnels.Club et les résultats avec la flèche
verte du menu du site. Dix-sept noms dans un panneau demandaient de choisir
avant de savoir. Le déclencheur s'appelle « Menu » : à 375 px, les deux capsules
et la bascule de thème occupaient 366 des 375 pixels disponibles.

Il observe `data-bande-sombre` comme celui du site, parce que la page de
formation pose une image sombre sous lui et que les autres non.

**Son pied de page** est celui du site, avec une seule carte d'offre, l'appel,
et les entretiens à la place des colonnes de liens. Pas de rangée de réseaux :
cinq pastilles sont cinq portes de sortie.

**La barre d'appel fixe** ne vit que sur téléphone. Fond plein et non
`background/95` : à cinq pour cent de transparence, le bouton posé sous la vidéo
transparaissait et on lisait deux fois le même libellé.

### Les vignettes, et ce qu'une mesure apprend

Les affiches du sommaire sont recadrées en **32/9**, et ce rapport est mesuré et
non choisi : sur sept des neuf affiches d'origine, le contenu occupe exactement
les lignes 90 à 269 sur 360, soit la moitié centrale au pixel près. 640 sur 180
donne 32/9, seule valeur qui les découvre sans laisser de noir. Un 2,4/1,
essayé d'abord, laissait encore quarante-trois pixels noirs en haut et en bas.
**Le lecteur de l'article, lui, reste en 16/9** : Rémy avait tranché là-dessus.

L'action de la carte n'est **ni un lien de texte, ni un bouton cerné**. Le
premier ne se distinguait pas d'une phrase ; le second dessinait une cible dans
une cible, la carte entière étant déjà cliquable. C'est une barre pleine et
discrète qui prend la couleur d'action au survol. Son espace au-dessus est un
`pt-*` et non un `mt-*`, qui entrerait en conflit avec le `mt-auto`.

### Deux pannes silencieuses rencontrées sur ce hub

**`--jonction` n'existe que sous `[data-hero]`.** La page de formation reprend
le hero de l'accueil ; sans cet attribut, la variable n'est pas définie,
`calc(var(--jonction) - 96px)` devient invalide et la lèvre blanche perd son
ancrage : elle remonte et se pose en travers du titre. Rien n'échoue, un CSS
invalide est simplement ignoré.

**Un bouton posé sur une photographie ne prend pas de jeton de thème.** Les deux
liens de la formation étaient dans le hero : à 375 px, la vidéo est plus courte,
tout remonte, et le creux se retrouvait en encre presque noire sur un paysage
sombre. Régler la marge aurait marché à une largeur et pas à l'autre. Ils sont
donc **sortis du hero**, dans un bloc qui suit, où la couleur de page est
garantie.

### Ce qui reste à faire, et qui n'est pas du code

- **Les cinq affiches à réexporter** sans leur carton de titre. Chaque ligne
  déplacée d'`affichesEcartees` vers `affichesConformes` ramène son entretien.
- **Relire `contenu/hub.ts`**, dont tout le texte est écrit par l'agent.
- **La vidéo elle-même** porte les mêmes annonces à l'oral.


---

## Un seul rendez-vous d'appel : le « One Call Close »

Depuis le 1er décembre 2026 (Rémy), toute page d'appel réserve sur
« Candidature Funnels Club », 45 minutes (`appel-decouverte-v-clone`),
**remplacé et non doublé** : `/appel-relance-newsletter`
(`reservationYt`, qui réserve par l'API), `/reservation` (Genesis) et les
deux prises d'appel de N (`appelCourseModele`). Les textes qui annonçaient
« 30 minutes » disent 45. Ses questions sont celles de l'ancien
`appel-decouverte-l-clone`, dans le même ordre ; ses choix portent des
espaces en trop chez Calendly, recopiés tels quels dans `reservationYt`.
**`/appel` a quitté cette règle le 14 décembre 2026** (Rémy) : il prend le
formulaire de `/inscription/appel`, voir plus bas.
Le formulaire de `/appel` reprend aussi le téléphone d'un lien d'e-mail
(`telephone=`, relevé par `lib/contact-lien.ts`) : le pays par son indicatif,
le champ par le reste. Le lien complet, pour ClickFunnels :
`go.funnels.club/appel?prenom={{contact.first_name | url_encode}}&nom={{contact.last_name | url_encode}}&email={{contact.email_address | url_encode}}&telephone={{contact.phone_number | url_encode}}&he={{contact.email_address | url_encode}}&el=email-…`.
Une page qui intègre l'iframe part, une fois réservé, là où ce rendez-vous
redirige chez Calendly, la même adresse pour toutes.

## Un tunnel n'est pas une page du site

`/hub`, `/immersion`, `/preparation`, `/appel`, `/thanks`, `/prochaine-etape`, `/strategie`, `/formation-genesis`, `/course-modele` et les pages de témoignage (`/roland`, `/francois` et les autres, voir `lib/pages-temoignage.ts`) sont des **tunnels** : on y arrive par un lien qu'on a
reçu, et la règle est qu'on n'en sort que par l'appel. La liste des racines vit
dans `lib/tunnels.ts`, et `HorsTunnel` la lit pour retirer l'en-tête et le pied
de page du site, qui offriraient sinon une trentaine de portes de sortie.

Un tunnel porte donc les siens, son `robots: { index: false }` dans son
gabarit, et il n'apparaît ni dans `sitemap.ts`, ni dans les menus, ni dans le
pied de page.

**Les liens du contenu se réécrivent, et par liste blanche.** `versHub` et
`versImmersion` listent ce qui reste : l'appel avec sa balise, les renvois qui
restent dans le tunnel, et le reste est déshabillé, le libellé gardé en texte.
Une liste noire se fait contourner par la première adresse qu'on n'avait pas
prévue ; une liste blanche ne peut pas. Ça se vérifie en comptant les liens
rendus, pas en relisant le code : sur les quatorze fenêtres d'`/immersion`, zéro
sortie.

**Ce qui est vrai d'un tunnel se vérifie dans le DOM rendu et non dans le
HTML.** L'en-tête du site y est rendu côté serveur puis jeté : son texte figure
dans la charge utile sans être ni visible ni cliquable. Chercher « Programmes »
dans la source donne donc une occurrence sur une page qui n'en montre aucune.

**`/preparation` est `/immersion` sans sa barre des tâches**, sur demande de
Rémy : son hero, sa galerie des entretiens et sa rangée de l'équipe sont les
mêmes composants, et la capsule de l'en-tête reçoit ses ancres en propriété.
Seul le contenu du hero change : relevé sur `parfait-confirmation`, puis
redicté par Rémy pour le titre et le sous-titre. La consigne « regardez cette
vidéo » est une notification Sonner en bas de l'écran, `ConsigneVideo`. Une
correction faite sur l'un de ces blocs vaut donc pour les deux pages, et
c'est voulu. Les trois mesures de la vidéo, en revanche, sont recopiées dans
les deux gabarits : le jour où l'une change, elle change aux deux.

**`/appel` est le formulaire Calendly de `/inscription/appel`** depuis le
14 décembre 2026, sur demande de Rémy : « Candidature Funnels Club (P) »
(`appel-decouverte-l-clone`, 30 min, `appelCourseModele.calendlyP`), intégré
et prérempli comme sur la page de P (`FormulaireCalendly`), sur fond neutre.
La page ne compte pas dans le tunnel de P et ne pose pas son cookie, mais une
réservation part sur l'événement de P : Calendly la renvoie sur la
confirmation de P, qui la compte sous P. Les textes qui y mènent disent
30 minutes.

**Avant, `/appel` était notre propre réservation** (issue #7), ce que reste
`/appel-relance-newsletter` : ni marque ni photo, comme `/video-vsl`,
dont le bouton mène à `/appel` dans un nouvel onglet. Deux étapes : le jour et
l'heure, lus en direct chez Calendly, puis les coordonnées (prénom et e-mail
repris de l'inscription de `/course`) et les questions de l'événement.
**Le rendez-vous part à Calendly par son API**, côté serveur
(`app/appel/actions.ts`, `CALENDLY_API_TOKEN`, sans préfixe public) ; **plus
aucun formulaire Calendly intégré**, même en repli, sur décision de Rémy :
sans jeton, la page dit que les créneaux ne se chargent pas et propose de
réessayer. **Le jeton doit donc être posé sur Vercel**, en Production. Puis `/thanks`,
avec les noms de paramètres que Calendly emploie.

**Un lien d'e-mail ClickFunnels préremplit le formulaire** :
`go.funnels.club/appel?prenom={{contact.first_name | url_encode}}&email={{contact.email_address | url_encode}}`.
Comme sur `/thanks`, ce sont des données personnelles dans une adresse, sur un
site qui charge GTM : un script en HTML brut, `lib/contact-lien.ts`, les relève
et les retire de l'adresse pendant la lecture du HTML. Il les range dans le
contact de `/course` (sept jours), que le lien remplace (sauf au même e-mail,
où il complète), et ne touche à rien d'autre : `el` et les `utm_*` restent.
L'espace Genesis se sert du même relevé, l'e-mail en moins à retirer.

**`/appel-relance-newsletter` est `/appel` avec une vidéo au-dessus**, sur
demande de Rémy : le formulaire est le même, `BlocReservation`, et les textes et la vidéo
de `funnels.club/appel-relance-newsletter` y sont recopiés au mot près, vouvoiement
compris, dans `relanceNewsletter` de `contenu/appel.ts`. Elle n'a ni jeton de page
ni SDK de ClickFunnels, qui compteraient la visite dans l'étape « Appel » du
tunnel VSL. Son `h1` est le titre de la page, celui du formulaire descend en `h2`.

**Les questions sont recopiées de Calendly**, dans `reservationYt` de
`contenu/appel.ts` : l'intitulé exact (`question`) est ce qui part à
Calendly, l'intitulé affiché (`libelle`) est tutoyé. **L'API de Calendly lit
les questions mais ne les modifie pas** : quand Rémy les change chez
Calendly, on relit l'événement et on recopie, rien de plus, rien de moins.
Le lieu du rendez-vous n'est pas transmis, et c'est voulu.
**La page est forcée au thème clair** par `FournisseurTheme`, qui enveloppe le
fournisseur racine : `next-themes` ignore un fournisseur imbriqué, un
`forcedTheme` posé dans le gabarit de la page n'aurait rien fait.

**`/thanks` suit la structure de `www.funnels.club/thanks-confirmation-2026`
dans le dessin du tunnel**, servie sur `go.funnels.club/thanks` : c'est la
confirmation qu'on reçoit après avoir réservé. **Son haut est celui de
`/form-funnel-thanks`**, sur demande de Rémy, et c'est le même composant,
`TitreConfirmationForm` : ni photographie ni logo, « Félicitations Rémy, ton
appel est réservé pour le samedi 7 novembre à 17 h 30 ! », puis l'alerte
rouge. Ensuite l'étape 1 (une seule carte : vidéo, bouton vert « Confirmer
mon rendez-vous » vers le WhatsApp de l'hôte, récapitulatif ; les consignes
écrites ont été retirées par Rémy),
l'étape 2 et la vidéo de `/preparation`, puis la pile d'entretiens de
`/form-funnel-thanks` (Roland en grand, puis « Découvrir 3 autres
histoires »), sans boutons de réservation, l'appel étant déjà pris. Sa liste
vit une fois, dans `contenu/entretiens-pile.ts`, pour les deux pages. Pas de notification `ConsigneVideo` :
elle y a été, Rémy l'a retirée. Elle est forcée au clair comme `/appel`, et n'a
pas de pied de page.

**`/thanks` lit la réservation que Calendly met dans son adresse**
(`invitee_*`, `event_start_time`, `assigned_to`, `answer_N`), pour tutoyer la
personne avec son e-mail, sa date et son téléphone, lui montrer un
récapitulatif et un bouton WhatsApp vers son hôte. **Ce sont des données
personnelles dans une adresse, et le site charge GTM** : un script en HTML
brut, `lib/reservation-capture.ts`, les relève et les retire de l'adresse
pendant la lecture du HTML, avant l'hydratation donc avant GTM ; seules les
`utm_*` restent. Vérifié : rien dans `dataLayer`. Calendly encode ses valeurs
deux fois, `lib/reservation.ts` défait la seconde couche. Chaque champ est
facultatif, et la page sans réservation reste la page générique. Le
formulaire ne bascule pas en 3D, et le hero ne prend donc pas une hauteur
d'écran. `FormulaireCalendly` écrit l'iframe lui-même, sans `widget.js`, et
un script posé juste après elle lui donne son adresse pendant la lecture du
HTML : elle part sans attendre l'hydratation. Le formulaire reste blanc dans
les deux thèmes, sur décision de Rémy, et son cadre prend la hauteur que
Calendly annonce par `calendly.page_height` : on ne défile jamais dans
l'iframe. **Le cadre fait 72 rem et non 64** : une fois le jour choisi,
Calendly ajoute la colonne des horaires et sa carte demande près de 1 100 px ;
à 1 024, elle restait tassée, la date sur deux lignes et les créneaux écrasés
contre le bord, ce que Rémy a pris pour un bug. **Juger après son animation**,
qui dure deux secondes : une capture prise juste après le clic montre la
colonne qui déborde, à toutes les largeurs. Il déclare l'iframe
`color-scheme: light` : sans cela, en thème sombre, le navigateur peint un fond
blanc opaque autour de la carte de Calendly.

**Le tunnel VSL n'a plus de pied de page**, sur demande de Rémy : ni
avertissement, ni mention des cookies, ni liens légaux, sur `/course`,
`/video-vsl`, `/appel`, `/thanks` et `/prochaine-etape`.

**`/prochaine-etape` est la page de qui répond « NON, je n'ai PAS accès aux
ressources financières »** dans le formulaire d'`/appel`, sur décision de
Rémy : ce choix porte `bloquant` dans `reservationYt`, et le formulaire part
vers cette page **sans rien envoyer à Calendly**, avec le seul prénom en
`invitee_first_name`, que le relevé de `/thanks` retire avant GTM. L'adresse
dit ce qu'on propose et pas ce qu'on refuse, pour ne pas vexer. Le dessin est
celui de `/thanks` en rouge (titre, gélule d'alerte), puis une carte du Funnel
Challenge avec sa maquette, `public/challenge/coffret.webp`, relevée sur
`challenge.funnels.club`, et un bouton vers ce site, balisé par `avecTag`.
**Pas de prix** : Rémy a dit « un tarif imbattable », pas un chiffre.
**La candidature refusée laisse sa trace dans le CRM**, sur demande de Rémy :
avant la redirection, le formulaire envoie tout ce qu'il a rempli à
`API_FUNNELS/vsl/refus`, et le CRM l'écrit comme une réservation dans le
tableau « Refusée », sous Sourcing (`calendly.enregistrerRefus` du dépôt
`Funnels-Club`). L'envoi part en `keepalive` et sans attendre : un CRM
injoignable ne retient personne sur le formulaire. Forcée au
clair, avec son jeton de page et le SDK de ClickFunnels, qui ne se charge
qu'en production (`SdkClickFunnels`).

**Les aperçus de partage du tunnel VSL** (`/course`, `/video-vsl`, `/appel`,
`/thanks`) viennent de `lib/partage.ts` et de `public/partage/`. **Le CRM passe
devant** : `avecReglages` remplace l'image et le titre quand Funnels Club en a
réglé, ce qui est le cas d'`/appel` et de `/thanks`.

**`/strategie` est le hero de `/preparation`, réduit à la vidéo et à un
bouton**, servie sur `go.funnels.club/strategie`. On y arrive par l'e-mail S25
de la séquence ClickFunnels, dont la page d'origine, `remy-jupille.com/stratégie`,
avait disparu. Trois écarts, tous demandés par Rémy : **la vidéo est posée
droite**, sans la bascule d'`/immersion` ; **elle est plus étroite**, 52rem au
lieu de 76rem, parce qu'elle était trop grosse sur ordinateur ; et **le bouton
est le `BoutonScintillant` en plus grand** (`min-h-16`, texte en `xl`), seul
geste de la page, vers `liens.appel`. Pas de galerie, pas d'équipe, pas de
consigne. Le titre et le sous-titre sont de l'agent, d'après l'e-mail : à
valider par Rémy.

**`/lancement` est le troisième de la famille**, sur la vidéo
`vkvffo2189` (celle de qui démarre de zéro sur `/thanks-quizz`), avec sa
version `/lancement-appel`.

**`/debuts-appel`, `/stable-appel` et `/lancement-appel` sont leur page sans
suffixe avec un bouton sous la vidéo**, sur demande de Rémy : le même `PageVideo`, dont la
propriété `appel` pose le `BoutonScintillant` en grand, vers `liens.appel`,
dans un nouvel onglet pour que la vidéo continue. Le libellé dit « appel
de candidature » et non « découverte », sur demande de Rémy. Les deux versions sans bouton restent servies telles quelles.

**Leur bouton relaie le `el` et l'`email` reçus**, et les `utm_*`
(`BoutonAppelRelaye`). Rémy envoie ces pages par e-mail avec
`?email={{contact.email_address | url_encode}}&el=email-…` : l'e-mail est ce qui fait
reconnaître la personne par Hyros, **il reste donc dans l'adresse, sur sa
décision**, contrairement à `/appel`, où `contact-lien.ts` le retire avant GTM.
Sans paramètre, le bouton garde `el=site`.

**Les pages de témoignage, `go.funnels.club/<clé>`, sont `/thanks` réduit à
une vidéo et un bouton** (issue #6) : une par entretien du site, vingt-deux, sur
demande de Rémy. Le dessin vit **une fois** dans `components/page-temoignage.tsx`
et la route est **une seule**, `app/[temoignage]`, figée au build avec
`dynamicParams = false` : une autre adresse à la racine rend un 404. Les clés
vivent dans `lib/pages-temoignage.ts`, module léger lu côté client par
`lib/tunnels.ts` et `FournisseurTheme` ; `contenu/temoignages-tunnel.ts` ne porte
que le prénom affiché et l'article source, **tout le reste vient d'`avis.ts` et
de `temoignages`** (vidéo, durée, `alt`, description) et jette au build si
l'article manque. Un second entretien prend le suffixe `-mastermind`, comme son
article, et le titre « la suite de l'histoire ». L'élision est calculée :
« d'Augustin », « d'Olga ».

Le hero et le titre sont ceux de `/thanks` ; l'entretien s'y pose à cheval,
**seul, sans carte ni alerte rouge ni phrase sous le bouton**, retirées par
Rémy, avec une ombre douce. Forcées au clair, sans le SDK de ClickFunnels. La
marque est en `absolute` et réduite sur téléphone, comme sur `/appel`, et la
jonction passe au milieu de la vidéo sur téléphone : la valeur par largeur vit
dans `--jonction-temoignage`, recopiée dans `--jonction` par le style en ligne,
seul à battre la règle globale de `[data-hero]`. Le bouton envoie `el=<clé>` à
Hyros, voir la section Hyros. GTM et ce qu'il charge (Hyros, Meta, Google Ads,
GA4, LinkedIn) viennent du gabarit racine, vérifié dans le navigateur.

**`/formation-genesis` est un tunnel à trois étages** (issue #8) : l'optin,
l'espace membre (`/espace/<partie>`, une adresse par partie parce que chaque
e-mail de la séquence en envoie une), puis la réservation,
**`go.funnels.club/reservation`**, à la racine parce que Rémy a donné cette
adresse, au même cadre (`GabaritGenesis`). Elle remplace
`/formation-genesis/appel`, qui réservait par l'API et n'a jamais été en
ligne.

**La réservation est le Calendly de Rémy
(`candidature-funnels-club-fb-clone`) intégré par `FormulaireCalendly`**,
avec ses réglages éprouvés sur le VSL : l'iframe part pendant la lecture du
HTML, et son cadre prend la hauteur que Calendly annonce, donc on ne défile
jamais dedans. Elle s'ouvre préremplie avec le contact de l'optin, gardé dans
le navigateur : prénom et nom (champs séparés sur cet événement), e-mail, et
téléphone dans la question `a1` (« Téléphone / WhatsApp », relevée par
l'API ; si Rémy la déplace, `questionTelephone` suit). Les réponses du
questionnaire VSL ne sont pas reversées ici : sur cet événement, `a5` n'est
pas la même question.

**Chaque bouton « Réserver mon appel » d'un module porte ses UTM**
(`lienReservation`) : `utm_source=formation-genesis`,
`utm_medium=espace-membre`, `utm_campaign=appel-formation-genesis`,
`utm_content=module-2` (ou `bonus`) et `utm_term=offre-ideale`.
`FormulaireCalendly` les passe à Calendly, qui les garde avec le rendez-vous. Le
bouton ouvre la réservation **dans un nouvel onglet**, sur demande de Rémy
(`nouvelOnglet` de `BoutonGenesis`) : le module reste ouvert derrière.

**Le titre de `/reservation` porte le prénom de l'optin**, lu dans le
navigateur : « Réservez votre appel ci-dessous, Rémy ».

**`/reservation-thanks` est `/thanks` aux codes de Genesis**, sur demande de
Rémy, pour qu'on ne se sente pas ailleurs en sortant de la réservation : la
bannière et le logo, les titres en PT Serif, les angles droits, la carte
blanche de l'optin. Elle garde la personnalisation de `/thanks` à
l'identique, par les mêmes composants (`scriptCapture`,
`TitreConfirmationForm`, `ConsignesRendezVous`), et **ne retire que la
vidéo 2/2** : la pile d'entretiens, le mur qui défile et l'équipe
(`PreuvesTunnel`), et la vidéo de qui démarre de zéro (`VideoDepartZero`,
conditionnelle), sont gardés, à 56 rem de large comme sur `/thanks`. Une
première version avait tout retiré après l'étape 1, et Rémy a refusé : ne
pas retirer plus que ce qu'il nomme. Les boutons de la pile d'entretiens y prennent le
dessin du tunnel (`boutonsGenesis` de `PreuvesTunnel` et `PileEntretiens`) :
« Découvrir… » en `BoutonGenesis` plein, « Fermer » en creux (blanc, bordé,
texte noir). `/thanks`, `/debuts` et `/stable` gardent leurs boutons qui
scintillent. Sur téléphone, « Découvrir 3 autres histoires en vidéo » tient
sur deux lignes : à 19 px, le plancher du bouton, la phrase demande 430 px. Pas de
jeton ClickFunnels : il compterait dans le VSL Funnel ; son `CompteurVue` est
celui du tunnel Genesis. **Calendly doit y renvoyer**, réglage de l'événement
à faire par Rémy (page de confirmation externe, détails transmis).
**L'étiquette ClickFunnels « Appel réservé » ne dépend pas de cette page** :
sans jeton, le workflow ClickFunnels qui la pose ailleurs ne la voit pas, donc
c'est le CRM qui la pose à la réservation, par le crochet Calendly (dépôt
`Funnels-Club`, `clickfunnels.appelReserve`).

**Deux règles de `globals.css` adaptent les composants partagés** sans les
recopier : sous `[data-genesis]`, tout `.titre` passe en PT Serif gras, et
toute classe `rounded*` devient un angle droit, sauf les images (photos de
profil) et ce qui porte `data-rond` (le logo en avatar).

**Piège rencontré : une navigation côté client perdait tout.** Le script qui
construit l'adresse de l'iframe ne tourne qu'au chargement complet ; un clic
sur un `Link` de Next posait la page sans l'exécuter, et Calendly s'ouvrait
vide et sans UTM. `RelaisCalendly` refait l'adresse au montage quand
`embed_domain` manque. Vérifié dans les deux cas, et sur le formulaire de
Calendly lui-même.
Les références d'acquisition.com n'ont donné que la structure. **L'optin
inscrit par l'API de ClickFunnels**, et non par le SDK comme `/course` :
`app/formation-genesis/actions.ts` crée ou retrouve le contact
(`contacts/upsert`), puis lui applique le tag « formation genesis »
(id 481456, `TAG_GENESIS`) par un second appel, pour ne pas remplacer les tags
qu'un contact connu porte déjà. C'est ce tag qui lance la séquence e-mail
montée dans ClickFunnels. On n'entre dans l'espace qu'une fois l'inscription
passée. **Le corps de ce second appel s'écrit `contacts_applied_tag`, au
pluriel** : la première version écrivait `contact_applied_tag`, ClickFunnels
répondait 400 et toute inscription échouait. Le tag n'est posé que s'il
manque, par une lecture filtrée sur lui (`filter[tag_id]`), la liste entière
étant paginée par vingt. **Pour un essai, les valeurs ClickFunnels se lisent
dans Convex Cloud**, celles du CRM (`convex env get`, dépôt `Funnels-Club`),
sur consigne de Rémy : c'est le même workspace que le site. Un essai crée un
vrai contact. **La séquence est le workflow « Formation Genesis : séquence »**
(id 2000255), monté par l'API le 18 novembre 2026 en brouillon désactivé :
déclenché par le tag, une fois par contact (`one_time`), un e-mail par partie
avec le lien de `/espace/<n>`, un jour d'écart réglé comme les séquences de
Rémy (Paris, 9 h - 11 h, du lundi au samedi). Objets et textes sont des
emplacements « [À ÉCRIRE PAR RÉMY] » ; c'est lui qui l'active. **Elle compte
autant d'e-mails que `partiesGenesis` a de parties** : en ajouter ou en
retirer une oblige à toucher les deux. L'espace n'est protégé par rien : le site n'a pas d'authentification.
**Le lien d'un e-mail porte le contact et la provenance** :
`/espace/<n>?prenom={{contact.first_name | url_encode}}&nom={{contact.last_name | url_encode}}&email={{contact.email_address | url_encode}}&telephone={{contact.phone_number | url_encode}}&el=email-genesis-module-<n>` ; la réservation, `/reservation`, prend les mêmes.
`lib/contact-lien.ts` (`scriptContactEspace`) les range dans le contact de
l'opt-in pendant la lecture du HTML, donc la réservation s'ouvre préremplie
même sur un autre appareil que celui de l'inscription, et un contact au même
e-mail garde son téléphone. Le téléphone est ramené à `+33…`, le format de
Calendly. Le prénom, le nom et le téléphone sortent de l'adresse avant
GTM ; **l'e-mail y reste pour Hyros**, comme sur les pages vidéo envoyées par
e-mail, sur décision de Rémy.
**À l'arrivée dans l'espace juste après l'inscription, une notification
Sonner**, en bas au milieu (`BienvenueGenesis`), sur demande de Rémy : elle
dit à quelle adresse l'e-mail est parti, qu'il peut tomber dans les spams ou
l'onglet Promotions, et que c'est par lui qu'on retrouve la formation
(tournure de l'agent, à valider). Une fois : l'inscription pose une marque
dans `sessionStorage` (`CLE_BIENVENUE_GENESIS`), effacée **à l'affichage** et
non au montage, React montant l'effet deux fois en développement. Elle reste
jusqu'à ce qu'on la ferme. Sonner pose sa propre police sans empattement :
le PT Serif s'écrit sur la carte. Au téléphone, l'adresse passe sur sa ligne,
sinon « envoyé à » restait seul.
Tout le texte et toutes les vidéos sont des `<Emplacement>` dans
`contenu/formation-genesis.ts`, sauf le titre et le sous-titre de l'optin,
dictés par Rémy ; le sous-titre annonce « 4 modules », et ce nombre est
calculé depuis `partiesGenesis`, jamais écrit. Le nombre de modules (quatre)
vient de cette phrase, et la séquence a été ramenée à quatre e-mails en
même temps. Une vidéo de module demande aussi
sa copie d'affiche dans `public/temoignages/<id>.jpg`, comme les autres.

**Son dessin n'est pas celui du tunnel VSL : c'est celui de l'optin
ClickFunnels de Rémy**, `funnels.club/course-2027-fb-2`, sur sa demande, et
les valeurs sont lues dans leur feuille de style. PT Serif pour tout le texte
(`PoliceGenesis`, posé sur le `body` par `:root:has([data-genesis])` pour
atteindre la fenêtre d'inscription, rendue dans un portail), Roboto 700 en
capitales pour les boutons, fond #fdfdfd, texte noir, sous-titre surligné en
bleu pâle et mots évités en rose. Les jetons `--genesis-*` sont dans
`globals.css`, **sans valeur sombre** : le tunnel est forcé au clair. En haut
de chaque page, `BanniereGenesis` : barre de 42 px, paysage `fond-hero` cadré
par le bas sur 200 px (le même tableau que la référence), tuile du logo à
cheval.

**L'optin n'a plus de fenêtre** : sur demande de Rémy, le mockup de la vidéo
est à gauche et le formulaire directement à droite, en trois étapes (prénom
et nom, e-mail et consentement, téléphone), dans `InscriptionGenesis`, **puis
les questions de Direct Webinar (N)**, sur demande de Rémy le 27 novembre
2026 : « Dernière étape, qu'est-ce qui vous décrit le mieux, {prénom} ? »
(démarre de zéro, ou déjà une activité), et pour qui a une activité « À quel
niveau de chiffre d'affaires êtes-vous actuellement ? ». Au vouvoiement de
Genesis (N tutoie), réponses de N au mot près (`optinGenesis.formulaire`,
`situations` et `chiffresAffaires`), au dessin des réponses de N, sans
bouton à valider ni écran de chargement : on touche, et l'espace s'ouvre.
Le choix part au CRM (`etape: "situation"`) et à ClickFunnels
(`situerGenesis`, champs `genesis_situation` et `genesis_ca`, après la
réponse).
**L'inscription part à l'étape de l'e-mail, en arrière-plan** : Rémy veut
qu'on passe au téléphone « instantanément », et le contact est gardé même si
la personne s'arrête là. L'étape du téléphone attend la réponse, la retente
une fois si elle a échoué, puis ajoute le numéro au même contact
(`completerGenesis`). Prénom, nom et téléphone arrivent dans les champs
natifs de ClickFunnels, le consentement dans le champ personnalisé
« consentement », comme pour `/course`. Le téléphone reprend la règle
d'`/appel`, sortie pour l'occasion dans `lib/telephone.ts`.

**Les champs et le bouton suivent Arc UI (`uiarc.dev`)**, sur demande de
Rémy, après deux versions qu'il n'aimait pas (l'ombre intérieure de la
référence, puis un libellé flottant cerclé d'un halo). Un libellé au-dessus,
un cadre d'un pixel, aucune ombre, et le focus qui ne répond que par la
bordure, passée au noir et doublée. **Leurs fichiers ne s'installent pas** :
ils sont écrits en `.module.css`, que ce dépôt refuse. Le dessin est donc
repris en Tailwind sur l'`Input` de shadcn. La bordure au repos est à 45 % de
noir, le seuil de 3:1 d'une bordure de contrôle. Le bouton prend leur geste
(il s'enfonce à l'appui).
Un champ qui manque se borde de rouge, et **une phrase rouge sous le bouton**
le dit, traduite de la référence de Rémy : la vérification est la nôtre
(`noValidate`), les bulles du navigateur ne se placent pas.

**Les angles droits valent pour tout le tunnel**, bouton, champs, cartes,
maquette et lecteur vidéo (`LecteurVideo` a pour cela une propriété
`carre`, son rayon étant écrit à deux endroits),, aplat #438bf7 pour le premier : une exception à la règle des 5 px,
décidée par Rémy en demandant que le tunnel colle à sa référence, boutons
compris, puis étendue aux champs (« tu gardes nos bordures : c'est des
bordures carrées », puis « faut que tout soit carré »). Elle ne vaut que
dans ce tunnel ; restent ronds les photos de profil et le logo en avatar. Le blanc sur le bleu
tient 3,35:1, donc le texte du bouton ne descend jamais sous 19 px gras (le
grand texte gras commence à 18,66 px). **Le bouton est un aplat sans
ombre** : l'ombre bleue portée et la montée au survol ont été essayées puis
retirées par Rémy, qui trouvait surtout le texte trop gros à 24 px.

**À gauche du formulaire, une maquette du lecteur Wistia**
(`MaquetteLecteurGenesis`), sur demande de Rémy : sa composition vient
d'acquisition.com (la carte du module 1 devant, deux derrière), son dessin du
lecteur Wistia (grand bouton rectangulaire, barre de commandes), en bleu du
tunnel et sans la durée. Rien n'y est rond, les jalons des chapitres sont
des traits. **Ce n'est pas un lecteur** : toute la maquette est un bouton qui
mène au premier champ du formulaire, un bouton de lecture qui ne lirait rien
étant un piège. Ses trois images sont celles de Rémy, dans
`public/genesis/`, recadrées en 16/9 et compressées (moins de 100 Ko).

**Une flèche faite à la main, en noir, désigne le formulaire**
(`FlecheGenesis`), sur un croquis de Rémy qu'il ne fallait pas recopier : un
trait de feutre, une courbe simple, une pointe en deux traits inégaux. Une
version « au pinceau » (trop mécanique) puis une avec une boucle (qui
passait sur le sous-titre) ont été refusées. **Elle est placée par la
mesure** : à partir de 1 065 px, la mise en page ne bouge plus, et la fin du
sous-titre est toujours 324 px à droite et 69 px au-dessus du coin du
formulaire. En dessous de 1 065 px, il n'y en a pas : la petite flèche du
téléphone a été retirée par Rémy, et l'écart élargi pour elle est revenu à
`gap-6`.

**Un service worker étranger peut casser les images en local.**
`customer-image-cache-sw.js`, enregistré sur `localhost:3000` par un autre
projet, faisait échouer toutes les images de `/temoignages/` dans
l'aperçu, alors que le serveur les rendait en 200. Rien à voir avec le site,
qui n'en a pas : on le désinscrit dans le navigateur
(`navigator.serviceWorker.getRegistrations()`), et la production n'est pas
touchée.

**L'espace membre** porte le titre seul (« Module #1 : Positionnement »,
titres de Rémy), sans sur-titre ni description. La barre de la bannière suit
la page, « Funnels.club : Leçon 1 », sur son exemple. La liste des modules
est une carte blanche à ombre détachée, relevée sur une référence de Rémy :
groupes « Modules » et « Bonus » en capitales espacées, numéro en pastille
carrée, module ouvert sur le bleu du bouton d'action (texte noir : le
blanc n'y tient que 3,35:1 à 16 px), pastille blanche. **Deux colonnes en
large** : la liste à gauche, la vidéo à droite, et la carte d'appel sous la
vidéo, sur demande de Rémy ; elle était une troisième colonne qui
rétrécissait la vidéo. **L'appel sous la vidéo est un passage de document, pas une
carte** : deux cartes (une ligne, puis la variante centrée du bloc « CTA
section » d'Arc UI) ont été refusées comme trop grosses. Un filet le sépare
du lien vers le module suivant, puis deux groupes ferrés à gauche : une
ligne d'auteur (la photo de Rémy devant le logo rond de Funnels Club, et le
sur-titre), et après un blanc le titre, coupé là où Rémy l'a dit (il est
écrit ligne par ligne dans `carte.titre`), le texte et le bouton. Sur
téléphone, un fond #f8f8f8 d'un bord à l'autre remplace le filet. **Les vidéos des modules
sont celles du dossier Wistia « Formation Funnels Club »** (`p201yarjeq`),
une par module, à la place des vidéos d'essai du début. Chacune a sa copie
d'affiche dans `public/temoignages/<id>.jpg`.

**Le bonus est la checklist des niveaux de business de Rémy**, posée à la
place de la vidéo (`/espace/bonus`), sur sa demande : « Bonus » dans la
liste, « Bonus : Niveaux de business digital » en titre. Le champ
`checklist` de `PartieGenesis` dit quoi poser à la place du lecteur. **Le
texte est recopié mot pour mot** de sa page Notion
`docs.funnels.club/niveaux-business`, dans `contenu/niveaux-business.ts`,
fautes comprises (elles sont listées en tête du fichier) ; **le dessin est
celui de l'espace**, pas celui de Notion : PT Serif, angles droits, les
surlignages bleu et jaune de l'optin, la carte blanche à ombre détachée de la
liste pour chaque niveau. Un onglet par partie (diagnostic, cinq niveaux,
exercice), chaque niveau avec ses vidéos YouTube de la page Notion et des
témoignages du site. **La répartition des témoignages par niveau est de
l'agent**, à valider par Rémy, et le niveau 5 n'en a aucun : aucun entretien
n'annonce plus d'un million par an. **Toujours un nombre pair par niveau**,
sur demande de Rémy : ils vont deux par rangée, et un impair laisse une case
vide. `ChecklistNiveaux` jette au build sinon. **L'exercice se remplit par
des champs à choix**, sur demande de Rémy, et non par des cases en liste ni
du texte libre : on clique, le `DropdownMenu` du registre s'ouvre, on coche
ce dans quoi on se reconnaît (un seul choix pour le niveau et le blocage).
Les réponses proposées aux trois questions ouvertes sont de l'agent,
tirées des recommandations des niveaux, PROVISOIRES ; un champ libre reste
dessous pour le reste. **Les témoignages y sont en lecteur
Wistia natif**, sans l'affiche ni le disque du site, sur demande de Rémy :
c'est une exception `natif` de plus, bornée par les onglets (un seul monté à
la fois, donc huit iframes au plus, celles du niveau 4).

`Tabs`, `Checkbox` et `Textarea` viennent du registre shadcn `new-york-v4`,
écrits depuis son JSON plutôt que par `shadcn add` (pas de `pnpm` depuis
Claude), `cn` corrigé. Le contenu des onglets est rendu par le serveur et
passé tout fait à `OngletsNiveaux`, pour que `site.ts` n'entre pas dans le
JavaScript ; les cases et les réponses restent dans `localStorage`. **Un
`TabsTrigger` repeint garde le préfixe du registre** :
`data-[state=active]:bg-…` perd contre
`group-data-[variant=line]/tabs-list:data-[state=active]:bg-transparent`,
que `tailwind-merge` ne voit pas comme un conflit. Et Radix active un onglet
à l'appui du pointeur, pas au `click()` : un test qui clique en JavaScript
conclut à tort que rien ne marche.

**Formation Genesis remonte dans le CRM comme le challenge**, sur demande
de Rémy : un tunnel « Formation Genesis » dans l'onglet Funnels (dépôt
`Funnels-Club`, `funnels.ts`), avec visiteurs, opt-ins, taux d'opt-in, appels
réservés et la liste des opt-ins. Le site envoie :

- **une vue par page**, `CompteurVue tunnel="formation-genesis"`, étapes
  `optin`, `espace` (tous les modules et le bonus), `reservation` et
  `merci` (`/reservation-thanks` : un visiteur y est un appel réservé) ;
- **l'opt-in à chaque temps**, depuis `InscriptionGenesis`, en tâche de fond
  et sans retenir personne : à l'e-mail, au téléphone, puis à la situation,
  vers `API_FUNNELS/genesis/optin`. Le CRM ne compte qu'un opt-in par
  adresse ;
- **qui arrive sur la réservation** (`VisiteAppelCrm tunnel="genesis"`,
  `etape: "appel"`), sous l'adresse de l'opt-in : la colonne « Page
  d'appel » ;
- **l'adresse au lecteur de chaque module** (`LecteurVideo emailContact`),
  comme sur la VSL de Course modèle : le CRM suit le visionnage des quatre
  vidéos par personne (colonnes « Vidéo 1 » à « Vidéo 4 »). Il les connaît
  par `videos` de l'étape `espace` (`funnels.ts`) : **changer la vidéo d'un
  module, c'est changer les deux**.

L'inscription chez ClickFunnels ne change pas : elle reste dans
`actions.ts`. **Une étape de plus dans le tunnel se déclare des deux côtés** :
son `CompteurVue` ici, et `ETAPES_MESUREES` et `TUNNELS` dans le CRM, faute
de quoi le CRM refuse la vue.

**`/course-modele` est la copie de `funnels.club/course-2025-fb` sur la
structure de Formation Genesis**, sur demande de Rémy : le gabarit, la
bannière, les polices, le bouton bleu, les champs d'Arc UI et le compteur de
visites de Genesis ; le titre, le sous-titre, l'accroche, les quatre points
et la photo de la page ClickFunnels, recopiés au mot près dans
`contenu/course-modele.ts`. **Le texte fait foi sur
`funnels.club/course-2025`, version « Stop aux sites »** (donnée par Rémy le
24 novembre 2026 : « offres digitales* », « *formation en ligne, coaching
ou prestation de service »). Cette adresse est en test A/B : elle sert aussi
« Nous allons mettre en place le parfait tunnel de vente… », qui n'est pas
la nôtre ; recharger jusqu'à tomber sur la bonne. **Sur téléphone, deux
boutons « Apprendre »**, comme la référence : l'un sous la photo
(`md:hidden`), l'autre au bout de la liste ; sur ordinateur, un seul. La mise en page est celle de la première version
de Genesis, relevée sur la même famille de pages : la photo à gauche,
l'accroche, la liste et le bouton à droite. **Le bouton « Apprendre » ouvre
une fenêtre**, comme sur la référence. **Une seule fenêtre par page**
(`FenetreCourseModele`, posée autour de la page) : les boutons, la photo et
la tuile du logo l'ouvrent (`OuvreInscription` ; la bannière prend
`autourDuLogo`). **Elle a trois temps**, sur demande de Rémy le 24 novembre 2026 : le
prénom et le nom, l'e-mail et le consentement, puis **un choix à la place
du téléphone** : « Dernière étape, qu'est-ce qui te décrit le mieux,
{prénom} ? », « Je n'ai PAS encore d'offre à vendre, je démarre de zéro » ou
« J'ai DÉJÀ une activité, et je veux la développer ». On touche, et c'est
parti : « Chargement de la formation… », une barre de 5,5 s et une phrase
qui suit le choix (textes de Rémy), puis la vidéo. **Pendant ces 5,5 s, la
page suivante se précharge** (`Prechargement`) : la page et son affiche
(`prefetch`), et le lecteur de Wistia de la VSL posé hors de l'écran, à la
taille du vrai, avec `doNotTrack` (Wistia ne compte rien) et `preload=auto`
(le début de la vidéo en mémoire). Son adresse vient de
`adresseLecteurWistia` (`lecteur-video.tsx`), les options mêmes de la page :
c'est ce qui fait servir le cache à l'arrivée. Mesuré en local : l'affiche
sort du cache, le lecteur s'ouvre en 85 ms. Le choix part au CRM (`etape:
"situation"`, colonne « Situation ») et à ClickFunnels (champ personnalisé
`course_modele_situation`, `situerCourseModele`, après la réponse). **Qui
choisit « J'ai DÉJÀ une activité » répond encore à « À quel niveau de
chiffre d'affaires es-tu actuellement ? »** (quatre réponses,
`chiffresAffaires`), sur demande de Rémy, avant le chargement : CRM
(`ca`, seconde étiquette de la colonne « Situation ») et ClickFunnels
(`course_modele_ca`). Sa situation part au CRM dès le choix, pour qui
s'arrêterait là. Son premier titre est celui de la référence
(« Entrez vos informations / pour découvrir la stratégie : »), les deux
suivants les questions de Genesis ; chaque champ, tous obligatoires, porte
un astérisque rouge (`obligatoire` de `ChampGenesis`). Le
bouton est partout « Voir la vidéo GRATUITE » (jamais « Continuer »), sans
bouton « Retour »,
et libellés, exemples et erreurs sont ceux de Genesis (`optinGenesis.formulaire`).
Le champ du téléphone reste partagé (`ChampTelephoneGenesis`,
`champ-genesis.tsx`), pour Genesis. **Sur téléphone, la fenêtre se pose haut**
(`top-[10svh]`) : le clavier ne la recouvre pas ; sa croix est hors du
cadre (au-dessus sur téléphone, à côté sur ordinateur). **Le rouge des
erreurs est vif** sur les pages au dessin de Genesis (`--destructive`
redéfini dans `globals.css`, #e01b24). Rendue dans un portail,
hors de `[data-genesis]`, elle écrit ses `rounded-none` elle-même. La photo vient du
fichier d'origine de ClickFunnels, réduite à 1 120 px (89 Ko). Sur téléphone,
la coupure du titre de la fenêtre saute, sinon il prenait trois lignes.

**L'inscription part à l'e-mail, à quatre endroits**, dans cet ordre, et le
choix s'affiche aussitôt : Hyros
(`hrs.addLeadTag("!course-2025")` et `hrs.addLeadTag("!direct-webinar-n")` (Rémy, 2 décembre 2026 : le tag du tunnel, l'ancien gardé pour les rapports) puis l'événement `hyros_email`, les deux
points d'entrée de son script universel ; il ne lit pas seul les champs d'une
fenêtre née après son passage), le CRM (`API_FUNNELS/course-modele/optin`, en
tâche de fond), ClickFunnels (le contact et le tag jaune « Inscription (N) », id 483202,
`TAG_COURSE_MODELE`, qui déclenche la séquence « Direct Webinar (N) :
séquence email (5 jours) » ; « course-2025 » jusqu'au 24 novembre 2026),
puis GTM
(`lead`). **ClickFunnels passe par `after`** (`app/course-modele/actions.ts`) :
mesuré, un contact neuf demandait 9,7 s, et la fenêtre restait sur « Envoi… ».
La server action vérifie et répond, la fenêtre passe au téléphone,
l'inscription suit côté serveur, retentée une fois, et un échec se lit dans
le journal de Vercel. **Au choix**, la situation part au CRM et à ClickFunnels
(`situerCourseModele`, après la réponse lui aussi : l'`upsert` retrouve le
contact par son adresse, dans n'importe quel ordre), puis la page passe à la
vidéo. Calendly n'a donc plus le téléphone à préremplir. **Hyros ne s'initialise pas sur `localhost`** : ce volet ne se
vérifie qu'en ligne.

**Les appels à l'API de ClickFunnels vivent dans `lib/clickfunnels.ts`**,
partagés par Genesis et Course modèle : l'`upsert` et la pose du tag (lu
avant d'être posé, `contacts_applied_tag` au pluriel). Un troisième tunnel
s'y branche au lieu de les recopier. Les champs aussi sont partagés,
`ChampGenesis` dans `components/champ-genesis.tsx`.

**Le filtre des faux e-mails** (Rémy, 27 novembre 2026) garde les opt-ins
de Genesis et de Course modèle : des adresses bidon faussaient les chiffres
et abîmaient la délivrabilité. **La règle qui passe avant tout : on ne
refuse que ce qui est faux à coup sûr ; dans le doute, l'adresse passe.**
Une vraie personne refusée est pire qu'un faux de plus. Trois fichiers,
partagés par les deux tunnels :

- `lib/filtre-email.ts`, les règles, sans le réseau (navigateur et
  serveur) : une **faute de frappe** sur un grand fournisseur se propose
  (« Vouliez-vous dire jean@gmail.com ? », `gmial.com`, `gmail.fr`,
  `hotmail.con`, `laposte.fr` → `.net`), jamais imposée ; une **boîte
  jetable** (yopmail et ses domaines de rechange, mailinator…), un **domaine
  d'exemple** (`example.com`, `test.fr`, `.test`) et une **adresse d'essai
  sur un grand fournisseur** (`test@gmail.com`, `azerty@hotmail.fr`,
  `aaaaaa@gmail.com`) se refusent. Les services qui **transfèrent** vers une
  vraie boîte (Apple « Masquer mon adresse », Firefox Relay, SimpleLogin,
  DuckDuckGo) passent : ils sont dans les fournisseurs. Une correction ne
  vise que les noms longs, à une lettre près : à deux, `mozmail.com`
  devenait `hotmail.com`.
- `lib/filtre-email-serveur.ts`, **le domaine reçoit-il des e-mails ?**
  Seulement pour un domaine qui n'est pas un grand fournisseur, ou une
  correction refusée. Trois sources en parallèle : le DNS du serveur, et
  Google et Cloudflare en HTTPS. **Un « oui » laisse passer aussitôt, il faut
  deux « non » pour refuser**, et tout s'arrête à 1,2 s (au-delà, l'adresse
  passe). Le DNS du serveur ne suffit pas seul : le serveur de l'aperçu
  perdait ses paquets UDP quand l'HTTPS passait. Mesuré : 10 à 150 ms.
  `refusEmail` y pose les mêmes règles **dans `inscrireGenesis` et
  `inscrireCourseModele`, avant ClickFunnels**, pour qui contournerait la
  page ; il rend `raison: "email"`.
- `components/controle-email.tsx`, la page : `useControleEmail` à l'étape
  de l'e-mail (instantané pour un grand fournisseur, une seconde et demie au
  plus sinon), la correction proposée (`SuggestionEmail`, « Oui, corriger »
  ou « Non, garder la mienne », et l'envoi repart seul par `useRelance`),
  **chaque refus noté dans le CRM** (`/email/refus`, table `emailsRefuses`
  du dépôt `Funnels-Club`, le domaine et deux lettres, jamais l'adresse), et
  **le piège à robots** (`PiegeRobots`) : un champ invisible qui ne compte
  que s'il est rempli **et** que l'e-mail arrive moins de trois secondes
  après l'ouverture du formulaire. Un robot n'est pas prévenu : le
  formulaire avance, plus rien ne part.

**L'interrupteur** : `NEXT_PUBLIC_FILTRE_EMAIL=off` sur Vercel, puis
redéployer, coupe tout le filtre. Les phrases de refus sont dans
`optinGenesis.formulaire.erreurs` (vouvoiement), que Course modèle reprend.
**Tester sans rien écrire** : une copie locale du site lancée avec des
variables ClickFunnels fausses et `NEXT_PUBLIC_API_FUNNELS` vers un petit
enregistreur local, comme le 27 novembre 2026 ; aucun contact, aucun
opt-in, et la table `emailsRefuses` du développement se vide ensuite
(`convex import --table emailsRefuses --replace` d'un fichier vide). Un
dossier de construction neuf (`NEXT_DIST_DIR`) hors du `.gitignore` est lu
par Tailwind comme du code et casse la feuille de style : garder `.next`.

**Le tunnel a quatre pages, toutes sous `/course-modele`** (donc dans son
gabarit, `CHEMINS_COURSE_MODELE`), copies de celles de ClickFunnels sur le
dessin de Genesis, sur demande de Rémy. **Seul l'opt-in porte la bannière
et le pied de page** (`PiedGenesis`, le gabarit étant posé avec
`pied={false}`) : la vidéo et la prise d'appel s'ouvrent sans bannière ni
logo (la vidéo tout au centre, la prise d'appel directement sur Calendly,
sans titre), et la confirmation garde sa bannière sans pied de page :

- **`/course-modele`**, l'opt-in, qui mène à la vidéo ;
- **`/course-modele/vsl`** (« vsl » doit être dans l'adresse, sur demande
  de Rémy ; l'ancienne `/course-modele/video` y redirige), `vsl-2025-fb` au
  mot près sauf le titre, de
  Rémy : « Ta formation offerte Rémy », au tutoiement et au prénom de
  l'opt-in, sans virgule comme sur `/video-vsl`. Puis la vidéo,
  **« VSL 2027 (N) » chez Wistia (`58ivuyq0at`)**, donnée par Rémy le 24
  novembre 2026 à la place de celle de `/video-vsl` (`videoCourseModele.video`),
  la phrase d'appel et le bouton (« Réserve ton appel gratuit »), qui ouvre
  la prise d'appel **dans un nouvel onglet** (la vidéo continue). **Le
  lecteur prend le bleu des boutons** (`couleur` de `LecteurVideo`, #438bf7,
  la couleur réglée sur la vidéo chez Wistia, au lieu du #045ee6 que le site
  impose ailleurs) et la vidéo a un cadre fin de ce bleu, sur demande de
  Rémy. **Sous le bouton, une pastille au point vert qui palpite** :
  « N personnes ont réservé leur appel au cours des dernières 24 heures »
  (`PastilleReservations`). **N est le vrai nombre**, compté par le CRM
  (`/course-modele/reservations-recentes` : rendez-vous de candidature pris
  dans les 24 heures, non annulés) et relu par la page toutes les dix minutes
  (`revalidate`). Rémy demandait un chiffre au hasard entre 24 et 35 : un
  chiffre inventé présenté comme réel est une pratique commerciale trompeuse,
  et le vrai tombe dans cette fourchette. La pastille se tait sous
  `SEUIL_PASTILLE` (10 en production, toujours visible en développement) et
  quand le CRM ne répond pas. **Sur téléphone, une ligne** : « N personnes
  ont réservé leur appel en 24 h » à 13 px (la phrase entière ne tenait
  pas : 439 px pour 281). **Le lecteur reçoit l'adresse de
  l'opt-in** (`LecteurVideo emailContact` : un petit script posé après
  l'iframe ajoute `email=` à son adresse, lu dans `vsl-contact`) : Wistia
  nomme ainsi le visiteur, et le CRM sait qui a vu la vidéo et jusqu'où
  (colonne « Vidéo vue » et onglet « Vidéo » de la fiche). Le CRM suit cette
  vidéo par l'étape `video` de son tunnel (`wistia` dans `funnels.ts`) :
  **changer de vidéo, c'est changer les deux**. Sur ClickFunnels, ce bouton ouvrait
  une ancienne fenêtre d'opt-in, un reste qu'on ne reprend pas ;
- **`/course-modele/appel`**, `appel-2025-fb` (le Calendly seul) sur la
  structure de `/reservation` : `FormulaireCalendly` **prérempli par le
  contact de l'opt-in** (prénom et e-mail ; nom et téléphone en `a1` quand on
  les a), le relevé des liens d'e-mail (`scriptContactEspace`), et le titre
  de Rémy, « Réserve ton appel ci-dessous Rémy » (`TitreReservationGenesis`,
  `separateur=" "`). **L'événement est « Candidature Funnels Club (N) »**
  (`candidature-funnels-club-yt-clone-2`), donné par Rémy : téléphone en
  `a1`, et ses questions dans l'ordre de celui du VSL, que la confirmation
  sait lire. Chez Calendly, sa confirmation se règle sur
  `/course-modele/thanks`, détails de l'événement transmis. Le CRM le
  reconnaît pour poser « Appel réservé » dans ClickFunnels
  (`EVENEMENTS_APPEL_RESERVE`) : changer d'événement oblige à changer les
  deux ;
- **La confirmation (`/course-modele/thanks`)**, sur demande de Rémy le 24
  novembre 2026 : sans bannière ni pied, titres centrés ; la vidéo 1 sans
  « Vidéo 1/2 » (« Informations à propos de ton rendez-vous ») ; **à la
  place de la vidéo 2/2, la VSL elle-même** (`ReprendreVsl`), sans carte,
  dans son cadre bleu : « Tu as arrêté la vidéo de formation à 2 min 30.
  Finis-la avant ton rendez-vous ». **Le lecteur est brut, sans rien
  imposer**, sur demande de Rémy : c'est la reprise de Wistia qui le remet à
  2 min 30 (barre et bouton lecture), avec la miniature vidéo réglée chez
  Wistia. Lui imposer l'instant (`debut`, option `time`) faisait sauter
  cette miniature pour une image fixe sans bouton lecture ; une boucle de
  la vidéo posée par-dessus a été essayée puis retirée (« une surcouche »).
  **Où elle s'est arrêtée, pour le titre, vient du navigateur** : la VSL le note (`SuiviArretVideo`, `arret-video.tsx`,
  par la poignée Wistia de `lib/wistia-poignee.ts`, partagée avec
  `VitesseVideo`), pas l'adresse e-mail, que le CRM ne relit que toutes les
  demi-heures et qu'une adresse publique ne doit pas exposer. Sans trace,
  « Finis la vidéo de formation avant ton rendez-vous ». **La VSL relève aussi un lien
  d'e-mail** (`scriptContactEspace`, comme la prise d'appel) : la séquence
  ClickFunnels « Course modèle : séquence email (5 jours) » y mène avec
  `?prenom=…&email=…&he=…&el=email-cm-sN`, variables en `| url_encode` ;
  le titre prend le prénom et Wistia l'adresse, même sur un autre appareil.
  **Le prénom du
  titre est une variable** : celui de Calendly (redirection avec les
  détails), sinon celui de l'opt-in gardé dans ce navigateur, sinon
  « Félicitations, ton appel est réservé ! ». **Sous la vidéo 1, le mot
  de Rémy en texte suivi** (`RendezVousCloseur`, textes dans
  `confirmationCourseModele.rendezVous`), à la place des consignes en
  cartes et du « Détail de l'événement » de `/thanks` : « Tu as rendez-vous
  avec Sébastien Bader le jeudi 26 novembre à 15 h » (photo de l'équipe,
  nom et date en bleu), « Il va t'envoyer un message sur WhatsApp et par e-mail
  pour confirmer. Réponds simplement à son message pour valider » (WhatsApp
  et la réponse en vert), puis « Sébastien est une VRAIE personne… », et pour finir « Si tu
  souhaites prendre les devants, tu peux lui envoyer un message par
  toi-même en cliquant ici pour confirmer », « cliquant ici » en lien bleu
  souligné vers WhatsApp (`wa.me`, nouvel onglet) : « Bonjour Sébastien,
  c'est Rémy, je confirme simplement mon rendez-vous le jeudi 26 novembre à
  15 h, merci ». Le closeur est l'hôte de Calendly (`assigned_to`) ; sa
  photo, celle de `equipeImmersion` à son nom ; **son numéro, celui de
  `whatsappHotes`** (`contenu/thanks.ts`, Geoffrey et Sébastien), puisque
  Calendly ne le transmet pas : sans numéro, la phrase ne paraît pas. Sans réservation lue, « Un conseiller de
  l'équipe… ». **Les témoignages ont la largeur de la VSL**
  (`classeLargeur` de `PreuvesTunnel` et `VideoDepartZero`), et non celle
  de la vidéo dans sa carte comme sur `/thanks`.
- **Le test A/B de l'opt-in** (24 novembre 2026, sur demande de Rémy) :
  `/course-modele` n'est plus une page mais **l'adresse qui répartit 50 /
  50** (`app/course-modele/route.ts`, redirection 307 sans cache, cookie
  `cm-version` de trente jours pour garder sa version, paramètres
  conservés). **Version A** : `/course-modele/o5dfv`, la page d'avant.
  **Version B** : `/course-modele/zvb5y`, la structure d'une page montrée
  par Rémy (titre centré, astérisque en grand, carte photo + promesse +
  liste + bouton), aux couleurs, polices et photo du tunnel, avec la
  pastille « Cliquez pour activer le son » ; textes `optinCourseModeleB`.
  Les codes sont tirés au hasard : seule la redirection les révèle.
  Chaque version compte sa visite deux fois (`optin` et `optin-a` /
  `optin-b`) et la fenêtre dit sa version au CRM (`version` de
  `FenetreCourseModele`), qui compte les inscrits de chacune. La
  répartition est commune aux trois tests : `repartir` de `lib/test-ab.ts`.
- **Les tests A/B de la prise d'appel et de la confirmation** (30 novembre
  2026, sur demande de Rémy), sur le même modèle. `/course-modele/appel`
  (le bouton de la VSL, les e-mails) répartit vers `/appel/occhw` (A) et
  `/appel/7sd92` (B), cookie `cm-version-appel` ; `/course-modele/thanks`
  (là où Calendly renvoie) vers `/thanks/iehtr` (A) et `/thanks/mu2go` (B),
  cookie `cm-version-thanks`. **Les versions vivent sous l'adresse qui
  répartit** : « thanks » et « appel » restent dans leur adresse, et la
  redirection garde les paramètres (le contact d'un lien d'e-mail, les
  détails de la réservation que Calendly transmet). Le corps de chaque page
  est un composant, `AppelCourseModele` et `MerciCourseModele`
  (`components/appel-course-modele.tsx`, `merci-course-modele.tsx`), qui
  reçoit sa `version` ; **la B est d'abord la copie de la A**, et s'en
  écarte quand Rémy dit quoi changer. Chaque version compte sa visite deux
  fois (`appel` et `appel-a` / `appel-b`, `merci` et `merci-a` / `merci-b`)
  et dit sa version au CRM sous l'adresse de l'opt-in (`VisiteAppelCrm`,
  `etape="merci"` sur la confirmation, qui prend à défaut l'adresse que
  Calendly a transmise). **La confirmation range aussi la réservation sous
  la version de la prise d'appel d'où elle vient**
  (`CompteurReservationAppel`, qui lit le cookie de la prise d'appel :
  `appel-a-reserve` / `appel-b-reserve`) : c'est le taux de réservation de
  chaque version dans le CRM. Les cookies se lisent dans la page
  (`versionGardee`, `lib/version-ab.ts`).
- **La part du trafic de chaque test** se règle dans
  `PART_B_COURSE_MODELE` (`contenu/course-modele.ts`), la part de la B de 0
  à 1, que `repartir` reçoit (`partB`). L'opt-in est à moitié-moitié ; **la
  prise d'appel et la confirmation envoient tout sur la B** depuis le 30
  novembre 2026 (Rémy). Une version à 0 ne garde plus ses visiteurs : leur
  cookie les renvoie sur l'autre. **Le CRM affiche la même part** (`part`
  des `variantes`, `funnels.ts`) : une part changée ici se change là-bas.
- **Les deux versions B, remplies le 30 novembre 2026** (Rémy). **La prise
  d'appel B** intègre « Candidature Funnels Club »
  (`appelCourseModele.calendlyB`, `appel-decouverte-v-clone`, 45 min, les
  questions de la A dans le même ordre, téléphone en `a1`) : **un événement
  partagé avec un autre tunnel**, dont la confirmation chez Calendly vaut
  pour les deux. **La confirmation B** (`MerciCourseModeleB`,
  `merci-course-modele-b.tsx`) est `funnels.club/thanks-demo`, textes au mot
  près et au vouvoiement (`confirmationCourseModeleB`), au dessin de la A :
  le titre, la consigne dans la gélule rouge (`GeluleAlerte`, sortie de
  `TitreConfirmationForm`, son texte centré sur téléphone par `centre`), la
  vidéo « Confirmation appel visioconférence » (`iy1oc7x94s`, son affiche
  dans `public/temoignages`) **à même la page, une ombre légère dessous et
  sans carte blanche**, puis l'avertissement : 15 px sur téléphone pour
  tenir sur moins de lignes, 22 px sur ordinateur, où ses deux lignes font à
  peu près la largeur de la vidéo (Rémy, mesuré). Le texte de la carte de
  préparation : 19 px sur ordinateur (trois lignes pleines, 20 px en
  laissait une quatrième pour « Funnels Club. »), 16 px sur téléphone. **La carte de la page
  de préparation garde le dessin de la démonstration**, à la demande de
  Rémy, pour mettre son bouton en avant : carte grise bordée (#f8f8f8,
  bordure #cdcdcd, 10 px). C'est le seul écart au dessin du tunnel sur la
  page : **son bouton est `BoutonGenesis`**, comme les autres, à la taille
  de celui de la VSL (le jaune de la démonstration a été retiré). **Le
  titre salue la personne** (`TitreConfirmationB`, Rémy, 30 novembre
  2026) : « Félicitations Julie, c'est réservé pour le mercredi 2 décembre
  à 11 h ! », les mots de la démonstration plus le prénom (Calendly, sinon
  l'opt-in) et la date de la réservation, à l'heure du visiteur comme la A.
  Sans rien, le titre de la démonstration. **En bas de page, « Notre
  équipe »** (Rémy), seule, sans les entretiens ni le mur : `SectionEquipe`
  (`components/section-equipe.tsx`), sortie de `PreuvesTunnel`, qui la tire
  aussi.
- **`/inside-formateurs`** (`app/inside-formateurs`, textes dans
  `contenu/inside-formateurs.ts`) : `www.funnels.club/inside-formateurs`
  reproduite à peu près telle quelle, au dessin de la confirmation (Rémy, 30
  novembre 2026). La barre d'ancres collée en haut, la plateforme et ses
  trois points, trois témoignages, la FAQ en vidéo, deux extraits de
  coaching, les quatorze entretiens de la page source. Un tunnel
  (`lib/tunnels.ts`), gabarit Genesis sans pied, non indexé. **Ses vidéos
  sont les lecteurs Wistia tels quels** (`natif`, Rémy, 30 novembre 2026) :
  ni carte blanche autour, ni affiche ni bouton à nous, l'ombre légère de la
  confirmation B dessous.
  **La FAQ** (`faqInsideFormateurs`, Rémy, 10 décembre 2026), juste sous les
  trois témoignages, a remplacé l'extrait de formation (la vidéo du modèle,
  sa fiche, son schéma) : « Réponses aux questions les plus fréquentes »
  (dicté), la question puis sa réponse en vidéo juste dessous, deux par
  rangée sur ordinateur, une sur téléphone. Ce sont les vidéos du dossier
  Wistia « Vidéo FAQ Funnels Club », dans son ordre, la question étant le nom
  de la vidéo. Les rangées sont partagées (`subgrid`) : une question sur deux
  lignes ne décale pas la vidéo voisine.
  **Son chargement, mesuré le même jour** sur un build de production : le
  JavaScript de la page est passé de 405 à 212 Ko. Trois règles à tenir.
  *La page n'importe que ce qu'elle affiche* : un composant importé part dans
  le navigateur avec tout ce qu'il importe, même quand une option le coupe.
  `CartesTemoignage fenetre={false}` envoyait ainsi le texte de tous les
  entretiens, et `MurCommunaute entete={false}` toute la bibliothèque
  d'animation ; d'où `CartesTemoignageFixes` (`carte-temoignage.tsx`),
  `MurDefilant` seul dans `SectionMur`, `CompteurPreparation` et
  `lib/api-funnels.ts` dans leur fichier. *La vidéo du haut montre son
  affiche d'abord* (`afficheDabord`), le lecteur de Wistia une fois l'image
  arrivée : avec `prioritaire`, il lui prenait la connexion (0,6 s de plus
  en 4G lente). *Les autres sont `enGrille`* : affiche à la taille de leur
  case, et lecteur créé seulement si l'on s'arrête à leur approche (250 ms).
  Essayés et écartés : le lecteur partagé de Wistia (`<wistia-player>`), qui
  ne coûte pas moins et met tout son travail sur le fil de la page, et
  l'option `preload`, sans effet utile.
  **Sous la vidéo du haut, les trois cartes de
  `/immersion`** (`CartesTemoignageFixes`, Rémy) : le
  résultat en gros, sans la fenêtre de l'entretien ni le grossissement au
  survol, cernées du filet de la carte grise de la confirmation B. **En bas,
  le mur de la communauté puis « Notre équipe »** (`SectionMur`,
  `SectionEquipe`, sortis de `PreuvesTunnel`). **La barre du haut suit la
  page** (`NavAncres`, `components/nav-ancres.tsx`, Rémy) : ancres dans
  l'ordre de la page (Programme, FAQ, Coaching, Avis), l'onglet de la
  section où l'on est en bleu souligné, au clic comme au défilement (la
  dernière section dont le haut est passé sous la barre ; un clic tient son
  onglet pendant le défilement qu'il lance). Testé dans Chrome : l'onglet
  d'arrière-plan de l'aperçu ne déclenche pas d'événements de défilement.
  Sur téléphone, les trois pastilles du haut sont un bandeau blanc, trois
  mots sur une ligne chacun séparés d'un filet, sans la coche (12 px à
  375 px d'écran, la taille suit la largeur). Ses textes
  sont ceux de la page source et non ceux de `/immersion`, qui s'en est
  éloignée sur demande de Rémy ; portraits et affiches sont les mêmes
  fichiers. **C'est l'étape #5 de Course modèle dans le CRM** (« Page de
  préparation ») : sa visite compte sous `preparation` (`CompteurVue`).
- **`/course-modele/thanks`**, `/thanks` sous une autre adresse, au dessin du
  tunnel. **« thanks » doit rester dans l'adresse**, sur demande expresse de
  Rémy (elle s'appelait d'abord `/merci`). L'étape du CRM garde sa clé
  `merci` (`CompteurVue`, `ETAPES_MESUREES`). On y trouve le relevé de la réservation (`scriptCapture`), le titre et
  l'alerte (`TitreConfirmationForm`), les consignes personnelles, **deux
  vidéos** (`NumeroVideo`, sorti de `/thanks` pour servir aux deux) et les
  preuves. **La première est la sienne**, « Page de confirmation : 2027
  (N) » (`2f33p4uyzi`, `confirmationCourseModele.video1`), donnée par Rémy
  le 24 novembre 2026 ; la seconde reste celle de `/thanks`. Une vidéo
  neuve a sa copie d'affiche dans `public/temoignages/<id>.jpg` : c'est ce
  qui ouvre la route `/affiches` à son relais (relancer le serveur de
  développement pour qu'il la voie). **À défaut du prénom de Calendly, celui de
  l'opt-in** (`prenomOptin`). En développement, `?apercu=1` remplace le
  contact par celui de l'adresse et le relevé avale `prenom` : ce repli se
  teste sans `apercu`.

**La vidéo a sa vitesse de lecture**, sous le lecteur, sur demande de Rémy
(`VitesseVideo`) : 1x, 1,25x, 1,5x, 2x, et c'est **le lecteur de Wistia
lui-même** qui change d'allure. L'iframe étant d'une autre origine, le
chemin est celui-ci, relevé et mesuré : l'iframe porte `wistia_embed`
**dès sa création** (`LecteurVideo pilotable`), le script de Wistia
(`E-v1.js`) n'est chargé qu'au premier choix et la reconnaît, puis la
vitesse part par le canal de la poignée, `postMessage("playbackRate", r)` :
**une poignée d'iframe n'a pas de méthode `playbackRate()`**, mais ce canal
la relaie (6,1 s de vidéo en 3 s à 2x). **Wistia repart à 1x au
lancement** : la vitesse est reposée à chaque `play`. Une iframe marquée
après le chargement du script n'est jamais reconnue. Le groupe de bascules
vient du registre shadcn `new-york-v4` (`toggle`, `toggle-group`), écrit
depuis son JSON, `cn` corrigé, au dessin du tunnel (choix courant sur le
bleu, texte noir).

Chaque page compte sa visite (`CompteurVue tunnel="course-modele"`, étapes
`optin`, `video`, `appel`, `merci`, `preparation` sur `/inside-formateurs`,
et les versions des tests A/B). Une étape de plus se déclare ici par son
`CompteurVue`, et dans le CRM dans `TUNNELS` et `ETAPES_MESUREES`.

**Direct Webinar (P), `/inscription`** (Rémy, 2 décembre 2026) : **la
copie de Course modèle**, mêmes pages et même fenêtre, sous son propre
tunnel du CRM (`direct-webinar-p`). Le contenu est dans
`contenu/direct-webinar-p.ts`. **Les corps de page sont partagés** depuis ce
jour : `OptinVersionA` et `OptinCarte` (`optin-direct-webinar.tsx`, la A de
N, et le dessin de la B), `VslDirectWebinar` (`vsl-direct-webinar.tsx`),
`AppelCourseModele` (son `tunnel`) ; les pages de N et de P ne disent plus
que leur tunnel, leur version et leurs textes. **La fenêtre d'inscription
reçoit son tunnel** (`FenetreCourseModele tunnel=…`, `TunnelInscription` de
`lib/tunnel-inscription.ts`) : le point d'opt-in du CRM (`/<cle>/optin`),
la page suivante, le tag Hyros, la vidéo à précharger ; la server action
lit les tags et les champs ClickFunnels à partir de la clé, jamais de la
page.

- `/inscription` **répartit en A/B/C** (`repartirEntre` de
  `lib/test-ab.ts`, dont `repartir` n'est que le cas à deux versions ;
  `PARTS_OPTIN_P`, un tiers chacune ; cookie `dwp-version`) : A
  `/inscription/wimot` (la A de N), B `/6dn9h` (la B de N), C `/6otdb`
  (le dessin de la B avec le texte et l'image de `funnels.club/course-2026`,
  à l'identique, gras et souligné compris ; l'image porte déjà son bouton
  lecture, rien ne s'y pose). Le CRM affiche la même répartition.
- `/inscription/vsl` : la VSL de N avec la vidéo de `funnels.club/vsl-2025`,
  `di3bzcmi50` (celle de `/video-vsl`), son affiche copiée dans
  `public/temoignages` pour `app/affiches`.
- **Jamais « vsl » dans le lien d'un e-mail** (Rémy, 2 décembre 2026) :
  `/inscription/formation` et `/course-modele/formation` servent la même
  page que leur VSL (une page, pas une redirection : l'adresse vue reste
  sans le mot), et ce sont elles que portent les séquences de P et de N.
  Les pages en `/vsl` restent pour les publicités.
- `/inscription/appel` : la prise d'appel de N, sans test, le « One Call
  Close » prérempli. **La confirmation et la page de préparation sont
  celles de N** : Calendly y renvoie tout l'événement. La prise d'appel pose
  le cookie `tunnel-appel` (`MarqueTunnelAppel`, `lib/tunnel-appel.ts`) ;
  la confirmation (`SuiviConfirmation`) et `/inside-formateurs`
  (`CompteurPreparation`) comptent sous le tunnel qu'il nomme, N par
  défaut. Les prises d'appel de N le posent aussi : la dernière vue
  l'emporte.
- ClickFunnels : « Inscription (P) », qui lance « Direct Webinar (P) :
  séquence email (5 jours) » (`ZxXNpp`), **la copie de celle de N** (liens
  vers `/inscription/vsl` et `/inscription/appel`, `el=email-dwp-sN`, tout
  en `| url_encode`) ; champs `direct_webinar_p_situation` et
  `direct_webinar_p_ca`. Hyros : `!direct-webinar-p` (`!course-2026` ne s'accrochait à aucun inscrit ; le nouveau, vérifié le 2 décembre 2026 sur un lead de test). **Pas « inscription vsl »**,
  qui lançait la « Séquence email (S) API V2.0 », dont les e-mails mènent
  aux pages ClickFunnels de l'autre tunnel.

**Ajouter une page** : une clé dans `lib/pages-temoignage.ts`, une entrée dans
`SOURCES`, et **la même clé dans le catalogue du CRM**,
`PAGES_TEMOIGNAGE` de `packages/backend/convex/funnels.ts` du dépôt
`Funnels-Club`, sans quoi elle n'a pas de réglages SEO. Titres de l'agent, sans
montant : à valider par Rémy.

## Le même texte à deux endroits n'est écrit qu'une fois

Le corps d'un article d'avis est rendu par `ArticleAvis`, sur `/resultats/<nom>`
comme dans la fenêtre d'`/immersion`. Ce sont les mots et les chiffres de vraies
personnes : deux écritures du même entretien, c'est une version fausse tôt ou
tard.

Ce qui change d'un endroit à l'autre passe en propriété, jamais en copie : le
transformateur de texte, l'encart d'appel, le pli de la transcription.

**Un transformateur s'applique à tout le texte, pas aux paragraphes seuls.** La
première version d'`ArticleAvis` ne réécrivait que les paragraphes : les noms de
famille restaient dans les titres de section et dans les citations. Un
caviardage qui oublie un endroit sur trois ne caviarde rien.

**Une bascule de ce genre se prouve.** L'article de `/resultats/christian-joyce`
a été relevé avant et après, et comparé : identique à l'octet près, HTML
compris. C'est la seule façon de refactorer un texte publié sans y croire sur
parole.

## Ce qu'un caviardage doit savoir de ce qu'il traverse

`lib/anonymat.ts` coupe les noms de famille et retire les adresses. Les deux
passes sont **séparées**, et il le fallait : les articles portent des liens
écrits `[libellé](adresse)`, et l'expression qui efface les adresses les
viderait de leur destination, à commencer par celle de l'appel. Les posts du
groupe reçoivent les deux passes, les articles une seule.

**La table des noms est écrite et non devinée.** Couper au premier espace marche
pour « Nathalie Rossa Tisseau », donne « BUFFET » pour « BUFFET Roland », perd
Élisabeth dans « Laurent et Élisabeth. » et prend une particule pour un prénom
dans « Sarah de Azevedo ». Les cas ambigus se tranchent à la main.

**Le caviardage se fait à l'affichage, jamais dans la donnée.** Un fichier déjà
caviardé ne se vérifie plus contre sa source.

## Ce que la communauté écrit se cite, ne se résume pas

Le mur d'`/immersion` publie des posts du groupe Circle. Ils sont **recopiés en
entier** : un extrait oblige à choisir la phrase qui vend le mieux, ce qui est
une façon d'écrire à la place de quelqu'un sans en avoir l'air. Le titre de
chaque carte et les passages surlignés sont des sous-chaînes exactes, vérifiées
par comparaison contre la source.

**Ni étoiles, ni note.** Personne n'a noté Funnels Club : ce sont des posts, pas
des avis notés. En afficher serait faire dire à quelqu'un ce qu'il n'a pas dit,
et sur une page commerciale européenne une note affichée est une allégation qui
doit correspondre à des avis réels et vérifiables. C'est la même règle que pour
la note du livre.

**Le métier vient du `headline` du profil Circle et de nulle part ailleurs.**
Trois membres n'en ont pas : leur carte n'affiche rien. Deviner « coach » à la
lecture d'un post, c'est inventer un métier à quelqu'un.

**Ces gens ont écrit dans un groupe privé.** Prénom seul, noms cités retirés,
aucun lien vers Circle, qui mènerait de toute façon un visiteur non membre sur
une page de connexion. Chaque personne reste à valider par Rémy.

Deux choses à savoir sur l'API Circle : la **v2 refuse le jeton**, c'est la v1
qui répond, en `Authorization: Token` ; et la **v1 ignore la pagination de ses
commentaires**, elle rend les cinq cents mêmes à chaque page. Le filtre
`post_id` fonctionne, et c'est par lui qu'on récupère les réponses d'un post.

## Trois pannes muettes de mise en page, rencontrées le même jour

Elles ne lèvent aucune erreur, ne se voient pas au build et ne se trouvent qu'en
mesurant.

- **`nth-child` n'accepte pas de `var()`.** `:nth-child(n + var(--x))` est un
  sélecteur invalide, jeté en silence : le mur s'affichait entier avec un bouton
  qui ne servait à rien. C'est la même famille que le rayon de flou écrit en
  variable.
- **`columns` coupe une carte plus haute que sa boîte.** Le repli borne la
  hauteur du mur ; une carte qui dépasse cette hauteur est scindée, et sa suite
  passe en haut de la colonne voisine. `break-inside-avoid` n'y peut rien, le
  navigateur n'a pas le choix. Deux colonnes posées à la main règlent le cas,
  avec une répartition gloutonne et non alternée, sinon les deux plus longues
  tombent du même côté.
- **Un bloc rogné en hauteur doit retirer du clavier ce qu'il rogne.** Un
  commentaire affirmait que rogner ne piégeait personne, les cartes ne
  contenant rien de cliquable. C'était vrai le jour où il a été écrit et faux le
  lendemain. `inert` sur toute carte dont le **bas** dépasse la ligne : une carte
  à cheval montre son début et cache sa fin, or ce qui se clique est en bas.

Et une quatrième, à deux composants qui ne se connaissent pas : sur téléphone,
la barre d'appel fixe et la fenêtre des entretiens portent toutes deux `z-50`,
donc la barre recouvrait le bas de la fenêtre et y répétait le même bouton.
`body:has([role="dialog"][data-state="open"])` l'efface, avec `[data-state]` et
pas seulement `[role]` : Radix garde le nœud pendant l'animation de fermeture.

### Ce qui se déplie se mesure sur autre chose que lui-même, et se fond en pixels

Le mur de la communauté s'ouvre par paliers, et il a fallu reprendre les trois
valeurs qui décidaient de son repli. Aucune ne levait d'erreur.

- **Un fondu en pourcentage s'étire avec ce qu'il fond.** Le bas du mur
  s'éteignait sur ses trente-huit derniers pour cent : trois cents pixels au
  repli, ce qui est une demi-carte, mais trois mille au premier palier,
  c'est-à-dire une dizaine de posts effacés par le geste censé les découvrir.
  Plus on ouvrait, plus on masquait. **Une bande de fondu s'écrit en pixels**,
  `calc(100% - 240px)`, parce que ce qu'on veut estomper est une fin de carte,
  et qu'une carte a une hauteur en pixels.
- **Un bloc rogné ne peut pas dire la hauteur qu'il aurait sans l'être.** On
  mesurait la plus haute de ses deux colonnes, ce qui est juste tant qu'elles
  sont côte à côte et faux dès qu'elles s'empilent : sur téléphone le mur fait
  la somme des deux, quarante et un mille pixels, et on en annonçait vingt
  mille. Le dernier palier découvrait le double de ce qu'il promettait. La
  mesure vit donc sur un **bloc intérieur** qui porte le flux, le cadre ne
  gardant que la hauteur bornée, l'`overflow` et le masque.
- **Une hauteur de repli en pixels ne décrit pas la même page à deux
  largeurs.** Sept cent soixante pixels laissaient deux posts entiers en large,
  où les colonnes sont côte à côte, et un post et demi à 375 px, où elles
  s'empilent. Ce qu'on veut n'est pas une hauteur, c'est **un nombre de posts
  lisibles avant le fondu** : le repli se mesure donc, et le nombre passé n'est
  plus qu'un plancher. Le prix est connu et assumé : sur téléphone, deux posts
  entiers font quatre mille quatre cents pixels, parce qu'un post de ce mur en
  fait deux mille.
- **Un pas en pixels ne tient aucune promesse de nombre de clics.** Rémy voulait
  deux appuis au maximum ; mille huit cents pixels par clic en demandaient dix
  sur un écran large et vingt sur un téléphone, pour la raison ci-dessus. Le
  palier est donc **une fraction de ce qui reste**, et c'est le nombre d'appuis
  qui se déclare.


## Pas de backend, et c'est un choix

Il n'y a **aucune base de données** dans ce dépôt. Les pages sont rendues au
build et servies en statique par le CDN de Vercel ; ce qui doit s'exécuter à la
demande passe par une server action.

- Un formulaire qui envoie un mail se fait en server action, sans base.
- Du contenu qui ne change qu'à la mise à jour du site vit dans le dépôt.

### Le contenu vit dans `apps/web/contenu/site.ts`

Tout le texte du site tient dans ce fichier. Les pages ne font que le mettre en
forme. Corriger une phrase, c'est modifier ce fichier, rien d'autre.

Une seule exception : `apps/web/contenu/legal.ts`, qui porte les CGV, la
politique de confidentialité et les mentions légales. Ces trois documents pèsent
le double du reste du site, personne ne les édite à la phrase, et ils se
remplacent en bloc le jour où un juriste en produit une version neuve. Les
mélanger au contenu de vitrine noierait ce qui se relit sous ce qui ne se relit
pas.

Ce fichier a été produit par extraction du site en ligne, pas saisi à la main.
**Il est reproduit avec ses défauts**, signalés en commentaire là où ils
tombent : les CGV portent les traces d'un remplacement automatique raté, la
confidentialité a trois variables de gabarit jamais remplies. Réparer une phrase
de CGV au jugé, c'est modifier un document qui engage la société. Cela se
décide, cela ne se devine pas, et cela n'appartient pas à l'agent.

**Le texte est écrit par Rémy, jamais par l'agent.** C'est la règle la plus
stricte du dépôt et elle n'a pas d'exception. Un titre, une accroche, un
témoignage, un chiffre, un paragraphe de CGV : rien de tout cela ne s'invente,
même « en attendant », même « pour voir le rendu ». Un texte inventé qui a l'air
plausible se corrige ligne à ligne, des mois plus tard, quand plus personne ne
sait ce qui était vrai. Et sur un site de formation, un chiffre inventé est une
allégation commerciale.

Ce que l'agent a le droit d'écrire : les libellés d'interface strictement
nécessaires (« Ouvrir le menu »), signalés comme provisoires, et les
descriptions d'emplacement. Rien d'autre.

Une section sans texte n'affiche pas une phrase de remplissage : elle affiche un
`<Emplacement>` qui dit ce qu'elle attend. Il en reste plusieurs, et le site ne
part pas en production tant qu'il en reste un.

### Les articles de la lettre sont hébergés ici, pas seulement liés

Le flux Substack ne porte pas qu'un titre et un lien : il porte **le corps
entier de l'article**, ses images, son auteur et sa date. Le site n'en affichait
que l'accroche avant d'envoyer le lecteur ailleurs, donc tout le référencement de
textes écrits par Rémy allait à Substack. Chaque article a désormais sa page.

**Le HTML du flux est reconstruit, jamais recopié.** Sur vingt articles, Substack
émet 1 040 `div`, 220 `button`, 86 `form`, 86 `input` : ce sont ses encarts
d'abonnement et l'habillage de son éditeur. `lib/article-substack.ts` tient une
**liste blanche qui réécrit balise par balise** ; tout ce qui n'y est pas
disparaît, ses enfants restent, et aucun attribut ne survit sauf ceux listés. La
différence avec une liste noire n'est pas de style : une expression rationnelle
qui efface les `<script>` se contourne, une sortie réécrite ne peut contenir que
ce qu'on a émis. C'est ce qui rend le `dangerouslySetInnerHTML` acceptable.

Seule exception active : les `iframe` de `youtube-nocookie.com`, comparées sur
l'origine entière et non par `includes`. Une vidéo intégrée fait partie de
l'article.

**Le slug vient de Substack**, pas du titre. Un titre se corrige après
publication, une adresse non : le recalculer ferait changer nos adresses sous
les pieds de Google à chaque retouche.

**Les cotes des images se relisent dans le nom du fichier.** Substack laisse
`…_2816x1536.jpeg` dans l'adresse de son redimensionneur ; sans `width` et
`height`, la page saute au chargement.

**Ce que le code ne règle pas, et qui se décide.** Le même texte existe
maintenant à deux adresses, et `lettre.funnels.club` se déclare canonique de
lui-même. Nos pages font de même : les deux revendiquent l'original, et Google
choisit celle qui porte le plus de signaux. **La seule réparation complète est
chez Substack**, en y déclarant notre adresse comme canonique ou en cessant d'y
publier. C'est une décision de Rémy, pas de l'agent, et la mention de source en
bas de chaque article existe pour cette raison.

**Un article publié apparaît tout seul, et `dynamicParams` est ce qui le
permet.** `generateStaticParams` ne s'exécute qu'au build : elle fige la liste
des adresses connues au moment du déploiement. À `false`, un article publié
après coup aurait **une carte sur `/articles`, qui rafraîchit toute seule, et une
page qui rend 404** jusqu'au prochain déploiement. Le défaut est silencieux : le
build passe, la liste se met à jour, et seul un visiteur qui clique le découvre.

Il a été vérifié plutôt que supposé : en limitant `generateStaticParams` à trois
articles puis en construisant, les articles hors liste rendent 200 avec leur
texte entier, et un slug inventé rend toujours 404. La même règle vaut pour les
pages de pagination.

Le délai est de **dix minutes**, dans `FRAICHEUR`. C'est aussi la fenêtre
pendant laquelle l'adresse d'un article tout neuf peut encore rendre un 404,
faute d'être dans le flux en cache.

**Le blog n'affichera jamais que les vingt derniers articles**, parce que c'est
ce que le flux Substack expose. Le vingt et unième publié fait disparaître le
plus ancien, page comprise.

### Le contenu extérieur arrive par flux RSS

La lettre est lue dans le flux Substack de `lettre.funnels.club`, au build puis
toutes les heures (`next: { revalidate }`). Les pages restent statiques et
servies par le CDN ; un article publié apparaît sans redéploiement. Si le flux
tombe, `lireArticles` renvoie une liste vide plutôt que de faire échouer le
build. C'est la seule donnée extérieure du site, et elle ne justifie ni base ni
serveur.
- Le jour où il faut relire ce qu'on a écrit, ou qu'une personne modifie le
  contenu sans passer par le code, alors il faut Convex **et** l'auth qui va
  avec, pas l'un sans l'autre : une fonction Convex est publique par nature, qui
  connaît l'URL du déploiement peut l'appeler.

### Pas de registre des droits non plus

La stack de départ impose qu'aucune page ne se crée sans son droit, avec un
registre `PAGES` et un script qui refuse de construire sans. **Un site vitrine
n'a aucun écran à protéger**, donc ni registre ni script ici. Ce n'est pas un
oubli : c'est à remonter en même temps que l'authentification, le jour où une
première page cesse d'être publique.

---

## Jamais `pnpm`, `npx` ni `turbo` depuis Claude : `node` directement

**Lancé depuis l'app Claude, `pnpm` couvre l'écran de fenêtres macOS**
« « pnpm » souhaite accéder aux fichiers de votre dossier Documents », une
par processus, et « Autoriser » n'y change rien. La cause : le dépôt vit
dans `~/Documents`, que macOS protège, et `pnpm` est ici un exécutable
autonome signé ad hoc, dont macOS ne retient pas l'autorisation. `turbo run
dev` en lance plusieurs, en boucle. La règle était écrite dans le dépôt
Funnels-Club et pas ici : elle a coûté la même rafale à Rémy une seconde
fois.

- **Les serveurs** passent par `.claude/launch.json`, qui appelle `node` sur
  le point d'entrée de Next : `node node_modules/next/dist/bin/next dev`,
  depuis `apps/web`. Ne jamais y remettre `pnpm` ni `turbo`.
- **Les vérifications** suivent la même règle, depuis `apps/web` :
  `node node_modules/typescript/bin/tsc --noEmit` et
  `node_modules/.bin/eslint . --max-warnings 0` (le relais local, qui pose le `NODE_PATH` de pnpm ; appelé par `node` directement, ESLint ne trouve plus ses greffons). Le build de
  vérification : `NEXT_DIST_DIR=.next-verif node node_modules/next/dist/bin/next build`.
- **Installer un paquet** (`pnpm add`, `shadcn add`) reste à Rémy, dans son
  terminal.
- **Au premier signe de fenêtre**, arrêter les serveurs avant toute autre
  chose.

## Ne jamais construire dans le dossier que sert le serveur de Rémy

`next dev` et `next build` écrivent tous les deux dans `apps/web/.next`. Lancer
un build de vérification pendant que le serveur de développement tourne lui
remplace ses morceaux sous les pieds : il sert des fragments périmés, **les
images et des bouts de page cassent**, et rien ne le signale, puisque les deux
commandes réussissent. C'est arrivé, et ça s'est cherché longtemps dans le code
des images avant qu'on pense au dossier.

D'où `distDir: process.env.NEXT_DIST_DIR || ".next"` dans `next.config.mjs`. Un
build de vérification s'écrit donc :

```sh
cd apps/web && NEXT_DIST_DIR=.next-verif node node_modules/next/dist/bin/next build
```

Vercel ne pose pas cette variable, donc rien ne change pour lui.

**Et vérifier se fait de préférence sur le serveur de Rémy**, sur le 3000, plutôt
qu'en lançant un serveur de production à côté : c'est ce qu'il regarde, et une
page servie par deux processus différents peut diverger sans qu'on le voie.

## La performance se mesure, et un seul composant peut coûter toute la page

Rémy a demandé un audit : « ça lague à l'ouverture des pop-ups, du menu ». Tout
est parti d'un relevé sur un **build de production servi en local**, jamais sur
le serveur de développement, qui ne minifie pas et compile à la demande.

**Le coupable était un seul composant, et il pesait quatre-vingt-dix pour cent
du document.** `DotPattern` de MagicUI dessine **un `<circle>` par point** : sur
la traversée du coaching aux entretiens, haute de quatre mille pixels, cela
faisait **21 252 nœuds** sur les 23 550 de la page. Ce n'est pas un problème de
poids mais de **lag** : chaque ouverture de fenêtre oblige le navigateur à
recalculer style et disposition sur tout le document.

Relevé avant et après, à l'image près :

| | avant | après |
|---|---|---|
| nœuds DOM | 23 550 | **2 432** |
| ouvrir une fenêtre d'entretien | 292 ms | **49 ms** |
| ouvrir le menu des tâches | 201 ms | **36 ms** |

Un geste est perçu comme instantané en dessous de cent millisecondes : on y est
largement, alors qu'on en était au triple.

**Le remplaçant est un dégradé radial répété**, `SemisPoints`, qui donne le même
dessin pour **zéro nœud**. C'est un écart à la règle qui interdit de refaire à la
main ce qu'un registre donne, et le chiffre est ce qui le justifie. Leur fichier
reste dans `packages/ui` : il convient parfaitement à une surface de la taille
d'une carte, ce pour quoi il est écrit. **La leçon vaut pour le prochain
composant de registre posé sur une grande surface : compter ce qu'il dessine.**

### Les vingt-deux articles se chargent à la demande

Sur décision de Rémy, après la mesure. Ils étaient rendus par le serveur et
passés à la fenêtre : **tout le monde les téléchargeait, qu'on en ouvre un ou
aucun**. Relevé : 766 Ko de charge utile React sur une page de 1 Mo, pour du
texte qu'on lit un à la fois.

| | avant | après |
|---|---|---|
| HTML de la page | 1 025 Ko | **550 Ko** |
| charge utile React | 766 Ko | **293 Ko** |
| un entretien | — | **7 Ko** |

**La route est figée au build**, `force-static` et `generateStaticParams` : ce
sont vingt-deux fichiers écrits une fois et servis par le CDN, pas une API. Un
identifiant absent d'`entretiensImmersion` rend un 404 : ce n'est pas une lecture
publique d'`avis.ts`.

**Les données partent brutes.** Le caviardage des noms et la réécriture des liens
du tunnel restent à l'affichage, comme partout dans ce dépôt : les transformer
dans la route obligerait à reproduire la façon dont `ArticleAvis` les applique,
champ par champ, et deux écritures de la même règle finissent par diverger.
Vérifié sur une fenêtre ouverte : huit sections, seize paragraphes, sept liens,
**zéro sortant**.

**Le préchargement au survol est ce qui garde le clic instantané.** Une fenêtre
qui attend le réseau au moment du clic, c'est exactement le « ça lague » qu'on
venait de corriger. La demande part au survol, au focus clavier et au premier
contact du doigt ; le temps d'amener le pointeur jusqu'au clic, la réponse est
là. Mesuré en local : ouverture en 41 ms, article arrivé 25 ms plus tard, et
**aucun squelette à la réouverture** d'un entretien déjà lu, le cache étant un
module partagé entre les trois cartes du hero et les vingt-deux de la galerie.

**Un identifiant et non une fonction** pour le préchargement des cartes du hero :
`CartesTemoignage` est un composant serveur, et une fonction ne traverse pas la
frontière. Les gestionnaires vivent donc dans `ModaleAvis`, déjà côté client. Le
build le dit sans ambiguïté quand on s'y trompe : « Event handlers cannot be
passed to Client Component props ».

**Le squelette a la forme de ce qu'il remplace**, en-tête coloré, titre, chapô,
cadre de vidéo et bloc blanc : un rectangle de la bonne taille évite que la
fenêtre saute quand le texte arrive. `aria-busy` dit qu'elle se remplit, sans
inventer une phrase d'attente.

### Les animations s'arrêtent quand elles sortent de l'écran

Sur demande de Rémy, et par deux mécanismes, parce qu'il en faut deux :

- **Les animations CSS** se mettent en pause par `animation-play-state`, posé par
  une règle globale sur `[data-hors-ecran]`, attribut que `AnimeSiVisible` pose
  et retire. Une règle CSS attrape **tout** le sous-arbre, y compris les fichiers
  de registre qu'on ne retouche pas. La pause garde l'image courante : rien ne
  saute au retour, là où un démontage ferait repartir du début.
- **Les animations de Motion** n'ont pas d'`animation-play-state` à suspendre :
  elles tournent en JavaScript. Il faut couper la propriété animée
  (`PortraitsFlottants`) ou démonter le composant (`RayonsFond`). Ces
  cinq rayons coûtaient dix images par seconde, mesurées : 110 dans la section du
  modèle contre 120 partout ailleurs.

**L'attribut est retiré et non ajouté à l'entrée**, pour qu'une page servie sans
JavaScript garde ses animations plutôt que de les perdre.

### Les affiches de Wistia se relaient, elles ne se recopient plus

Rémy a vu sur `/debuts` « une frame, puis la miniature ». C'était **l'ancienne
miniature** : les affiches étaient des copies figées dans `public/temoignages`,
et il change ses miniatures dans Wistia. Mesuré le 9 novembre 2026 : trois sur
trente-quatre ne correspondaient plus, et celle de `/lancement` a changé
pendant la mesure. Le site montrait sa copie, puis le lecteur peignait la vraie.

`app/affiches/[fichier]/route.ts` sert donc l'affiche **telle que Wistia
l'affiche**, en WebP et en trois largeurs (640, 960, 1 280), figée au build et
revalidée toutes les dix minutes : aucune requête ne part chez Wistia à
l'ouverture d'une page. `LecteurVideo` s'y branche tout seul dès que
l'affiche est `/temoignages/<id>.jpg` ; une affiche choisie exprès (accueil,
hub) reste servie telle quelle. Les copies locales restent, comme repli si
Wistia ne répond pas et comme vignette des données structurées.

Mesuré sur `/debuts` au téléphone : 327 Ko de JPEG avant, 69 Ko de WebP après.
**L'en-tête `Cache-Control` de `next.config.mjs` n'est pas décoratif** : sans
`max-age`, la réponse ISR ne se gardait pas dans le navigateur et chaque
affiche se téléchargeait deux fois. En mode natif, le lecteur préconnecte aussi
les trois serveurs de Wistia, et l'affiche hors du haut de page est différée.

**Ça ne suffisait pas, et Rémy l'a revu sur `/lancement-appel`.** Le lecteur de
Wistia a deux couches : un `<video>` sans affiche (`blank.gif`), qui montre sa
première image dès qu'il a des données, et la miniature, une image séparée qui
arrive en fondu par-dessus. Selon ce qui sort du cache en premier, on voit la
première image un quart de seconde. **L'iframe reste donc à `opacity-0`** jusqu'à
ce que Wistia envoie `transitiondone` par `postMessage`, avec notre affiche
identique dessous. Trois pièges rencontrés :

- **`transitiondone` n'arrive qu'une fois le lecteur dans l'écran.** Un secours
  parti dès la création montrait trop tôt une iframe hors champ ; il part donc
  à l'entrée dans l'écran (2,5 s), plus un dernier recours absolu à 5 s.
- **L'iframe du haut est rendue par le serveur** et peut finir avant
  l'hydratation : l'écoute est un script en HTML brut posé juste avant elle
  (`ECOUTE_WISTIA`), qui range les identifiants prêts dans `window.__wistiaPret`.
- **Un onglet en arrière-plan ne se dessine pas** : ni l'observateur ni Wistia ne
  s'y déclenchent. Un test qui y tourne conclut à tort que rien ne marche.

Mesuré en local : affiche à 95 ms, iframe révélée à 817 ms, aucune image
intermédiaire ; Roland, plus bas, révélé 345 ms après qu'on a défilé jusqu'à lui.

### L'iframe de Wistia attend d'approcher de l'écran

`natif` sert le lecteur de Wistia d'emblée, sur décision de Rémy, et rien ne
change à l'écran : on ne déplace que le **moment** où l'iframe est créée. Les
trois iframes de la page se chargeaient à l'ouverture ; elles arrivent maintenant
trois cents pixels avant d'être visibles, donc prêtes quand on les atteint, et
l'affiche tient la place entre-temps. Ce n'est pas le repli du reste du site, qui
remplace l'iframe par une affiche cliquable : ici le lecteur apparaît sans clic.

### Le dossier `.next-verif` sort du lint

Next ignore `.next` d'office mais pas celui-là : le lint partait analyser le
JavaScript compilé et rendait des centaines d'avertissements sur du code qui
n'est pas le nôtre. C'est arrivé trois fois avant d'être écrit dans
`apps/web/eslint.config.mjs`.

### Le texte roule partout où l'on survole

Le menu de l'en-tête, le bouton « Fermer » des fenêtres et la pilule des tâches
ont rejoint les liens du pied de page et le bouton du mur, sur demande de Rémy.
`TexteRoulant` demande `group/roule` sur ce qui porte le survol, faute de quoi il
ne se déclenche que sur les lettres et non sur l'entrée entière.

## Vérifications avant de conclure

Depuis `apps/web`, et jamais par `pnpm` depuis Claude (voir plus haut) :

```sh
node_modules/.bin/eslint . --max-warnings 0
node node_modules/typescript/bin/tsc --noEmit
NEXT_DIST_DIR=.next-verif node node_modules/next/dist/bin/next build
```

Rémy, dans son terminal, peut garder `pnpm turbo run lint check-types build`.
