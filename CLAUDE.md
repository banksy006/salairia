# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Projet

**Salairia** — site SEO français sur la rémunération (salaire, freelance, portage, auto-entrepreneur, SASU). Modèle économique : **affiliation**. Public : salariés, freelances, dirigeants, auto-entrepreneurs.

- **Tagline** : « Votre rémunération, sans zone d'ombre »
- **Hébergement cible** : Vercel
- **Pas de base de données au MVP** : tout est en JSON statique + ISR
- **Ton UI** : tutoiement pour l'interface et les CTA. Le vouvoiement est réservé aux contenus YMYL (à venir).

## Stack

| Couche | Choix |
|---|---|
| Framework | Next.js 16 (App Router) |
| Runtime | React 19 |
| Langage | TypeScript (strict) |
| Styling | Tailwind CSS v4 (CSS-first config) |
| Polices | `next/font/google` — Inter |
| Lint | ESLint (config par défaut `eslint-config-next`) |
| Alias import | `@/*` → `./src/*` |
| Déploiement | Vercel |

## Commandes

```bash
npm run dev      # dev server (http://localhost:3000)
npm run build    # build production
npm run start    # servir le build
npm run lint     # eslint
```

## Architecture

Structure App Router, répertoire `src/` :

```
src/
├── app/
│   ├── layout.tsx                             # Root layout : Header + Footer globaux, Inter, metadata SEO
│   ├── page.tsx                               # Home : hub simulateurs + personas + maillage interne
│   ├── globals.css                            # Palette Salairia via @theme inline (Tailwind v4)
│   └── simulateurs/
│       ├── page.tsx                           # Hub des simulateurs
│       └── portage-salarial/page.tsx          # Simulateur portage
├── components/
│   ├── layout/
│   │   ├── Header.tsx                         # Wordmark + tagline (global via layout.tsx)
│   │   └── Footer.tsx                         # Footer 4 colonnes (global via layout.tsx)
│   └── simulateurs/
│       ├── PortageContext.tsx                 # Provider + hook usePortage (state partagé)
│       ├── PortageSimulator.tsx               # Client : inputs + résultats + comparatif
│       ├── ApercuCard.tsx                     # Client : preview 3 KPI dans le hero
│       └── TocSidebar.tsx                     # Sommaire flottant desktop
└── lib/
    └── calculators/
        └── portage.ts                         # Logique pure, testable sans React
```

Le **`Header` et le `Footer` sont rendus une seule fois** dans `src/app/layout.tsx`. Les pages ne doivent **pas** les rendre elles-mêmes. Chaque page retourne son contenu dans un `<div className="mx-auto w-full max-w-6xl px-6 py-…">` (ou plusieurs `<section>` si elle a des bandeaux pleine largeur comme la home).

## Pages disponibles

**L'inventaire des routes vit désormais dans `docs/STATUS.md`** — il y est tenu à jour avec l'état d'indexation, la fraîcheur de chaque jeu de données et le backlog. Ne pas dupliquer la liste ici, elle se périme immédiatement.

Au 28 juillet 2026 : 28 routes, 9 simulateurs, 5 guides, 2 comparateurs, 1 rubrique actualités, 6 pages institutionnelles et légales.

Une page d'offre (`/services/*`) s'ajoute à **cinq endroits** : `src/lib/services.ts`, `src/app/sitemap.ts`, le `Footer`, le hub `/services` (automatique via `SERVICES_LISTE`) et `docs/STATUS.md`.

Toute nouvelle route doit être ajoutée à **quatre endroits** : `src/app/sitemap.ts`, le `Footer`, le hub de sa section, et `docs/STATUS.md`.

### Note stratégique — no-cookie + Plausible

**Différenciation RGPD forte** : choix Plausible Analytics (Allemagne, RGPD-by-design, sans cookie) + zéro cookie traceur déposé par Salairia. Les concurrents directs (URSSAF.fr, Boursorama, Hellowork, comparateurs de portage) ont tous Google Analytics + bandeau de consentement intrusif. Argumentaire EEAT et confiance fort, à exploiter dans la com / le contenu / les signaux d'autorité. **Ne pas introduire** de Google Analytics, Facebook Pixel, Hotjar, ou tout autre script tiers sans discussion explicite : cela invaliderait la page `/politique-cookies` et obligerait un bandeau de consentement.

### Note stratégique — neutralité vs affiliation

La phrase d'engagement de la home (section « Pourquoi Salairia ») a été reformulée en **« Comparatifs indépendants »** (au lieu de « Vraiment neutres ») pour cohérence avec le modèle économique d'affiliation futur. Le classement reste basé sur critères objectifs (frais, services) même si des liens d'affiliation sont ajoutés — pattern Wirecutter / Selectra : l'affiliation ne modifie pas l'ordre, elle finance le projet. **Ne pas rétropédaler** vers « aucune société ne nous finance » sans discussion : cette phrase deviendrait fausse dès la monétisation et minerait la crédibilité EEAT.

Pas d'abstractions prématurées au-delà de `Header`/`Footer` et du contexte portage. Les abstractions supplémentaires (layout de section, primitives UI) s'introduiront quand un deuxième écran en aura vraiment besoin.

## Charte graphique

Palette centralisée dans `src/app/globals.css`. Chaque couleur est exposée :
1. comme **variable CSS** sous `:root` (valeur source)
2. puis remappée dans `@theme inline` pour générer les utilitaires Tailwind (`bg-primary`, `text-muted-foreground`, etc.)

