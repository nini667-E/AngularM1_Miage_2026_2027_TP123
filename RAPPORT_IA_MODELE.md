# Rapport d'usage de l'IA

Pour chaque mission, détailler et fournir des explications concernant : objectif; prompt principal; plan proposé par l'agent; vérifications réalisées par le binôme; erreurs ou propositions rejetées; fichiers effectivement modifiés; preuve de fonctionnement; ce que chaque membre sait maintenant expliquer sans l'agent.

Ce fichier est cumulatif : une section par phase/mission, dans l'ordre chronologique, pour TP1 à TP3.

Assistant utilisé : Claude Code (modèle Claude Sonnet 5, `claude-sonnet-5`). À partir de l'entrée 3.2 (08/10/2026) : Claude Opus 5.5 (`claude-opus-5-5`).

---

## Phase 0 — Mise en place (avant Mission 0 du TP1)

Ce travail préparatoire ne correspond à aucune mission numérotée des sujets ;
il a été fait pour disposer d'une documentation technique fiable et d'une
stratégie de suivi avant d'attaquer le TP1.

### Entrée 0.1 — Analyse technique du backend

**Objectif.** Comprendre l'architecture du backend (Express/Mongoose) avant
toute modification : technologies, authentification, upload de fichiers,
échanges avec MongoDB.

**Prompt principal (recopié tel quel) :**
> Analyse le backend, je veux comprendre l'architecture, les workflows, les
> technologies et modules utilisés, comment est gérée l'authentification,
> comment l'upload des fichiers est gérée, comment les échanges avec la base
> de données sont faits, génère moi des diagrammes et des schémas et met le
> résultat dans backend/analyse.md

**Plan proposé par l'agent.** Lecture intégrale des fichiers du backend
(`src/app.js`, `src/server.js`, `src/models/User.js`, `src/models/Track.js`,
`package.json`, `test/api.test.js`, `.gitignore`, `best-practices.md`,
`CLAUDE.md`), puis rédaction d'un document unique `backend/analyse.md`
structuré en sections (vue d'ensemble, stack, modèle de données,
authentification JWT, upload Multer, gestion des erreurs, démarrage serveur,
points d'attention) avec des diagrammes Mermaid (flowchart, ERD, sequence
diagram) pour chaque flux.

**Vérifications réalisées.** Relecture du contenu généré face au code source
(routes, middlewares, schémas Mongoose) pour confirmer l'exactitude des
diagrammes de séquence (register/login, upload, lecture, suppression) ;
vérification qu'aucun secret réel (`backend/.env` contient une vraie URI
MongoDB Atlas et un vrai `JWT_SECRET`) n'a été recopié dans le document.

**Erreurs ou propositions rejetées.** Aucune : le document a été validé tel
quel ("Ok c'est pas mal"). L'agent a signalé de lui-même, hors du document,
que `backend/.env.example` avait été supprimé (visible dans `git status`) et
devrait être recréé avec des valeurs factices — point à traiter plus tard,
pas une correction du travail demandé.

**Fichiers effectivement modifiés.** Création de `backend/analyse.md`.

**Preuve de fonctionnement.** Le fichier `backend/analyse.md` existe et ses
diagrammes Mermaid s'affichent correctement dans l'aperçu Markdown de
VS Code. _Capture à ajouter :_ `compte-rendu/captures/phase0-analyse-backend.png`.

