# Tests — référence technique du projet

> Document de méthodologie, pas un journal de mission (ça, c'est
> `compte-rendu/TP3.md`). Décrit comment les tests sont organisés, ce qui
> est couvert, et les règles à suivre pour la suite. Mis à jour au fil du
> TP3, reste pertinent après.

## Règles de travail (validées avec l'utilisateur)

1. **Les tests se font après l'implémentation d'une fonctionnalité, et
   sur demande explicite** — pas automatiquement après chaque
   modification. Exception : si une nouvelle fonctionnalité peut
   interférer avec une déjà testée, revérifier celle-ci aussi.
2. **Tout ce qui existe avant ce document (TP1 + TP2) est considéré comme
   suffisamment couvert** par les tests manuels déjà faits tout au long
   de ces deux TP (voir `compte-rendu/TP1.md`, `compte-rendu/TP2.md`) et
   par l'état des lieux ci-dessous — pas de reprise rétroactive
   systématique.
3. **Un test "complet" couvre tous les niveaux concernés** : tests
   unitaires backend (si la fonctionnalité touche l'API), tests
   unitaires frontend, `npm run build`, et vérification dans un vrai
   navigateur (pas seulement "ça compile").

**Mise à jour V2 (01/11/2026) — remplace la règle 1 pour le mini projet
(TP4-TP6).** Le sujet (`SUJET_ETUDIANT_TP456.md`) exige des tests
unitaires **pour toutes les nouvelles fonctionnalités**. Les tests ne
sont donc plus « sur demande » : chaque étape de la V2 inclut ses tests
backend et frontend, écrits juste après l'implémentation de l'étape et
avant sa clôture. Les règles 2 et 3 restent valables. Les tests de la V1
liés à l'audio seront supprimés avec l'audio (étape 1) ; la V1 et ses
tests restent consultables via le tag `v1.0`.

## État des lieux (trouvé avant d'écrire le moindre test)

`npm test` côté frontend ne fonctionnait **pas du tout**, pour deux
raisons indépendantes du contenu des tests eux-mêmes :

1. **`jsdom` manquant** — `@angular/build:unit-test` (le builder Angular
   qui pilote Vitest) a besoin d'un environnement DOM pour les tests
   hors navigateur ; rien n'était installé. Corrigé : `npm install -D
   jsdom`.
2. **`angular.json` incomplet** — le target `test` dépend implicitement
   d'une configuration `build:development`, jamais définie dans ce
   starter (seule une configuration par défaut existait, sans bloc
   `configurations`). Corrigé : ajout d'une configuration `development`
   minimale (`optimization: false`, `sourceMap: true`) sur le target
   `build`.

Backend : `backend/test/api.test.js` existait déjà (2 tests, Node test
runner natif + `assert/strict`), fonctionnel, pas de blocage.

## Conventions

- **Frontend** : un fichier `*.spec.ts` à côté du fichier testé (ex.
  `track.service.ts` → `track.service.spec.ts`), convention Angular
  standard. Runner : Vitest via `@angular/build:unit-test`
  (`npm test` = `ng test --watch=false`).
- **Piège à connaître** : les globals Jasmine (`describe`/`it`/`expect`/
  `beforeEach`/`afterEach`) ne sont **pas** injectés automatiquement ici
  — contrairement à l'ancien setup Karma+Jasmine d'Angular. Il faut les
  importer explicitement : `import { describe, it, expect } from
  'vitest';`. Sans ça : erreur de compilation TypeScript (`Cannot find
  name 'describe'`), pas une erreur de test.
- **HTTP simulé** : `provideHttpClient()` + `provideHttpClientTesting()`
  (API standalone moderne, pas `HttpClientTestingModule`), cohérent avec
  le reste de l'app qui n'utilise que des providers fonctionnels. Jamais
  de vrai backend ni de MongoDB dans ces tests.
- **Backend** : un `test()` par cas dans `backend/test/api.test.js`
  (fichier unique existant, pas encore scindé). Node test runner natif
  (`node --test`), `assert/strict`. Le serveur Express réel est démarré
  sur un port aléatoire (`createApp().listen(0)`), mais sans connexion
  MongoDB pour les cas qui n'en ont pas besoin (voir plus bas).

## Inventaire — tests frontend obligatoires (sujet TP3, Mission 7)

Le sujet demande au moins 3 tests parmi 7 proposés. Les 3 premiers sont
faits (code déjà stable depuis TP1/TP2, pas une "nouvelle
fonctionnalité" — traités dès la mise en place du harnais).

| # | Test suggéré par le sujet | Statut | Fichier |
|---|---|---|---|
| 1 | `AuthService.login()` utilise `POST /api/auth/login` avec le bon corps | ✅ Fait | `auth.service.spec.ts` |
| 2 | `TrackService.list()` transmet `page` et `limit` | ✅ Fait | `track.service.spec.ts` |
| 3 | L'intercepteur ajoute `Authorization` si un token existe | ✅ Fait | `auth.interceptor.spec.ts` |
| 4 | Le guard redirige un utilisateur sans token | ✅ Fait | `auth.guard.spec.ts` |
| 5 | Le composant affiche une erreur après un échec HTTP | ✅ Fait le 08/10/2026 (2 tests : message backend, message de repli si backend injoignable) | `tracks-page.spec.ts` |
| 6 | La suppression appelle `DELETE /api/tracks/:id` et recharge la liste | ✅ Fait le 08/10/2026 (5 tests : `204`, `404`, réseau, garde anti double-fenêtre, confirmation annulée) | `tracks-page.spec.ts` |
| 7 | L'upload met à jour la progression et traite l'erreur | ✅ Fait le 08/10/2026 (3 tests : progression + réponse, erreur, double clic) | `tracks-page.spec.ts` |

**7/7 faits (08/10/2026)** — 6 fichiers `*.spec.ts`, 25 tests frontend au vert.

## Leçon : ce que les tests unitaires HTTP ne voient pas (08/10/2026)

Bug trouvé pendant la Mission 6 (détail : `compte-rendu/TP3.md`) : la
barre de progression restait à 0 % parce qu'Angular 22 utilise `fetch`
par défaut, et que `fetch` ne remonte pas la progression d'un envoi
(corrigé par `withXhr()` dans `main.ts`). Build OK, tests unitaires OK :
seule la vérification dans un **vrai navigateur** (harnais Playwright,
réseau ralenti) l'a révélé.

Raison : `provideHttpClientTesting()` remplace **tout** le mécanisme HTTP
du navigateur (`fetch` comme XHR) par un faux backend qui renvoie ce
qu'on lui demande. Un test unitaire de l'upload vérifiera donc la
**logique du composant** (tri des événements, calcul du pourcentage,
états), mais jamais que le navigateur émet réellement ces événements.
C'est la justification concrète de la règle n°3 (un test « complet »
inclut la vérification navigateur), et un exemple de la différence
test unitaire / test d'intégration.

À retenir pour le test n°7 : simuler les événements à la main avec
`req.event({ type: HttpEventType.UploadProgress, loaded, total })` puis
`req.flush(...)` sur le `TestRequest`.

## Bonus : tests motivés par notre propre historique de bugs

Pas demandés explicitement par le sujet, mais directement issus de bugs
réels trouvés en test manuel pendant TP1/TP2 — la preuve concrète que ces
fonctions méritaient un test dès le départ.

| Test | Bug qu'il aurait attrapé plus tôt | Fichier |
|---|---|---|
| `serverErrorMessage()` : message backend utilisé si `status > 0`, message de repli sinon | "Failed to fetch" affiché tel quel à l'utilisateur (TP2, Mission 3) | `tracks-page.utils.spec.ts` |
| `formatFileSize()` : conversion octets → Ko/Mo | Taille affichée en octets bruts étiquetés "Ko" (TP2, Mission 3) | `tracks-page.utils.spec.ts` |
| `formatAudioType()` : libellé court à partir du MIME type | — (pas de bug connu, ajouté par cohérence avec les deux au-dessus) | `tracks-page.utils.spec.ts` |

Ces trois fonctions étaient des fonctions privées du module
`tracks-page.ts`, jamais exportées — donc jamais testables isolément
sans monter tout le composant. Elles ont été exportées (`export
function ...`) spécifiquement pour permettre ce test, sans changer leur
comportement.

## Inventaire — extension backend (facultative, sujet TP3, Mission 7)

| # | Test suggéré | Besoin de MongoDB ? | Statut |
|---|---|---|---|
| 1 | `401` sans JWT | Non — le middleware `auth` rejette avant toute requête DB | ✅ 08/10/2026 |
| 2 | `401` avec JWT invalide | Non — `jwt.verify()` échoue avant toute requête DB | ✅ 08/10/2026 (mauvaise signature, expiré, malformé) |
| 3 | Upload sans fichier | Non — `auth` ne vérifie que la signature du JWT (pas l'existence de l'utilisateur en base), le rejet "fichier requis" arrive avant tout accès DB | ✅ 08/10/2026 (`Track.create` jamais appelé) |
| 4 | Type MIME refusé | Non — rejeté par `multer.fileFilter`, avant la DB | ✅ 08/10/2026 (aucun fichier écrit dans `data/uploads`) |
| 5 | Pagination `page`/`limit` | Non, si on teste juste le *clamping* des paramètres (valeurs par défaut/bornées) sur une liste vide — pas besoin de vraies pistes en base pour ça | ✅ 08/10/2026 (5 combinaisons, `Track.find`/`countDocuments` simulés) |
| 6 | Accès interdit à la piste d'un autre utilisateur | Prévu « oui » (une vraie piste d'un autre `ownerId`) ; finalement évité en simulant les méthodes de `Track` — limite expliquée ci-dessous | ✅ 08/10/2026 — **sans MongoDB finalement** : `Track.findOne`/`findOneAndDelete` simulés (voir ci-dessous) ; preuve sur la vraie base faite par `curl` avec 2 comptes |

**Découverte utile pour les tests 1-4** : le middleware `auth`
(`backend/src/app.js`) ne vérifie **que** la signature du JWT
(`jwt.verify()`), jamais que l'utilisateur existe réellement en base. Un
token signé avec le même secret pour un `sub` inventé est donc accepté
par `auth` sans connexion MongoDB — ce qui permet de tester tout ce qui
se passe *avant* une requête DB (validation du format, de l'auth, du
fichier) sans jamais se connecter à MongoDB Atlas.

**Implémenté le 08/10/2026** dans `backend/test/api.test.js` (8 tests au
vert, dont les 2 d'origine). Pour les tests 5 et 6, les méthodes du modèle
`Track` sont remplacées par des fausses avec `mock.method` (`node:test`) :
- **ce que ça prouve** : la route transmet bien `ownerId: req.auth.sub`
  (l'identité du token) à la requête, renvoie `404` quand rien n'est
  trouvé, supprime le fichier du disque seulement pour le propriétaire,
  et convertit/borne correctement `page`/`limit` ;
- **ce que ça ne prouve pas** : que MongoDB applique réellement ce filtre
  (on fait confiance à Mongo). Cette partie a été vérifiée sur la vraie
  base avec `curl` et deux comptes (voir `compte-rendu/TP3.md`, Mission 5).

Choix écarté : `mongodb-memory-server` (vraie base en mémoire) aurait
ajouté une dépendance lourde au backend (téléchargement d'un binaire
`mongod`) pour une extension facultative ; et tester contre MongoDB Atlas
polluerait la vraie base.

## Comment lancer les tests

```bash
# Frontend (depuis frontend-starter/)
npm test              # tests unitaires (Vitest via Angular)
npm run build          # build de production

# Backend (depuis backend/)
npm test              # node --test
```

## Harnais de vérification navigateur (hors dépôt)

Un harnais Playwright existe pour que l'assistant puisse vérifier
visuellement l'app sans dépendre d'une capture manuelle — **installé
exclusivement dans le répertoire scratchpad de la session, jamais dans
ce dépôt** (aucune ligne ajoutée à `package.json`). Détails : voir
`RAPPORT_IA_MODELE.md`, entrée 2.16 (TP2). Rien à configurer ici, c'est
un outil de l'assistant, pas un livrable du TP.

## Rapport des tests — attendu vs observé (08/10/2026)

### Frontend (`npm test`, 6 fichiers, 25 tests)

| Fichier | Cas | Attendu | Observé |
|---|---|---|---|
| `auth.service.spec.ts` | `login()` | `POST /api/auth/login` avec `{email,password}` | ✅ |
| `track.service.spec.ts` | `list(2, 10)` | `page=2`, `limit=10`, pas de `title` | ✅ |
| `auth.interceptor.spec.ts` | token présent / absent | en-tête `Authorization` ajouté ou non | ✅ (correction du 16/10/2026 : le cas `401` → déconnexion n'est **pas** testé, contrairement à ce qu'indiquait la version du 08/10) |
| `auth.guard.spec.ts` | sans / avec token | redirection `/login` / accès | ✅ |
| `tracks-page.utils.spec.ts` | `serverErrorMessage`, `formatFileSize`, `formatAudioType` | conversions et messages | ✅ |
| `tracks-page.spec.ts` | `GET` en `500` | message du backend affiché dans `p.error` | ✅ |
| | `GET` sans réponse (statut 0) | « Chargement des pistes impossible » | ✅ |
| | suppression `204` | `DELETE /api/tracks/t1`, rechargement, SnackBar `snack-success` | ✅ |
| | suppression `404` | rechargement **aussi**, SnackBar « n'existe plus ou ne vous appartient pas » | ✅ |
| | suppression, erreur réseau | **pas** de rechargement, `deletingId` remis à `null` | ✅ |
| | suppression déjà en cours | aucune fenêtre ouverte, aucune requête | ✅ |
| | confirmation annulée | aucune requête `DELETE` | ✅ |
| | upload, progression | 50/200 → 25 % affiché ; 200/200 → « Finalisation… » ; `total` inconnu → pas de `NaN` ; réponse → succès, titre/fichier vidés, rechargement | ✅ |
| | upload, erreur `400` | message backend, titre conservé et réactivé, pas de rechargement | ✅ |
| | upload, second clic | une seule requête `POST` | ✅ |

### Backend (`npm test`, 8 tests)

| Cas | Attendu | Observé |
|---|---|---|
| `GET /api/health` | `200 {status:"ok"}` | ✅ |
| Schémas Mongoose | email en minuscules, `ref: "User"` | ✅ |
| Sans JWT | `401 Authentification requise` | ✅ |
| JWT mauvaise signature / expiré / malformé | `401 Jeton invalide ou expiré` | ✅ (×3) |
| Upload sans fichier | `400 Fichier audio requis`, rien en base | ✅ |
| Type MIME `text/plain` | `400 Format audio non accepté`, rien sur le disque | ✅ |
| Pagination (5 combinaisons) | `skip`/`limit` corrects, `limit` ≤ 20, défauts si invalide, filtre `ownerId` = token | ✅ |
| Piste d'un autre utilisateur | lecture `404`, suppression `404`, piste et fichier intacts ; propriétaire `204` + fichier supprimé ; 2ᵉ suppression `404` | ✅ |

### Les tests détectent-ils vraiment les bugs ? (vérification croisée, 08/10/2026)

Des tests tous verts du premier coup ne prouvent rien s'ils ne peuvent
pas échouer. Bugs introduits volontairement, un par un, puis code
restauré à l'identique (vérifié avec `cmp` / `git diff`) :

| Bug introduit | Test qui a échoué |
|---|---|
| `404` sans rechargement (comportement du TP2) | `404 … message dédié ET rechargement` |
| Pourcentage `loaded / total` sans `× 100` | `met à jour la progression…` |
| Garde `uploading()` retirée de `upload()` | `ignore un second clic pendant l'envoi` |
| `DELETE` backend sans filtre `ownerId` | `accès interdit à la piste d'un autre utilisateur` |
| `limit` backend non bornée à 20 | `pagination …` |

---

## V2 — Card Vault (mini projet TP4-TP6)

Tests obligatoires pour toute nouvelle fonctionnalité (règle V2 en tête
de document). Une section par étape.

### Étape 1 — Retrait de l'audio, identité, navigation (01/11/2026)

**Tests supprimés avec l'audio** (toujours consultables au tag `v1.0`) :
`tracks-page.spec.ts` (10), `track.service.spec.ts` (1), la partie
`formatFileSize`/`formatAudioType` de `tracks-page.utils.spec.ts` (5) ;
backend : upload sans fichier, type MIME, pagination, accès interdit à la
piste d'un autre utilisateur, schéma `Track`. Les tests de
`serverErrorMessage()` sont conservés, déplacés avec la fonction dans
`shared/utils/http-error.spec.ts`.

**Frontend — 7 fichiers, 23 tests** :

| Fichier | Cas | Attendu | Observé |
|---|---|---|---|
| `app.spec.ts` **(nouveau)** | visiteur | Connexion + Inscription, aucune navigation, aucun appel `/api/users/me` | ✅ |
| | connecté | profil rechargé ; liens Accueil, Recherche, Amis ; initiale en majuscule dans l'avatar | ✅ |
| | Déconnexion via le menu profil (overlay `MatMenu` réellement ouvert et cliqué) | token, `currentUser` et `localStorage` vidés ; redirection `/login` | ✅ |
| `login-page.spec.ts` **(nouveau)** | connexion réussie | redirection vers `/` | ✅ |
| | `401` | message du backend affiché, pas de redirection | ✅ |
| | backend injoignable | message de repli (pas « Failed to fetch ») | ✅ |
| `routes.spec.ts` **(nouveau)** | `/`, `/search`, `/friends`, `/profile` | `canActivate` exactement `[authGuard]` | ✅ (×4) |
| | `/login`, `/register` | publiques | ✅ (×2) |
| | URL inconnue ; ancienne `/tracks` | redirection vers `''` ; route absente | ✅ (×2) |
| `http-error.spec.ts` (déplacé) | `serverErrorMessage()` | message backend / repli si statut 0 / repli si pas de message | ✅ (×3) |
| `auth.service`, `auth.interceptor`, `auth.guard` (inchangés, URL de l'intercepteur → `/api/users/me`) | — | — | ✅ (×6) |

**Backend — 6 tests** : health ; schéma `User` ; `401` sans JWT ; `401`
avec JWT invalide (×3 : signature, expiré, malformé) ; **JWT valide** : la
route reçoit l'identité du token (`User.findById` simulé, appelé avec le
`sub` du token) ; **`/api/tracks` répond `404`** (route bien retirée).

**Vérification croisée (bugs introduits volontairement) :**

| Bug introduit | Test qui a échoué |
|---|---|
| redirection vers `/tracks` après connexion | `après une connexion réussie, redirige vers l'accueil /` |
| navigation affichée sans token | `visiteur : propose Connexion / Inscription…` |
| déconnexion sans redirection | `Déconnexion (menu profil)…` |
| page Recherche sans `authGuard` | **aucun, au premier essai** → voir la leçon ci-dessous ; détecté après correction |
| message d'erreur de connexion non affiché | les 2 tests d'erreur de `login-page.spec.ts` (après correction) |

### Leçon : `toContain` laisse passer `undefined` (01/11/2026)

La vérification croisée a révélé qu'avec la version de Vitest du projet,
**`expect(undefined).toContain(x)` réussit** au lieu d'échouer (constaté
par un test de diagnostic). Conséquence : une assertion comme
`expect(route?.canActivate).toContain(authGuard)` ou
`expect(el.querySelector('.error')?.textContent).toContain('…')` **ne
détecte pas l'absence** de ce qu'elle vérifie (route sans guard, message
non affiché).

