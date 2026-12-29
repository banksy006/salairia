# STATUS — état du site

> Référence factuelle de ce qui existe. À relire avant toute tâche qui touche la structure du site, et à mettre à jour à chaque ajout de route.
> **Dernière mise à jour : 29 décembre 2026.**

## En un coup d'œil

| | |
|---|---|
| Routes publiées | 188 |
| URLs au sitemap | 177 |
| Calculateurs | 14 |
| Domaine | `salairia.com` (le `.fr` renvoie une erreur Vercel 436, non traité) |
| Analytics | Plausible, sans cookie |
| Newsletter | Capture d'email en ligne sur 4 pages 2027 + `/newsletter` (Supabase + Resend, double opt-in) — ajoutée le 21 octobre 2026, voir CLAUDE.md « Newsletter » |
| Monétisation | Affiliation (programmes Affilae posés) + **3 offres payantes sous `/services`** (9 décembre 2026, paiement pas encore branché) |

## Performance Search Console — 19 août 2026 (92 jours)

**94 clics · 9 083 impressions · CTR 1,03 % · 14 pages servies**

Évolution depuis les corrections du 28 juillet :

| Quinzaine | Impressions | Clics |
|---|---|---|
| début juillet | 683 | 8 |
| fin juillet | 1 644 | 18 |
| début août | **3 723** | **29** |

Les impressions ont été multipliées par 5,5 et le nombre de pages servies est passé de 4 à 14. La position moyenne se dégrade (9,9 → 45,3) : c'est **mécanique**, dix nouvelles pages entrent en position 40-90. Ne pas interpréter comme une régression — suivre les clics et le CTR par page.

**AI Overviews : 1 231 impressions, 13,4 % du site.** `/simulateurs/net-apres-impot` en tire 934 sur 1 473, soit **63 % de ses impressions**. Conséquence : position 1,2 sur « remboursement impot 2026 » pour 374 impressions et 1 clic. Cette page ne convertira pas — ne pas y investir.

**Leçon stratégique mesurée :** `/pouvoir-achat-ville` (9 % d'IA) fait 5,12 % de CTR et 71 clics ; `/net-apres-impot` (63 % d'IA) fait 0,34 % et 5 clics, à position comparable. Les réponses **personnalisées** résistent à l'IA, les réponses **factuelles** non. Orienter les futurs contenus vers « dans MA situation ».

**Bruit de marque :** 406 impressions viennent de recherches « sprintjob », soit 63 % des impressions de la home. Le CTR de 0,93 % de la page d'accueil n'est donc pas un problème de titre.

**Gisement portage : 3 454 impressions (38 % du site) pour 4 clics.** Sous-thèmes mesurés : chômage 620 impr (pos 64), comparatif/avis 757 (pos 33), TJM 533 (pos 90), fiche de paie 260 (pos 48), congés payés 175 (pos 81).

## Trafic (Plausible, 91 jours au 27 juillet 2026)

105 visiteurs uniques, dont 58 via Google. `/simulateurs/pouvoir-achat-ville` concentre 56 visiteurs, soit plus de la moitié — c'est aussi la seule page à ne relever d'aucun cluster prioritaire.

## Routes

### Simulateurs — 9/9
`/simulateurs` (hub) · portage-salarial · tjm-freelance · auto-entrepreneur · salaire-brut-net · sasu-eurl · net-apres-impot · negociation-salariale · pouvoir-achat-ville · ou-se-situe-mon-salaire

### Simulateur ajouté le 23 août 2026
`/simulateurs/salarie-ou-freelance` — comparateur CDI vs 4 statuts d'indépendant à taux d'impôt égal, avec TJM d'équivalence par bissection (+25 % de marge conseillée). Lib `src/lib/calculators/salarie-freelance.ts` sans constante propre : réutilise brut/net et TJM. Répond à la FAQ du hub qui disait « aucun simulateur ne fait cette comparaison ».

### Correctif majeur du calcul portage — 15 octobre 2026

Signalé par la relecture de Hajar (mail du 15 oct.) : `calculerPortage` et le cas `portage` de `tjm-freelance.ts` appliquaient les 43 % de charges patronales **à la base de cotisations** (CA − gestion − frais) au lieu du salaire brut — soit 75 % du brut, et un net sous-estimé d'un cinquième (TJM 500 € × 18 j, 8 % : net 3 681 € → **4 516 €**, 41 % → 50 % du CA, conforme aux simulateurs des sociétés de portage). Correction : `brut = base / 1,43`, `charges = base − brut` (même convention que la SASU). Répercussions automatiques sur ~45 pages (simulateur, 10 fiches sociétés, guides portage, salarié-ou-freelance, 21 pages métiers — TJM d'équivalence dev-web confirmé 412 → 338 €/j) ; FAQ du simulateur désormais calculée. `CLAUDE.md` (ordre de calcul) mis à jour.

