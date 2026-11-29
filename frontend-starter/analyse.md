# Analyse du frontend — Card Vault (frontend-starter)

> Généré à partir du code source dans `frontend-starter/src/`. Ce document
> décrit l'architecture Angular **actuelle** et sert de référence technique
> mise à jour au fil des missions (TP1 à TP3), puis des étapes de la V2
> (mini projet **Card Vault**, TP4 à TP6). Pour le backend, voir
> `backend/analyse.md`.
>
> **01/11/2026 — V2, étape 1** : la partie audio de la V1 (page de pistes,
> `TrackService`, lecteur) a été retirée ; sa description détaillée reste
> consultable dans la version taguée `v1.0` de ce fichier.
>
> **02/11/2026 — V2, étape 4** : page Amis, `FriendService`, bouton
> d'amitié réutilisable, badge d'invitations dans la barre du haut (§4.8).
> **02/11/2026 — V2, étape 5** : partage (fenêtre de partage, onglet
> « Partagés avec moi », indications de partage), §4.9.
> **02/11/2026 — V2, étape 6** : likes et commentaires (`ReactionService`,
> `LikeBarComponent`, `AlbumCommentsComponent`), §4.10.
> **11/11/2026 — V2, étape 7** : Accueil et Recherche (`HomePageComponent`,
> `SearchPageComponent`, `DiscoverService`, `CardTileComponent`) ; la page
> d'attente est supprimée, §4.11.
> **17/11/2026 — V2, étape 8** : profils (`UserPageComponent`, « Modifier mon
> profil », `AvatarComponent`), titre de l'onglet (`CardVaultTitleStrategy`),
> page 404, compteurs sur les couvertures, §4.12.

## 1. Vue d'ensemble

Application **Angular 22** en mode **standalone** (pas de `NgModule`),
consommant l'API décrite dans `backend/analyse.md` et `API_CONTRACT.md`.
Depuis la V2 (01/11/2026), l'application s'appelle **Card Vault** : un
réseau de collectionneurs de cartes Pokémon (voir `../REPORT.md`). À
l'étape 3, elle contient l'authentification, le profil, la navigation, les
**albums** (création, thème, visibilité) et les **cartes** (recherche dans
le catalogue, contrôle du thème, photo, classeur 3×3, zoom). Depuis
l'étape 4, elle gère les **amis** (recherche par pseudo, invitations,
badge) et, depuis l'étape 5, le **partage** des albums privés avec des
amis, depuis l'étape 6 les **likes et commentaires**, et depuis l'étape 7
la **découverte** (Accueil : récents et activité des amis ; Recherche
d'albums et de cartes) (voir
§7 "État par rapport aux missions").

### 1.1 Stack technique

| Domaine | Technologie | Rôle |
|---|---|---|
| Framework | Angular 22 (standalone components) | UI, routage, DI |
| Rendu réactif | Signals (`signal`, `computed`, `toSignal` depuis la V2) | État local et partagé |
| Formulaires | Reactive Forms (`FormGroup`, `FormControl`) + `MatFormField`/`matInput` (V2) | Saisie inscription/connexion/profil |
| HTTP | `HttpClient` + intercepteur fonctionnel ; mécanisme XHR forcé par `withXhr()` (TP3, Mission 6, 08/10/2026) | Appels API, ajout du JWT, progression d'upload |
| Routage | `provideRouter`, routes standalone, `CanActivateFn` | Navigation + protection de pages |
| Build/test | Angular CLI 22, Vitest 4 (TP3 : `jsdom` + config `build:development` ajoutés ; V2 étape 3 : 17 fichiers `*.spec.ts` / 84 tests au 01/11/2026 ; `src/test-setup.ts` chargé avant chaque fichier de test, voir §4.5) | `ng serve`, `ng build`, `ng test` |
| Proxy dev | `proxy.conf.json` → `http://localhost:3000` | Évite le CORS en développement (`/api` → backend) |
| Composants UI | Angular Material 22.2.1 + CDK | **V2 (01/11/2026)** : utilisé dans toute l'application — `MatToolbar`, `MatMenu`, `MatCard`, `MatFormField`, `MatButton`, `MatIcon` (police *Material Symbols Outlined*), `MatSnackBar`, `MatDivider` ; étape 2 : `MatDialog`, `MatSelect`, `MatButtonToggle`, `MatChips`, `MatTooltip`, `MatPaginator`, `MatProgressBar` ; étape 3 : `MatStepper`, `MatAutocomplete`, `MatProgressSpinner` ; recadrage : librairie **`ngx-image-cropper`** 9.1.7 (MIT, 01/11/2026). Thème Material 3 **sombre or / bleu nuit** (`material-theme.scss`, palettes générées) + identité visuelle dans `styles.css` (reflet or métallique, couleurs des 11 types) |

### 1.2 Arborescence

```text
frontend-starter/
├── proxy.conf.json                  # /api -> http://localhost:3000
├── src/
│   ├── index.html                   # <base href="/"> (indispensable aux URL /albums/:id) ; police d'icônes avec axe FILL (étape 6)
│   ├── main.ts                      # bootstrap standalone + providers globaux
│   ├── material-theme.scss          # thème Material 3 sombre (or / bleu nuit)
│   ├── _theme-colors.scss           # palettes générées (ng generate @angular/material:theme-color)
│   ├── styles.css                   # identité Card Vault : fond, reflet or, types
│   ├── app/
│   │   ├── routes.ts (+ .spec)      # déclaration des routes + guards
│   │   ├── components/
│   │   │   ├── app/                 # racine : barre MatToolbar + <router-outlet>
│   │   │   ├── login-page/, register-page/, profile-page/
│   │   │   ├── albums-page/         # « Mes albums » : grille de couvertures (étape 2)
│   │   │   ├── album-page/          # page d'un album : en-tête + classeur de cartes (étapes 2-3)
│   │   │   ├── album-form-dialog/   # création / modification d'un album (étape 2)
│   │   │   ├── add-card-dialog/     # ajout d'une carte : MatStepper carte -> photo (étape 3)
│   │   │   ├── card-zoom-dialog/    # zoom : photo + image officielle + infos (étape 3)
│   │   │   ├── home-page/           # Accueil : dernières cartes, nouveaux albums, activité des amis (étape 7)
│   │   │   ├── search-page/         # Recherche : texte + filtres, onglets Albums / Cartes (étape 7)
│   │   │   ├── user-page/           # page publique d'un collectionneur /users/:id (étape 8)
│   │   │   ├── not-found-page/      # « Page introuvable » (étape 8)
│   │   │   ├── friends-page/        # Amis : recherche + onglets amis / reçues / envoyées (étape 4)
│   │   │   ├── share-dialog/        # partage d'un album privé : amis à cocher (étape 5)
│   │   │   ├── like-bar/            # cœur, nombre de likes, « Aimé par » (étape 6)
│   │   │   ├── album-comments/      # fil de commentaires d'un album (étape 6)
│   │   └── shared/
│   │       ├── components/          # album-cover, theme-chips, confirm-dialog, friend-button, card-tile, avatar (réutilisables)
│   │       ├── guards/auth.guard.ts
│   │       ├── interceptors/auth.interceptor.ts
│   │       ├── i18n/french-paginator-intl.ts
│   │       ├── models/              # User, AuthResponse, Page<T>, Album, catalogue, cartes, amis, réactions, découverte
│   │       ├── services/            # AuthService, AlbumService, CatalogService, CardService, FriendService, ReactionService, DiscoverService, UserService (seuls points d'appel HTTP)
│   │       └── utils/               # http-error.ts (serverErrorMessage), card-types.ts (couleur/icône des types)
```

### 1.3 Diagramme de composants et flux général

```mermaid
flowchart LR
    subgraph Angular["Frontend Angular (localhost:4200)"]
        App[AppComponent\nMatToolbar + menus]
        Routes[routes.ts + authGuard]
        Auth[Login / Register / Profile]
        Albums[AlbumsPageComponent\nMes albums]
        Album[AlbumPageComponent]
        Form[AlbumFormDialogComponent]
        Add[AddCardDialogComponent\nMatStepper]
        Zoom[CardZoomDialogComponent]
        CardSvc[CardService]
        Cover[AlbumCover / ThemeChips\n(partagés)]
        AuthSvc[AuthService]
        AlbumSvc[AlbumService]
        CatSvc[CatalogService\nshareReplay]
        Interceptor[authInterceptor]
    end

    subgraph API["Backend Express (proxy /api -> :3000)"]
        Endpoints[/api/auth, /api/users/me,\n/api/albums, /api/catalog,\n/api/cards, /api/images/]
    end

    Routes --> Auth & Albums & Album
    Albums --> Cover
    Albums -- MatDialog --> Form
    Album -- MatDialog --> Form
    Album -- MatDialog --> Add & Zoom
    Add --> CardSvc
    Album --> CardSvc
    Auth --> AuthSvc
    Albums & Album --> AlbumSvc
    Form --> AlbumSvc & CatSvc
    AuthSvc & AlbumSvc & CatSvc & CardSvc --> Interceptor
    Interceptor -- "Authorization: Bearer <token>" --> Endpoints
```

