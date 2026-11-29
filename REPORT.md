# REPORT — Card Vault (mini projet TP4 à TP6)

> Rapport demandé par le sujet ([SUJET_ETUDIANT_TP456.md](SUJET_ETUDIANT_TP456.md)) :
> travail effectué, choix techniques, fonctionnalités implémentées et
> résultats des tests. Mis à jour à la fin de chaque étape.
>
> Journal détaillé étape par étape : [compte-rendu/V2.md](compte-rendu/V2.md).
> Échanges avec l'assistant IA : [RAPPORT_IA_MODELE.md](RAPPORT_IA_MODELE.md), section V2.

**État au 29/11/2026 (livraison)** : conception terminée (points 1 à 4 du sujet) ;
étapes 0 à 8 terminées (profil et finitions, refonte du design, check-up
final) ; **livrée le 29/11/2026** : `V2` fusionnée dans `main`, tag
`v2.0`.

**Fonctionnalités disponibles** : inscription, connexion, profil ;
navigation ; **albums** (créer, modifier, supprimer ; thème facultatif
type / série / extension choisi dans le catalogue TCGdex et vérifié par le
serveur ; visibilité publique ou privée ; page « Mes albums ») ;
**cartes** (recherche dans le catalogue TCGdex, verdict de cohérence avec
le thème, ajout avec la photo de sa carte, classeur 3×3 paginé et
filtrable par catégorie, zoom photo / image officielle, retrait) ;
**amis** (recherche de collectionneurs par pseudo, invitation, acceptation,
refus, annulation, retrait, badge d'invitations reçues, bouton « Inviter »
sur l'album d'un autre) ; **partage** (un album privé est partagé avec des
amis cochés dans une fenêtre, décocher arrête le partage, retirer un ami
arrête ses partages ; onglet « Partagés avec moi ») ; **likes et
commentaires** (cœur et commentaires pour les amis, **réponses du
propriétaire** sous leurs commentaires, lecture seule pour les autres
visiteurs, suppression de ses réactions et, pour le propriétaire, de
celles reçues) ; **découverte** (Accueil : dernières cartes et nouveaux
albums publics, activité des amis ; Recherche d'albums et de cartes par
texte, type, série, extension et catégorie, parmi ce que je peux voir).

## 1. Le projet

**Card Vault** est un réseau social de collectionneurs de cartes Pokémon.
Chaque utilisateur range les **photos de ses cartes** dans des **albums**
présentés comme un **classeur**, choisit qui peut les voir, et échange avec
ses **amis** (likes, commentaires, activité).

Le projet part du prototype des TP1 à TP3 (version V1, tag `v1.0`), dont
il réutilise l'authentification, l'upload avec progression, la pagination
et les composants d'interface. La partie audio de la V1 est retirée.

## 2. Fonctionnalités retenues (point 1 du sujet)