**Ce que je sais expliquer sans l'agent.** Le flux `route → middleware →
handler → Mongoose → MongoDB` ; pourquoi `app.js` et `server.js` sont
séparés (tests sans port ni Mongo) ; le principe du hook `pre('validate')`
pour le hachage bcrypt ; pourquoi `storedName` et `passwordHash` ont
`select: false` ; le flux d'upload Multer (diskStorage, UUID, filtrage MIME,
nettoyage du fichier orphelin en cas d'échec Mongo) ; pourquoi
`ownerId = req.auth.sub` protège l'accès aux pistes d'un autre utilisateur.

### Entrée 0.2 — Stratégie de documentation + analyse technique du frontend

**Objectif.** Définir comment organiser le travail sur les 3 TP (missions,
preuves, documentation technique) avant de commencer, puis obtenir la même
analyse technique que pour le backend, côté frontend.

**Prompt principal (recopié tel quel) :**
> Ok c'est pas mal. Maintenant je te met un peu dans le contexte. Cette
> application est un sujet de TD pour mes cours de programmation WEB. Le but
> est pour moi de comprendre comment fonctionne l'appli pour ensuite la
> modfier l'améliorer et la personnaliser. Pour ce faire j'ai 3 sujets de TP
> je pense que tu les vois donc en plus des analyses que je te demande je
> vais devoir faire un genre de compte rendu de ce que je fait avec des
> preuves en capture d'écran et en décrivant avec mes mots. Tu vois dans les
> fichiers de TP il y a plusieurs missions tout est fait étape par étape.
> Selon toi ça serait quoi la bonne stratégie à adopter ? Moi je me suis dit
> que je ferais toutes les missions une par une tout en prouvant tout et
> expliquant tout ce que je fait dans un fichier séparé de analyse.md (un
> pour le back un pour le front) et toi tu serais chargé de mettre à jour le
> analyse.md au fur et à mesure. Celui là me permettra d'avoir une analyse de
> haute qualité technique et je la lirais pour bien tout comprendre. Tu
> penses quoi de tout ça ?

**Plan proposé par l'agent.** Lecture des trois sujets (`SUJET_ETUDIANT_TP1
/TP2/TP3.md`) et de `RAPPORT_IA_MODELE.md` pour comprendre les livrables déjà
imposés. Retour avec une évaluation de la stratégie proposée (accord sur le
principe, avec 3 ajustements : ne pas confondre compte-rendu et
`RAPPORT_IA_MODELE.md` déjà exigé par le sujet ; anticiper que
`frontend-starter/analyse.md` évoluera à chaque mission alors que
`backend/analyse.md` restera quasi stable, car les TP ne touchent presque
jamais le backend ; mettre à jour `analyse.md` par mission complétée plutôt
qu'à chaque edit, pour rester une "photo de l'état actuel" et non un
historique). Proposition d'une arborescence
(`backend/analyse.md`, `frontend-starter/analyse.md`,
`compte-rendu/TP1.md`/`TP2.md`/`TP3.md` + `captures/`,
`RAPPORT_IA_MODELE.md`). Question posée à l'utilisateur (choix à faire, pas
une simple confirmation) : par quoi démarrer concrètement — réponse
sélectionnée : "Analyse frontend d'abord". Lecture intégrale du frontend
(`routes.ts`, guard, intercepteur, modèles, services, les 4 composants de
page, `main.ts`, `proxy.conf.json`, `package.json`) puis rédaction de
`frontend-starter/analyse.md` sur le même format que le backend, avec en
plus une section §7 comparant explicitement l'état du code starter à chaque
exigence des missions TP1/TP2/TP3 (✅/⚠️/❌).

**Vérifications réalisées.** Vérification qu'aucun test frontend
(`*.spec.ts`) n'existe déjà avant d'affirmer leur absence dans le document
(recherche `Glob` confirmée : seuls des fichiers de `node_modules`
correspondent). Relecture du tableau §7 face au code réel de
`tracks-page.ts`, `auth.service.ts` et `auth.interceptor.ts` pour ne pas
sur- ou sous-estimer ce qui est déjà implémenté.

**Erreurs ou propositions rejetées.** Aucune proposition rejetée par
l'utilisateur ; la stratégie proposée a été validée et affinée par une
question à choix ("Analyse frontend d'abord" retenu parmi 3 options).

**Fichiers effectivement modifiés.** Création de
`frontend-starter/analyse.md`.

**Preuve de fonctionnement.** Le fichier `frontend-starter/analyse.md`
existe, avec un tableau §7 vérifiable ligne par ligne contre le code source.
_Capture à ajouter :_ `compte-rendu/captures/phase0-analyse-frontend.png`.

**Ce que je sais expliquer sans l'agent.** Pourquoi une URL directe dans
`<audio src>` ne reçoit pas le JWT alors qu'un appel `HttpClient` si
(l'intercepteur ne s'applique qu'aux requêtes passant par `HttpClient`) ;
le rôle des Signals `token`/`currentUser` dans `AuthService` ; le
fonctionnement de `authGuard` (`CanActivateFn`) et sa limite (il ne revalide
pas le token côté serveur) ; ce qui manque réellement dans le starter avant
de commencer le TP1 (bouton de déconnexion non câblé, pas de gestion du
401, pas de tests).

### Entrée 0.3 — Mise en place de l'arborescence de comptes-rendus et de ce rapport

**Objectif.** Créer la structure de suivi documentaire (comptes-rendus par
TP, dossier de captures) et compléter ce rapport IA avec l'historique des
échanges depuis le début, pour respecter le format imposé par le sujet
avant de démarrer la Mission 0 du TP1.

**Prompt principal (recopié tel quel) :**
> Alors deux choses avant de commencer la mission 0, met en place
> l'arborescence et le rapport IA modele comme il se doit, en gros ce qu'on
> a fait jusqu'ici mettre en place une stratégie pour bien gérer le
> développement de l'application recopie les prompts que je t'ai envoyé à
> partir de celui de l'analyse backend et résume les résultats que tu m'as
> renvoyé

**Plan proposé par l'agent.** Création de `compte-rendu/` avec
`captures/.gitkeep`, `README.md` (explique la différence entre `analyse.md`,
`compte-rendu/TPX.md` et `RAPPORT_IA_MODELE.md`, et le rythme de travail
conseillé), puis `TP1.md`/`TP2.md`/`TP3.md` sous forme de squelettes
reprenant mission par mission les listes de vérification et livrables
attendus par les sujets, avec emplacements réservés pour les captures.
Remplissage de ce fichier avec les entrées 0.1, 0.2 et 0.3, en recopiant les
prompts exacts et en résumant fidèlement le travail déjà effectué.

**Vérifications réalisées.** Relecture des trois sujets de TP pour que les
listes de vérification des squelettes `TP1.md`/`TP2.md`/`TP3.md`
correspondent exactement aux missions, questions et livrables demandés (pas
de reformulation qui en changerait le sens).

**Erreurs ou propositions rejetées.** Aucune à ce stade.

**Fichiers effectivement modifiés.** Création de `compte-rendu/README.md`,
`compte-rendu/TP1.md`, `compte-rendu/TP2.md`, `compte-rendu/TP3.md`,
`compte-rendu/captures/.gitkeep` ; mise à jour de `RAPPORT_IA_MODELE.md`
(ce fichier).

**Preuve de fonctionnement.** Arborescence visible dans l'explorateur de
fichiers. _Capture à ajouter :_ `compte-rendu/captures/phase0-arborescence.png`.

**Ce que je sais expliquer sans l'agent.** La différence entre les trois
types de documents (analyse technique stable vs journal chronologique vs
rapport d'usage de l'IA) et pourquoi ils sont séparés plutôt que fusionnés ;
le rythme de travail retenu (implémenter → vérifier → capturer → rédiger →
mettre à jour le rapport IA → demander la mise à jour de `analyse.md` →
mission suivante).

---

## TP1 — Architecture Authentification et Profil

### Entrée 1.0 — Mission 0 : cartographier l'application

**Objectif.** Identifier, sans rien modifier, le composant racine, la
configuration des routes, l'enregistrement de `HttpClient`, les
modèles/services/pages et le mécanisme d'ajout du JWT ; produire un schéma
annoté du flux de connexion ; distinguer les routes publiques des routes
protégées.

**Prompt principal (recopié tel quel) :**
> Ok on peut attaquer la mission 0 maintenant

**Plan proposé par l'agent.** Lecture de `API_CONTRACT.md` pour confirmer
le découpage public/protégé, puis rédaction directe de la Mission 0 dans
`compte-rendu/TP1.md` à partir du code déjà lu lors de l'analyse technique
(`frontend-starter/analyse.md`) : identification précise de chaque élément
demandé avec référence de fichier, et un diagramme de séquence Mermaid
annoté (fichier + méthode à chaque étape) pour le flux "Se connecter".

**Vérifications réalisées.** Relecture de `API_CONTRACT.md` pour vérifier
que la règle "tout est protégé sauf `/health`, `/auth/register`,
`/auth/login`" correspond bien à `canActivate: [authGuard]` posé uniquement
sur les routes `profile` et `tracks` dans `routes.ts`.

**Erreurs ou propositions rejetées.** Aucune.

**Fichiers effectivement modifiés.** `compte-rendu/TP1.md` (section
Mission 0 complétée). Aucun fichier de code source touché (mission de
lecture uniquement, conforme à la consigne "sans modifier le code").

**Preuve de fonctionnement.** Non applicable au sens "test" : la preuve est
la cartographie elle-même, vérifiable ligne par ligne contre le code
(`compte-rendu/TP1.md`, section Mission 0).

**Ce que je sais expliquer sans l'agent.** Le rôle de `<router-outlet />`
dans `AppComponent` ; pourquoi `provideHttpClient(withInterceptors([...]))`
dans `main.ts` suffit à brancher l'intercepteur sur toute l'application sans
configuration par service ; pourquoi seuls `AuthService` et `TrackService`
injectent `HttpClient` ; comment `authInterceptor` lit le Signal `token` et
clone la requête ; pourquoi `/auth/login` et `/auth/register` fonctionnent
sans JWT alors que les autres routes en ont besoin.

### Entrée 1.0bis — Clarification pédagogique sur 3 points de la Mission 0

**Objectif.** Faire réexpliquer, de façon vulgarisée (avec analogies) et
avec les fichiers précis à consulter, trois notions de la Mission 0 mal
comprises à la première lecture : l'enregistrement de `HttpClient`, la
répartition modèles/services/pages, et le mécanisme d'ajout du JWT.

**Prompt principal (recopié tel quel) :**
> J'ai tout relu c'est bien mais y'a quelques concept j'ai pas bien compris,
> tu peux me refaire une petite explication plus ou moins vulgarisée pour
> que je comprenne bien cette partie : - l'enregistrement de `HttpClient` ;
> - les modèles, services et pages ; - le mécanisme qui ajoute le JWT aux
> requêtes protégées. et dit moi dans quels fichiers regarder ( pour ce
> genre d'interactions également met à jour rapport IA )

**Plan proposé par l'agent.** Réponse directe en chat (pas de modification
de `compte-rendu/TP1.md`, qui contient déjà la version technique précise) :
trois analogies successives — le disjoncteur général pour
`provideHttpClient`, le restaurant (menu/serveur/salle) pour
modèles/services/pages, le bureau de tri du courrier pour l'intercepteur —
chacune suivie du ou des fichiers exacts à relire.

**Vérifications réalisées.** Relecture rapide de `main.ts`,
`auth.interceptor.ts` et de la structure `shared/` pour s'assurer que les
analogies collaient exactement au code (aucune simplification qui aurait
rendu l'explication fausse).

**Erreurs ou propositions rejetées.** Aucune.

**Fichiers effectivement modifiés.** `RAPPORT_IA_MODELE.md` (cette entrée).
Aucun autre fichier : demande de clarification orale, pas de nouvelle
production à documenter dans `compte-rendu/TP1.md`.

**Preuve de fonctionnement.** Non applicable (explication, pas de code ni
de test).

**Ce que je sais expliquer sans l'agent.** Pourquoi brancher `HttpClient`
une seule fois au bootstrap suffit pour toute l'app ; pourquoi un composant
ne doit jamais injecter `HttpClient` lui-même (séparation
affichage/logique/état vs forme des données) ; pourquoi l'intercepteur ne
crée pas le token mais se contente de le lire (dans le Signal `token` de
`AuthService`) et de l'attacher à chaque requête sortante.

### Entrée 1.0ter — Clarification : à quoi sert d'attacher (ou non) le token

**Objectif.** Comprendre le "pourquoi" derrière l'attachement conditionnel
du JWT : ce que ça change côté backend, ce qui se passe si le token est
absent, et pourquoi deux routes doivent fonctionner sans token.

**Prompt principal (recopié tel quel) :**
> à quoi ça sert d'attacher le token ou non à la requête ?

**Plan proposé par l'agent.** Réponse directe en chat, appuyée sur du code
concret côté backend (`req.auth.sub` utilisé comme filtre `ownerId` dans
`GET /api/tracks`, middleware `auth` qui renvoie 401) et sur la capture
d'écran déjà produite en Phase 0 (`tp1-prep-terminal-logs.png`, ligne
`GET /api/tracks... -> 401` avant connexion) comme preuve concrète déjà en
main plutôt qu'une nouvelle capture. Explication du problème "œuf et poule"
pour `/auth/login` et `/auth/register`, et de l'intérêt de centraliser
l'ajout du header dans l'intercepteur plutôt que dans chaque service.

**Vérifications réalisées.** Relecture de `backend/src/app.js` (middleware
`auth`, route `GET /api/tracks`) pour citer le code exact plutôt qu'une
reformulation approximative ; relecture de la capture
`tp1-prep-terminal-logs.png` déjà enregistrée pour vérifier que la ligne
`401` citée correspond bien à la réalité observée.

**Erreurs ou propositions rejetées.** Aucune.

**Fichiers effectivement modifiés.** `RAPPORT_IA_MODELE.md` (cette entrée)
uniquement.

**Preuve de fonctionnement.** Réutilisation de la preuve déjà produite en
Phase 0 (`compte-rendu/captures/tp1-prep-terminal-logs.png`), qui montre
concrètement un `401` avant connexion (sans token) suivi d'un accès réussi
après connexion (avec token).

**Ce que je sais expliquer sans l'agent.** Pourquoi le backend ne peut pas
faire confiance à une identité fournie sans preuve ; comment
`req.auth.sub` (extrait du token vérifié) sert de filtre `ownerId` pour
qu'un utilisateur ne voie que ses propres pistes ; pourquoi
`/auth/login`/`/auth/register` doivent rester accessibles sans token ;
pourquoi centraliser l'ajout du header dans un intercepteur plutôt que dans
chaque service évite les oublis.

---

## Mission 1 — Inscription, Connexion et Profil

Travail fait point par point (checklist du sujet), en clarifiant l'objectif
et en ciblant les fichiers **avant** toute modification de code.

### Entrée 1.1 — Point "formulaires réactifs" : cadrage + clarification sur l'effet des validateurs

**Objectif.** Avant de toucher au code, comprendre ce qu'exige le point
"formulaires réactifs pour l'inscription et la connexion" de la Mission 1,
vérifier l'état existant dans le starter, cibler les fichiers concernés, et
comprendre concrètement ce que les validateurs Angular changent (ou pas)
pour l'utilisateur.

**Prompts principaux (recopiés tels quels) :**
> Maintenant commençons la mission 1, on va prendre les points 1 par 1 et
> avant de toucher au code on va s'assurer que j'ai bien compris l'objectif
> et on va cibler les fichiers à modifier, on commence donc avec :
> formulaires réactifs pour l'inscription et la connexion

> attends avant de continuer j'ai une question ces validateurs niveau UI
> qu'est ce que ça va changer ? Que va voir l'utilisateur en focntion des
> situations ?

**Plan proposé par l'agent.** Explication vulgarisée du concept de
Reactive Forms (état en TypeScript vs template-driven), constat que le
point est déjà satisfait tel quel par le starter
(`login-page.ts`/`.html`, `register-page.ts`/`.html`), et identification
d'un écart hors-scope (pas de `Validators.minLength(8)` alors que le
backend exige 8 caractères). Sur la question de suivi : lecture précise du
code existant pour montrer que les `Validators` déclarés ne sont
actuellement lus **nulle part** (ni dans `submit()`, ni dans le template :
pas de `[disabled]`, pas de message par champ), et que ce que
l'utilisateur voit aujourd'hui vient soit de la validation HTML native du
navigateur (`type="email"`, indépendante d'Angular), soit du message
générique renvoyé par le backend après un aller-retour réseau. Comparaison
scénario par scénario (champs vides / email mal formé / mauvais mot de
passe) avant/après le câblage réel des validateurs dans l'UI.

**Vérifications réalisées.** Relecture ligne par ligne de `login-page.ts`
et `login-page.html` pour confirmer l'absence de `form.invalid` dans
`submit()` et l'absence de `[disabled]`/message par champ dans le template,
avant d'affirmer que les validateurs sont actuellement inertes.

**Erreurs ou propositions rejetées.** Aucune ; discussion de cadrage, pas
encore d'implémentation.

**Fichiers effectivement modifiés.** `RAPPORT_IA_MODELE.md` (cette entrée)
uniquement. Aucun fichier de code touché — conformément à la demande de
l'utilisateur de cadrer avant de coder.

**Preuve de fonctionnement.** Non applicable (étape de cadrage/compréhension,
aucun code exécuté).

**Ce que je sais expliquer sans l'agent.** La différence entre un
formulaire réactif et un formulaire template-driven ; pourquoi un
`Validators.required` déclaré sur un `FormControl` ne fait rien tant que
rien ne lit `control.invalid`/`control.errors` ; pourquoi le message que je
voyais avant sur un email mal formé venait du navigateur (`type="email"`)
et pas d'Angular ; pourquoi la validation frontend ne remplacera jamais la
validation backend, seulement l'expérience utilisateur.

### Entrée 1.2 — Plan combiné "formulaires réactifs" + "validations et messages d'erreur"

**Objectif.** Regrouper les points 1 et 2 de la Mission 1 (ajouter des
validateurs sans les exploiter dans l'UI n'a pas de sens en soi), décider
précisément des changements à apporter (validateurs, blocage de l'envoi,
messages par champ) et localiser exactement où, **sans écrire de code**.

**Prompts principaux (recopiés tels quels) :**
> donc là le message d'erreur c'est un truc générique ?
> [capture d'écran : formulaire d'inscription, mot de passe de 4
> caractères, message "Nom, email et mot de passe de 8 caractères requis"]

> D'accord j'ai compris bon du coup on va faire d'une pierre deux coups, on
> va brancher les formulaires réactifs, harmoniser avec le backend
> (validateur à 8 pour le mot de passe) et faire la partie validations et
> messages d'erreur compréhensibles. Pour l'instant ne modifie aucun code,
> on va d'abord décider précisément de ce qu'on va faire niveau UI et code
> et repérer les endroits où il faut ajouter/modifier des choses. Tu peux
> déjà intégrer ces échanges et la capture dans les rapports qui vont bien.

**Plan proposé par l'agent.** Confirmation que la capture illustre
exactement le problème discuté à l'entrée 1.1 (aucune validation cliente,
message backend générique regroupant 4 conditions). Lecture de
`frontend-starter/src/styles.css` pour vérifier l'existant réutilisable
(`.error` déjà stylé, `button:disabled` déjà stylé) avant de proposer un
plan. Rédaction d'un plan verrouillé dans `compte-rendu/TP1.md` : ajout de
`Validators.minLength(8)` sur le mot de passe **du formulaire d'inscription
uniquement** (le login ne l'exige pas côté backend), blocage de l'envoi à
deux niveaux (`[disabled]="form.invalid"` + garde `if (form.invalid)` dans
`submit()`), tableau des messages par champ et type d'erreur, et tableau
des 4 fichiers à modifier avec le changement précis dans chacun. Copie de
la capture fournie (chemin temporaire accessible) vers
`compte-rendu/captures/tp1-register-erreur-generique-avant.png`.

**Vérifications réalisées.** Lecture de `frontend-starter/src/styles.css`
pour confirmer qu'aucune nouvelle classe CSS n'est nécessaire (`.error` et
`button:disabled` déjà présents) avant de l'affirmer dans le plan.
Relecture de la route backend `/auth/login` pour confirmer qu'elle n'impose
aucune longueur de mot de passe (contrairement à `/auth/register`),
justifiant que `minLength(8)` ne soit ajouté que côté inscription.

**Erreurs ou propositions rejetées.** Aucune : plan de cadrage, pas encore
soumis à validation d'implémentation.

**Fichiers effectivement modifiés.** `compte-rendu/captures/tp1-register-erreur-generique-avant.png`
(capture copiée), `compte-rendu/TP1.md` (plan détaillé ajouté),
`RAPPORT_IA_MODELE.md` (cette entrée). **Aucun fichier de code source
touché**, conformément à la consigne explicite de ne rien coder à ce stade.

**Preuve de fonctionnement.** La capture jointe montre l'état "avant"
(message générique, pas de contrôle client) ; elle servira de point de
comparaison avec une capture "après" une fois les points 1 et 2
implémentés.

**Ce que je sais expliquer sans l'agent.** Pourquoi `minLength(8)` n'a de
sens que côté inscription et pas côté connexion ; pourquoi bloquer l'envoi
à deux niveaux (bouton désactivé + garde dans le code) plutôt qu'un seul ;
pourquoi aucune nouvelle règle CSS n'était nécessaire ; la liste exacte des
4 fichiers à modifier et ce qui change dans chacun.

### Entrée 1.3 — Implémentation des points 1+2 : formulaires réactifs et validations/messages d'erreur

**Objectif.** Implémenter exactement le plan verrouillé à l'entrée 1.2
(`Validators.minLength(8)` sur le mot de passe d'inscription, blocage de
l'envoi si formulaire invalide, messages d'erreur par champ), vérifier que
ça compile, puis vérifier le comportement réel dans le navigateur.

**Prompt principal (recopié tel quel) :**
> Ok c'est validé on peut passer à l'implémentation

**Plan proposé par l'agent.** Relecture des 4 fichiers concernés pour
confirmer qu'ils correspondaient toujours à l'état lu lors du plan, puis
application des changements décidés : garde `if (this.form.invalid)` +
`markAllAsTouched()` dans `submit()` de `login-page.ts` et
`register-page.ts` ; ajout de `Validators.minLength(8)` sur le
`FormControl` `password` de `register-page.ts` ; ajout de
`[disabled]="form.invalid"` et de blocs d'erreur par champ (`@if` imbriqués
sur `control.errors?.['...']`) dans `login-page.html` et
`register-page.html`, en réutilisant la classe `.error` déjà existante.
`npm run build` lancé pour valider la syntaxe des templates. Tentative de
vérification visuelle automatisée (agent `run`) : aucun outil de pilotage
navigateur headless disponible dans l'environnement (`chromium-cli`
absent, Playwright non installé) — décision de ne pas installer les
binaires Chromium sans en informer l'utilisateur, et de lui demander de
tester manuellement à la place (il le fait déjà spontanément à chaque
étape).

**Vérifications réalisées.** `npm run build` (succès, avant et après la
correction du bug ci-dessous). Test manuel par l'utilisateur sur `/register`
(conforme au plan du premier coup) et sur `/login` (bug détecté, voir
ci-dessous), avec captures à l'appui.

**Erreurs ou propositions rejetées.** Un bug a été détecté pendant la
vérification manuelle, pas une proposition rejetée : sur `/login`, le
bouton se désactivait bien (`[disabled]="form.invalid"`, réagit
immédiatement à chaque frappe) mais le message d'erreur du champ email
restait invisible tant que l'utilisateur n'avait pas quitté le champ
(condition `.touched`, qui ne se met à jour qu'au blur) — désynchronisation
entre les deux logiques, particulièrement visible sur les champs
pré-remplis du login qu'on peut modifier sans jamais les quitter. Corrigé
en remplaçant `control.touched` par `(control.touched || control.dirty)`
dans les 5 blocs d'erreur des deux templates (`dirty` devient vrai dès la
première frappe qui modifie la valeur, donc se synchronise avec le
grisage du bouton). Le raccourcissement du mot de passe de connexion sans
erreur affichée, lui, n'était **pas** un bug : conforme au plan
(`minLength(8)` volontairement absent du login).

**Fichiers effectivement modifiés.**
`frontend-starter/src/app/components/login-page/login-page.ts`,
`frontend-starter/src/app/components/login-page/login-page.html`,
`frontend-starter/src/app/components/register-page/register-page.ts`,
`frontend-starter/src/app/components/register-page/register-page.html` ;
`compte-rendu/captures/tp1-register-erreur-champ-apres.png` et
`tp1-register-email-password-apres.png` (captures fournies par
l'utilisateur, copiées depuis leur chemin temporaire) ;
`compte-rendu/TP1.md` (cases cochées, section "Implémentation et
vérification" ajoutée) ; `RAPPORT_IA_MODELE.md` (cette entrée).

**Preuve de fonctionnement.** `npm run build` réussi après implémentation
et après correction. Captures fournies par l'utilisateur montrant le
comportement conforme sur `/register` (champ vide → "Email requis" +
bouton grisé ; email mal formé + mot de passe court → deux messages
précis + bouton grisé). Comportement sur `/login` décrit textuellement par
l'utilisateur (pas de capture) avant correction ; à confirmer par une
nouvelle vérification manuelle après correction.

**Ce que je sais expliquer sans l'agent.** Pourquoi `[disabled]="form.invalid"`
et `control.touched` sont deux mécanismes Angular indépendants qui peuvent
se désynchroniser ; la différence entre `dirty` (valeur modifiée) et
`touched` (champ quitté au moins une fois) ; pourquoi utiliser
`(touched || dirty)` résout la désynchronisation sans réintroduire
l'affichage prématuré d'erreurs sur un formulaire vierge (register) ;
pourquoi un mot de passe de connexion raccourci sans devenir vide reste
valide côté client par design.

---

### Entrée 1.4 — Vérification du point 3 (appels register/login) + mise à jour de `analyse.md`

**Objectif.** Vérifier dans l'onglet Network que `/api/auth/register` et
`/api/auth/login` sont bien appelées avec le bon corps et la bonne réponse
(point de vérification, pas de nouveau code), intégrer les captures au
compte-rendu, et mettre à jour `frontend-starter/analyse.md` pour refléter
les changements de code faits aux points 1+2 (Mission 1), qui n'y avaient
pas encore été reportés.

**Prompt principal (recopié tel quel) :**
> oui du coup j'ai fait les captures de la console dans le navigateur et du
> coup j'ai remarqué que les mots de passe et tokens apparaissaient en
> clair dans le navigateur mais c'est normal à ce stade, c'est le point 4
> ça ? [7 captures Network : register/login, Headers/Payload/Response]
>
> ok je veux bien que tu floutes les valeurs sensibles alors intègre au
> compte rendu et on passe au 4 ensuite, et aussi n'oublie pas de mettre à
> jour le analyse.md (back ou front en fonction) lorsqu'on fait des modifs
> dans le code je sais pas si tu l'as fait au points 1 et 2

**Clarification donnée.** Voir un mot de passe/JWT en clair dans l'onglet
Network est normal et attendu à ce stade (c'est le contenu brut de la
requête/réponse HTTP, indépendant du code de l'app) — ce n'est pas le point
4. Le point 4 (« sauvegarde du JWT sans jamais l'afficher dans les logs »)
concerne uniquement d'éventuels `console.log` **dans le code de l'app**, à
vérifier séparément dans `AuthService`. En revanche, le sujet interdit
explicitement de **capturer ou transmettre** un mot de passe/JWT en clair
dans le compte-rendu (section Checkpoint) : les 7 captures fournies en
contenaient (mot de passe en clair dans 2 payloads, JWT en clair dans 2
réponses) et ont donc été floutées avant intégration.

**Ce qui a été fait.**
1. Installation de Pillow (`pip install pillow`, absent de l'environnement)
   pour dessiner les zones de floutage par script Python, avec vérification
   visuelle de chaque capture avant/après (relecture de l'image générée,
   ajustement des coordonnées à deux reprises car les premiers essais
   étaient mal alignés ou trop étroits et laissaient dépasser un fragment
   de la valeur sensible).
2. 7 captures copiées dans `compte-rendu/captures/` sous
   `tp1-mission1-point3-*.png` (4 floutées : réponses register/login
   contenant le token, payloads register/login contenant le mot de passe ;
   3 non modifiées : vues Headers sans donnée sensible).
3. Section "Vérification — Point 3" ajoutée dans `compte-rendu/TP1.md`
   avec les 7 captures et l'explication, case du point 3 cochée.
4. `frontend-starter/analyse.md` mis à jour (§3.4, §5, §7, journal §8)
   pour refléter l'implémentation des points 1+2 de la Mission 1
   (`minLength(8)` sur le mot de passe d'inscription, messages d'erreur par
   champ conditionnés par `touched || dirty`, bouton désactivé si
   formulaire invalide) — ce document n'avait pas encore été touché depuis
   la Phase 0 et décrivait encore l'état du starter avant modification.

**Fichiers effectivement modifiés.**
`frontend-starter/analyse.md` ; `compte-rendu/TP1.md` ; 7 fichiers dans
`compte-rendu/captures/tp1-mission1-point3-*.png` (copiés et, pour 4
d'entre eux, floutés depuis leur chemin temporaire) ; `RAPPORT_IA_MODELE.md`
(cette entrée). Aucun fichier de `backend/` ni de code applicatif
frontend touché — point 3 est une vérification, pas une implémentation.

**Preuve de fonctionnement.** Captures Network fournies par l'utilisateur
montrant `register` → `201 Created` puis `login` → `401 Unauthorized`
(mauvais mot de passe) puis `200 OK` (bons identifiants), avec `token` +
`user` dans les réponses de succès. Chaque capture floutée relue par
l'agent après génération pour confirmer qu'aucune valeur sensible ne
dépassait de la zone masquée avant intégration au compte-rendu.

**Ce que je sais expliquer sans l'agent.** Pourquoi l'onglet Network et les
`console.log` applicatifs sont deux canaux différents (l'un montre le
trafic HTTP brut vu par le navigateur, l'autre ce que le code choisit
explicitement d'afficher) ; pourquoi seul le second est concerné par la
consigne du point 4 ; pourquoi un document d'analyse technique doit être
mis à jour à chaque modification de code pour rester une photo fidèle du
projet, au même titre qu'un compte-rendu de mission.

---

### Entrée 1.5 — Clarification pédagogique sur le point 4 (sauvegarde du JWT sans logs)

**Objectif.** Comprendre ce que recouvre exactement le point 4 avant de le
documenter comme "déjà conforme" dans le compte-rendu.

**Prompt principal (recopié tel quel) :**
> d'accord mais en avant tu peux m'expliquer le point 4 là j'ai pas bien
> compris

**Explication donnée.** Le point 4 regroupe deux exigences distinctes : (1)
la persistance du JWT côté navigateur via deux mécanismes complémentaires —
`localStorage` (survit au rechargement de page, lu une seule fois au
démarrage de l'app pour initialiser le Signal) et le Signal `token`
(mémoire de travail active, relu à chaque requête par `authInterceptor`
pour poser le header `Authorization`) ; (2) une consigne de sécurité
indépendante — ne jamais faire transiter le JWT par un `console.log`, pour
éviter qu'il ne se retrouve visible dans la console ou dans des logs
externes (un JWT volé permet d'usurper l'utilisateur tant qu'il est
valide). Vérification faite : `storeAuthentication()`/`logout()` dans
`AuthService` couvrent le (1), et aucun `console.log` du projet ne touche
au token, ce qui couvre le (2) — le point était donc déjà satisfait par le
starter, sans code à écrire.

**Fichiers effectivement modifiés.** `RAPPORT_IA_MODELE.md` (cette entrée).
Aucun code touché — clarification orale, pas une nouvelle implémentation.

**Ce que je sais expliquer sans l'agent.** La différence entre `localStorage`
(persistance) et un Signal (état réactif consulté en continu par l'app) et
pourquoi les deux sont nécessaires ensemble plutôt qu'un seul des deux ;
pourquoi un JWT ne doit jamais apparaître dans un `console.log`, à la
différence de ce qui est normal de voir dans l'onglet Network (cf. entrée
1.4).

---

### Entrée 1.6 — Point 5 : mise à jour du Signal `currentUser`

**Objectif.** Vérifier que `currentUser` est bien mis à jour à chaque
action qui change l'identité de l'utilisateur connecté (login, register,
profile, update, logout), avant de documenter le point.

**Prompt principal (recopié tel quel) :**
> Parfait on passe au point 5 comme d'habitude explication du point,
> repérage du code et modifications ensuite si nécessaire

**Explication donnée.** `currentUser` est un Signal, donc réactif : tout
template qui le lit se met à jour automatiquement dès qu'il change, sans
code de rafraîchissement manuel. L'enjeu du point est que les 5 actions
pertinentes répercutent bien ce changement.

**Repérage du code.** Quatre `tap()`/affectations dans `AuthService` :
`storeAuthentication()` (`set(response.user)`, appelée par `login()` et
`register()`), `profile()` (`set(user)` après `GET /api/users/me`),
`update()` (`set(user)` après `PUT /api/users/me`), `logout()`
(`set(null)`). `profile-page.html` consomme le Signal via
`@if (auth.currentUser(); as user)`.

**Conclusion.** Les 5 cas sont déjà couverts par le starter — aucune
modification nécessaire, comme pour les points 3 et 4.

**Point de vigilance noté (pas un manquement du point 5) :** après un
rechargement de page, `token` est ré-hydraté depuis `localStorage` mais
`currentUser` repart à `null` tant que `profile()` n'est pas rappelé
explicitement (pas de fetch automatique au démarrage). Sans impact actuel,
à surveiller si un affichage du nom apparaît un jour ailleurs que
`/profile`.

**Fichiers effectivement modifiés.** `compte-rendu/TP1.md` (case cochée,
section "Vérification — Point 5") ; `RAPPORT_IA_MODELE.md` (cette entrée).
Aucun code applicatif touché.

**Ce que je sais expliquer sans l'agent.** Pourquoi un Signal évite un
rafraîchissement manuel des templates ; les 5 points d'entrée qui doivent
mettre à jour l'identité de l'utilisateur connecté et pourquoi les oublier
créerait des incohérences (ex. afficher un ancien nom après modification
du profil) ; pourquoi `token` et `currentUser` ne sont pas ré-hydratés de
la même façon au démarrage de l'app.

---

### Entrée 1.7 — Point 6 : redirection après connexion/inscription réussie

**Objectif.** Vérifier que la redirection post-succès est bien câblée après
login et register, et clarifier si une modification UI était nécessaire.

**Prompt principal (recopié tel quel) :**
> ok on passe au point 6 si j'ai bien compris on doit vérifier que la
> redirection se fait bien après une connexion ou une inscription réussie ?
> on doit aussi changer quelque chose niveau UI ?

**Repérage du code.** `login-page.ts` et `register-page.ts` redirigent
tous deux dans le callback `next` de `subscribe()` (donc uniquement en cas
de succès) : `router.navigateByUrl('/tracks')` après login,
`router.navigateByUrl('/profile')` après register.

**Conclusion.** Point déjà satisfait par le starter — aucune modification
de code ni d'UI nécessaire, contrairement à ce que l'utilisateur imaginait
possible. Vérification faite par lecture de code (pas de requête réseau
associée à ce comportement client-side, donc pas de capture Network
pertinente pour ce point contrairement au point 3).

**Fichiers effectivement modifiés.** `compte-rendu/TP1.md` (case cochée,
section "Vérification — Point 6") ; `RAPPORT_IA_MODELE.md` (cette entrée).
Aucun code applicatif touché.

**Ce que je sais expliquer sans l'agent.** Pourquoi la redirection est
placée dans le callback `next` et pas ailleurs (elle ne doit se déclencher
qu'en cas de succès réel de la requête, jamais sur une erreur 400/401) ; la
différence entre un point de vérification (lecture de code, comportement
déjà présent) et un point d'implémentation (comme les points 1+2).

---

### Entrée 1.8 — Point 7 : bouton de déconnexion, puis 3 ajustements UI suite au test manuel

**Objectif.** Ajouter un déclencheur UI pour `AuthService.logout()` (déjà
existant et fonctionnel), avec cadrage préalable des fichiers avant
codage, comme pour les points 1+2.

**Prompt principal du cadrage (recopié tel quel) :**
> oui on passe au point 7, avant de changer quoi que ce soit repérons le
> code à modifier/ajouter

**Plan validé avant implémentation.** `app.ts` : injection d'`AuthService`
et `Router`, méthode `logout()`. `app.html` : bouton "Déconnexion" affiché
seulement si connecté, lien "Connexion" sinon. Décision de conception
demandée et validée par l'utilisateur : redirection vers `/login` après
déconnexion (plutôt que de rester sur une page qui ne devrait plus être
accessible).

**Implémentation initiale.** Faite telle que planifiée, `npm run build`
réussi. L'utilisateur teste manuellement et valide, avec trois retours
supplémentaires dans la foulée :

> Bon ça marche bien mais ya quelques changemets a apporter deja sur le
> style le nouveau bouton a un bon design mais il est different des autres
> ca cree une incoherence donc faut faire passer tout les autres a ce
> nouveau style. Ensuite quand on est sur la page des tracks on ne sait pas
> qui est connecte ca serait bien de lavoir quelque part et aussi faire
> disparaitre les boutons profile et tracks quand personne n est connecte
> genre niveau visibilite localise bien tout les channgememts a faire

**Diagnostic avant de coder (demandé explicitement : localiser avant de
changer).** Vérification que la règle globale `button {}` de `styles.css`
s'applique déjà de façon identique à tous les boutons de l'app (aucune
surcharge par composant trouvée) — l'incohérence perçue n'était donc pas
entre boutons, mais entre le nouveau `<button>` du nav (stylé) et les
`<a>` du nav (texte blanc simple, `header a { color: white; }`). Plan
présenté et validé pour les 3 demandes avant tout changement de code.

**Implémentation des 3 ajustements :**
1. `styles.css` — nouvelle règle `header nav a, header nav button` unifiant
   visuellement liens et bouton du nav uniquement (pas d'impact sur les
   `<a>` ailleurs dans l'app).
2. `app.html` + `app.ts` — affichage `Connecté : {{ user.name }}` dans le
   header (visible sur toutes les pages). A nécessité de traiter la nuance
   notée à l'entrée 1.6 (point 5) : ajout d'un appel `auth.profile()` dans
   le constructeur de `AppComponent`, exécuté une fois si un token existe
   déjà au démarrage, pour que `currentUser` reste cohérent avec `token`
   après un F5.
3. `app.html` — liens "Backing tracks"/"Profil" déplacés dans le même
   `@if (auth.token())` que le bouton Déconnexion.

`npm run build` : succès après implémentation initiale et après les 3
ajustements.

**Question posée pendant le test, avec réponse (recopiée tel quel) :**
> c est parfait, par contre une question quand je me deconnecte c est
> normal qu il ne se passe rien dans le dev tools ?

Oui, normal : un JWT est stateless (pas de table de sessions côté
backend), donc rien à annuler côté serveur au logout — confirmé par
l'absence de route `logout` dans `API_CONTRACT.md` et `backend/src/app.js`.
Le nettoyage est entièrement côté client (`localStorage` + Signals), d'où
l'absence de requête réseau. Limite notée en passant (hors scope TP) : un
token émis avant déconnexion reste valide côté serveur jusqu'à son
expiration naturelle, faute de mécanisme de révocation.

**Fichiers effectivement modifiés.** `app.ts`, `app.html`, `styles.css`
(implémentation + 3 ajustements) ; `compte-rendu/TP1.md` (case cochée,
section complète) ; `RAPPORT_IA_MODELE.md` (cette entrée).
`frontend-starter/analyse.md` à mettre à jour dans la foulée (entrée
suivante).

**Preuve de fonctionnement.** `npm run build` réussi à chaque étape. Test
manuel confirmé par l'utilisateur : bouton/liens visuellement cohérents,
nom affiché et persistant après F5, liens masqués si déconnecté,
redirection vers `/login` après déconnexion fonctionnelle.

**Ce que je sais expliquer sans l'agent.** Pourquoi un JWT stateless ne
nécessite aucune requête réseau pour se "déconnecter", et sa limite (pas de
révocation possible) ; pourquoi `currentUser` avait besoin d'un
rechargement explicite au démarrage alors que `token` non ; pourquoi
unifier visuellement `<a>` et `<button>` par CSS n'efface pas leur
différence sémantique en HTML (navigation vs action).

---

### Entrée 1.9 — Points 8+9 : bug de chargement du profil trouvé en test, correction, vérification de la modification

**Objectif.** Vérifier le chargement (`GET /api/users/me`) et la
modification (`PUT /api/users/me`) du profil.

**Prompts principaux (recopiés tels quels) :**
> ok pour les parties 8 et 9 regarde mes captures le profil ne charge pas
> /api/users/me mais la modification marche
>
> C est valide lets go

**Diagnostic (avant tout changement de code).** Capture fournie par
l'utilisateur montrant `/profile` affichant déjà les données du profil
sans aucune requête `GET /api/users/me` dans Network (seules `login` et
`tracks` présentes). Cause identifiée : `profile-page.ts` affiche les
données via le Signal partagé `auth.currentUser()`, déjà rempli avant
d'arriver sur la page — par la réponse du login (`storeAuthentication()`)
et/ou par le rechargement automatique ajouté au point 7 dans
`AppComponent`. Le bouton "Charger mon profil" appelle bien
`auth.profile()` au clic, mais rien n'obligeait à cliquer puisque
l'affichage ne dépendait pas de cette action — en plus de contredire
l'intitulé du point 8, ça bloquait la production de la capture "Lecture
`/api/users/me`" exigée par le Checkpoint du TP1.

**Plan proposé et validé avant implémentation.** Un seul fichier :
`profile-page.ts` — appel de `this.load()` dans le constructeur du
composant, pour que l'arrivée sur `/profile` (la vraie "demande" du
profil) déclenche systématiquement un `GET /api/users/me`, indépendamment
de l'état global. Bouton "Charger mon profil" conservé comme
rafraîchissement manuel.

**Vérifications réalisées.** `npm run build` réussi. Capture fournie par
l'utilisateur après correction : `GET /api/users/me` → `200 OK` apparaît
bien dès l'arrivée sur `/profile`, avant tout clic.

**Point 9 (modification du nom) : aucun changement nécessaire.** Capture
fournie par l'utilisateur montrant `PUT /api/users/me` → `200 OK` après
modification du nom en "Test", propagé jusqu'au Signal `currentUser`
(visible dans le header : "Connecté : Test"), cohérent avec le
fonctionnement déjà vérifié au point 5 (entrée 1.6).

**Fichiers effectivement modifiés.** `profile-page.ts` (ajout du
constructeur) ; `compte-rendu/TP1.md` (2 cases cochées, section complète
avec 3 captures) ; `RAPPORT_IA_MODELE.md` (cette entrée) ; 3 captures
copiées dans `compte-rendu/captures/tp1-mission1-point8-*.png` et
`tp1-mission1-point9-*.png` (fournies par l'utilisateur, sans donnée
sensible visible, copiées sans floutage). `frontend-starter/analyse.md` à
mettre à jour dans la foulée (entrée suivante).

**Preuve de fonctionnement.** Captures avant/après pour le point 8
(absence puis présence du `GET /api/users/me`), capture du `PUT` réussi
pour le point 9.

**Ce que je sais expliquer sans l'agent.** Pourquoi un Signal partagé peut
masquer l'absence d'un vrai appel réseau (l'affichage "a l'air" de
marcher sans que le mécanisme censé le déclencher fonctionne) ; pourquoi
la navigation vers une page est le bon endroit pour déclencher un
chargement "à la demande", plutôt que de dépendre d'un état déjà rempli
par une action précédente sans rapport (ici, le login).

---

### Entrée 1.10 — Point 10 : gestion d'un 401, retour vers `/login`

**Objectif.** `authGuard` ne vérifiait que la présence d'un token, jamais
sa validité côté serveur — un token expiré/invalide laissait l'app dans un
état incohérent (visuellement connecté, fonctionnellement cassé). Traiter
tout `401` comme une session invalide : nettoyer l'état local et rediriger
vers `/login`.

**Prompt principal du cadrage (recopié tel quel) :**
> parfait explique moi rapidement le but et cible les modifs a faire

**Diagnostic et plan validés avant codage.** Fichier ciblé :
`authInterceptor`, seul point de passage de toutes les requêtes/réponses
HTTP. Point de conception discuté et validé : ne déclencher le nettoyage/
redirection que si un token était attaché à la requête en échec — un
`401` sur `/api/auth/login` (mauvais mot de passe, pas de token) reste
géré localement par `login-page.ts`, sans quoi son message d'erreur
casserait.

**Implémentation.** `catchError` ajouté au pipe de l'intercepteur :
si `token` présent et `error.status === 401`, appel à `auth.logout()` puis
`router.navigateByUrl('/login')`, avant de relancer l'erreur
(`throwError`) pour que le composant appelant garde son propre traitement
d'erreur s'il en a un. `npm run build` : succès.

**Confusion de test résolue (recopiée tel quel) :**
> c est presque bon je retourne bien vers login mais le nav ne change pas
> [...]
> non mais c est bon avec F5 tout est bon

Diagnostic posé via deux questions ciblées (méthode de test exacte, état
précis du header) : l'utilisateur testait en corrompant `gpc_token` dans
`localStorage` **sans recharger la page**. Ce n'était pas un bug de
l'intercepteur : le Signal `token` d'`AuthService` ne lit `localStorage`
qu'une seule fois, à la création du service — le modifier directement ne
touche pas le Signal déjà en mémoire, donc aucune requête n'utilisait le
token corrompu, donc aucun `401` ne pouvait se produire. Après un F5 (le
Signal se ré-hydrate depuis la valeur corrompue), le comportement attendu
a été confirmé : redirection vers `/login` **et** header repassé en mode
déconnecté.

**Fichiers effectivement modifiés.**
`shared/interceptors/auth.interceptor.ts` ; `compte-rendu/TP1.md` (case
cochée, section complète) ; `RAPPORT_IA_MODELE.md` (cette entrée).
`frontend-starter/analyse.md` à mettre à jour dans la foulée (entrée
suivante). Mission 1 (TP1) complète : 10/10 points.

**Preuve de fonctionnement.** `npm run build` réussi. Confirmation orale
de l'utilisateur après test avec F5 : redirection + header déconnecté
conformes.

**Ce que je sais expliquer sans l'agent.** Pourquoi un Signal initialisé
depuis `localStorage` au démarrage d'un service ne se resynchronise pas
automatiquement si on modifie `localStorage` en direct (il faut un
rechargement complet de l'app) ; pourquoi il ne fallait réagir au `401`
que sur les requêtes ayant un token, pour ne pas interférer avec la
gestion d'erreur déjà en place sur `/login` ; pourquoi centraliser cette
logique dans l'intercepteur plutôt que de la dupliquer dans chaque
composant qui appelle une route protégée.

---

### Entrée 1.11 — Clôture du TP1 : Questions du sujet, Checkpoint et livrables

**Objectif.** Finaliser `compte-rendu/TP1.md` : répondre aux 3 questions du
sujet laissées en suspens, relier le Checkpoint Network aux captures déjà
prises au fil des points plutôt que d'en reprendre de nouvelles, cocher les
livrables du TP1 et rédiger l'explication "Signal vs `localStorage`".

**Prompt principal (recopié tel quel) :**
> bah normalement on a tout jai pris des captures au fur et a mesure

**Ce qui a été fait.**
1. **Questions du sujet** répondues : modèle utilisé (Claude Sonnet 5 via
   Claude Code) et suivi de consommation/conseil de choix de modèle
   (référencé depuis `CONSEILS_POUR_UTIISER_ASSISTANT_AI.md`, §10) ; table
   des 4 routes backend utilisées par la Mission 1 ; localisation exacte
   (fichiers + lignes) de la mise à jour du profil, back (`backend/src/app.js:249-268`)
   et front (`profile-page.html` → `profile-page.ts` → `AuthService.update()`).
2. **Checkpoint Network** : plutôt que de demander 3 nouvelles captures
   redondantes, réutilisation des captures déjà prises aux points 3, 8 et 9
   (connexion réussie/refusée, lecture/modification `/api/users/me`),
   confirmé par l'utilisateur comme suffisant.
3. **Livrables TP1** cochés (code complété, schéma de connexion déjà fait
   en Mission 0, capture Network, `RAPPORT_IA_MODELE.md` à jour).
4. **Section "Signal vs `localStorage`"** rédigée : différence
   persistance/réactivité, pourquoi `AuthService` combine les deux pour
   `token`, et pourquoi `currentUser` a dû apprendre à se "ré-hydrater"
   explicitement (lien avec les nuances découvertes aux points 5, 7 et 10).

**Fichiers effectivement modifiés.** `compte-rendu/TP1.md` (Questions du
sujet, Checkpoint, Livrables, section Signal vs localStorage) ;
`RAPPORT_IA_MODELE.md` (cette entrée). Aucun code applicatif touché.

**Ce que je sais expliquer sans l'agent.** La différence entre persistance
(`localStorage`, survit à un F5 mais pas réactif) et réactivité (Signal,
réactif mais volatile), et pourquoi les combiner nécessite une étape
explicite de ré-hydratation au démarrage — le fil conducteur de plusieurs
bugs/nuances rencontrés tout au long de la Mission 1 (points 5, 7, 8, 10).

---

## TP2 — Bibliothèque Upload et Lecture Audio

> Travail effectué sur la branche Git `TP2` (créée par l'utilisateur),
> fusionnée dans `main` en fin de TP.

### Entrée 2.1 — Mission 2 : bibliothèque paginée (état des lieux + ajout du Signal `error`)

**Objectif.** Le sujet demande d'"implémenter **ou vérifier**" la
pagination serveur. Faire l'état des lieux du starter avant de coder quoi
que ce soit.

**Prompts principaux (recopiés tels quels) :**
> Bon on attaque le TP2, on procède toujours de la même manière, étape par
> étape en comprenant tout et en documentant/historisant et gardant à jour
> tout ce qu'il faut.
>
> ok déjà on commence par revoir cette histoire de signals, concrètement
> c'est quoi ? et comment c'est implémenté ?
>
> ok et cette erreur on va la voir où concrètement ?
>
> ok tu peux implémenter [...] d'ailleurs je précise pour le TP2 j'ai crée
> une nouvelle branche "TP2" on va travailler dedans puis on fera un merge
> à la fin

**Détour pédagogique avant le code.** Explication des Signals (Angular)
demandée avant de continuer : ce que c'est concrètement (une valeur
réactive lue via l'appel `signal()`, écrite via `.set()`/`.update()`, qui
notifie automatiquement Angular sans détection de changement manuelle),
illustrée directement avec le code déjà présent dans `tracks-page.ts`
(`tracks`, `page`, `pages`, `loading`). Puis clarification sur
l'emplacement exact où le futur message d'erreur allait s'afficher
(card "Mes pistes", sous le bouton "Actualiser"), validée avant codage.

**État des lieux (avant tout changement).** Relecture de
`track.service.ts`, `tracks-page.ts`, `tracks-page.html` : l'essentiel de
la Mission 2 était déjà présent dans le starter — `TrackService.list()`
transmet bien `page`/`limit`, les Signals `tracks`/`page`/`pages`/`loading`
existent, `@for`/`@empty`/`@if` sont utilisés, les boutons Préc./Suiv. sont
désactivés aux bornes, et chaque changement de page refait une vraie
requête HTTP (pas de découpage local). **Seul manquant : un Signal
`error`** — un échec de `GET /api/tracks` ne faisait qu'un
`console.error`, invisible pour l'utilisateur.

**Plan validé puis implémenté.** `tracks-page.ts` : Signal
`error = signal('')`, remis à vide en début de `load()`, rempli avec
`error.error?.message` (ou message par défaut) dans le callback d'erreur.
`tracks-page.html` : affichage conditionnel `@if (error())`, même
emplacement/style que "Chargement…" et que le pattern déjà utilisé en
TP1 sur `/login`/`/register`.

**Vérifications réalisées.** `npm run build` : succès. Test manuel de
l'utilisateur : backend coupé volontairement, clic "Actualiser" → message
"Chargement des pistes impossible" affiché au bon endroit, ancienne liste
conservée en dessous (comportement cohérent avec le code : `tracks.set()`
n'est appelé que dans le callback `next`, jamais vidé en cas d'erreur).

**Fichiers effectivement modifiés.** `tracks-page.ts`, `tracks-page.html` ;
`compte-rendu/TP2.md` (prérequis + Mission 2 cochés, tableau "déjà présent
vs ajouté", capture) ; `RAPPORT_IA_MODELE.md` (cette entrée) ; 1 capture
copiée dans `compte-rendu/captures/tp2-mission2-erreur-liste-backend-down.png`.
`frontend-starter/analyse.md` à mettre à jour dans la foulée (entrée
suivante).

**Preuve de fonctionnement.** `npm run build` réussi. Capture fournie par
l'utilisateur montrant le message d'erreur affiché après coupure
volontaire du backend.

**Ce que je sais expliquer sans l'agent.** Ce qu'est un Signal Angular
concrètement (création `signal()`, lecture `nom()`, écriture
`.set()`/`.update()`) et pourquoi il évite la détection de changement
manuelle ; pourquoi la plupart des exigences de la Mission 2 étaient déjà
couvertes par le starter (vérifier avant d'implémenter évite de dupliquer
du code existant) ; pourquoi l'ancienne liste reste affichée sous le
message d'erreur plutôt que de disparaître (le Signal `tracks` n'est
modifié que par un succès).

---

### Entrée 2.2 — Vérification concrète : une requête HTTP par changement de page

**Objectif.** L'utilisateur voulait revoir où, précisément, le sujet
interdisant "récupérer toutes les pistes puis les découper localement" est
respecté dans le code — puis le constater concrètement dans Network.

**Prompts principaux (recopiés tels quels) :**
> "Après chaque changement de page, effectuer une nouvelle requête HTTP.
> [...]" on peut revenir sur ça rapidement tu peux juste me dire où c'est
> fait ?
>
> d'accord mais pour l'instant les boutons sont désactivés, tu peux les
> activer le temps que je teste et on les désactive après. Passe aussi la
> limite de tracks par page à 2

**Explication donnée avant de toucher au code.** Repérage des 3 endroits
du flux : `go()` (déclencheur), `load()` (nouvel appel HTTP à chaque fois,
pas de cache), `TrackService.list()` (`page`/`limit` en query params,
filtrage fait côté serveur). Clarifié que les boutons Préc./Suiv.
n'étaient pas buggés : avec 5 pistes de test et `limit=5` (défaut), tout
tient sur une seule page, donc les deux boutons restent désactivés en
permanence — rien à voir avec le code, juste un jeu de données trop petit
pour observer plusieurs pages. Pas besoin de forcer leur état (ce qui
aurait contredit l'exigence "désactivés aux bornes", déjà validée) : faire
passer la limite à 2 suffisait à les débloquer naturellement.

**Changement temporaire.** `tracks-page.ts`, `load()` :
`this.service.list(this.page())` → `this.service.list(this.page(), 2)`
avec un commentaire `// TODO` explicite, le temps du test utilisateur.
`npm run build` : succès. Une fois le test confirmé par l'utilisateur
(capture Network : 4 requêtes distinctes `tracks?page=1/2/2/3&limit=2`,
dont un retour en arrière), le changement a été **entièrement annulé**
(retour à `this.service.list(this.page())`, `npm run build` re-vérifié) —
aucune trace dans le code final.