Le flux respecté partout dans le code : **composant → service → HttpClient →
API**. Aucun composant n'injecte `HttpClient` directement — c'est une règle
explicite des sujets de TP, déjà respectée par le starter.

---

## 2. Bootstrap et routage

### 2.1 `main.ts`

```mermaid
flowchart TD
    A[bootstrapApplication AppComponent] --> B[provideRouter routes]
    A --> C["provideHttpClient(withXhr(), withInterceptors([authInterceptor]))"]
    A --> D[provideAnimationsAsync]
    A --> E["MatPaginatorIntl -> FrenchPaginatorIntl"]
```

Tous les appels HTTP de l'application passent donc systématiquement par
`authInterceptor` (configuration globale, pas de config par service).

**`withXhr()` (TP3, Mission 6, 08/10/2026).** Depuis Angular 22,
`provideHttpClient()` envoie les requêtes avec l'API **`fetch`** du
navigateur par défaut (`FetchBackend`). Or `fetch` ne sait pas suivre la
progression d'un **envoi** (seulement d'un téléchargement) : la barre de
progression de l'upload restait bloquée à 0 %. `withXhr()` remet
`XMLHttpRequest` (`HttpXhrBackend`), qui expose `xhr.upload.onprogress`.
Choix global : il s'applique à **toutes** les requêtes de l'app ; vérifié
sans régression (connexion, liste, lecture audio, suppression),
l'intercepteur fonctionnant de la même façon avec les deux mécanismes. Les
avertissements Angular liés à `withXhr()` ne concernent que le rendu
serveur (SSR) et des options non utilisées ici (`keepalive`, `priority`…).
`provideAnimationsAsync()` (ajouté TP2, Mission 3) est nécessaire pour les
interactions Angular Material (ripple, transitions de `mat-dialog`,
etc.) ; sans lui ces composants fonctionnent mais sans retour visuel
d'interaction. `MatPaginatorIntl` est surchargé par `FrenchPaginatorIntl`
(`shared/i18n/french-paginator-intl.ts`) : sans ça, `mat-paginator`
affiche ses textes par défaut en anglais ("Items per page:", "0 of 0"),
incohérent avec le reste de l'app — fourni globalement ici, ce qui le
rend disponible pour les listes paginées de la V2 (albums, recherche).

**`<base href="/">` (V2, étape 2, 01/11/2026).** Absente du starter et de
la V1 : sans conséquence tant que toutes les URL n'avaient qu'un niveau
(`/tracks`). Avec `/albums/:id`, ouvrir directement l'URL (lien partagé, F5)
faisait charger `styles.css` et `main.js` depuis `/albums/` → 404 et page
blanche. Trouvé par le harnais navigateur (second compte ouvrant l'URL d'un
album), ajouté dans `index.html`.

**Icônes (V2, étape 1, 01/11/2026).** `index.html` charge la police
*Material Symbols Outlined*, mais `<mat-icon>` utilise par défaut la classe
`material-icons`. `MAT_ICON_DEFAULT_OPTIONS` (`fontSet:
'material-symbols-outlined'`) aligne les deux : vérifié dans le navigateur
(police calculée « Material Symbols Outlined », icônes de 24 px).

### 2.2 Table des routes (`routes.ts`)

| Path | Composant | Protégée (`authGuard`) |
|---|---|---|
| `''` | `HomePageComponent` (Accueil, étape 7) | oui |
| `/albums` | `AlbumsPageComponent` (Mes albums, étape 2) | oui |
| `/albums/:id` | `AlbumPageComponent` (étape 2) | oui |
| `/search` | `SearchPageComponent` (Recherche, étape 7) | oui |
| `/friends` | `FriendsPageComponent` (Amis, étape 4) | oui |
| `/profile` | `ProfilePageComponent` (Modifier mon profil, étape 8) | oui |
| `/users/:id` | `UserPageComponent` (profil public, étape 8) | oui |
| `/login` | `LoginPageComponent` | non |
| `/register` | `RegisterPageComponent` | non |
| `**` | `NotFoundPageComponent` (« Page introuvable », étape 8 ; avant : renvoi vers `''`) | non |

**Page d'attente commune (V2, étapes 1 à 6).** Une seule
`PlaceholderPageComponent` lisait son titre et sa description dans la
propriété `data` de la route. Les pages Amis (étape 4), puis Accueil et
Recherche (étape 7) l'ont remplacée ; elle a été supprimée le 11/11/2026.

`authGuard` (fonctionnel, `CanActivateFn`) vérifie simplement
`auth.token()` (un Signal) : présent → accès autorisé, absent → redirection
vers `/login` via `router.createUrlTree`. **Ce garde ne vérifie toujours
pas que le token est encore valide côté serveur** au moment de la
navigation — mais depuis Mission 1 (TP1, point 10), `authInterceptor`
détecte a posteriori un token rejeté par le backend (`401` sur une requête
qui en portait un) et nettoie/redirige (voir §3.6 et §7). Les deux
mécanismes sont complémentaires : le guard filtre à l'entrée sur la route,
l'intercepteur rattrape un token qui devient invalide pendant la
navigation (expiration, secret changé côté serveur, etc.).

---

## 3. Authentification (côté frontend)

### 3.1 `AuthService` — état et responsabilités

`AuthService` (`providedIn: 'root'`, donc singleton applicatif) centralise :
- deux Signals exposés : `token` (initialisé depuis `localStorage.getItem('gpc_token')`
  au chargement du service) et `currentUser` (initialisé à `null`, rempli
  uniquement après un appel réussi à `/api/auth/*` ou `/api/users/me`) ;
- les méthodes `login`, `register`, `profile`, `update`, `logout` ;
- la persistance du token dans `localStorage` (clé `gpc_token`) via
  `storeAuthentication()`, appelée en `tap()` après un login/register réussi.

### 3.2 Diagramme de séquence — Connexion

```mermaid
sequenceDiagram
    participant U as Utilisateur
    participant C as LoginPageComponent
    participant S as AuthService
    participant I as authInterceptor
    participant API as Backend /api/auth/login

    U->>C: soumet le formulaire (email, password)
    C->>S: auth.login(email, password)
    S->>I: HttpClient.post('/api/auth/login', {...})
    I->>I: token() actuel = null -> requête inchangée
    I->>API: POST /api/auth/login
    API-->>I: 200 { token, user }
    I-->>S: réponse
    S->>S: tap: storeAuthentication()\n-> localStorage.setItem + token.set + currentUser.set
    S-->>C: next()
    C->>C: router.navigateByUrl('/')
```

En cas d'échec (401), l'`Observable` émet une erreur : `LoginPageComponent`
l'intercepte dans `error: (error) => ...` et affiche `error.error?.message`
(le message JSON renvoyé par le backend) via le Signal `error`.

### 3.3 Diagramme de séquence — Requête protégée (ex. profil)

```mermaid
sequenceDiagram
    participant C as ProfilePageComponent
    participant S as AuthService
    participant I as authInterceptor
    participant API as Backend /api/users/me

    C->>S: auth.profile()
    S->>I: HttpClient.get('/api/users/me')
    I->>S: lit auth.token() (Signal, valeur courante)
    alt token présent
        I->>API: GET /api/users/me\nAuthorization: Bearer <token>
    else token absent
        I->>API: GET /api/users/me (sans header)
    end
    API-->>C: 200 user | 401
    C->>S: tap: currentUser.set(user) (si succès)
```

`authInterceptor` est un **intercepteur fonctionnel** (`HttpInterceptorFn`,
API Angular ≥ 15) : il lit le Signal `token` à chaque requête sortante et
clone la requête avec l'en-tête `Authorization` uniquement s'il existe. Il
s'applique à **toutes** les requêtes HTTP de l'app (y compris login/register,
où le header est simplement absent puisque `token()` vaut `null`). Depuis
Mission 1 (TP1, point 10), il observe aussi la réponse pour détecter un
token rejeté par le backend — détail en §3.6.

### 3.4 Composants d'authentification

