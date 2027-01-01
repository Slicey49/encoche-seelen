// Le français est la langue source ; toute autre langue de Seelen UI affiche l'anglais.
const EN = {
  "Muet": "Muted", "Nouveau message": "New message", "Lecture en cours": "Now playing", "Session terminée": "Session complete", "Pause terminée": "Break over",
  "Clique pour lancer la pause": "Click to start the break", "Clique pour relancer une session": "Click to start another session",
  "Répondre": "Reply", "Réponse non envoyée": "Reply not sent", "Focus": "Focus", "Pause": "Break", "Ne pas déranger": "Do not disturb",
  "Appel": "Call", "Musique": "Music", "Volume": "Volume", "Minuteur": "Timer", "Tâches": "Tasks", "Presse-papiers": "Clipboard", "Fichiers": "Files", "Maison": "Home",
  "En cours": "Printing", "En pause": "Paused", "Préparation": "Preparing", "Terminée": "Finished", "Échouée": "Failed", "Au repos": "Idle", "Éteinte": "Offline", "État inconnu": "Unknown state",
  "Imprimante 3D": "3D printer", "Impression terminée": "Print finished", "La pièce est prête": "Your part is ready", "Impression arrêtée": "Print stopped", "À vérifier sur l'imprimante": "Check the printer", "Impression en pause": "Print paused", "L'imprimante attend une intervention": "The printer needs attention",
  "fin vers": "done around",
  "Jeton refusé par Home Assistant, colles-en un nouveau": "Home Assistant refused the token, paste a new one", "Renseigne l'adresse de Home Assistant dans les réglages (réseau local uniquement)": "Set the Home Assistant address in the settings (local network only)", "Colle ici un jeton Home Assistant pour l'imprimante et les boutons": "Paste a Home Assistant token to enable the printer and buttons",
  "Scène": "Scene", "Lumière": "Light", "Script": "Script", "Prise": "Switch", "Bascule": "Toggle", "Ventilateur": "Fan", "4 boutons au maximum": "4 buttons at most", "Aucune lumière ni scène trouvée": "No light or scene found", "Indisponible": "Unavailable", "Lancé": "Started", "Commande refusée": "Command refused",
  "Choisis tes boutons avec le lien en bas à droite": "Pick your buttons with the link at the bottom right", "Connexion à Home Assistant…": "Connecting to Home Assistant…", "Home Assistant ne répond pas, nouvel essai en cours": "Home Assistant is not responding, retrying", "Répond": "Online", "Ne répond pas": "Not responding", "Non vérifié": "Not checked", "Serveur": "Server",
  "Général": "Master", "Micro": "Microphone", "Couper / rétablir": "Mute / unmute", "Aucun périphérique audio": "No audio device", "Supprimer": "Delete", "Rien à faire pour l'instant": "Nothing to do right now",
  "Image": "Image", "Contenu copié": "Copied content", "Détacher": "Unpin", "Épingler": "Pin", "Copié": "Copied", "Copie impossible": "Could not copy", "Masquer": "Hide", "Afficher 5 secondes": "Show for 5 seconds", "•••••••••• masqué": "•••••••••• hidden",
  "Active l'historique du presse-papiers dans Windows (Win + V)": "Turn on clipboard history in Windows (Win + V)", "Presse-papiers vide": "Clipboard is empty", "Retirer de l'étagère (le fichier n'est pas supprimé)": "Remove from the shelf (the file is not deleted)", "Fichier introuvable": "File not found",
  "Retirer les tâches faites": "Clear completed tasks", "Vider l'étagère": "Empty the shelf", "Terminé": "Done", "Choisir les boutons": "Choose buttons", "Aucune lecture en cours": "Nothing playing",
  "Rétablir le micro": "Unmute microphone", "Couper le micro": "Mute microphone", "Rétablir le son": "Unmute sound", "Couper le son": "Mute sound",
  "Fermer": "Close", "Envoyer": "Send", "utilise le micro": "is using the microphone", "Ouvrir Discord": "Open Discord", "Précédent": "Previous", "Suivant": "Next", "Lecture / pause": "Play / pause", "Démarrer / pause": "Start / pause", "Phase suivante": "Next phase", "Réinitialiser": "Reset",
  "Ajouter une tâche": "Add a task", "Glisse un fichier ici pour le garder sous la main": "Drop a file here to keep it handy", "Jeton d'accès longue durée": "Long-lived access token", "Connecter": "Connect", "Un serveur ne répond plus": "A server is not responding",
  "Dossier": "Folder", "Défaire le dossier": "Ungroup folder", "Retirer": "Remove", "Aucune application trouvée": "No app found", "Lecture du menu Démarrer…": "Reading the Start menu…", "Ajoute tes applis avec le lien en bas à droite, puis pose l'une sur l'autre pour créer un dossier": "Add your apps with the link at the bottom right, then drop one onto another to make a folder",
  "Organiser les onglets": "Arrange tabs", "Ordre d'origine": "Reset", "Afficher": "Show", "Garde au moins un onglet": "Keep at least one tab",
  "Applis": "Apps", "Ajouter des applis": "Add apps", "Ouverture refusée ou impossible": "Could not open, or not allowed", "Retour": "Back", "Renommer le dossier": "Rename folder", "Chercher une application": "Search for an app",
  "Pendant le plein écran": "While in full screen", "notifications manquées": "missed notifications", "notification manquée": "missed notification", "Notifications manquées": "Missed notifications", "Tout effacer": "Clear all",
  "Caméra": "Camera", "Aperçu": "Preview", "Changer de vue": "Switch view", "Commande envoyée": "Command sent", "Buse": "Nozzle", "Plateau": "Bed", "Couche": "Layer", "vide": "empty", "Confirmer": "Confirm", "Reprendre": "Resume", "Mettre en pause": "Pause print", "Confirmer l'arrêt": "Confirm stop", "Arrêter": "Stop",
};
export const KEYS = Object.keys(EN);
let fr = true;
export const setLang = (l) => { fr = !l || /^fr/i.test(l); document.documentElement.lang = fr ? "fr" : "en"; };
export const locale = () => (fr ? "fr-FR" : "en-GB");
export const T = (s) => (fr ? s : EN[s] ?? s);
/** Traduit les textes fixes de la page. */
export const translatePage = (root) => { if (fr) return; for (const e of root.querySelectorAll("*")) { for (const a of ["title", "placeholder"]) if (e.hasAttribute(a)) e.setAttribute(a, T(e.getAttribute(a))); for (const n of e.childNodes) if (n.nodeType === 3 && EN[n.data.trim()]) n.data = T(n.data.trim()); } };