Autres corrections de la même relecture : âge de la période de référence ARE de 36 mois **53 → 55 ans** (circulaire Unédic 2025-03) ; formulations du guide portage-chômage (« paramètres de juillet 2025 reconduits », ratio ARE/CA sur 365 jours) ; point d'indice affiché avec ses cinq décimales (4,92278 €) ; section « audience et cookies » (Plausible) ajoutée à la méthodologie. Agirc-Arrco : **+1,4 % au 1er novembre 2026** (conseil du 14 oct., communiqué officiel) intégré sur retraites, ce-qui-change et calendrier de paiement.

### Revue d'octobre — 14 octobre 2026 (aucune nouvelle route)

Déclencheur : deux demandes entrantes de sociétés de portage (Umalis Group le 29 sept., 2i Portage le 22 sept.) et un signalement de 2i sur CEGELEM. Vérifié à la source : BODACC (open data) — jugement d'ouverture d'un **redressement judiciaire** de CEGELEM le 17 septembre 2026 (TAE Nanterre, cessation des paiements au 31 mai 2026, administrateur désigné). Conséquences : champ `alerte` ajouté dans `societes-portage.json` (null pour les 9 autres), bandeau rouge sur la fiche et dans le comparateur, **exclusion des classements** (`SOCIETES_PORTAGE` du simulateur, « moins chère du panel » des fiches). Fiche **2i Portage** corrigée sur données de la société (création 2018, avis Trustpilot 4,6/5 sur 19 avis au 14 oct.). Umalis non ajouté : avis et label PEPS non vérifiables publiquement — en attente des pièces demandées.

Actualité intégrée : titres-restaurant adoptés à l'Assemblée le 12 oct. (Sénat le 19 nov.) sur titres-restaurant, ce-qui-change et le hub ; Agirc-Arrco : conseil du 14 oct., résultat non publié au moment de la mise à jour (phrasé en conséquence) ; point d'indice : PLF déposé sans mesure de dégel.

Contrôle des chiffres : constantes 2026 revérifiées (SMIC inchangé depuis le 1er juin, PASS, taux micro 25,6 %, seuils TVA, ARE non revalorisée) ; scan de tous les montants typés dans `src/app` contre une liste de valeurs 2025 — une seule anomalie, corrigée le 8 oct. (PASS 47 100 € dans le guide brut/net). Badges « À jour / Mis à jour » passés en octobre 2026 sur 59 emplacements et `dateModified` au 14 octobre sur 64 pages ; `CLAUDE.md` corrigé (constantes TJM : 25,6 %, 83 600 €, 37 500 €).

