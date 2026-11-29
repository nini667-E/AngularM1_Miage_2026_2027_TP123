# Contrat HTTP — Card Vault (V2)

> Contrat de la V2 (mini projet TP4-TP6), mis à jour à chaque étape.
> Le contrat de la V1 (routes `/tracks` de l'application audio) reste
> consultable dans la version taguée `v1.0`.
>
> **01/11/2026 — étape 1** : routes `/tracks` (liste, upload, flux audio,
> suppression) **retirées** avec l'audio.
> **01/11/2026 — étape 2** : routes `/catalog` (catalogue TCGdex) et
> `/albums` ajoutées.
> **01/11/2026 — étape 3** : recherche et détail de cartes, cartes d'un
> album (photo), suppression de carte, images signées ; `PUT /albums/:id`
> peut répondre `409`, `DELETE /albums/:id` supprime aussi les cartes.
> **02/11/2026 — étape 4** : recherche d'utilisateurs, amis et
> invitations (`/users/search`, `/friends`) ; `GET /albums/:id` renvoie
> aussi `owner.relation`.
> **02/11/2026 — étape 5** : partage des albums privés avec des amis
> (`/albums/shared`, `/albums/:id/shares`) ; `Album.sharedCount` ; un album
> privé est visible par les amis destinataires ; retirer un ami arrête les
> partages.
> **02/11/2026 — étape 6** : likes et commentaires (`/albums/:id/reactions`,
> `/albums/:id/likes`, `/albums/:id/comments`, `/comments/:id`) ;
> `Album.likeCount` et `commentCount` ; la suppression d'un album supprime
> aussi ses réactions.
> **02/11/2026 — étape 6 (correction)** : le propriétaire ne commente plus
> son album, il **répond** aux commentaires de ses amis (`parentId`) ;
> `ReactionSummary.canReply`, `Comment.parentId` et `Comment.replies`.
> **11/11/2026 — étape 7** : découverte (`/discover/recent`,
> `/discover/activity`, `/discover/albums`, `/discover/cards`).
> **17/11/2026 — étape 8** : profils (`GET /users/:id`, `GET /users/:id/albums`) ;
> `PUT /users/me` accepte aussi `bio` et `avatarId` ; `User` gagne `bio`
> et `avatar` ; `PublicUser` gagne `avatar` (facultatif).
> **29/11/2026 — check-up** : aucune route ne change. Précision de
> comportement : un like ou un commentaire ne modifie plus `Album.updatedAt`
> (« mis à jour le »), qui ne suit que les modifications de l'album et de
> ses cartes. Le serveur refuse de démarrer sans `JWT_SECRET` valide.

Base : `/api`. Sauf santé, inscription et connexion, envoyer
`Authorization: Bearer <token>` (sinon `401`).

Le backend utilise Mongoose et MongoDB (base `card-vault`).

## Vue d'ensemble

| Méthode | Route | Requête | Réponse principale |
|---|---|---|---|
| GET | `/health` | - | `{ "status": "ok" }` |
| POST | `/auth/register` | `{name,email,password}` | `201 {token,user}` |
| POST | `/auth/login` | `{email,password}` | `200 {token,user}` |
| GET | `/users/me` | JWT | `200 User` |
| PUT | `/users/me` | `{name?, bio?, avatarId?}` + JWT | `200 User` |
| GET | `/users/:id` | JWT | `200 UserProfile` |
| GET | `/users/:id/albums?page=1&limit=12` | JWT | `200 Page<Album>` |
| GET | `/catalog/types` | JWT | `200 string[]` |
| GET | `/catalog/series` | JWT | `200 Serie[]` |
| GET | `/catalog/series/:id/sets` | JWT | `200 Set[]` |
| POST | `/albums` | `AlbumInput` + JWT | `201 Album` |
| GET | `/albums/mine?page=1&limit=12` | JWT | `200 Page<Album>` |
| GET | `/albums/shared?page=1&limit=12` | JWT | `200 Page<SharedAlbum>` |
| GET | `/albums/:id` | JWT | `200 AlbumDetail` |
| PUT | `/albums/:id` | `Partial<AlbumInput>` + JWT | `200 Album` |
| DELETE | `/albums/:id` | JWT | `204` (cartes et photos comprises) |
| GET | `/albums/:id/shares` | JWT | `200 AlbumShare[]` |
| PUT | `/albums/:id/shares` | `{userIds}` + JWT | `200 Album` |
| GET | `/albums/:id/reactions` | JWT | `200 ReactionSummary` |
| PUT | `/albums/:id/likes/me` | JWT | `200 LikeResult` |
| DELETE | `/albums/:id/likes/me` | JWT | `200 LikeResult` |
| DELETE | `/albums/:id/likes/:userId` | JWT (propriétaire) | `204` |
| GET | `/albums/:id/comments?page=1&limit=10` | JWT | `200 Page<Comment>` |
| POST | `/albums/:id/comments` | `{text, parentId?}` + JWT | `201 Comment` |
| DELETE | `/comments/:id` | JWT | `204` |
| GET | `/discover/recent` | JWT | `200 { cards, albums }` |
| GET | `/discover/activity` | JWT | `200 { hasFriends, items }` |
| GET | `/discover/albums?q=&type=&serieId=&setId=&page=` | JWT | `200 Page<AlbumWithOwner>` |
| GET | `/discover/cards?q=&type=&serieId=&setId=&category=&page=` | JWT | `200 Page<DiscoveredCard>` |
| GET | `/catalog/cards?name=&albumId=` | JWT | `200 CardSearchResult[]` |
| GET | `/catalog/cards/:id?albumId=` | JWT | `200 CardDetail` |
| GET | `/albums/:id/cards?page=1&limit=9&category=` | JWT | `200 Page<AlbumCard>` |
| POST | `/albums/:id/cards` | multipart : `photo`, `tcgdexId` (+ `crop`, `rotation` facultatifs) + JWT | `201 AlbumCard` |
| DELETE | `/cards/:id` | JWT | `204` |
| GET | `/images/:cardId/:size?exp=&sig=` | **signature** (pas de JWT) | `200 image/webp` |
| GET | `/users/search?q=` | JWT | `200 UserSearchResult[]` |
| GET | `/friends` | JWT | `200 Friend[]` |
| GET | `/friends/requests` | JWT | `200 { received, sent }` |
| POST | `/friends/requests` | `{userId}` + JWT | `201` (invitation) ou `200` (invitations croisées) `FriendActionResult` |
| POST | `/friends/requests/:userId/accept` | JWT | `200 FriendActionResult` |
| DELETE | `/friends/requests/:userId` | JWT | `204` (refus ou annulation) |
| DELETE | `/friends/:userId` | JWT | `204` |

`Page<T>` contient `items`, `page`, `limit`, `total` et `pages`.

Erreurs courantes : `400` validation, `401` authentification, `403` lien
d'image invalide ou expiré, ou réaction interdite sur un album visible
(étape 6), `404` ressource (ou ressource d'un autre
utilisateur), `409` email déjà utilisé, thème incompatible avec les
cartes, ou invitation impossible (déjà amis, déjà invité), `502` catalogue TCGdex indisponible. Toute erreur renvoie
`{ "message" }`.

## Catalogue (étape 2)

Listes issues de l'API publique TCGdex (en français), interrogée **par le
backend** et gardée en mémoire 24 h. Réservé aux utilisateurs connectés.

| Route | Réponse | Erreurs |
|---|---|---|
| `GET /catalog/types` | `["Combat", "Dragon", "Eau", …]` (11 types) | `401`, `502` |
| `GET /catalog/series` | `[{ id, name, logo }]` ; la série `tcgp` (Pokémon Pocket, cartes numériques) est exclue ; `logo` est une URL `.png` ou `null` | `401`, `502` |
| `GET /catalog/series/:id/sets` | `[{ id, name, logo, cardCount }]` (extensions de la série) | `401`, `404 Série inconnue` (inconnue, Pocket ou identifiant invalide), `502` |

## Albums (étape 2)

```ts
AlbumInput = {
  title: string;              // obligatoire, 1 à 60 caractères (espaces retirés)
  description?: string;       // 500 caractères maximum
  visibility?: 'private' | 'public';   // 'private' par défaut
  theme?: { type?: string; serieId?: string; setId?: string };  // facultatif
}

Album = {
  id, ownerId, title, description, visibility,
  theme: { type: string | null, serie: Ref | null, set: Ref | null },  // Ref = { id, name, logo }
  cardCount,
  likeCount, commentCount,      // étape 6
  sharedCount: number | null,   // étape 5 : nombre d'amis destinataires,
                                // pour le propriétaire seulement (sinon null)
  createdAt, updatedAt          // updatedAt : modification de l'album ou de
                                // ses cartes ; pas les likes ni les
                                // commentaires (29/11/2026)
}

AlbumDetail = Album & { owner: { id, name, relation } }
// relation (02/11/2026, étape 4) : ma relation avec le propriétaire,
// 'self' | 'none' | 'sent' | 'received' | 'friend' (voir « Amis »).
```

**Thème** (validé par le serveur auprès de TCGdex) : `type` doit être un des
11 types ; `serieId` une série existante (hors Pocket) ; `setId` une
extension **de cette série** ; un `setId` sans `serieId` est refusé. Les noms
et logos sont recopiés dans l'album. Sans thème : collection libre.

**Visibilité** : `public` = visible par tous les utilisateurs connectés ;
`private` = visible par le propriétaire **et par les amis avec qui il est
partagé** (étape 5, voir « Partage »).

| Route | Accès | Réponses | Erreurs |
|---|---|---|---|
| `POST /albums` | utilisateur connecté (devient propriétaire, `ownerId` = token) | `201 Album` | `400` (titre absent ou trop long, description trop longue, visibilité invalide, type inconnu, série inconnue, extension sans série ou hors série), `401`, `502` (thème non vérifiable) |
| `GET /albums/mine` | ses propres albums, plus récents d'abord ; `page` ≥ 1, `limit` entre 1 et 48 (défaut 12) | `200 Page<Album>` | `401` |
| `GET /albums/:id` | propriétaire, tout utilisateur si l'album est public, ami destinataire si l'album est privé et partagé avec lui | `200 AlbumDetail` | `401`, `404 Album inconnu` (inexistant, identifiant invalide, ou privé d'un autre : volontairement indiscernables) |
| `PUT /albums/:id` | propriétaire seulement ; seuls les champs envoyés sont modifiés | `200 Album` | `400` (mêmes règles que la création), `401`, `404`, **`409`** (nouveau thème non respecté par des cartes déjà rangées, étape 3), `502` |
| `DELETE /albums/:id` | propriétaire seulement ; supprime aussi ses cartes, leurs photos, ses likes et ses commentaires (étape 6) | `204` | `401`, `404` |

## Cartes (étape 3)

```ts
CardSearchResult = {
  id, name, localId,
  image: string | null,                  // vignette officielle TCGdex (low.webp)
  set: { id, name, logo },
  compatible: boolean,                   // série / extension de l'album
  reason: string | null                  // ex. "Hors de la série Épée et Bouclier"
}

CardDetail = {
  tcgdexId, name, localId,
  category: 'Pokémon' | 'Dresseur' | 'Énergie',
  subCategory: string | null,            // Objet, Supporter… / De base, Spécial
  types: string[],                       // Énergies : déduit du nom si absent
  rarity, set: { id, name, logo }, serie: { id, name },
  officialImage: { small, large },       // TCGdex, ou null
  verdict: { compatible: boolean, reasons: string[] } | null   // si albumId
}

AlbumCard = CardDetail sans verdict + {
  id, albumId, createdAt,
  photo: { thumb: string, full: string } // URL signées /api/images/…
}
```

| Route | Accès | Réponses | Erreurs |
|---|---|---|---|
| `GET /catalog/cards?name=&albumId=` | `name` : 2 caractères minimum ; `albumId` facultatif (propriétaire seulement) | `200` : 20 résultats maximum, cartes Pocket exclues, **cartes compatibles en premier** ; extension de l'album filtrée chez TCGdex, série marquée `compatible` | `400` (moins de 2 caractères), `401`, `404` (album d'un autre), `502` |
| `GET /catalog/cards/:id?albumId=` | idem | `200 CardDetail` (avec `verdict` si `albumId`) | `401`, `404` (carte inconnue ou Pocket, album d'un autre), `502` |
| `GET /albums/:id/cards` | selon `canView` (comme l'album) ; `page` ≥ 1, `limit` 1-36 (défaut 9), `category` facultative (`Pokémon`, `Dresseur`, `Énergie`) ; ordre d'ajout | `200 Page<AlbumCard>` | `400` (catégorie invalide), `401`, `404` |
| `POST /albums/:id/cards` | propriétaire seulement ; multipart `photo` (JPEG, PNG ou WebP, **10 Mo max**) + `tcgdexId` ; doublons autorisés. **Recadrage facultatif (01/11/2026)** : `rotation` = quarts de tour dans le sens horaire (entier 0 à 3, appliqués après le redressement EXIF) ; `crop` = JSON `{"x","y","width","height"}` en pixels entiers de la photo **redressée puis tournée**, entièrement dans l'image, `width` ≥ 100 | `201 AlbumCard` | `400` (photo absente, carte inconnue, **carte hors thème** avec la raison, fichier qui n'est pas une image, photo trop volumineuse, « Recadrage invalide »), `401`, `404`, `502` |
| `DELETE /cards/:id` | propriétaire seulement ; supprime aussi les fichiers | `204` | `401`, `404` |
| `GET /images/:cardId/:size?exp=&sig=` | **sans JWT** : `size` = `thumb` (400 px) ou `full` (1600 px max) ; `sig` = HMAC-SHA256 de `cardId.size.exp` avec le secret du serveur ; `exp` = échéance (fin de l'heure suivante) | `200 image/webp`, `Cache-Control: private, max-age=<jusqu'à l'échéance>` | `403` (signature invalide, modifiée ou expirée), `404` |

**Règle de cohérence** (vérifiée par le serveur à l'ajout) : le **type** de
l'album s'applique aux Pokémon et aux Énergies typées (Dresseurs et
Énergies sans type toujours acceptés) ; la **série** et l'**extension**
s'appliquent à toutes les cartes.

**Photos** : jamais servies telles qu'envoyées. Le serveur vérifie que le
fichier est une image, la redresse, en retire les métadonnées (dont la
position GPS) et en garde deux versions WebP. Si un recadrage est envoyé
(01/11/2026), le serveur découpe l'**original**, en pleine qualité, après
redressement et rotation, avant de créer les deux versions. Les URL signées ne sont
délivrées qu'aux utilisateurs qui peuvent voir l'album ; une URL déjà
délivrée reste valable jusqu'à son échéance (1 à 2 h).

## Amis (étape 4, 02/11/2026)

```ts
PublicUser = { id, name, avatar? }   // jamais l'email d'un autre utilisateur ;
                                     // avatar (étape 8) : URL de la vignette de sa carte, s'il en a une
Relation = 'none' | 'sent' | 'received' | 'friend'   // (+ 'self' sur un album)
UserSearchResult = PublicUser & { relation: Relation }
Friend = { user: PublicUser, since }               // since = date d'acceptation
FriendRequest = { user: PublicUser, createdAt }
FriendActionResult = { user: PublicUser, relation: 'sent' | 'friend' }
```

`sent` : je l'ai invité ; `received` : il m'a invité. Un seul lien par
paire d'utilisateurs (index unique). Une invitation refusée ou annulée et
une amitié retirée sont **supprimées** : l'autre n'est pas prévenu, et
l'un ou l'autre peut réinviter ensuite. Toutes les routes identifient
l'autre utilisateur par son `userId` ; l'utilisateur connecté vient
toujours du token.

| Route | Accès | Réponses | Erreurs |
|---|---|---|---|
| `GET /users/search?q=` | pseudo contenant `q` (insensible à la casse, caractères spéciaux cherchés tels quels), 2 caractères minimum (espaces retirés, 40 au plus), moi exclu ; 20 résultats maximum, par ordre alphabétique | `200 UserSearchResult[]` | `400 Tape au moins 2 caractères`, `401` |
| `GET /friends` | mes amis, par ordre alphabétique | `200 Friend[]` | `401` |
| `GET /friends/requests` | invitations en attente, les plus récentes d'abord | `200 { received: FriendRequest[], sent: FriendRequest[] }` | `401` |
| `POST /friends/requests` | inviter `userId`. **Invitations croisées** : s'il m'avait déjà invité, son invitation est acceptée | `201 { relation: 'sent' }`, ou `200 { relation: 'friend' }` | `400` (s'inviter soi-même), `401`, `404 Utilisateur inconnu` (inexistant ou identifiant invalide), `409` (déjà amis, invitation déjà envoyée, ou invitation simultanée) |
| `POST /friends/requests/:userId/accept` | accepter l'invitation **reçue** de `userId` (seul le destinataire peut accepter) | `200 { relation: 'friend' }` | `401`, `404` (utilisateur ou invitation inconnus) |
| `DELETE /friends/requests/:userId` | refuser l'invitation reçue de `userId`, ou annuler celle que je lui ai envoyée | `204` | `401`, `404 Invitation inconnue` |
| `DELETE /friends/:userId` | retirer `userId` de mes amis (l'un ou l'autre peut le faire) ; **arrête aussi les partages entre les deux, dans les deux sens** (étape 5) | `204` | `401`, `404 Ami inconnu` |

## Partage (étape 5, 02/11/2026)

```ts
AlbumShare = { user: PublicUser, shared: boolean }   // un de mes amis
SharedAlbum = Album & { owner: PublicUser }          // sharedCount = null
```

Un album **privé** peut être partagé avec des **amis** choisis : ils le
voient (fiche, cartes, photos) mais ne peuvent ni le modifier ni le
partager. On **arrête un partage** en retirant l'ami de la liste ; retirer
un ami de ses amis arrête aussi ses partages, et une nouvelle amitié ne les
rétablit pas. La liste est **conservée** si l'album devient public (elle
n'a alors pas d'effet) et reprend effet s'il redevient privé. Un
destinataire ne voit ni la liste ni le nombre des autres destinataires.

| Route | Accès | Réponses | Erreurs |
|---|---|---|---|
| `GET /albums/shared` | albums **privés** partagés avec moi, les plus récemment modifiés d'abord ; `page` ≥ 1, `limit` 1-48 (défaut 12) | `200 Page<SharedAlbum>` | `401` |
| `GET /albums/:id/shares` | propriétaire seulement : **mes amis**, par ordre alphabétique, chacun coché (`shared`) s'il reçoit l'album | `200 AlbumShare[]` | `401`, `404` (album inconnu ou d'un autre, même pour un destinataire) |
| `PUT /albums/:id/shares` | propriétaire seulement ; `userIds` **remplace** la liste (doublons retirés) ; `[]` arrête tous les partages | `200 Album` (avec `sharedCount`) | `400` (`userIds` absent ou pas une liste de chaînes, ou un identifiant qui n'est pas un de mes amis), `401`, `404` |

Une URL de photo déjà délivrée à un destinataire reste valable jusqu'à son
échéance (1 à 2 h) après l'arrêt du partage : limite déjà décrite pour les
images (étape 3).

## Likes et commentaires (étape 6, 02/11/2026)

```ts
ReactionSummary = {
  likeCount, likedByMe: boolean,
  likers: PublicUser[],            // qui aime, plus récents d'abord
  commentCount,
  canLike: boolean,                // ami du propriétaire (pas le propriétaire)
  canComment: boolean,             // ami du propriétaire (pas le propriétaire)
  canReply: boolean,               // propriétaire : répond aux commentaires
  canRemoveLikes: boolean          // propriétaire
}
LikeResult = { likeCount, likedByMe }
Comment = {
  id, albumId, parentId: string | null,    // null : commentaire principal
  author: PublicUser, text, createdAt, canDelete: boolean,
  replies: Comment[]                       // réponses du propriétaire (un niveau)
}
```

**Lire** (résumé, liste des likes, commentaires) : quiconque **voit**
l'album (`canView`). Sur un album public, un visiteur qui n'est pas ami
voit donc tout, en lecture seule.

**Réagir** : aimer et commenter sont réservés aux **amis** du
propriétaire. Le **propriétaire** n'aime pas et ne commente pas son propre
album : il **répond** aux commentaires de ses amis (un seul niveau,
correction du 02/11/2026). Un album invisible répond `404` comme
partout. Un album visible mais une réaction interdite répond `403` :
l'album existe pour l'utilisateur, seule l'action est refusée.

**Supprimer** :
- ses propres réactions, même si l'amitié a pris fin ;
- pour le propriétaire, les likes et commentaires reçus sur ses albums.

Une amitié retirée **conserve** les réactions déjà laissées. Un like est
**unique** par personne et par album (index unique) : aimer deux fois ne
change rien.

| Route | Accès | Réponses | Erreurs |
|---|---|---|---|
| `GET /albums/:id/reactions` | qui voit l'album | `200 ReactionSummary` | `401`, `404` |
| `PUT /albums/:id/likes/me` | ami du propriétaire ; répéter ne change rien | `200 { likeCount, likedByMe: true }` | `401`, `403` (« Tu ne peux pas aimer ton propre album », ou non-ami), `404` |
| `DELETE /albums/:id/likes/me` | qui voit l'album (retirer son like) | `200 { likeCount, likedByMe: false }` | `401`, `404` |
| `DELETE /albums/:id/likes/:userId` | propriétaire seulement | `204` | `401`, `404` (album d'un autre, ou like inconnu) |
| `GET /albums/:id/comments` | qui voit l'album ; **commentaires principaux**, plus récents d'abord, chacun avec ses `replies` (ordre chronologique) ; `page` ≥ 1, `limit` 1-50 (défaut 10) ; `total` = commentaires principaux ; `canDelete` = auteur ou propriétaire de l'album | `200 Page<Comment>` | `401`, `404` |
| `POST /albums/:id/comments` | sans `parentId` : commentaire, **ami** du propriétaire ; avec `parentId` : **réponse**, **propriétaire** seulement, à un commentaire principal de cet album ; `text` 1 à 500 caractères (espaces retirés) | `201 Comment` | `400` (vide, trop long, pas une chaîne), `401`, `403` (propriétaire qui commente : « Tu ne peux pas commenter ton propre album : réponds aux commentaires de tes amis » ; non-ami ; ami qui répond), `404` (album invisible ; `parentId` inconnu, invalide, d'un autre album ou déjà une réponse) |
| `DELETE /comments/:id` | son auteur, ou le propriétaire de l'album ; un commentaire principal **emporte ses réponses** | `204` | `401`, `404` (inexistant, identifiant invalide, ou pas le droit : indiscernables) |

## Découverte (étape 7, 11/11/2026)

```ts
AlbumWithOwner = Album & { owner: PublicUser }
DiscoveredCard = AlbumCard & { album: { id, title }, owner: PublicUser }
ActivityItem = {
  id, type: 'album' | 'cards' | 'comment' | 'like', date,
  actor: PublicUser,                                 // l'ami qui a agi
  album: { id, title, owner: PublicUser },
  cards?: { count, previews: { id, name, thumb }[] }, // 3 vignettes au plus
  comment?: { text, isReply: boolean }               // extrait, 140 caractères au plus
}
```

**Visibilité.** Tout ce que renvoie la découverte respecte la règle de
`GET /albums/:id` : mes albums, les albums publics, et ceux partagés avec
moi. Les « récents » se limitent aux albums **publics**.

| Route | Contenu | Réponses | Erreurs |
|---|---|---|---|
| `GET /discover/recent` | les 12 dernières **cartes** ajoutées dans des albums publics (avec photo signée, album, propriétaire) et les 8 derniers **albums** publics créés | `200 { cards: DiscoveredCard[], albums: AlbumWithOwner[] }` | `401` |
| `GET /discover/activity` | les 30 derniers événements de **mes amis**, du plus récent au plus ancien : album créé, cartes ajoutées (regroupées par album et par jour), commentaire (ou réponse du propriétaire), like ; seulement sur les albums que je peux voir ; calculés à la lecture (aucun journal stocké) | `200 { hasFriends: boolean, items: ActivityItem[] }` (`hasFriends: false` et `items: []` sans ami) | `401` |
| `GET /discover/albums` | albums visibles ; `q` (2 à 60 caractères) cherché dans le titre, la description et le pseudo du propriétaire ; filtres `type`, `serieId`, `setId` ; sans critère : tous les albums visibles ; plus récemment modifiés d'abord ; `page` ≥ 1, `limit` 1-48 (défaut 12) | `200 Page<AlbumWithOwner>` | `400` (texte d'un seul caractère, identifiant de série ou d'extension invalide, type trop long), `401` |
| `GET /discover/cards` | cartes des albums visibles ; `q` = nom de la carte ; filtres `type`, `serieId`, `setId`, `category` (`Pokémon`, `Dresseur`, `Énergie`) ; un texte ou un filtre est **obligatoire** ; plus récentes d'abord ; pagination comme ci-dessus | `200 Page<DiscoveredCard>` | `400` (aucun critère, catégorie inconnue, mêmes règles que ci-dessus), `401` |

**Texte cherché.** La saisie est cherchée telle quelle (aucun caractère
spécial interprété), sans tenir compte de la casse ni des accents :
« energie » trouve « Énergie », « pokemon » trouve « Pokémon ».

## Profils (étape 8, 17/11/2026)

```ts
UserAvatar = { tcgdexId, name, image }   // une carte du catalogue ; image = vignette officielle
User = { id, name, email, bio, avatar: UserAvatar | null, createdAt }   // moi seulement (/users/me)
UserProfile = {
  id, name, bio, avatar: UserAvatar | null, createdAt,
  relation: 'self' | 'none' | 'sent' | 'received' | 'friend',
  stats: { albums, cards, likes, friends }   // albums, cartes, likes : sur ses albums que JE peux voir
}
```

**Compteur de commentaires (17/11/2026).** `Album.commentCount` compte
les **commentaires principaux** seulement, comme « Commentaires (N) » sur
la page de l'album. Une réponse du propriétaire ne le modifie pas.
Supprimer un commentaire supprime ses réponses et retire 1 au compteur.

**Avatar.** C'est une **carte du catalogue TCGdex** choisie par le
collectionneur, sa « carte fétiche ». Le serveur recopie son nom et
l'adresse de son illustration officielle : aucun fichier n'est envoyé ni
stocké. Sans avatar, les pages affichent l'initiale du pseudo.

| Route | Accès | Réponses | Erreurs |
|---|---|---|---|
| `PUT /users/me` | utilisateur du token ; seuls les champs envoyés changent : `name` (2 à 30 caractères), `bio` (300 au plus, `""` pour l'effacer), `avatarId` (identifiant d'une carte TCGdex **avec illustration**, ou `null` pour retirer l'avatar) | `200 User` | `400` (pseudo, bio, carte inconnue ou Pocket, carte sans illustration), `401`, `502` (catalogue injoignable) |
| `GET /users/:id` | utilisateur connecté ; **jamais l'email** ; les chiffres `albums`, `cards` et `likes` portent sur ses albums que je peux voir, `friends` est son nombre d'amis | `200 UserProfile` | `401`, `404 Utilisateur inconnu` (inexistant ou identifiant invalide) |
| `GET /users/:id/albums` | ses albums que je peux voir (publics, partagés avec moi, ou tous si c'est moi), plus récemment modifiés d'abord ; `page` ≥ 1, `limit` 1-48 (défaut 12) | `200 Page<Album>` (`sharedCount` seulement pour le propriétaire) | `401`, `404` (identifiant invalide) |

`/users/me` et `/users/search` restent servis par leurs propres routes,
déclarées avant `/users/:id`.
