import fs from "node:fs";
import path from "node:path";

// Dossier des fichiers envoyés par les utilisateurs : les photos de cartes
// (V2, étape 3). Jamais servi tel quel : uniquement via les URL signées.
export const UPLOADS = path.resolve("data/uploads");

try {
  // mkdirSync est utilisé au démarrage : l'application doit disposer de ce
  // dossier avant de pouvoir accepter le premier upload.
  fs.mkdirSync(UPLOADS, { recursive: true });
  console.log(`[startup] Dossier des uploads prêt : ${UPLOADS}`);
} catch (error) {
  console.error("[startup] Impossible de créer le dossier des uploads", error);
  throw error;
}

// Secret de développement : il est écrit dans le dépôt, donc connu de tous.
// Il ne sert qu'aux tests (node --test ne lit pas .env) ; le serveur refuse
// de démarrer avec lui (checkSecret, appelé par server.js — V2, 29/11/2026).
export const DEV_SECRET = "tp1-development-secret";
export const SECRET_MIN_LENGTH = 32;

// Ce secret reste côté serveur. Il ne doit jamais être copié dans Angular.
// Il signe les JWT et les URL des photos (services/images.js).
export const SECRET = process.env.JWT_SECRET || DEV_SECRET;

/**
 * Vérifie le secret au démarrage du serveur : présent, différent du secret
 * de développement, et assez long pour ne pas être deviné. Lève une erreur
 * explicite sinon (sans jamais afficher la valeur).
 */
export function checkSecret(value) {
  if (!value) {
    throw new Error("JWT_SECRET manque dans backend/.env");
  }
  if (value === DEV_SECRET) {
    throw new Error("JWT_SECRET ne doit pas être le secret de développement (il est public)");
  }
  if (value.length < SECRET_MIN_LENGTH) {
    throw new Error(`JWT_SECRET trop court : ${SECRET_MIN_LENGTH} caractères au moins`);
  }
}
