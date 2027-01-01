// Encoche, un widget pour Seelen UI. Licence AGPL-3.0-only.
// Aucun accès à Internet ni au compte Discord ; seules des adresses du réseau local sont jointes.
import { IconPackManager, invoke, SeelenCommand as C, SeelenEvent as E, Settings, subscribe, Widget } from "@seelen-ui/lib";
import { convertFileSrc } from "@tauri-apps/api/core";
import { getCurrentWebview } from "@tauri-apps/api/webview";
import { HA, localUrl, seal, unseal } from "./ha.js";
import { appsTab, drop } from "./apps.js";
import { arrange } from "./tabs.js";
import { looksSecret } from "./secret.js";
import { locale, setLang, T, translatePage } from "./i18n.js";

const W = 540, H = 360; // fenêtre fixe et transparente : seule la pilule s'anime dedans
const widget = Widget.self;
const $ = (s) => document.querySelector(s);
const P = {
  prev: "M6 5h2.4v14H6zM20 5v14L9.5 12z", next: "M15.6 5H18v14h-2.4zM4 5l10.5 7L4 19z", play: "M7 4.5v15l12.5-7.5z", pause: "M6.5 5h4v14h-4zM13.5 5h4v14h-4z",
  vol: "M4 9v6h4l5 4.5v-15L8 9zM16 8.2a5 5 0 0 1 0 7.6l1.4 1.5a7 7 0 0 0 0-10.6z", mute: "M4 9v6h4l5 4.5v-15L8 9zM21 9.6 19.6 8.2 17.5 10.3 15.4 8.2 14 9.6l2.1 2.1L14 13.8l1.4 1.4 2.1-2.1 2.1 2.1 1.4-1.4-2.1-2.1z",
  close: "M18.3 7.1 16.9 5.7 12 10.6 7.1 5.7 5.7 7.1l4.9 4.9-4.9 4.9 1.4 1.4 4.9-4.9 4.9 4.9 1.4-1.4-4.9-4.9z",
  call: "M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z",
  home: "M12 3 2.5 11h2.7v9h5.3v-6h3v6h5.3v-9h2.7z", printer: "M4 3h16v2H4zM4 5h2v14H4zM18 5h2v14h-2zM3 19h18v2H3zM10 5h4v4l-2 2-2-2zM8.5 14h7v5h-7z", eye: "M12 6c4.500 0 8 3 9.500 6-1.500 3-5 6-9.500 6s-8-3-9.500-6C4 9 7.500 6 12 6zm0 2.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z", send: "M3 4l18 8-18 8 3-8zm4.500 7H14v2H7.500z", scene: "M12 3l2.300 6.200L21 12l-6.700 2.800L12 21l-2.300-6.200L3 12l6.700-2.800z", bulb: "M12 2a7 7 0 0 0-4 12.700V17h8v-2.300A7 7 0 0 0 12 2zM8.500 18.500h7V20h-7zM10 21h4v1.500h-4z",
  list: "M3.5 6.2 5 7.7 8 4.7 9 5.7 5 9.7 2.5 7.2zM11 6h10v2H11zM3.5 15.2 5 16.7 8 13.7 9 14.7 5 18.7 2.5 16.2zM11 15h10v2H11z", clip: "M9 2h6v2h4v17H5V4h4zM7 6v13h10V6h-2v2H9V6z", folder: "M3 5h6.5l2 2.2H21V19H3z", check: "M9.5 16.2 5.3 12l-1.4 1.4 5.6 5.6L20.6 7.9l-1.4-1.4z", mic: "M12 14.5a3 3 0 0 0 3-3v-6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5.2-3a5.2 5.2 0 0 1-10.4 0H5a7 7 0 0 0 6 6.9V22h2v-3.6a7 7 0 0 0 6-6.9z", pin: "M14 2v2h-1v6l3 3v2h-3.2v6h-1.6v-6H8v-2l3-3V4h-1V2z",
  timer: "M9 1h6v2H9zM12 5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zm1 9h-2V8.5h2z", tune: "M4 6h9v2H4zM17 6h3v2h-3zM14 4h2v6h-2zM4 16h3v2H4zM11 16h9v2h-9zM8 14h2v6H8z", back: "M15.4 5 17 6.600 11.600 12l5.400 5.400L15.400 19l-7-7z", grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z", bell: "M12 2.500a1.500 1.500 0 0 1 1.500 1.500v.7A6 6 0 0 1 18 10.500V16l2 2v1H4v-1l2-2v-5.500a6 6 0 0 1 4.500-5.800V4A1.500 1.500 0 0 1 12 2.500zM10 20h4a2 2 0 0 1-4 0z", reset: "M12 5V1L6.5 6 12 11V7a5.5 5.5 0 1 1-5.5 5.5h-2A7.5 7.5 0 1 0 12 5z", note: "M12 3v10.6A4 4 0 1 0 14 17V7h4V3z",
};
const svg = (n) => { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 24 24"); const p = document.createElementNS(s.namespaceURI, "path"); p.setAttribute("d", P[n]); s.append(p); return s; };
const setIcon = (el, n) => { if (el.dataset.i !== (n || "")) { el.dataset.i = n || ""; el.replaceChildren(...(n ? [svg(n)] : [])); } };
const text = (el, t) => { if (el.textContent !== t) el.textContent = t; };
const pad = (n) => String(n).padStart(2, "0");
const clock = (s) => { s = Math.max(0, Math.floor(s)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return h ? `${h}:${pad(m)}:${pad(s % 60)}` : `${m}:${pad(s % 60)}`; };
const fail = (what) => (e) => console.error(what, e);
const get = (cmd, def) => invoke(cmd).catch((e) => { console.error(cmd, e); return def; });
/** Images locales uniquement : une image http(s) distante n'est jamais chargée. */
const localSrc = (src) => {
  if (!src) return null;
  if (/^https?:/i.test(src)) { try { return new URL(src).hostname === "asset.localhost" ? src : null; } catch { return null; } }
  return /^(asset|data|blob):/i.test(src) ? src : /^[a-z]:[\\/]/i.test(src) ? convertFileSrc(src) : null;
};
const setImg = (el, src) => { const s = src || ""; if (el.dataset.s !== s) { el.dataset.s = s; s ? (el.src = s) : el.removeAttribute("src"); } el.hidden = !s; };

await widget.init({ useThemes: false });

let cfg, monitor, windows = [], notifMode = "All", focusAssist = false, players = [], devices = [[], []];
let icons = null;
const S = { hover: false, panel: false, peek: null, queue: [], callSince: 0, visible: null, reveal: false, tab: "music", flash: "" };

// ───────── réglages
const applyCfg = (s) => {
  cfg = s.getCurrentWidgetConfig();
  const r = document.documentElement.style;
  r.setProperty("--bg-a", cfg.opacity / 100); r.setProperty("--top", `${cfg.margin}px`); r.setProperty("--accent", cfg.accent); document.documentElement.dataset.style = cfg.style;
};
const first = await Settings.getAsync(); setLang((first.inner || first).language); translatePage(document.body); applyCfg(first);
let haKey = "";

// ───────── fenêtre
const pickMonitor = (l) => l.find((m) => m.isPrimary) || l[0];
async function place() {
  if (!monitor) return;
  const d = window.devicePixelRatio || 1, r = monitor.rect, cx = (r.left + r.right) / 2;
  await widget.setPosition({ left: cx - (W * d) / 2, top: r.top, right: cx + (W * d) / 2, bottom: r.top + H * d });
}
let through = null;
const setThrough = (v) => { if (through !== v) { through = v; widget.window.setIgnoreCursorEvents(v).catch(fail("click-through")); } };

const topWindow = () => windows.filter((w) => !w.isIconic && w.monitor === monitor?.id).sort((a, b) => b.lastForegroundAt - a.lastForegroundAt)[0];
const isFullscreen = () => cfg.hideFullscreen && !!topWindow()?.isFullscreen;
const isCovering = () => {
  if (!cfg.smartHide || !monitor) return false;
  const d = window.devicePixelRatio || 1, cx = (monitor.rect.left + monitor.rect.right) / 2;
  return windows.some((w) => w.rect && !w.isIconic && w.monitor === monitor.id && w.rect.bottom > monitor.rect.top && w.rect.top < monitor.rect.top + ((cfg.style === "notch" ? 0 : cfg.margin) + 32) * d && w.rect.left < cx + 64 * d && w.rect.right > cx - 64 * d);
};
const isDnd = () => notifMode !== "All" || focusAssist;

// ───────── données dérivées
const player = () => players.find((p) => p.default) || players.find((p) => p.playing) || players[0] || null;
const output = () => devices[1].find((d) => d.isDefaultMultimedia) || null;
const isDiscord = (s) => !s.isSystem && /discord/i.test(`${s.name} ${s.appId} ${s.id}`);
const discordMic = () => cfg.showCalls && devices[0].some((d) => d.sessions.some(isDiscord));

// ───────── Pomodoro (conservé localement par le widget)
const pomo = Object.assign({ phase: "work", running: false, end: 0, left: 0 }, (() => { try { return JSON.parse(localStorage.getItem("pomo")) || {}; } catch { return {}; } })());
const phaseLen = (p) => (p === "work" ? cfg.pomoWork : cfg.pomoBreak) * 60;
if (!pomo.left) pomo.left = phaseLen(pomo.phase);
const savePomo = () => { try { localStorage.setItem("pomo", JSON.stringify(pomo)); } catch { /* stockage indisponible */ } };
const pomoLeft = () => (pomo.running ? (pomo.end - Date.now()) / 1000 : pomo.left);
const pomoActive = () => pomo.running || pomo.left < phaseLen(pomo.phase);
const pomoToggle = () => { if (pomo.running) { pomo.left = Math.max(1, pomoLeft()); pomo.running = false; } else { pomo.end = Date.now() + pomo.left * 1000; pomo.running = true; } savePomo(); render(); };
const pomoPhase = (phase, run) => { Object.assign(pomo, { phase, running: false, left: phaseLen(phase) }); if (run) { pomo.running = true; pomo.end = Date.now() + pomo.left * 1000; } savePomo(); render(); };
function pomoTick() {
  if (!pomo.running || pomoLeft() > 0) return;
  const done = pomo.phase, late = -pomoLeft() > 60;
  pomoPhase(done === "work" ? "break" : "work", false);
  if (late || isFullscreen()) return;
  peek({ kind: "notif", local: true, icon: "timer", meta: "Pomodoro", title: done === "work" ? T("Session terminée") : T("Pause terminée"), body: done === "work" ? `${T("Clique pour lancer la pause")} (${cfg.pomoBreak} min)` : T("Clique pour relancer une session"), tint: "#b8690a", open: () => pomoToggle() }, 9000);
  if (cfg.pomoSound && !isDnd()) beep();
}
function beep() {
  try { const a = new AudioContext(), t = a.currentTime; [660, 880].forEach((f, i) => { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0, t + i * .18); g.gain.linearRampToValueAtTime(.08, t + i * .18 + .02); g.gain.exponentialRampToValueAtTime(.0001, t + i * .18 + .5); o.connect(g).connect(a.destination); o.start(t + i * .18); o.stop(t + i * .18 + .55); }); setTimeout(() => a.close(), 1200); } catch (e) { console.warn(e); }
}

// ───────── affichages temporaires
/** Ce qui arrive pendant un jeu ou un plein écran est gardé en mémoire (jamais sur le disque) et résumé au retour. */
const missed = []; let recap = 0;
const miss = (p) => { missed.unshift({ ...p, at: Date.now(), fresh: true }); missed.length = Math.min(missed.length, 30); };
function tellMissed() {
  clearTimeout(recap); recap = 0; const l = missed.filter((x) => x.fresh);
  if (!l.length || isFullscreen() || isDnd()) return;
  l.forEach((x) => { x.fresh = false; }); const by = new Map(); for (const x of l) by.set(x.meta, (by.get(x.meta) || 0) + 1);
  peek({ kind: "notif", local: true, icon: "bell", meta: T("Pendant le plein écran"), title: l.length > 1 ? `${l.length} ${T("notifications manquées")}` : `1 ${T("notification manquée")}`, body: [...by].map(([n, c]) => `${n} ${c}`).join(" · "), tint: "#5b4a92", open: () => { S.panel = true; S.tab = "missed"; render(); } }, 8000);
}
const forget = (x) => { const i = missed.indexOf(x); if (i >= 0) missed.splice(i, 1); render(); };
let peekTimer = 0;
function armPeek(ms) { clearTimeout(peekTimer); peekTimer = setTimeout(endPeek, ms); }
function endPeek() {
  if ((S.hover || typing) && S.peek?.kind === "notif") return armPeek(1200); // on laisse lire tant que le curseur est dessus
  S.peek = null; const n = S.queue.shift(); n ? peek(n, cfg.notifTime * 1000) : render();
}
function peek(p, ms) {
  if (isFullscreen()) { if (p.keep) miss(p); return; }
  if (p.kind === "volume" && (S.panel || S.peek?.kind === "notif")) return render();
  if (p.kind === "notif" && S.peek?.kind === "notif") { if (S.queue.length < 5) S.queue.push(p); return render(); }
  S.peek = p; if (p.kind === "notif") S.panel = false;
  armPeek(ms); render();
}

// ───────── notifications Windows
let known = null;
function onNotifications(list) {
  const fresh = known ? list.filter((n) => !known.has(n.id) && Date.now() - Number(n.date) < 15000) : [];
  known = new Set(list.map((n) => n.id));
  if (S.peek?.id && !known.has(S.peek.id)) { blurInput(); S.hover = false; clearTimeout(peekTimer); endPeek(); }
  S.queue = S.queue.filter((q) => !q.id || known.has(q.id));
  for (const x of [...missed]) if (x.id && !known.has(x.id)) missed.splice(missed.indexOf(x), 1);
  if (!cfg.showNotifs) return;
  if (isFullscreen()) { if (cfg.showMissed) fresh.forEach((n) => miss(toPeek(n))); return; }
  if (isDnd()) return;
  fresh.sort((a, b) => Number(a.date) - Number(b.date)).forEach((n) => peek(toPeek(n), cfg.notifTime * 1000));
}
function toPeek(n) {
  const kids = n.content?.visual?.binding?.$value || [], texts = [];
  let avatar = null;
  for (const k of kids) {
    if (k.text) texts.push(k.text.$value);
    else if (k.image && k.image["@placement"] === "AppLogoOverride") avatar = k.image["@src"];
    else if (k.group) k.group.subgroup.forEach((g) => g.$value.forEach((c) => c.text && texts.push(c.text.$value)));
  }
  const t = texts.map((x) => (x || "").replace(/\s+/g, " ").trim()).filter((x) => x && !/^ms-resource:/i.test(x));
  if (!cfg.showPreview) t.splice(1, 9, T("Nouveau message"));
  IconPackManager.requestIconExtraction({ umid: n.appUmid }).catch(() => {});
  const acts = n.content?.actions?.$value || [], inp = acts.find((x) => x.input && x.input["@type"] === "Text")?.input;
  const btns = acts.filter((x) => x.action && x.action["@placement"] !== "ContextMenu" && x.action["@activationType"] !== "System").map((x) => x.action);
  const act = inp && (btns.find((x) => x["@hint-inputid"] === inp["@id"]) || (btns.length === 1 ? btns[0] : btns.find((x) => /reply|répond|repond|send|envoy/i.test(`${x["@content"]} ${x["@arguments"]}`))));
  const reply = cfg.showReply && act ? { hint: inp["@placeHolderContent"] || T("Répondre"), send: (v) => invoke(C.ActivateNotification, { id: n.id, umid: n.appUmid, args: act["@arguments"], activationType: act["@activationType"], inputData: { [inp["@id"]]: v } }) } : null;
  return { kind: "notif", reply, id: n.id, umid: n.appUmid, avatar: localSrc(avatar), meta: n.appName, title: t[0] || n.appName, body: t.slice(1).join(" · "), open: () => openNotif(n) };
}
async function openNotif(n) {
  try {
    await invoke(C.ActivateNotification, { id: n.id, umid: n.appUmid, args: n.content["@launch"] ?? "", activationType: n.content["@activationType"], inputData: {} });
  } catch (e) {
    console.warn("activation refusée", e);
    // Discord n'expose pas toujours d'activateur : on ouvre alors simplement l'application (Seelen demande l'autorisation).
    if (/discord/i.test(n.appUmid)) await invoke(C.OpenFile, { path: "discord://" }).catch(fail("ouverture de Discord"));
  }
}
const appIcon = (umid) => { try { const i = icons?.getIcon({ umid }); return localSrc(i && (i.dark || i.base)); } catch { return null; } };

// ───────── média : la position est extrapolée entre deux événements
let mediaAt = Date.now(), mediaPos = 0, lastTitle = null;
function onMedia(list) {
  players = list; const p = player();
  if (p && Number(p.timeline.position) !== mediaPos) { mediaPos = Number(p.timeline.position); mediaAt = Date.now(); }
  if (p && !p.playing) mediaAt = Date.now();
  const title = p?.title ?? null;
  if (lastTitle !== null && title && title !== lastTitle && p.playing && cfg.showTrack && !isDnd() && !S.panel) peek({ kind: "notif", local: true, icon: "note", avatar: localSrc(p.thumbnail), square: true, meta: T("Lecture en cours"), title, body: p.author, open: () => openPanel(), tint: null }, 3500);
  lastTitle = title; render();
}
let lastVol = null;
function onDevices(d) {
  devices = d; const o = output(), v = o ? `${o.id}|${o.volume.toFixed(2)}|${o.muted}` : null;
  const same = lastVol && v && lastVol.split("|")[0] === v.split("|")[0];
  if (same && v !== lastVol && cfg.showVolume && !S.panel) peek({ kind: "volume" }, 1600);
  lastVol = v;
  const inCall = discordMic(); if (inCall && !S.callSince) S.callSince = Date.now(); if (!inCall) S.callSince = 0;
  render();
}
const toggleMute = () => { const o = output(); if (o) invoke(C.MediaToggleMute, { deviceId: o.id, sessionId: null }).catch(fail("muet")); };
const media = (cmd) => () => { const p = player(); if (p) invoke(cmd, { id: p.umid }).catch(fail("média")); };

// ───────── rendu
const el = $("#island");
let dragging = false;
const openPanel = () => { S.peek = null; clearTimeout(peekTimer); S.panel = true; S.tab = S.callSince ? "call" : player()?.playing ? "music" : printing() ? "print" : S.tab; render(); };
function mode() {
  if (S.panel) return "panel";
  if (S.peek) return S.peek.kind;
  if (!S.hover && !S.reveal && isCovering()) return "tucked";
  return S.callSince || pomoActive() || printing() || (cfg.showMedia && player()?.playing) ? "live" : "idle";
}
function render() {
  const hide = isFullscreen();
  if (S.visible !== !hide) { S.visible = !hide; if (hide) { S.panel = S.hover = S.reveal = false; endKeys(); S.peek = null; S.queue = []; clearTimeout(peekTimer); setThrough(true); widget.hide(); } else if (widget.isReady) widget.show(); }
  if (!hide && !recap && !isDnd() && missed.some((x) => x.fresh)) recap = setTimeout(tellMissed, 1200);
  if (hide) return;
  const m = mode(), p = player(), o = output(), now = new Date(), hm = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  el.dataset.mode = m;
  $(".alert").hidden = !serverDown() || m === "panel" || m === "notif"; el.classList.toggle("down", serverDown());
  const pr0 = printing() && m !== "panel" && m !== "notif" ? print() : null; $(".pline").hidden = !pr0; if (pr0) $(".pline").style.width = `${pr0.pct}%`;
  if (m === "idle" || m === "live") {
    const playing = cfg.showMedia && p?.playing, ic = $(".c-icon"), right = $(".c-right"), pa = pomoActive(), pr = printing() ? print() : null;
    const art = !S.callSince && playing ? localSrc(p.thumbnail) : null;
    setImg($(".c-art"), art);
    setIcon(ic, S.callSince ? "call" : art ? null : playing ? "note" : pa ? "timer" : pr ? "printer" : null);
    const phase = pomo.phase === "work" ? "work" : "rest";
    ic.className = `c-icon ${S.callSince ? "call" : pa && !playing ? phase : pr && !playing ? "print" : ""}`;
    const busy = S.callSince || playing, side = pa && busy ? clock(pomoLeft()) : pr && (busy || pa) ? `${pr.pct} %` : "";
    text(right, side); right.className = `c-right ${pa && busy ? phase : "print"}`;
    $(".eq").hidden = !playing || !!side || !!S.callSince;
    text($(".c-label"), S.callSince ? `Discord ${clock((Date.now() - S.callSince) / 1000)}` : playing ? p.title : pa ? `${pomo.phase === "work" ? T("Focus") : T("Pause")} ${clock(pomoLeft())}` : pr ? `${pr.pct} %${pr.left ? ` · ${mins(pr.left)}` : ""}` : hm);
  }
  const vol = o ? Math.round(o.volume * 100) : 0, vi = !o || o.muted || !vol ? "mute" : "vol";
  if (m === "volume") { setIcon($(".b-mute"), vi); $(".v-volume .bar b").style.width = `${o?.muted ? 0 : vol}%`; text($(".v-volume .num"), o?.muted ? T("Muet") : `${vol} %`); }
  if (m === "notif") {
    const n = S.peek, pic = $(".n-pic"), app = $(".n-app");
    const src = n.umid ? appIcon(n.umid) : null;
    setImg(app, src || (n.avatar ? null : iconData(n.icon || "note")));
    setImg($(".n-avatar"), n.avatar); $(".n-avatar").style.borderRadius = n.square ? "12px" : "50%";
    pic.classList.toggle("has-avatar", !!n.avatar);
    text($(".n-meta"), S.queue.length ? `${n.meta} · ${S.queue.length} de plus` : n.meta); text($(".n-title"), n.title); text($(".n-body"), n.body); $(".n-body").hidden = !n.body;
    el.classList.toggle("can-reply", !!n.reply); if (n.reply) $(".n-in").placeholder = n.reply.hint; if (n !== S.shown) { S.shown = n; $(".n-in").value = ""; }
  }
  if (m === "panel") renderPanel(p, o, now, hm);
  setTint(m === "notif" ? S.peek.tint || imgTint(S.peek.avatar || (S.peek.umid && appIcon(S.peek.umid))) : m === "panel" ? tabTint(p) : null);
}
const iconData = (n) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 36 36"><rect x="-6" y="-6" width="36" height="36" rx="9" fill="${n === "timer" ? "#ff9f0a" : "#3a3a40"}"/><path fill="#fff" d="${P[n]}"/></svg>`)}`;

// ───────── Home Assistant, imprimante 3D et serveurs
const ha = new HA(() => { trackPrint(); render(); });
ha.want = () => [...new Set([...Object.values(ha.printer() || {}).flat(), ...store.buttons].filter(Boolean))];
async function connect(force) {
  const k = `${cfg.haUrl}|${!!store.ha}`; if (!force && k === haKey) return; haKey = k;
  let t = ""; if (store.ha) try { t = await unseal(store.ha); } catch { store.ha = null; save(); }
  ha.start(cfg.haUrl, t);
}
const mins = (m) => (m = Math.max(0, Math.round(m)), m >= 60 ? `${Math.floor(m / 60)} h ${pad(m % 60)}` : `${m} min`);
function print() {
  const e = ha.status === "ok" && ha.printer(); if (!e) return null;
  const st = ha.states[e.status]?.s || "", l = ha.states[e.left], u = l?.a.unit_of_measurement, n = Number(l?.s);
  return { st: st.toLowerCase(), pct: Math.max(0, Math.min(100, Math.round(Number(ha.states[e.progress]?.s) || 0))), left: Number.isFinite(n) ? n * (u === "h" ? 60 : u === "s" ? 1 / 60 : u === "d" ? 1440 : 1) : 0, task: (e.task && !/^(unknown|unavailable)?$/.test(ha.states[e.task]?.s || "") && ha.states[e.task].s) || "" };
}
const BUSY = ["running", "pause", "prepare", "slicing", "init"];
const printing = () => cfg.showPrint && BUSY.includes(print()?.st);
const STATE = { running: T("En cours"), pause: T("En pause"), prepare: T("Préparation"), slicing: T("Préparation"), init: T("Préparation"), finish: T("Terminée"), failed: T("Échouée"), idle: T("Au repos"), offline: T("Éteinte") };
let lastPrint = null;
function trackPrint() {
  const p = print(); if (!p || !STATE[p.st]) return;
  const was = lastPrint; lastPrint = p.st; if (was === null || was === p.st || !cfg.showPrint) return;
  const note = (title, body, tint) => { if (S.panel && S.tab === "print") return; if (!isDnd() || isFullscreen()) peek({ kind: "notif", keep: cfg.showMissed, local: true, icon: "printer", meta: T("Imprimante 3D"), title, body, tint, open: () => { openPanel(); force("print"); } }, 12000); };
  if (BUSY.includes(was) && p.st === "finish") note(T("Impression terminée"), p.task || T("La pièce est prête"), "#23864a");
  else if (BUSY.includes(was) && p.st === "failed") note(T("Impression arrêtée"), p.task || T("À vérifier sur l'imprimante"), "#b3372f");
  else if (was === "running" && p.st === "pause") note(T("Impression en pause"), p.task || T("L'imprimante attend une intervention"), "#b8690a");
}
const servers = [1, 2].map((i) => ({ i, bad: 0, ok: null, get n() { return cfg[`server${i}Name`] || T("Serveur"); }, get url() { return (cfg[`server${i}Url`] || "").trim(); } }));
const watched = () => cfg.showServer ? servers.filter((s) => s.url) : [];
const reach = async (u) => { const x = localUrl(u); if (!x) return null; try { await fetch(x, { mode: "no-cors", cache: "no-store", credentials: "omit", signal: AbortSignal.timeout(5000) }); return true; } catch { return false; } };
async function checkServers() {
  const mark = (s, up) => { if (up === null) { s.ok = null; s.bad = 0; } else if (up) { s.ok = true; s.bad = 0; if (!store.seen.includes(s.url)) { store.seen.push(s.url); save(); } } else if (++s.bad >= 2) s.ok = store.seen.includes(s.url) ? false : null; }; // jamais d'alerte pour un serveur qui n'a encore jamais répondu // deux échecs de suite avant d'alerter
  await Promise.all(watched().map(async (s) => { const u = s.url, up = await reach(u); if (u === s.url) mark(s, up); })); render();
}
const serverDown = () => watched().some((s) => s.ok === false);
function renderHome() {
  const need = ha.status === "jeton" || ha.status === "refus" || ha.status === "adresse", box = $("[data-tab=home]");
  box.classList.toggle("pick", S.pick && ha.status === "ok");
  $(".h-setup").hidden = !need; $(".h-btns").hidden = need;
  text($(".h-msg"), ha.status === "refus" ? T("Jeton refusé par Home Assistant, colles-en un nouveau") : ha.status === "adresse" ? T("Renseigne l'adresse de Home Assistant dans les réglages (réseau local uniquement)") : T("Colle ici un jeton Home Assistant pour l'imprimante et les boutons")); $(".h-form").hidden = ha.status === "adresse";
  let h = 24;
  if (need) h += 74; else if (ha.status === "ok") {
    if (S.pick) {
      const all = ha.controls(); redraw($(".h-btns"), "p" + all.map((c) => c.id).join() + store.buttons.join(), () => all.length ? all.map((c) => { const i = store.buttons.indexOf(c.id), w = mk("div", `it ${i >= 0 ? "sel" : ""}`), k = mk("span", "ck"); if (i >= 0) setIcon(k, "check"); w.append(k, mk("span", "x", c.name), mk("span", "m", { scene: T("Scène"), light: T("Lumière"), script: T("Script"), switch: T("Prise"), input_boolean: T("Bascule"), fan: T("Ventilateur") }[c.dom])); w.addEventListener("click", () => { if (i >= 0) store.buttons.splice(i, 1); else if (store.buttons.length < 4) store.buttons.push(c.id); else { S.flash = T("4 boutons au maximum"); setTimeout(() => { S.flash = ""; render(); }, 1800); } save(); ha.follow(); render(); }); return w; }) : [mk("div", "empty", T("Aucune lumière ni scène trouvée"))]);
      h += 176;
    } else {
      const rows = store.buttons.map((id) => ({ id, v: ha.states[id] }));
      redraw($(".h-btns"), "b" + rows.map(({ id, v }) => `${id}${v?.s}${v?.a.friendly_name}`).join("|"), () => rows.length ? rows.map(({ id, v }) => { const once = /^(scene|script)\./.test(id), off = !v || v.s === "unavailable", b = mk("button", `hb ${!once && v?.s === "on" ? "on" : ""}`), i = mk("span"); setIcon(i, once ? "scene" : id.startsWith("light.") ? "bulb" : "home"); b.append(i, mk("span", "x", v?.a.friendly_name || id)); b.disabled = off; b.title = off ? T("Indisponible") : ""; b.addEventListener("click", () => ha.press(id).then(() => { if (once) { S.flash = T("Lancé"); render(); setTimeout(() => { S.flash = ""; render(); }, 1500); } }).catch(() => { S.flash = T("Commande refusée"); render(); setTimeout(() => { S.flash = ""; render(); }, 2500); })); return b; }) : [mk("div", "empty", T("Choisis tes boutons avec le lien en bas à droite"))]);
      h += 48;
    }
  } else { redraw($(".h-btns"), "w" + ha.status, () => [mk("div", "empty", ha.status === "connexion" ? T("Connexion à Home Assistant…") : T("Home Assistant ne répond pas, nouvel essai en cours"))]); h += 44; }
  redraw($(".h-srv"), JSON.stringify(watched().map((s) => [s.n, s.ok])) + ha.status + ha.up + cfg.haUrl, () => [...watched().map((s) => [s.n, s.ok]), ...(cfg.haUrl ? [["Home Assistant", ha.status === "ok" ? true : ha.status === "hors ligne" ? false : ha.status === "jeton" ? ha.up : null]] : [])].map(([n, ok]) => { const w = mk("span", `srv ${ok === true ? "up" : ok === false ? "ko" : ""}`, n); w.title = ok === true ? T("Répond") : ok === false ? T("Ne répond pas") : T("Non vérifié"); return w; }));
  return h;
}

const num = (id) => { const n = id ? parseFloat(ha.states[id]?.s) : NaN; return Number.isFinite(n) ? Math.round(n) : null; };
let camAt = 0, camBusy = false;
/** L'image n'est demandée que lorsque l'onglet est ouvert, toutes les 4 secondes au plus. */
function showPic(e) {
  const box = $(".pr-pic"), im = $(".pr-img"), cam = ha.image(e.cam), cover = ha.image(e.cover), view = cam && (S.pic !== "cover" || !cover) ? "cam" : cover ? "cover" : "";
  setIcon($(".pr-no"), "printer"); text($(".pr-k"), view === "cam" ? T("Caméra") : view === "cover" ? T("Aperçu") : ""); box.title = cam && cover ? T("Changer de vue") : ""; box.disabled = !(cam && cover);
  if (!view) { im.hidden = true; im.dataset.v = ""; return; }
  const same = im.dataset.v === view + (view === "cover" ? cover : ""); if (camBusy || (same && (view === "cover" || Date.now() - camAt < 4000))) return;
  const src = view === "cam" ? `${cam}${cam.includes("?") ? "&" : "?"}t=${Date.now()}` : cover, next = new Image(); camBusy = true; camAt = Date.now(); if (!same) im.hidden = true;
  const end = (ok) => () => { camBusy = false; im.dataset.v = view + (view === "cover" ? cover : ""); if (ok) im.src = src; im.hidden = !ok; };
  next.onload = end(true); next.onerror = end(false); next.src = src;
}
/** Pause, reprise et arrêt demandent deux clics, séparés d'au moins une demi-seconde. */
let ask = null;
function order(what, id) {
  if (!ask || ask.what !== what) { clearTimeout(ask?.t); ask = { what, at: Date.now(), t: setTimeout(() => { ask = null; render(); }, 4000) }; return render(); }
  if (Date.now() - ask.at < 500) return; clearTimeout(ask.t); ask = null;
  const say = (t) => { S.flash = T(t); render(); setTimeout(() => { S.flash = ""; render(); }, 2500); };
  ha.push(id).then(() => say("Commande envoyée")).catch(() => say("Commande refusée"));
}
function renderPrint() {
  const p = print(), e = ha.printer(); if (!p || !e) return 84;
  const busy = BUSY.includes(p.st); showPic(e);
  text($(".h-task"), p.task || T("Imprimante 3D")); text($(".h-state"), STATE[p.st] || T("État inconnu")); $(".h-bar").hidden = !busy; $(".h-bar b").style.width = `${p.pct}%`;
  text($(".h-pct"), busy ? `${p.pct} %` : ""); text($(".h-left"), busy && p.left ? `${mins(p.left)} · ${T("fin vers")} ${new Date(Date.now() + p.left * 60000).toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit" })}` : "");
  const deg = (n, a, b) => { const v = num(a), w = num(b); return v === null ? null : `${T(n)} ${v}${w ? `/${w}` : ""} °C`; }, la = num(e.layer), lt = num(e.layers);
  text($(".pr-t"), [deg("Buse", e.nozzle, e.nozzleTo), deg("Plateau", e.bed, e.bedTo), busy && la !== null && lt ? `${T("Couche")}\u00a0${la}/${lt}` : null].filter(Boolean).join(" · "));
  const tr = e.trays.map((id) => ha.states[id]).filter(Boolean);
  redraw($(".pr-ams"), JSON.stringify(tr.map((v) => [v.a.color, v.a.active, v.a.empty, v.a.type, v.a.remain, v.s])), () => tr.map((v, i) => {
    const d = mk("span", `dot ${v.a.active ? "on" : ""} ${v.a.empty ? "no" : ""}`), c = /^#[0-9a-f]{6}/i.exec(v.a.color || "")?.[0], left = Number(v.a.remain);
    if (c && !v.a.empty) d.style.background = c; d.title = v.a.empty ? `${i + 1} : ${T("vide")}` : `${i + 1} : ${v.a.type || v.s}${left > 0 ? ` · ${left} %` : ""}`; return d;
  }));
  const paused = p.st === "pause", a = paused ? e.resume : e.pause, can = (id) => !!id && !!ha.states[id] && ha.states[id].s !== "unavailable", b1 = $(".pr-pause"), b2 = $(".pr-stop");
  b1.hidden = !busy || !can(a); b2.hidden = !busy || !can(e.stop); const w = paused ? "resume" : "pause";
  text(b1, ask?.what === w ? T("Confirmer") : paused ? T("Reprendre") : T("Mettre en pause")); text(b2, ask?.what === "stop" ? T("Confirmer l'arrêt") : T("Arrêter")); b1.classList.toggle("sure", ask?.what === w); b2.classList.toggle("off", ask?.what === "stop");
  b1.onclick = () => order(w, a); b2.onclick = () => order("stop", e.stop);
  return 84 + (tr.length || !b1.hidden || !b2.hidden ? 44 : 0);
}

// ───────── teinte assortie au contenu, calculée sur place à partir de l'image locale
const tints = new Map();
function imgTint(src) {
  if (!src) return null;
  if (tints.has(src)) return tints.get(src);
  tints.set(src, null); if (tints.size > 60) tints.delete(tints.keys().next().value);
  const im = new Image(); im.crossOrigin = "anonymous";
  im.onload = () => { try {
    const c = document.createElement("canvas"); c.width = c.height = 20; const x = c.getContext("2d"); x.drawImage(im, 0, 0, 20, 20);
    const d = x.getImageData(0, 0, 20, 20).data; let R = 0, G = 0, B = 0, W = 0;
    for (let i = 0; i < d.length; i += 4) { const mx = Math.max(d[i], d[i + 1], d[i + 2]), mn = Math.min(d[i], d[i + 1], d[i + 2]), w = (d[i + 3] / 255) * ((mx - mn) / 255 + .02) * (mx / 255 + .1); R += d[i] * w; G += d[i + 1] * w; B += d[i + 2] * w; W += w; }
    if (W) { const k = Math.min(1.6, 150 / Math.max(R / W, G / W, B / W, 1)); tints.set(src, `rgb(${[R, G, B].map((v) => Math.min(255, Math.round((v / W) * k))).join(" ")})`); render(); }
  } catch (e) { console.warn("teinte", e); } };
  im.src = src; return null;
}
const setTint = (c) => { if (c && el.style.getPropertyValue("--tint") !== c) el.style.setProperty("--tint", c); };
const TINT = { call: "#1f8f4d", volume: "#3d5a96", tasks: "#2c6b50", clip: "#5b4a92", files: "#2f5f8f", home: "#1f6f78", print: "#1f6f78", apps: "#4a4a86", missed: "#5b4a92" };
const tabTint = (p) => S.tab === "music" ? imgTint(p && localSrc(p.thumbnail)) || "#3a3a44" : S.tab === "timer" ? (pomo.phase === "work" ? "#b8690a" : "#23864a") : TINT[S.tab];

// ───────── panneau à onglets
const TABS = [["missed", "bell", T("Notifications manquées")], ["call", "call", T("Appel")], ["apps", "grid", T("Applis")], ["music", "note", T("Musique")], ["volume", "vol", T("Volume")], ["timer", "timer", T("Minuteur")], ["tasks", "list", T("Tâches")], ["clip", "clip", T("Presse-papiers")], ["files", "folder", T("Fichiers")], ["print", "printer", T("Imprimante 3D")], ["home", "home", T("Maison")]];
const mk = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
const ibtn = (icon, title, f, cls = "") => { const b = mk("button", `ib ${cls}`); b.title = title; setIcon(b, icon); b.addEventListener("click", (e) => { e.stopPropagation(); f(e); }); return b; };
const tabOn = { clip: () => cfg.tabClip, files: () => cfg.tabFiles, tasks: () => cfg.tabTasks, home: () => cfg.tabHome && !!(cfg.haUrl || watched().length), call: () => !!S.callSince, apps: () => cfg.tabApps, print: () => cfg.showPrint && !!print(), missed: () => missed.length > 0 };
const PINNED = ["missed", "call"], FREE = TABS.map((t) => t[0]).filter((t) => !PINNED.includes(t));
const tabOrder = () => [...PINNED, ...arrange(FREE, store.tabs.order)], able = (id) => !tabOn[id] || !!tabOn[id](), masked = (id) => (store.tabs.hidden || []).includes(id);
/** Un onglet masqué se montre quand même si on l'appelle exprès (fichier déposé, alerte de l'imprimante). */
const shown = (id) => able(id) && (!masked(id) || S.force === id), visible = () => tabOrder().filter(shown), force = (id) => { S.tab = S.force = id; render(); };
const goTab = (id) => { if (id !== S.force) S.force = null; S.tab = id; S.pick = false; clearTimeout(ask?.t); ask = null; apps.reset(); blurInput(); };
for (const [id, ic, title] of TABS) { const b = mk("button", id); b.dataset.t = id; b.title = title; setIcon(b, ic); b.addEventListener("click", () => { goTab(id); render(); }); $(".tabs").append(b); }
/** Ne reconstruit une liste que si son contenu a changé, pour ne jamais voler un clic en cours. */
const redraw = (box, key, build) => { if (box.dataset.k === key) return; box.dataset.k = key; box.replaceChildren(...build()); };

let store = { tasks: [], files: [], apps: [], buttons: [], ha: null, seen: [], tabs: {} }, clip = { history: [], pinnedIds: [] };
const save = () => invoke(C.WriteFile, { filename: "donnees.json", content: JSON.stringify(store) }).catch(fail("enregistrement"));
const baseName = (p) => p.split(/[\\/]/).pop() || p;
const isImg = (p) => /\.(png|jpe?g|webp|gif|svg)$/i.test(p);
const asked = new Set(), want = (o) => { const k = o.umid || o.path; if (!k || asked.has(k)) return; asked.add(k); IconPackManager.requestIconExtraction(o).catch(() => {}); };
const fileIcon = (p) => { if (isImg(p)) return localSrc(p); try { const i = icons?.getIcon({ path: p }); if (!i) want({ path: p }); return localSrc(i && (i.dark || i.base)); } catch { return null; } };
const addFiles = (paths) => { for (const p of paths) if (!store.files.includes(p)) store.files.unshift(p); store.files.length = Math.min(store.files.length, 20); save(); };
const progIcon = (a) => { const i = a.umid && appIcon(a.umid); if (i) return i; if (a.umid) want({ umid: a.umid }); return fileIcon(a.path); };
const apps = appsTab({
  root: $("[data-tab=apps]"), store: () => store, S, mk, ibtn, setIcon, redraw, T, icon: progIcon, save: () => save(), render: () => render(), load: () => get(C.GetStartMenuItems, []),
  launch: (a) => invoke(C.OpenFile, { path: a.umid ? `shell:AppsFolder\\${a.umid}` : a.path }).then(() => shutPanel()).catch((e) => { fail("ouverture")(e); S.flash = T("Ouverture refusée ou impossible"); render(); setTimeout(() => { S.flash = ""; render(); }, 2500); }),
});
const discordOut = () => devices[1].flatMap((d) => d.sessions.filter(isDiscord).map((x) => ({ d, x })));
const discordIn = () => devices[0].find((d) => d.sessions.some(isDiscord));
const isMuted = () => { const o = discordOut(); return o.length > 0 && o.every(({ x }) => x.muted); };

function volRows(o) {
  const mic = devices[0].find((d) => d.isDefaultCommunications) || devices[0].find((d) => d.isDefaultMultimedia), rows = [];
  if (o) rows.push({ id: o.id, d: o.id, s: null, n: T("Général"), v: o.volume, m: o.muted, i: "vol" });
  if (mic) rows.push({ id: mic.id, d: mic.id, s: null, n: T("Micro"), v: mic.volume, m: mic.muted, i: "mic" });
  const seen = new Set();
  for (const x of o?.sessions || []) { if (x.isSystem || seen.has(x.appId)) continue; seen.add(x.appId); rows.push({ id: x.appId, d: o.id, s: x.instanceId, n: x.name, v: x.volume, m: x.muted, i: "note", img: x.iconPath ? fileIcon(x.iconPath) : null }); }
  return rows.slice(0, 9);
}
const pend = new Map();
function setLevel(r, v) { const first = !pend.has(r.id); pend.set(r.id, v); if (first) setTimeout(() => { const n = pend.get(r.id); pend.delete(r.id); invoke(C.SetVolumeLevel, { deviceId: r.d, sessionId: r.s, level: n / 100 }).catch(fail("volume")); }, 60); }
function renderVolume(box, o) {
  const rows = volRows(o);
  redraw(box, rows.map((r) => r.id + r.s + (r.img || "")).join("|") || "vide", () => rows.length ? rows.map((r, i) => {
    const w = mk("div", "vol"), b = ibtn(r.i, T("Couper / rétablir"), () => { const c = volRows(output())[i]; if (c) invoke(C.MediaToggleMute, { deviceId: c.d, sessionId: c.s }).catch(fail("muet")); }), n = mk("span", "n", r.n), g = mk("input"), t = mk("span", "num");
    g.type = "range"; g.min = 0; g.max = 100; g.setAttribute("aria-label", r.n);
    g.addEventListener("input", () => { dragging = true; g.style.setProperty("--v", `${g.value}%`); text(t, `${g.value} %`); setLevel(r, Number(g.value)); });
    g.addEventListener("change", () => setTimeout(() => (dragging = false), 250));
    if (r.img) { const im = mk("img"); im.onerror = () => im.remove(); im.src = r.img; n.prepend(im, " "); im.style.cssText = "display:inline-block;vertical-align:-4px;margin-right:6px"; }
    w.append(b, n, g, t); return w;
  }) : [mk("div", "empty", T("Aucun périphérique audio"))]);
  if (!dragging) rows.forEach((r, i) => { const w = box.children[i], v = Math.round(r.v * 100), g = w?.querySelector("input"); if (!g) return; g.value = v; g.style.setProperty("--v", `${r.m ? 0 : v}%`); text(w.querySelector(".num"), r.m ? T("Muet") : `${v} %`); w.querySelector(".ib").style.opacity = r.m ? .4 : 1; });
}
function renderTasks() {
  redraw($(".t-list"), JSON.stringify(store.tasks), () => store.tasks.length ? store.tasks.map((t) => {
    const w = mk("div", `it ${t.done ? "done" : ""}`), k = mk("span", "ck"); if (t.done) setIcon(k, "check");
    w.append(k, mk("span", "x", t.text), ibtn("close", T("Supprimer"), () => { store.tasks = store.tasks.filter((x) => x !== t); save(); render(); }));
    w.addEventListener("click", () => { t.done = !t.done; save(); render(); }); return w;
  }) : [mk("div", "empty", T("Rien à faire pour l'instant"))]);
}
const secret = (e) => cfg.clipMask && looksSecret(e.content.text, `${e.sourceAppName || ""} ${e.sourceAppPath || ""}`);
/** Efface de l'historique de Seelen les éléments non épinglés trop vieux ; les textes sensibles partent après 2 minutes. */
const gone = new Set();
function purgeClip() {
  if (!cfg.tabClip || !(cfg.clipTtl > 0)) return; const pins = new Set(clip.pinnedIds), now = Date.now();
  for (const e of clip.history) { if (pins.has(e.id) || gone.has(e.id)) continue; if (now - Number(e.timestamp) > (secret(e) ? Math.min(2, cfg.clipTtl) : cfg.clipTtl) * 60000) { gone.add(e.id); invoke(C.ClipboardDeleteEntry, { id: e.id }).catch((x) => { gone.delete(e.id); fail("effacement")(x); }); } }
}
function renderClip(box) {
  const pins = new Set(clip.pinnedIds), all = [...clip.history].sort((a, b) => pins.has(b.id) - pins.has(a.id)).slice(0, 25);
  redraw(box, all.map((e) => e.id + pins.has(e.id) + (S.seen === e.id)).join("|") + cfg.clipMask || "vide", () => all.length ? all.map((e) => {
    const c = e.content, w = mk("div", "it"), pinned = pins.has(e.id), hush = secret(e), shown = S.seen === e.id;
    if (c.bitmap) { const im = mk("img"); im.src = c.bitmap.startsWith("data:") ? c.bitmap : `data:image/webp;base64,${c.bitmap}`; w.append(im); }
    w.append(mk("span", `x ${hush && !shown ? "hush" : ""}`, hush && !shown ? T("•••••••••• masqué") : (c.text || c.webLink || (c.files?.length ? c.files.map(baseName).join(", ") : c.bitmap ? T("Image") : T("Contenu copié"))).replace(/\s+/g, " ").trim().slice(0, 200)), ...(hush ? [ibtn("eye", shown ? T("Masquer") : T("Afficher 5 secondes"), () => { S.seen = shown ? null : e.id; render(); if (!shown) setTimeout(() => { if (S.seen === e.id) { S.seen = null; render(); } }, 5000); })] : []), mk("span", "m", e.sourceAppName || ""),
      ibtn("pin", pinned ? T("Détacher") : T("Épingler"), () => invoke(pinned ? C.ClipboardUnpinEntry : C.ClipboardPinEntry, { id: e.id }).catch(fail("épingle")), pinned ? "pin" : ""),
      ibtn("close", T("Supprimer"), () => invoke(C.ClipboardDeleteEntry, { id: e.id }).catch(fail("suppression"))));
    w.addEventListener("click", async () => { try { await invoke(C.ClipboardSetContent, { id: e.id }); S.flash = T("Copié"); } catch { S.flash = T("Copie impossible"); } render(); setTimeout(() => { S.flash = ""; render(); }, 1500); }); return w;
  }) : [mk("div", "empty", clip.isHistoryEnabled === false ? T("Active l'historique du presse-papiers dans Windows (Win + V)") : T("Presse-papiers vide"))]);
}
function renderFiles() {
  redraw($(".f-list"), store.files.map((f) => f + (fileIcon(f) ? 1 : 0)).join("|"), () => store.files.map((f) => {
    const w = mk("div", "f"), im = mk("img"); im.src = fileIcon(f) || iconData("folder"); im.onerror = () => { im.onerror = null; im.src = iconData("folder"); }; w.title = f;
    w.append(im, mk("span", "x", baseName(f)), ibtn("close", T("Retirer de l'étagère (le fichier n'est pas supprimé)"), () => { store.files = store.files.filter((x) => x !== f); save(); render(); }));
    w.addEventListener("click", () => invoke(C.SelectFileOnExplorer, { path: f }).catch(() => { S.flash = T("Fichier introuvable"); render(); })); return w;
  }));
  $(".f-empty").hidden = store.files.length > 0;
}
function renderMissed(box) {
  redraw(box, missed.map((x) => `${x.id}${x.at}${x.umid && appIcon(x.umid) ? 1 : 0}`).join("|"), () => missed.map((x) => {
    const w = mk("div", "it"), im = mk("img", "sm"); im.src = (x.umid && appIcon(x.umid)) || iconData(x.icon || "bell"); im.onerror = () => im.remove();
    w.append(im, mk("span", "x", [x.title, x.body].filter(Boolean).join(" · ")), mk("span", "m", `${x.meta} ${new Date(x.at).toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit" })}`), ibtn("close", T("Retirer"), () => forget(x)));
    w.addEventListener("click", () => { missed.splice(missed.indexOf(x), 1); S.panel = S.hover = false; x.open?.(); render(); }); return w;
  }));
}
/** Organisation des onglets : un clic masque ou montre, un glisser déplace. Les appels et les notifications manquées restent en tête. */
let slid = false;
function renderTune() {
  const box = $("[data-tab=tune]"), list = arrange(FREE, store.tabs.order).filter(able), names = new Map(TABS.map((t) => [t[0], t]));
  const put = (v) => { store.tabs = { ...store.tabs, ...v }; save(); render(); };
  redraw(box, list.map((id) => id + masked(id)).join(), () => list.map((id) => {
    const [, ic, title] = names.get(id), w = mk("div", `ap tn ${masked(id) ? "off" : ""}`), face = mk("span", "a-i"), k = mk("span", "ck"); w.dataset.id = id;
    setIcon(face, ic); if (!masked(id)) setIcon(k, "check"); w.append(face, mk("span", "x", title), k); w.title = masked(id) ? T("Afficher") : T("Masquer");
    w.addEventListener("click", () => {
      if (slid) return; const h = store.tabs.hidden || [];
      if (masked(id)) return put({ hidden: h.filter((x) => x !== id) });
      if (list.filter((x) => !masked(x)).length > 1) return put({ hidden: [...h, id] });
      S.flash = T("Garde au moins un onglet"); render(); setTimeout(() => { S.flash = ""; render(); }, 2500);
    });
    w.addEventListener("pointerdown", (e) => {
      if (e.button) return; const x0 = e.clientX, y0 = e.clientY; let ghost = null, goal = null; slid = false;
      const clear = () => box.querySelectorAll(".before,.after").forEach((n) => n.classList.remove("before", "after"));
      const move = (v) => {
        if (!ghost) { if (Math.hypot(v.clientX - x0, v.clientY - y0) < 6) return; slid = S.grab = true; w.setPointerCapture(e.pointerId); ghost = face.cloneNode(true); ghost.classList.add("ghost", "tg"); document.body.append(ghost); w.classList.add("held"); w.removeAttribute("title"); }
        ghost.style.left = `${v.clientX}px`; ghost.style.top = `${v.clientY}px`; clear(); goal = null;
        const t = document.elementFromPoint(v.clientX, v.clientY)?.closest?.(".tn"); if (!t || t === w) return;
        const r = t.getBoundingClientRect(), where = v.clientX < r.left + r.width / 2 ? "before" : "after"; goal = { to: t.dataset.id, where }; t.classList.add(where);
      };
      const end = (ok) => () => {
        w.removeEventListener("pointermove", move); w.removeEventListener("pointerup", up); w.removeEventListener("pointercancel", no);
        clear(); ghost?.remove(); w.classList.remove("held"); S.grab = false; setTimeout(() => { slid = false; }, 0);
        if (ok && goal) { const l = arrange(FREE, store.tabs.order); put({ order: drop(l, l.indexOf(id), l.indexOf(goal.to), goal.where) }); }
      };
      const up = end(true), no = end(false); w.addEventListener("pointermove", move); w.addEventListener("pointerup", up); w.addEventListener("pointercancel", no);
    });
    return w;
  }));
  return Math.max(1, Math.ceil(list.length / 6)) * 76;
}
function renderPanel(p, o, now, hm) {
  const tabs = visible(); if (S.tab !== "tune" && !tabs.includes(S.tab)) S.tab = tabs[0] || "tune";
  document.querySelectorAll(".tabs button").forEach((b) => { b.hidden = !tabs.includes(b.dataset.t); b.style.order = tabs.indexOf(b.dataset.t); b.classList.toggle("on", b.dataset.t === S.tab); });
  document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("on", t.dataset.tab === S.tab));
  text($(".p-clock"), hm); text($(".p-date"), now.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" })); text($(".p-flag"), S.flash || (isDnd() ? T("Ne pas déranger") : ""));
  const nDone = store.tasks.filter((t) => t.done).length, cl = $(".b-clear"); cl.hidden = !((S.tab === "tasks" && nDone) || (S.tab === "files" && store.files.length) || S.tab === "apps" || S.tab === "missed" || (S.tab === "tune" && (store.tabs.order || store.tabs.hidden?.length)) || (S.tab === "home" && ha.status === "ok")); $(".p-tune").classList.toggle("on", S.tab === "tune"); text(cl, S.tab === "tune" ? T("Ordre d'origine") : S.tab === "apps" ? (S.add ? T("Terminé") : T("Ajouter des applis")) : S.tab === "missed" ? T("Tout effacer") : S.tab === "home" ? (S.pick ? T("Terminé") : T("Choisir les boutons")) : S.tab === "tasks" ? T("Retirer les tâches faites") : T("Vider l'étagère"));
  let h = 104;
  if (S.tab === "music") {
    const art = p ? localSrc(p.thumbnail) : null; setImg($(".p-art"), art); $(".p-noart").hidden = !!art; setIcon($(".p-noart"), "note");
    text($(".p-title"), p?.title || T("Aucune lecture en cours")); text($(".p-author"), p?.author || "");
    const len = p ? Number(p.timeline.end) / 1e9 : 0, pos = p ? Math.min(len, Number(p.timeline.position) / 1e9 + (p.playing ? (Date.now() - mediaAt) / 1000 : 0)) : 0;
    $(".p-time").hidden = !(len > 0); text($(".p-time .a"), clock(pos)); text($(".p-time .z"), clock(len)); $(".p-time .bar b").style.width = `${len ? (pos / len) * 100 : 0}%`;
    const c = p?.availableControls; $(".b-prev").disabled = !c?.previous; $(".b-next").disabled = !c?.next; $(".b-play").disabled = !p; setIcon($(".b-play"), p?.playing ? "pause" : "play");
    if (!(len > 0)) h = 82;
  } else if (S.tab === "volume") { const b = $("[data-tab=volume]"); renderVolume(b, o); h = Math.min(6, Math.max(1, b.children.length)) * 32 + 4; }
  else if (S.tab === "timer") { text($(".p-pomo .k"), pomo.phase === "work" ? T("Focus") : T("Pause")); text($(".p-pomo .t"), clock(pomoLeft())); setIcon($(".b-pstart"), pomo.running ? "pause" : "play"); $(".prog b").style.width = `${100 - (pomoLeft() / phaseLen(pomo.phase)) * 100}%`; h = 76; }
  else if (S.tab === "tasks") { renderTasks(); h = Math.min(5, Math.max(1, store.tasks.length)) * 34 + 42; }
  else if (S.tab === "clip") { const b = $("[data-tab=clip]"); renderClip(b); h = Math.min(6, Math.max(1.5, b.children.length)) * 34 + 2; }
  else if (S.tab === "files") renderFiles();
  else if (S.tab === "home") h = renderHome();
  else if (S.tab === "print") h = renderPrint();
  else if (S.tab === "tune") h = renderTune();
  else if (S.tab === "apps") h = apps.draw();
  else if (S.tab === "missed") { const b = $("[data-tab=missed]"); renderMissed(b); h = Math.min(6, Math.max(1, b.children.length)) * 34 + 2; }
  else if (S.tab === "call") {
    text($(".call-head .d"), clock((Date.now() - S.callSince) / 1000)); const m = !!discordIn()?.muted, d = isMuted();
    text($(".b-mic"), m ? T("Rétablir le micro") : T("Couper le micro")); $(".b-mic").classList.toggle("off", m); text($(".b-deaf"), d ? T("Rétablir le son") : T("Couper le son")); $(".b-deaf").classList.toggle("off", d); $(".b-deaf").disabled = !discordOut().length; h = 98;
  }
  document.documentElement.style.setProperty("--panel-h", `${Math.round(h) + 82}px`);
}

// La fenêtre ne prend le clavier que le temps d'écrire une tâche.
const tNew = $(".t-new");
let typing = null;
const blurInput = () => { if (!typing) return; const i = typing; typing = null; i.blur(); widget.window.setFocusable(false).catch(fail("clavier")); };
/** Panneau ouvert au clavier : Échap ferme, les flèches changent d'onglet, et il se referme si une autre fenêtre prend la main. */
function endKeys() { if (!S.keys) return; S.keys = false; if (!typing) widget.window.setFocusable(false).catch(fail("clavier")); }
function shutPanel() { blurInput(); endKeys(); apps.reset(); S.panel = S.hover = S.reveal = S.pick = false; S.seen = S.force = null; if (S.tab === "tune") S.tab = S.prev; render(); }
async function toggleByKey() {
  if (isFullscreen()) return; if (S.panel) return shutPanel();
  openPanel(); S.keys = true; try { await widget.window.setFocusable(true); await widget.focus(); } catch (e) { fail("clavier")(e); }
}
document.addEventListener("keydown", (e) => {
  if (!S.panel || !S.keys || typing) return; if (e.key === "Escape") return shutPanel();
  const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d || e.target.type === "range") return;
  const l = visible(); if (l.length) goTab(l[(l.indexOf(S.tab) + d + l.length) % l.length]); render();
});
for (const i of [tNew, $(".n-in"), $(".h-token"), $(".a-q"), $(".a-name")]) {
  i.addEventListener("click", (e) => e.stopPropagation());
  i.addEventListener("pointerdown", async () => { if (typing) { typing = i; return; } typing = i; try { await widget.window.setFocusable(true); await widget.focus(); i.focus(); } catch (e) { fail("clavier")(e); } });
  i.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.stopPropagation(); shutPanel(); } if (e.key === "Enter" && i === $(".a-name")) { blurInput(); render(); } });
}
$(".n-form").addEventListener("submit", async (e) => {
  e.preventDefault(); const p = S.peek, v = $(".n-in").value.trim(); if (!p?.reply || !v) return;
  try { await p.reply.send(v); $(".n-in").value = ""; blurInput(); S.hover = false; clearTimeout(peekTimer); S.peek = null; endPeek(); }
  catch (x) { console.error("réponse", x); text($(".n-meta"), T("Réponse non envoyée")); }
});
$(".n-form").addEventListener("click", (e) => e.stopPropagation());
$(".t-form").addEventListener("submit", (e) => { e.preventDefault(); const v = tNew.value.trim(); if (!v) return; store.tasks.unshift({ text: v, done: false }); store.tasks.length = Math.min(store.tasks.length, 50); tNew.value = ""; save(); render(); });