| Token | Valeur | Usage |
|---|---|---|
| `--primary` | `#1E40AF` | Bleu confiance — wordmark, titres, liens |
| `--primary-foreground` | `#FAFAF9` | Texte sur fond primary |
| `--accent` | `#059669` | Vert émeraude — CTA, succès |
| `--accent-foreground` | `#FFFFFF` | Texte sur fond accent |
| `--background` | `#FAFAF9` | Fond global (blanc cassé chaud) |
| `--foreground` | `#0F172A` | Texte principal (slate 900) |
| `--muted` | `#F1F5F9` | Cards et sections secondaires |
| `--muted-foreground` | `#475569` | Texte secondaire (slate 600) |
| `--destructive` | `#DC2626` | Erreurs, actions destructives |
| `--destructive-foreground` | `#FFFFFF` | Texte sur destructive |
| `--border` | `#E2E8F0` | Bordures (slate 200) |
| `--ring` | `rgb(30 64 175 / 0.4)` | Focus ring (primary 40 %) |

**Mode clair uniquement.** Pas de dark mode au MVP — à rajouter plus tard si le besoin se confirme.

**Police** : Inter via `next/font/google`, chargée dans `layout.tsx`, variable CSS `--font-inter` exposée à `@theme inline` en tant que `--font-sans`.

## Favicon et icônes — ne pas y toucher

Les icônes sont déclarées **une seule fois**, par la convention de fichiers de l'App Router, et s'appliquent automatiquement à **toutes les pages** — présentes et futures :

| Fichier | Sert | Pour qui |
|---|---|---|
| `src/app/favicon.ico` | `/favicon.ico` (16, 32 et 48 px) | navigateurs qui réclament ce chemin d'office, Safari en tête |
| `src/app/icon.svg` | `/icon.svg` | navigateurs modernes |
| `src/app/apple-icon.tsx` | `/apple-icon` (PNG 180×180) | écrans d'accueil iOS, qui refusent le SVG |

**Les trois sont nécessaires.** Le `.ico` en particulier : les navigateurs le demandent indépendamment de la balise `<link>`, et quand il renvoie 404 ils affichent une icône par défaut ou une version en cache. C'est ce qui faisait apparaître le logo Vercel sur certains onglets.

Le `.ico` est généré à partir de la même géométrie que `icon.svg` (fond `#1E40AF`, trois barres ascendantes, la plus haute en `#6EE7B7`). Si le logo change, régénérer les trois.

**Règle absolue : ne jamais déclarer de bloc `icons:` dans le `metadata` d'une page ni du layout.** Une déclaration explicite écrase la convention de fichiers et casse le favicon sur la page concernée — c'est exactement le bug qui a été corrigé le 28 juillet 2026.

Aucune action n'est requise pour une nouvelle page : elle hérite des icônes automatiquement.

## Email du domaine — signature et DMARC

La signature Gmail de `nizar@salairia.com` charge ses images depuis `public/email/` : `nizar-laghrifi.png` (192 px, affichée à 96) et `salairia-logo.png` (48 px, affichée à 24). Chaque mail envoyé pointe vers ces URL : **ne jamais les renommer ni les supprimer**, sinon les images cassent dans tous les mails déjà partis. Pour changer une image, la remplacer sous le même nom et incrémenter le `?v=` dans la signature.

Le DNS est chez **name.com**, pas chez Vercel. La réception passe par la redirection name.com (MX `mx*.name.com`) ; SPF actuel : `v=spf1 a mx ~all`.

**Rappel — DMARC absent (vérifié le 20 octobre 2026).** À ajouter chez name.com avant le lancement de la newsletter Brevo et des mails de prospection envoyés depuis `nizar@salairia.com` :

```
_dmarc.salairia.com  TXT  "v=DMARC1; p=none; rua=mailto:contact@salairia.com"
```

`p=none` ne bloque aucun mail : on lit les rapports deux à quatre semaines, puis on passe à `p=quarantine`. Si Brevo propose sa propre valeur DMARC à l'authentification du domaine, prendre la sienne — un seul enregistrement `_dmarc`, jamais deux. Supprimer ce rappel une fois l'enregistrement en place (`dig +short TXT _dmarc.salairia.com`).

## Newsletter — capture d'email (21 octobre 2026)

Objectif : transformer les lecteurs des pages « chiffre 2027 » (SMIC, PASS, barème, retraites) en liste possédée, avant le décret SMIC de mi-décembre. Pas de pop-up : un bloc `NewsletterForm` en ligne, placé là où la page dit que le chiffre définitif n'est pas encore connu, avec une promesse datée par page.

| Pièce | Fichier |
|---|---|
| Formulaire client (états idle / envoi / confirmé / déjà inscrit / erreur, honeypot `site`) | `src/components/NewsletterForm.tsx` |
| Catégories, validation, jetons HMAC, appels Supabase (RPC) et Resend (REST) | `src/lib/newsletter.ts` (`server-only`) |
| Routes | `POST /api/newsletter` · `GET /api/newsletter/confirmer?t=` · `GET /api/newsletter/desinscrire?t=` |
| Pages | `/newsletter` (hub, indexée) · `/newsletter/confirmee` et `/newsletter/desinscrite` (noindex) |
| Blocs en page | smic-2027 (section calendrier), plafond-securite-sociale-2027 (revalorisation), bareme-impot-2027 (calendrier), calendrier-paiement-retraite-2027 (fin-2026) |

**Données** : table `public.abonnes` (email unique, categorie, page, cree_le, confirme_le, desinscrit_le), RLS activée **sans policy**. Seules trois fonctions `SECURITY DEFINER` (`newsletter_inscrire`, `newsletter_confirmer`, `newsletter_desinscrire`) sont exécutables par la clé publique, ce qui suffit aux routes serveur. Le SQL de référence est dans `docs/newsletter.sql`.

**Simple opt-in + mail de bienvenue immédiat** (décidé le 21 octobre 2026, la double confirmation coûtait 20 à 30 % des inscrits) : le formulaire et sa mention valent consentement, l'adresse est marquée confirmée à l'inscription et un mail de bienvenue part aussitôt. Ce mail sert de filet : les adresses mal tapées rebondissent une par une, pas en masse le jour du premier envoi — important, le compte Resend est partagé avec DUERP et se fait suspendre au-delà d'environ 4 % de rebonds. Chaque mail porte les en-têtes `List-Unsubscribe` + `List-Unsubscribe-Post` (désinscription en un clic, `POST /api/newsletter/desinscrire`). Les jetons de désinscription (et l'ancienne route `confirmer`, gardée pour les liens déjà envoyés) sont des HMAC-SHA256 sans état (`NEWSLETTER_SECRET`).