Trafic (Plausible, 15 juil. → 13 oct.) : 6 133 visiteurs, 3 588 en septembre, 92 % Google ; 83 % sur le cluster « 2027 », 1,9 % sur les pages monétisables. Le chiffre « 6 000 visites organiques/mois » avancé dans les réponses aux partenaires est au-dessus du réel (3 671 visites en septembre, ~4 300 en rythme d'octobre).

### Mise à jour PLF / PLFSS 2027 — 8 octobre 2026 (13 guides, aucune nouvelle route)

Sources primaires lues : PLF 2027 (AN n° 3210, art. 2, 3, 33, 74 + évaluations préalables), PLFSS 2027 (AN n° 3211, art. 6, 7, 35 + annexe), loi n° 2025-1044 du 3 nov. 2025 (seuils TVA), impots.gouv.fr (fin du régime simplifié de TVA, LF 2025 art. 38), estimation PASS 2027 de la CCSS (4 075 €/mois, Revue fiduciaire 7 oct.).

Pages du rappel calendrier : **bareme-impot-2027** (tranches PLF 11 844 / 30 200 / 86 353 / 185 737, décote 915 / 1 513 — texte, pas +2,1 % pile —, effet chiffré vs gel) · **plafonds-micro-entreprise-2027** (rien ne bouge ; seuil 25 000 € abrogé ; vrai changement = CA3 trimestrielles au 1er janv. 2027) · **ce-qui-change-1er-janvier-2027** (statut par ligne : acquis / projet / estimation / attendu).

Pages impactées mises en cohérence : seuil-imposition-2027 (seuils recalculés : 17 952 € / 33 539 €) · plafond-securite-sociale-2027 (PASS 2027 estimé) · revalorisation-retraites-2027 (revalorisation différenciée : pleine ≤ 1 260 €, gel par défaut > 1 281 €) · indemnite-rupture-conventionnelle (plafond unique 1 PASS ; **correction** : contribution patronale 40 % depuis la LFSS 2026, la page disait 30 %) · prime-partage-valeur (CSG prolongée 2027 en < 50 salariés, IR non reconduit) · titres-restaurant (PPL n° 2892, séance AN 12 oct.) · prime-activite-2027 (pas de revalorisation 2027, PLF art. 74) · gratification-stage-2027 (PASS estimé → 4,50 €/h inchangé) · calendrier-paiement-retraite-2027 · arret-maladie-salaire (fiscalité et CSG des IJ).

`GuideShell` : le badge « À jour » et la mention « Dernière mise à jour » sont désormais dérivés de `dateModified` (plus de mois codé en dur) — une page révisée affiche son mois réel.

### Batch du 19 septembre 2026 — 5 guides dérivés du cluster 2027

Déclencheur : Plausible 28 j (22 août → 18 sept) — 2 088 visiteurs, 88 % sur les pages d'anticipation 2027 (smic-2027 seul : 1 336). Les pages construites sont des **dérivés calculés** des trois pages qui rankent : **seuil-imposition-2027** (bissection barème + décote + seuil de recouvrement, 6 foyers, 3 hypothèses d'indexation ; dérivé de bareme-impot-2027) · **gratification-stage-2027** (15 % du plafond horaire SS = 4,50 €/h ; seuil arithmétique de +1,98 % du PASS pour passer à 4,65 € ; dérivé de plafond-securite-sociale-2027) · **salaire-apprenti-2027** (grille en % du SMIC, sensibilité +1/+1,5/+2 % ; dérivé de smic-2027) · **calendrier-paiement-retraite-2027** (24 dates calculées depuis les règles Cnav « 9 du mois suivant, avancé » et Agirc-Arrco « 1er jour ouvré », contrôlées sur le calendrier officiel 2026) · **augmentation-salaire-2027** (enquêtes WTW 3 %, Mercer 2,5 %, Michael Page 2-2,5 % ; gain net calculé par calculerBrutVersNet pour 4 profils ; pont vers négociation-salariale). Le cluster métiers/villes/salaire (81 pages) n'a pas encore de trafic mesurable : indexation en cours.

### Batch du 1er septembre 2026 — 12 guides

