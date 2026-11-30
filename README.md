# Card Vault

Réseau social de collectionneurs de **cartes Pokémon** : chacun range les
photos de ses cartes dans des albums présentés comme un classeur, choisit
qui peut les voir, et échange avec ses amis. Version actuelle : **V2**,
livrée le 29/11/2026 (tag `v2.0`)
(mini projet TP4 à TP6), voir [REPORT.md](REPORT.md).

> 🎬 **Vidéo de démonstration** : [voir la vidéo sur Google Drive](https://drive.google.com/file/d/1L-L6Rhws5s1sAb23nwp19acM4Ya9cRji/view?usp=sharing)
> — le réseau social en action (inscription, albums, ajout de cartes, amis,
> partage, likes et commentaires), puis le côté technique (requêtes HTTP,
> JWT, URL signées, logs du serveur).

| Accueil | Album en classeur |
|---|---|
| ![Accueil de Card Vault](compte-rendu/captures/v2-etape8-design-accueil-clair.png) | ![Classeur 3×3 d'un album](compte-rendu/captures/v2-etape8-design-classeur-clair.png) |

## Ce qui rend Card Vault original

- **De vraies photos reliées au catalogue officiel.** Chaque carte associe
  la photo de *ma* carte (recadrée et redressée dans le navigateur) à la
  carte correspondante de l'API [TCGdex](https://tcgdex.dev) : nom,
  catégorie, rareté, extension et image officielle viennent du catalogue.
- **Des albums à thème qui se vérifient.** Un album peut avoir un type
  (Feu, Psy…), une série et une extension : le serveur refuse un Pokémon
  d'un autre type, mais accepte toujours les Dresseurs et les Énergies
  neutres, comme dans un vrai deck.
- **Un classeur, pas une liste.** Pages de 3×3 pochettes avec reflet
  plastique, couvertures en cuir cousu, cartes qui s'inclinent sous la
  souris et se retournent dans le zoom ; animations coupées si le système
  demande de les réduire. Barre de navigation en bas de l'écran sur mobile.
- **Un vrai réseau social, avec des règles de confidentialité.** Albums
  publics ou privés, partage ami par ami et **arrêt du partage** à tout
  moment, likes et commentaires réservés aux amis, fil d'activité des amis
  qui ne montre que ce que je peux voir.
- **Des photos protégées sans JWT dans l'URL.** Les images sont servies par
  des **URL signées qui expirent** (`/api/images/…?exp=…&sig=…`) : une
  balise `<img>` peut les afficher, mais un lien copié ne marche pas
  longtemps. Les photos sont converties en WebP (miniature + grande taille).
- **Une recherche sans casse ni accents**, sur les albums et les cartes, avec
  filtres type / série / extension / catégorie, limitée à ce que
  l'utilisateur a le droit de voir.
- **Testé sérieusement.** 147 tests backend et 212 tests frontend ; pour les
  fonctionnalités sensibles, le code a été volontairement cassé
  (« mutants ») pour vérifier que les tests le détectent
  (voir [Tests.md](Tests.md)).
- **Un usage de l'IA documenté.** Chaque échange avec l'assistant (Claude
  Code) est consigné : prompts recopiés tels quels, plans, erreurs trouvées
  ([RAPPORT_IA_MODELE.md](RAPPORT_IA_MODELE.md)).

La **V1** (TP1 à TP3, tag `v1.0`) était *Guitar Practice Cloud*, une
bibliothèque de pistes audio pour guitaristes ; la V2 en réutilise le socle
(authentification, upload avec progression, composants Material).

- **Frontend** : Angular 22 (composants standalone, Signals, Reactive Forms,
  Angular Material, ngx-image-cropper pour le recadrage des photos) — dossier [`frontend-starter/`](frontend-starter/).
- **Backend** : Node.js, Express 5, Mongoose / MongoDB Atlas, JWT, Multer,
  sharp (photos) — dossier [`backend/`](backend/).
- **Catalogue de cartes** : API publique [TCGdex](https://tcgdex.dev)
  (en français), interrogée par le backend.

Projet réalisé dans le cadre des TP de programmation web (M1 MIAGE
2026-2027), avec l'aide d'un assistant IA (Claude Code), dont l'usage est
documenté en détail.

## Versions

| Version | Contenu | Où la trouver |
|---|---|---|
| **V1** | TP1 à TP3 : authentification, profil, bibliothèque, suppression, progression d'upload, tests automatisés | tag Git `v1.0` |
| **V2** | TP4 à TP6 : **Card Vault**, réseau de collectionneurs de cartes Pokémon (albums en classeur, amis, partage, recherche) — voir [REPORT.md](REPORT.md) | tag Git `v2.0` (29/11/2026), branche `main` |

Sur GitHub, choisir le tag `v1.0` dans le menu des branches pour consulter
ou télécharger la V1 telle qu'elle a été rendue.

## Démarrage rapide

**Prérequis** : Node.js 22 ou plus récent, un compte MongoDB Atlas, Git et
un navigateur récent. La création de la base est décrite dans
[ATLAS_SETUP.md](ATLAS_SETUP.md).

### Backend

Créer un fichier `backend/.env` (il n'est jamais versionné, voir
`backend/.gitignore`) contenant :

```env
MONGODB_URI=mongodb+srv://<utilisateur>:<mot-de-passe>@<cluster>.mongodb.net/card-vault?appName=Cluster0
JWT_SECRET=<une chaîne aléatoire d'au moins 32 caractères>
PORT=3000
```

- `MONGODB_URI` : l'URI fournie par Atlas, avec le nom de la base ajouté
  juste avant le `?` : `card-vault` pour la V2 (la V1 utilisait
  `guitar-practice-cloud`, nom repris dans `ATLAS_SETUP.md`) ;
- `JWT_SECRET` : le secret qui signe les tokens et les URL des photos, à
  garder côté serveur. **Obligatoire** depuis le 29/11/2026 : le serveur
  refuse de démarrer s'il manque, s'il fait moins de 32 caractères ou s'il
  vaut le secret de développement des tests. Pour en générer un :
  `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` ;
- `PORT` : facultatif, `3000` par défaut.

> `ATLAS_SETUP.md` (fourni avec le sujet) indique `cp .env.example .env` :
> ce fichier exemple n'existe pas dans le dépôt, il suffit de créer `.env`
> directement avec le contenu ci-dessus.

Ne jamais publier ce fichier, ni copier un secret dans le code Angular.

```bash
cd backend
npm install
npm start          # http://localhost:3000/api/health -> {"status":"ok"}
```


### Frontend

Dans un autre terminal :

```bash
cd frontend-starter
npm install
npm start          # http://localhost:4200
```

Le proxy de développement (`proxy.conf.json`) redirige `/api` vers le
backend. Compte de démonstration créé automatiquement :
`demo@example.com` / `Demo1234!` (dans la base de la vidéo, ce compte
s'appelle **Ondine** et possède déjà trois albums ; sur une base neuve, il
est vide).

### Tests

```bash
cd frontend-starter && npm test     # tests Vitest
cd frontend-starter && npm run build
cd backend && npm test              # tests node:test, sans MongoDB
```

Détail de ce qui est testé et pourquoi : [Tests.md](Tests.md).

## Méthode de travail

- **Une branche Git par TP** (`TP2`, `TP3`, …), mergée dans `main` à la fin
  du TP. Chaque version livrée reçoit un tag (`v1.0`, puis `v2.0`). Le mini
  projet V2 (TP4-TP6) se fait sur une seule branche, `V2`, découpée en
  étapes.
- **Pour chaque mission** :
  1. l'assistant explique l'objectif, repère les fichiers concernés et
     propose un plan ; **aucun code n'est écrit avant validation** ;
  2. implémentation, puis `npm run build` ;
  3. vérification dans un vrai navigateur (onglet Network, console,
     comportement de l'interface), avec captures d'écran ;
  4. documentation : compte-rendu, rapport IA, et `analyse.md` si le code
     a changé.
- **Tests automatisés** : écrits après l'implémentation d'une
  fonctionnalité, sur demande pour la V1 ; **obligatoires à chaque étape**
  pour la V2 (exigence du sujet). Un test « complet » = tests backend (si
  l'API est touchée) + tests frontend + build + vérification navigateur.
- **Commits et push** : uniquement sur demande explicite.
- **Backend** : non modifié pour les missions obligatoires de la V1 ;
  modifiable pour la V2. Toute route ajoutée ou modifiée est documentée
  dans `API_CONTRACT.md` dans la même modification.

## Carte des documents

### Ce que j'ai fait

| Document | Contenu | Quand le lire |
|---|---|---|
| [compte-rendu/TP1.md](compte-rendu/TP1.md) | Compte-rendu du TP1 : architecture, authentification, profil, gestion du `401` | Pour suivre le TP1 mission par mission |
| [compte-rendu/TP2.md](compte-rendu/TP2.md) | Compte-rendu du TP2 : bibliothèque paginée, upload et lecture audio, cards Material, améliorations facultatives (filtre par titre, suppression) | Pour suivre le TP2 mission par mission |
| [compte-rendu/TP3.md](compte-rendu/TP3.md) | Compte-rendu du TP3 : suppression, progression d'upload, tests automatisés, réponses aux questions orales | Pour suivre le TP3 mission par mission |
| [REPORT.md](REPORT.md) | **V2** — rapport demandé par le sujet : fonctionnalités, interfaces, choix techniques, découpage, résultats des tests | Pour une vue d'ensemble du mini projet |
| [compte-rendu/V2.md](compte-rendu/V2.md) | **V2** — journal détaillé, étape par étape | Pour suivre la V2 en détail |
| [compte-rendu/captures/](compte-rendu/captures/) | Preuves en images, nommées `tpX-missionY-sujet.png` (V1, 46 captures) puis `v2-etapeX-sujet.png` (V2) | Liées depuis chaque compte-rendu |
| [RAPPORT_IA_MODELE.md](RAPPORT_IA_MODELE.md) | Rapport d'usage de l'IA : prompts recopiés tels quels, plans proposés, vérifications, erreurs trouvées ou rejetées, fichiers modifiés, ce que je sais expliquer seul | Pour voir comment l'assistant a été utilisé et contrôlé |
| [Tests.md](Tests.md) | Stratégie de test, inventaire, rapport attendu / observé, vérification que les tests détectent vraiment les bugs | Pour comprendre ce qui est testé et ses limites |

### Comment l'application fonctionne

| Document | Contenu | Quand le lire |
|---|---|---|
| [frontend-starter/analyse.md](frontend-starter/analyse.md) | Analyse technique du frontend : routes, services, intercepteur, guard, état des composants, diagrammes de séquence, état par mission | Pour comprendre le code Angular |
| [backend/analyse.md](backend/analyse.md) | Analyse technique du backend : routes Express, JWT, upload Multer, modèle MongoDB, diagrammes | Pour comprendre l'API |
| [API_CONTRACT.md](API_CONTRACT.md) | Contrat HTTP : routes, authentification, formats échangés, codes d'erreur | Référence pendant le développement |

### Fournis avec le sujet

| Document | Contenu |
|---|---|
| [SUJET_ETUDIANT_TP1.md](SUJET_ETUDIANT_TP1.md), [TP2](SUJET_ETUDIANT_TP2.md), [TP3](SUJET_ETUDIANT_TP3.md), [TP4-6](SUJET_ETUDIANT_TP456.md) | Énoncés des TP (celui des TP4-6 est transcrit depuis le PDF de consignes) |
| [ATLAS_SETUP.md](ATLAS_SETUP.md) | Création de la base MongoDB Atlas |
| [CONSEILS_POUR_UTIISER_ASSISTANT_AI.md](CONSEILS_POUR_UTIISER_ASSISTANT_AI.md) | Bonnes pratiques d'usage d'un assistant IA |
| `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `best-practices.md` dans [backend/](backend/) et [frontend-starter/](frontend-starter/) | Consignes lues par les assistants IA (règles du projet, conventions) |

## Les trois types de documents, à ne pas confondre

| | `analyse.md` (front, back) | `compte-rendu/TPx.md` | `RAPPORT_IA_MODELE.md` |
|---|---|---|---|
| **Nature** | Photo technique **actuelle** du code | Journal **chronologique** du travail | Rapport **d'usage de l'IA** |
| **Contenu** | Architecture, flux, diagrammes | Ce qui a été fait, pourquoi, preuves, réponses au sujet | Prompts, plans, vérifications, erreurs, fichiers modifiés |
| **Mis à jour** | Quand le code change | Au fil de chaque mission | Après chaque échange significatif avec l'IA |

## Conventions

- **Captures** : dans `compte-rendu/captures/`, nommées
  `tpX-missionY-sujet.png`, liées depuis le compte-rendu correspondant.
  Les mots de passe et les JWT sont floutés avant intégration.
- **Dates** : depuis le 08/10/2026, chaque entrée ajoutée dans la
  documentation porte sa date.
- **Secrets** : `backend/.env` n'est jamais versionné ; aucun secret dans
  le code, les captures ou les prompts.