**Variables Vercel** : `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `RESEND_API_KEY`, `NEWSLETTER_SECRET` (32 octets aléatoires), `NEWSLETTER_FROM` (défaut `Salairia <newsletter@salairia.com>`). Aucune dépendance npm ajoutée : Supabase et Resend sont appelés en `fetch`.

**Mesure** : événement Plausible `Inscription newsletter` avec la propriété `categorie`, déclenché côté client au premier succès. À déclarer comme objectif dans le dashboard Plausible. Aucun cookie.

**Règles** : chaque mail envoyé doit contenir le lien de désinscription signé (`signer("desinscrire", email)`) ; la politique de confidentialité (section « Newsletter et alertes par email ») cite Supabase et Resend comme sous-traitants — la mettre à jour si l'un des deux change. Tutoiement dans les formulaires et les mails, comme le reste de l'interface.

## SMIC : hausse annoncée du 1er décembre 2026 (11 novembre 2026)

Le 9 novembre 2026, le ministre du Travail a annoncé +1,6 % au 1er décembre 2026, en avance sur la revalorisation de janvier. **Le décret n'était pas paru le 11 novembre** : seul le taux est annoncé. Tous les montants « au 1er décembre » du site (12,51 €/h, 1 897,35 € bruts, environ 1 502 € nets) sont **calculés** dans `src/lib/smic-annonce.ts` et présentés comme tels. `SALAIRE_2026.SMIC_MENSUEL_BRUT` n'a pas été touché : il reste le SMIC en vigueur jusqu'au 30 novembre.

**Décret paru le 26 novembre 2026** (n° 2026-1082 du 25 novembre, lu sur Légifrance le 30 novembre) : 12,51 €/h et 1 897,35 €, identiques au calcul. `DECRET_PUBLIE` est à `true`, `SALAIRE_2026.SMIC_MENSUEL_BRUT` vaut 1 897,35 €, les pages smic-2027, ce-qui-change, salaire-apprenti-2027 et pension-de-reversion-2027 citent le décret. Campagne `smic-decembre-2026-decret` prête (second mail promis), à envoyer après validation d'un mail de test. Le SMIC de juin reste disponible sous `smicJuin2026` (alias `smicEnVigueur`) pour les comparaisons.

## Campagnes newsletter (11 novembre 2026)

Un mail de campagne est une fonction dans `src/lib/newsletter-campagnes.ts` (objet, texte, HTML), dont les chiffres viennent des mêmes modules que les pages. Envoi par `POST /api/newsletter/envoyer`, route fermée (404) sans le jeton `NEWSLETTER_ADMIN_TOKEN` (Vercel + `.env.local`). La route ne lit pas la table : la liste des destinataires vient d'un export CSV de `abonnes` fait dans le dashboard Supabase.

```bash
node scripts/envoyer-campagne.mjs <campagne> --apercu             # HTML dans .newsletter/
node scripts/envoyer-campagne.mjs <campagne> --test moi@exemple.fr
node scripts/envoyer-campagne.mjs <campagne> --liste export.csv            # à blanc
node scripts/envoyer-campagne.mjs <campagne> --liste export.csv --envoyer  # réel
```

Le script consigne les adresses servies dans `.newsletter/<campagne>.json` (non commité) : le relancer n'envoie jamais deux fois. **Aucun envoi réel sans validation explicite de Nizar sur un mail de test.** Exporter uniquement les lignes `desinscrit_le is null` de la bonne catégorie.

## Veille réglementaire (11 novembre 2026)

Née d'un retard de deux jours sur l'annonce SMIC. `node scripts/veille.mjs` interroge les flux RSS officiels (ministères du Travail et de l'Économie, Agirc-Arrco) et la recherche d'actualités serper.dev (clé `SERPER_API_KEY` dans `.env.local`, un crédit par sujet et par exécution), filtre sur les mots-clés de `docs/veille/sujets.json` et sur un vocabulaire de changement (décret, arrêté, revalorisation…), et n'affiche que ce qui est nouveau depuis la dernière exécution (historique dans `.veille/`, non commité). Chaque sujet liste les pages et fichiers à relire. Une tâche planifiée de l'app Claude (`veille-salairia`) le lance chaque matin et vérifie les signaux forts à la source officielle. **Toute nouvelle page « chiffre daté » ajoute son sujet à `sujets.json`.** Le script détecte, il ne source pas : un titre de presse ne justifie jamais à lui seul un chiffre publié.

## Affiliation « particuliers » et sondage de profil (12 novembre 2026)

Export Plausible du 12 novembre (91 jours) : 14 398 visiteurs, 93 % depuis les moteurs, 47 % sur smic-2027, 73 sur le comparateur portage, 7 visiteurs ayant cliqué un lien partenaire. L'audience réelle est faite de salariés, de retraités et de gestionnaires de paie, pas de freelances. Décision : l'affiliation se développe d'abord sur les pages SMIC et retraite, avec des offres pour particuliers. Candidatures Awin en attente au 12 novembre : BoursoBank FR et Hiscox FR. **Aucun lien d'affiliation n'est posé avant acceptation du programme**, et toujours avec `rel="sponsored"`, `data-partenaire` et la mention « lien partenaire ». Pas d'offre de crédit ni de placement risqué sur ces pages (public au SMIC, contenu YMYL).

`src/components/SondageProfil.tsx` pose une question en un clic (« Tu consultes le SMIC en tant que… ») et envoie l'événement Plausible `Profil lecteur` (props `profil`, `page`). Anonyme, sans cookie ni stockage navigateur. Posé sur smic-2027 ; à déclarer comme objectif dans Plausible. Sert à choisir les offres : on ne propose pas la même chose à un salarié et à un service paie. On n'identifie jamais un abonné individuellement à partir de son adresse : la politique de confidentialité limite l'usage de l'email à l'envoi des alertes.

## Offres payantes « /services » (9 décembre 2026)

Constat Plausible du 12 novembre et du 7 décembre : l'audience lit un chiffre et repart, l'affiliation ne convertit pas (13 clics partenaires en 91 jours). Décision : vendre nos propres services, faits à la main tant qu'ils n'ont pas prouvé qu'ils se vendent. Trois offres, une par public : contrôle de fiche de paie (salariés, 19 €), veille paie par convention collective (employeurs, 9,90 € HT/mois), vérification du relevé de carrière (futurs retraités, 39 €).

| Pièce | Fichier |
|---|---|
| Offres, prix, champs des questionnaires | `src/lib/services.ts` (importé client et serveur) |
| Chrome commun des pages d'offre (hero + carte prix, déroulé, limites, formulaire, FAQ, sources, JSON-LD `Service`) | `src/components/services/ServiceShell.tsx` |
| Questionnaire | `src/components/services/DemandeForm.tsx` |
| Route | `POST /api/services/demande` — valide contre `SERVICES`, honeypot `site` |
| Mails (demande à l'équipe, accusé au demandeur) | `src/lib/services-mail.ts` (`server-only`, Resend en `fetch`) |
| Outils gratuits | `PreControlePaie` (`calculators/controle-paie.ts`) · `ReperageCarriere` (`calculators/releve-carriere.ts`) |
| Encart dans les guides | `src/components/services/ServiceBouton.tsx`, un seul par page |

**Payer d'abord, traiter ensuite** (décidé le 9 décembre 2026) : le questionnaire valide les réponses, puis `POST /api/services/demande` crée une session Stripe Checkout (`src/lib/stripe.ts`, REST sans SDK) et renvoie son URL. Les réponses voyagent dans les métadonnées de la session (découpées en morceaux `d0`, `d1`…). Rien n'arrive à l'équipe avant paiement : c'est le webhook `POST /api/stripe/webhook` (`checkout.session.completed`, signature HMAC vérifiée) qui envoie le dossier sur `SERVICES_TO` (défaut `contact@salairia.com`) et la confirmation au client, expéditeur `SERVICES_FROM`. Paiement unique pour la fiche de paie et le relevé (case de demande d'exécution immédiate, L221-28 1°) ; abonnement mensuel avec 30 jours d'essai pour la veille. Retour client sur `/services/merci` (noindex). Sans `STRIPE_SECRET_KEY`, la route répond 503. **Variables Vercel** : `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`. Micro-entreprise en franchise : prix sans TVA, mention « TVA non applicable, art. 293 B du CGI » partout. CGV sur `/cgv` ; le médiateur de la consommation (`MEDIATEUR` dans `src/app/cgv/page.tsx`) doit être désigné avant d'encaisser en production. Remboursement intégral si une demande n'est pas traitable.

**Règle non négociable — pas de consultation juridique.** La loi du 31 décembre 1971 (art. 54 et suivants) réserve la consultation juridique rémunérée aux professions habilitées, et une clause « ceci n'est pas un conseil » ne protège pas (voir `docs/services-benchmark.md`). Les livrables restent donc un **calcul de cohérence documenté** : chiffres recalculés, écarts, source de chaque règle, modèle de courrier type. Jamais de « ton employeur te doit », jamais de préconisation de démarche, jamais de stratégie de départ en retraite. Chaque page porte une section « Ce que le service ne fait pas » qui renvoie vers les recours gratuits : ne pas la retirer. La veille paie est de l'information documentaire, c'est l'offre la moins exposée. Validé par un avocat (ami de Nizar) le 9 décembre 2026 pour les offres 1 et 3.

**Mesure** : événements Plausible `Demande service` et `Demande : <offre>` au départ vers Stripe (objectifs déclarés le 9 décembre 2026), `Paiement : <offre>` sur `/services/merci` (à déclarer). Les propriétés personnalisées demandent l'offre Business de Plausible : on compte donc par nom d'événement. **Maintenance annuelle** : `SALAIRE_UN_TRIMESTRE_2026` et les périodes SMIC de `controle-paie.ts` suivent le SMIC ; les deux fichiers sont listés dans `docs/veille/sujets.json`. Les deux âges de correction du relevé (55 ans selon service-public, 59 ans selon l'Assurance retraite) coexistent sur les sites officiels : on affiche les deux.

**Piège JSX rencontré** : un texte JSX sur plusieurs lignes qui contient une entité (`&apos;`) perd son espace de tête après une balise ou une expression (`</strong> texte` rend `</strong>texte`). Écrire `{" "}` explicitement. Le défaut touche des pages plus anciennes.

## Blocs de redirection « GuideCta » (24 octobre 2026)

Search Console du 24 octobre : 84 % des clics viennent de 7 pages « chiffre 2027 » (SMIC, PASS, où se situe mon salaire, calendrier retraites, plafonds micro, calendrier impôts, barème), avec un lecteur qui lit un chiffre et repart. Chacune porte désormais deux blocs `GuideCta` (`src/components/guides/GuideCta.tsx`) : un bloc **en tête** (« dans ta situation ») vers 3 simulateurs, et un bloc **en fin** (`accent`) « Freelance ou indépendant ? » vers le comparateur portage, le TJM et les statuts. Les liens sont choisis par page selon l'intention des requêtes (ex. « smic net 2027 » → brut/net). Toute nouvelle page 2027 reprend ce moule.

**Mesure** : événement Plausible `Clic partenaire` (props `partenaire`, `page`), émis par `src/components/PartenaireClicks.tsx` monté dans le layout, sur tout lien `a[data-partenaire]` ou `a[data-affiliate]`. Les liens sortants des 4 comparateurs et des fiches portent `data-partenaire={nom}`. À déclarer comme objectif dans Plausible. Les liens vers l'URSSAF ou impots.gouv restent dans « Outbound Link: Click ».

## Emplacement « Partenaire Salairia » (24 octobre 2026)

Offre vendue aux sociétés de portage (500 € HT par an, article partenaire 450 € HT, pack 850 € HT — grille unique, ne pas déroger d'un client à l'autre). Données dans `src/data/partenaires-portage.json` (`actif`, `debut`, `fin`, accroche, 3 avantages, URL avec UTM) ; composant `src/components/comparateurs/PartenaireEncart.tsx`, affiché au-dessus du tableau du comparateur portage et sur la fiche de la société, un seul partenaire à la fois. Règles non négociables : mention « emplacement rémunéré », lien `rel="sponsored"` + `data-partenaire`, classement du tableau intact, jamais de label éditorial (« choix Salairia ») acheté. La page méthodologie (section « partenariats ») l'explique publiquement. Pour activer un contrat : passer `actif` à `true` et poser les dates, rien d'autre.

## Convention de commits

Préfixes à utiliser (type conventional commits allégé) :

- `chore:` — setup, config, tooling
- `feat:` — nouvelle fonctionnalité (page, simulateur, composant)
- `fix:` — correction de bug
- `docs:` — documentation (CLAUDE.md, README, commentaires)
- `refactor:` — refacto sans changement fonctionnel
- `style:` — changements visuels CSS/UI

On travaille **directement sur `main`**, sans branche ni PR (projet solo, déploiement continu via Vercel).

## Conventions de code

- **TypeScript strict**, pas de `any` sans justification.
- **Server Components par défaut**, `"use client"` uniquement quand on a besoin d'état, d'événements, ou d'APIs navigateur.
- **Apostrophes françaises** dans le JSX : toujours `&apos;` (ex. `d&apos;ombre`) pour éviter les warnings ESLint `react/no-unescaped-entities`.
- **Metadata SEO** : se déclare dans chaque route via l'export `metadata` de Next ; on ne touche pas `<head>` manuellement.
- **Liens internes** : `next/link`, pas de `<a>`.
- **Pas de commentaires décoratifs.** On ne commente que les choses contre-intuitives (le « pourquoi »).
- **Pas d'abstraction prématurée.** Trois lignes répétées valent mieux qu'un helper prématuré.

## Décisions techniques verrouillées

Décisions prises et à ne **pas** remettre en question sans discussion explicite :

- **Next.js 16**, pas 15.
  Décidé session 1 (2026-04-15). `create-next-app@latest` fournit Next 16 + React 19 ; on a gardé le plus moderne plutôt que de downgrader.

- **Tailwind CSS v4 CSS-first**, pas v3 + `tailwind.config.ts`.
  Décidé session 1 (2026-04-15). Toute la config thème est dans `src/app/globals.css` via `@theme inline`. Il n'existe **pas** de `tailwind.config.ts` dans ce projet et il ne faut pas en créer un. Pour ajouter une couleur ou un token, on édite `globals.css`.

- **shadcn/ui : reporté, pas en session 1.**
  Raison : en avril 2026, `shadcn init` réécrit `globals.css` avec son propre `@theme inline` basé sur un preset (par défaut `nova`), ce qui écraserait la palette Salairia. Les anciens flags `--style` et `--base-color` n'existent plus dans la CLI. Quand on voudra shadcn, il faudra soit préparer un **preset custom** qui respecte les tokens ci-dessus, soit lancer `init` puis remettre la palette à la main. À trancher en session dédiée.

- **Pas de base de données au MVP.**
  Contenu en JSON statique, rendu statique + ISR. Introduire une DB change le modèle de déploiement et se décide explicitement.
  **Exception décidée le 21 octobre 2026** : la liste des abonnés newsletter vit dans une table Supabase (`abonnes`), parce que le système de fichiers Vercel est en lecture seule. Le contenu du site, lui, reste statique. Voir la section « Newsletter ».

- **Mode clair uniquement.**
  Pas de dark mode tant que le besoin n'est pas prouvé. Éviter d'ajouter des classes `dark:*` sans discussion.

## Décisions UX/UI

Pattern visuel **verrouillé V4 (avril 2026)**, à répliquer sur les futurs simulateurs et pages :

### Évolutions V3 → V4 (16/04/2026)

- **Icônes SVG inline** à la place des emojis pixel art. Bibliothèque maison dans `src/components/icons.tsx` (~25 icônes Lucide-style : CalendarIcon, CalculatorIcon, MessageCircleIcon, etc.). Wrapper `IconBadge` (cercle `bg-primary/10` + icône `text-primary`) pour les titres H2. Exceptions conservées : ✅ checkmarks, ❤️ footer, 🏆 preview hub.
- **Breadcrumb renforcé** : `text-sm text-foreground/70` (au lieu de `text-muted-foreground`), liens en `hover:text-primary`.
- **Sommaire flottant (TocSidebar)** généralisé sur **toutes les pages longues** : 3 simulateurs + 5 pages éditoriales (à-propos, méthodologie, 3 légales). Le composant `src/components/simulateurs/TocSidebar.tsx` est réutilisé partout.
- **Tableau de résultats** : labels avec taux en 2 lignes (label principal + `text-xs text-muted-foreground` pour le taux), `whitespace-nowrap` sur les valeurs.
- **Icônes input labels** : chaque champ de saisie des 3 simulateurs a une icône SVG à gauche du label (EuroIcon, CalendarIcon, ReceiptIcon, TagIcon, PercentIcon, etc.).
- **Alertes SVG** : emojis ⚠️/ℹ️/💡 remplacés par AlertTriangleIcon/InfoIcon/LightbulbIcon.
- **FAQ** : marker natif `<details>` masqué via CSS global (`summary::marker { display: none }`).
- **Bouton "Affiner ↓"** : `hidden lg:inline-flex` (caché sur mobile où il fait doublon).
- **Aperçu instantané** : valeur principale en `text-3xl lg:text-4xl` (responsive).
- **Dates harmonisées** : "avril 2026" partout (sans jour précis).
- **Pages légales** : passées de `max-w-4xl` à `max-w-6xl` pour accueillir le TocSidebar.
- **max-w-6xl conservé** partout = signature premium respirante type Pretto/Stripe.

Les 6 simulateurs futurs (SASU, Brut/Net, Net après impôt, Négociation, Pouvoir d'achat, Percentile) doivent hériter du pattern V4 dès leur création.

### Détail du pattern (hérité V3, toujours valide) :

- **Hero de page** : grid `lg:grid-cols-12`. Colonne gauche (`lg:col-span-7`) contient breadcrumb, badge pill « 📅 À jour avril 2026 » (`bg-muted` + `text-primary`), H1 en `text-5xl`/`text-6xl`, sous-titre `text-primary` `text-2xl`/`3xl`, paragraphes intro en `text-foreground/80`. Colonne droite (`lg:col-span-5`) contient la carte « Aperçu en temps réel » (`ApercuCard`). Stack vertical en mobile/tablet. Breadcrumb avec séparateur `›`.
- **Carte « Aperçu instantané »** (hero right col) : `rounded-2xl` `shadow-lg` `p-8`, fond `bg-gradient-to-br from-primary/5 to-accent/5`, bordure `border-primary/10`. Label en haut `text-xs uppercase tracking-widest`. Trois chiffres : CA HT (`text-2xl`), Net mensuel (`text-3xl text-primary`, le héros), Taux de retour (`text-xl text-accent`, calculé `net / CA × 100`). Ligne dynamique en italique rappelant les inputs. Bouton CTA `bg-primary` « Affiner ma simulation ↓ » avec ancre `#simulateur`. Cette carte **partage le state** du simulateur principal.
- **Partage de state** : via `PortageContext` (client component `src/components/simulateurs/PortageContext.tsx`). `PortageProvider` enveloppe tout ce qui a besoin des inputs (hero right col + simulator + comparatif). Hook `usePortage()` expose `{ inputs, debouncedInputs, update }`. Le debounce (150 ms) vit dans le provider, pas dans les consumers. **Convention à reprendre pour chaque simulateur** : `<Nom>Context.tsx` → `<Nom>Provider` + `use<Nom>()`, defaults exportés en constante, state lifted dès qu'un second composant (preview, badge, sommaire dynamique…) a besoin de lire les inputs.
- **Cards** : toutes les sections (paramètres, résultats, comparatif, étapes, FAQ, sources) vivent dans des cards `bg-white` `border border-border` `rounded-2xl` `shadow-md` `hover:shadow-lg` `p-6 sm:p-8`. Espacement vertical `space-y-16` entre sections.
- **Résultat principal** : rendu en carte héros `bg-primary` `text-primary-foreground` `rounded-2xl` `p-8` `shadow-lg`, chiffre en `text-5xl font-bold tabular-nums`, label en `text-xs uppercase tracking-wider`. Lignes intermédiaires du calcul dans une liste discrète au-dessus. Labels avec middle-dot pour les pourcentages (`· 43%`, `· 22%`) et `whitespace-nowrap` pour éviter le wrap disgracieux.
- **Comparatif** : **TABLEAU** (`<table>`) dans une card, 4 colonnes `Société / Frais de gestion / Salaire brut / Net mensuel estimé`. Ligne gagnante surlignée `bg-accent/5` + `border-l-4 border-accent` (sur la première `<td>`) + badge « Meilleur net » `bg-accent text-accent-foreground` à côté du nom. Nom en `font-semibold`, frais en `text-muted-foreground`, salaire brut `text-muted-foreground` (donnée secondaire), net mensuel `text-lg font-bold` (la donnée héros). Padding `px-6 py-4`, hover row en `bg-muted/50`. Tri : gagnant en haut, puis frais croissants. _(La V2 en grille de cards était jugée moins lisible — ne pas y revenir.)_
- **Alertes** : `border-l-4` + `rounded-r-lg`. Rouge = `border-destructive` `bg-destructive/10` `text-destructive` avec icône `⚠️`. Orange = `border-amber-500` `bg-amber-50` `text-amber-900` avec icône `ℹ️`.
- **Emojis — parcimonie** : 1 emoji max en préfixe de titre H2 fort (`🧮 Comprendre…`, `💬 Questions fréquentes`, `📚 Sources`). Le hero utilise `📅` dans son badge. **Interdit** : aucun emoji dans les labels d'input, dans la carte de résultats, dans les noms de sociétés du comparatif, ni dans les valeurs numériques.
- **Sommaire flottant** (desktop `lg+` uniquement) : sidebar sticky à droite (`w-56`), ancres vers les sections (id `simulateur`, `comparatif`, `etapes`, `faq`, `sources`), item actif surligné avec `border-l-2 border-primary` via `IntersectionObserver`. Composant : `src/components/simulateurs/TocSidebar.tsx`.
- **FAQ** : `<details>` natifs stylés, une card par question, icône `+` qui tourne en `×` via `group-open:rotate-45`.
- **Sources** : liens externes cliquables (`target="_blank"` `rel="noopener noreferrer"`), couleur `text-primary` `underline-offset-4` `hover:underline`, flèche `↗` en suffixe.
- **Inputs** : `border-2 border-border` `rounded-xl` `px-4 py-3 text-base`, focus en `border-primary` + `ring-4 ring-ring`.
- **Scroll smooth** : `scroll-smooth` sur `<html>` (dans `layout.tsx`) pour les ancres internes (bouton « Affiner ma simulation ↓ », TOC).