| Domaine | Fonctionnalités | Exigence du sujet couverte |
|---|---|---|
| Albums | créer, modifier, supprimer ; thème **facultatif** = **type** et/ou **série** (avec **extension** facultative) ; sans thème : collection libre | — |
| Visibilité | **public** : visible par tous, trouvable par la recherche, affiché dans les récents ; **privé** : visible par moi et par les amis avec qui je le partage ; privé non partagé = brouillon | fichiers publics / privés |
| Partage | partager un album privé avec des amis choisis un par un ; **arrêter un partage** à tout moment ; retirer un ami arrête ses partages ; albums reçus dans l'onglet « Partagés avec moi » ; liste conservée (inactive) si l'album passe public ; seul le propriétaire arrête un partage | partage avec des amis, stopper un partage |
| Cartes | photo de la carte + **carte choisie dans le catalogue TCGdex** ; badge catégorie (Pokémon / Dresseur / Énergie et sous-catégorie) ; filtre par catégorie dans l'album | upload de fichiers |
| Cohérence du thème | un **Pokémon** ou une **Énergie typée** doit avoir le type de l'album ; **Dresseurs** et **Énergies sans type** toujours acceptés ; série et extension s'appliquent à toutes les cartes | — |
| Amis | rechercher par pseudo, inviter, accepter, refuser (sans prévenir l'expéditeur), annuler, retirer ; invitations croisées acceptées automatiquement ; badge d'invitations reçues | réseau social : inviter / ajouter / supprimer des amis |
| Activité | fil d'activité des amis (albums créés, cartes ajoutées regroupées par album et par jour, commentaires, likes), limité à ce que je peux voir, calculé à la lecture | voir l'activité des amis |
| Réactions | likes et commentaires **réservés aux amis** ; le propriétaire n'aime ni ne commente son album, il **répond** aux commentaires (un niveau) ; lecture seule pour les autres visiteurs ; suppression de mes réactions et de celles reçues sur mes albums ; réactions d'un ex-ami conservées | — |
| Découverte | **récemment ajoutés** : dernières cartes et nouveaux albums, publics ; **recherche** d'albums (titre, description, propriétaire, type, série, extension) et de **cartes** (nom, type, série, extension, catégorie) parmi ce que je peux voir, sans casse ni accents | récents, search files |
| Profil | pseudo, présentation, avatar = une **carte fétiche** du catalogue ; page publique avec chiffres (albums, cartes, likes reçus, amis) et albums visibles ; bouton d'amitié ; pseudos cliquables partout | — |

**Ce qui n'est pas vérifié, et pourquoi.** Vérifier automatiquement qu'une
photo montre bien une carte Pokémon demanderait un modèle de vision
artificielle (à entraîner, ou une API payante non déterministe) : hors
périmètre. L'application garantit à la place que le fichier est
**réellement une image**, et que la **carte déclarée**, choisie dans un
catalogue officiel, respecte le thème de l'album.

## 3. Interfaces (point 2 du sujet)

Interface en **Angular Material** au maximum, thème **sombre or / bleu
nuit** (clair depuis le 29/11/2026, voir ci-dessous) (reflet or métallique, une couleur par type). Le thème « holo »
violet / cyan choisi d'abord a été abandonné le 01/11/2026 après essai :
jugé trop « généré par IA », trop générique.

| Écran | Contenu |
|---|---|
| Barre du haut | Accueil · Recherche · Amis (badge d'invitations) · menu profil |
| Accueil | albums récemment ajoutés + activité des amis |
| Profil | avatar (carte), pseudo, présentation, chiffres, bouton d'ami, albums visibles ; « Modifier mon profil » à part |
| Album | **classeur 3×3** paginé, filtre par catégorie, likes, commentaires, actions du propriétaire |
| Ajout de carte | `MatStepper` : 1) recherche de la carte (`MatAutocomplete`, vignettes officielles, contrôle du thème) ; 2) photo, avec barre de progression |
| Partage | fenêtre où l'on coche des amis (décocher = arrêter le partage) |
| Amis | onglets amis / invitations reçues / envoyées + recherche d'utilisateurs |
| Recherche | barre + filtres type / série / extension, résultats paginés |

Mise en valeur des images : cadre au format d'une carte (63 × 88), coins
arrondis, reflet au survol, zoom en fenêtre, squelettes de
chargement, emplacements vides façon pochettes de classeur.

**Refonte du design (29/11/2026).** Direction « classeur de collection » :
couvertures et bandeau d'album en cuir cousu, page à anneaux, pochettes
avec reflet plastique, titres en *Fraunces* (police à empattements).
**Thème clair** (papier ivoire et or) : un choix entre clair et sombre a
été essayé, puis le sombre a été retiré le même jour à la demande de
l'utilisateur ; seuls les objets en cuir restent sombres. Sur l'Accueil, « La
pièce du moment » met en vitrine la dernière carte publique. Sur mobile, une
**barre de navigation en bas de l'écran** remplace le menu. Animations :
inclinaison des cartes qui suit la souris, apparition en cascade,
retournement dans le zoom, transitions entre pages ; toutes coupées si le
système demande de réduire les animations.

## 4. Choix techniques (point 3 du sujet)