**Fichiers effectivement modifiés (net, après annulation du test).**
`compte-rendu/TP2.md` (nouvelle sous-section "Preuve Network" avec la
capture) ; `RAPPORT_IA_MODELE.md` (cette entrée) ; capture copiée dans
`compte-rendu/captures/tp2-mission2-network-pagination.png`. Aucun
changement net sur `tracks-page.ts` (modifié puis annulé dans le même
échange).

**Preuve de fonctionnement.** Capture Network fournie par l'utilisateur :
4 requêtes `GET /api/tracks?page=...&limit=2` distinctes, une par
navigation de page.

**Ce que je sais expliquer sans l'agent.** Pourquoi des boutons
"désactivés aux bornes" peuvent sembler cassés alors qu'ils sont juste
correctement bloqués faute de données suffisantes pour avoir plusieurs
pages ; pourquoi modifier une valeur de test doit être fait de façon
traçable (commentaire `TODO`) et annulé explicitement plutôt que laissé en
place "au cas où".

---

### Entrée 2.3 — Mission 3 : identification du flux upload/lecture (sans code)

**Objectif.** Clôturer formellement la Mission 2, puis démarrer la
Mission 3 exactement comme le sujet le demande : identifier d'abord dans
le code (fichiers + méthodes) le flux upload et lecture, avant toute
implémentation.

**Prompt principal (recopié tel quel) :**
> parfait on peut cloturer la mission 2, prochain objectif faire la
> mission 3 et ensuite personnaliser l'app avec les parties facultatives
> et avancées

**Identification réalisée (lecture seule, aucune modification).**
7 étapes localisées avec fichier + numéro de ligne : choix du fichier
(`tracks-page.html:12` → `tracks-page.ts:26-29`), construction du
`FormData` et appel HTTP d'upload (`track.service.ts:17-21`), récupération
du `Blob` (`track.service.ts:24-28`), création de l'`ObjectURL` et
affectation au lecteur (`tracks-page.ts:67-77`, `tracks-page.html:41`),
révocation — **partielle seulement** : de l'URL précédente à chaque
lecture, pas encore à la destruction du composant. Contrôles backend
identifiés (`backend/src/app.js`) : fichier obligatoire, taille max 25 Mo,
6 types MIME autorisés, vérification de propriété à la lecture, erreurs
Multer converties en `400` — aucun dupliqué côté frontend.

**Vérification concrète demandée par l'utilisateur avant de continuer**
(recopiée tel quel) :
> je vais juste aller vérifier ce point dans mon navigateur et t'envoyer
> une capture pour le compte-rendu : "Dans l'onglet Network [...] repérez
> aussi l'intercepteur qui ajoute le JWT à la requête audio."

Deux captures fournies (réponse `200 OK` avec `Content-Type: audio/mpeg`
et `Accept-Ranges: bytes` ; requête avec header `Authorization: Bearer
<JWT>` présent). La seconde contenait le JWT en clair — floutée avant
intégration (même règle qu'en TP1 : jamais de JWT/mot de passe visible
dans le compte-rendu), en conservant tous les autres en-têtes lisibles
(`Referer`, `Sec-Ch-Ua`, etc.).

**État des lieux checklist Mission 3**, établi avant tout codage : sur 11
exigences, 1 déjà faite (formulaire vidé + retour page 1), 1 partielle
(bouton désactivé mais pas d'anti double-soumission), 1 partielle
(cards basiques), 8 absentes — contrairement à la Mission 2, cette mission
demande une vraie quantité d'implémentation.

**Fichiers effectivement modifiés.** `compte-rendu/TP2.md` (identification
complète de la Mission 3, tableau des contrôles backend, état des lieux
de la checklist, réponse à "pourquoi la validation frontend ne remplace
pas le backend", 2 captures) ; `RAPPORT_IA_MODELE.md` (cette entrée) ; 2
captures copiées dans `compte-rendu/captures/tp2-mission3-audio-*.png`
(dont une floutée). Aucun code applicatif touché — étape d'identification
pure, conforme à la consigne du sujet.

**Preuve de fonctionnement.** Captures Network fournies par l'utilisateur
confirmant la présence du header `Authorization` sur la requête audio.

**Ce que je sais expliquer sans l'agent.** Pourquoi la validation
frontend n'est qu'un confort d'UX et ne remplace jamais la validation
backend (le frontend est entièrement contournable, ex. via `curl`) ;
pourquoi l'intercepteur JWT ne peut agir que sur les requêtes passées par
`HttpClient`, jamais sur une URL directement posée dans un attribut HTML
comme `src`.

---

### Entrée 2.4 — Mission 3, points 1+2 : validation frontend du fichier + message d'erreur

**Objectif.** Reproduire côté client les mêmes règles que le backend
(type MIME, taille max 25 Mo) pour donner un retour immédiat, sans
attendre l'aller-retour réseau — sans jamais remplacer la validation
backend.

**Prompts principaux (recopiés tels quels) :**
> oui ça me va fait ça
>
> voilà j'ai testé mais il y a juste une petite incohérence dans le
> message j'ai sélectionnné une image et l'erreur me dit : "format audio
> non accepté", je pense que ça serait mieux de mettre "format non
> accepté" de manière plus générique
>
> J'ai pas de fichier audio de plus de 25mo

**Plan validé puis implémenté.** `tracks-page.ts` : constantes
`ALLOWED_AUDIO_TYPES` (mêmes 6 types MIME que `backend/src/app.js`) et
`MAX_FILE_SIZE` (25 Mo) ; Signal `uploadError` ; `choose()` réécrit pour
valider type puis taille, ne stocker `this.file` que si les deux passent
(le bouton "Envoyer" reste désactivé sinon, sans logique
supplémentaire). `tracks-page.html` : affichage conditionnel de
`uploadError()` entre le champ fichier et le bouton. `npm run build` :
succès.

**Erreur trouvée et corrigée pendant le test.** Message initial "Format
audio non accepté" incohérent pour un fichier qui n'est pas du tout un
audio (l'utilisateur avait sélectionné une image) — corrigé en "Format
non accepté", plus générique.

**Test du cas "fichier trop volumineux" sans fichier réel disponible.**
L'utilisateur n'avait pas de fichier audio de plus de 25 Mo sous la main.
Un fichier factice de 26 Mo (`fichier-trop-gros-test.mp3`, contenu
arbitraire, seule la taille et l'extension comptent pour cette
vérification côté client) a été généré dans le répertoire scratchpad de
la session, utilisé pour le test, puis supprimé une fois la capture
obtenue — aucune trace de ce fichier de test dans le dépôt.

**Fichiers effectivement modifiés.** `tracks-page.ts`, `tracks-page.html` ;
`compte-rendu/TP2.md` (2 cases cochées, section "Implémentation —
validation frontend + message d'erreur" avec code et 2 captures) ;
`RAPPORT_IA_MODELE.md` (cette entrée) ; 2 captures copiées dans
`compte-rendu/captures/tp2-mission3-validation-*.png`.

**Preuve de fonctionnement.** `npm run build` réussi. Deux captures
fournies par l'utilisateur : fichier non audio → "Format non accepté" ;
fichier `.mp3` factice de 26 Mo → "Fichier trop volumineux (25 Mo
maximum)" — bouton "Envoyer" grisé dans les deux cas.

**Ce que je sais expliquer sans l'agent.** Pourquoi valider le type ET la
taille côté client avant d'autoriser l'envoi, en réutilisant exactement
les mêmes règles que `backend/src/app.js` plutôt que d'en inventer de
nouvelles ; pourquoi ne pas stocker `this.file` en cas d'échec suffit à
désactiver le bouton sans dupliquer la condition ; comment fabriquer un
fichier de test de taille contrôlée sans dépendre d'un vrai fichier audio
volumineux.

---

### Entrée 2.5 — Mission 3, points 3+4 : état de chargement + anti double-soumission

**Objectif.** Donner un retour visuel pendant l'upload et empêcher un
second clic sur "Envoyer" tant qu'une requête est déjà en cours.

**Prompts principaux (recopiés tels quels) :**
> aller on fait comme ça
>
> c'est trop rapide génère moi un truc plus gros

**Plan validé puis implémenté.** Signal `uploading` ; garde
`if (!this.file || this.uploading()) return;` en tête de `upload()` ;
mis à `true` avant l'appel HTTP, à `false` dans les callbacks `next` et
`error`. Bouton `[disabled]="!file || uploading()"`, message "Envoi en
cours…" affiché pendant ce temps. `npm run build` : succès.

**Difficulté de test et solution.** `localhost` a un débit local trop
élevé pour observer l'état de chargement avec les petits fichiers de
test existants — l'upload se termine avant même le rendu visuel. Un
fichier `.mp3` factice de 20 Mo (contenu aléatoire arbitraire, sous la
limite de 25 Mo pour rester valide) a été généré dans le répertoire
scratchpad, combiné avec le throttling réseau "Slow 3G" de DevTools pour
ralentir artificiellement l'envoi et rendre l'état visible. Fichier
supprimé après le test.

**Fichiers effectivement modifiés.** `tracks-page.ts`, `tracks-page.html` ;
`compte-rendu/TP2.md` (2 cases cochées, section "Implémentation" avec
code, méthode de test expliquée, capture) ; `RAPPORT_IA_MODELE.md` (cette
entrée) ; capture copiée dans
`compte-rendu/captures/tp2-mission3-upload-envoi-en-cours.png`. Le
fichier `.mp3` factice de test a réellement été envoyé et a créé une
piste dans la bibliothèque du compte de test (le backend ne vérifie que
type/taille, pas le contenu réel) — sans conséquence sur un compte de
test, pas de suppression possible pour l'instant (fonctionnalité
facultative non implémentée).

**Preuve de fonctionnement.** `npm run build` réussi. Capture fournie par
l'utilisateur (throttling 3G actif) : message "Envoi en cours…" et
bouton "Envoyer" grisé pendant que la requête `tracks` est encore
"Pending" dans Network.

**Ce que je sais expliquer sans l'agent.** Pourquoi la taille d'un
fichier n'est pas le facteur limitant sur un réseau local (c'est la
latence et la bande passante qui comptent, très favorables sur
`localhost`) ; pourquoi combiner un Signal d'état de chargement avec la
condition de désactivation du bouton dans la **même** garde
(`if (!this.file || this.uploading())`) évite d'avoir deux logiques
séparées à synchroniser.

---

### Entrée 2.6 — Mission 3, points 5+6 : message de succès + erreurs serveur (upload), bug "Failed to fetch" corrigé

**Objectif.** Afficher un message de succès après upload et un message
d'erreur compréhensible en cas d'échec côté serveur — les deux
regroupés après discussion, car ce sont les deux issues du même
callback `subscribe()`.

**Prompt principal du cadrage (recopié tel quel) :**
> Ok faisons le point sur les erreurs serveur et le message de succès et
> on voit si c'est pertinent de les faire tout les deux en même temps

**Plan validé puis implémenté.** Signal `uploadSuccess` ajouté ;
`uploadError` réutilisé pour l'erreur serveur (même rôle que pour la
validation de fichier) ; les deux vidés au début de chaque tentative et
à chaque nouvelle sélection de fichier.

**Bug trouvé pendant le test (pas une simple question de texte) :**
> ok c'est fonctionnel mais on va faire une modif, "failed to fetch"
> c'est pas lisible pour un utilisateur remplace par "échec de l'envoi"
> et pour le message de succés met le en vert par opposition au rouge du
> message d'erreur et met "ajouté avec succès"

Le code faisait confiance à `error.error?.message` dans tous les cas.
Diagnostic : `error.status === 0` signifie qu'aucune réponse n'est venue
du serveur (backend coupé) — dans ce cas `error.error` est une erreur
technique du navigateur (`TypeError: Failed to fetch`), pas le JSON
applicatif du backend. Correction : fonction `serverErrorMessage(error,
fallback)`, qui n'utilise le message du backend que si `error.status > 0`,
sinon un message de repli fixe. **Appliquée aussi à `load()`** (Mission 2)
qui avait la même faille latente, non encore visible mais bien réelle —
pas seulement à l'endroit signalé par l'utilisateur.