// ───────── interactions
[[".b-prev", "prev"], [".b-next", "next"], [".n-close", "close"], [".n-send", "send"], [".b-pskip", "next"], [".b-preset", "reset"]].forEach(([s, n]) => setIcon($(s), n));
const on = (s, f) => $(s).addEventListener("click", (e) => { e.stopPropagation(); f(e); });
$(".v-compact").addEventListener("click", openPanel);
$(".v-notif").addEventListener("click", () => { const p = S.peek; if (!p) return; S.peek = null; clearTimeout(peekTimer); p.open?.(); if (!S.panel) { S.hover = false; endPeek(); } });
on(".n-close", () => { const p = S.peek; S.hover = false; clearTimeout(peekTimer); if (p?.id) invoke(C.NotificationsClose, { id: p.id }).catch(fail("fermeture")); endPeek(); });
on(".b-prev", media(C.MediaPrev)); on(".b-play", media(C.MediaTogglePlayPause)); on(".b-next", media(C.MediaNext)); on(".b-mute", toggleMute);
on(".b-mic", () => { const d = discordIn(); if (d) invoke(C.MediaToggleMute, { deviceId: d.id, sessionId: null }).catch(fail("micro")); });
on(".b-deaf", () => { const want = !isMuted(), seen = new Set(); for (const { d, x } of discordOut()) { if (seen.has(d.id) || x.muted === want) continue; seen.add(d.id); invoke(C.MediaToggleMute, { deviceId: d.id, sessionId: x.instanceId }).catch(fail("son Discord")); } });
on(".b-odisc", () => invoke(C.OpenFile, { path: "discord://" }).catch(fail("ouverture de Discord")));
on(".pr-pic", () => { S.pic = S.pic === "cover" ? "cam" : "cover"; render(); });
setIcon($(".p-tune"), "tune");
on(".p-tune", () => { if (S.tab === "tune") goTab(S.prev); else { const from = S.tab; goTab("tune"); S.prev = from; } render(); });
on(".b-clear", () => { if (S.tab === "tune") { store.tabs = {}; save(); return render(); } if (S.tab === "apps") return apps.pick(); if (S.tab === "missed") { missed.length = 0; return render(); } if (S.tab === "home") { S.pick = !S.pick; return render(); } if (S.tab === "tasks") store.tasks = store.tasks.filter((t) => !t.done); else store.files = []; save(); render(); });
$(".h-form").addEventListener("submit", async (e) => { e.preventDefault(); const i = $(".h-token"), v = i.value.trim(); if (!v) return; i.value = ""; blurInput(); store.ha = await seal(v); await save(); connect(true); });
$(".seek").addEventListener("click", (e) => { const p = player(), b = e.currentTarget.getBoundingClientRect(); if (!p?.availableControls.seek) return; invoke(C.MediaSeek, { id: p.umid, position: Math.round(((e.clientX - b.left) / b.width) * Number(p.timeline.end)) }).catch(fail("position")); });
on(".b-pstart", pomoToggle); on(".b-pskip", () => pomoPhase(pomo.phase === "work" ? "break" : "work", pomo.running)); on(".b-preset", () => pomoPhase("work", false));
// Molette sur la pilule (ou l'onglet Musique) : volume général.
let roll = 0, rollAt = 0, rollV = 0;
el.addEventListener("wheel", (e) => {
  const o = output(); if (!cfg.wheelVolume || !o || (S.panel && S.tab !== "music") || S.peek?.kind === "notif") return;
  e.preventDefault(); roll += e.deltaY; if (Math.abs(roll) < 30) return; const up = roll < 0; roll = 0;
  rollV = Math.max(0, Math.min(100, (Date.now() - rollAt < 600 ? rollV : Math.round(o.volume * 100)) + (up ? 2 : -2))); rollAt = Date.now();
  if (up && o.muted) toggleMute(); setLevel({ id: o.id, d: o.id, s: null }, rollV);
  if (S.panel) { S.flash = `${T("Volume")} ${rollV} %`; render(); clearTimeout(S.ft); S.ft = setTimeout(() => { S.flash = ""; render(); }, 1200); } else peek({ kind: "volume" }, 1600);
}, { passive: false });
let leaveTimer = 0;
function setHover(h) {
  if (h) { clearTimeout(leaveTimer); leaveTimer = 0; if (!S.hover) { S.hover = true; render(); } }
  else if (S.hover && !leaveTimer) leaveTimer = setTimeout(() => { leaveTimer = 0; if (dragging || typing || S.drag || S.grab) return; shutPanel(); }, 600);
}
/** Les clics traversent la fenêtre partout sauf sur la pilule elle-même. */
function onMouse([x, y]) {
  if (!monitor || !S.visible) return;
  const d = window.devicePixelRatio || 1, cx = (monitor.rect.left + monitor.rect.right) / 2, r = el.getBoundingClientRect();
  const lx = (x - cx) / d + W / 2, ly = (y - monitor.rect.top) / d, g = 4;
  const inside = S.grab || (ly >= 0 && lx >= r.left - g && lx <= r.right + g && ly <= r.bottom + g);
  setThrough(!inside); setHover(inside);
  if (typing && !inside && ly > r.bottom + 60) { blurInput(); setHover(false); }
}