| Sujet | Choix | Raison |
|---|---|---|
| Stack | Angular 22 + Material 22 ; Node/Express 5 + Mongoose/MongoDB Atlas (base `card-vault`) | continuité avec la V1 |
| Modèles | `User` (+ bio, avatar), `Album` (visibilité, thème, `sharedWith`), `Card`, `Friendship`, `Like`, `Comment` ; pas de modèle `Activity` (11/11/2026 : activité calculée à la lecture, voir plus bas) | — |
| Règles d'accès | deux fonctions centrales testées : `canView(album, user)` et `canReact(album, user)` | une seule règle, pas d'oubli |
| Catalogue | API publique **TCGdex** (gratuite, sans clé, en français), **appelée par le backend** | le contrôle du thème doit être fait par le serveur (un client peut mentir) ; cache |
| Type des Énergies | `types` de TCGdex s'il existe, sinon déduit du nom (variantes *Electrik*, *Lightning*…), sinon « sans type » | données TCGdex incomplètes pour les Énergies |
| Série exclue | *Pokémon Pocket* (cartes numériques, impossibles à photographier) | — |
| Amis (02/11/2026) | modèle `Friendship` : **un lien par paire** d'utilisateurs (clé unique formée des deux identifiants triés), `pending` puis `accepted`, supprimé au refus ou au retrait | pas de doublon, même si deux invitations partent au même instant ; une seule requête filtrée par action, sur la paire du token |
| Partage (02/11/2026) | liste `sharedWith` dans l'album, **remplacée en entier** par le propriétaire (liste vide = plus de partage) ; `canView` l'inclut ; retirer un ami fait un `$pull` dans les deux sens | une seule règle d'accès pour l'album, ses cartes et ses photos ; l'amitié n'a pas à être revérifiée à chaque lecture |
| Réactions (02/11/2026) | `Like` unique par personne et par album (index unique + `upsert`), `Comment` de 500 caractères, compteurs sur l'album ; `404` si l'album n'est pas visible, `403` s'il l'est mais que la réaction est interdite | pas de like en double ; le refus d'une action ne révèle rien de plus que ce que l'utilisateur voit déjà |
| Découverte (11/11/2026) | `visibleAlbumsFilter` = la règle de `canView` pour la base ; activité **calculée à la lecture** au lieu d'un journal stocké ; recherche sans casse ni accents (`textPattern`) | une seule règle de visibilité partout ; l'activité suit toujours la visibilité actuelle (partage arrêté, album repassé en privé, suppression) sans rien à nettoyer |
| Profil (17/11/2026) | avatar = **carte du catalogue** (nom et image recopiés, aucun fichier) ; chiffres calculés sur les albums visibles par moi ; composant `app-avatar` unique ; titre de l'onglet par `TitleStrategy` | cohérent avec le thème, rien à stocker ; un profil ne révèle pas l'existence d'albums privés |
| Affichage des images | **URL signées temporaires** (HMAC-SHA256, échéance arrondie à l'heure : 1 à 2 h) | `<img>` n'envoie pas le JWT ; même URL pendant l'heure, donc cache du navigateur et chargement différé |
| Traitement des images | **`sharp`** : vérification que c'est une image, miniature, redressement, suppression des métadonnées EXIF (GPS) | performance et vie privée |
| Recadrage (01/11/2026) | **`ngx-image-cropper`** côté Angular (cadre au format carte 63:88, rotation par quarts de tour) ; seules les **coordonnées** sont envoyées, `sharp` découpe l'original côté serveur | pochettes remplies par la carte seule, sans perte de qualité |
| V1 | audio supprimé ; authentification, upload avec progression, pagination, SnackBar réutilisés | V1 conservée via le tag `v1.0` |

### 4.1 Utilisation de l'API TCGdex (étape 3)

TCGdex est une base publique de toutes les cartes Pokémon (gratuite, sans
clé, en français). Elle est interrogée **uniquement par le backend** ;
seules ses images officielles, publiques, sont chargées directement par le
navigateur. Données et images : propriété de Pokémon / Nintendo, utilisées
ici dans un cadre non commercial, avec la mention « Données : TCGdex ».

| Besoin | Requête TCGdex | Mémoire serveur |
|---|---|---|
| Listes du thème d'un album | `/types`, `/series`, `/series/:id` | 24 h |
| Recherche de carte | `/cards?name=…&pagination:itemsPerPage=20` (+ `set.id=` si l'album a une extension) | 24 h par recherche |
| Nom des extensions dans les résultats | `/sets` (202 extensions, un seul appel) | 24 h |
| Détail d'une carte (catégorie, types) | `/cards/:id` | 24 h |
| Série d'une carte (absente du détail) | `/sets/:id` | 24 h |

**Limites de l'API gérées par le serveur.** La recherche ne renvoie ni le
type ni l'extension (complétés par le serveur), ne sait pas filtrer par
série (le serveur marque les cartes compatibles et les place en tête) et
inclut les cartes Pocket (retirées). Le type des Énergies manque souvent :
il est déduit du nom (mots français et anglais, établis sur les 130 noms
d'Énergies réels). Certaines cartes n'ont pas d'image officielle
(vignette de remplacement). TCGdex injoignable : `502`, message clair.

**Pourquoi par le backend.** 1) La cohérence avec le thème doit être
décidée par le serveur : il récupère lui-même la carte à partir de son
identifiant, un client modifié ne peut donc pas mentir sur son type. 2) La
mémoire : une carte n'est demandée qu'une fois. 3) Le serveur assemble une
réponse prête à afficher. 4) Une seule adresse (`/api`) pour Angular.

## 5. Découpage du travail (point 4 du sujet)