**Approfondissement du cluster portage (6)**, qui concentre les impressions non exploitées : **portage-salarial-retraite** (213 impr GSC, aucune page auparavant — le plus gros gisement restant) · **contrat-portage-salarial** (~108 impr sur les variantes CDI/CDD/contrat) · **portage-salarial-etranger** (61, dont « portage salarial japon » à 53) · **requalification-portage-salarial** (37) · **tva-portage-salarial** (28) · **portage-salarial-fonctionnaire** (14, en synergie avec le guide point d'indice).

**Extension au public salarié (6)** : **arret-maladie-salaire** (plafond IJSS abaissé de 1,8 à 1,4 SMIC en avril 2025, max 42,97 €/j depuis juillet 2026) · **retraite-brut-net** (4 taux de CSG selon le RFR, calcul distinct du salaire) · **net-imposable** (CSG non déductible, dérivé de calculerBrutVersNet) · **solde-de-tout-compte** · **indemnite-teletravail** (barèmes URSSAF 2,70 €/j) · **mutuelle-entreprise**.

Dates d'actualisation passées en septembre 2026 sur 34 fichiers, dateModified JSON-LD au 2026-09-01 sur 57. Les dates de vérification des sources et les faits datés (chèques d'août, bulletin d'exemple) restent inchangés.

### Fiches sociétés de portage — 10 (nouveau, 29 août 2026)
`/comparateurs/portage-salarial/[societe]` × 10, générées depuis `societes-portage.json`.

Requêtes de marque mesurées dans GSC (~300 impressions cumulées, positions 15-58) : « abc portage » et variantes ~110 impr, « umalis portage avis » 79, « innoven portage simulation » 52, « cipres » 24, « ventoris » 23, « coq portage » 3 impr et 1 clic en position 17,7. Intentions d'achat = le bas de l'entonnoir qui convertira en affiliation.

Deux règles produit :
1. **Aucune fiche pour une société sans données vérifiées** (umalis, cipres, ventoris, innoven, infoportage, agc ne sont pas dans le JSON — pas de page inventée).
2. **Pas d'avis maison, pas d'AggregateRating** : les notes sont reprises des plateformes tierces, attribuées et datées, avec une mention explicite « Salairia ne collecte pas d'avis ». Le JSON-LD est un `Article`, jamais un `Review`.

Différenciateur : chaque fiche calcule le net réel avec le taux de frais de la société (cas type commun 500 €/j × 18 j) et le compare aux neuf autres. Jump, qui facture un abonnement fixe, est converti en taux équivalent (1,1 % sur 9 000 € de CA) pour rester comparable.

### Salaires par métier — 21 (nouveau, 1er septembre 2026)
`/metiers` (hub) + `/metiers/[metier]` × 20, générées depuis `salaires-metiers.json` via `src/lib/metiers.ts`.

Inspiré de l'analyse du concurrent salerya.fr (742 URLs, dont 273 pages métiers) — mais avec deux angles qu'il n'a pas : la **conversion en net** de chaque fourchette (calculerBrutVersNet, taux cadres) et surtout le **TJM freelance d'équivalence** calculé par bissection (findTJMForNetCible en portage, 18 j/mois, 150 € de frais pro), affiché pour les 4 niveaux avec la marge conseillée de 25 %.

Seules les fourchettes de brut viennent du JSON ; net, percentile INSEE, coût employeur et TJM sont calculés — une mise à jour des constantes se propage donc aux 20 pages. Le disclaimer distingue explicitement les estimations de marché (fourchettes, ancrées APEC) des valeurs calculées.

### Brut en net par montant — 31 (nouveau, 29 août 2026)
`/salaire` (hub) + `/salaire/[montant]` × 30 (19 mensuels de 1 500 à 5 000 €, 11 annuels de 25 000 à 75 000 €).

Déclenché par une anomalie GSC : le site est en **position 1** sur des dizaines de requêtes « X brut en net » (2000 : 18 impr, 1600 : 10, 33000/35000 : 5, plus ~40 requêtes à 1-3 impressions) avec **zéro clic** — aucune page ne répondait à l'intention, seul le simulateur générique remontait. Chaque page affiche la réponse dès le titre et le H1, puis le détail des cotisations, 3 scénarios de PAS, le percentile INSEE et le coût employeur. Liste des montants dans `src/lib/salaire-montants.ts`, tout dérivé de `calculerBrutVersNet`.

Règle produit : sous le plafond de la Sécurité sociale, le net cadre est identique au non-cadre (seule l'APEC à 0,024 % les sépare). La page bascule alors sur une carte unique avec mention explicite — afficher deux montants identiques laisserait croire à un bug, et les FAQ affirmaient un écart inexistant.

### Guides — 56

### Services payants — 9 décembre 2026
`/services` (hub) · controle-fiche-de-paie · veille-paie · verification-releve-de-carriere

Un seul moule (`src/lib/services.ts` + `ServiceShell` + `DemandeForm` + `POST /api/services/demande`) : questionnaire → mail à l'équipe et accusé au demandeur (Resend, aucune base) → confirmation manuelle → paiement → livraison. Le paiement n'est pas branché (`lienPaiement: null`) : aucune somme n'est demandée en ligne. Deux outils gratuits calculés dans le navigateur servent d'entrée : pré-contrôle de fiche de paie (`controle-paie.ts`) et repérage du relevé de carrière (`releve-carriere.ts`). Maillage : menu, pied de page, home, `SondageProfil`, et un `ServiceBouton` sur 8 guides. Remplace le test `/veille-paie` du 7 décembre (jamais mis en ligne) et sa catégorie newsletter `paie`. Benchmark et point juridique : `docs/services-benchmark.md`. Décision en janvier 2027 : on automatise une offre à partir de 5 ventes, on la retire à zéro.

Batch « toute l'année » du 29 décembre 2026 (3 guides sans millésime, chacun ouvre sur un outil) : **age-depart-retraite** (`calculators/age-depart-retraite.ts`, tableau service-public F14044 vérifié le 14 août 2026 ; avancer `ANNEE_RELEVE` chaque janvier) · **indemnite-licenciement** (`calculators/indemnite-licenciement.ts`, art. R1234-2 et R1234-4 ; régime 2027 des lois adoptées le 18 décembre 2026, à relire à leur publication) · **droits-de-succession** (`calculators/droits-succession.ts`, F35794 et F14198 ; dons 2027 de l'art. 9 de la loi de finances, à relire à la publication). Les trois calculateurs redonnent les exemples chiffrés des fiches officielles. Volumes Semrush France au 29 décembre : « indemnité de licenciement » 12 100, « frais de succession » 9 900, « combien de trimestres pour la retraite » 2 400. Aucun lien d'affiliation.

Batch « dates de paiement » du 7 décembre 2026, sur le modèle du calendrier retraites (2e page du site) : **calendrier-paiement-caf-2027** (13 dates officielles reprises du calendrier Cnaf relayé par service-public A19160, aucune calculée) · **calendrier-paiement-france-travail-2027** (date officielle du 4 janvier 2027 ; dates 2027 **estimées** au premier jour ouvré, régularité vérifiée sur les 13 dates officielles 2026, à remplacer par le calendrier officiel dès parution).

Liens partenaires du 25 novembre 2026 : Indy (validé le 13 novembre) et Keobiz dans le comparateur comptabilité, Legalstart (validé le 16 novembre) et Indy dans le comparateur création de société — champ `lienPartenaire` des JSON, bouton `rel="sponsored"` + mention sous chaque fiche, ordre inchangé. Les cartes « Découvrir Indy / Legalstart » du simulateur TJM renvoient désormais vers ces comparateurs. Affilae au 25 novembre : Pennylane refusé (18 novembre), Orus en attente, aucun programme mutuelle senior sur la plateforme.

Batch « particuliers » du 25 novembre 2026 (3 guides, aucun lien d'affiliation posé) : **pension-de-reversion-2027** (plafond = 2 080 × SMIC horaire du 1er janvier, circulaires Cnav 2025-33 et 2026-16 ; la colonne 2027 est calculée depuis `smic-annonce.ts`, le minimum depuis `revalorisation-2027.ts`, le maximum depuis le PASS estimé : à remplacer par la circulaire Cnav de fin décembre) · **mutuelle-retraite** (loi Évin d'après Service-Public F20744, barème C2S du 1er avril 2026, primes DREES 2023 ; support prévu pour une candidature Affilae « mutuelle senior », enquête Mutualité française 2027 attendue mi-décembre) · **frais-bancaires** (plafonds Service-Public F18777, offre clientèle fragile Banque de France, rapport 2026 de l'Observatoire des tarifs bancaires ; page « finance perso » à citer dans la nouvelle candidature BoursoBank, possible à partir du 21 décembre 2026).

Revue de novembre (25 novembre 2026) : titres-restaurant (Sénat, 19 novembre : adoption à l'unanimité d'une version modifiée, commission mixte paritaire à venir), PLF 2027 (rejet de la partie recettes à l'Assemblée le 4 novembre, texte initial transmis au Sénat) reportés sur titres-restaurant, ce-qui-change, bareme-impot-2027, apl-2027, allocations-familiales-2027 et le hub. Comparateurs banques pro, comptabilité et création de société relus sur les grilles officielles (seuls écarts : palier Indy renommé « Autonomie », taux du compte rémunéré Finom). Mentions « À jour » passées en novembre sur les pages relues ; laissées en octobre : comparateur portage (frais non relus depuis juillet), villes, métiers, pouvoir d'achat par ville (données de juillet).

Guide **logiciel-facturation-electronique-auto-entrepreneur** du 25 novembre 2026 : calendrier de la réforme (Service-Public A15683, impots.gouv), 7 outils relevés le 25/11/2026 hors promotions (données en tête du fichier de la page), statut de plateforme agréée tel que déclaré par l'éditeur. Liens partenaires Tiime et Qonto. À relire avant le 1er septembre 2027 et à chaque changement de grille.

Guide **compte-bancaire-auto-entrepreneur** du 25 novembre 2026 : règle des 10 000 € (Service-Public F35991, art. L613-10 CSS), compte personnel dédié ou compte pro, offres d'entrée tirées de `banques-pro.json`. Porte les liens partenaires Shine et Qonto. Première page « intention commerciale » pour l'affiliation ; tarifs à relire chaque trimestre.

Guide **expert-comptable-sasu-prix** du 12 novembre 2026 : obligations comptables (Service-Public F37169 et F31214), prix publics Keobiz et L-Expert-Comptable relevés le 12/11/2026, coût net des honoraires calculé par `calculerStatut` (SASU, 550 €/j). Porte le lien partenaire Keobiz (Affilae, 110 € par lead transformé). Prix à revérifier tous les trimestres.

Dossiers « TJM par métier » du 30 octobre 2026 : **tjm-developpeur-web** · **tjm-data-scientist** · **tjm-devops** ; du 3 novembre 2026 : **tjm-product-manager** · **tjm-designer-ux** · **tjm-chef-de-projet-it** ; du 4 novembre 2026 : **tjm-marketing-digital** · **tjm-consultant-it** · **tjm-architecte-logiciel** (les deux derniers ont reçu une ligne dans la grille du guide TJM, sourcée sur le baromètre Free-Work relevé le 4 novembre 2026, valeurs en commentaire au-dessus de la ligne). Composant partagé `src/components/guides/TjmMetierGuide.tsx`, config `src/data/tjm-metiers.ts` (TJM de marché repris de la grille du guide TJM freelance ; salaire, net, TJM d'équivalence et net par statut calculés par `src/lib/metiers.ts` et `tjm-freelance.ts`). Cibles : requêtes « tjm développeur », « tjm data scientist », « tjm devops » ; chaque dossier renvoie vers le comparateur portage, la compta et les banques pro. Prochains métiers du moule, s'il faut continuer : expert cybersécurité, data analyst / BI, développeur mobile (lignes déjà dans la grille, mais sans fiche salaire dans `salaires-metiers.json` : la créer d'abord).

Batch « calendrier 2027 » du 25 août 2026, déclenché par la validation mesurée de la stratégie d'anticipation (smic-2027 : 30 visiteurs organiques/jour à J+2, première page Google) : **ce-qui-change-1er-janvier-2027** (hub d'agrégation) · **jours-feries-2027** (4 fériés perdus le week-end, jours calculés en code) · **bareme-kilometrique** (slug sans millésime, tableau vérifié BOFiP) · **plafonds-micro-entreprise-2027** (angle : plafonds triennaux figés jusqu'en 2028) · **prime-activite-2027** · **prime-de-noel-2026** · **titres-restaurant** (dérogation courses expire 31/12/2026) · **revalorisation-retraites-2027** (Agirc nov. vs base janv.) · **avance-credit-impot-janvier** (slug sans millésime) · **calendrier-impots-2027**. Estimations 2027 systématiquement présentées comme telles ; pages à compléter aux publications officielles (échéances listées dans chaque page).

### Guides précédents — 27
`/guides` (hub) · portage-salarial · portage-salarial-chomage · conges-payes-portage-salarial · **simulation-tjm-portage-salarial** · **fiche-de-paie-portage-salarial** · **portage-salarial-ou-cdi** · **frais-gestion-portage-salarial** · **frais-professionnels-portage-salarial** · **salaire-president-sasu** · **sasu-chomage-dirigeant** · **dividendes-sasu-ou-salaire** · **auto-entrepreneur-chomage** · **cumul-salarie-auto-entrepreneur** · tjm-freelance · auto-entrepreneur · sasu-eurl · salaire-brut-net

Batch du 23 août 2026 (10 guides calendrier + evergreen) : **remboursement-impot** (slug sans millésime, mis à jour chaque été — répond au cluster GSC « remboursement impot 2026 », 600 impr. en position 1,4 sans page dédiée) · **cfe-auto-entrepreneur** (échéance 15 déc) · **heures-supplementaires** · **indemnite-rupture-conventionnelle** · **salaire-apprenti** · **prime-partage-valeur** (fin du régime de faveur 31 déc 2026) · **13e-mois** (pic de recherche nov-déc) · **smic-2027** · **bareme-impot-2027** · **plafond-securite-sociale-2027** (3 pages d'anticipation : mécanique + valeurs actuelles, à compléter à la publication des décrets/LF mi-déc 2026 et de l'arrêté PASS).

Les 10 guides du batch du 19 août 2026 ciblent les clusters mesurés dans GSC : simulation TJM portage (645 impr, pos 88), fiche de paie (143 impr), portage vs CDI (63 impr dont requalification), plus les angles morts SASU/AE à fort caractère conditionnel (résistants aux AI Overviews). Chrome partagé : `src/components/GuideShell.tsx`.

### Villes — 6 (nouveau, 19 août 2026)
`/villes` (hub) · paris · lyon · marseille · toulouse · bordeaux

Réplication de la formule de la page gagnante (/pouvoir-achat-ville, 76 % des clics du site) : réponse personnalisée-comparative, tous les montants dérivés de cout-vie-villes.json + calculerNetVersBrut + calculerPercentile. Route dynamique `/villes/[ville]` limitée volontairement à 5 villes — les 15 autres restent servies par le simulateur pour éviter le quasi-doublon à faible valeur.

### Comparateurs — 4 (tous disponibles)
`/comparateurs` (hub)
- **portage-salarial** — 10 sociétés, frais relevés avril 2026 ⚠️
- **banques-pro** — 6 comptes dont 2 en extinction (Blank, Propulse by CA), offres d'entrée, juillet 2026
- **comptabilite** — 5 solutions, séparées en outils autonomes / cabinets, juillet 2026
- **creation-societe** — 5 plateformes, honoraires + frais obligatoires de 246,86 €, juillet 2026

### Actualités — 3
`/actualites` (hub)
- smic-juin-2026-et-bareme-pas-mai-2026
- cotisations-auto-entrepreneur-hausse-2026
- acre-2026-exoneration-reduite-delai-60-jours

### Institutionnel et légal
`/a-propos` · `/methodologie` · `/contact` · `/mentions-legales` · `/politique-confidentialite` · `/politique-cookies`

## Pages 2027 ajoutées le 24 octobre 2026

Quatre guides avec calculateur « dans ta situation » (client components sous `src/components/guides/`, logique pure sous `src/lib/calculators/`) : `allocations-familiales-2027` (barème CAF avril 2026, plafonds 2027 projetés à +0,9 %), `aspa-2027` (circulaire Cnav 2025-29, revalorisation 2027 estimée 1,7-1,8 %, récupération sur succession), `apl-2027` (arrêté du 28 septembre 2026 lu dans l'open data DILA, articles 74 et 78 du PLF 2027), `cheque-energie-2027` (barème 2026, réforme PDL, article 81 du PLF 2027). Chaque page porte deux blocs `GuideCta` et un `NewsletterForm`. Fait nouveau intégré : le PLFSS 2027 a été rejeté par l'Assemblée le 23 octobre 2026 (Sénat à partir du 9 novembre) ; le vote de la première partie du PLF, prévu le 20 octobre, a été reporté.

## Search Console — 24 octobre 2026 (92 jours)

**6 010 clics · 163 513 impressions · CTR 3,7 %.** Semaines 39 → 43 : clics 975 → 898 → 719 → 637 → 641 pendant que les impressions montent (17 k → 22 k) : le CTR baisse, signature des AI Overviews (actifs en France depuis le 22 juillet 2026) et de l'arrivée des gros médias sur « smic 2027 ». `smic-2027` : 3 909 clics, position 2,8. Gisement portage toujours invisible : `/guides/portage-salarial` 11 592 impressions pour 3 clics (position 66), `/comparateurs/portage-salarial` 6 973 pour 29 (position 28). Opportunités en positions 5-15 : calendrier-impots-2027 (8 031 impr., CTR 1,2 %), plafonds-micro (6 241), bareme-impot (5 271), ou-se-situe (5 844).

Réponse : blocs `GuideCta` sur les 7 pages de tête (voir CLAUDE.md) et événement Plausible « Clic partenaire ».

## Newsletter — 21 octobre 2026

**11 novembre 2026** : smic-2027 réécrite après l'annonce du 9 novembre (+1,6 % au 1er décembre 2026, montants calculés dans `src/lib/smic-annonce.ts`, décret attendu) ; ce-qui-change-1er-janvier-2027 et salaire-apprenti-2027 alignées. Première campagne newsletter (`smic-decembre-2026-annonce`) prête, envoi par `scripts/envoyer-campagne.mjs`. Veille quotidienne : `scripts/veille.mjs` + `docs/veille/sujets.json`. À faire à la parution du décret : voir CLAUDE.md, section SMIC.

Blocs `NewsletterForm` sur smic-2027, plafond-securite-sociale-2027, bareme-impot-2027 et calendrier-paiement-retraite-2027, hub `/newsletter`, pages `/newsletter/confirmee` et `/newsletter/desinscrite` (noindex), routes `/api/newsletter*`. Liste stockée dans Supabase (`docs/newsletter.sql`), confirmation envoyée par Resend. Objectif : 150 à 300 inscrits confirmés avant le décret SMIC de mi-décembre ; premier envoi ce jour-là. Mesure : objectif Plausible « Inscription newsletter » (propriété `categorie`).

## Fraîcheur des données

| Jeu de données | Dernière vérification | État |
|---|---|---|
| Constantes fiscales (URSSAF, IS, PASS, PAS, SMIC) | 27 juillet 2026 | ✅ à jour |
| Loyers T2 des 20 villes (MeilleursAgents) | 1er juillet 2026 | ✅ à jour |
| Tarifs banques pro | 28 juillet 2026 | ⚠️ Blank et Propulse by CA en extinction (annonce CA du 9 juillet 2026, migration vers Pro by CA d'ici janvier 2027) — hors classement, Pro by CA à ajouter une fois sa grille vérifiée |
| Tarifs comptabilité | 28 juillet 2026 | ✅ à jour |
| Tarifs création de société | 28 juillet 2026 | ✅ à jour |
| Tarif Navigo | janvier 2026 | ✅ à jour |
| Transports (18 villes hors Paris et Lyon) | avril 2026 | ◻️ ordres de grandeur, impact non matériel |
| Frais du comparateur portage | 28 juillet 2026 (fiches 2i Portage et CEGELEM : 14 octobre 2026) | ⚠️ CEGELEM en liquidation judiciaire (RJ du 17 sept. 2026 converti, BODACC du 25 oct. 2026) — alerte affichée, exclue des classements |
| Fourchettes de négociation | 28 juillet 2026 | ◻️ ancrées sur l'APEC 2025, fourchettes par métier estimées |
| Percentiles de salaires | 28 juillet 2026 | ✅ INSEE 2024, seules les valeurs publiées sont stockées |
| Mesures PLF / PLFSS 2027 (pages guides) | 14 octobre 2026 | ⏳ projets déposés le 1er oct. — à reprendre au vote final ; valeurs locales aux pages, aucune constante de calculateur modifiée |

## Identité visuelle

Logo SVG : trois barres ascendantes, la plus haute en émeraude (`public/logo-mark.svg`, `src/app/icon.svg`, `src/app/apple-icon.tsx`). Images Open Graph générées par `src/lib/og.tsx` — une par section, héritées par les pages enfants.

## Outils

- `.claude/agents/linkedin-salairia.md` — rédacteur de posts LinkedIn, recalcule tout chiffre depuis les calculateurs
- `.claude/launch.json` — prévisualisation locale
- `src/components/charts/BarChart.tsx` — barres CSS sans dépendance, utilisé dans le guide TJM et l'article d'actualité

## Backlog, par priorité

1. **Transports des 19 villes** — tarifs zonés, arbitrage éditorial requis par réseau
2. **Données négociation (APEC 2024-25) et percentile (INSEE DADS 2023)** à re-sourcer
3. **`salairia.fr`** — hors repo : à rediriger en 301 ou abandonner depuis le dashboard Vercel

**Revolut Business : écarté du comparateur banques pro, volontairement.** Son site
bloque l'accès automatisé (403 sur fetch, timeouts sur navigateur, le 28 juillet 2026)
et les seuls tarifs disponibles proviennent de sources secondaires, dont le blog d'un
concurrent direct. Ajouter une ligne ainsi sourcée affaiblirait un comparatif dont
l'argument est le relevé sur grilles officielles. À reprendre si la page redevient
accessible.

**Frais de portage : 6 sociétés sur 10 ne publient aucune grille tarifaire** (ITG,
ABC Portage, Ad'missions, Cadres en Mission, 2i Portage, OpenWork — vérifié le
28 juillet 2026). Leurs taux affichés sont des estimations de marché, signalées comme
telles sur leurs fiches. Ne pas les présenter comme des tarifs relevés.

Audit des chiffres éditoriaux : **terminé sur les 5 guides** (28 juillet 2026). Quatre
guides sur cinq publiaient des montants contredisant leurs propres calculateurs ; tout est
désormais dérivé des calculateurs et se met à jour au build.

## Ce qui bloque réellement

Aucun de ces items ne débloque le trafic. Le site n'a pas de backlinks. Tant qu'aucun site externe ne le cite, les pages non indexées le resteront. Priorité absolue : lien depuis SprintJob, LinkedIn 3×/semaine, Sourcee en quotidien, et l'étude propriétaire à partir de la base SprintJob. Voir la compétence `seo-salairia` pour la roadmap complète.