| Composant | Formulaire | Champs + validateurs | Comportement |
|---|---|---|---|
| `LoginPageComponent` | `form` (email, password) | `required`, `email` (pas de `minLength` sur le mot de passe : le backend ne vérifie une longueur qu'à l'inscription) | Pré-rempli avec le compte démo ; bouton `[disabled]="form.invalid"` ; messages par champ en `<mat-error>` (V2) ; `submit()` bloque aussi si invalide (`markAllAsTouched()`) avant d'appeler `auth.login()`, redirige vers **`/`** au succès (V2 ; `/tracks` en V1), affiche l'erreur via `serverErrorMessage()` (message de repli si le serveur ne répond pas) |
| `RegisterPageComponent` | `form` (name, email, password) | `required` (+ `email` sur l'email, **+ `minLength(8)`** sur le mot de passe depuis Mission 1 TP1, aligné sur la contrainte du backend) | Bouton `[disabled]="form.invalid"` ; message d'erreur par champ sous `name`/`email`/`password` (`touched \|\| dirty`) ; `submit()` bloque aussi si invalide avant d'appeler `auth.register()`, redirige vers `/profile` au succès |
| `ProfilePageComponent` | `form` (name) | `required` | Chargement automatique au constructeur (`GET /api/users/me` dès l'arrivée sur `/profile`, Mission 1 point 8) ; le bouton "Charger mon profil" du TP1 a été retiré en V2 (redondant) ; `save()` appelle `auth.update()` (`PUT /api/users/me`) et confirme par une `MatSnackBar` (succès ou erreur) |

### 3.5 `AppComponent` — état de connexion global (header)

Depuis Mission 1 (TP1, point 7), `AppComponent` (`components/app/app.ts`)
n'est plus un simple conteneur de layout : il injecte `AuthService` et
`Router` et pilote l'affichage du header en fonction de l'état
d'authentification, pour toutes les pages (`<router-outlet />` étant son
seul contenu variable).

```ts
constructor() {
  if (this.auth.token()) {
    this.auth.profile().subscribe({ error: () => {} });
  }
}

logout(): void {
  this.auth.logout();
  void this.router.navigateByUrl('/login');
}
```

- **Rechargement du profil au démarrage.** `currentUser` n'est pas
  persisté (contrairement à `token`, relu depuis `localStorage`) : il
  repart à `null` à chaque ouverture de l'app. Le constructeur appelle donc
  `auth.profile()` une fois si un token existe déjà, pour que le header
  puisse afficher qui est connecté dès le chargement, y compris après un
  F5. Le `error: () => {}` reste volontairement minimal ici : la gestion
  globale d'un token invalide/expiré (401) est centralisée dans
  `authInterceptor` depuis le point 10 (§3.6), pas dupliquée à cet endroit.
- **Barre du haut (V2, étape 1, 01/11/2026)** — `app.html`, en Angular
  Material :
  - `MatToolbar` collante (`position: sticky`), logo « Card Vault » en
    dégradé or métallique ;
  - **connecté** (`auth.token()`) : liens **Accueil · Mes albums · Recherche · Amis** (« Mes albums » ajouté à l'étape 2)
    (`mat-button` + `routerLinkActive`, lien actif surligné), puis un
    avatar (initiale du pseudo, `computed`) qui ouvre un `MatMenu` : pseudo
    et email, **Mon profil**, **Déconnexion** ;
  - **visiteur** : **Connexion** et **Inscription** uniquement ;
  - **mobile** (< 720 px) : les liens passent dans un menu « burger ».
    Les liens sont définis une seule fois dans `links` et réutilisés par
    la barre et par le menu mobile ;
  - **badge d'invitations (étape 4, 02/11/2026)** : `MatBadge` sur l'icône
    « Amis » (et sur le « burger », avec le nombre dans le menu mobile),
    lu dans le Signal `FriendService.receivedCount`. Il est rechargé à
    chaque `NavigationEnd` (dont la première navigation et celle qui suit
    la connexion), et après chaque action sur les invitations ; aucune
    requête en arrière-plan. Un texte masqué (`.cv-visually-hidden`) donne
    le nombre aux lecteurs d'écran.
- **Déconnexion sans requête réseau.** `logout()` ne fait qu'un nettoyage
  client (`localStorage` + Signals) : un JWT est stateless, le backend ne
  garde aucune trace des tokens émis et n'expose aucune route `logout`
  (absente d'`API_CONTRACT.md`). Un token émis avant déconnexion reste donc
  techniquement valide côté serveur jusqu'à son expiration naturelle — pas
  de révocation possible sans mécanisme supplémentaire (hors scope du TP).

### 3.6 Gestion d'un token invalide/expiré (401) — `authInterceptor`

Depuis Mission 1 (TP1, point 10), `authInterceptor` ne se contente plus
d'ajouter le header `Authorization` : il observe aussi la réponse de
**chaque** requête HTTP de l'app.

```ts
return next(authorizedRequest).pipe(
  catchError((error: HttpErrorResponse) => {
    if (token && error.status === 401) {
      auth.logout();
      void router.navigateByUrl('/login');
    }
    return throwError(() => error);
  }),
);
```

- **Condition `token &&`, volontaire.** Un `401` peut aussi survenir sur
  `/api/auth/login` avec un mauvais mot de passe — une requête qui ne
  portait **aucun** token. Sans cette condition, l'intercepteur
  interférerait avec la gestion d'erreur déjà faite localement par
  `login-page.ts` (affichage du message via le Signal `error`). Seul un
  `401` sur une requête qui **portait** un token déclenche le nettoyage —
  cas où le backend vient de rejeter un token censé être valide
  (expiré, signature invalide, etc.).
- **`throwError(() => error)` en fin de pipe** : l'erreur continue de
  remonter jusqu'au composant appelant, qui garde son propre traitement
  s'il en a un (ex. `console.error` local) — l'intercepteur ajoute un
  comportement global, il ne remplace pas la gestion d'erreur existante.
- **Limite de test à connaître** : `auth.token` ne relit `localStorage`
  qu'une seule fois, à la création du service. Modifier `gpc_token` dans
  `localStorage` en direct (DevTools) ne change donc rien tant que l'app
  n'est pas rechargée — toutes les requêtes continuent d'utiliser
  l'ancien token, valide, en mémoire. Pour tester ce mécanisme, il faut
  recharger la page (F5) après avoir corrompu le token, pour que le Signal
  se ré-hydrate depuis la valeur invalide.

---

## 4. Albums (V2, étape 2) et cartes (V2, étape 3)

### 4.1 Services

| Service | Méthodes → requêtes | Particularité |
|---|---|---|
| `AlbumService` | `mine(page, limit)` → `GET /api/albums/mine` ; `shared(page, limit)` → `GET /api/albums/shared`, `shares(id)` → `GET /api/albums/:id/shares`, `setShares(id, userIds)` → `PUT` (étape 5) ; `get(id)` → `GET /api/albums/:id` ; `create(input)` → `POST /api/albums` ; `update(id, changes)` → `PUT` ; `delete(id)` → `DELETE` | identifiant encodé (`encodeURIComponent`) |
| `CatalogService` | `types()`, `series()`, `sets(serieId)` → `/api/catalog/…` | **une requête par liste et par session** : `shareReplay(1)` + `Map` des Observables par URL. Vérifié dans le navigateur : 5 ouvertures du formulaire, 1 seul appel par liste |
| `CardService` (étape 3) | `search(name, albumId)`, `detail(id, albumId)` → `/api/catalog/cards…` ; `list(albumId, page, 9, category?)` → `/api/albums/:id/cards` ; `add(albumId, tcgdexId, photo)` → multipart, **`reportUploadProgress` + `observe: 'events'`** (le mécanisme du TP3, d'où `withXhr()`) ; `delete(id)` → `/api/cards/:id` | photos affichées par leurs URL signées : pas de Blob comme en V1 |

### 4.2 « Mes albums » (`AlbumsPageComponent`)

Signals `albums`, `page`, `limit` (12), `total`, `loading`, `error`. Grille
CSS `auto-fill` de `AlbumCoverComponent` ; `mat-paginator` affiché seulement
s'il y a plus d'une page. **État vide** dédié (mini classeur 3×3 + bouton
« Créer mon premier album »), jamais affiché en cas d'erreur de chargement
(sinon on laisserait croire que l'utilisateur n'a aucun album). Après une
création : SnackBar, retour à la page 1 (le nouvel album est le plus récent)
et rechargement.

### 4.3 Formulaire (`AlbumFormDialogComponent`, `MatDialog`)

```mermaid
sequenceDiagram
    participant U as Utilisateur
    participant D as AlbumFormDialog
    participant C as CatalogService
    participant A as AlbumService

    U->>D: ouvre (data.album absent = création)
    D->>C: types(), series() (mémoire de session)
    U->>D: choisit une série
    D->>D: setId vidé + désactivé
    D->>C: sets(serieId)
    C-->>D: extensions -> setId réactivé
    U->>D: Créer l'album
    D->>D: toInput() : thème avec les seuls champs choisis
    D->>A: create(input) ou update(id, input)
    alt succès
        A-->>D: album
        D->>D: dialogRef.close(album)
    else erreur (400, 502…)
        A-->>D: HttpErrorResponse
        D->>D: message affiché, fenêtre ouverte, bouton réactivé
    end
```

- Formulaire réactif : `title` (requis, 60 max), `description` (500 max,
  compteurs `mat-hint`), `visibility` (`MatButtonToggle`, phrase
  d'explication qui change selon le choix), `type` (`MatSelect`, pastille de
  couleur), `serieId`, `setId` (logos des extensions dans les options).
- **L'extension dépend de la série** : désactivée sans série, **vidée** à
  chaque changement de série (l'ancienne n'appartient pas à la nouvelle).
  En modification, le formulaire est pré-rempli et l'extension est
  resélectionnée une fois la liste de la série chargée.
- La fenêtre enregistre elle-même et se ferme avec l'album enregistré ;
  taille commune `ALBUM_DIALOG_CONFIG` (`width: 640px, maxWidth: 95vw`).
  Bug trouvé en vérification navigateur : une `min-width` sur le formulaire,
  plus large que la fenêtre, coupait les champs à gauche.

### 4.4 Page d'un album (`AlbumPageComponent`)

- Identifiant lu dans `ActivatedRoute.paramMap` ; **404** (inexistant ou
  privé d'un autre, indiscernables côté backend) → « Album introuvable » ;
  autre erreur → message via `serverErrorMessage()`.
- En-tête teinté par la couleur du type, emblème (logo de l'extension,
  sinon de la série, sinon icône du type), visibilité, propriétaire,
  description, puces du thème.
- `isOwner` (`computed`) : `album.ownerId === auth.currentUser()?.id` →
  boutons **Modifier** (même fenêtre, l'album affiché est mis à jour avec la
  réponse, le propriétaire étant conservé) et **Supprimer**
  (`ConfirmDialogComponent`, puis SnackBar et retour à `/albums`). Ces
  boutons ne sont qu'un confort : c'est le backend qui refuse (`404`) toute
  modification par un autre utilisateur.
- **Classeur** : décrit en §4.6 (étape 3).

### 4.5 Ajout d'une carte (`AddCardDialogComponent`, étape 3)

`MatStepper` **linéaire** en deux étapes :

1. **La carte.** Champ de recherche relié à `MatAutocomplete`. Le flux de
   saisie : `valueChanges` → filtre (on ignore l'objet posé par la sélection
   d'une option) → `debounceTime(300)` (une requête après 300 ms sans frappe,
   pas une par touche) → `distinctUntilChanged` → `switchMap` (une nouvelle
   frappe **annule** la requête précédente encore en cours) → `search()`.
   Moins de 2 caractères : pas de requête. Options : vignette officielle (ou
   icône si TCGdex n'en a pas), nom, extension et numéro ; options
   incompatibles **désactivées et grisées** avec la raison (« Hors de la
   série… »), placées après les compatibles par le serveur. Le choix d'une
   carte charge son détail avec le **verdict du serveur** ; `cardAccepted`
   (`computed`) bloque « Suivant » si la carte est refusée.
2. **La photo.** Bouton Material qui ouvre un `<input type="file">` caché ;
   contrôle du format (JPEG, PNG, WebP) et de la taille (10 Mo) **avant**
   envoi, comme au TP2 ; **recadrage** (voir plus bas) ; envoi avec barre
   de progression ;
   « Traitement de la photo… » à 100 % (sharp travaille encore côté
   serveur). Pendant l'envoi : `disableClose` (Échap ou clic extérieur
   n'interrompent pas l'envoi), garde contre le double clic.

**Recadrage de la photo (01/11/2026).** La photo choisie s'affiche dans
`<image-cropper>` (ngx-image-cropper) avec un **cadre verrouillé au format
carte** (`aspectRatio` 63/88), placé au maximum de la photo : une photo
déjà bien cadrée n'exige aucun geste. Deux boutons-icônes tournent la photo
d'un quart de tour (`canvasRotation`). À chaque changement, le recadreur
émet `imageCropped` ; le composant n'en garde que :
- `imagePosition` (coordonnées du cadre **dans la photo redressée puis
  tournée**), arrondies au pixel dans le signal `crop` ;
- une petite image (240 px de large) pour l'**aperçu** à côté du cadre.

L'image recadrée par le navigateur n'est **pas envoyée** : on envoie la
photo d'origine, `crop` (JSON) et `rotation`, et c'est le serveur qui
découpe l'original en pleine qualité. « Ajouter au classeur » reste
désactivé tant que `crop` est nul (recadreur pas prêt) ; tourner la photo
remet `crop` à nul jusqu'au prochain cadre ; une nouvelle photo remet
rotation et cadre à zéro ; une image que le navigateur ne sait pas lire
affiche « Impossible de lire cette image ».

*Tests* : jsdom ne dessine pas les images, les tests appellent donc la
logique du composant (`onCropped`, `rotate`, `upload`). La librairie crée
une URL d'objet dès son chargement, ce que jsdom ne permet pas :
`src/test-setup.ts` (déclaré dans `angular.json` > `test` > `setupFiles`)
remplace `URL.createObjectURL` / `revokeObjectURL` avant chaque fichier
de test.

**Focus à l'ouverture** : par défaut, `MatDialog` place le focus sur le
premier élément focalisable, ici l'**en-tête du stepper** : la frappe au
clavier était perdue (trouvé par le harnais navigateur, dont la saisie
s'arrêtait à « dra »). Ouverture avec `autoFocus: 'input.card-search'`.

### 4.6 Classeur et zoom (`AlbumPageComponent`, `CardZoomDialogComponent`, étape 3)

- **Classeur** : une page = **9 pochettes** (`pockets`, `computed` : la
  carte ou `null`) ; `mat-paginator` sans choix de taille, affiché au-delà
  de 9 cartes ; filtre `MatButtonToggle` Toutes / Pokémon / Dresseur /
  Énergie (filtre **côté serveur**, puisque la pagination l'est, avec
  retour à la page 1).
- **Une carte** : la photo (`thumb`, `loading="lazy"`) au format
  `aspect-ratio: 63 / 88`, liseré doré, **reflet or au survol** (dégradé
  qui balaie la carte, sans arc-en-ciel, choix de l'étape 1), légère
  élévation ; pastilles de type (couleur + icône) et sous-catégorie ;
  légende avec le nom. **Squelettes animés** (9 pochettes) pendant le
  chargement ; pochettes vides en pointillés.
- **Photo expirée** (URL signée dépassée, page restée ouverte plus d'une
  heure) : `(error)` sur l'image → rechargement de la page du classeur pour
  obtenir de nouvelles URL, **une seule fois** (pas de boucle).
- **Ajout** : la nouvelle carte est rangée à la fin ; la page qui la
  contient est affichée (`ceil(cardCount / 9)`), filtre remis à « Toutes »,
  compteur de l'en-tête mis à jour.
- **Zoom** (`MatDialog`) : photo `full` à côté de l'image officielle
  `high.webp`, informations (catégorie, type, rareté, extension et numéro,
  série, date) ; pour le propriétaire, « Retirer du classeur ». Le zoom ne
  fait que **renvoyer l'intention** (`'delete'`) : confirmation, requête et
  mise à jour sont faites par la page (une seule responsabilité par
  composant).

### 4.7 Composants partagés (`shared/components`)

| Composant | Rôle |
|---|---|
| `AlbumCoverComponent` | couverture façon classeur (cuir teinté par le type, dos, liseré doré), visibilité en icône **et** en texte pour les lecteurs d'écran (étape 5 : « partagé avec N amis » pour le propriétaire, « partagé avec toi » et « par X » avec l'entrée facultative `owner`), nombre de cartes accordé (« Aucune carte », « 1 carte », « N cartes ») ; réutilisée par l'accueil, la recherche et les profils aux étapes suivantes |
| `ThemeChipsComponent` | puces `mat-chip` : type (couleur + icône), série, extension (logo) ; « Collection libre » sans thème |
| `ConfirmDialogComponent` | confirmation générique (`MAT_DIALOG_DATA` : titre, message, libellé), bouton aux couleurs « erreur » du thème |

| `FriendButtonComponent` (étape 4) | bouton d'amitié envers un autre utilisateur selon la relation : « Inviter », « Invitation envoyée », « Accepter » ou « Ami » (rien pour soi-même) ; état local (`linkedSignal` sur l'entrée `relation`), anti double-clic, SnackBar, sortie `changed` ; utilisé dans la recherche de la page Amis et sur la page d'un album |

`utils/card-types.ts` associe chaque type TCGdex (« Électrique »…) à sa
variable de couleur `--cv-type-*` et à une icône Material Symbols, après
suppression des accents (`typeSlug`).

La bibliothèque audio de la V1 (retirée à l'étape 1) est décrite dans la
version taguée `v1.0` de ce fichier.

### 4.8 Amis (`FriendsPageComponent`, `FriendService`, étape 4)

**`FriendService`** : `search(q)` → `GET /api/users/search` ;
`friends()` ; `requests()` (met à jour le Signal `receivedCount` au
passage, d'où le badge toujours juste après un rechargement des listes) ;
`refreshCount()` (rien et 0 sans session) ; `invite(userId)`,
`accept(userId)`, `deleteRequest(userId)` (refus ou annulation),
`remove(userId)`.

**Page Amis** :
- **recherche** : `FormControl` → `debounceTime(300)` →
  `distinctUntilChanged` → `switchMap` (même schéma que l'ajout de carte) ;
  rien sous 2 caractères ; chaque résultat porte un `FriendButtonComponent` ;
- **onglets** `MatTabGroup` : **Amis** (date d'amitié, retrait avec
  `ConfirmDialogComponent`), **Reçues** (Accepter / Refuser), **Envoyées**
  (Annuler), avec leur nombre dans le libellé ;
- après chaque action : SnackBar puis **rechargement des trois listes**
  (`forkJoin`), y compris après une erreur (l'autre utilisateur a pu agir
  entre-temps) ; les boutons de l'utilisateur concerné sont désactivés
  pendant l'action (Signal `busy`, un `Set` d'identifiants) ;
- la relation affichée dans les résultats de recherche est **déduite des
  listes** (`computed`) dès qu'elles sont chargées : accepter une
  invitation dans l'onglet « Reçues » met aussi à jour le bouton du
  résultat de recherche correspondant.

**Page d'album** : `AlbumDetail.owner.relation` (fourni par le backend)
affiche `FriendButtonComponent` dans l'en-tête de l'album d'un autre ;
rien sur ses propres albums (`relation: 'self'`, vérifié même avant que le
profil ne soit rechargé après un F5).

### 4.9 Partage (`ShareDialogComponent`, étape 5)

- **Fenêtre de partage** : ouverte par « Partager » (propriétaire d'un
  album **privé** seulement). Elle charge `shares(id)` (mes amis, cochés
  s'ils reçoivent l'album) dans une `MatSelectionList`. Le Signal
  `selected` (un `Set` d'identifiants) est comparé à l'état chargé
  (`computed changed`) : « Enregistrer » reste inactif tant que rien ne
  change. L'envoi fait `setShares` avec la liste complète ; la fenêtre
  n'est pas fermable pendant l'envoi, garde le message en cas d'erreur, et
  se ferme avec l'album mis à jour (`sharedCount`). Sans ami : message et
  lien vers `/friends`.
- **Page d'album** : `visibility` (`computed`) donne l'icône et le texte de
  l'en-tête : public, privé, « partagé avec N amis » (propriétaire, reconnu
  par `owner.relation === 'self'`), « partagé avec toi » (destinataire).
  Après la fenêtre : `sharedCount` mis à jour et SnackBar (« Album partagé
  avec N amis. » ou « Partage arrêté… »).
- **Mes albums** : `MatTabGroup` à deux onglets. « Partagés avec moi » est
  chargé (`shared()`) **à chaque ouverture de l'onglet**, car un ami a pu
  partager ou arrêter un partage entre-temps ; il a sa propre pagination et
  son état vide.

### 4.10 Likes et commentaires (`LikeBarComponent`, `AlbumCommentsComponent`, étape 6)

**`ReactionService`** :
- `summary(albumId)` → `GET /api/albums/:id/reactions` ;
- `like` / `unlike` → `PUT` / `DELETE …/likes/me` ;
- `removeLike(albumId, userId)` ;
- `comments(albumId, page, 10)`, `addComment`, `deleteComment(id)`.

**Page d'album.** Après l'album, elle charge le résumé des réactions
(Signal `reactions`). Un échec ne bloque pas l'album : la barre de likes
n'apparaît simplement pas. Elle place :
- la **barre de likes** sous l'en-tête, avec l'entrée `summary` et la
  sortie `summaryChange` : l'état reste dans la page ;
- les **commentaires** sous le classeur, avec l'entrée `canComment` venue
  du résumé.

**Barre de likes.**
- **Cœur**, pour les amis seulement :
  - il change tout de suite, puis prend la valeur du serveur ;
  - il revient à l'état d'avant en cas d'erreur, avec la SnackBar du
    message serveur ;
  - un Signal `busy` empêche le double envoi.
- Le **compteur** ouvre un `MatMenu` « Aimé par », où le propriétaire
  peut retirer chaque like reçu.
- **Sans droit de commenter**, un message s'affiche : « Seuls les amis de
  X peuvent aimer et commenter cet album. ».

**Commentaires.**
- **Rôles** : les amis ont le formulaire principal (`canComment`) ; le
  propriétaire a un bouton **« Répondre »** sous chaque commentaire
  (`canReply`), qui ouvre un formulaire de réponse (un seul ouvert à la
  fois : Signal `replyingTo`). Les réponses s'affichent en retrait, avec
  un badge « propriétaire ». Supprimer un commentaire retire aussi ses
  réponses, et supprimer une réponse ne retire qu'elle.
- **Formulaire réactif** (`FormControl`, `required` + `maxLength(500)`) :
  - un texte fait seulement d'espaces ne peut pas être publié (`computed
    canPost`), et un compteur « n / 500 » s'affiche ;
  - le formulaire réagit à l'événement **natif `submit`** : sans
    `[formGroup]`, `ngSubmit` n'est pas émis (piège déjà rencontré au TP2).
- **Liste** : plus récents d'abord. Le bouton supprimer n'apparaît que si
  le serveur indique `canDelete`, et la suppression passe par
  `ConfirmDialogComponent`.
- **« Afficher plus »** demande la page qui suit ce qui est déjà affiché,
  et ignore les commentaires déjà présents (dédoublonnage par
  identifiant). Les ajouts et suppressions décalent les pages, sans
  doublon ni oubli.

### 4.11 Découverte (`HomePageComponent`, `SearchPageComponent`, étape 7)

**`DiscoverService`** :
- `recent()`, `activity()` ;
- `searchAlbums(critères, page)`, `searchCards(critères, page)` : seuls
  les critères renseignés partent dans l'URL ; la catégorie n'est envoyée
  qu'à la recherche de cartes.

**`CardTileComponent`** (partagé) : la photo au format carte, le nom, et
« album · par X », avec un lien vers l'album. Il sert sur l'Accueil et dans
la Recherche.

**Accueil.** Deux chargements indépendants : l'échec de l'un n'empêche pas
l'autre de s'afficher.
- **Dernières cartes** (tuiles) et **Nouveaux albums** (couvertures avec
  « par X »), dans les albums publics.
- **Activité de tes amis** : une phrase par événement, avec un lien vers
  l'album ; vignettes pour les cartes, extrait pour un commentaire.
  `albumOwnerLabel` écrit « ton album », « son album » ou « l'album de X ».
  Sans ami, un message et un lien « Trouver des amis » s'affichent.

**Recherche.**
- **Formulaire** : un `FormGroup` réunit le texte, le type, la série,
  l'extension (désactivée tant qu'aucune série n'est choisie, et vidée si
  la série change) et la catégorie.
- **Déclenchement** : toute modification attend 300 ms
  (`debounceTime`), puis `distinctUntilChanged` relance une recherche
  seulement si les critères ont vraiment changé.
- **Deux onglets**, chacun avec sa page, son total et son état (classe
  `ResultTab`). Une nouvelle recherche **annule** la requête en cours.
  Un seul caractère : rien n'est envoyé (« 2 caractères minimum »).
- **Onglet Albums** : sans critère, il liste tous les albums visibles.
- **Onglet Cartes** : il attend un texte ou un filtre.

### 4.12 Profils et finitions (étape 8)

**`AvatarComponent`** (`app-avatar`) :
- il affiche l'illustration de la carte choisie, recadrée en rond sur le
  haut de la carte, ou l'initiale sur le fond or ;
- la taille passe par la variable CSS `--size` ;
- décoratif (`aria-hidden`) : le pseudo est toujours écrit à côté ;
- il remplace les 6 copies de l'initiale. Les listes reçoivent l'avatar
  via `PublicUser.avatar`.

**`UserPageComponent`** (`/users/:id`) :
- il lit le profil (`UserService.profile`), puis ses albums visibles
  (paginés) ;
- il réagit au changement d'identifiant dans l'URL (`paramMap`), par
  exemple en passant d'un profil à un autre ;
- il affiche le bouton d'amitié, ou « Modifier mon profil » si
  `relation === 'self'` ;
- `404` : « Collectionneur introuvable » ;
- le titre de l'onglet devient le pseudo.

**`ProfilePageComponent`** (Modifier mon profil) :
- le formulaire réactif contient le pseudo (2 à 30 caractères) et la bio
  (300 au plus, avec compteur) ;
- **avatar** : une recherche dans le catalogue (`CardService.search` sans
  album, 300 ms d'attente, `switchMap`), dont les cartes sans illustration
  sont écartées ;
- le Signal `avatarChoice` vaut « inchangé », « nouvelle carte » ou
  « retiré », et alimente l'aperçu ;
- `save()` n'envoie que les champs modifiés (`ProfileChanges`), puis
  `AuthService.update` met à jour `currentUser` : la barre du haut suit.

**Titre de l'onglet** : `CardVaultTitleStrategy` (fournie dans `main.ts`)
ajoute « · Card Vault » au `title` de chaque route. Les pages d'album et
de profil le remplacent par le titre de l'album ou par le pseudo
(`pageTitle()`).

**Finitions** :
- **page 404** pour toute adresse inconnue, même sans être connecté ;
- **compteurs** ♥ et 💬 sur les couvertures quand ils ne sont pas nuls ;
- **pseudos cliquables** vers `/users/:id` ;
- sur l'album d'un autre, retour « Profil de X », affiché une fois l'album
  chargé ;
- « Mes albums » est en correspondance exacte (`exact: true`) : il n'est
  plus surligné sur la page d'un album.


### 4.13 Refonte du design (étape 8, partie 2, 29/11/2026)

> **Mise à jour (29/11/2026)** : le thème sombre a été retiré.
> `ThemeService` et le menu « Apparence » décrits ci-dessous n'existent
> plus ; l'application est toujours claire, et les objets en cuir restent
> sombres grâce à la classe globale `.cv-leather` (§6).

**`ThemeService`** (supprimé, pour mémoire) (`shared/services/theme.service.ts`) :
- un Signal `preference` : `'dark'` (défaut), `'light'` ou `'system'` ;
- un `effect()` pose la valeur sur `<html data-theme>` et la mémorise dans
  `localStorage` (clé `cv_theme`), dans un `try/catch` : si le stockage est
  indisponible, le choix vaut pour la session ;
- au démarrage, une valeur inconnue ou illisible ramène au sombre.

**`TiltDirective`** (`[cvTilt]`, `shared/directives/tilt.ts`) :
- sur `pointermove`, elle calcule la position du pointeur dans l'élément et
  pose deux variables CSS, `--rx` et `--ry` (en degrés, 8 au plus par
  défaut, réglable : `[cvTilt]="12"`) ;
- la feuille de style de l'élément s'en sert dans son `transform` : la
  directive ne touche à aucun style d'affichage ;
- rien pour le tactile ou le stylet (`pointerType`), ni si le système
  demande de réduire les animations ; remise à plat en sortie.
- utilisée par les pochettes du classeur, les tuiles de carte et la vitrine
  de l'Accueil.

**Barre du haut** (`AppComponent`) :
- menu « Apparence » (`menuitemradio`, coche sur le choix actif), dans le
  menu du profil ou en bouton pour un visiteur ;
- sur mobile, `nav.tabbar` en bas de l'écran (Signal calculé `tabs` : les
  liens principaux, « Mes albums » raccourci en « Albums », plus « Profil »
  vers ma page) ; le menu burger a disparu.

**Accueil** : Signal calculé `featured` = la première carte des récents (la
plus récente), affichée en vitrine si elle existe.

**Animations sans code** : `.cv-stagger` (apparition en cascade, rang de
l'élément dans `--i`), transitions entre pages par
`withViewTransitions()` dans `main.ts`, retournement dans le zoom.

---

## 5. Formulaires réactifs — pattern commun

Tous les formulaires suivent le même schéma :

```text
FormGroup/FormControl (typé, nonNullable) --template [formGroup]/formControlName--
  → (ngSubmit) → méthode submit()/save() du composant
  → form.getRawValue() → appel service → .subscribe({next, error})
```

- `nonNullable: true` évite d'avoir `string | null` sur des champs texte
  obligatoires.
- Depuis Mission 1 (TP1, points 1+2) : chaque champ de `login-page` et
  `register-page` affiche son propre message d'erreur (`required`, `email`,
  `minlength`), conditionné par `control.touched || control.dirty` plutôt
  que `touched` seul — ce dernier ne suffisait pas pour un champ pré-rempli
  modifié sans jamais perdre le focus (bug trouvé en test manuel, corrigé).
  Le bouton de soumission est grisé via `[disabled]="form.invalid"`, en plus
  de la garde `if (form.invalid) { markAllAsTouched(); return; }` dans
  `submit()`. L'erreur globale au niveau du formulaire (Signal `error`)
  reste utilisée séparément pour les erreurs renvoyées par le backend
  (ex. `401` au login).

---

## 6. Style, accessibilité, configuration

- **Thème (V2, étape 1, 01/11/2026)** : `material-theme.scss` applique
  `mat.theme()` (Material 3) avec des palettes **générées** par
  `ng generate @angular/material:theme-color` (`_theme-colors.scss`) : or
  `#C9A24D` (principale), bleu `#4A78C2` (accents), neutre bleu nuit
  `#1B2236` (surfaces et menus teintés de bleu, pas de gris). Les palettes
  prédéfinies de Material n'offrent pas de doré (`yellow` est un jaune
  citron). `color-scheme: dark` sur `body` sélectionne la version sombre
  des couleurs `light-dark()` générées par Material. Premier essai
  violet / cyan abandonné (jugé trop générique).
- **Identité** (`styles.css`) : fond bleu nuit avec halos discrets or et
  bleu, variables `--cv-surface`, `--cv-gold` (dégradé or métallique,
  classe `.cv-gold-text`), et **11 variables de couleur de type** (`--cv-type-feu`,
  `--cv-type-eau`…) prêtes pour les badges des étapes 2 et 3. L'ancien
  style « bouton vert » fait maison de la V1 a été supprimé : les boutons
  sont tous des boutons Material.
- **SnackBar** : rendue dans un overlay CDK hors des composants, son style
  (`snack-success` / `snack-error`) est donc global.
- **Accessibilité** : liens et boutons Material focusables au clavier,
  `aria-label` sur les boutons à icône (menu, avatar), icônes décoratives
  en `aria-hidden`, erreurs de formulaire en `<mat-error>` et `role="alert"`.
- `proxy.conf.json` redirige `/api` vers `http://localhost:3000` en
  développement : chemins relatifs (`/api/...`) dans les services, pas de
  problème CORS. Aucun `environment.ts`.
- **Deux thèmes (V2, étape 8, 29/11/2026)** : les couleurs de
  `styles.css` sont des variables `light-dark(clair, sombre)` ;
  `color-scheme` est déduit de `html[data-theme]` (posé par
  `ThemeService`), et Material 3 suit. `color-scheme: dark` n'est plus sur
  `body` mais sur `:root` par défaut. Le cuir (couvertures, bandeau
  d'album) force `color-scheme: dark` : il reste sombre dans les deux
  thèmes. Titres en *Fraunces* (`brand-family` de la typographie
  Material). Animations coupées sous `prefers-reduced-motion`.
- **Thème clair seul (29/11/2026)** : chaque variable n'a plus que sa
  valeur claire, `color-scheme: light` sur `:root`, plus de `data-theme`.
  La classe globale `.cv-leather` (couverture, bandeau d'album) remet
  `color-scheme: dark`, pour que les couleurs Material `light-dark()` des
  boutons et puces posés sur le cuir prennent leur version sombre, et
  redéfinit les teintes d'or (dont le dégradé `--cv-gold`, recalculé sur
  `:root, .cv-leather`).

---

## 7. État actuel par rapport aux missions des TP (repères)

Ce tableau suit, mission par mission, ce qui a été réalisé. Les lignes
TP1 à TP3 décrivent la V1 (tag `v1.0`) ; les fonctionnalités audio qu'elles
mentionnent ont été retirées en V2. Les lignes V2 suivent les étapes du
mini projet.

| Mission | Exigence | État dans le starter |
|---|---|---|
| TP1 · M1 | Formulaires login/register + appels API | ✅ Présent |
| TP1 · M1 | JWT stocké, Signal `currentUser` à jour | ✅ Présent |
| TP1 · M1 | Bouton de déconnexion + nettoyage état | ✅ Fait (Mission 1, point 7) — bouton dans le header (`AppComponent`), redirection vers `/login` après déconnexion |
| TP1 · M1 | Chargement de `/api/users/me` à la demande du profil | ✅ Fait (Mission 1, point 8) — corrigé un faux positif : l'affichage dépendait du Signal `currentUser` déjà rempli par ailleurs (login), sans jamais émettre sa propre requête ; `ProfilePageComponent` appelle désormais `load()` dans son constructeur |
| TP1 · M1 | Gestion d'un 401 → retour `/login` | ✅ Fait (Mission 1, point 10) — `authInterceptor` nettoie l'état et redirige sur un 401 portant un token ; les 401 sans token (login/register) restent gérés localement |
| TP1 · M1 | Messages d'erreur compréhensibles par champ | ✅ Fait (Mission 1, points 1+2) — message par champ, `minLength(8)` sur le mot de passe à l'inscription, bouton désactivé si formulaire invalide |
| TP2 · M2 | Pagination serveur avec Signals (`tracks`,`page`,`total`,`loading`) | ✅ Présent (déjà dans le starter) |
| TP2 · M2 | Signal `error` dédié à la liste, affiché à l'utilisateur | ✅ Fait (Mission 2) — absent du starter, ajouté avec affichage dans `tracks-page.html` |
| TP2 · M2 | Boutons Préc./Suiv. désactivés aux bornes | ✅ Présent (remplacés par `mat-paginator`, AVANCÉ, qui gère ça nativement) |
| TP2 · M2 AVANCÉ | Paginator Angular Material | ✅ Fait — `<mat-paginator>`, Signal `total` ajouté, `pages`/`go()` supprimés ; `FrenchPaginatorIntl` pour l'i18n (textes anglais par défaut, trouvé via le harnais de test Playwright) |
| TP2 · M3 | Validation frontend du fichier (type/taille) avant envoi | ✅ Fait (Mission 3) — mêmes règles que le backend (`ALLOWED_AUDIO_TYPES`, `MAX_FILE_SIZE` dans `tracks-page.ts`), Signal `uploadError` affiché |
| TP2 · M3 | État de chargement + anti double-soumission pendant l'upload | ✅ Fait (Mission 3) — Signal `uploading`, garde `if (!file \|\| uploading())`, bouton désactivé pendant l'envoi |
| TP2 · M3 | Message de succès + affichage des erreurs serveur (upload) | ✅ Fait (Mission 3) — Signal `uploadSuccess`, `uploadError` réutilisé ; bug "Failed to fetch" corrigé (`serverErrorMessage()`, appliqué aussi à `load()`) |
| TP2 · M3 | Affichage du morceau en cours de lecture | ✅ Fait (Mission 3) — Signal `playingTrack` (piste entière), badge + lecteur `<audio>` dans la card de la piste |
| TP2 · M3 | Erreur audio compréhensible | ✅ Fait (Mission 3) — Signal `audioError` (échec HTTP ou décodage natif via `onAudioError()`) ; Signal `playbackFailed` distinct pour ne pas propager l'échec à une piste différente déjà en lecture |
| TP2 · M3 | Révocation de l'`ObjectURL` à la destruction du composant | ✅ Fait (Mission 3) — `TracksPageComponent implements OnDestroy`, révoque `audioUrl()` s'il existe |
| TP2 · M3 | Cards responsives/accessibles avec plus de métadonnées | ✅ Fait (Mission 3) — refonte avec Angular Material (`mat-card`), format/taille/date lisibles |
| Facultatif | Suppression d'une piste (`DELETE /api/tracks/:id`) + confirmation | ✅ Fait — `TrackService.delete()`, confirmation via `MatDialog`, rafraîchissement + nettoyage du lecteur regroupés dans la même implémentation |
| Facultatif | Filtre par titre | ✅ Fait — paramètre `title` sur `GET /api/tracks` (premier changement backend de la session), Signal `titleFilter` |
| TP3 · M5 | Suppression : SnackBar, piste déjà supprimée / pas au propriétaire (404), anti double-clic | ✅ Fait (08/10/2026) — base TP2 + `MatSnackBar` (`notify()`), réaction par statut (204/404/500/0, 401 laissé à l'intercepteur), `afterTrackRemoved()`, garde `openDialogs` dans `confirmDelete()` |
| TP3 · M6 | Progression d'upload (événements HTTP) | ✅ Fait (08/10/2026) — `reportUploadProgress` + `observe: 'events'`, Signal `uploadProgress`, `mat-progress-bar`, 4 états, contrôles désactivés ; `withXhr()` dans `main.ts` (`fetch`, défaut d'Angular 22, ne remonte pas la progression d'envoi) |
| TP3 · M7 | Tests frontend (services, intercepteur, guard, composants) | ✅ 7/7 (08/10/2026) — `AuthService`, `TrackService`, `authInterceptor`, `authGuard`, + `tracks-page.spec.ts` (erreur HTTP affichée, suppression, upload avec progression). Détail : `Tests.md` |
| V2 · Étape 1 | Retrait de l'audio, identité Card Vault, thème sombre, navigation | ✅ Fait (01/11/2026) — pages audio supprimées ; `MatToolbar` + `MatMenu` (+ menu mobile) ; thème Material sombre or / bleu nuit ; connexion/inscription/profil en Material ; pages d'attente Accueil/Recherche/Amis ; 23 tests |
| V2 · Étape 2 | Albums : création, modification, suppression, thème, visibilité | ✅ Fait (01/11/2026) — `AlbumService`, `CatalogService` (mémoire de session), « Mes albums » (couvertures, état vide, pagination), fenêtre de formulaire (extension dépendante de la série), page d'album (404, actions du propriétaire, classeur vide) ; `<base href="/">` ajouté ; 56 tests |
| V2 · Étape 3 | Cartes : recherche TCGdex, contrôle du thème, photo, classeur, zoom | ✅ Fait (01/11/2026) — `CardService` (progression d'envoi), `AddCardDialogComponent` (MatStepper, MatAutocomplete, debounce + switchMap, verdict serveur, contrôle de la photo), classeur 3×3 paginé et filtrable (squelettes, reflet, URL signées, reprise si expirée), zoom ; focus de la fenêtre sur la recherche ; 78 tests |
| V2 · Étape 4 | Amis : inviter, accepter, refuser, annuler, retirer ; badge | ✅ Fait (02/11/2026) — `FriendService` (Signal `receivedCount`), page Amis (recherche debounce + switchMap, onglets, confirmation de retrait), `FriendButtonComponent` réutilisé sur la page d'album, badge `MatBadge` rechargé à chaque navigation ; 110 tests |
| V2 · Étape 5 | Partage d'un album privé avec des amis, arrêt du partage | ✅ Fait (02/11/2026) — `ShareDialogComponent` (`MatSelectionList`, enregistrement de la liste complète), « Partager » et en-tête « partagé avec… » sur la page d'album, onglet « Partagés avec moi » (`MatTabGroup`), couverture avec « par X » ; 125 tests |
| V2 · Étape 6 | Likes et commentaires | ✅ Fait (02/11/2026) — `ReactionService`, `LikeBarComponent` (cœur à affichage immédiat avec retour en arrière, « Aimé par » et retrait par le propriétaire), `AlbumCommentsComponent` (formulaire réactif, compteur 500, « Afficher plus » dédoublonné, suppression confirmée), lecture seule pour un visiteur non ami ; 145 tests |
| V2 · Étape 7 | Découverte : récents, activité des amis, recherche | ✅ Fait (11/11/2026) — `HomePageComponent` (dernières cartes, nouveaux albums, activité en phrases), `SearchPageComponent` (texte et filtres, onglets Albums / Cartes, annulation, pagination), `DiscoverService`, `CardTileComponent` ; page d'attente supprimée ; 173 tests |
| V2 · Étape 8 | Profil et finitions | ✅ Fait (17/11/2026) — page publique `/users/:id`, « Modifier mon profil » (bio, carte-avatar), `AvatarComponent`, pseudos cliquables, retour « Profil de X », titre de l'onglet, page 404, compteurs sur les couvertures ; 200 tests |

---

## 8. Journal des mises à jour de ce document

- **Version initiale** — analyse du starter fourni, avant toute mission.
- **20/09** — Mise à jour après Mission 1 (TP1), points 1+2 : formulaires
  réactifs + validations/messages d'erreur par champ implémentés dans
  `login-page`/`register-page` (§3.4, §5, §7).
- **20/09** — Mise à jour après Mission 1 (TP1), point 7 : bouton de
  déconnexion, affichage de l'utilisateur connecté dans le header et
  rechargement du profil au démarrage, nav conditionnelle selon
  l'authentification (nouveau §3.5, §7).
- **20/09** — Mise à jour après Mission 1 (TP1), points 8+9 : correction
  d'un faux positif sur `ProfilePageComponent` (l'affichage dépendait du
  Signal `currentUser` déjà rempli par le login, sans émettre sa propre
  requête `GET /api/users/me`) — chargement désormais déclenché dans le
  constructeur du composant, à l'arrivée sur `/profile` (§3.4, §7).
- **20/09** — Mise à jour après Mission 1 (TP1), point 10 : `authInterceptor`
  détecte un token rejeté (`401` sur une requête qui en portait un),
  nettoie l'état et redirige vers `/login` (nouveau §3.6, §2.2, §7).
  **Mission 1 (TP1) complète : 10/10 points.**
- **24/09** — Mise à jour après Mission 2 (TP2, branche `TP2`) : la
  pagination serveur était déjà conforme dans le starter ; ajout du Signal
  `error` (absent) sur `TracksPageComponent`, affiché à l'utilisateur en
  cas d'échec de `GET /api/tracks` (§4.2, §7).
- **27/09** — Mise à jour après Mission 3 (TP2), points 1+2 : validation
  frontend du fichier (type/taille, mêmes règles que le backend) et
  Signal `uploadError` ajoutés dans `choose()` (§4.2, §4.4, §7).
- **27/09** — Mise à jour après Mission 3 (TP2), points 3+4 : Signal
  `uploading` ajouté dans `upload()`, garde anti double-soumission
  partagée entre la logique et le bouton (§4.2, §4.4, §7).
- **27/09** — Mise à jour après Mission 3 (TP2), points 5+6 : Signal
  `uploadSuccess` ajouté, `uploadError` réutilisé pour les erreurs
  serveur ; bug "Failed to fetch" corrigé (`serverErrorMessage()`,
  appliqué aussi à `load()`) (§4.2, §4.4, §7).
- **27/09** — Mise à jour après Mission 3 (TP2) : Signal `playingTrack`
  ajouté, badge "En cours de lecture" dans la liste + titre au-dessus du
  lecteur `<audio>` (§4.2, §4.4, §7).
- **27/09** — Mise à jour après Mission 3 (TP2) : Signaux `audioError` et
  `playbackFailed` ajoutés (erreur HTTP vs erreur de décodage natif de
  `<audio>`) ; `uploadSuccess` désormais vidé par `load()`/`play()` en
  plus de `choose()`/`upload()` (§4.2, §4.4, §7).
- **27/09** — Mise à jour après Mission 3 (TP2) : `TracksPageComponent`
  implémente `OnDestroy`, révoque l'`ObjectURL` restante à la
  destruction du composant (§4.4, §7). **10/11 points de la Mission 3
  traités**, seules les cards responsives restent à faire.
- **08/10** — Mise à jour majeure après Mission 3 (TP2), dernier point +
  AVANCÉ + facultatifs : installation d'**Angular Material** (`@angular/material`,
  `@angular/cdk`, `@angular/animations`, `provideAnimationsAsync()`,
  `material-theme.scss` palette verte) ; refonte des cards en `mat-card`
  (§1.1, §2.1, §4.2, §4.4) ; `mat-paginator` remplace le pager fait maison
  (Signal `total` ajouté, `pages`/`go()` supprimés, §4.2, §4.3) ;
  suppression de piste avec confirmation `MatDialog` + rafraîchissement
  (§4.4) ; lecteur `<audio>` déplacé dans la card de la piste plutôt
  qu'un bloc global (§4.4). **Mission 3 (TP2) complète : 11/11 points**,
  AVANCÉ Paginator et 2 améliorations facultatives faits en plus.
- **08/10** — Amélioration facultative "filtre par titre" : paramètre
  `title` ajouté à `GET /api/tracks` côté backend (**premier changement
  backend de la session**, voir `backend/analyse.md`), Signal
  `titleFilter` + `applyFilter()` côté frontend. Bug `ngSubmit` sans
  `FormsModule`/`[formGroup]` trouvé et corrigé (§4.2, §4.4, §7).
- **08/10** — Mise en place d'un harnais de test automatisé (Playwright,
  hors dépôt projet, dans le scratchpad de session) + `curl` pour les
  tests API directs. Bug trouvé dès le premier test : `mat-paginator` en
  anglais par défaut — corrigé avec `FrenchPaginatorIntl`, fourni dans
  `main.ts` (§2.1, §7).
- **08/10** — TP3, Mission 7 : `npm test` rendu fonctionnel (`jsdom`
  manquant, config `build:development` absente), 5 fichiers `*.spec.ts`
  (15 tests) ; `serverErrorMessage`/`formatFileSize`/`formatAudioType`
  exportées depuis `tracks-page.ts` pour être testables isolément. Voir
  `Tests.md` (§1.1, §7).
- **08/10/2026** — TP3, Mission 6 : progression de l'upload
  (`reportUploadProgress` + `observe: 'events'`, Signal `uploadProgress`,
  `mat-progress-bar`, contrôles désactivés, sélecteur vidé après succès) ;
  `withXhr()` ajouté dans `main.ts` après le bug « barre bloquée à 0 % »
  (`fetch` par défaut depuis Angular 22) (§1.1, §2.1, §4.1, §4.2, §4.4, §7).
- **08/10/2026** — TP3, Mission 5 : suppression complétée (`MatSnackBar`
  via `notify()`, réaction par statut 204/404/500/0, `afterTrackRemoved()`,
  garde anti double-fenêtre dans `confirmDelete()`, Signal `deleteError`
  retiré) ; style global `button` : exclusion `.mat-mdc-button-base`
  (§1.1, §4.1, §4.2, §4.4, §7).
- **08/10/2026** — TP3, Mission 7 terminée : `tracks-page.spec.ts`
  (10 tests de composant : erreur HTTP, suppression, upload/progression) ;
  6 fichiers / 25 tests (§1.1, §7).
- **01/11/2026** — V2, étape 1 : retrait de l'audio (section 4 réduite à un
  renvoi vers le tag `v1.0`), identité Card Vault, thème Material sombre,
  barre de navigation `MatToolbar`/`MatMenu`, pages d'attente,
  `serverErrorMessage()` déplacée dans `shared/utils`, police d'icônes
  (`MAT_ICON_DEFAULT_OPTIONS`) (§1, §1.1, §1.2, §1.3, §2.1, §2.2, §3.4,
  §3.5, §4, §6, §7).
- **01/11/2026** — V2, étape 2 : albums (`AlbumService`, `CatalogService`,
  pages « Mes albums » et album, fenêtre de formulaire, composants partagés
  couverture / puces / confirmation, `card-types.ts`), lien « Mes albums »
  dans la barre, `<base href="/">` dans `index.html` (§1, §1.1, §1.2, §1.3,
  §2.1, §2.2, §3.5, §4, §7).
- **01/11/2026** — V2, étape 3 : cartes (`CardService`, fenêtre d'ajout en
  deux étapes, classeur 3×3 avec filtre et pagination, zoom), focus de la
  fenêtre d'ajout sur la recherche (§1, §1.1, §1.2, §1.3, §4.1, §4.4, §4.5,
  §4.6, §7).
- **01/11/2026** — V2, étape 3 (complément) : recadrage au format carte et
  rotation par quarts de tour (`ngx-image-cropper`), `src/test-setup.ts`,
  84 tests (§1, §4.5).
- **02/11/2026** — V2, étape 4 : amis (`FriendService`, page Amis,
  `FriendButtonComponent`, badge d'invitations dans la barre, bouton
  d'amitié sur la page d'album, `.cv-visually-hidden`), 110 tests (§1,
  §1.2, §2.2, §3.5, §4.7, §4.8, §7).
- **02/11/2026** — V2, étape 5 : partage (`ShareDialogComponent`, méthodes
  de partage d'`AlbumService`, `sharedCount`, `SharedAlbum`, `AlbumShare`,
  onglets de « Mes albums », couverture avec `owner`), 125 tests (§1,
  §1.2, §4.1, §4.7, §4.9, §7).
- **02/11/2026** — V2, étape 5 (correction) : `CardZoomData.ownerName`,
  légende « Photo de X » dans l'album d'un autre au lieu de « Ta photo »,
  127 tests (§4.6).
- **02/11/2026** — V2, étape 6 : likes et commentaires (`ReactionService`,
  `LikeBarComponent`, `AlbumCommentsComponent`, Signal `reactions` de la
  page d'album, `likeCount` / `commentCount` sur `Album`), limite de temps
  portée à 15 s pour `album-form-dialog.spec.ts`, 145 tests (§1, §1.2,
  §4.10, §7).
- **02/11/2026** — V2, étape 6 (suite) : police *Material Symbols* chargée
  avec l'axe de remplissage variable (`css2?…FILL…0..1`) au lieu de
  l'adresse `icon?family=`, qui fournit une version figée : le cœur
  « Aimé » restait vide (§1.2).
- **02/11/2026** — V2, étape 6 (correction) : réponses du propriétaire
  (`canReply`, `replies`, formulaire de réponse, badge), 153 tests (§4.10).
- **11/11/2026** — V2, étape 7 : découverte (`HomePageComponent`,
  `SearchPageComponent`, `DiscoverService`, `CardTileComponent`),
  suppression de `PlaceholderPageComponent`, 173 tests (§1, §1.2,
  §2.2, §4.11, §7).
- **17/11/2026** — V2, étape 8 : profils (`UserPageComponent`,
  `ProfilePageComponent` refait, `AvatarComponent`, `UserService`),
  `CardVaultTitleStrategy`, `NotFoundPageComponent`, liens vers les
  profils, compteurs sur les couvertures, « Mes albums » en correspondance
  exacte, 200 tests (§1.2, §2.2, §4.12, §7).
- **29/11/2026** — V2, étape 8 (partie 2) : refonte du design.
  `ThemeService`, `TiltDirective`, barre du bas sur mobile, menu
  Apparence, vitrine de l'Accueil, couleurs en variables `light-dark()`,
  214 tests (§4.13, §6).
- **29/11/2026** — V2, étape 8 (partie 2), suite : thème sombre retiré
  (`ThemeService` et menu Apparence supprimés), classe `.cv-leather`,
  212 tests (§4.13, §6).
- **29/11/2026** — V2, check-up final : Angular (framework, CDK, Material,
  outils de build) passé de 22.1 / 22.2 à **22.3.0** par `ng update`
  (correctif de sécurité de `@angular/router`, qui ne concernait que le
  rendu côté serveur, non utilisé ici ; et de l'outillage de build),
  0 vulnérabilité, 212 tests inchangés.