| Étape | Contenu | État |
|---|---|---|
| 0 | Préparation : branche `V2`, règles, documents, base `card-vault` | ✅ 01/11/2026 |
| 1 | Nettoyage de l'audio, identité Card Vault, thème sombre, navigation | ✅ 01/11/2026 |
| 2 | Albums : CRUD, visibilité, thème | ✅ 01/11/2026 |
| 3 | Cartes et classeur : catalogue, cohérence, photos, URL signées | ✅ 01/11/2026 |
| 4 | Amis | ✅ 02/11/2026 |
| 5 | Partage et arrêt du partage | ✅ 02/11/2026 |
| 6 | Likes et commentaires | ✅ 02/11/2026 |
| 7 | Découverte : récents, activité, recherche | ✅ 11/11/2026 |
| 8 | Profil, finitions, design, check-up, tag `v2.0` | profil et finitions ✅ 17/11/2026 ; refonte du design ✅ 29/11/2026 ; check-up ✅ 29/11/2026 ; livraison ✅ 29/11/2026 (tag `v2.0`) |

Chaque étape comprend : backend (+ `API_CONTRACT.md`), tests backend,
frontend, tests frontend, build, vérification dans le navigateur,
documentation.

## 6. Résultats des tests

Détail (tableaux attendu / observé) : [Tests.md](Tests.md), section V2.

| Étape | Backend | Frontend | Build | Navigateur |
|---|---|---|---|---|
| 1 (01/11/2026) | 6/6 | 23/23 (7 fichiers) | ✅ | ✅ 11 vérifications |
| 2 (01/11/2026) | 29/29 (5 fichiers) | 56/56 (14 fichiers) | ✅ | ✅ 12 vérifications, vrai TCGdex, 2 comptes |
| 3 (01/11/2026) | 66/66 (7 fichiers) | 78/78 (17 fichiers) | ✅ | ✅ 15 vérifications, vrai TCGdex, vraies photos de test (GPS, orientation), 2 comptes |
| 3, recadrage (01/11/2026) | 74/74 (7 fichiers) | 84/84 (17 fichiers) | ✅ | ✅ photo couchée et décentrée : rotation, cadre ajusté, carte rangée droite au format carte |
| 4 (02/11/2026) | 91/91 (8 fichiers) | 110/110 (20 fichiers) | ✅ | ✅ 27 vérifications, vraie base, 3 comptes |
| 5 (02/11/2026) | 102/102 (9 fichiers) | 125/125 (21 fichiers) | ✅ | ✅ 28 vérifications, vraies photos, 3 comptes |
| 6 (02/11/2026) | 116/116 (10 fichiers) | 146/146 (24 fichiers) | ✅ | ✅ 28 vérifications, 3 comptes |
| 6, réponses du propriétaire (02/11/2026) | 118/118 | 153/153 | ✅ | ✅ 14 vérifications |
| 7 (11/11/2026) | 131/131 (11 fichiers) | 173/173 (27 fichiers) | ✅ | ✅ 21 vérifications, 3 comptes |
| 8, profil et finitions (17/11/2026) | 142/142 (12 fichiers) | 200/200 (32 fichiers) | ✅ | ✅ 27 vérifications, 3 comptes |
| 8, refonte du design (29/11/2026) | 142/142 (inchangé) | 214/214 (34 fichiers) | ✅ | ✅ 7 vérifications, 2 thèmes, écran large et mobile |
| 8, thème clair seul (29/11/2026) | 142/142 (inchangé) | 212/212 (33 fichiers) | ✅ | ✅ 5 vérifications |
| 8, check-up final (29/11/2026) | 147/147 (13 fichiers) | 212/212 (33 fichiers) | ✅ | ✅ 27 vérifications, parcours complet, 3 comptes + visiteur |

**Méthode.** Les tests frontend simulent le backend
(`provideHttpClientTesting()`) ; les tests backend n'utilisent pas MongoDB
(requêtes rejetées avant la base, ou méthodes de modèle simulées). Chaque
étape est complétée par une **vérification croisée** : des bugs sont
introduits volontairement pour s'assurer que les tests échouent.

**Enseignement de l'étape 1.** La vérification croisée a révélé qu'une
assertion `toContain` sur une valeur `undefined` réussit dans la version de
Vitest du projet : un test « la page est protégée » ne pouvait donc pas
détecter une page non protégée. Les assertions concernées ont été
corrigées (comparaison exacte), et la règle est appliquée à tous les tests
de la V2.

