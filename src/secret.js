/** Heuristique locale : ce texte ressemble-t-il à un mot de passe, une clé ou un numéro de carte ? */
const luhn = (d) => { let s = 0; [...d].reverse().forEach((c, i) => { let n = Number(c); if (i % 2) { n *= 2; if (n > 9) n -= 9; } s += n; }); return s % 10 === 0; };
export function looksSecret(raw, app = "") {
  const t = (raw || "").trim();
  if (!t) return false;
  if (/keepass|bitwarden|1password|proton ?pass|dashlane|lastpass|nordpass|enpass/i.test(app)) return true;
  if (/-----BEGIN [A-Z ]*PRIVATE KEY-----/.test(t)) return true;
  if (/(?:^|[^a-z])(?:mot de passe|mdp|password|passwd|pwd|token|jeton|api[_ -]?key|secret)\s*[:=]\s*\S{4,}/i.test(t)) return true;
  if (/\b(?:sk-[\w-]{16,}|gh[pousr]_\w{20,}|github_pat_\w{20,}|AKIA[0-9A-Z]{16}|xox[abprs]-[\w-]{10,}|eyJ[\w-]{10,}\.[\w-]{10,}\.[\w-]*|AIza[\w-]{30,}|glpat-[\w-]{16,})/.test(t)) return true;
  const digits = t.replace(/[ -]/g, "");
  if (/^\d{13,19}$/.test(digits)) return luhn(digits);
  if (/^[a-z][a-z0-9+.-]*:\/\/[^/\s:@]+:[^/\s@]+@/i.test(t)) return true; // identifiants dans une adresse
  if (/\s/.test(t) || t.length < 8 || t.length > 200) return false;
  if (/^(?:[a-z][a-z0-9+.-]*:\/\/|www\.|mailto:)/i.test(t) || /^[a-z]:[\\/]|^\\\\|^~?\.{0,2}\//i.test(t) || /^[\w.+-]+@[\w-]+(?:\.[\w-]+)+$/.test(t)) return false;
  if (/^[\w()-]+(?:\.[\w()-]+)*\.(?=\w*[a-z])[a-z0-9]{2,5}$/i.test(t)) return false; // nom de fichier ou de domaine
  if (/^[\d.,:/+()€$%-]+$/.test(t)) return false; // nombres, dates, versions, téléphones
  if (/^#?[0-9a-f]{6,8}$/i.test(t) && t.length <= 9) return false; // couleur
  if (/^(?:\p{L}+[_-])+\d{1,4}$/u.test(t)) return false; // « Projet-2026 »
  const cls = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((r) => r.test(t)).length;
  if (/^[\p{L}'’-]+[.,;:!?]?$/u.test(t)) return false; // un simple mot
  if (cls >= 4) return true;
  if (cls === 3) return /\d/.test(t) && !/^[A-Z][a-z]+(?:[_-]?[A-Z]?[a-z]*)*[_-]?\d{1,4}$/.test(t);
  return t.length >= 20 && /\d/.test(t) && /[a-z]/i.test(t) && !/[_-].*[_-]/.test(t);
}