// ───────── démarrage : on s'abonne d'abord, puis on lit l'état initial
const sub = (e, f) => subscribe(e, ({ payload }) => { try { f(payload); } catch (x) { console.error(e, x); } }).catch(fail(e));
monitor = pickMonitor(await get(C.SystemGetMonitors, []));
await place(); setThrough(true);
await Settings.onChange((s) => { applyCfg(s); connect(); if (!pomoActive() || !pomo.running && pomo.left > phaseLen(pomo.phase)) pomo.left = phaseLen(pomo.phase); render(); });
await Promise.all([
  sub(E.SystemMonitorsChanged, (l) => { monitor = pickMonitor(l); place(); render(); }),
  sub(E.UserAppWindowsChanged, (l) => { windows = l; render(); }),
  sub(E.NotificationsModeChanged, (m) => { notifMode = m; render(); }), sub(E.FocusAssistChanged, (v) => { focusAssist = v; render(); }),
  sub(E.MediaSessions, onMedia), sub(E.MediaDevices, onDevices), sub(E.Notifications, onNotifications), sub(E.GlobalMouseMove, onMouse), sub(E.ClipboardDataChanged, (d) => { clip = d; purgeClip(); render(); }),
  sub(E.GlobalFocusChanged, (f) => { if (f.id === widget.windowId) return; if (S.keys && !S.hover) shutPanel(); else if (typing) blurInput(); }),
  getCurrentWebview().onDragDropEvent(({ payload: d }) => {
    if (!cfg.tabFiles) return; const z = $("[data-tab=files]");
    if (d.type === "enter" || d.type === "over") { S.drag = true; if (!S.panel || S.tab !== "files") { openPanel(); force("files"); } z.classList.add("drop"); }
    else { S.drag = false; z.classList.remove("drop"); if (d.type === "drop") addFiles(d.paths || []); render(); }
  }).catch(fail("glisser-déposer")),
]);
[windows, notifMode, focusAssist] = await Promise.all([get(C.GetUserAppWindows, []), get(C.GetNotificationsMode, "All"), get(C.GetFocusAssist, false)]);
try { store = { ...store, ...JSON.parse(await invoke(C.ReadFile, { filename: "donnees.json" })) }; } catch { /* premier lancement */ }
connect(); setTimeout(checkServers, 1500); setInterval(checkServers, 30000);
clip = await get(C.ClipboardGetData, clip); purgeClip(); setInterval(purgeClip, 30000);
onNotifications(await get(C.GetNotifications, [])); onMedia(await get(C.GetMediaSessions, [])); onDevices(await get(C.GetMediaDevices, [[], []]));
IconPackManager.create().then((m) => { icons = m; m.onChange(render); render(); }).catch(fail("icônes"));
widget.onTrigger(toggleByKey);
setInterval(() => { pomoTick(); if (S.visible !== false) render(); }, 1000);
window.matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change", place);
render();
await widget.ready({ show: S.visible });