**Enseignement de l'étape 2.** 13 bugs introduits volontairement : 12
détectés d'emblée, le 13e (champ de thème vide envoyé au serveur) a révélé
un cas non testé (album sans thème), ajouté. Et deux défauts ne pouvaient
être vus que dans un vrai navigateur : l'absence de `<base href="/">`
(ouvrir directement l'adresse d'un album donnait une page blanche) et une
fenêtre de formulaire coupée. Les tests unitaires et la vérification
navigateur sont complémentaires.

**Enseignement de l'étape 3.** 22 bugs introduits volontairement, tous
détectés après l'ajout d'un test : traiter la photo **avant** le contrôle du
thème ne changeait pas le résultat final (les fichiers étaient nettoyés), un
test rend désormais l'ordre des contrôles visible. Les photos sont testées
avec de vraies images : redressement et suppression des données GPS sont
vérifiés, pas supposés. Dans le navigateur : focus mal placé à l'ouverture
de la fenêtre d'ajout (la frappe était perdue) et cartes compatibles noyées
en fin de liste, deux défauts d'ergonomie corrigés.

**Enseignement de l'étape 4 (02/11/2026).** 27 bugs introduits
volontairement (13 backend, 14 frontend), tous détectés après l'ajout
d'un test. Le bouton d'amitié affiché sur son propre album n'était vu par
aucun test : le cas existe juste après un F5, avant le rechargement du
profil. Et un défaut n'était visible que sur une capture : le badge
« petit » de Material 3 n'affiche qu'un point, alors que le test, qui lit
le nombre dans la page, passait.

**Enseignement de l'étape 5 (02/11/2026).** 24 bugs introduits
volontairement, tous détectés dès le premier passage : les tests avaient
été écrits en pensant aux deux points de vue (propriétaire et
destinataire) et aux deux sens du retrait d'un ami. Ajouter le partage à
la seule règle `canView` a suffi pour que les cartes et les photos
suivent : c'est l'intérêt d'une règle d'accès centralisée.

**Enseignement de l'étape 6 (02/11/2026).** 28 bugs introduits
volontairement, tous détectés après l'ajout d'un test : on vérifiait que le
propriétaire voit le bouton « retirer ce like », pas qu'un ami ne le voit
pas. Comme à l'étape 4, un défaut n'était visible que sur une capture : le
cœur « Aimé » restait vide, la police d'icônes étant chargée sans son axe
de remplissage. Enfin, un test devenu lent à mesure que la suite grossissait
a été diagnostiqué (dépassement de temps, pas d'erreur) et stabilisé.

**Enseignement de l'étape 7 (11/11/2026).** Sur 31 bugs introduits
volontairement, 5 n'étaient pas détectés au premier essai : regroupement
par jour, pluriel, deux annulations de requête, retour à la page 1. Chacun
a reçu son test. Un 31e bug était **équivalent** au code correct (même
comportement dans tous les cas) : il n'y a rien à tester. Les captures ont
encore révélé ce que les tests ne voient pas, ici deux défauts
d'espacement dus au rendu CSS.

**Enseignement de l'étape 8 (17/11/2026).** Une capture a révélé que deux
compteurs du même album ne disaient pas la même chose (réponses comptées
d'un côté, pas de l'autre) : défaut corrigé et données recalculées. La
vérification croisée a demandé 5 tests de plus. Elle a aussi rappelé
qu'un bug qui casse la compilation n'est pas « détecté » par un test : il
faut le réécrire pour qu'il compile.

**Enseignement de la refonte du design (29/11/2026).** Les 15 bugs
introduits volontairement ont tous été détectés dès le premier passage.
Mais les deux défauts réels de la refonte (une ombre coupée, une coche mal
placée) n'étaient visibles que sur les captures : pour l'apparence, la
vérification dans un vrai navigateur reste indispensable. Avoir regroupé
les couleurs en variables `light-dark()` a rendu le thème clair possible
sans dupliquer une seule feuille de style.

**Enseignement du check-up final (29/11/2026).** Un dernier passage complet
a encore trouvé un vrai bug, présent depuis l'étape 6 : un like ou un
commentaire changeait la date « mis à jour le » de l'album (Mongoose met à
jour `updatedAt` à chaque modification, même d'un simple compteur). Il
n'était visible qu'en comparant une date affichée avec l'historique réel de
l'album. Le check-up a aussi relevé des points d'hygiène du dépôt : 559
fichiers `node_modules/` suivis par erreur depuis le TP1, un secret JWT de
secours public, des dépendances à mettre à jour. Tout a été corrigé, avec
des tests et une vérification croisée (8 bugs sur 8 détectés).