**Ajustements de forme.** Message "Échec de l'envoi" en repli ; message
de succès accordé au féminin ("« titre » ajoutée avec succès.",
correction de l'accord par rapport à la demande initiale "ajouté", pour
s'accorder avec "piste") ; nouvelle classe CSS `.success` (même vert que
le reste de l'app) en symétrie de `.error`.

**Fichiers effectivement modifiés.** `tracks-page.ts`, `tracks-page.html`,
`styles.css` ; `compte-rendu/TP2.md` (2 cases cochées, section
"Implémentation" avec code, diagnostic du bug, 3 captures) ;
`RAPPORT_IA_MODELE.md` (cette entrée) ; 3 captures copiées dans
`compte-rendu/captures/tp2-mission3-{erreur-failed-to-fetch-avant,
succes-avant-couleur, erreur-echec-envoi-apres}.png`.

**Preuve de fonctionnement.** `npm run build` réussi à chaque étape.
Captures avant/après confirmant la disparition du message technique
"Failed to fetch", remplacé par "Échec de l'envoi" (upload) et
"Chargement des pistes impossible" (liste), backend toujours coupé dans
les deux cas.

**Ce que je sais expliquer sans l'agent.** Pourquoi `error.status === 0`
signale une absence totale de réponse serveur (à distinguer d'un vrai
code d'erreur HTTP) et pourquoi `error.error` n'est alors pas le JSON
applicatif attendu ; pourquoi corriger ce genre de bug à l'endroit
signalé ne suffit pas — il faut vérifier si la même faille existe
ailleurs dans le code (ici, `load()` aussi) plutôt que de se limiter au
symptôme rapporté.

---

### Entrée 2.7 — Mission 3, point : affichage du morceau en cours de lecture

**Objectif.** Indiquer visuellement quelle piste correspond au lecteur
`<audio>` affiché après un clic sur ▶.

**Prompts principaux (recopiés tels quels) :**
> Parfait on passe à l'affichage du morceaua en cours de lecture
>
> Dans l'ensemble je suis ok mais je pense qu'on pourrait aussi ajouter
> le titre de la piste au niveau du lecteur audio qui apparaît

**Plan ajusté en cours de cadrage.** Plan initial : Signal
`playingTrackId` (juste l'id). Ajusté suite à la demande de
l'utilisateur pour aussi afficher le titre près du lecteur : stocker la
**piste entière** (`playingTrack = signal<Track | null>(null)`) plutôt
que juste son id, pour donner accès au titre à deux endroits (badge dans
la liste + titre au-dessus du lecteur) sans dupliquer de logique ni
chercher la piste dans `tracks()` (qui est paginé et pourrait ne plus
contenir la piste jouée si la page a changé entre-temps).

**Implémentation.** `play()` : `playingTrack.set(track)` dans le
callback `next` (en même temps que `audioUrl`, donc toujours cohérent),
remis à `null` sur erreur. Template : badge "▶ En cours de lecture"
(texte, pas seulement une couleur, pour l'accessibilité) sous le titre de
la piste active dans le `@for` ; "Lecture : *titre*" au-dessus du lecteur
`<audio>`. Nouvelle classe CSS `.now-playing`. `npm run build` : succès.

**Fichiers effectivement modifiés.** `tracks-page.ts`, `tracks-page.html`,
`styles.css` ; `compte-rendu/TP2.md` (case cochée, section
"Implémentation" avec code et capture) ; `RAPPORT_IA_MODELE.md` (cette
entrée) ; capture copiée dans
`compte-rendu/captures/tp2-mission3-piste-en-cours-de-lecture.png`.

**Preuve de fonctionnement.** `npm run build` réussi. Capture fournie
par l'utilisateur confirmant la cohérence entre le badge dans la liste et
le titre affiché au-dessus du lecteur, en changeant de piste.

**Ce que je sais expliquer sans l'agent.** Pourquoi stocker la piste
entière plutôt qu'un simple id évite d'avoir à la rechercher dans une
liste paginée qui peut avoir changé ; pourquoi un indicateur d'état
(ici "en cours de lecture") doit toujours comporter du texte, pas
seulement une couleur, pour rester perceptible avec un lecteur d'écran.

---

### Entrée 2.8 — Mission 3, point : erreur audio compréhensible (+ 2 incohérences corrigées)

**Objectif.** Afficher un message compréhensible quand la lecture échoue
— deux causes distinctes identifiées avant de coder : échec de la
requête HTTP (déjà catché mais juste loggé) et fichier reçu mais
illisible par le navigateur (événement natif de l'élément `<audio>`,
hors du `subscribe()`).

**Prompts principaux (recopiés tels quels) :**
> parfait on passe à l'erreur de lecture compréhensible
>
> parfait on fait comme ça
>
> tu peux me générer un fichier de test avec un contenu iliisible comme
> t'a fait tout à l'heure pour le test de taille du fichier

**Plan validé puis implémenté.** Signal `audioError` ; rempli par
`serverErrorMessage()` (déjà utilisé pour `load()`/`upload()`) dans le
callback `error` de `play()`, et par une nouvelle méthode
`onAudioError()` branchée sur `(error)` de `<audio>` pour le cas
"fichier illisible". Message affiché au-dessus du lecteur.

**Génération d'un fichier de test.** `.mp3` factice de 50 Ko (contenu
aléatoire, valide pour le type/la taille — accepté à l'upload comme au
point précédent — mais indécodable comme audio réel), généré dans le
scratchpad, utilisé pour déclencher `onAudioError()`, supprimé après le
test.

**Deux incohérences trouvées pendant le test, recopiées tel quel :**
> ok le message en bas s'affiche bien mais j'ai quelques incohérences au
> niveaiu des autres messages, pour être raccord, il faudrait que le
> badge en cours de lecture soit remplacé par "erreur" et aussi le
> message de succès au niveau de l'ajour devrait disparaître lorsque
> j'effectue une autre action

1. **Badge de liste incohérent.** `playingTrack` était rempli dès le
   téléchargement du `Blob`, avant de savoir si le navigateur pouvait le
   lire — le badge "En cours de lecture" restait donc affiché même en
   échec. Nouveau Signal `playbackFailed`, mis à `true` uniquement par
   `onAudioError()` — **jamais** par l'échec HTTP, sciemment : si une
   piste différente jouait déjà, elle ne doit pas être faussement
   marquée en erreur par l'échec d'une tentative sur une autre piste.
2. **Message de succès de l'upload qui persistait** après une action sans
   rapport (clic sur ▶). `uploadSuccess` vidé en tout début de `load()`
   et de `play()`. A nécessité de réordonner `upload()` : appeler
   `load()` **avant** de fixer le message de succès, sinon `load()`
   l'aurait effacé aussitôt (il le vide lui aussi en tout début).

**Fichiers effectivement modifiés.** `tracks-page.ts` (Signaux
`audioError`, `playbackFailed`, méthode `onAudioError()`, réordonnancement
de `upload()`, vidage de `uploadSuccess` dans `load()`/`play()`) ;
`tracks-page.html` (message d'erreur, binding `(error)`, badge
conditionnel) ; `styles.css` (règle `.track small.error`, même
contrainte de spécificité CSS que `.now-playing`) ; `compte-rendu/TP2.md`
(case cochée, section complète avec 3 captures) ; `RAPPORT_IA_MODELE.md`
(cette entrée).

**Preuve de fonctionnement.** `npm run build` réussi à chaque étape.
Capture avant (badge et message incohérents) puis après (badge "⚠ Erreur
de lecture", message de succès disparu) fournies par l'utilisateur.

**Ce que je sais expliquer sans l'agent.** Pourquoi il faut deux Signaux
distincts (`playingTrack` pour "quel titre est chargé", `playbackFailed`
pour "est-ce que ça s'est bien passé") plutôt qu'un seul état combiné,
pour ne pas propager l'échec d'une tentative à une piste différente
toujours en cours de lecture ; pourquoi l'ordre des opérations compte
quand plusieurs méthodes se remettent à zéro mutuellement (`load()` vide
`uploadSuccess`, donc l'appeler avant de le fixer, pas après).

---

### Entrée 2.9 — Mission 3, point : révocation de l'`ObjectURL` à la destruction du composant

**Objectif.** `play()` révoque déjà l'ObjectURL précédente à chaque
nouvelle lecture, mais la dernière créée restait en mémoire si
l'utilisateur quittait `/tracks` sans relire une autre piste —
`URL.createObjectURL` garde le `Blob` référencé jusqu'à révocation
explicite, indépendamment du cycle de vie Angular.

**Prompt principal (recopié tel quel) :** "oui faisons ça"

**Implémentation.** `TracksPageComponent implements OnDestroy` ;
`ngOnDestroy()` révoque `audioUrl()` s'il existe. `npm run build` :
succès.

**Méthode de vérification (proposée faute d'effet visible à l'écran).**
Lecture d'une piste, récupération de l'URL du lecteur via
`document.querySelector('audio').src`, navigation vers `/profile`, puis
`fetch()` sur cette URL depuis la console : doit échouer si la
révocation fonctionne.

**Fichiers effectivement modifiés.** `tracks-page.ts` (`OnDestroy`,
`ngOnDestroy()`) ; `compte-rendu/TP2.md` (case cochée, section
"Implémentation" avec code, méthode de test, capture) ;
`RAPPORT_IA_MODELE.md` (cette entrée) ; capture copiée dans
`compte-rendu/captures/tp2-mission3-objecturl-revoquee.png`.

**Preuve de fonctionnement.** `npm run build` réussi. Capture fournie par
l'utilisateur : `fetch()` sur l'ObjectURL après avoir quitté `/tracks` →
`TypeError: Failed to fetch`, confirmant que l'URL a bien été révoquée.

**État de la Mission 3.** 10/11 points de la checklist traités ; il ne
reste que les cards responsives/accessibles avec plus de métadonnées.

**Ce que je sais expliquer sans l'agent.** Pourquoi `URL.createObjectURL`
garde une référence mémoire indépendante du cycle de vie du composant
Angular, et pourquoi ça justifie un nettoyage explicite dans
`ngOnDestroy` plutôt que de compter sur le garbage collector ; comment
vérifier qu'une révocation a bien eu lieu sans effet visible à l'écran
(tenter un `fetch()` sur l'URL et observer l'échec).

---

### Entrée 2.10 — Mission 3 : questions mémoire, buffering, streaming (pédagogie, sans code)

**Objectif.** Répondre aux 5 questions du sujet sur la mémoire, le
buffering et le streaming audio. Méthode demandée par l'utilisateur :
répondre aux questions une par une, lui essayant d'abord, l'agent
corrigeant et localisant le code à l'appui.

**Prompt principal du cadrage (recopié tel quel) :**
> maintenant il faut qu'on réponde à ses questions, on va les faire une
> par une je vais d'abord essayer d'y répondre puis tu vas me corriger et
> m'aider à localiser les éléments de code qui expliquent les réponses

**Déroulé, question par question (réponses de l'utilisateur recopiées,
puis correction/complément apportés) :**

1. *Streaming backend ?* Réponse initiale correcte sur le principe
   ("ça correspond au streaming") mais sans savoir où dans le code.
   Localisé : `backend/src/app.js:394`, `res.sendFile()` (utilise
   `fs.createReadStream()` en interne). Preuve additionnelle apportée :
   l'en-tête `Accept-Ranges: bytes`, déjà visible dans une capture prise
   en Mission 3, confirme le streaming sans avoir besoin d'un nouveau
   test.
2. *Moment de réception côté Angular ?* L'utilisateur cherchait dans
   `tracks-page.ts` sans trouver. Recentré sur `track.service.ts:24-28`
   (`audio()`, pas de `reportProgress: true`) : `HttpClient` assemble
   toute la réponse avant de déclencher `next` une seule fois — contraste
   direct avec le streaming du backend (streaming "en transit", pas dans
   ce que voit le code Angular).
3. *100 morceaux : tout en mémoire à l'affichage ?* L'utilisateur a
   demandé confirmation ("tout les paquets sont déjà arrivés ?") avant de
   répondre à la question 3 elle-même — confirmé. Sa réponse à la
   question 3 était juste sur le fond ("seul le fichier en cours de
   lecture est chargé") ; complétée avec la justification code précise
   demandée par le sujet : `TrackService.list()` ne renvoie que du JSON
   (jamais de binaire), et `play()` ne garde qu'une seule URL à la fois
   (révocation de l'ancienne avant la nouvelle).
4. *Différence avec 100 `<audio>` en URL directe ?* Réponse initiale
   incomplète (seulement "toutes les requêtes partiraient à l'affichage").
   Point manquant, plus important que la performance : ces requêtes ne
   passent jamais par `authInterceptor` (pas de `HttpClient`), donc aucun
   header `Authorization` → les 100 échoueraient en `401` sur la route
   protégée — rupture fonctionnelle totale, pas qu'un problème de perf.
   Relié à l'explication de l'intercepteur déjà donnée plus tôt en
   Mission 3.
5. *Pourquoi révoquer l'`ObjectURL` ?* Réponse initiale correcte sur le
   fond (éviter l'accumulation de plusieurs fichiers en mémoire).
   Complétée avec la nuance technique : la correspondance
   `blob:...` ↔ `Blob` est maintenue par le navigateur indépendamment de
   toute référence JavaScript, donc ce n'est pas un simple défaut de
   nettoyage mais une fuite **garantie** sans révocation explicite —
   d'où les deux endroits de révocation dans le code (`play()` et
   `ngOnDestroy()`) pour deux fuites distinctes.

**Fichiers effectivement modifiés.** `compte-rendu/TP2.md` (les 5
réponses complètes, avec renvois code et captures déjà existantes, dans
la section "Questions — mémoire, buffering, streaming") ;
`backend/analyse.md` (note sur `Range`/`res.sendFile` mise à jour :
passée de "non testé/documenté" à "confirmé en pratique", avec renvoi
vers la capture Mission 3) ; `RAPPORT_IA_MODELE.md` (cette entrée). Aucun
code applicatif touché — exercice pédagogique pur, pas d'implémentation.

**Preuve de fonctionnement.** Aucune nouvelle preuve technique
nécessaire : toutes les réponses s'appuient sur du code et des captures
déjà vérifiés aux entrées précédentes (2.1 à 2.9).

**Ce que je sais expliquer sans l'agent.** La différence entre streaming
réseau (backend → navigateur, par morceaux) et streaming applicatif
(backend → composant Angular, qui lui attend le tout) ; pourquoi un objet
JavaScript référencé uniquement via une Object URL échappe au garbage
collector habituel ; pourquoi la vraie raison du `Blob`/`ObjectURL` dans
ce projet est l'authentification JWT, pas une préférence de style.

---

### Entrée 2.11 — Mission 3 : cards responsives et accessibles, puis passage à Angular Material

**Objectif.** Dernier point de la checklist Mission 3 : transformer la
liste de pistes en cards responsives/accessibles (titre, nom original,
format, taille, date, action de lecture).

**Prompts principaux (recopiés tels quels) :**
> Aller on s'y attaque, choissisons d'abord quel genre de card on va
> implémenter
>
> Je vois mais on va rendre ça encore plus beau, déjà détaille moi un peu
> plus ce que t'as fait exactement
>
> ok je vois, on peut pas utiliser un composant de la bibliothèque
> graphique angular ?

**Étape 1 — CSS fait maison.** Choix du style demandé via question à
options avec previews ASCII (liste de mini-cards empilées vs grille) —
utilisateur choisit les mini-cards empilées. Implémenté : `<ul>`/`<li>`
sémantique, métadonnées complètes, bug corrigé au passage (taille
affichée en octets bruts étiquetés "Ko").

**Étape 2 — détail demandé avant d'aller plus loin.** Explication fichier
par fichier de ce qui avait été fait (`tracks-page.ts`, `.html`,
`styles.css`), avant que l'utilisateur ne demande le passage à Angular
Material.

**Étape 3 — décision d'installer Angular Material.** Nouvelle dépendance
= vraie décision de projet, posée via question à options (installer
maintenant vs rester en CSS fait maison) plutôt que tranchée seule.
Utilisateur choisit l'installation.

**Implémentation.** `ng add @angular/material` (thème custom,
typographie, animations). **Dépendance manquante trouvée et corrigée
pendant le build** : `@angular/animations` pas installé du tout
(`ng add` ne l'ajoute pas automatiquement dans cette version), build en
échec — ajouté en `22.1.4` pour matcher le reste du projet. Palette
changée de `mat.$azure-palette` à `mat.$green-palette`. **Conflits avec
le CSS existant trouvés et corrigés** : la règle globale `button {}`
s'appliquait aussi aux boutons Material (restreinte via `:not(...)`) ;
le fond de `body` posé par Material écrasait le vert de marque (fixé
explicitement). Cards en `mat-card appearance="outlined"`.

**Incohérence de couleur trouvée et corrigée** (recopié tel quel) :
> c'est good, maintenant tu peux implémenter le paginator [...] juste le
> vert du bouton je le trouve pas cohérent avec le reste du menu garde
> l'îcone triangle verte au milieu mais le fond passe à du blanc cassé

Le vert "primary" généré par Material à partir de `mat.$green-palette`
ne correspond pas exactement à `#1d755e`. Question posée (bouton rond
plein vert vs icône subtile) avant de corriger ; couleurs fixées
directement (`!important` nécessaire pour l'emporter sur les variables
CSS internes de `mat-mini-fab`) plutôt que `color="primary"`.

**Espacement corrigé** : `mat-card-header` + `mat-card-actions` séparés
remplacés par un seul `mat-card-content` en flex-row, qui laissaient un
grand vide vertical (paddings Material empilés).

**Fichiers effectivement modifiés.** `tracks-page.ts`, `tracks-page.html`,
`styles.css`, `main.ts`, `material-theme.scss` (créé par le schematic),
`package.json`/`package-lock.json` (`@angular/material`, `@angular/cdk`,
`@angular/animations`) ; `compte-rendu/TP2.md` (case cochée, section
complète avec 3 captures) ; `RAPPORT_IA_MODELE.md` (cette entrée) ; 3
captures copiées dans `compte-rendu/captures/tp2-mission3-cards-*.png`.

**Preuve de fonctionnement.** `npm run build` réussi à chaque étape.
Captures avant/après confirmant la correction de couleur, confirmées
par l'utilisateur ("c'est good").

**Ce que je sais expliquer sans l'agent.** Pourquoi une palette Material
générée à partir d'une teinte générique ne correspond jamais exactement
à une couleur de marque précise, et pourquoi fixer les couleurs
directement (avec `!important`) est parfois nécessaire face aux
variables CSS internes d'un composant tiers ; pourquoi installer une
bibliothèque de composants est une décision de projet à exposer
explicitement, pas un simple détail d'implémentation.

---

### Entrée 2.12 — Mission 2 AVANCÉ : `mat-paginator`

**Objectif.** Bonus facultatif du sujet TP2 (Mission 2) : remplacer le
pager fait maison par le composant Paginator d'Angular Material.

**Prompt principal (recopié tel quel) :** implicite, enchaîné après la
validation de la couleur du bouton de lecture ("maintenant tu peux
implémenter le paginator puis m'expliquer comment tout ça marche").

**Implémentation.** `<mat-paginator [length] [pageSize] [pageIndex]
[pageSizeOptions] (page)="onPage($event)">`. Nouveau Signal `total`
(`response.total`, jamais récupéré jusqu'ici) ; Signal `pages` devenu
inutile et supprimé (`mat-paginator` recalcule lui-même le nombre de
pages). `onPage()` reconvertit `pageIndex` (0-based) en `page` (1-based,
cohérent avec le contrat `?page=1` de l'API). Bonus fonctionnel :
sélection de la taille de page (5/10/20), absente de l'ancien pager.
`.pager`/`go()` supprimés (code mort).

**Fichiers effectivement modifiés.** `tracks-page.ts`, `tracks-page.html`,
`styles.css` ; `compte-rendu/TP2.md` (case AVANCÉ cochée, section
implémentation) ; `RAPPORT_IA_MODELE.md` (cette entrée).

**Preuve de fonctionnement.** `npm run build` réussi.

**Ce que je sais expliquer sans l'agent.** Pourquoi `mat-paginator` est
un composant sans état propre (il faut toujours recharger les données
soi-même au changement de page) ; pourquoi reconvertir l'index 0-based
de Material vers le `page` 1-based de l'API évite une confusion
silencieuse (décalage d'une page).

---

### Entrée 2.13 — Amélioration facultative : suppression avec confirmation + rafraîchissement

**Objectif.** Permettre de supprimer une piste (`DELETE /api/tracks/:id`,
déjà fonctionnel côté backend), avec confirmation avant d'agir.

**Prompt principal (recopié tel quel) :**
> Maintenant j'aimerais implémenter quelques améliorations facultatives,
> à commencer par la supression avec confirmation
>
> C'est good implémente

**Plan validé puis implémenté.** `TrackService.delete(id)`. Confirmation
via `MatDialog` (plutôt qu'un `window.confirm()` basique) — cohérent
avec le reste de la page en Material, implémentée avec un simple
`<ng-template>` dans `tracks-page.html`, sans composant séparé. Point
facultatif suivant du sujet ("rafraîchissement après suppression")
regroupé dans la foulée, car c'est littéralement la même action
(`204` reçu → nettoyage + rechargement) : nettoyage du lecteur si la
piste supprimée était en cours de lecture, recul d'une page si c'était
la dernière piste d'une page non-1, `load()` dans tous les cas.

**Fichiers effectivement modifiés.** `track.service.ts`, `tracks-page.ts`,
`tracks-page.html`, `styles.css` ; `compte-rendu/TP2.md` (2 cases
cochées, section implémentation complète) ; `RAPPORT_IA_MODELE.md`
(cette entrée).

**Preuve de fonctionnement.** `npm run build` réussi. Tests manuels
confirmés par l'utilisateur : suppression normale, et suppression de la
dernière piste d'une page non-1 (recul de page vérifié).

**Ce que je sais expliquer sans l'agent.** Pourquoi regrouper deux points
facultatifs du sujet en une seule implémentation a du sens quand ils
décrivent en réalité la même action vue sous deux angles ; pourquoi
nettoyer l'état du lecteur après suppression évite de laisser l'UI dans
un état incohérent (un lecteur "actif" pointant vers un fichier qui
n'existe plus côté serveur).

---

### Entrée 2.14 — Ajustement UX : lecteur audio déplacé dans la card de la piste

**Objectif.** Déplacer le lecteur `<audio>`, affiché jusqu'ici dans un
bloc unique sous la liste des pistes, directement dans la card de la
piste en cours de lecture.

**Prompt principal (recopié tel quel) :**
> J'ai fait les tests tout est bon. Par contre je me rends compte que ça
> serait mieux de mettre le la barre de lecture du son directement dans
> la card correspondante plutôt que en bas

**Implémentation.** `@if (track.id === playingTrack()?.id && audioUrl())`
ajouté dans chaque card, sous `.track-content` ; bloc "Lecture : titre" +
lecteur global en bas de liste supprimé (redondant avec le badge
"▶ En cours de lecture" déjà présent dans la card concernée).

**Fichiers effectivement modifiés.** `tracks-page.html`, `styles.css` ;
`compte-rendu/TP2.md`/`RAPPORT_IA_MODELE.md` (documentés dans l'entrée
2.11, cette fonctionnalité en faisant partie intégrante du travail sur
les cards).

**Preuve de fonctionnement.** `npm run build` réussi. Confirmé par
l'utilisateur après test manuel ("oui c'est bon").

**Ce que je sais expliquer sans l'agent.** Pourquoi `playingTrack` et
`audioUrl` (deux Signals globaux au composant, pas par piste) suffisent
pour afficher le lecteur au bon endroit malgré une liste de plusieurs
pistes : un seul `@if` par piste compare son id à `playingTrack()?.id`,
donc un seul lecteur s'affiche jamais à la fois, peu importe le nombre
de cards dans la liste.

---

### Entrée 2.15 — Amélioration facultative : filtre par titre (premier changement backend)

**Objectif.** Filtrer la liste des pistes par titre, "de manière assez
basique juste avec la requête backend" (demande explicite de
l'utilisateur).

**Prompts principaux (recopiés tels quels) :**
> je veux bien qu'on fasse le filtre par titre, de manière assez basique
> juste avec la requête backend
>
> oui implémente

**Plan proposé et validé avant codage.** Signalé explicitement : premier
changement backend de toute la session (TP1 et TP2 étaient restés 100%
frontend). Plan : `GET /api/tracks` accepte `title` optionnel (regex
Mongo insensible à la casse), `API_CONTRACT.md` mis à jour dans la même
modification, frontend avec Signal `titleFilter` + champ de recherche.

**Implémentation backend.** `backend/src/app.js` : paramètre `title`
ajouté au filtre Mongoose existant (`ownerId`). Fonction `escapeRegExp()`
ajoutée pour échapper l'entrée utilisateur avant injection dans la
regex — sans ça, un titre comme `.*` matcherait tout, ou un pattern
pathologique pourrait ralentir le serveur (ReDoS). `npm test` (backend) :
2/2 toujours au vert. Vérifié que `app.js` se charge sans erreur
(`node -e "require('./src/app.js')"`) avant de lancer les tests.

**Implémentation frontend.** `TrackService.list(page, limit, title)` ;
Signal `titleFilter`, méthode `applyFilter()` (remet `page` à 1).

**Bug utilisateur signalé, diagnostiqué et corrigé (pas un problème
backend) :**
> ça ne marche pas, j'ai l'impression que la requête passe sans prendre
> en compte el filtre

Diagnostic demandé d'abord : redémarrage du backend oublié (hypothèse
raisonnable vu que c'était le premier changement backend jamais fait
dans cette session) — écartée après vérification des logs serveur et de
l'onglet Network (capture fournie : `GET /api/tracks?page=1&limit=5`,
**sans** `title` du tout). Cause réelle : `<form (ngSubmit)="applyFilter()">`
sur un composant qui n'importe que `ReactiveFormsModule` (pas
`FormsModule`, pas de `[formGroup]`) — ni `NgForm` ni
`FormGroupDirective` ne s'attachent à ce `<form>`, donc `(ngSubmit)` ne
se liait à rien côté Angular ; le clic déclenchait la soumission
**native** du navigateur, qui rechargeait toute l'app (perdant le champ
de recherche), d'où la requête sans filtre observée — en réalité un
tout nouveau chargement initial, pas un vrai appel à `applyFilter()`.
Corrigé en supprimant le `<form>` : `(keyup.enter)` sur l'input et
`(click)` sur le bouton appellent directement `applyFilter()`, sans
aucune soumission de formulaire.

**Fichiers effectivement modifiés.** `backend/src/app.js`,
`API_CONTRACT.md` ; `track.service.ts`, `tracks-page.ts`,
`tracks-page.html`, `styles.css` ; `backend/analyse.md` (description de
la route + table des routes) ; `compte-rendu/TP2.md` (case cochée,
section complète) ; `RAPPORT_IA_MODELE.md` (cette entrée).

**Preuve de fonctionnement.** `npm run build` (frontend) et `npm test`
(backend) réussis. Captures fournies par l'utilisateur (logs backend,
Network) ayant servi au diagnostic du bug `ngSubmit`. Fonctionnement
confirmé par l'utilisateur après correction.

**Ce que je sais expliquer sans l'agent.** Pourquoi `ngSubmit` ne
fonctionne que si `NgForm` (`FormsModule`) ou `FormGroupDirective`
(`[formGroup]`, `ReactiveFormsModule`) sont présents sur le `<form>`, et
pourquoi l'absence silencieuse de liaison peut ressembler à "ça ne fait
rien" plutôt qu'à une erreur visible ; pourquoi échapper une entrée
utilisateur avant de l'injecter dans une regex est nécessaire des deux
côtés (sécurité serveur), pas juste une bonne pratique côté validation
frontend ; pourquoi vérifier l'URL exacte de la requête réseau (pas
seulement son statut) est la première chose à faire quand "ça ne marche
pas" — ça distingue immédiatement un problème serveur (requête correcte,
mauvaise réponse) d'un problème client (requête elle-même incorrecte ou
absente).

---

### Entrée 2.16 — Mise en place d'un harnais de test automatisé, et correctif trouvé grâce à lui

**Objectif.** Répondre à une question méthodologique de l'utilisateur sur
les limites de test de l'assistant, puis mettre en place les capacités
manquantes sur demande.

**Prompts principaux (recopiés tels quels) :**
> il te faudrait quoi pour lancer l'appli et la tester toi même ?
>
> met en place tout

**Diagnostic initial (question précédente).** Expliqué la distinction
entre ce qui était déjà possible sans rien installer (`npm run build`,
`npm test` backend, scripts Node ponctuels, lecture statique du code) et
ce qui manquait pour un vrai pilotage navigateur (Playwright/Chromium,
jamais installés jusqu'ici) — avec le compromis explicite : pollution du
dépôt projet (`package.json`) si installé au mauvais endroit.

**Mise en place.**
1. **`curl`** : déjà disponible, aucune installation. Compte de test
   jetable créé via `POST /api/auth/register`
   (`claude-test-bot@example.com`) pour obtenir un token JWT réutilisable
   sans dépendre des identifiants réels de l'utilisateur.
2. **Playwright + Chromium headless** : installés **exclusivement dans
   le répertoire scratchpad de la session**, jamais dans
   `frontend-starter/` ni `backend/` — décision volontaire pour ne rien
   ajouter au dépôt que l'utilisateur doit rendre. Vérifié que les deux
   serveurs (backend `:3000`, frontend `:4200`) tournaient déjà avant de
   construire le harnais dessus, plutôt que d'en relancer de nouveaux
   (risque de conflit de port).
3. Script de fumée (`smoke-test.js`) écrit et exécuté pour valider le
   harnais de bout en bout : login automatique, navigation vers
   `/tracks`, capture d'écran.

**Découverte immédiate grâce à ce premier test.** La capture du smoke
test montrait `mat-paginator` avec ses textes par défaut en anglais
("Items per page:", "0 of 0"), alors que toute l'application est en
français — un bug trouvé par l'assistant lui-même au tout premier essai
du nouvel outil, pas signalé par l'utilisateur.

**Correction, demandée ensuite ("corrige").** `MatPaginatorIntl`
(mécanisme d'i18n fourni par Angular Material) étendu dans une nouvelle
classe `FrenchPaginatorIntl`, fournie globalement dans `main.ts` (utile
pour tout usage futur de `mat-paginator` ailleurs dans l'app, pas
seulement sur `/tracks`). `npm run build` : succès. **Re-vérifié par
l'assistant lui-même** en relançant le smoke test Playwright après le
correctif — capture confirmant "Pistes par page :" et "0 sur 0" en
français, sans qu'aucun test manuel de l'utilisateur n'ait été
nécessaire pour cette vérification précise.

**Fichiers effectivement modifiés.** `main.ts`,
`shared/i18n/french-paginator-intl.ts` (nouveau) ; `compte-rendu/TP2.md`
(section correctif + section harnais de test, capture) ;
`RAPPORT_IA_MODELE.md` (cette entrée). Rien dans
`frontend-starter/package.json`/`backend/package.json` — le harnais de
test lui-même vit entièrement hors du dépôt.

**Preuve de fonctionnement.** `npm run build` réussi. Deux captures
Playwright (avant/après correctif), prises et vérifiées par l'assistant
sans intervention de l'utilisateur pour cette étape précise — première
fois dans la session qu'une fonctionnalité est validée visuellement sans
capture fournie par l'utilisateur.

**Ce que je sais expliquer sans l'agent.** Pourquoi installer un outil de
test dans le répertoire du projet lui-même (plutôt que dans un espace
séparé) aurait pollué ce qui doit être rendu pour la notation ; pourquoi
`mat-paginator`, comme beaucoup de composants Angular Material, n'a pas
de traduction française par défaut et nécessite un provider `*Intl`
dédié ; la différence entre une vérification que l'assistant peut faire
seul (rendu HTML/CSS statique, capture d'écran) et une vérification qui
reste du ressort de l'utilisateur (ressenti UX, préférence visuelle).

---

## TP3 — Fiabilisation et enrichissement du frontend

> Travail effectué sur la branche Git `TP3`.

### Entrée 3.1 — Mission 7 : fondations de la suite de tests automatisés

**Objectif.** Démarrer le TP3 par la Mission 7 plutôt que dans l'ordre du
sujet, puisque la plupart des autres missions étaient déjà partiellement
couvertes par le TP2 — construire une vraie suite de tests reproductible
et un document de référence (`Tests.md`) pour la suite du TP3.

**Prompts principaux (recopiés tels quels) :**
> on va commencer par la mission 7, les tests automatisés [...] on va
> construire ça et créer un fichier Tests.md qui sera à suivre pour la
> suite. Selon les consignes de la mission 7 et l'expérience que t'as eu
> depuis qu'on a commencé à travailler sur cette appli, tu penses qu'on
> devrait articuler ça comment ?
>
> oui ça me va comme plan mais fait pas la mission 5 tout de suite. Juste
> une précision sur les tests, ils doivent se faire après implémentation
> d'une nouvelle fonctionnalité et à ma demande. Pas besoin de tout revoir
> à chaque fois à part dans les cas où des fonctionnalités pourrait
> interférer avec d'autres, vu que t'as déjà fait un check up maintenant
> on peut considérer que jusqu'ici tout est correctement testé. Les tests
> doivent être complets, back, front etc build appli dans le navigateur

**Règles de travail validées, consignées dans `Tests.md`.** Tests écrits
après l'implémentation d'une fonctionnalité et sur demande explicite
(pas automatiquement à chaque modification) ; tout ce qui précède ce
document (TP1+TP2) considéré comme suffisamment couvert par les tests
manuels déjà faits, pas de reprise rétroactive systématique ; un test
"complet" couvre tous les niveaux concernés (backend si l'API est
touchée, frontend, `npm run build`, vérification navigateur réelle).

**État des lieux trouvé avant d'écrire le moindre test (0:00–0:15 du
déroulé conseillé de la Mission 7).** `npm test` frontend ne fonctionnait
**pas du tout**, pour deux raisons indépendantes du contenu des tests :
1. `jsdom` manquant — `@angular/build:unit-test` (builder Angular pilotant
   Vitest) a besoin d'un environnement DOM, jamais installé dans ce
   starter.
2. `angular.json` incomplet — le target `test` dépend implicitement d'une
   configuration `build:development`, jamais définie (seule une
   configuration par défaut existait).

Les deux corrigés (`npm install -D jsdom` ; ajout d'une configuration
`development` minimale sur le target `build`) avant de pouvoir écrire quoi
que ce soit — exactement le type de "manque identifié" que la Mission 7
demande de repérer en premier.

**Piège découvert en écrivant le premier test.** Les globals Jasmine
(`describe`/`it`/`expect`/`beforeEach`/`afterEach`) ne sont pas injectés
automatiquement par ce setup Vitest, contrairement à l'ancien
Karma+Jasmine — première tentative échouée (`Cannot find name
'describe'`), corrigée en les important explicitement depuis `'vitest'`.

**4 des 7 tests frontend suggérés par le sujet écrits**, sur du code
stable depuis TP1/TP2 (pas une nouvelle fonctionnalité — traités dès la
mise en place du harnais, minimum de 3 déjà dépassé) :
- `AuthService.login()` → corps exact `{ email, password }` + mise à jour
  des Signals `token`/`currentUser` (`auth.service.spec.ts`)
- `TrackService.list()` → `page`/`limit` en query params (`track.service.spec.ts`)
- `authInterceptor` → ajoute `Authorization` si token présent, aucun
  header sinon (`auth.interceptor.spec.ts`)
- `authGuard` → autorise si token, redirige vers `/login` sinon
  (`auth.guard.spec.ts`)

Les 3 restants (erreur affichée par un composant, suppression, upload)
nécessitent soit un composant monté soit les Missions 5/6 pas encore
faites — volontairement laissés en attente, conformément à "pas la
mission 5 tout de suite" et à la règle "tests après implémentation".

**Bonus, motivé par notre historique de bugs réels (pas demandé par le
sujet).** `serverErrorMessage()`, `formatFileSize()`, `formatAudioType()`
— trois fonctions pures de `tracks-page.ts`, jamais exportées jusqu'ici
(donc jamais testables isolément). Exportées (`export function ...`,
aucun changement de comportement) spécifiquement pour ce test. Chaque cas
de test est directement relié à un bug réel trouvé en test manuel pendant
TP1/TP2 (ex. `serverErrorMessage()` reproduit exactement le bug "Failed to
fetch" de TP2, Mission 3) — preuve concrète que ces fonctions méritaient
un test dès le départ.

**Analyse préalable pour l'extension backend (facultative, pas encore
implémentée).** Repéré que le middleware `auth`
(`backend/src/app.js`) ne vérifie que la signature du JWT, jamais
l'existence réelle de l'utilisateur en base — donc la plupart des tests
suggérés (401 sans JWT, JWT invalide, upload sans fichier, type MIME
refusé, pagination) peuvent s'écrire sans connexion MongoDB. Un seul cas
y échappe : l'accès interdit à la piste d'un autre utilisateur, qui a
besoin d'une vraie piste en base. Détail dans `Tests.md`.

**Fichiers effectivement modifiés.** `frontend-starter/angular.json`,
`package.json`/`package-lock.json` (`jsdom`) ; 5 nouveaux fichiers
`*.spec.ts` (`auth.service.spec.ts`, `track.service.spec.ts`,
`auth.interceptor.spec.ts`, `auth.guard.spec.ts`,
`tracks-page.utils.spec.ts`) ; `tracks-page.ts` (3 fonctions passées en
`export`) ; `Tests.md` (nouveau, racine du projet) ; `compte-rendu/TP3.md`
(Mission 7 renseignée) ; `RAPPORT_IA_MODELE.md` (cette entrée).

**Preuve de fonctionnement.** `npm test` (frontend) : 5 fichiers, 15 tests,
tous au vert. `npm run build` (frontend) : succès. `npm test` (backend) :
toujours 2/2 (non touché). Les trois vérifiés par l'assistant lui-même
dans ce tour.

**Ce que je sais expliquer sans l'agent.** Pourquoi `npm test` peut rester
cassé silencieusement pendant tout un projet si personne ne l'exécute
jamais (deux causes indépendantes trouvées ici, aucune liée au contenu
des tests) ; pourquoi des fonctions pures extraites et exportées sont les
tests les moins chers à écrire et à maintenir ; pourquoi un middleware
d'authentification qui ne vérifie que la signature d'un JWT (sans
requête DB) permet de tester toute la chaîne de validation en amont sans
jamais dépendre d'une vraie base de données.

---

### Entrée 3.2 — Mission 6 : progression de l'upload (08/10/2026)

> Assistant : Claude Code, modèle **Claude Opus 5.5** (`claude-opus-5-5`),
> nouvelle session (les entrées précédentes ont été faites avec Claude
> Sonnet 5). Session reprise à partir des fichiers du dépôt
> (`SUJET_ETUDIANT_TP3.md`, `compte-rendu/TP3.md`, `Tests.md`,
> `analyse.md`, `API_CONTRACT.md`, `CLAUDE.md`).

**Objectif.** Afficher la progression de l'upload d'une piste avec les
événements HTTP d'Angular, en distinguant 4 états (aucun upload, en cours
avec pourcentage, réussite, échec), avec les contrôles désactivés et sans
double soumission pendant l'envoi.

**Prompts principaux (recopiés tels quels) :**
> [...] PREMIÈRE ACTION : lis les fichiers ci-dessus, fais `git status`,
> puis résume-moi en quelques lignes où on en est. Ensuite on attaque la
> Mission 6 (progression de l'upload), en commençant par m'expliquer
> l'objectif et repérer le code.
>
> oui le plan est bon je valide et avec le point 5, juste a partir de
> maintenant nouvelle regle, tout ce que tu recenses dans les docs, ajoute
> la date a chaque fois que ce soit le rapport IA les rapports etc
>
> tu as fait les tests de ton cote ou pas ?
>
> jai reussi a tester ca mais pas le reste, fait le toi
>
> oui je valide, par contre faudrait que tu m'expliques les principes de
> tests unitaires et l'autre type de tests
>
> c est toi qui utilise les ports 3000 et 4200 actuellement ?
>
> coupe les
>
> tiens les screen tu peux documenter

**Nouvelle règle de travail (08/10/2026).** Toute entrée ajoutée dans la
documentation (rapport IA, comptes-rendus, `analyse.md`, `Tests.md`) est
désormais datée.

**Plan proposé par l'agent (validé avec le point 5).**
1. `TrackService.upload()` : options de progression + `observe: 'events'`.
2. Garder les Signals existants (`uploading`, `uploadError`,
   `uploadSuccess`) et ajouter un seul Signal `uploadProgress` ; les 4
   états s'en déduisent.
3. Dans le composant, trier les événements par `event.type`
   (`UploadProgress` → pourcentage, `Response` → réussite) ; afficher
   « Finalisation… » à 100 % (octets envoyés mais réponse pas encore
   reçue).
4. Template : `mat-progress-bar` + texte du pourcentage ; titre
   (`title.disable()`), sélecteur et bouton désactivés pendant l'envoi.
5. (facultatif, retenu) Vider le sélecteur de fichier après succès.
6. Build + vérification navigateur avec throttling réseau.
7. Documentation ; test automatisé n°7 seulement sur demande.

**Vérifications réalisées.**
- `npm run build` et `npm test` (15/15) après chaque modification.
- **Harnais Playwright** réinstallé dans le scratchpad de la session
  (jamais dans le dépôt), avec un vrai fichier WAV de ~3 Mo généré et un
  réseau ralenti via le protocole DevTools de Chromium. Scénarios :
  succès avec progression, contrôles désactivés + clic forcé (1 seul
  `POST`), échec réseau (connexion réinitialisée, statut 0), erreur
  serveur (400 simulée), non-régression (lecture audio, suppression),
  absence du JWT et du mot de passe dans la console.
- Captures Network faites par l'utilisateur (Slow 4G) : requête
  `tracks` de type `xhr`, `(pending)` à 14 %, puis `201` après 43,36 s.
- Nettoyage : les 6 pistes créées par le harnais sur le compte de test
  ont été supprimées (6 × `DELETE` → `204`).

**Erreurs ou bugs trouvés.**
1. **Bug réel : la barre restait à 0 %.** La première implémentation
   compilait, passait les tests unitaires et l'envoi réussissait, mais le
   harnais a montré « Envoi : 0 % » pendant ~9 s puis un succès d'un coup.
   Cause, vérifiée dans le code source d'`@angular/common` 22.1.4 : depuis
   Angular 22, `provideHttpClient()` utilise **`fetch` par défaut**, et
   `fetch` ne remonte pas la progression d'un envoi. De plus,
   `reportProgress` est déprécié depuis la v22. Correction validée par
   l'utilisateur : `withXhr()` dans `main.ts` et
   `reportUploadProgress: true` dans le service (erreur explicite
   d'Angular si `withXhr()` est retiré un jour).
2. **Erreur de démarche de l'agent.** Après la première implémentation,
   l'agent a demandé à l'utilisateur de tester sans avoir vérifié
   lui-même dans un navigateur ; c'est la question « tu as fait les tests
   de ton cote ou pas ? » qui a déclenché la vérification Playwright, et
   donc la découverte du bug. Le succès vu par l'utilisateur (première
   capture) ne montrait que l'état final, pas la progression.
3. **Limite du harnais.** Le mode « Offline » de Chromium ne coupe pas une
   requête déjà partie : le premier scénario « coupure réseau » a fini en
   succès de l'upload puis en échec du rechargement de la liste. Remplacé
   par une connexion réinitialisée (`route.abort('connectionreset')`).
4. **Aparté.** Les serveurs `:3000`/`:4200` avaient été lancés à 12:17
   par `npm start` dans un Git Bash, avant cette session (pas par
   l'agent) ; arrêtés à la demande de l'utilisateur, puis relancés par
   lui.

**Fichiers effectivement modifiés.**
`frontend-starter/src/main.ts` (`withXhr()`),
`frontend-starter/src/app/shared/services/track.service.ts`,
`frontend-starter/src/app/components/tracks-page/tracks-page.ts`,
`tracks-page.html`, `tracks-page.css` ; 6 captures
`compte-rendu/captures/tp3-mission6-*.png` ; `compte-rendu/TP3.md`,
`frontend-starter/analyse.md`, `Tests.md`, `RAPPORT_IA_MODELE.md` (cette
entrée). Backend et `API_CONTRACT.md` inchangés.

**Preuve de fonctionnement.** Captures Network
(`tp3-mission6-network-upload-en-cours.png`,
`tp3-mission6-network-upload-201.png`) et captures du harnais
(progression 36 %, échec réseau, erreur serveur), intégrées dans
`compte-rendu/TP3.md`. Build et tests unitaires au vert.

**Ce que je sais expliquer sans l'agent.** Pourquoi un upload avec
progression émet plusieurs événements au lieu d'une seule réponse, et
pourquoi la réussite correspond uniquement à l'événement `Response` ;
comment le pourcentage est calculé (`loaded / total`) ; pourquoi la barre
peut être à 100 % alors que le serveur n'a pas encore répondu ; pourquoi
`fetch` (défaut d'Angular 22) ne suffit pas et qu'il faut `withXhr()` ;
pourquoi un test unitaire avec `provideHttpClientTesting()` n'aurait pas
détecté ce bug alors qu'un test dans un vrai navigateur l'a trouvé
(différence test unitaire / test d'intégration) ; pourquoi
`title.disable()` plutôt que `[disabled]` sur un contrôle de Reactive
Forms.

---

### Entrée 3.3 — Mission 5 : suppression d'une piste (08/10/2026)

> Assistant : Claude Code, modèle Claude Opus 5.5 (`claude-opus-5-5`).
> La base (bouton, `MatDialog`, `deletingId`, rechargement, nettoyage du
> lecteur) datait du TP2 ; cette entrée couvre ce qui manquait.

**Objectif.** Compléter la suppression : messages de succès/erreur via
`MatSnackBar`, gestion explicite d'une piste déjà supprimée ailleurs ou
n'appartenant pas à l'utilisateur (le backend renvoie `404`), et
explication de pourquoi le guard et l'interface ne suffisent pas à
sécuriser la suppression.

**Prompts principaux (recopiés tels quels) :**
> oui passons a la mission 5
>
> oui fait tout ca

**Plan proposé par l'agent (validé, y compris la création d'un second
compte de test).** Lecture préalable de la route `DELETE` du backend
(`findOneAndDelete({ _id, ownerId })` → `404` si rien trouvé, `500` si le
fichier n'a pas pu être effacé du disque).
1. `inject(MatSnackBar)` dans le composant.
2. Méthode `afterTrackRemoved(track)` regroupant le nettoyage existant
   (lecteur, recul de page, `load()`).
3. Réaction selon le statut : `204` succès, `404` message « n'existe plus
   ou ne vous appartient pas » + rechargement, `500` message du backend +
   rechargement, `0`/autre « Suppression impossible » sans rechargement,
   `401` laissé à l'intercepteur.
4. Retirer le Signal `deleteError` (remplacé par la SnackBar).
5. Garde anti double-clic dans `confirmDelete()` (deux fenêtres de
   confirmation possibles).
6. Vérifications : build, tests, Playwright (succès, 404 avec deux
   onglets, réseau, lecteur, console), `curl` avec un second compte
   (`claude-test-bot2@example.com`) pour le cas « pas à moi ».
7. Documentation datée ; test automatisé n°6 seulement sur demande.

**Vérifications réalisées.**
- `npm run build` et `npm test` (15/15) après chaque modification.
- `curl` avec deux comptes : bot2 supprime la piste de bot1 → `404`, et
  bot1 lit toujours son audio (`200`) ; sans token → `401` ; token
  falsifié → `401` ; bot1 supprime → `204`, puis une 2ᵉ fois → `404`.
- Harnais Playwright (scratchpad, hors dépôt) : succès (`204`, SnackBar
  verte, carte disparue) ; piste fantôme avec deux onglets (`404`,
  SnackBar rouge, carte disparue dans l'onglet B) ; erreur réseau
  (SnackBar, carte conservée, bouton réactivé) ; lecteur retiré quand on
  supprime la piste en cours de lecture ; ni JWT ni mot de passe en
  console.
- **Garde anti double-clic prouvée par comparaison** : même scénario
  (deux clics dans la même milliseconde) lancé sur le code **sans** la
  garde (2 fenêtres) puis **avec** (1 fenêtre).
- Nettoyage : toutes les pistes de test supprimées.

**Erreurs ou bugs trouvés.**
1. **Bouton « OK » de la SnackBar vert sur rouge.** La règle globale
   `button` de `styles.css` excluait les boutons Material par leurs
   attributs (`mat-button`…), mais Material 22 utilise `matButton` dans
   la SnackBar. Correction : `:not(.mat-mdc-button-base)`. **Effet de bord
   signalé à l'utilisateur** : les flèches du paginateur, qui avaient
   reçu ce fond vert par erreur depuis le TP2, ont retrouvé leur style
   Material normal.
2. **Le vrai double-clic ne reproduisait pas le bug** : avec la souris,
   le second clic tombe sur le fond grisé de la fenêtre, qui la referme
   (0 fenêtre). Le bug n'apparaît qu'avec deux clics plus rapides que
   l'affichage de la fenêtre ; scénario adapté en conséquence.
3. **Erreur de l'agent dans le harnais** : le premier script de
   nettoyage n'a supprimé qu'une piste sur quatre, car Python sous
   Windows termine chaque id par un retour chariot (`\r`) qui cassait
   l'URL ; des doublons ont fait échouer le relancement. Corrigé avec
   `tr -d '\r'`.

**Fichiers effectivement modifiés.**
`frontend-starter/src/app/components/tracks-page/tracks-page.ts`,
`tracks-page.html` (bloc `deleteError` retiré),
`frontend-starter/src/styles.css` (styles SnackBar + exclusion des boutons
Material) ; 5 captures `compte-rendu/captures/tp3-mission5-*.png` ;
`compte-rendu/TP3.md`, `frontend-starter/analyse.md`, `Tests.md`,
`RAPPORT_IA_MODELE.md` (cette entrée). Backend et `API_CONTRACT.md`
inchangés. Compte de test `claude-test-bot2@example.com` créé dans la base
de développement.

**Preuve de fonctionnement.** Tableaux attendu/observé (`curl` et
navigateur) et captures (confirmation, SnackBar de succès, piste fantôme
404, erreur réseau) dans `compte-rendu/TP3.md`, plus la capture Network
faite par l'étudiant (`DELETE /api/tracks/:id` → `204 No Content`,
`tp3-mission5-network-delete.png`, aucun JWT visible).

**Ce que je sais expliquer sans l'agent.** Pourquoi le backend renvoie le
même `404` pour « supprimée » et « pas à moi » (ne pas révéler
l'existence d'une piste) ; pourquoi le frontend recharge la liste après
un `404` mais pas après une erreur réseau ; pourquoi le guard et
l'interface sont contournables et où se trouve la vraie protection (JWT
signé + filtre `ownerId` issu du token) ; pourquoi une SnackBar a besoin
d'un style global (rendue dans un overlay hors du composant) ; d'où
venait le risque de double fenêtre de confirmation.

---

### Entrée 3.4 — Mission 7 (fin) : tests de composant et extension backend (08/10/2026)

> Assistant : Claude Code, modèle Claude Opus 5.5 (`claude-opus-5-5`).

**Objectif.** Écrire les 3 tests frontend restants du sujet (composant qui
affiche une erreur, suppression, upload avec progression), maintenant que
les Missions 5 et 6 sont implémentées, ainsi que les 6 tests backend
facultatifs.

**Prompt principal (recopié tel quel) :**
> fait tout les tests

**Plan suivi par l'agent.** Pas de nouveau plan à valider (demande
explicite, cadre déjà fixé dans `Tests.md`) :
1. Un fichier de test de composant `tracks-page.spec.ts` (convention du
   projet : à côté du fichier testé), faux backend
   `provideHttpClientTesting()`, `MatDialog` et `MatSnackBar` remplacés sur
   l'instance réellement injectée dans le composant.
2. Les tests backend dans le fichier existant `backend/test/api.test.js`,
   **sans MongoDB** : tokens signés avec le secret de développement, et
   méthodes du modèle `Track` simulées (`mock.method` de `node:test`) pour
   la pagination et l'accès interdit. Code du backend non modifié.
3. Vérification croisée par introduction volontaire de bugs.
4. `npm test` (front + back), `npm run build`, documentation datée.

**Vérifications réalisées.**
- Frontend : 6 fichiers, **25 tests au vert** (10 nouveaux). Backend :
  **8 tests au vert** (6 nouveaux). `npm run build` OK.
- **Vérification croisée** (les tests étaient tous verts du premier coup,
  ce qui ne prouve rien s'ils ne peuvent pas échouer) : 5 bugs introduits
  un par un, chacun a fait échouer exactement le test attendu — `404` sans
  rechargement, pourcentage sans `× 100`, garde anti double-envoi retirée
  (front) ; `DELETE` sans filtre `ownerId`, `limit` non bornée (back).
  Fichiers restaurés à l'identique, vérifié avec `cmp` et `git diff`.
- Aucun fichier laissé dans `backend/data/uploads` par les tests (même
  nombre de fichiers avant/après).
- La vérification navigateur des fonctionnalités testées avait déjà été
  faite (entrées 3.2 et 3.3) ; ces tests ne modifient pas le code de l'app.

**Erreurs ou choix à signaler.**
1. **Accès interdit sans vraie base.** `Tests.md` prévoyait que ce test
   nécessitait MongoDB. Choix fait : simuler `Track.findOne` /
   `findOneAndDelete` en reproduisant le filtre `{ _id, ownerId }`. Le
   test prouve que la route utilise l'identité du **token** et réagit
   correctement, mais pas que MongoDB applique le filtre ; cette partie
   avait été prouvée par `curl` avec deux comptes (entrée 3.3). Écartés :
   `mongodb-memory-server` (dépendance lourde pour un test facultatif) et
   la base Atlas réelle (pollution des données).
2. **Erreur de démarche de l'agent** : un premier jet du test « JWT
   invalide » contenait une requête `DELETE /api/tracks` sans id (route
   inexistante) acceptant `401` ou `404` — assertion trop lâche, retirée
   avant exécution.
3. Deux scripts d'édition de documentation ont échoué (découpage du
   shell, puis une ligne de tableau mal sélectionnée) **avant** toute
   écriture ; corrigés et relancés, aucune modification partielle.

**Fichiers effectivement modifiés.**
Création de `frontend-starter/src/app/components/tracks-page/tracks-page.spec.ts` ;
`backend/test/api.test.js` (6 tests ajoutés, code applicatif du backend
inchangé) ; `Tests.md` (inventaires, rapport attendu/observé, vérification
croisée) ; `compte-rendu/TP3.md` ; `frontend-starter/analyse.md` ;
`backend/analyse.md` (arborescence) ; `RAPPORT_IA_MODELE.md` (cette
entrée).

**Preuve de fonctionnement.** Sorties de `npm test` : frontend
`Test Files 6 passed (6) / Tests 25 passed (25)`, backend
`tests 8 / pass 8 / fail 0`. Tableaux attendu/observé dans `Tests.md`.

**Ce que je sais expliquer sans l'agent.** Comment simuler une réponse,
une erreur HTTP ou un événement de progression avec `HttpTestingController`
(`flush`, `error`, `event`) ; pourquoi chaque test commence par répondre au
`GET` lancé par le constructeur ; pourquoi `httpMock.verify()` /
`expectNone()` prouvent qu'aucune requête inattendue n'est partie ; ce
qu'un mock de `Track` permet de prouver et ce qu'il ne prouve pas ;
pourquoi des tests qui ne peuvent pas échouer ne valent rien, et comment
la vérification croisée le montre.

---

### Entrée 3.5 — Clôture du TP3 : commit, check-up, merge dans `main`, README unique (08/10/2026 et 16/10/2026)

> Assistant : Claude Code, modèle Claude Opus 5.5 (`claude-opus-5-5`).

**Objectif.** Livrer la partie TP1-TP3 : commiter et pousser le travail,
faire un contrôle complet avant le merge, merger `TP3` dans `main`, puis
préparer le versionnement (V1 = TP1-TP3, V2 = TP4-TP6) en commençant par
un README unique qui explique l'organisation du projet.

**Prompts principaux (recopiés tels quels) :**
> commit et push tout ca mais garde la branche TP3 pour l instant
>
> ok fais un check up avant de merge et commit pour qu'on s'assure que tout
> soit bon
>
> on est d'accord tout est commit et push dans le main ?
>
> c'est ok. Bon maintenant pour la suite, il y a les TP 4-5-6 dans lesquels
> on va passer un cap et personnaliser beaucoup plus l'application. Mais je
> dois d'abord rendre la partie 1-2-3. On va continuer à travailler sur ce
> même projet donc je pense qu'il faudrait versionner le projet, l'état
> actuel serait la V1, ensuite on travaille sur la partie 4-5-6 comme on a
> procédé jusqu'ici et à la fin ce sera notre V2, comme ça j'aurais accès
> aux deux versions à tout moment depuis github
>
> ok attends avant de faire ça, on va gérer les fichiers README. Déjà on va
> en garder un seul à la racine, et c'est lui qui va expliquer comment on a
> organisé notre travail avec les liens vers les bons fichiers, les comptes
> rendu le rapport IA le tests.md et tout ce qui va bien avec une petite
> explication à chaque fois
>
> avec b

**Ce qui a été fait.**
1. **08/10/2026 — commit `3b85a11`** sur `TP3` (Missions 5, 6, 7 + doc +
   captures), poussé ; `main` non touché, comme demandé.
2. **16/10/2026 — check-up avant merge** : arbre propre, `main` inchangé
   depuis le TP2 (merge en avance rapide possible) ; tests frontend 25/25,
   backend 8/8, build sans avertissement ; scénarios navigateur des
   Missions 5 et 6 rejoués (serveurs lancés pour l'occasion puis arrêtés) ;
   aucun secret dans ce qu'ajoute le TP3 ; `.env` non suivi ; backend
   modifié uniquement dans `test/` et `analyse.md`.
3. **Commit `fff3c41`** (corrections de doc trouvées au check-up), puis
   **merge `TP3` → `main` en avance rapide**, comme pour TP1/TP2 ; les deux
   branches poussées et identiques ; `TP3` conservée.
4. **Versionnement proposé** : tag annoté `v1.0` sur `main` (puis `v2.0` à
   la fin du TP6), une branche par TP ; la doc doit être mise à jour
   **avant** de poser le tag pour que la V1 décrive sa propre version.
   Mis en attente à la demande de l'utilisateur, le temps de refaire le
   README.
5. **README unique** : `README.md` racine réécrit (présentation, versions,
   démarrage, tests, méthode de travail, carte des documents avec une
   explication par fichier, les trois types de documents, conventions) ;
   `compte-rendu/README.md` supprimé, son contenu utile (tableau
   analyse / compte-rendu / rapport IA, conventions de captures) fusionné
   dans le README racine.

**Vérifications réalisées.** Variables d'environnement lues par le code
(`MONGODB_URI`, `JWT_SECRET`, `PORT`) avant de les documenter ; `.env`
bien ignoré par `backend/.gitignore` ; titres des comptes-rendus relus pour
que les résumés du README soient exacts ; existence de chaque lien du
README vérifiée ; aucune autre page ne liait `compte-rendu/README.md`
(seules des mentions historiques dans l'entrée 0.3, laissées telles
quelles).

**Erreurs ou bugs trouvés.**
1. **Erreur de l'agent dans `Tests.md`** (rapport du 08/10) : il
   affirmait que le test de l'intercepteur couvrait le `401` →
   déconnexion. Faux : seuls « token présent » et « token absent » sont
   testés. Trouvé au check-up en relisant les tests avant de rédiger le
   point oral 5, corrigé en le signalant dans le document. La gestion du
   `401` avait bien été vérifiée à la main au TP1 (point 10).
2. Chiffres périmés dans `compte-rendu/TP3.md` (« 4/7 », « 5 fichiers,
   15 tests ») et points oraux 4 et 5 vides : corrigés.
3. **`node_modules/` versionné à la racine** (559 fichiers, depuis le
   commit « Fin TP1 », via un `package.json` racine ne contenant que
   `mongodb`, utilisé par aucun code). Signalé ; l'utilisateur a choisi de
   ne rien toucher.
4. **Ancien README faux sur 4 points** : `cp .env.example .env` alors que
   ce fichier n'existe plus (supprimé avant le TP1, signalé dès l'entrée
   0.1), phrase tronquée, « aucun `node_modules` inclus » (faux),
   `RAPPORT_IA_MODELE.md` présenté comme un modèle vide. Option retenue
   par l'utilisateur (**b**) : ne pas recréer `.env.example`, décrire le
   contenu de `.env` directement dans le README. `ATLAS_SETUP.md` (fourni
   avec le sujet) mentionne toujours `.env.example` : non modifié, une
   note dans le README l'explique.
5. Les serveurs lancés pour le check-up ont survécu à l'arrêt de `npm`
   (sous Windows, les processus `node` enfants restent actifs) : arrêtés
   ensuite par leur port, après vérification de leur heure de démarrage.

**Fichiers effectivement modifiés.** `Tests.md`, `compte-rendu/TP3.md`
(check-up) ; `README.md` (réécrit) ; `compte-rendu/README.md` (supprimé) ;
`RAPPORT_IA_MODELE.md` (cette entrée).

**Preuve de fonctionnement.** `git rev-parse` : `main`, `origin/main`,
`TP3` et `origin/TP3` sur le même commit `fff3c41` après le merge. Sorties
des tests et du build dans le check-up. README lisible sur la page
d'accueil du dépôt GitHub.

**Ce que je sais expliquer sans l'agent.** La différence entre une
branche (qui avance) et un tag (fixe) ; pourquoi un merge en avance rapide
ne crée pas de commit de merge ; pourquoi la doc doit être à jour avant de
poser le tag d'une version ; pourquoi `.env` ne doit jamais être versionné
et comment on le vérifie (`git check-ignore`) ; pourquoi relire les tests
avant de les décrire.

---

## V2 — Mini projet TP4 à TP6 : Card Vault

> Travail effectué sur la branche Git `V2`. Assistant : Claude Code, modèle
> Claude Opus 5.5 (`claude-opus-5-5`). Synthèse : `REPORT.md` ; journal :
> `compte-rendu/V2.md`.

### Entrée V2.0 — Conception du projet (points 1 à 4 du sujet) et étape 0 (23/10/2026 au 01/11/2026)

**Objectif.** Appliquer la démarche imposée par le sujet : discuter avec
l'assistant des fonctionnalités, des interfaces, des choix techniques et du
découpage **avant** toute implémentation ; puis préparer le dépôt (étape 0).

**Prompts principaux (recopiés tels quels, réponses aux questions à choix
indiquées entre crochets) :**
> ok du coup pour être sur on continue à travailler sur le projet tel qu'il
> est et on créera la V2 à la fin ?
>
> ok c'est nickel comme ça, avant de commencer la partie 4-5-6 est un peu
> particulière car c'est une partie un peu plus libre. Donc tout va se
> faire en même temps. Je vais te partager le pdf des consignes puis on va
> réfléchir à un plan et mettre à jour ce qu'il faut avant de travailler
>
> aussi crée toi un fichier sujet 4-5-6 en md à partir de ça pour rester
> homogène *(avec le PDF de consignes joint)*
>
> [Orientation] Alors justement, il faut qu'on réfléchisse à quoi faire
> exactement, j'ai quelqued idées mais je suis pas sûr. Je pensais partir
> sur un réseau social avec partage de fichiers image sur. Ce qui est sûr
> c'est que je veux rester sur un type de fichiers et que ça soit pas de la
> musique ni de la vidéo.
>
> Le sur c'était une coquille un mot en trop. Mais du coup mon idée partait
> autour des cartes pokémon. L'utilisateur aurait un profil sur lequel il
> pourrait partager des albums photos de ses cartes pokémon avec certains
> thèmes prédéfinis. Ses amis poiurraient consulter son profil, liker les
> albums et laisser un petit commentaire.
>
> [Visibilité : Par album] [Thèmes : il y aurait plusieurs thèmes]
> [Interactions : Amis uniquement]
>
> Attends avant de continuer à réfléchir à tout ça il faut voir si
> techniquement certains points sont réalisables et pas trop compliqués à
> mettre en place. Comment m'assurer que l'utilisateur upload uniquement
> des "photos de cartes pokémon" ? que lorsqu'il crée son album les photos
> correspondent bien au thème ?
>
> ok ça me va on part sur l'API publique TCGdex, on verra la solution de
> repli plus tard. maintenant décidons nous sur les fonctionnalitées
> attendues, je vais te faire un petit listing de ce que j'ai en tête et on
> affinera au fur et à mesure.
>
> alors question social je pense qu'on va partir sur du paratge plutôt
> full privé pour l'instant, seul mes amis peuvent voir mes albums les
> liker et les commenter, seulement si l'album est public (ici public veut
> donc dire visible par mes amis), dans le cas d'un album privé je suis le
> seul à pouvoir le voir, ça pourrait être utile pour construire son album
> petit à petit avant de laisser les autres le voir. Je peux bien sûr
> supprimet les likes et commentaires que je met ainsi que ceux que je
> reçois sur un de mes albums. concernant les thèmes, on va commencer
> simple on ajoutera des choses plus tard, du coup type et/ou série (avec
> l'extension si possible)
>
> 1. Oui on peut les autoriser même si le but n'est pas de construire un
> deck il existe de belles cartes energies,dresseus objets etc mai faudrait
> réfléchir à leur classification 2. Oui on exclut cette série. Et
> concernant l'écart avec le sujet, ilfaut qu'on réadapte pour coller avec
>
> normalement les énergies ont toutes un type, c'est le principe énergie
> feu pour un pokémon feu etc, sinon le reste me convient
>
> oui on passe au point 2
>
> [Album : Classeur 3×3] [Ajout de carte : Carte puis photo]
> [Navigation : Barre du haut] [Nom : Card Vault] [Thème : Sombre « holo »]
>
> oui on peut y aller juste sur l'interface on va essayer d'utiliser un max
> les materials de angular et faire quelque chose de vraiment propre, que
> l'album soit vraiment beau à voir et que rendu des images soit embelli
> par l'interface.
>
> [Images : URL signée + sharp] [Audio V1 : Le supprimer]
> [Règles : Oui, toutes]
>
> n    nettoi tout ce qui concerne l'audio et les utilisateurs aussi
>
> [Données : Nouvelle base card-vault] [Compte démo : Le garder]

**Démarche suivie par l'agent.** Transcription fidèle du PDF dans
`SUJET_ETUDIANT_TP456.md` (sans rien ajouter), puis les 4 points du sujet
dans l'ordre, avec des questions à choix pour chaque décision
structurante. Chaque affirmation technique a été **vérifiée avant d'être
proposée** : appels réels à l'API TCGdex (recherche, cartes, séries,
extensions, types, échantillon aléatoire de 25 Énergies), test de l'API
concurrente pokemontcg.io (erreur 500 ce jour-là), inventaire de la base
MongoDB en lecture seule avant toute suppression.

**Décisions** (détail et justifications : `REPORT.md`, sections 2 à 5) :
Card Vault, albums en classeur 3×3, public (tous) / privé (partage avec
des amis choisis, arrêt possible), réactions réservées aux amis, cartes
choisies dans TCGdex via le backend, règle de cohérence de thème, URL
signées + `sharp`, suppression de l'audio, 9 étapes.

**Erreurs, désaccords et corrections.**
1. **Le premier modèle social de l'utilisateur ne couvrait pas le sujet**
   (« public » visible par les amis seulement, pas de partage choisi, pas
   d'arrêt de partage). Signalé par l'agent avec un tableau phrase par
   phrase et trois options ; l'utilisateur a choisi de réadapter.
2. **Correction de l'utilisateur sur les Énergies** : l'agent proposait de
   les traiter comme « sans type » à cause de données TCGdex incomplètes ;
   l'utilisateur a rappelé que toute Énergie a un type. Vérification sur
   un échantillon : le type manque souvent dans les données mais figure
   dans le nom → règle « `types`, sinon déduit du nom, sinon sans type ».
3. **Faisabilité** : l'agent a déconseillé de vérifier par IA de vision
   qu'une photo montre une carte Pokémon (hors périmètre, payant, non
   déterministe, difficile à tester) au profit du catalogue TCGdex.
4. **Suppression des données** : la demande « nettoie tout ce qui concerne
   l'audio et les utilisateurs » était irréversible (5 comptes, dont deux
   de l'utilisateur). Inventaire fait d'abord, puis proposition d'une
   alternative sans perte retenue par l'utilisateur : nouvelle base
   `card-vault`. Découverte au passage : l'URI ne contenait pas de nom de
   base, l'application V1 utilisait la base par défaut `test`.
5. Deux erreurs de script de l'agent, sans conséquence : identifiants
   suivis d'un retour chariot (Windows) cassant les URL TCGdex, et script
   d'inventaire lancé hors du dossier `backend/` (module `mongoose`
   introuvable). Corrigés.

**Fichiers effectivement modifiés (étape 0).** Création de
`SUJET_ETUDIANT_TP456.md`, `REPORT.md`, `compte-rendu/V2.md` ;
mise à jour de `README.md`, `Tests.md`, `frontend-starter/AGENTS.md`,
`frontend-starter/CLAUDE.md`, `RAPPORT_IA_MODELE.md` (cette section).
Hors dépôt : `backend/.env` (nom de base → `card-vault`, URI jamais
affichée ; copie temporaire supprimée après vérification).

**Preuve de fonctionnement.** Connexion vérifiée à la base `card-vault`,
vide. Branche `V2` créée depuis `main` (`b793e8e`, tag `v1.0`).

**Ce que je sais expliquer sans l'agent.** Pourquoi on ne peut pas
vérifier facilement le contenu d'une photo, et ce qu'on vérifie à la
place ; pourquoi le contrôle du thème doit être fait côté serveur ;
pourquoi `<img>` impose des URL signées pour des images privées ; ce que
retirent les métadonnées EXIF ; pourquoi changer de base plutôt que
supprimer les données ; l'écart entre mon premier modèle social et le
sujet, et comment il a été corrigé.

### Entrée V2.1 — Étape 1 : retrait de l'audio, identité Card Vault, navigation (01/11/2026)

**Objectif.** Repartir d'une base propre : supprimer toute la partie audio
(backend, frontend, tests, fichiers), donner à l'application son identité
Card Vault (thème Material sombre « holo », navigation) et poser les pages
d'attente des étapes suivantes.

**Prompts principaux (recopiés tels quels, réponse à choix entre
crochets) :**
> on passe à l'étape 1 c'est bon
>
> [Palette : Violet / cyan]
>
> oui go
>
> essaye le theme bleu dore que tu m avais propose celui la fait trop 'IA'
> generique
>
> un bleu moins hoographique peut etre
>
> bon ca va comme ca pour l instant on pourra readapter plus tard si besoin

**Plan proposé par l'agent (validé).** Après un inventaire du code audio
(57 lignes concernées dans `app.js`, 14 fichiers frontend) :
1. backend : supprimer `Track`, les routes `/api/tracks`, la configuration
   Multer audio, `escapeRegExp` (plutôt que garder du code mort) et les
   5 fichiers audio ; réorienter les tests `401` vers `/api/users/me` ;
2. frontend : supprimer la page de pistes, `TrackService`, `Track`, les
   MP3 de test ; garder `withXhr()`, `Page<T>`, `FrenchPaginatorIntl` ;
   déplacer `serverErrorMessage()` dans `shared/utils` ;
3. identité : thème Material sombre, `styles.css` refait, `MatToolbar`
   + `MatMenu` + menu mobile, formulaires en Material, pages d'attente ;
4. nouveaux tests (barre du haut, connexion, routes) ;
5. build, navigateur, documentation.
Avant d'exécuter, l'agent a redemandé confirmation pour les deux
suppressions irréversibles ou hors Git (fichiers de `data/uploads`).

**Vérifications réalisées.**
- Backend 6/6, frontend 23/23, build sans avertissement.
- **Vérification croisée** : 5 bugs introduits volontairement, chacun
  devant faire échouer un test (voir l'erreur 1 ci-dessous).
- Harnais Playwright (scratchpad, hors dépôt), base `card-vault` vierge :
  11 vérifications (redirection visiteur, thème et police d'icônes
  calculés, inscription, navigation et lien actif, menu profil, SnackBar,
  mobile 390 px, ancienne URL `/tracks`, déconnexion, compte de
  démonstration recréé, console sans secret).
- Relecture des captures : deux, prises pendant l'animation d'ouverture
  (menu, SnackBar), ont été refaites ; mots de passe uniquement sous forme
  de points.

**Erreurs ou bugs trouvés.**
1. **Un test qui ne pouvait pas échouer (erreur de l'agent).** Le test
   « la page Recherche est protégée » passait encore une fois le guard
   retiré. Diagnostic par un test volontairement en échec :
   `expect(undefined).toContain(x)` **réussit** avec la version de Vitest
   du projet. Corrigé (`toEqual([authGuard])`) ; même correction pour les
   tests du message d'erreur de connexion (`?? ''`), puis mutation
   « message non affiché » pour le prouver. En remontant l'historique,
   l'agent a trouvé **5 assertions de la V1** (TP3) écrites avec ce même
   motif : l'affichage qu'elles prétendaient vérifier n'était pas
   garanti. Documenté dans `Tests.md` ; une première rédaction de l'agent
   annonçait « trois » assertions compensées par une vérification d'état,
   corrigée à « deux » après relecture du code.
2. **Une ligne de vérification surévaluée (erreur de l'agent)** :
   « avatar mis à jour » alors que l'initiale n'avait pas changé
   (*ClaudeTestBot* → *ClaudeTestBot V2*). Remplacé par ce qui était
   réellement prouvé : le nouveau pseudo affiché.
3. **Icônes** : `index.html` charge *Material Symbols Outlined* mais
   `<mat-icon>` utilise par défaut `material-icons` ;
   `MAT_ICON_DEFAULT_OPTIONS` ajouté, police vérifiée dans le navigateur.
4. Le fichier `.gitkeep` de `data/uploads` n'avait jamais été versionné :
   sans conséquence, le dossier est créé au démarrage.
5. **Thème rejeté par l'utilisateur après essai.** Le violet / cyan
   « holo » (recommandé par l'agent) a été jugé trop « IA générique ».
   Passage à l'option or / bleu nuit : les palettes Material prédéfinies
   n'ayant pas de doré (`yellow` = jaune citron, vérifié dans
   `_palettes.scss`), l'agent a utilisé le générateur officiel
   `ng generate @angular/material:theme-color` (or `#C9A24D`, bleu
   `#4A78C2`, neutre bleu nuit `#1B2236`). Second retour (« un bleu moins
   holographique ») : le bleu pastel irisé du dégradé remplacé par un
   reflet or métallique ; variables renommées `--cv-gold` / `.cv-gold-text`
   pour que le code reste juste. Captures refaites.

**Fichiers effectivement modifiés.**
Backend : `src/app.js`, `src/models/Track.js` (supprimé),
`test/api.test.js`, `analyse.md` ; `data/uploads` vidé (hors Git).
Frontend : `main.ts`, `index.html`, `material-theme.scss`, `styles.css`,
`_theme-colors.scss` (généré), `routes.ts` (+ `routes.spec.ts`), composants `app` (+ spec),
`login-page` (+ spec), `register-page`, `profile-page`,
`placeholder-page` (nouveau), `shared/utils/http-error.ts` (+ spec),
`auth.interceptor.spec.ts`, `page.model.ts`, `analyse.md` ; supprimés :
`tracks-page/`, `track.service(.spec).ts`, `track.model.ts`,
`fichiers-audio-de-test/`. Racine : `API_CONTRACT.md`, `README.md`,
`Tests.md`, `REPORT.md`, `compte-rendu/V2.md`, 5 captures
`v2-etape1-*.png`, `RAPPORT_IA_MODELE.md` (cette entrée).

**Preuve de fonctionnement.** Sorties de `npm test` (back 6/6, front
23/23) et de `npm run build` ; tableau des vérifications navigateur et
captures dans `compte-rendu/V2.md`.

**Ce que je sais expliquer sans l'agent.** Pourquoi supprimer le code
audio plutôt que le garder « au cas où » ; comment `mat.theme()` et
`color-scheme: dark` produisent un thème sombre ; pourquoi un seul
composant de page d'attente piloté par `data` de route ; pourquoi la
SnackBar exige un style global ; pourquoi un test qui ne peut pas échouer
ne prouve rien, et comment `toContain` sur `undefined` en a produit un.

### Entrée V2.2 — Étape 2 : albums (01/11/2026)

**Objectif.** Permettre de créer, consulter, modifier et supprimer ses
albums, avec un thème facultatif (type, série, extension issus du
catalogue TCGdex et vérifiés par le serveur) et une visibilité (privé ou
public). Les cartes arrivent à l'étape 3.

**Prompts principaux (recopiés tels quels, réponses à choix entre
crochets) :**
> oui tu peux push eet arreter les serveurs
>
> oui on passe a l etape 2
>
> [Thème : Facultatif] [Navigation : Dans la barre]
> [Suppression : Confirmation simple]
>
> oui

**Plan proposé par l'agent (validé).** Vérification préalable des données
réelles de TCGdex (19 séries dont Pocket, extensions avec logos et nombre
de cartes, 11 types, comportement 404, en-têtes de cache). Backend :
service TCGdex avec mémoire 24 h et `502`, routes `/api/catalog`, modèle
`Album`, validation du thème par le serveur, `canView`, CRUD
`/api/albums` en `404` pour un non-propriétaire. Frontend : `AlbumService`,
`CatalogService`, « Mes albums », fenêtre de formulaire (extension
dépendante de la série), page d'album. Tests des deux côtés, vérification
croisée, navigateur, documentation.

**Vérifications réalisées.**
- Backend 29/29 (sans MongoDB ni vrai TCGdex : faux `fetch` limité aux URL
  TCGdex), frontend 56/56, build sans avertissement.
- **Vérification croisée : 13 bugs introduits volontairement** (6 backend,
  7 frontend), tous détectés après ajout d'un test (voir erreur 2).
- Harnais Playwright (scratchpad, hors dépôt), **vrai catalogue TCGdex**,
  deux comptes : 12 vérifications (création avec les 4 formes de thème,
  modification pré-remplie, album public vu par un autre compte sans
  actions, album privé introuvable, suppression, catalogue demandé une
  seule fois pour 5 ouvertures du formulaire, mobile, console sans
  secret).

**Erreurs ou bugs trouvés.**
1. **Bug réel : `<base href="/">` absente d'`index.html`** depuis le
   starter. Ouvrir directement `/albums/:id` chargeait les fichiers de
   l'application depuis `/albums/` → page blanche. Invisible pour le
   premier compte (navigation interne), révélé par le second compte qui
   ouvrait l'adresse directement ; l'API répondait pourtant `200` (vérifié
   par `curl`), ce qui a orienté le diagnostic vers le navigateur
   (console : « Refused to apply style from …/albums/styles.css »).
2. **Test manquant (erreur de l'agent)** : la mutation « champ de thème
   vide envoyé » n'a fait échouer aucun test, car tous choisissaient un
   type. Test « création sans thème » ajouté.
3. **Défauts visuels repérés par l'agent sur ses propres captures** :
   fenêtre de formulaire coupée à gauche (`min-width` du formulaire
   supérieure à la fenêtre → taille fixée à l'ouverture,
   `ALBUM_DIALOG_CONFIG`) ; titre doré terne (dégradé étalé sur toute la
   ligne → `inline-block`, extrémités du dégradé éclaircies).
4. **Test lent** : avec le bug « `canView` laisse tout voir », un test mettait
   10 s à échouer (requête vers une base absente) ; simulation ajoutée.
5. **Erreur de manipulation de l'agent** : une commande mal écrite a lancé
   le scénario navigateur deux fois, créant des albums en double sur le
   compte de test ; nettoyés par l'API puis scénario relancé une fois.

**Fichiers effectivement modifiés.**
Backend : `src/app.js`, nouveaux `src/errors.js`, `src/access.js`,
`src/models/Album.js`, `src/routes/albums.js`, `src/routes/catalog.js`,
`src/services/tcgdex.js`, `src/services/theme.js` ; tests `test/helpers.js`,
`access.test.js`, `catalog.test.js`, `albums.test.js` ; `analyse.md`.
Frontend : `index.html`, `styles.css`, `routes.ts` (+ spec), `app.ts`
(+ spec), nouveaux `albums-page/`, `album-page/`, `album-form-dialog/`,
`shared/components/` (album-cover, theme-chips, confirm-dialog),
`shared/models/album.model.ts`, `catalog.model.ts`,
`shared/services/album.service.ts`, `catalog.service.ts`,
`shared/utils/card-types.ts`, et leurs tests ; `analyse.md`.
Racine : `API_CONTRACT.md`, `Tests.md`, `REPORT.md`, `compte-rendu/V2.md`,
7 captures `v2-etape2-*.png`, `RAPPORT_IA_MODELE.md` (cette entrée).

**Preuve de fonctionnement.** Sorties de `npm test` (29 et 56) et de
`npm run build` ; tableau des vérifications navigateur et captures dans
`compte-rendu/V2.md`.

**Ce que je sais expliquer sans l'agent.** Pourquoi le catalogue est
interrogé par le backend et pas par Angular ; pourquoi on recopie nom et
logo dans l'album ; pourquoi un refus d'accès renvoie 404 et non 403 ;
comment `shareReplay(1)` évite de redemander une liste ; pourquoi
l'extension est vidée quand la série change ; à quoi sert `<base href>`
et pourquoi son absence ne se voyait qu'avec des URL à plusieurs niveaux ;
comment simuler `fetch` pour TCGdex sans casser les appels du test vers
notre propre serveur.

### Entrée V2.3 — Étape 3 : cartes, photos et classeur (01/11/2026)

**Objectif.** Ranger des cartes dans les albums : recherche dans le
catalogue TCGdex, contrôle de cohérence avec le thème, photo de la carte
(vérifiée, redressée, sans métadonnées), affichage par URL signées,
classeur 3×3, zoom. À la demande de l'utilisateur, **expliquer en détail
l'API TCGdex et son utilisation** avant de coder.

**Prompts principaux (recopiés tels quels, réponses à choix entre
crochets) :**
> *(clôture de l'étape 2)* pourquoi je vois pas les albums ?
>
> ok c est bon je les vois c est nickel
>
> ttu peux commit et push et fermer les serveurs, les albums et le compte
> de test tu peux laisser
>
> *(étape 3)* oui on passe a l etape 3 juste pour cette etape il faudra que
> tu m expliques en detail tout ce qui tourne autour de l API et son
> utilisation
>
> [Recherche : Les afficher grisées] [Doublons : Oui]
> [Photo : Obligatoire] [Couverture : Garder le logo]
>
> oui je valide commence
>
> continue

**Démarche de l'agent.** Avant d'expliquer, l'agent a **interrogé la vraie
API** pour s'appuyer sur des réponses réelles : recherche (partielle,
insensible à la casse, 113 Dracaufeu, 22 sans image), pagination, filtre
par extension (fonctionne), filtre par série et tri (ne fonctionnent pas),
détail d'une carte (pas de série), détail d'une extension (série), liste
des 202 extensions, images (`low`/`high`, tailles, cache), carte inconnue
(`404`), présence des cartes Pocket dans la recherche. Explication rédigée
(questions posées à l'API, qui parle à qui avec un diagramme, pourquoi tout
passe par le backend, calcul de la cohérence, gestion des pannes), puis
plan, puis 4 questions de conception. Liste des **130 noms d'Énergies
réels** extraite pour construire la déduction du type.

**Vérifications réalisées.**
- Backend 66/66, frontend 78/78, build sans avertissement.
- **Vérification croisée : 22 bugs introduits volontairement** (12
  backend, 10 frontend), dont un d'abord non couvert (voir erreur 3) ;
  chacun fait maintenant échouer un test. *(Première rédaction de l'agent :
  « 21 », erreur de décompte corrigée.)*
- Harnais Playwright, vrai TCGdex, **photos de test réalistes** générées
  par l'agent (image officielle posée sur une « table », position GPS dans
  l'EXIF, une photo couchée avec orientation 6) : 15 vérifications, dont
  photo servie droite et sans EXIF, refus de type, Énergie typée par son
  nom, `409` au changement de thème, accès d'un second compte (public
  visible, privé `404`, image sans signature `403`).
- Les 10 fichiers de `data/uploads` correspondent exactement aux 5 cartes
  du compte de test : aucun fichier orphelin.

**Erreurs, bugs et décisions.**
1. **Vulnérabilités de dépendances** signalées par `npm audit` à
   l'installation de `sharp` : elles ne venaient pas de `sharp` mais
   d'Express et de Multer (déjà présents). Corrigées par `npm audit fix`
   (mises à jour compatibles, sans `--force`), tests relancés.
2. **Bug d'ergonomie trouvé par le harnais** : à l'ouverture de la fenêtre
   d'ajout, le focus allait sur l'en-tête du stepper ; la saisie était
   perdue (le champ ne contenait que « dra »). Corrigé
   (`autoFocus: 'input.card-search'`).
3. **Test manquant (vérification croisée)** : traiter la photo avant le
   contrôle du thème n'était détecté par aucun test, le nettoyage rendant
   le résultat identique. Test « ordre des contrôles » ajouté (carte hors
   thème + fichier invalide → c'est le thème qui est signalé).
4. **Amélioration trouvée sur capture** : dans un album de série, les 2
   cartes acceptées sur 19 arrivaient en fin de liste → tri côté serveur,
   compatibles en tête, avec son test (vérifié comme capable d'échouer).
5. **Windows** : un test laissait des fichiers ouverts par le cache de
   `sharp` (`EBUSY`) ; corrigé dans le test (lecture en mémoire).
6. **Erreurs de l'agent dans le harnais**, sans conséquence sur l'appli :
   sélecteurs ambigus (le libellé du champ porté aussi par la liste des
   résultats ; « Retirer » qui correspondait aussi à « Retirer du
   classeur »), captures prises pendant une animation ou avant le
   chargement d'une image (refaites), lecture du filtre « Dresseur » avant
   la fin du rechargement (faux problème, revérifié). Le backend lancé
   avec `npm start` ne recharge pas le code : redémarré pour que le tri soit
   pris en compte.
7. **Limite documentée** : une URL d'image déjà délivrée reste valable
   jusqu'à son échéance (1 à 2 h), même si l'album repasse en privé.

**Fichiers effectivement modifiés.**
Backend : `package.json` / `package-lock.json` (`sharp`, `npm audit
fix`), `src/app.js`, nouveaux `src/config.js`, `src/models/Card.js`,
`src/routes/cards.js`, `src/services/card-info.js`,
`src/services/images.js` ; `src/services/tcgdex.js`, `src/routes/albums.js`,
`src/routes/catalog.js` ; tests `helpers.js`, `albums.test.js`, nouveaux
`card-info.test.js`, `images.test.js`, `cards.test.js` ; `analyse.md`.
Frontend : nouveaux `add-card-dialog/`, `card-zoom-dialog/`,
`shared/models/card.model.ts`, `shared/services/card.service.ts` (+ tests) ;
`album-page/` (classeur, + test réécrit) ; `analyse.md`. Racine :
`API_CONTRACT.md`, `README.md`, `Tests.md`, `REPORT.md` (dont §4.1
« Utilisation de l'API TCGdex »), `compte-rendu/V2.md`, 10 captures
`v2-etape3-*.png`, `RAPPORT_IA_MODELE.md` (cette entrée).

**Preuve de fonctionnement.** Sorties de `npm test` (66 et 78) et de
`npm run build` ; tableau des vérifications navigateur et captures dans
`compte-rendu/V2.md`.

**Ce que je sais expliquer sans l'agent.** Ce qu'est une API REST publique
comme TCGdex et comment on l'interroge ; ce que donnent et ne donnent pas
la recherche, le détail d'une carte et le détail d'une extension ; pourquoi
TCGdex est appelée par le backend (sécurité du contrôle, mémoire,
assemblage) et pourquoi les images officielles, elles, sont chargées
directement ; comment le type d'une Énergie est déduit de son nom, et le
piège « Cadeau » ; ce que fait `sharp` (vérification du contenu,
redressement, suppression du GPS) ; le principe d'une URL signée (HMAC,
échéance, pourquoi arrondie à l'heure) ; pourquoi `debounceTime` et
`switchMap` dans une recherche ; pourquoi l'ordre des contrôles compte.

### Entrée V2.3b — Étape 3 (complément) : recadrage de la photo (01/11/2026)

**Objectif.** Après un essai avec une vraie photo prise au téléphone,
permettre de **recadrer la photo au format carte** (et de la tourner)
avant de la ranger, pour que la pochette montre la carte et non la table.

**Prompts principaux (recopiés tels quels, réponses à choix entre
crochets) :**
> je viens de tester avec une photo prise rapidement avec mon téléphone, je
> veux juste savoir actuellment la photo est juste mise dans le cadre sans
> rien ?
>
> oui ajoute maintenant l'option 1
>
> [Rotation : Oui]

**Démarche de l'agent.** Réponse d'abord factuelle : ce que fait le
serveur (vérification, redressement, suppression des métadonnées, deux
tailles) et ce qu'il ne fait pas (aucun recadrage ni correction de
perspective ; la pochette coupe la photo au centre). Trois options
comparées : **1. recadrage manuel** (recommandé), 2. détection automatique
des bords (OpenCV, peu fiable avec les reflets des cartes holo), 3. simple
conseil de cadrage. Après le choix, vérification de la librairie
`ngx-image-cropper` (compatibilité Angular, date de mise à jour, licence
MIT), plan, puis une question (rotation).

**Choix techniques.** Le navigateur n'envoie que les **coordonnées** du
cadre et le nombre de quarts de tour ; le serveur découpe l'**original**
avec `sharp`, après redressement EXIF puis rotation, dans le même repère
que celui du recadreur. Le cadre est contrôlé côté serveur (dans l'image,
largeur minimale), le client ne pouvant pas être cru sur parole.

**Vérifications réalisées.**
- Backend 74/74, frontend 84/84, build sans avertissement.
- **15 bugs introduits volontairement** (5 backend, 10 frontend), tous
  détectés au final (voir erreur 2 et 4).
- Navigateur (harnais Playwright hors dépôt) : photo générée par l'agent,
  carte couchée et décentrée sur une table ; quart de tour, coins du cadre
  tirés à la souris ; champs envoyés lus dans la page (`rotation: 3`,
  cadre en pixels), `201`, photo rangée au format carte, droite et sans le
  fond ; mobile sans débordement ; console sans erreur. Les deux cartes en
  double créées par les exécutions successives du harnais ont été
  supprimées.

**Erreurs, bugs et décisions.**
1. **Tests frontend cassés par la librairie** : elle crée une URL d'objet
   dès son chargement ; dans jsdom, la fonction de Node.js plante sur un
   `Blob` jsdom (3 fichiers en échec). Premier correctif de l'agent
   **inefficace** (remplacement seulement si la fonction manquait, or elle
   existe), puis remplacement systématique dans `src/test-setup.ts`.
2. **Test trop faible (vérification croisée)** : une rotation dans le
   mauvais sens n'était détectée par aucun test, le seul test faisant un
   demi-tour (identique dans les deux sens). Test « ¼ de tour » ajouté.
3. **Réécriture trop large d'`angular.json`** par l'agent : l'ajout de
   l'option `setupFiles` avait aussi changé l'indentation d'autres lignes.
   Fichier restauré puis modifié à la main : seule l'option apparaît dans
   le diff.
4. **Mutation absorbée par TypeScript** : « envoyer sans cadre » était
   refusé par le compilateur avant même les tests ; refaite en contournant
   le compilateur pour vérifier que le test la détecte aussi (c'est le cas).
5. **Trouvé à la capture** : icônes des boutons de rotation décalées
   (boutons texte utilisés sans texte) → boutons-icônes avec info-bulle.
6. **Harnais** : Playwright ne sait pas lire un envoi multipart contenant
   un fichier ; les champs envoyés ont été relevés par un espion posé dans
   la page. Le backend, lancé avant les modifications, a été redémarré.

**Fichiers effectivement modifiés.** Backend : `src/services/images.js`
(`readAdjustments`, `processPhoto`), `src/routes/cards.js`, tests
`images.test.js` et `cards.test.js`, `analyse.md`. Frontend :
`package.json` / `package-lock.json` (`ngx-image-cropper`), `angular.json`
(`setupFiles`), nouveau `src/test-setup.ts`, `add-card-dialog/` (logique,
gabarit, styles, tests), `shared/models/card.model.ts`
(`PhotoAdjustments`), `shared/services/card.service.ts` (+ test),
`analyse.md`. Racine : `API_CONTRACT.md`, `Tests.md`, `REPORT.md`,
`compte-rendu/V2.md`, 3 captures `v2-etape3-recadrage-*.png`, cette
entrée.

**Preuve de fonctionnement.** Sorties de `npm test` (74 et 84) et de
`npm run build` ; tableau et captures dans `compte-rendu/V2.md`.

**Ce que je sais expliquer sans l'agent.** Pourquoi on envoie des
coordonnées plutôt que l'image recadrée (qualité, contrôle serveur) ;
dans quel repère sont exprimées ces coordonnées et pourquoi l'ordre
redressement → rotation → découpage doit être le même des deux côtés ;
pourquoi un test de demi-tour ne prouve pas le sens de rotation ; pourquoi
les tests de composant ne dessinent pas l'image (jsdom) et ce que fait le
fichier `test-setup.ts`.

### Entrée V2.4 — Étape 4 : amis et invitations (02/11/2026)

**Objectif.** Couvrir l'exigence du sujet « inviter / ajouter / supprimer
des amis » : rechercher un collectionneur, l'inviter, accepter ou refuser
une invitation, annuler la sienne, retirer un ami, et voir les invitations
reçues. Le lien d'amitié servira ensuite au partage (étape 5), aux
réactions (étape 6) et à l'activité (étape 7).

**Prompts principaux (recopiés tels quels, réponses à choix entre
crochets).** L'étape a commencé dans une **nouvelle conversation**, avec
un prompt de reprise rédigé à la fin de la conversation précédente pour
un assistant qui n'en connaît rien. Les identifiants des comptes de test
ont été retirés ci-dessous.
> Reprise du projet Card Vault (V2 du TP Angular M1 MIAGE). Avant de
> répondre, lis : README.md, sujet du mini projet (fichier sujet TP4-5-6 en
> .md), REPORT.md, compte-rendu/V2.md, API_CONTRACT.md, Tests.md,
> backend/analyse.md, frontend-starter/analyse.md, et la fin de
> RAPPORT_IA_MODELE.md (entrées V2.x).
>
> *(suivent : le contexte du dépôt et des étapes, les règles de travail,
> les comptes de test — retirés ici — et les décisions déjà prises)*
>
> - Prochaine tâche : ÉTAPE 4 (amis). Commence par expliquer l'objectif,
>   repérer les fichiers, proposer un plan, et poser tes questions de
>   conception. Ne code rien avant que je valide.
>
> [Recherche : Par pseudo] [Refus : Supprimée, silencieux]
> [Badge : Navigation + actions] [Bouton album : Oui]
>
> oui implémente

**Démarche de l'agent.** Lecture des documents demandés et du code
concerné (`access.js`, modèle `Album` et son champ `sharedWith` prévu pour
l'étape 5, routes, page d'attente `/friends`, barre du haut). Ensuite :
explication vulgarisée (« une lettre qui attend une réponse »), repérage
des fichiers, plan backend / frontend / tests, puis quatre questions de
conception. Une décision a été prise par défaut et annoncée comme telle :
les invitations croisées sont acceptées automatiquement. Aucun code avant
la validation.

**Choix techniques.**
- **Un document par paire d'utilisateurs**, avec une clé unique formée des
  deux identifiants triés. Deux invitations envoyées au même instant ne
  peuvent donc pas créer deux liens ; le second envoi reçoit un `409`.
- **Chaque action est une seule requête filtrée** :
  - accepter : `{ paire, pending, destinataire = token }` ;
  - refuser ou annuler : `{ paire, pending }` ;
  - retirer : `{ paire, accepted }`.

  Personne ne peut agir sur le lien d'autres utilisateurs, et une action
  ne peut pas toucher le mauvais type de lien.
- **Écart avec le plan**, signalé ici : le plan prévoyait
  `/friends/requests/:id`, mais toutes les routes désignent finalement
  l'autre utilisateur par son `userId`. La paire suffit à retrouver le
  lien, et le frontend connaît toujours l'identifiant de l'utilisateur,
  jamais celui du lien.
- **Confidentialité** : un autre utilisateur n'est décrit que par `id` et
  `name`. La saisie de recherche est échappée avant d'être placée dans
  `$regex`.
- **Frontend** : le bouton d'amitié est un composant réutilisable
  (`linkedSignal` sur la relation reçue) ; le badge lit le Signal
  `FriendService.receivedCount`, rechargé à chaque `NavigationEnd`.

**Vérifications réalisées.**
- Backend 91/91 (+17), frontend 110/110 (+26), build sans avertissement.
- **Vérification croisée : 27 bugs introduits volontairement** (13
  backend, 14 frontend), par un script hors dépôt qui applique chaque bug,
  relance les tests et restaure le fichier. Au premier passage, 26 sont
  détectés et 1 ne l'est pas (voir erreur 1). Après l'ajout d'un test, les
  27 sont détectés.
- Harnais Playwright (scratchpad, hors dépôt), vraie base, trois comptes :
  27 vérifications réussies (invitation, badge, refus silencieux,
  réinvitation, `409`, acceptation, bouton sur un album, invitations
  croisées, retrait confirmé, mobile, console sans JWT).
- Relecture de chaque capture avant intégration.

**Erreurs, bugs et décisions.**
1. **Test manquant (vérification croisée)** : retirer la condition
   `relation !== 'self'` du gabarit de la page d'album ne faisait échouer
   aucun test. Dans les cas testés, `isOwner()` suffisait. Le cas réel
   existe pourtant : juste après un F5, le profil n'est pas encore
   rechargé et `isOwner()` est faux sur son propre album. Test ajouté ; il
   échoue avec le bug.
2. **Défaut vu seulement sur capture** : `matBadgeSize="small"` affiche un
   simple point en Material 3. Le test, qui lit le nombre dans le DOM,
   passait. Corrigé avec la taille standard, puis capture refaite.
3. **Erreurs de l'agent, sans conséquence sur l'application** :
   - un heredoc du shell a échoué à la création des fichiers de la page
     Amis (fichiers écrits ensuite avec l'outil d'écriture) ;
   - une apostrophe mal échappée a cassé un fichier de test ; le build l'a
     signalé et elle a été corrigée ;
   - dans le harnais, un sélecteur était ambigu : la zone de recherche et
     son champ portent le même libellé.
4. **Remarque hors étape** (notée dans `compte-rendu/V2.md`) : sur l'album
   d'un autre, la barre surligne « Mes albums » et le lien de retour
   s'appelle « Mes albums ». C'est le comportement des étapes 2 et 3, à
   revoir aux étapes 7 et 8.

**Fichiers effectivement modifiés.**
- Backend : nouveaux `src/models/Friendship.js`, `src/services/friends.js`,
  `src/routes/friends.js`, `test/friends.test.js` ; modifiés
  `src/app.js`, `src/routes/albums.js` (`owner.relation`),
  `test/albums.test.js`, `analyse.md`.
- Frontend : nouveaux `components/friends-page/`,
  `shared/components/friend-button/`, `shared/models/friend.model.ts`,
  `shared/services/friend.service.ts`, avec leurs tests ; modifiés
  `routes.ts`, `components/app/` (badge), `components/album-page/`
  (bouton), `shared/models/album.model.ts`, `styles.css`
  (`.cv-visually-hidden`), `routes.spec.ts`, `analyse.md`.
- Racine : `API_CONTRACT.md`, `Tests.md`, `REPORT.md`,
  `compte-rendu/V2.md`, 10 captures `v2-etape4-*.png`,
  `RAPPORT_IA_MODELE.md` (cette entrée).

**Preuve de fonctionnement.** Sorties de `npm test` (91 et 110) et de
`npm run build` ; tableau des vérifications dans le navigateur et
captures dans `compte-rendu/V2.md`.

**Ce que je sais expliquer sans l'agent.**
- Pourquoi un seul document par paire, et à quoi sert la clé triée avec
  son index unique.
- Ce que signifient `sent` et `received` selon le point de vue.
- Pourquoi chaque action est une requête filtrée qui contient la paire, et
  pourquoi seul le destinataire peut accepter.
- Pourquoi on échappe la saisie avant un `$regex`, et pourquoi on ne
  renvoie jamais l'email d'un autre.
- Ce que sont les invitations croisées.
- Comment le badge se met à jour sans requête en arrière-plan.
- Pourquoi un test peut passer alors que l'écran est faux (le badge en
  point).

### Entrée V2.5 — Étape 5 : partage des albums privés (02/11/2026)

**Objectif.** Couvrir les exigences du sujet « un fichier privé […] on
peut le partager avec des amis » et « on veut pouvoir stopper un
partage » : partager un album privé avec des amis choisis, arrêter un
partage, et retrouver les albums partagés avec soi.

**Prompts principaux (recopiés tels quels, réponses à choix entre
crochets) :**
> passe à l'étape 5 tout de suite et je testerais et on fera le git des deux en même temps
>
> [Où voir : Onglet dans Mes albums] [Si public : Conservée, inactive]
> [Retrait ami : Non] [Démarrage : Oui, implémente directement]

**Démarche de l'agent.** L'étape 4 n'a pas été commitée : elle le sera
avec l'étape 5, à la demande de l'utilisateur. Le plan a quand même été
présenté avant le code (règle du projet), en un seul message :
- explication vulgarisée (« une pièce fermée à clé dont on distribue des
  doubles ») ;
- fichiers concernés, plan backend / frontend / tests ;
- quatre questions, dont une demandant si les réponses valaient
  validation du plan. L'utilisateur a choisi « implémente directement ».

**Choix techniques.**
- **Règle d'accès** : le partage est ajouté à la règle centrale `canView`
  (`isSharedWith`). Les cartes et les URL signées des photos l'utilisaient
  déjà ; aucune autre route n'a eu à changer.
- **Amitié** : elle n'est pas revérifiée à chaque lecture. C'est le
  retrait d'un ami qui nettoie les partages, avec un `$pull` dans les deux
  sens.
- **Partager** = remplacer **toute la liste** (`PUT /albums/:id/shares`).
  Chaque identifiant doit être un ami. Une liste vide arrête tous les
  partages. Ce choix colle à la fenêtre à cases à cocher : l'état envoyé
  est exactement l'état affiché.
- **Confidentialité** : la liste des destinataires ne sort jamais ; seul
  le propriétaire reçoit leur nombre (`sharedCount`, `null` pour les
  autres).
- **Réorganisation** : `publicUsers` et `byName` sont passés de la route
  des amis au service `friends.js`, pour être partagés avec les routes
  d'albums.

**Vérifications réalisées.**
- Backend 102/102 (+11), frontend 125/125 (+15), build sans avertissement.
- **Vérification croisée : 24 bugs introduits volontairement** (12
  backend, 12 frontend) par le script hors dépôt de l'étape 4. Tous ont
  été détectés dès le premier passage.
- Harnais Playwright, vraie base, album privé « Deck Feu » (6 vraies
  photos) : 28 vérifications réussies. Elles couvrent : partage,
  non-ami refusé, droits du destinataire, photos chargées, passage
  public puis privé, arrêt, retrait d'ami, mobile et console.
- Relecture de chaque capture.

**Erreurs, bugs et décisions.**
1. **Erreurs de l'agent dans le harnais** (premier passage : 25 sur 27),
   sans effet sur l'application :
   - l'image était vérifiée avant la fin de son chargement ; la capture
     montrait pourtant les 6 photos, et l'attente a été corrigée ;
   - le `404` volontaire, après l'arrêt du partage, était compté comme une
     erreur de console. Il est maintenant vérifié comme attendu.
2. **Cas non vérifié dans le navigateur** : la fenêtre sans aucun ami,
   car Demo n'a pas d'album privé et l'agent n'en a pas créé pour ne pas
   modifier les données de démonstration. Le cas est couvert par un test
   de composant.
3. **Rappel** : le backend lancé par `npm start` ne recharge pas le code ;
   il a été redémarré avant la vérification dans le navigateur.

**Fichiers effectivement modifiés.**
- Backend : `src/access.js`, `src/models/Album.js`, `src/routes/albums.js`,
  `src/routes/friends.js`, `src/services/friends.js` ; tests : nouveau
  `test/shares.test.js`, `test/friends.test.js` modifié ; `analyse.md`.
- Frontend : nouveau `components/share-dialog/` (avec son test) ;
  `album-page/`, `albums-page/`, `shared/components/album-cover/`,
  `shared/models/album.model.ts`, `shared/services/album.service.ts` (et
  leurs tests) ; données de test complétées (`sharedCount`) ;
  `analyse.md`.
- Racine : `API_CONTRACT.md`, `Tests.md`, `REPORT.md`,
  `compte-rendu/V2.md`, 7 captures `v2-etape5-*.png`,
  `RAPPORT_IA_MODELE.md` (cette entrée).

**Preuve de fonctionnement.** Sorties de `npm test` (102 et 125) et de
`npm run build` ; tableau des vérifications dans le navigateur et
captures dans `compte-rendu/V2.md`.

**Ce que je sais expliquer sans l'agent.**
- Pourquoi ajouter le partage à `canView` suffit pour que les cartes et
  les photos suivent.
- Pourquoi l'amitié n'est pas revérifiée à chaque lecture.
- Pourquoi on envoie la liste complète plutôt que « ajouter / retirer un
  ami ».
- Pourquoi un destinataire ne voit pas les autres destinataires.
- Ce qui se passe quand l'album passe en public puis redevient privé.
- La limite des URL de photos déjà délivrées (valables jusqu'à 2 h après
  l'arrêt du partage).

### Entrée V2.5b — Correction : légende du zoom dans l'album d'un autre (02/11/2026)

**Prompts (recopiés tels quels) :**
> tu peux me renvoyer les logs des deux comptes de test
>
> ok c'est bon j'ai juste remarqué une petite incohérence, quand je vais
> dans les albums partagés avec moi et que je clique sur une carte, il y a
> écrit "ta carte" or c'est la carte de mon ami il faudrait remplacer ça
> par "carte de pseudo de l'ami"

**Démarche de l'agent.**
- La première demande a été comprise comme « les identifiants de
  connexion ». L'agent les a renvoyés, puisque l'utilisateur les lui avait
  donnés, et a proposé les journaux du serveur si c'était le sens voulu.
- Pour la seconde, l'agent a recherché le texte. Le libellé réel était
  « **Ta photo** » (légende de la photo dans le zoom), pas « ta carte ».
- L'agent a constaté que le défaut existait aussi, depuis l'étape 3, sur
  les albums **publics** d'un autre utilisateur.
- Correction faite directement, vu sa petite taille et la demande
  explicite : la page transmet le pseudo du propriétaire au zoom, qui
  affiche « Photo de X ». Le libellé suit le mot réel de l'écran
  (« photo ») plutôt que « carte » : c'est bien la photo de l'ami, et la
  carte officielle est à côté.

**Vérifications.**
- 2 tests ajoutés (127/127), build OK.
- Les deux bugs réintroduits sont détectés par ces tests.
- Navigateur avec les deux comptes, et capture.

**Erreur ou incident.** Deux tests sans lien avec la correction ont
dépassé la limite de 5 s pendant que la machine était chargée. Ils passent
au calme, deux fois de suite. Rien n'a été modifié ; c'est noté dans
`Tests.md`.

**Fichiers effectivement modifiés.**
- Frontend : `card-zoom-dialog/` (`.ts`, `.html`, `.spec.ts`),
  `album-page/album-page.ts`, `album-page.spec.ts`, `analyse.md`.
- Racine : `compte-rendu/V2.md`, `Tests.md`, capture
  `v2-etape5-zoom-photo-ami.png`, cette entrée.

### Entrée V2.6 — Étapes 4 et 5 commitées, étape 6 : likes et commentaires (02/11/2026)

**Objectif.** Commiter les étapes 4 et 5, puis permettre aux amis d'un
collectionneur d'**aimer** et de **commenter** ses albums, avec la
suppression des réactions. Ce sont les fonctions sociales prévues dans
`REPORT.md`.

**Prompts principaux (recopiés tels quels, réponses à choix entre
crochets) :**
> ok fais le git des étapes 4 et 5 et on passe à la 6
>
> [Visiteurs : Tout, en lecture seule] [Auto-like : Non]
> [Ex-ami : Conservés] [Démarrage : Oui, implémente directement]

**Démarche de l'agent.**
- **Commit** : vérification de la copie de travail (aucun `.env`,
  harnais ou script de vérification). Les étapes 4 et 5 touchent les
  mêmes fichiers, elles ont donc été regroupées en un seul commit
  (`832af77`), puis poussées.
- **Plan** : objectif vulgarisé, fichiers, routes, règle 404 / 403,
  quatre questions dont la validation du plan.

**Choix techniques.**
- **Droits** : `reactionRights` est une fonction pure. L'amitié est
  calculée par la route, qui seule accède à la base.
- **Codes d'erreur** : `404` si l'album n'est pas visible, `403` s'il
  l'est mais que la réaction est interdite. C'est une exception assumée à
  la règle « jamais 403 », car l'album existe déjà pour l'utilisateur.
- **Likes** : index unique et `upsert`, donc aimer deux fois ne change
  rien. Compteurs `$inc`, décrémentés seulement s'ils sont positifs.
- **Frontend** :
  - l'état des réactions appartient à la page ; la barre de likes le
    reçoit et le renvoie (`summaryChange`) ;
  - le cœur s'affiche tout de suite et revient en arrière si le serveur
    refuse ;
  - « Afficher plus » est dédoublonné par identifiant.

**Vérifications réalisées.**
- Backend 116/116 (+14), frontend 146/146 (+16), build sans
  avertissement.
- **Vérification croisée : 28 bugs** (14 backend, 14 frontend). 27 ont
  été détectés d'emblée ; le dernier après l'ajout d'un test (erreur 2).
- Harnais Playwright, vraie base, trois comptes : 28 vérifications
  réussies (droits des trois profils, `403` et `404`, 501 caractères,
  « Aimé par », suppression confirmée, pagination, ex-ami, mobile,
  console).
- Relecture de chaque capture.

**Erreurs, bugs et décisions.**
1. **Cœur jamais rempli, vu sur une capture.** `index.html` chargeait
   *Material Symbols* par l'adresse `icon?family=`, qui fournit une
   version figée sans l'axe FILL : la règle `font-variation-settings`
   n'avait aucun effet. Le lien demande maintenant l'axe
   (`css2?…FILL…0..1`), et le cœur est vérifié plein sur une nouvelle
   capture. Les tests unitaires ne pouvaient pas le voir (jsdom ne dessine
   pas les polices).
2. **Test manquant (vérification croisée)** : le bouton « retirer ce
   like » montré à tout le monde. Le test vérifiait seulement que le
   propriétaire le voit. Test ajouté pour un ami ; il échoue bien avec le
   bug.
3. **Test devenu instable** : le premier test d'`album-form-dialog`
   dépassait 5 s de plus en plus souvent. L'agent a d'abord confirmé qu'il
   s'agissait d'un dépassement de temps et non d'une erreur, en relançant
   jusqu'à capturer le message. Il a ensuite porté la limite à 15 s pour
   ce fichier seulement, avec un commentaire qui l'explique. Trois
   passages de suite ont réussi.
4. **Piège évité** : le formulaire de commentaire utilise l'événement
   natif `submit`, car `ngSubmit` n'est pas émis sans `[formGroup]` (bug du
   TP2).
5. **Erreurs de l'agent dans le harnais**, sans conséquence sur
   l'application :
   - une ancienne SnackBar lue à la place de la nouvelle ;
   - un sélecteur ambigu (deux éléments portent la classe de la SnackBar) ;
   - une commande `sed` qui a cassé une chaîne du harnais, corrigée avec
     l'outil d'édition.

**Fichiers effectivement modifiés.**
- Backend : nouveaux `src/models/Like.js`, `src/models/Comment.js`,
  `src/routes/reactions.js`, `test/reactions.test.js` ; modifiés
  `src/access.js`, `src/app.js`, `src/models/Album.js`,
  `src/routes/albums.js`, `test/albums.test.js`, `test/cards.test.js`,
  `analyse.md`.
- Frontend : nouveaux `components/like-bar/`, `components/album-comments/`,
  `shared/models/reaction.model.ts`, `shared/services/reaction.service.ts`,
  avec leurs tests ; modifiés `album-page/` (et son test),
  `shared/models/album.model.ts`, `index.html` (police), données de test
  (`likeCount`, `commentCount`), `album-form-dialog.spec.ts` (limite de
  temps), `analyse.md`.
- Racine : `API_CONTRACT.md`, `Tests.md`, `REPORT.md`,
  `compte-rendu/V2.md`, 6 captures `v2-etape6-*.png`, cette entrée.

**Preuve de fonctionnement.** Sorties de `npm test` (116 et 146) et de
`npm run build` ; tableau des vérifications dans le navigateur et captures
dans `compte-rendu/V2.md`.

**Ce que je sais expliquer sans l'agent.**
- La différence entre « je ne vois pas l'album » (`404`) et « je le vois
  mais ne peux pas réagir » (`403`), et pourquoi le second ne révèle rien.
- Pourquoi un index unique et un `upsert` empêchent un double like.
- Pourquoi un compteur ne doit pas descendre sous zéro, et comment le
  filtre `$gt: 0` l'empêche.
- Ce qu'est un affichage « optimiste » et pourquoi il faut savoir revenir
  en arrière.
- Pourquoi « Afficher plus » doit dédoublonner.
- Pourquoi un test peut passer alors que l'écran est faux (la police).
- Comment distinguer un test lent d'un test faux.

### Entrée V2.6b — Correction : le propriétaire répond au lieu de commenter (02/11/2026)

**Prompts (recopiés tels quels, réponses à choix entre crochets) :**
> je vois que je peux commenter mon propre album, c est incoherent avec le
> fait que je ne puisse pas liker mon propre album, retire ca et a la place
> ajoute une option de description pour un album qui m appartien
>
> [Description : Rien de plus] [Anciens : « enfaite il ne peut pas mettre
> de commentaire il peut juste mettre des reponses a ceux des autres »]
>
> [Réponses : Propriétaire seulement]

**Démarche de l'agent.**
- **Avant de coder**, l'agent a signalé que les albums avaient **déjà**
  une description, modifiable dans la fenêtre « Modifier » et affichée
  sous le titre. Il a demandé ce que l'utilisateur voulait vraiment.
- Sa réponse a changé la demande : pas de description de plus, mais des
  **réponses** du propriétaire aux commentaires.
- Une seconde question a fixé qui peut répondre (le propriétaire
  seulement) et la profondeur (un niveau).

**Choix techniques.**
- `Comment.parentId` ; `reactionRights` donne `canReply` au seul
  propriétaire, et `canComment` aux seuls amis.
- La liste pagine les commentaires principaux et joint leurs réponses en
  une seule requête.
- Supprimer un commentaire supprime ses réponses. Le décompte suit
  (−1−n), et le filtre `$gte` empêche tout passage sous zéro.

**Vérifications.**
- Backend 118/118, frontend 153/153, build OK.
- 12 bugs réintroduits, tous détectés.
- Navigateur : 14 vérifications réussies, dont les refus côté serveur
  (propriétaire qui commente, ami qui répond).
- L'ancienne capture montrant un commentaire du propriétaire a été
  supprimée et remplacée par deux captures des réponses.

**Erreurs ou incidents de l'agent**, sans conséquence :
- un heredoc du shell a de nouveau échoué ; le script a été écrit dans un
  fichier ;
- une réécriture de fichier a été refusée parce que le fichier avait
  changé depuis la dernière lecture : il a été relu avant d'être réécrit.

**Fichiers effectivement modifiés.**
- Backend : `src/access.js`, `src/models/Comment.js`,
  `src/routes/reactions.js`, `test/reactions.test.js`, `analyse.md`.
- Frontend : `album-comments/` (`.ts`, `.html`, `.css`, `.spec.ts`),
  `like-bar/` (gabarit, test), `album-page/` (gabarit, test),
  `shared/models/reaction.model.ts`, `shared/services/reaction.service.ts`
  (et son test), `analyse.md`.
- Racine : `API_CONTRACT.md`, `Tests.md`, `REPORT.md`,
  `compte-rendu/V2.md`, captures `v2-etape6-reponse-*.png` (une capture
  obsolète supprimée), cette entrée.

### Entrée V2.7 — Étape 7 : découverte (récents, activité, recherche) (11/11/2026)

**Objectif.** Couvrir la fin du sujet : rechercher les fichiers publics
(« search files »), afficher les fichiers récemment ajoutés, voir
l'activité des amis. Les pages Accueil et Recherche, encore des pages
d'attente depuis l'étape 1, deviennent de vraies pages.

**Prompts principaux (recopiés tels quels, réponses à choix entre
crochets).** Entre-temps, l'étape 6 avait été commitée (« fais le git de
l etape 6 ») et les serveurs arrêtés (« arrete les serveurs pour le
moment »).
> Passons à l'étape 7
>
> [Récents : Les deux] [Recherche : Albums et cartes]
> [Activité : Albums créés, Cartes ajoutées, Commentaires, Likes]
> [Démarrage : Oui, implémente directement]

**Démarche de l'agent.**
- **Plan** : objectif rattaché aux phrases du sujet, fichiers, routes.
- **Proposition d'écart** : l'agent a proposé de s'écarter de `REPORT.md`,
  en calculant l'activité à la lecture au lieu d'un modèle `Activity`, et
  en a expliqué l'avantage et la limite.
- **Questions** : quatre, dont la validation du plan.

**Choix techniques.**
- **Visibilité** : `visibleAlbumsFilter`, la règle de `canView` écrite pour
  MongoDB, à côté de `canView` dans `access.js`.
- **Activité** : 100 derniers documents par source, relecture des albums
  cités avec le filtre de visibilité, regroupement des cartes par album et
  par jour, tri et limite à 30.
- **Texte** : `textPattern` cherche sans casse ni accents. Il dérive
  d'`escapeRegExp`, désormais partagé (`services/text.js`).
- **Frontend** :
  - `CardTileComponent` réutilisé par les deux pages ;
  - une classe `ResultTab` par onglet de recherche, avec annulation des
    requêtes ;
  - deux chargements indépendants sur l'Accueil.

**Vérifications réalisées.**
- Backend 131/131 (+13), frontend 173/173 (+20), build sans avertissement.
- **Vérification croisée : 31 bugs** (18 backend, 13 frontend).
  - 26 détectés d'emblée.
  - 4 non détectés au premier essai (regroupement par jour, pluriel, deux
    annulations), plus un cinquième (retour à la page 1) : chacun a reçu
    un test, qui échoue bien avec le bug.
  - 1 bug **équivalent** au code correct : expliqué, aucune modification.
- Harnais Playwright, vraie base, trois comptes : 21 vérifications
  réussies, dont la visibilité vérifiée par l'API. « dracau » trouve 0
  carte pour Demo et 2 pour l'ami destinataire du partage ; le pseudo
  « claudetestbot » donne 2 albums contre 3.
- Relecture de chaque capture.

**Erreurs, bugs et décisions.**
1. **Espace manquant « BonjourClaudeTestBot2 »** (vu sur capture) : un
   `inline-block` supprime l'espace placé à son début. Corrigé en sortant
   l'espace du `<span>`.
   - **Erreur de l'agent** : il a d'abord écrit, dans un commentaire de
     test, que ce test avait trouvé le bug. C'était faux : jsdom lit le
     texte, qui contenait l'espace. Le commentaire a été corrigé avant la
     fin de l'étape.
2. **Cœur collé au pseudo** dans l'activité (vu sur capture) : marge
   ajoutée.
3. **Erreur de l'agent dans un test** : une première version comparait une
   phrase à elle-même (assertion qui ne pouvait pas échouer). Repérée en
   relisant le test et remplacée par la phrase attendue, sans le texte de
   l'icône.
4. **Outils** :
   - une nouvelle version de Playwright, installée dans le nouveau dossier
     temporaire, attendait un navigateur absent. Plutôt que de télécharger
     un navigateur, l'agent a installé la version déjà en cache (1.64.1) ;
   - erreur de typage dans la fonction de chargement générique de la
     recherche (`Observable<Page<T>>`), corrigée au build.
5. **Écart avec le plan initial** : pas de modèle `Activity`. Justifié
   dans `REPORT.md` et `backend/analyse.md`.

**Fichiers effectivement modifiés.**
- Backend : nouveaux `src/routes/discover.js`, `src/services/text.js`,
  `test/discover.test.js` ; modifiés `src/access.js`
  (`visibleAlbumsFilter`), `src/app.js`, `src/routes/friends.js`
  (`escapeRegExp` partagé), les index de `Album`, `Card`, `Comment` et
  `Like`, `analyse.md`.
- Frontend : nouveaux `components/home-page/`, `components/search-page/`,
  `shared/components/card-tile/`, `shared/models/discover.model.ts`,
  `shared/services/discover.service.ts`, avec leurs tests ; modifiés
  `routes.ts`, `routes.spec.ts`, `analyse.md` ; supprimé
  `components/placeholder-page/`.
- Racine : `API_CONTRACT.md`, `Tests.md`, `REPORT.md`,
  `compte-rendu/V2.md`, 6 captures `v2-etape7-*.png`, cette entrée.

**Preuve de fonctionnement.** Sorties de `npm test` (131 et 173) et de
`npm run build` ; tableau des vérifications dans le navigateur et captures
dans `compte-rendu/V2.md`.

**Ce que je sais expliquer sans l'agent.**
- Pourquoi une seule règle de visibilité sert à ouvrir un album **et** à
  chercher en base.
- Ce que gagne et ce que perd une activité calculée à la lecture plutôt
  qu'un journal stocké.
- Comment on cherche sans tenir compte des accents.
- Pourquoi on annule une requête de recherche en cours.
- Pourquoi un bug introduit peut être « équivalent » et donc impossible à
  détecter.
- Pourquoi un `inline-block` peut faire disparaître une espace.

### Entrée V2.8 — Étape 7 commitée, étape 8 (partie 1) : profil et finitions (17/11/2026)

**Objectif.** Donner à chaque collectionneur une page publique (avatar,
présentation, chiffres, albums visibles), lui permettre de modifier son
profil, et corriger les défauts notés en route. Le check-up final et la
livraison `v2.0` sont traités à part.

**Prompts principaux (recopiés tels quels, réponses à choix entre
crochets).** Entre-temps : « renvoie moi les logs des comptes de test »,
« ferme serveurs », « tu peux commit l'étape 7 ».
> on peut commencer l'étape 8 le profil et les finitions
>
> [Avatar : Une carte du catalogue]
> [Chiffres : Albums visibles, Amis, Cartes, Likes reçus]
> [Finitions : Compteurs sur les couvertures, Titre de l'onglet, Page 404 dédiée]
> [Démarrage : Oui, implémente directement]

**Démarche de l'agent.**
- **Commit de l'étape 7** : l'agent a signalé qu'un fichier qu'il n'avait
  pas modifié (`backend/src/server.js`, modifié par l'utilisateur) était
  parti dans le commit.
- **Plan** : relevé de l'existant (profil réduit au pseudo, noms nulle
  part cliquables, défaut du lien « Mes albums »), puis quatre questions.
  La livraison a été mise à part pour une validation séparée.

**Choix techniques.**
- **Avatar** : une carte TCGdex dont le serveur recopie le nom et l'image.
  Ni fichier, ni stockage, ni URL signée.
- **Profil public** : chiffres calculés sur les albums visibles par le
  lecteur (`visibleAlbumsFilter`), pour qu'un profil ne révèle pas
  l'existence d'albums privés.
- **Identité publique** : l'avatar fait partie de `PublicUser`, donc toutes
  les listes en profitent.
- **Frontend** : un seul `AvatarComponent`, une `TitleStrategy` pour les
  titres d'onglet, une page 404.

**Vérifications réalisées.**
- Backend 142/142 (+11), frontend 200/200 (+27), build sans avertissement.
- **Vérification croisée : 32 bugs**. 26 ont été détectés d'emblée, et
  5 ont demandé un test de plus (voir ci-dessous).
- **Bug mal posé** : un des bugs introduits ne compilait pas. L'agent
  l'a repéré (aucun test nommé dans la sortie) et l'a réécrit en version
  qui compile.
- Harnais Playwright, vraie base, trois comptes : 27 vérifications
  réussies.

**Erreurs, bugs et décisions.**
1. **Compteurs incohérents** (vu sur capture) : 💬 2 sur la couverture,
   « Commentaires (1) » sur la page. Depuis l'étape 6, le compteur comptait
   les réponses. Le compteur ne compte plus que les commentaires
   principaux. Deux bugs réintroduits sont détectés par les tests mis à
   jour. Les albums existants ont été recalculés par un script hors dépôt.
   - Ce script a dû être copié quelques instants dans `backend/` pour
     trouver `mongoose`, puis supprimé.
2. **Lien de retour qui changeait en route** : « Mes albums » pendant le
   chargement, puis « Profil de X ». Révélé par le harnais, qui lisait trop
   tôt. Le lien n'apparaît plus qu'une fois l'album chargé, et un test le
   vérifie.
3. **5 tests manquants** (vérification croisée), ajoutés : lecture de
   l'avatar en base, avatar de la barre du haut, surlignage de « Mes
   albums », pseudos cliquables dans les commentaires et dans la page
   Amis.
   - **Erreur de l'agent** : une première assertion visait l'onglet
     « Reçues », qui n'était pas affiché ; elle a été retirée.
4. **Réseau** : le backend ne démarrait plus (`querySrv EBADRESP`).
   - Diagnostic pas à pas : Windows résout l'adresse SRV d'Atlas, Node
     non. Node utilise le DNS du partage de connexion (`172.20.10.1`).
     Avec `8.8.8.8`, Node résout.
   - Contournement **hors dépôt** pour les vérifications (préchargement
     `dns.setServers`), et note de dépannage dans le README. L'URI de
     `.env` n'a jamais été affichée : les journaux ont été filtrés.
5. **Instabilités** : un test de recadrage a échoué une fois, et des
   captures et tests ont dépassé leur temps quand la machine était
   chargée. Rien n'a été modifié pour eux ; c'est noté dans `Tests.md`.

**Fichiers effectivement modifiés.**
- Backend : nouveaux `src/routes/profiles.js`, `test/profiles.test.js` ;
  modifiés `src/app.js`, `src/models/User.js` (`bio`, `avatar`,
  `publicAvatar`), `src/services/friends.js` (`publicUser`),
  `src/routes/friends.js`, `src/routes/albums.js`,
  `src/routes/reactions.js` (compteur), des tests existants, `analyse.md`.
- Frontend : nouveaux `components/user-page/`,
  `components/not-found-page/`, `shared/components/avatar/`,
  `shared/services/user.service.ts`, `shared/utils/page-title.ts`, avec
  leurs tests ; refaits `components/profile-page/` (+ test) ; modifiés
  `main.ts`, `routes.ts`, la barre du haut, la page d'album, les
  commentaires, la barre de likes, Amis, l'Accueil, le partage, la
  couverture, les modèles, `AuthService`, `CardService`, des tests
  existants, `analyse.md`.
- Racine : `README.md` (dépannage DNS), `API_CONTRACT.md`, `Tests.md`,
  `REPORT.md`, `compte-rendu/V2.md`, 7 captures `v2-etape8-*.png`, cette
  entrée.

**Ce que je sais expliquer sans l'agent.**
- Pourquoi l'avatar peut être une carte du catalogue sans rien stocker.
- Pourquoi les chiffres d'un profil dépendent de qui le regarde.
- À quoi sert une `TitleStrategy`.
- Pourquoi un lien qui change pendant le chargement est un défaut.
- Pourquoi deux compteurs doivent compter la même chose.
- Pourquoi un bug qui ne compile pas ne prouve rien.
- D'où venait l'erreur `querySrv EBADRESP`, et comment la contourner
  sans toucher au code.

**Complément (17/11/2026).** Prompt : « arrete les serveurs en attendant
et netoie tout ce qui concerne lee dns je vais eviter a l avenir de
travailler en partage de connexion ». Serveurs arrêtés ; scripts
temporaires du contournement DNS (et du recalcul des compteurs) supprimés
du dossier temporaire ; note de dépannage retirée du README. Le diagnostic
reste décrit ci-dessus et dans `compte-rendu/V2.md`, comme trace de ce qui
s'est passé.

### Entrée V2.9 — Étape 8 (partie 1) commitée, refonte du design (29/11/2026)

**Objectif.** Avant le check-up final, donner à l'application une identité
visuelle plus marquée, et un thème clair. Le check-up et la livraison
`v2.0` restent à valider séparément.

**Prompts principaux (recopiés tels quels, réponses à choix entre
crochets).**
> alors tu peux deja faire un commit et un push classique de l'appli en l etat et avant le check up final on fera une p tite refonte niveau design et jee verrais si il y a encore des modifs que je peux ajouter

Puis (voir le complément de l'entrée V2.8) : « oui je vais y reflechir
arrete les serveurs en attendant et netoie tout ce qui concerne lee dns je
vais eviter a l avenir de travailler en partage de connexion ». Enfin :
> commit les modifs de documentation et on va passer au design
>
> [Direction : Classeur de collection]
> [Titres : Titres à empattements]
> [Zones : Accueil, Classeur d'album, Navigation et mobile, Animations]
> [Thème clair : Oui, avec bascule]
> [Thème par défaut : Sombre]
> [Rythme : Tout d'un coup]
> [Démarrage : Oui, implémente directement]

**Démarche de l'agent.**
- Commits `2476a35` (étape 8, partie 1) puis `9706959` (documentation),
  poussés sur `V2`.
- **Plan** : relevé des couleurs écrites en dur dans les feuilles de style
  (elles empêchaient tout thème clair), puis questions sur la direction,
  les zones et le thème.
- Implémentation d'un coup, captures de travail dans les deux thèmes et
  sur mobile, relecture des captures, tests, vérification croisée, captures
  finales.

**Choix techniques.**
- **Couleurs en variables `light-dark()`** dans `styles.css`, et
  `color-scheme` piloté par `html[data-theme]` : un seul jeu de feuilles
  de style pour les deux thèmes, Material 3 compris.
- **`ThemeService`** (Signal + `effect()`), choix mémorisé dans
  `localStorage` avec repli sur le sombre.
- **Cuir toujours sombre** (`color-scheme: dark` local) : c'est un objet,
  pas un fond.
- **`TiltDirective`** : la directive ne pose que deux variables CSS, le
  style décide du rendu ; rien au tactile ni sous `prefers-reduced-motion`.
- **Barre du bas sur mobile** au lieu du menu burger ; **vitrine** sur
  l'Accueil calculée à partir des récents (aucune nouvelle route).

**Vérifications réalisées.**
- Frontend 214/214 (+14), backend inchangé (142), build sans erreur.
- **Vérification croisée : 15 bugs**, tous détectés dès le premier passage.
- Harnais Playwright hors dépôt : 7 vérifications, deux thèmes, écran
  large et mobile, aucune erreur dans la console.

**Erreurs, bugs et décisions.**
1. **Défauts vus seulement sur capture**, corrigés : ombre d'une
   couverture coupée par l'onglet de la Recherche ; coche du menu
   Apparence placée avant le libellé (Material range tout `<mat-icon>`
   direct en tête de ligne).
2. **Erreurs de l'agent dans les tests** : trois assertions visaient mal
   la page (le premier `<span>` d'un onglet était celui du badge ; le
   texte des icônes était mêlé aux libellés ; l'initiale de l'avatar
   précédait le pseudo). Les sélecteurs ont été corrigés, pas le code de
   l'application.
3. **Outil** : la version de Playwright installée dans le dossier
   temporaire ne correspondait plus au navigateur en cache ; réinstallée
   à la bonne version, toujours hors dépôt.

**Fichiers effectivement modifiés.**
- Frontend : nouveaux `shared/services/theme.service.ts`,
  `shared/directives/tilt.ts`, avec leurs tests ; modifiés `styles.css`,
  `material-theme.scss`, `index.html`, `main.ts`, la barre du haut (+
  test), l'Accueil (+ test), la page d'album, la couverture, la tuile de
  carte, le zoom, les feuilles de style des autres pages, `analyse.md`.
- Backend : `analyse.md` seulement (journal).
- Racine : `Tests.md`, `REPORT.md`, `compte-rendu/V2.md`, 8 captures
  `v2-etape8-design-*.png`, cette entrée.

**Ce que je sais expliquer sans l'agent.**
- Comment `light-dark()` et `color-scheme` permettent deux thèmes avec une
  seule feuille de style.
- Pourquoi le cuir reste sombre dans le thème clair.
- Comment la directive d'inclinaison communique avec le CSS par des
  variables, et pourquoi elle ne fait rien au tactile.
- Pourquoi les défauts d'apparence se voient sur des captures et pas dans
  les tests unitaires.

### Entrée V2.9b — Thème clair seul (29/11/2026)

**Prompts (recopiés tels quels, réponses à choix entre crochets).**
> ok c est pas mal comme ca mais juste enleve le theme sombre laisse le theme clair tout le temps
>
> [Couleurs : Garder le clair seul]
> [Cuir : Cuir foncé]
> [Démarrage : Oui, implémente directement]

**Démarche et choix.**
- Plan court, puis deux questions : que faire des valeurs sombres des
  variables, et garder ou non le cuir sombre.
- Les variables ne gardent que leur valeur claire. Point relevé au plan :
  le cuir restait sombre en empruntant les valeurs sombres de ces mêmes
  variables. L'agent a donc créé une classe globale `.cv-leather`, qui
  remet `color-scheme: dark` pour Material et donne à l'or ses teintes
  claires (le dégradé `--cv-gold` est redéclaré sur `:root, .cv-leather`
  pour être recalculé avec elles).
- `ThemeService`, le menu « Apparence » et le bouton des visiteurs sont
  supprimés.

**Erreur de l'agent.** Le premier script de modification s'est arrêté sur
un `light-dark()` écrit dans un commentaire, avant d'écrire quoi que ce
soit ; mais la suppression des fichiers de `ThemeService`, enchaînée dans
la même commande, a été faite quand même. Elle était prévue, donc sans
conséquence, mais l'ordre des commandes aurait dû l'éviter. Le script a été
relancé en traitant les commentaires d'abord.

**Vérifications.** Frontend 212/212, build sans erreur ; 4 bugs introduits,
4 détectés ; navigateur : 5 vérifications, dont la page restée claire avec
un ancien choix « sombre » en mémoire, et le cuir resté sombre.

**Fichiers modifiés.** `styles.css`, `material-theme.scss`, `index.html`,
barre du haut (+ test), couverture et page d'album (+ tests) ; supprimés
`theme.service.ts` et son test ; `analyse.md` (frontend), `Tests.md`,
`REPORT.md`, `compte-rendu/V2.md`, captures `v2-etape8-design-*-clair.png`.

**Ce que je sais expliquer sans l'agent.** Pourquoi un objet peut garder
des couleurs sombres sur une page claire (`color-scheme` local), et
pourquoi une variable qui en combine d'autres (`--cv-gold`) doit être
redéclarée là où ses composantes changent.

### Entrée V2.10 — Refonte commitée, check-up final (29/11/2026)

**Prompts (recopiés tels quels, réponses à choix entre crochets).**
> c est bon tu peux commit et on arrive vers la fin

> arrete les serveurs et fais le check up
>
> [Corrections : node_modules racine, README et REPORT, Mises à jour de sécurité, Secret JWT obligatoire]
> [Navigateur : Démarrer, tester, arrêter]
> [Démarrage : Oui, implémente directement]
>
> [Correction : Oui, corriger]
> [Données : Recalculer]
> [Démarrage : Oui, implémente directement]

**Démarche de l'agent.**
- Commit `7a171dd` (refonte du design), non poussé.
- Arrêt des serveurs. **Erreur de l'agent** : arrêter les tâches ne
  suffisait pas, des processus `node` occupaient encore les ports 3000 et
  4200. Ils ont été identifiés (vérifiés comme `node`) puis arrêtés, et
  les ports vérifiés libres. Même vérification à la fin du check-up.
- **Audit sans modification**, puis rapport et questions : tests, build,
  routes comparées au contrat (42 sur 42), sujet relu point par point,
  secrets, audit des dépendances. Les URI des documents ont été vérifiées
  sans être affichées (seulement « emplacement ou non »).
- Corrections choisies, puis passage complet dans le navigateur, qui a
  révélé un bug ; deuxième série de questions, correction, recalcul des
  données.

**Erreurs, bugs et décisions.**
1. **559 fichiers `node_modules/`** suivis depuis le TP1 : retirés du
   suivi, avec le `package.json` racine inutile.
2. **Mise à jour d'Angular** : `npm install` paquet par paquet refusé
   (versions liées) ; `ng update` a fait la mise à jour d'un bloc. Il a
   laissé l'outil de build en 22.1, mis à jour ensuite : 0 vulnérabilité.
3. **Secret JWT** : avant de le rendre obligatoire, l'agent a vérifié que
   le `.env` local en contient un valide, en n'affichant que des nombres
   (une ligne, 64 caractères, différent du secret de développement). Le
   contenu de `.env` n'a jamais été affiché.
4. **Bug de date des albums**, vu sur une capture du harnais : une
   réaction modifiait `updatedAt`. Le premier test écrit par l'agent était
   faux (il lisait une option interne de Mongoose qui n'existe pas sous ce
   nom) ; il a été remplacé par un test qui intercepte la requête que
   Mongoose enverrait vraiment. Données recalculées par un script hors
   dépôt, d'abord en simulation, puis appliqué ; relecture : plus rien à
   corriger.
5. **Harnais** : 24/27 au premier essai, à cause du harnais lui-même
   (sélecteur, attente, `404` attendu compté comme erreur) ; corrigé,
   27/27.
6. **Erreurs de l'agent sur la documentation** : nombre de fichiers de
   test backend écrit 14 au lieu de 13 (`helpers.js` compté), corrigé ;
   une commande d'écriture de la documentation refusée par le shell
   (guillemets), relancée par des fichiers de script.

**Vérifications.** Backend 147/147, frontend 212/212, build sans
avertissement, `npm audit` à 0 ; 8 bugs introduits, 8 détectés ;
démarrage réel du serveur avec un secret absent, public, trop court ;
correction des dates vérifiée sur Atlas ; navigateur 27/27.

**Fichiers modifiés.** Racine : `.gitignore` (nouveau), `package.json` et
`package-lock.json` (supprimés), 559 fichiers `node_modules/` (retirés du
suivi), `README.md`, `REPORT.md`, `API_CONTRACT.md`, `Tests.md`,
`compte-rendu/V2.md`, cette entrée. Backend : `src/config.js`,
`src/server.js`, `src/routes/reactions.js`, `test/config.test.js`
(nouveau), `test/reactions.test.js`, `package-lock.json`, `analyse.md`.
Frontend : `package.json`, `package-lock.json`, `analyse.md`.

**Ce que je sais expliquer sans l'agent.**
- Pourquoi un secret de secours écrit dans le code n'est pas un secret.
- Pourquoi Mongoose change `updatedAt` sur un simple `$inc`, et comment
  l'éviter.
- Pourquoi les paquets Angular se mettent à jour ensemble.
- Pourquoi `node_modules` ne se versionne pas.

### Entrée V2.11 — Livraison de la V2 (29/11/2026)

**Prompt (recopié tel quel).**
> oui on y va

**Démarche de l'agent.** Vérification préalable : `main` entièrement
contenue dans `V2` (aucun commit propre à `main`), donc fusion en avance
rapide, comme aux TP précédents (aucun commit de fusion dans l'historique
de `main`). README, REPORT et compte-rendu mis à jour avant le commit, pour
que le tag `v2.0` désigne un état documenté comme livré. Ensuite : commit
du check-up, push de `V2`, `git merge --ff-only V2` sur `main`, tag annoté
`v2.0`, push de `main` et du tag, retour sur `V2`.

**Ce que je sais expliquer sans l'agent.** La différence entre une fusion
en avance rapide et un commit de fusion ; pourquoi un tag annoté pour une
version livrée.

### Entrée V2.12 — Préparation de la vidéo de démonstration (30/11/2026)

**Prompts (recopiés tels quels).**
> Bon maintenant je dois faire une petite vidéo de démo de mon application, je vais présenter tout d'abord les fonctionnalités du mini réseau social etc, puis aussi un petit peu le côté technique avce les requêtes dans la console etc, établis avec moi un plan pour mener à bien cette tâche. Du coup on va garder un seul compte de démo qu'on va nommer autrement et tu me donneras les logs et je créerai un autre compte en direct auquel j'ajouterai des photos que j'ai et je le ferai interagir avec l'autre histoire de bien tout montrer.

> tu peux me recopier le scénario dans un fichier pdf ?

> tu peux me clear le backend je dois refaire uen prise

**Démarche de l'agent.** Lecture seule de la base d'abord : un seul compte
possédait les albums. Constat dans le code : le backend recrée
`demo@example.com` au démarrage s'il manque, et la page de connexion
pré-remplit cet email ; d'où la proposition, validée, de donner cet email
au compte conservé (renommé Ondine) plutôt que d'en créer un nouveau.
Script de nettoyage hors dépôt, lancé d'abord en simulation, puis appliqué ;
compteurs `likeCount` / `commentCount` recalculés, sans toucher `updatedAt`.
Vérification navigateur et API. Scénario mis en page en HTML puis converti
en PDF avec Playwright. Pour la nouvelle prise : suppression de tout ce qui
a été créé après la préparation (compte, album, cartes, fichiers photo,
réactions), simulation puis application, contrôle des fichiers orphelins.

**Réponse aux questions de tournage.** L'onglet Réseau n'enregistre que
lorsque les DevTools sont ouverts : les ouvrir dans une fenêtre séparée pour
la partie technique et refaire les actions. Deux onglets d'une même fenêtre
partagent la session : utiliser une fenêtre privée pour le second compte.

**Ce que je sais expliquer sans l'agent.** Pourquoi recalculer les
compteurs après une suppression directe en base ; pourquoi deux onglets
partagent le même `localStorage`.

### Entrée V2.13 — README de rendu (30/11/2026)

**Prompt (recopié tel quel).**
> ah non attends regarde les consignes de rendu tu peux m'aide à faire ça rapidement

(avec une capture des consignes : lien du dépôt, README soigné présentant
le projet et ses points les plus originaux, lien vers une vidéo de
démonstration)

**Démarche de l'agent.** Ajout en haut du README, sans réécrire le reste :
lien de la vidéo (provisoire, la vidéo n'étant pas encore en ligne), deux
captures existantes, section des points originaux, chacun vérifié dans le
code ou la documentation (catalogue TCGdex, contrôle du thème, URL signées,
activité calculée à la lecture, nombre de tests). Commit et push de `V2`
et `main` validés par l'utilisateur ; le tag `v2.0` n'est pas déplacé.

**Fichiers modifiés.** `README.md`, `compte-rendu/V2.md`, cette entrée.