**Règle adoptée** :
- comparer exactement quand c'est possible (`toEqual([authGuard])`) ;
- pour un texte du DOM, se ramener à une chaîne :
  `querySelector('.error')?.textContent ?? ''`, qui fait échouer
  `toContain` si l'élément est absent.

**Impact rétroactif sur la V1 (tag `v1.0`)** : 5 assertions de
`tracks-page.spec.ts` utilisaient ce motif (lignes 63, 71, 182, 187, 219).
Deux étaient doublées par une assertion sur l'état du composant
(ligne 62 `component.error()`, ligne 181 `component.uploadProgress()`) ;
les trois autres (message de repli, « Finalisation… », erreur d'upload)
ne l'étaient pas. Dans tous les cas, l'**affichage** lui-même n'était pas
réellement garanti. La vérification croisée du TP3 ne
l'avait pas révélé, car aucun des bugs introduits alors ne supprimait un
élément affiché. Ces tests ont disparu avec l'audio ; la règle s'applique
à tous les tests V2.

### Étape 2 — Albums (01/11/2026)

**Backend — 5 fichiers, 29 tests** (+23). Aucun ne touche MongoDB ni le
vrai TCGdex :
- `test/helpers.js` : serveur de test, tokens, et un **faux TCGdex**. Comme
  le backend et les tests utilisent tous deux `fetch`, le faux `fetch` ne
  répond qu'aux URL `api.tcgdex.net` et laisse passer les autres vers le
  vrai `fetch` (capturé avant la simulation) ;
- les modèles `Album` et `User` sont simulés avec `mock.method` ; de vrais
  documents `Album` non sauvegardés servent de données (méthode
  `toPublic()` réelle, `save()` simulé).

| Fichier | Cas | Attendu | Observé |
|---|---|---|---|
| `access.test.js` | `isOwner` (ObjectId vs chaîne, album/utilisateur absent), `canView` (propriétaire, autre, public, privé, album absent) | règles de la §4.3 de `backend/analyse.md` | ✅ (×4) |
| `catalog.test.js` | sans JWT | `401`, aucun appel TCGdex | ✅ |
| | séries | Pocket exclue, logos en `.png` | ✅ |
| | deux demandes | **un seul** appel TCGdex (mémoire) | ✅ |
| | extensions | nom, logo ou `null`, nombre de cartes | ✅ |
| | série inconnue / Pocket / identifiant invalide | `404` ; Pocket et identifiant invalide **sans** appel TCGdex | ✅ |
| | TCGdex injoignable | `502 Catalogue de cartes indisponible` | ✅ |
| `albums.test.js` | création avec thème complet | `201`, privé par défaut, `ownerId` = token, noms et logos recopiés | ✅ |
| | création sans thème | collection libre, aucun appel au catalogue | ✅ |
| | 10 corps invalides (titre absent / blanc / 61 caractères, description 501, visibilité, type, extension sans série, Pocket, série inconnue, extension hors série) | `400` + message précis, `Album.create` jamais appelé | ✅ |
| | thème avec TCGdex injoignable | `502`, rien d'enregistré | ✅ |
| | mes albums | filtre `ownerId` du token, tri `updatedAt` décroissant, `limit` bornée à 48, `skip` correct | ✅ |
| | lecture : propriétaire / privé d'un autre / inexistant / id invalide / public d'un autre | `200` avec nom du propriétaire / `404` ×3 / `200` | ✅ |
| | modification partielle | seul le champ envoyé change, pas de revalidation du thème | ✅ |
| | modification d'un album **public** d'un autre | `404`, rien d'enregistré | ✅ |
| | titre vide | `400` | ✅ |
| | suppression | filtre `{ _id, ownerId du token }` : `404` pour un autre, `204` pour le propriétaire | ✅ |

**Frontend — 14 fichiers, 56 tests** (+33) : `card-types` (3),
`AlbumService` (3), `CatalogService` (2, dont « une requête par liste »),
`AlbumFormDialogComponent` (7 : privé par défaut, extension désactivée
sans série, extension vidée au changement de série, corps envoyé, **sans
thème → `theme: {}`**, titre vide, erreur serveur, pré-remplissage puis
`PUT`), `AlbumsPageComponent` (5 : couvertures et liens, état vide,
erreur sans état vide, création → SnackBar + rechargement, création
annulée), `AlbumPageComponent` (7 : affichage, visiteur sans actions,
propriétaire avec actions, 404, suppression confirmée, annulée,
modification), `AlbumCoverComponent` (4 : accord du nombre de cartes,
visibilité pour lecteurs d'écran, emblème logo/série/icône, collection
libre) ; `app.spec` et `routes.spec` mis à jour (lien et routes albums).
Règle de l'étape 1 appliquée : textes du DOM lus avec `?? ''`.

**Vérification croisée (13 bugs introduits volontairement)** :

| Bug introduit | Test qui a échoué |
|---|---|
| `canView` laisse tout voir | `canView : un autre…` + `lecture : album privé d'un autre -> 404` |
| `PUT` autorisé à qui peut voir (au lieu du propriétaire) | `modification d'un album public d'un autre : 404` |
| extension hors série acceptée | `création refusée (400)…` |
| série Pocket non exclue | `séries : Pocket exclue…` + `création refusée (400)…` |
| mémoire du catalogue désactivée | `mémoire : deux demandes, un seul appel` |
| `DELETE` sans filtre propriétaire | `suppression : filtre { _id, ownerId du token }…` |
| extension conservée au changement de série | `choisir une série… en changer vide l'extension` (+3) |
| type vide envoyé au serveur | **aucun au premier essai** → test « sans thème » ajouté, qui échoue |
| boutons propriétaire visibles par tous | `visiteur : ni Modifier ni Supprimer` |
| 404 traité comme erreur générique | `404 … « Album introuvable »` |
| liste non rechargée après création | `création réussie : SnackBar puis rechargement` |
| « 1 cartes » | `nombre de cartes accordé…` |
| catalogue redemandé à chaque fois | les 2 tests de `CatalogService` |

Au passage : avec le bug « `canView` laisse tout voir », un test a mis 10 s
à échouer — la route continuait jusqu'à `User.findById`, non simulé, et
attendait une base absente. Simulation ajoutée : l'échec est immédiat.

**Ce que les tests unitaires n'ont pas vu, trouvé dans le navigateur**
(même leçon que le `fetch`/XHR du TP3) :
1. **`<base href="/">` manquante dans `index.html`** : ouvrir directement
   `/albums/:id` (lien, F5) chargeait les fichiers de l'application depuis
   `/albums/` → page blanche. Les tests unitaires ne chargent pas
   `index.html` ; seul le harnais (second compte ouvrant l'URL) l'a révélé.
2. **Fenêtre de formulaire coupée à gauche** (largeur minimale du
   formulaire supérieure à celle de la fenêtre) : défaut purement visuel,
   vu sur capture d'écran.

### Étape 3 — Cartes, photos, classeur (01/11/2026)

**Backend — 7 fichiers de test, 66 tests** (+37), toujours sans MongoDB ni vrai
TCGdex. Le faux TCGdex (`helpers.js`) connaît maintenant quelques cartes
réelles (un Pokémon Feu, un Pokémon Eau, un Dresseur, une Énergie **sans**
`types`, une carte Pocket) et simule la recherche par nom. Les photos sont de
**vraies images** générées par `sharp`, supprimées après chaque test.

| Fichier | Cas | Attendu | Observé |
|---|---|---|---|
| `card-info.test.js` (9) | découpage des noms en mots | « GrassFireWater » → grass, fire, water | ✅ |
| | type des Énergies d'après le nom (10 noms réels, français et anglais) | Feu, Eau, Électrique… | ✅ |
| | Énergie spéciale, multi-types, faux ami « Cadeau » | aucun type | ✅ |
| | `types` TCGdex prioritaire, Dresseur sans type | — | ✅ |
| | cohérence : type (Pokémon, deux types, Énergie typée), Dresseurs et Énergies sans type acceptés, série et extension pour tous, sans thème, raisons cumulées | règles de la décision du 01/11/2026 | ✅ |
| `images.test.js` (7) | photo de test : orientation 6 + GPS | bien présents au départ | ✅ |
| | `processPhoto` | WebP, **redressée** (portrait), **sans EXIF ni GPS**, 400 px / 1600 px | ✅ |
| | faux fichier, fichier vide, GIF | `400`, aucun fichier écrit | ✅ |
| | URL signées : même URL pendant l'heure, validité 1-2 h ; carte, taille, échéance ou signature modifiées ; échéance non numérique ; expirée | refusées | ✅ |
| `cards.test.js` (21) | recherche : 2 caractères, extension nommée, Pocket retirée, vignette ; album de série (incompatibles marquées, **compatibles en tête**) ; album d'extension (filtre transmis à TCGdex) ; album d'un autre (`404`) | — | ✅ |
| | détail : Énergie typée par son nom + verdict, Dresseur accepté ; carte inconnue ou Pocket `404` | — | ✅ |
| | ajout : `201`, fiche recopiée, fichiers écrits, `cardCount` +1, URL signées valides **sans nom de fichier** | — | ✅ |
| | ajout refusé : hors thème (raison, aucun fichier), sans photo, carte inconnue, faux fichier, > 10 Mo, album d'un autre même public (aucun appel au catalogue) | `400` / `404` | ✅ |
| | **ordre des contrôles** : carte hors thème + fichier invalide | c'est le thème qui est signalé | ✅ |
| | classeur : 9 par page, ordre d'ajout, URL signées ; filtre et catégorie invalide ; album privé d'un autre (`404`, aucune URL délivrée) | — | ✅ |
| | image : signée → `200 image/webp`, cache privé ; modifiée ou sans signature → `403` | — | ✅ |
| | suppression d'une carte (propriétaire, fichiers effacés, `cardCount` −1) ; d'un album (cartes et fichiers) | — | ✅ |
| | changement de thème : `409` si une carte ne le respecte plus, accepté sinon | — | ✅ |

**Frontend — 17 fichiers, 78 tests** (+22) : `CardService` (4 : URL,
paramètres, multipart avec progression), `AddCardDialogComponent` (8 :
pas de requête sous 2 caractères puis une seule après 300 ms — horloge
simulée `vi.useFakeTimers()` —, erreur de recherche, carte acceptée, carte
refusée qui bloque « Suivant » et l'envoi, format et taille de photo,
progression + fenêtre non fermable + fermeture avec la carte, erreur
serveur, double clic), `CardZoomDialogComponent` (2), `AlbumPageComponent`
réécrit (15 : en-tête, 404 sans demande de cartes, 9 pochettes,
squelettes, filtre, pagination, photo expirée rechargée une seule fois,
ajout → bonne page, retrait depuis le zoom, zoom fermé, suppression et
modification de l'album).

**Vérification croisée (22 bugs introduits volontairement : 12 backend, 10 frontend)** :

| Bug introduit | Test qui a échoué |
|---|---|
| type des Énergies par lettres (faux ami « Cadeau ») | `pas de type : … faux ami « Cadeau »` |
| type exigé aussi des Dresseurs | 2 tests de cohérence + `changement de thème` |
| photo non redressée | `processPhoto : … redressés, sans EXIF ni GPS` |
| métadonnées (GPS) conservées | idem |
| échéance des signatures ignorée | `signature expirée refusée` |
| ajout autorisé à qui peut **voir** l'album | `ajout dans l'album d'un autre (même public) : 404` |
| photo traitée **avant** le contrôle du thème | **aucun au premier essai** (le nettoyage rendait le résultat identique) → test `ordre des contrôles` ajouté, qui échoue |
| cartes Pocket dans la recherche | 2 tests de recherche |
| changement de thème sans contrôle | `changement de thème : refusé (409)…` |
| suppression de carte sans filtre propriétaire | `suppression d'une carte : propriétaire seulement…` |
| images servies sans vérifier la signature | `image : URL signée -> 200 … modifiée -> 403` |
| pas de tri des compatibles | `recherche : cartes compatibles en tête…` |
| verdict ignoré (carte refusée acceptée) | `carte refusée : … impossible de passer à la photo` |
| pas de délai de frappe | `recherche : … une requête après 300 ms de pause` |
| format de photo non vérifié | `photo : format ou taille refusés…` |
| fenêtre fermable pendant l'envoi | 3 tests d'envoi |
| double envoi possible | `second clic pendant l'envoi : une seule requête` |
| 8 pochettes au lieu de 9 | 3 tests du classeur |
| mauvaise page après ajout (`floor` au lieu de `ceil`) | `carte ajoutée : … page contenant la nouvelle carte` |
| rechargements en boucle sur photo expirée | `photo expirée : … une seule fois` |
| filtre sans retour à la page 1 | `filtre par catégorie : … retour à la page 1` |
| « Retirer du classeur » proposé à un visiteur | `« Retirer du classeur » réservé au propriétaire` |

**Particularités rencontrées**
- **Windows et `sharp`** : un test qui ouvrait les fichiers produits avec
  `sharp(chemin)` les gardait ouverts (cache de `sharp`), et Windows
  refusait ensuite de les supprimer (`EBUSY`). Les tests lisent désormais
  les fichiers en mémoire avant de les analyser. Le code de l'application
  n'ouvre jamais de photo par son chemin avec `sharp` : non concerné.
- **Vérification navigateur** avec de vraies photos de test (image
  officielle posée sur une « table », position GPS, une photo couchée avec
  orientation EXIF 6) et le vrai TCGdex : photo servie en portrait, sans
  EXIF ; Énergie Feu typée par son nom ; refus Feu dans un album Psy et Eau
  dans un album Feu ; `409` au changement de thème ; album public d'un
  autre compte visible avec ses photos, privé fermé (`404`), image sans
  signature `403`.
- **Trouvé uniquement dans le navigateur** : la fenêtre d'ajout plaçait le
  focus sur l'en-tête du stepper, si bien que la frappe au clavier était
  perdue ; et, dans un album de série, les 2 cartes acceptées sur 19
  arrivaient en fin de liste. Les deux sont corrigés ; le tri a son test.
- **Faux problème** : un premier passage du harnais a lu le filtre
  « Dresseur » vide, le script lisant la page avant la fin du rechargement.
  Revérifié en attendant la réponse du serveur : le filtre fonctionne pour
  les quatre catégories.

#### Complément — recadrage et rotation de la photo (01/11/2026)

**Backend — 74 tests** (+8). Les photos de test sont des images à **zones
de couleur** (par exemple moitié rouge, moitié bleue) : on vérifie la
couleur du résultat, ce qui prouve que c'est bien la zone choisie qui est
gardée, et pas seulement que la taille est bonne.

| Fichier | Cas | Attendu | Observé |
|---|---|---|---|
| `images.test.js` | recadrage simple | la zone choisie (rouge) est gardée, aux dimensions du cadre | ✅ |
| | photo « couchée » (EXIF 6) | coordonnées lues dans la photo **redressée** : zone bleue | ✅ |
| | ¼ de tour demandé (sens horaire) | le haut passe à droite : zone attendue | ✅ |
| | ½ tour | idem | ✅ |
| | cadre hors de l'image (après rotation) | `400`, aucun fichier écrit | ✅ |
| | `readAdjustments` : champs absents, JSON invalide, nombres non entiers ou négatifs, largeur < 100, rotation hors 0-3 | valeurs par défaut ou `400` | ✅ |
| `cards.test.js` | ajout avec recadrage 315 × 440 | `201`, photo enregistrée à la taille du cadre | ✅ |
| | ajout avec recadrage invalide | `400`, aucun fichier, rien d'enregistré | ✅ |

**Frontend — 84 tests** (+6) : `AddCardDialogComponent` (cadre arrondi au
pixel et aperçu, rotation dans les deux sens et cadre à recalculer,
nouvelle photo qui remet tout à zéro, image illisible, envoi bloqué sans
cadre, envoi de `crop` et `rotation` vérifié dans le test d'envoi
existant) ; `CardService` (réglages envoyés en JSON, et absents si non
fournis). Les tests appellent la logique du composant : jsdom ne sait pas
dessiner une image.

**Préparation des tests** : `ngx-image-cropper` crée une URL d'objet dès
son chargement. Dans jsdom, `URL.createObjectURL` existe, mais c'est celle
de Node.js, qui plante sur un `Blob` créé par jsdom (`Cannot read
properties of undefined (reading '_buffer')`) : 3 fichiers de test
échouaient avant même de commencer. `src/test-setup.ts` (option
`setupFiles` d'`angular.json`) remplace ces deux fonctions pour tous les
tests. Un premier essai ne les remplaçait que si elles manquaient, ce qui
ne changeait rien puisqu'elles existent.

**Vérification croisée (15 bugs introduits volontairement : 5 backend, 10 frontend)** :

| Bug introduit | Test qui a échoué |
|---|---|
| recadrage ignoré | 3 tests (taille du cadre, zone gardée, photo couchée) |
| rotation dans le mauvais sens | **aucun au premier essai** (le test ne faisait qu'un demi-tour, identique dans les deux sens) → test « ¼ de tour » ajouté, qui échoue |
| orientation EXIF ignorée avant découpage | `processPhoto : … redressés, sans EXIF ni GPS` |
| cadre hors image non contrôlé | 2 tests (route et service) |
| cadre minuscule accepté | `readAdjustments : … mal formées refusées` |
| arrondi par troncature | 2 tests (cadre arrondi, envoi) |
| largeur = x2 au lieu de x2 − x1 | 2 tests |
| rotation négative (−1 au lieu de 3) | `rotation : quarts de tour dans les deux sens` |
| rotation qui garde l'ancien cadre | idem |
| nouvelle photo qui garde la rotation | `nouvelle photo : rotation et cadre remis à zéro` |
| envoi sans cadre autorisé | d'abord refusé par **TypeScript** (le cadre ne peut pas être nul) ; compilateur contourné : `pas de cadre : envoi bloqué` |
| rotation non transmise | test d'envoi |
| échec du recadreur sans message | `image illisible par le recadreur` |
| service qui oublie `rotation` | 2 tests |
| service qui envoie toujours `crop` | `add : multipart…` |

**Vérification navigateur** (photo générée : carte couchée et décentrée
sur une table, 1600 × 1200) : quart de tour à gauche puis coins du cadre
tirés à la souris jusqu'à la carte ; champs réellement envoyés lus dans la
page : `rotation: 3` et `crop: {x:184, y:219, width:316, height:441}` ;
réponse `201` ; photo rangée de 316 × 441 (ratio 0,717, celui d'une carte),
**droite et sans le fond** ; aucune erreur dans la console ; mobile
(390 px) sans débordement horizontal. **Trouvé à la capture** : les boutons
de rotation (boutons texte sans texte) avaient leur icône décalée,
remplacés par des boutons-icônes avec info-bulle.

### Étape 4 — Amis et invitations (02/11/2026)

**Backend — 8 fichiers de test, 91 tests** (+17), toujours sans MongoDB.
Les méthodes du modèle `Friendship` (`find`, `findOne`, `create`,
`findOneAndUpdate`, `findOneAndDelete`) et de `User` sont simulées ; les
utilisateurs simulés **ont un email**, pour vérifier qu'il ne ressort
jamais de l'API.

| Fichier | Cas | Attendu | Observé |
|---|---|---|---|
| `friends.test.js` (17) | `pairKey` | même clé dans les deux sens, clés différentes pour deux paires | ✅ |
| | `relationOf` | `none`, `sent`, `received`, `friend` selon le point de vue | ✅ |
| | `relationBetween`, `areFriends` | `self` sans requête ; invitation en attente ≠ ami ; recherche par clé de paire | ✅ |
| | `friendIds` | l'autre membre de chaque amitié acceptée | ✅ |
| | recherche d'utilisateurs | `400` sous 2 caractères (espaces retirés) ; filtre `{ _id ≠ moi, name ~ q, insensible à la casse }`, 20 résultats triés ; relation jointe ; **aucun email** | ✅ |
| | recherche `.*` | cherché tel quel (expression échappée) | ✅ |
| | mes amis | triés par pseudo, date d'amitié, sans email | ✅ |
| | invitations | séparées en reçues / envoyées, plus récentes d'abord | ✅ |
| | inviter | `201`, expéditeur = token, destinataire = `userId` | ✅ |
| | inviter refusé | soi-même `400` ; inconnu, identifiant invalide ou absent `404` ; déjà amis ou déjà invité `409` ; rien créé | ✅ |
| | invitations croisées | `200 friend`, acceptation filtrée sur le destinataire, rien créé | ✅ |
| | invitation simultanée (clé dupliquée `11000`) | `409` | ✅ |
| | accepter | filtre `{ pair, pending, recipient: token }` ; sinon `404` (dont l'expéditeur qui tente d'accepter sa propre invitation) | ✅ |
| | refuser / annuler ; retirer | filtres `{ pair, pending }` et `{ pair, accepted }` ; sinon `404` | ✅ |
| | sans token | `401` sur les 5 routes | ✅ |
| | modèle | clé de paire calculée à la validation, statut inconnu refusé | ✅ |
| `albums.test.js` (modifié) | lecture d'un album | `owner.relation` : `self` (sans requête) pour le propriétaire, puis `none` / `sent` / `received` / `friend` pour un autre | ✅ |

**Frontend — 20 fichiers, 110 tests** (+26) :

| Fichier | Cas | Observé |
|---|---|---|
| `friend.service.spec.ts` **(nouveau, 5)** | URL, méthodes, corps, identifiant encodé ; `requests()` met à jour le badge ; `refreshCount()` sans session (0, aucune requête), connecté, erreur sans effet | ✅ |
| `friend-button.spec.ts` **(nouveau, 6)** | Inviter → « Invitation envoyée » + SnackBar + `changed` ; invitations croisées → « Ami » + badge rechargé ; Accepter ; erreur `409` (message, bouton réactivé) ; double clic = une requête ; ami / envoyée / soi-même sans bouton | ✅ |
| `friends-page.spec.ts` **(nouveau, 11)** | listes et nombres des onglets ; état vide ; erreur de chargement ; recherche (rien sous 2 caractères, une requête après 300 ms — horloge simulée) ; relation déduite des listes ; aucun résultat et erreur ; Accepter, Refuser, Annuler (bonne route, SnackBar, rechargement) ; retrait confirmé ou annulé ; action refusée (message, bouton réactivé) | ✅ |
| `app.spec.ts` (+1) | badge rechargé à chaque navigation, sur « Amis » seulement, texte pour lecteur d'écran, masqué à 0 | ✅ |
| `album-page.spec.ts` (+2, 2 adaptés) | bouton d'amitié du visiteur (Accepter → « Ami », badge rechargé) ; aucun bouton sur son propre album, y compris avant le rechargement du profil | ✅ |
| `routes.spec.ts` (+1) | `/friends` = `FriendsPageComponent` (et toujours `[authGuard]`) | ✅ |

**Vérification croisée (27 bugs introduits volontairement : 13 backend, 14 frontend)**
— un script (hors dépôt) applique chaque bug, relance les tests, puis
restaure le fichier :

| Bug introduit | Test qui a échoué |
|---|---|
| acceptation sans filtre sur le destinataire | `accepter : filtré sur le destinataire…`, `invitations croisées…` |
| email exposé | 4 tests (comparaison exacte des utilisateurs renvoyés) |
| recherche qui m'inclut | `recherche : … sans moi…` |
| saisie utilisée comme expression régulière | `recherche : caractères spéciaux cherchés tels quels` |
| pas de `409` si déjà invité | `invitation refusée : … 409` |
| invitations croisées non acceptées | `invitations croisées…` |
| refus qui peut supprimer une amitié | `refuser ou annuler…` |
| retrait d'ami qui peut supprimer une invitation | `retirer un ami…` |
| `sent` / `received` inversés | 3 tests |
| relation non calculée sur l'album | 2 tests de lecture d'album |
| toutes les invitations rangées en « reçues » | `invitations : séparées…` |
| amis non triés | `mes amis : triés par pseudo…` |
| invitation à soi-même acceptée | `invitation refusée : soi-même 400…` |
| badge jamais mis à jour | 3 tests (service et barre) |
| `refreshCount()` sans vérifier la session | `refreshCount() : sans session…` |
| badge non rechargé à la navigation | `badge d'invitations : rechargé à chaque page…` |
| badge sur tous les liens | idem |
| bouton d'amitié : double envoi | `double clic : une seule requête` |
| bouton d'amitié : badge non rechargé après acceptation | 3 tests |
| bouton d'amitié : état non mis à jour | 4 tests |
| page Amis : pas de rechargement après une action | 4 tests |
| recherche sans délai de frappe | `recherche : rien sous 2 caractères, une seule requête après 300 ms` |
| relation des résultats qui ignore les listes | `recherche : la relation affichée suit les listes` |
| retrait sans confirmation | `retirer un ami : confirmation…` |
| « Refuser » qui retire un ami | 4 tests |
| invitation envoyée avec un mauvais corps | 2 tests |
| bouton d'amitié affiché sur mon propre album | **aucun au premier essai** → test ajouté, qui échoue (voir ci-dessous) |

**Le bug non détecté au premier essai.** Le gabarit de la page d'album
affiche le bouton d'amitié quand l'album n'est pas à moi
(`@if (isOwner()) … @else if (relation !== 'self')`). Sans la seconde
condition, aucun test n'échouait, car `isOwner()` suffisait dans tous les
cas testés. Il existe pourtant un cas réel où `isOwner()` est faux sur mon
propre album : juste après un F5, le profil (`currentUser`) n'est pas
encore rechargé. Test ajouté : propriétaire, profil absent, `relation:
'self'` → aucun bouton. Il échoue bien avec le bug.

**Vérification navigateur** (harnais Playwright hors dépôt, vraie base,
trois comptes) : 27 vérifications, toutes réussies. Tableau détaillé dans
`compte-rendu/V2.md`, étape 4. **Trouvé uniquement sur capture** : un badge
`matBadgeSize="small"` en Material 3 n'affiche qu'un **point**, sans le
nombre. Le test passait quand même, car le nombre est bien présent dans le
DOM. Le badge est passé à la taille standard, qui affiche le nombre.

### Étape 5 — Partage des albums privés (02/11/2026)

**Backend — 9 fichiers de test, 102 tests** (+11), sans MongoDB.

| Fichier | Cas | Attendu | Observé |
|---|---|---|---|
| `shares.test.js` **(nouveau, 11)** | `canView` / `isSharedWith` | privé visible par le propriétaire et les destinataires seulement ; plus visible après l'arrêt | ✅ |
| | `toPublic(viewerId)` | `sharedCount` pour le propriétaire seulement ; jamais `sharedWith` | ✅ |
| | lecture d'un album partagé | `200` pour le destinataire (sans `sharedCount`), `404` pour un autre et après l'arrêt | ✅ |
| | liste de partage | mes amis triés, cochés s'ils reçoivent l'album, sans email ; `404` pour un destinataire, un inconnu, un identifiant invalide | ✅ |
| | partager | liste remplacée, doublons retirés, `sharedCount` renvoyé ; liste vide = tout arrêter | ✅ |
| | partager refusé | non-ami, soi-même, corps absent, pas une liste, pas des chaînes : `400`, rien enregistré ; album d'un autre (même destinataire) : `404` | ✅ |
| | partagés avec moi | filtre `{ visibility: 'private', sharedWith: moi }`, tri, propriétaires, `sharedCount` nul, aucun email | ✅ |
| | sans token | `401` sur les 3 routes | ✅ |
| `friends.test.js` (modifié) | retrait d'un ami | `$pull` dans les deux sens ; rien touché sans amitié | ✅ |

**Frontend — 21 fichiers, 125 tests** (+15) : `ShareDialogComponent`
(**nouveau**, 6 : amis cochés et « Enregistrer » inactif sans changement ;
cocher puis enregistrer, avec fenêtre non fermable pendant l'envoi ; tout
décocher ; erreur avec double clic ; sans ami ; erreur de chargement),
`AlbumPageComponent` (+4 : « Partager » et nombre de destinataires ; pas
de « Partager » sur un album public ; « partagé avec toi » chez le
destinataire ; messages après la fenêtre, y compris « Partage arrêté » et
fenêtre annulée), `AlbumsPageComponent` (+2 : onglet chargé à
l'ouverture avec le propriétaire ; onglet vide puis erreur),
`AlbumCoverComponent` (+2 : nombre d'amis, rien sur un album public ;
« par » et « partagé avec toi »), `AlbumService` (+1). Les données de test
typées `Album` ont reçu `sharedCount`.

**Vérification croisée (24 bugs introduits volontairement : 12 backend, 12 frontend), tous détectés au premier passage :**

| Bug introduit | Test qui a échoué |
|---|---|
| `canView` ignore le partage | `canView : …`, `lecture d'un album privé partagé…` |
| album partagé avec quelqu'un = visible par tous | idem |
| `sharedCount` donné à tous | 3 tests |
| liste de partage lisible par un destinataire | `liste de partage : réservée au propriétaire` |
| partage modifiable par un destinataire | `partager l'album d'un autre : 404…` |
| partage avec un non-ami accepté | `partager refusé…` |
| doublons gardés | `partager : la liste est remplacée…` |
| corps non vérifié | `partager refusé…` |
| « partagés avec moi » inclut les albums publics | `partagés avec moi…` |
| « partagés avec moi » divulgue `sharedCount` | idem |
| retrait d'ami : partages arrêtés dans un seul sens | `retirer un ami : … dans les deux sens…` |
| liste de partage : tout coché | `liste de partage : mes amis…` |
| fenêtre : « Enregistrer » actif sans changement | `liste mes amis, … Enregistrer inactif…` |
| fenêtre : double envoi | `erreur à l'enregistrement : … une seule requête…` |
| fenêtre : fermable pendant l'envoi | `cocher un ami puis Enregistrer…` |
| fenêtre : envoie l'ancienne sélection | 2 tests |
| « Partager » sur un album public | `album public… : pas de « Partager »` |
| nombre non mis à jour après la fenêtre | `partage enregistré : …` |
| pas de message « Partage arrêté » | idem |
| destinataire non informé (« partagé avec toi ») | `album privé partagé avec moi…` |
| onglet « Partagés avec moi » jamais chargé | 2 tests |
| propriétaire non affiché sur la couverture | `onglet « Partagés avec moi » : … avec le propriétaire` |
| couverture sans le nombre d'amis | `partage (étape 5)…` |
| service : mauvais corps de requête | 3 tests |

**Vérification navigateur** : 28 vérifications, toutes réussies (détail
dans `compte-rendu/V2.md`, étape 5).

#### Complément — légende du zoom (02/11/2026)

Défaut signalé par l'utilisateur : « Ta photo » sur la photo d'un ami.
**Frontend — 127 tests** (+2) :
- `card-zoom-dialog.spec.ts` : « Ta photo » dans mes albums, « Photo de
  X » dans l'album d'un autre ;
- `album-page.spec.ts` : la page transmet le pseudo du propriétaire au
  zoom (album d'un autre), et `null` pour le mien.

Les deux bugs réintroduits sont détectés par ces deux tests.

**Instabilité observée.** Pendant cette vérification, la machine était
chargée (build en 17 s au lieu de 3 s). Le premier test du formulaire
d'album a deux fois dépassé la limite de 5 s par test de Vitest (jusqu'à
9,6 s), et le test de recherche de la page Amis une fois. Relancés au
calme, ils passent (127/127 deux fois de suite). Rien n'a été modifié, et
le cas est noté pour le check-up de l'étape 8 : on pourra augmenter la
limite pour ces fichiers si ça se reproduit.

### Étape 6 — Likes et commentaires (02/11/2026)

**Backend — 10 fichiers de test, 116 tests** (+14), sans MongoDB.

| Fichier | Cas | Attendu | Observé |
|---|---|---|---|
| `reactions.test.js` **(nouveau, 14)** | `reactionRights` | ami : aimer et commenter ; propriétaire : commenter ; autre : rien | ✅ |
| | résumé | nombre, qui aime (sans email), « j'aime », droits selon la personne ; lecture seule pour un non-ami ; `404` sur un album privé non partagé ; un ami destinataire d'un partage peut réagir | ✅ |
| | aimer | `upsert` sur `{ albumId, userId }`, compteur +1 ; aimer deux fois sans second +1 | ✅ |
| | aimer refusé | propriétaire et non-ami `403` (avec la raison) ; album invisible `404` ; rien enregistré | ✅ |
| | ne plus aimer | mon like seulement, compteur −1 filtré `$gt: 0` ; possible sans être ami ; rien à retirer = compteur inchangé | ✅ |
| | retirer un like reçu | propriétaire seulement (`404` sinon), like inconnu ou identifiant invalide `404` | ✅ |
| | commentaires | plus récents d'abord, 10 par page (50 au plus), auteur sans email, `canDelete` = auteur ou propriétaire | ✅ |
| | commenter | ami et propriétaire `201`, texte nettoyé, compteur +1 ; non-ami `403` ; vide, 501 caractères, absent, pas une chaîne `400` ; 500 accepté ; album invisible `404` | ✅ |
| | supprimer un commentaire | auteur ou propriétaire (compteur −1) ; autre, inconnu, identifiant invalide `404` | ✅ |
| | sans token | `401` sur les 6 routes | ✅ |
| | modèles | commentaire > 500 refusé ; compteurs exposés | ✅ |
| `albums.test.js`, `cards.test.js` (modifiés) | suppression d'un album | likes et commentaires supprimés aussi | ✅ |

**Frontend — 24 fichiers, 146 tests** (+16) :
- `ReactionService` **(nouveau, 2)** ;
- `LikeBarComponent` **(nouveau, 7)** :
  - affichage immédiat puis valeur du serveur ; ne plus aimer ;
  - échec `403` : retour en arrière et message, double clic = une requête ;
  - propriétaire : pas de cœur, retrait d'un like reçu ;
  - « Aimé par » : bouton de retrait pour le propriétaire, et aucun pour
    un ami ;
  - visiteur non ami : message, aucune requête ;
- `AlbumCommentsComponent` **(nouveau, 7)** :
  - liste et `canDelete`, pas de formulaire en lecture seule ;
  - état vide ; « Afficher plus » sans doublon ;
  - publier (texte nettoyé, en tête, compteur, champ vidé, bouton inactif
    pour des espaces) ; refus avec texte gardé et double envoi impossible ;
  - suppression confirmée ou annulée ; erreur de chargement ;
- `AlbumPageComponent` (+3) : visiteur non ami en lecture seule, ami avec
  cœur et formulaire, réactions indisponibles sans bloquer l'album.
  `showAlbum()` répond maintenant aussi aux requêtes de réactions et de
  commentaires.

Les données de test typées `Album` ont reçu `likeCount` et `commentCount`.

**Limite de temps (02/11/2026).** `album-form-dialog.spec.ts` est passé à
15 s par test (`describe(…, { timeout: 15_000 })`). Son premier test
dépassait les 5 s par défaut de plus en plus souvent à mesure que la suite
grossissait. Diagnostic : « Test timed out in 5000ms », sans erreur de
logique. Ce test paie le premier affichage des champs Material, pendant
que les 24 fichiers tournent en parallèle. Après la correction, trois
passages complets de suite ont réussi.

**Vérification croisée (28 bugs introduits volontairement : 14 backend, 14 frontend) :**

| Bug introduit | Test qui a échoué |
|---|---|
| le propriétaire peut aimer son album | 3 tests |
| tout le monde peut commenter | 3 tests |
| album invisible accessible | 3 tests |
| like compté deux fois | `aimer (ami) : … répéter ne change rien` |
| compteur qui passe sous zéro | 2 tests |
| like retiré par un non-propriétaire | `retirer un like reçu : propriétaire seulement…` |
| texte non nettoyé | 2 tests |
| longueur non contrôlée | `commenter : texte vide, trop long…` |
| propriétaire sans droit de suppression affiché | `commentaires : … canDelete…` |
| commentaire supprimable par tous | `supprimer un commentaire…` |
| likes non supprimés avec l'album | `suppression d'un album : … ses réactions aussi` |
| « j'aime » vrai dès qu'il y a un like | `résumé : …` |
| commentaires du plus ancien au plus récent | `commentaires : plus récents d'abord…` |
| un ex-ami ne peut plus retirer son like | `ne plus aimer : … possible sans être ami` |
| cœur sans affichage immédiat | 4 tests |
| pas de retour en arrière après un échec | `échec (403) : …` |
| double clic sur le cœur | idem |
| le cœur aime toujours | `ne plus aimer : DELETE…` |
| message « Seuls les amis » toujours affiché | 2 tests |
| retrait de like proposé à tous | **aucun au premier essai** → test « vue par un ami » ajouté, qui échoue |
| commentaires en double après « Afficher plus » | `« Afficher plus » : …` |
| texte envoyé sans nettoyage | `publier : …` |
| commentaire fait d'espaces accepté | idem |
| suppression sans confirmation | `supprimer : confirmation…` |
| formulaire affiché en lecture seule | 2 tests |
| nouveau commentaire ajouté en bas | `publier : …` |
| poubelle sur tous les commentaires | `liste : … supprimer seulement si canDelete…` |
| page : droit de commenter ignoré | `réactions : … visiteur non ami en lecture seule` |

**Vérification navigateur** : 28 vérifications, toutes réussies (détail
dans `compte-rendu/V2.md`, étape 6). **Trouvé uniquement sur capture** :
le cœur « Aimé » restait vide, car la police d'icônes était chargée sans
l'axe de remplissage. Corrigé dans `index.html` ; jsdom ne dessine pas les
polices, aucun test unitaire ne pouvait le voir.

#### Complément — le propriétaire répond, il ne commente pas (02/11/2026)

**Backend — 118 tests** (+2) : `reactionRights` (le propriétaire ne fait
que répondre, même s'il se prétend ami) ; liste (commentaires principaux
seulement, réponses jointes dans l'ordre chronologique, aucune recherche
de réponses sans commentaire) ; commenter (le propriétaire reçoit `403` et
le message explicite) ; **répondre** (propriétaire `201` avec `parentId` ;
ami et non-ami `403` ; réponse à une réponse, commentaire d'un autre album,
inconnu, identifiant invalide `404`) ; supprimer un commentaire principal
emporte ses réponses (compteur −1−n, filtré `$gte`).

**Frontend — 153 tests** (+7) :
- `AlbumCommentsComponent` (+6) :
  - propriétaire : pas de formulaire principal, « Répondre » sous chaque
    commentaire, réponses avec badge, message d'état vide ;
  - répondre : `parentId` envoyé, réponse ajoutée sous le bon
    commentaire ;
  - réponse refusée, avec formulaire gardé ; Annuler ;
  - supprimer une réponse ;
  - un ami ne voit pas « Répondre » ;
- `AlbumPageComponent` (+1) : le propriétaire n'a pas de formulaire ;
- `ReactionService` : `parentId` transmis ;
- `LikeBarComponent` : pas de message « Seuls les amis… » pour le
  propriétaire.

**Vérification croisée (12 bugs : 6 backend, 6 frontend), tous détectés :**
- côté serveur :
  - le propriétaire commente ;
  - un ami répond ;
  - réponse à une réponse acceptée ;
  - réponse à un commentaire d'un autre album ;
  - réponses non supprimées avec leur commentaire ;
  - réponses listées comme des commentaires principaux ;
- côté page :
  - « Répondre » montré à un ami ;
  - réponse non ajoutée ;
  - supprimer une réponse retire tout le commentaire ;
  - message « Seuls les amis » montré au propriétaire ;
  - `parentId` perdu par le service ;
  - droit de répondre non transmis par la page.

**Vérification navigateur** : 14 vérifications, toutes réussies
(`compte-rendu/V2.md`).

### Étape 7 — Découverte : récents, activité, recherche (11/11/2026)

**Backend — 11 fichiers de test, 131 tests** (+13), sans MongoDB.

| Fichier | Cas | Attendu | Observé |
|---|---|---|---|
| `discover.test.js` **(nouveau, 13)** | `textPattern` | sans casse ni accents (« energie » → « Énergie », « éclair » → « Eclair ») ; `.*` et `a+` cherchés tels quels | ✅ |
| | `visibleAlbumsFilter` | même règle que `canView` (les miens, les publics, ceux partagés avec moi) | ✅ |
| | récents | albums publics seulement, 8 derniers albums, 12 dernières cartes, album et propriétaire joints, photo signée valide, aucun email | ✅ |
| | activité sans ami | `hasFriends: false`, aucune autre requête | ✅ |
| | activité | album créé, cartes regroupées (4, dont 3 vignettes), commentaire tronqué à 140 caractères, like ; rien sur un album privé non partagé ; tri par date ; les deux requêtes d'albums passent par `visibleAlbumsFilter` ; aucun email | ✅ |
| | activité : regroupement | par album **et par jour** (deux jours = deux événements) | ✅ |
| | activité : limite | 30 événements au plus, les plus récents | ✅ |
| | recherche d'albums | `$and` : visibilité, type, série, extension, texte (titre, description, pseudo) ; tri et pagination | ✅ |
| | recherche d'albums sans critère | tous les albums visibles | ✅ |
| | critères invalides | un caractère, identifiants de série ou d'extension invalides, type trop long : `400` | ✅ |
| | recherche de cartes | dans les albums visibles ; nom, type, série, extension, catégorie ; album et propriétaire joints | ✅ |
| | recherche de cartes refusée | sans critère, catégorie inconnue : `400` sans aucune requête | ✅ |
| | sans token | `401` sur les 4 routes | ✅ |

**Frontend — 27 fichiers, 173 tests** (+20) :
- `DiscoverService` **(nouveau, 3)** : seuls les critères renseignés sont
  envoyés, et la catégorie seulement aux cartes ;
- `HomePageComponent` **(nouveau, 5)** :
  - tuiles et couvertures, et titre « Bonjour Sacha » ;
  - une phrase par type d'événement, « ton album », « son album » ou
    « l'album de X », pluriel « carte / cartes », vignettes, extrait ;
  - sans ami ; sans activité ni contenu public ;
  - les récents en erreur n'empêchent pas l'activité ;
- `SearchPageComponent` **(nouveau, 11)** :
  - au départ, albums seulement ; délai de 300 ms et rien pour un seul
    caractère ;
  - filtres (la catégorie seulement aux cartes) ; extension dépendante de
    la série ;
  - tuiles de cartes et pagination ;
  - annulation d'une recherche (nouvelle saisie, changement de page,
    saisie trop courte) ; retour à la page 1 ;
  - erreur dans un onglet ; bouton « Effacer » ;
- `routes.spec.ts` (+1) : `''` → `HomePageComponent`, `search` →
  `SearchPageComponent`.

La page d'attente (`PlaceholderPageComponent`) est supprimée, puisque
plus aucune route ne l'utilise.

**Vérification croisée (31 bugs introduits volontairement : 18 backend, 13 frontend) :**

| Bug introduit | Résultat |
|---|---|
| récents : albums privés inclus ; albums non triés | détectés (`récents : …`) |
| activité : albums créés ou référencés sans contrôle de visibilité ; carte d'un album invisible gardée | détectés (`activité : …`) |
| activité : cartes regroupées par album seulement (pas par jour) | **non détecté au premier essai** → test « par album ET par jour » ajouté, qui échoue |
| activité : plus de 3 vignettes ; extrait non tronqué ; pas de tri ; pas de limite à 30 | détectés |
| recherche d'albums : sans la règle de visibilité ; pseudo ignoré | détectés |
| recherche : un caractère accepté ; identifiants non contrôlés | détectés |
| recherche de cartes : hors des albums visibles ; sans critère acceptée | détectés |
| texte : accents non gérés ; saisie non échappée | détectés (`textPattern : …`) |
| Accueil : « ton album » jamais affiché ; message « sans ami » jamais affiché | détectés |
| Accueil : pluriel « cartes » faux | **non détecté au premier essai** (un seul groupe de 3) → cas d'une carte ajouté |
| Recherche : un caractère lancé ; cartes cherchées sans critère ; pas de délai | détectés |
| Recherche : requête précédente non annulée (dans `load`, dans `reset`) | **non détectés au premier essai** → tests « changement de page » et « saisie trop courte » ajoutés |
| Recherche : page non remise à 1 | **non détecté au premier essai** → test ajouté |
| Recherche : extension gardée au changement de série ; service qui envoie la catégorie aux albums ; tuile au mauvais lien | détectés |
| Accueil : activité chargée seulement si les récents n'ont pas échoué | **non détectable (mutant équivalent)** : les deux requêtes partent au démarrage, avant toute réponse, donc la condition est toujours vraie et le comportement identique. Aucun test ne peut le distinguer, et rien n'a été modifié. |

Résultat : 30 bugs détectés sur 30 détectables, le 31e étant équivalent au
code correct.

**Vérification navigateur** : 21 vérifications, toutes réussies (détail
dans `compte-rendu/V2.md`, étape 7). **Trouvé uniquement sur capture** :
l'espace manquant entre « Bonjour » et le pseudo, effacé par le rendu
CSS (`inline-block`), et le cœur collé au pseudo dans l'activité. jsdom
lit le texte sans le dessiner : aucun test unitaire ne pouvait voir ces
défauts.

### Étape 8 — Profil et finitions (17/11/2026)

**Backend — 12 fichiers de test, 142 tests** (+11), sans MongoDB ni vrai TCGdex.

| Fichier | Cas | Attendu | Observé |
|---|---|---|---|
| `profiles.test.js` **(nouveau, 11)** | `readProfileInput` | seuls les champs envoyés ; pseudo 2-30, bio ≤ 300 ; `avatarId: null` | ✅ |
| | avatar | carte avec illustration recopiée ; sans illustration, inconnue, Pocket, pas une chaîne : `400` | ✅ |
| | `PUT /users/me` | identité du token, avatar exposé en vignette ; données invalides : `400`, rien enregistré | ✅ |
| | identité publique | avatar seulement s'il existe, jamais d'email ; `publicUsers` lit `"name avatar"`, dans l'ordre | ✅ |
| | profil public | relation, chiffres sur les albums **visibles par moi** (`visibleAlbumsFilter`), amis acceptés seulement, aucun email ; `self` ; inconnu ou invalide `404` | ✅ |
| | albums d'un collectionneur | ses albums visibles, paginés, sans `sharedCount` ; invalide `404` | ✅ |
| | `/users/me` et `/users/search` | toujours servis par leurs routes (pas pris pour un identifiant) ; `401` sans token | ✅ |
| | modèle | pseudo 30 caractères, bio 300 caractères au plus | ✅ |
| `reactions.test.js` (modifié) | compteur de commentaires | une réponse ne le change pas ; supprimer un commentaire retire 1 (réponses supprimées, non comptées) | ✅ |
| `albums.test.js`, `friends.test.js` (modifiés) | propriétaire et recherche d'amis | avatar compris dans l'identité publique | ✅ |

**Frontend — 32 fichiers, 200 tests** (+27) :
- `AvatarComponent` **(nouveau, 2)** ;
- `UserService` / `AuthService.update` **(nouveau, 2)** ;
- `UserPageComponent` **(nouveau, 6)** : en-tête et chiffres accordés,
  titre ; ses albums ; ma page ; aucun album visible ; `404` ; changement
  d'identifiant ;
- `ProfilePageComponent` **(nouveau, 6)** : chargement ; champs modifiés
  seulement ; rien à enregistrer ; pseudo trop court ; recherche, choix et
  envoi de l'avatar ; retrait ; erreur et double envoi ;
- titre de l'onglet et page 404 **(nouveau, 3)** ;
- couverture (compteurs) ;
- page d'album (retour « Profil de X », lien du propriétaire, titre ; pas
  de lien pendant le chargement ; mon album) ;
- barre du haut (avatar-carte, « Mes albums » surligné seulement sur la
  liste) ;
- routes (`/users/:id`, 404, titres) ;
- liens vers les profils dans les commentaires, la page Amis et
  l'Accueil.

Les utilisateurs fictifs des tests ont reçu `bio` et `avatar`. Les tests
des composants qui ont maintenant des liens fournissent le routeur
(`provideRouter`).

**Vérification croisée (32 bugs introduits volontairement : 14 backend, 18 frontend) :**

| Bug introduit | Résultat |
|---|---|
| profil public : email exposé ; relation non calculée | détectés |
| chiffres : albums invisibles comptés ; likes = cartes ; invitations comptées comme amis | détectés |
| albums du profil sans la règle de visibilité | détecté |
| bio ou pseudo : longueur non contrôlée ; carte sans illustration acceptée ; retrait de l'avatar ignoré | détectés |
| identité publique : avatar même absent | détecté |
| `publicUsers` ne lit pas l'avatar en base | **non détecté au premier essai** (les utilisateurs simulés ignorent la projection) → test ajouté |
| compteur : une réponse compte ; supprimer une réponse décompte | détectés |
| avatar : toujours l'initiale | **première version invalide** : elle cassait la compilation, ce qui n'est pas une détection par un test. Refaite en version qui compile : détectée par 3 tests |
| barre du haut : avatar sans la carte ; « Mes albums » surligné sur l'album d'un autre | **non détectés au premier essai** → 2 tests ajoutés |
| commentaires : auteur non cliquable ; amis : nom non cliquable | **non détectés au premier essai** → assertions ajoutées. La première est vérifiée sur son seul fichier de test, car le passage complet avait été brouillé par des dépassements de temps |
| Modifier mon profil : bio envoyée inchangée ; cartes sans illustration proposées ; retrait non envoyé ; double envoi ; mauvais identifiant de carte | détectés |
| profil public : bouton d'amitié sur ma page ; titre non mis | détectés |
| album : retour toujours « Mes albums » ; titre non mis ; titre sans le nom de l'application | détectés |
| couverture : compteurs affichés à 0 ; adresse inconnue renvoyée à l'accueil ; Accueil : auteur non cliquable | détectés |

Résultat : 32 bugs sur 32 détectés, après l'ajout de 5 tests.

**Instabilités observées** : un test de recadrage (`images.test.js`) a
échoué une fois puis réussi deux fois de suite, et des tests de la
Recherche ont dépassé leur temps quand la machine était chargée. Rien n'a
été modifié pour eux.

**Vérification navigateur** : 27 vérifications, toutes réussies (détail
dans `compte-rendu/V2.md`, étape 8).

### Étape 8, partie 2 — Refonte du design (29/11/2026)

**Backend** : inchangé, 142 tests (aucune route modifiée).

**Frontend — 34 fichiers, 214 tests** (+14) :

| Fichier | Cas | Attendu | Observé |
|---|---|---|---|
| `theme.service.spec.ts` **(nouveau, 4)** | défaut | sombre, posé sur `<html data-theme>` | ✅ |
| | choix | appliqué, mémorisé, relu au démarrage suivant | ✅ |
| | valeur stockée inconnue ou stockage indisponible | retour au sombre, pas d'erreur | ✅ |
| `tilt.spec.ts` **(nouveau, 5)** | souris | `--rx` / `--ry` selon la position, 8° au plus par défaut | ✅ |
| | `[cvTilt]="12"` | 12° au plus | ✅ |
| | la souris sort | remise à plat (variables retirées) | ✅ |
| | tactile, stylet ; réduction des animations demandée | aucune inclinaison | ✅ |
| `app.spec.ts` (+3) | barre du bas, connecté | Accueil, Albums, Recherche, Amis, Profil → `/users/<mon id>` | ✅ |
| | visiteur | pas de barre du bas | ✅ |
| | menu Apparence | Sombre, Clair, Comme le système ; coche sur le choix actif ; le clic applique et mémorise | ✅ |
| `home-page.spec.ts` (+2) | pièce du moment | la dernière carte, en grande image, vers son album et son collectionneur | ✅ |
| | aucune carte publique | pas de vitrine | ✅ |

**Vérification croisée (15 bugs introduits volontairement, frontend) :**

| Bug introduit | Résultat |
|---|---|
| inclinaison : sens vertical inversé ; acceptée au tactile ; réduction des animations ignorée ; pas de remise à plat ; maximum fixé à 8 | détectés |
| thème : clair par défaut ; choix non mémorisé | détectés |
| barre du bas : « Profil » vers `/profile` ; libellé « Mes albums » non raccourci ; affichée aux visiteurs | détectés |
| menu Apparence : coche sur tous les choix ; clic sans effet | détectés |
| vitrine : dernière carte de la liste au lieu de la plus récente ; miniature au lieu de la grande image ; lien vers la Recherche | détectés |

Résultat : 15 bugs sur 15 détectés dès le premier passage.

**Ce que les tests ne voient pas** : deux défauts visibles seulement sur
les captures (ombre coupée par l'onglet de la Recherche, coche mal placée
dans le menu), corrigés. Le rendu lui-même (cuir, anneaux, couleurs des
deux thèmes) est vérifié sur captures, pas par des tests.

**Vérification navigateur** : 7 vérifications réussies, dans les deux
thèmes, sur écran large et sur mobile (détail dans `compte-rendu/V2.md`).

**Retrait du thème sombre (29/11/2026)** — frontend **33 fichiers, 212
tests** (−4 de `ThemeService`, supprimé ; le test du menu Apparence est
remplacé ; +2 pour le cuir) :

| Fichier | Cas | Attendu | Observé |
|---|---|---|---|
| `app.spec.ts` | thème clair seul | aucun « Apparence », pas de bouton de thème, pas de `data-theme` | ✅ |
| `album-cover.spec.ts` (+1) | couverture | classe `cv-leather` (cuir sombre sur la page claire) | ✅ |
| `album-page.spec.ts` (+1) | bandeau | classe `cv-leather` | ✅ |

Vérification croisée : 4 bugs (couverture sans cuir, bandeau sans cuir,
bouton Apparence revenu, entrée Apparence revenue), **4 détectés**.
Navigateur : 5 vérifications réussies, dont la couleur calculée
(`color-scheme`) de la page et du cuir.

### Check-up final (29/11/2026)

**Backend — 13 fichiers, 147 tests** (+5) ; **frontend — 33 fichiers, 212
tests** (inchangés, après la mise à jour d'Angular en 22.3.0). Build sans
avertissement. `npm audit` : 0 vulnérabilité des deux côtés.

| Fichier | Cas | Attendu | Observé |
|---|---|---|---|
| `config.test.js` **(nouveau, 4)** | secret absent ou vide | refusé (« JWT_SECRET manque ») | ✅ |
| | secret de développement | refusé (il est public) | ✅ |
| | longueur | 31 caractères refusés, 32 acceptés | ✅ |
| | message d'erreur | ne contient jamais la valeur | ✅ |
| `reactions.test.js` (+1, 4 modifiés) | compteurs | `updateOne` reçoit `{ timestamps: false }` (like, retrait, commentaire, suppression) | ✅ |
| | requête réellement construite par Mongoose (collection interceptée) | sans `updatedAt` avec l'option ; avec `updatedAt` sans elle | ✅ |

**Vérification croisée (8 bugs introduits volontairement, backend) :**

| Bug introduit | Résultat |
|---|---|
| secret : absent accepté ; secret de développement accepté ; longueur non contrôlée ; minimum abaissé à 16 ; valeur recopiée dans le message | détectés |
| compteurs : option retirée de l'appel ; option vidée ; option inversée | détectés |

Résultat : 8 bugs sur 8 détectés.

**Vérifications hors tests unitaires :**
- démarrage réel du serveur : refus sans secret, avec le secret de
  développement, avec un secret trop court ; un secret valide passe à
  l'étape suivante ;
- sur Atlas : une mise à jour de compteur avec l'option laisse la date de
  l'album inchangée.

**Vérification navigateur** : parcours complet, 3 comptes et un visiteur,
**27 vérifications réussies** (détail dans `compte-rendu/V2.md`, partie 3).