À chaque nouveau simulateur, reprendre ce même moule avant d'envisager un écart. Les exceptions doivent être discutées explicitement.

## Simulateurs disponibles

Tous les simulateurs vivent sous `/simulateurs/*`. La logique de calcul pure est isolée dans `src/lib/calculators/<nom>.ts` (testable sans React), le composant UI client dans `src/components/simulateurs/<Nom>Simulator.tsx`, et la page éditoriale (Server Component, metadata + JSON-LD) dans `src/app/simulateurs/<slug>/page.tsx`. Le hub `/simulateurs` liste les simulateurs disponibles.

### Portage salarial — `/simulateurs/portage-salarial`

Route créée session 2 (2026-04-15). Lib : `src/lib/calculators/portage.ts`. UI : `src/components/simulateurs/PortageSimulator.tsx`.

Constantes 2026 (codées en dur, à mettre à jour chaque année) :

- PASS mensuel : 4 005 €
- Charges patronales : 43 % (moyenne marché, pas un barème URSSAF officiel)
- Charges salariales : 22 % (idem)
- Salaire minimum conventionnel : 70 % PASS junior, 75 % PASS senior, 85 % PASS forfait jours

Ordre de calcul (à ne pas modifier) :
1. CA HT = TJM × jours travaillés
2. Frais de gestion = CA HT × taux (4 à 10 %, défaut 8 %)
3. Base cotisations = CA HT − frais gestion − frais pro non refacturables
4. Salaire brut = base / 1,43 (les charges patronales s'expriment en % du brut)
5. Charges patronales = base − salaire brut (= brut × 43 %) — jusqu'au 15 octobre 2026 le code appliquait 43 % à la base, soit 75 % du brut : le net était sous-estimé d'un cinquième
6. Charges salariales = brut × 22 %
7. Net avant impôt = brut − charges salariales
8. Net après impôt = net avant impôt × (1 − taux PAS), seulement si PAS > 0
9. Total perçu = net final + frais refacturables (remboursés hors charges)

Comparateur de 5 sociétés (frais de gestion fixes, relevés avril 2026) : CEGELEM 4 %, ABC Portage 5 %, OpenWork 6 %, Cadres en Mission 8 %, ITG 10 %. La ligne qui maximise le net est surlignée.

Alertes UI : TJM < 250 € → rouge (conseiller l'auto-entrepreneur) ; salaire brut < minimum conventionnel du statut → orange. Les taux sont documentés comme indicatifs à plusieurs endroits de la page et dans le code.

### TJM Freelance — `/simulateurs/tjm-freelance`

Route créée session 3. Lib : `src/lib/calculators/tjm-freelance.ts`. UI : `src/components/simulateurs/TJMSimulator.tsx` + `TJMApercuCard.tsx` + `TJMContext.tsx`.

Constantes 2026 (`TJM_2026`, codées en dur, à mettre à jour chaque année) :

- **Auto-entrepreneur (BNC libéral)** : cotisations 25,6 % (aligné sur `AE_2026`), plafond CA 83 600 €, franchise TVA 37 500 €
- **Portage salarial** : frais gestion 8 %, charges patronales 43 %, charges salariales 22 % (alignés sur le simulateur Portage)
- **SASU** : charges patronales 42 %, charges salariales 22 %, frais compta 1 500 €/an
- **EURL** : cotisations TNS 45 %, frais compta 1 500 €/an

**Mode bidirectionnel** (toggle dans le simulateur, state partagé via `TJMContext`) :
- **Net cible** (défaut) : l'utilisateur indique un net annuel voulu, on calcule le TJM nécessaire pour chaque statut par **bissection** (`findTJMForNetCible`, convergence à ±0,5 €/j en ~60 itérations). Tri par TJM croissant.
- **TJM cible** : l'utilisateur indique un TJM, on calcule le net annuel pour chaque statut via `calculerTous`. Tri par net décroissant.

Ordre des calculs par statut (à ne pas modifier) :
1. **Auto-entrepreneur** : CA = TJM × j × 12 → cotisations = CA × 25,6 % → net = CA − cotisations − frais pro
2. **Portage salarial** : CA → frais gestion 8 % → base = CA − gestion − frais pro → brut = base / 1,43 → charges sal 22 % → net
3. **SASU** : résultat = CA − frais pro − frais compta → brut = résultat / 1,42 → charges sal 22 % → net
4. **EURL (TNS)** : résultat = CA − frais pro − frais compta → rém nette = résultat / 1,45, cotisations = rém nette × 45 %

Alertes UI : AE > 83 600 € → rouge (plafond dépassé) ; AE > 37 500 € → orange (TVA obligatoire) ; TJM < 250 € → orange global ; CA max > 200 000 € → info global (optimisation expert-comptable).

Section « 🚀 Choisir votre solution » (après le comparatif) : 4 cards partenaires (portage, compte pro Qonto, compta Indy, création société Legalstart) avec disclosure d'affiliation. Ces liens sont des placeholders — à remplacer par les vrais liens d'affiliation quand les partenariats sont actifs.

**Pattern V3 Portage répliqué avec succès** sur TJM : context partagé, `ApercuCard` dans le hero, comparatif en tableau, TOC flottant desktop, cards uniformes, emojis parcimonieux. À répliquer sur les 6 simulateurs restants.

### Auto-entrepreneur — `/simulateurs/auto-entrepreneur`

Route créée session 4 (2026-04-16). Lib : `src/lib/calculators/auto-entrepreneur.ts`. UI : `src/components/simulateurs/AutoEntrepreneurSimulator.tsx` + `AEApercuCard.tsx` + `AEContext.tsx`.

Constantes 2026 (`AE_2026`, taux officiels URSSAF, codés en dur) :

- **BIC Vente** : cotisations 12,3 %, CFP 0,1 %, VL 1 %, plafond 203 100 €, seuil TVA 85 000 €
- **BIC Services** : cotisations 21,2 %, CFP 0,3 %, VL 1,7 %, plafond 83 600 €, seuil TVA 37 500 €
- **BNC Régime général** : cotisations 25,6 % (hausse +1 pt au 1er jan 2026), CFP 0,2 %, VL 2,2 %, plafond 83 600 €, seuil TVA 37 500 €
- **BNC CIPAV** : cotisations 23,2 %, mêmes plafonds/TVA que BNC RG

**ACRE 2026** : réduction de 25 % des taux URSSAF pendant 12 mois (réforme : passée de 50 % à 25 %). Toggle on/off dans le simulateur.

**Versement libératoire** : prélèvement proportionnel sur CA (1 % / 1,7 % / 2,2 %) en remplacement de l'IR classique. Toggle on/off.

Alertes UI : CA > plafond → rouge ; CA > seuil TVA → orange ; CA > tolérance TVA → orange critique ; ACRE active → info ; VL + CA élevé → info.

Section « 🚀 Quand passer en SASU ? » avec CTA vers `/simulateurs/tjm-freelance` pour comparaison croisée des statuts.


### Salaire Brut/Net — `/simulateurs/salaire-brut-net`

Route créée session 5 (2026-04-16). Lib : `src/lib/calculators/salaire-brut-net.ts`. UI : `src/components/simulateurs/SalaireBrutNetSimulator.tsx` + `BrutNetApercuCard.tsx` + `BrutNetContext.tsx`.

Constantes 2026 (`SALAIRE_2026`, codées en dur, sources URSSAF/LégiSocial) :

- **Cotisations salariales** détaillées par groupe : vieillesse plafonnée (6,90 %) et déplafonnée (0,40 %), AGIRC-ARRCO T1 (3,15 %) et T2 (8,64 %), CEG T1/T2, CET (si brut > PASS), APEC (cadres, 0,024 %), CSG/CRDS (9,70 % sur 98,25 % du brut).
- **Plafonds** : PASS mensuel 4 005 €, SMIC brut 1 823,03 €.
- **Taux patronaux simplifiés** : 42 % non-cadre, 45 % cadre (pour calcul coût employeur).

**Mode bidirectionnel** :
- **Brut → Net** (défaut) : calcul direct, cotisations par tranche (T1 plafonnée PASS, T2 au-delà).
- **Net → Brut** : bisection convergence < 0,01 € en ~60 itérations.

**Toggle périodicité** : mensuel (défaut) / annuel. Le calcul interne est toujours mensuel, multiplié par 12 pour l'affichage annuel.

**Tableau de résultats groupé** : 3 blocs (Sécurité sociale, Retraite complémentaire, CSG/CRDS) avec sous-totaux + total cotisations salariales + taux effectif + net avant impôt + PAS + net après impôt. Carte héros `bg-primary` avec net après impôt en `text-5xl`. Info coût employeur en dessous.

Section « Cadre vs Non-cadre » avec tableau comparatif 5 lignes.


### SASU vs EURL — `/simulateurs/sasu-eurl`

Route créée session 5 (2026-04-16). Lib : `src/lib/calculators/sasu-eurl.ts`. UI : `src/components/simulateurs/SasuEurlSimulator.tsx` + `SasuEurlApercuCard.tsx` + `SasuEurlContext.tsx`.

**Le plus complexe des simulateurs.** Compare SASU et EURL côte à côte avec les mêmes inputs.

Constantes 2026 (`SASU_EURL_2026`) :
- **IS** : 15 % ≤ 42 500 € puis 25 % (identique SASU/EURL)
- **SASU** (assimilé-salarié) : charges patronales ~42 %, salariales ~22 %. Brut = net / 0,78. Coût = brut × 1,42. Pas de cotisations sans rémunération.
- **EURL** (TNS) : cotisations ~45 % du net. Cotisations minimales 1 200 €/an même sans rémunération.
- **Dividendes** : flat tax 30 % pour les deux. En EURL, dividendes > 10 % du capital → cotisations TNS supplémentaires (~45 %). C'est le point de bascule qui avantage souvent la SASU.
- **Capital social** par défaut 1 000 € (seuil EURL = 100 €, quasi tous les dividendes taxés TNS).

**Layout spécial** : 2 colonnes de résultats (SASU | EURL) au lieu d'1 seule, avec `ResultCard` component qui prend isBest pour surligner le meilleur en accent.

**3 scénarios** automatiques (100 % salaire, mix actuel, 100 % dividendes) dans un tableau par statut.

Alertes : CA insuffisant → rouge, rémunération = 0 → orange (pas de sécu), dividendes EURL > seuil capital → orange, statut gagnant → info bleue.


### Salarié ou freelance — `/simulateurs/salarie-ou-freelance`

Route créée le 23 août 2026. Lib : `src/lib/calculators/salarie-freelance.ts`. UI : `SalarieFreelanceSimulator.tsx` + `SalarieFreelanceApercuCard.tsx` + `SalarieFreelanceContext.tsx`.

**Aucune constante propre** : le côté CDI appelle `calculerBrutVersNet` (cotisations détaillées), le côté freelance `calculerTous` + `findTJMForNetCible` du calculateur TJM. Même `tauxPAS` des deux côtés pour isoler l'effet du statut. `MARGE_SECURITE_TJM = 0.25` est une heuristique de conseil (intermissions, chômage, mutuelle), pas une constante réglementaire.

Règle produit : un statut portant un warning `danger` (plafond micro dépassé…) est `eligible: false`, affiché grisé « Inapplicable » et **exclu** de la désignation « meilleur net ». Sans cette règle, les valeurs par défaut (500 €/j × 18 j = 108 k€ de CA) couronnaient l'auto-entrepreneur hors plafond.

## Prochaines étapes

Voir `docs/STATUS.md`, section « Backlog ». Le blocage du projet n'est pas technique : le site manque de backlinks, pas de fonctionnalités.
