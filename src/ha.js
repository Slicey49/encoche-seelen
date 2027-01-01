// Client Home Assistant minimal (WebSocket). Réseau local uniquement : toute autre adresse est refusée.
export function localUrl(u) {
  try {
    const x = new URL(u), h = x.hostname;
    const ok = /^(?:10\.|127\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.|169\.254\.|100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.)[\d.]+$/.test(h) || h === "localhost" || /\.(?:local|lan|home|home\.arpa|localdomain)$/i.test(h) || !/[.:]/.test(h);
    return ok && /^https?:$/.test(x.protocol) ? x : null;
  } catch { return null; }
}
export class HA {
  constructor(on) { this.on = on; this.states = {}; this.registry = []; this.status = "off"; this.retry = 0; this.gen = 0; }
  set(s) { this.status = s; this.on(); }
  stop() { this.gen++; clearTimeout(this.timer); clearInterval(this.ping); this.ws?.close(); this.ws = null; this.states = {}; }
  start(url, token) {
    this.stop(); const u = localUrl(url), gen = this.gen;
    if (!u) return this.set("adresse");
    if (!token) { this.set("jeton"); return this.probe(u, gen); }
    this.set("connexion"); this.origin = u.origin;
    const ws = (this.ws = new WebSocket(`${u.protocol === "https:" ? "wss" : "ws"}://${u.host}/api/websocket`));
    this.id = 0; this.wait = new Map(); let bad = false, alive = Date.now();
    const again = () => { if (gen !== this.gen) return; clearInterval(this.ping); this.wait.forEach((w) => w.no(new Error("déconnecté"))); this.wait.clear(); if (bad) return this.set("refus"); this.set("hors ligne"); this.timer = setTimeout(() => gen === this.gen && this.start(url, token), Math.min(60000, 3000 * 2 ** this.retry++)); };
    ws.onclose = again;
    ws.onmessage = async ({ data }) => {
      if (gen !== this.gen) return; alive = Date.now();
      const m = JSON.parse(data);
      if (m.type === "auth_required") ws.send(JSON.stringify({ type: "auth", access_token: token }));
      else if (m.type === "auth_invalid") { bad = true; ws.close(); }
      else if (m.type === "auth_ok") {
        this.retry = 0;
        this.ping = setInterval(() => { if (Date.now() - alive > 75000) ws.close(); else this.call({ type: "ping" }).catch(() => {}); }, 30000);
        try { this.registry = await this.call({ type: "config/entity_registry/list" }); } catch { this.registry = []; }
        try { const l = await this.call({ type: "get_states" }); this.states = Object.fromEntries(l.map((s) => [s.entity_id, { s: s.state, a: s.attributes }])); } catch { /* repris par l'abonnement */ }
        if (gen === this.gen) { this.set("ok"); this.follow(); }
      } else if (m.type === "result" || m.type === "pong") { const w = this.wait.get(m.id); this.wait.delete(m.id); if (w) m.type === "pong" || m.success ? w.yes(m.result) : w.no(new Error(m.error?.message || "refusé")); }
      else if (m.type === "event" && m.id === this.sub) {
        const e = m.event;
        for (const [k, v] of Object.entries(e.a || {})) this.states[k] = { s: v.s, a: v.a || {} };
        for (const [k, v] of Object.entries(e.c || {})) { const o = this.states[k] || { s: "", a: {} }, p = v["+"] || {}; const a = { ...o.a, ...(p.a || {}) }; for (const x of v["-"]?.a || []) delete a[x]; this.states[k] = { s: p.s ?? o.s, a }; }
        for (const k of e.r || []) delete this.states[k];
        this.on();
      }
    };
  }
  /** Sans jeton : vérifie seulement que Home Assistant répond, sans tentative de connexion. */
  probe(u, gen) { this.up = null; try { const ws = new WebSocket(`${u.protocol === "https:" ? "wss" : "ws"}://${u.host}/api/websocket`), end = (v) => { if (gen === this.gen && this.up === null) { this.up = v; this.on(); } ws.onclose = null; ws.close(); }; ws.onmessage = () => end(true); ws.onclose = () => end(false); } catch { this.up = false; } }
  call(msg) { return new Promise((yes, no) => { if (this.ws?.readyState !== 1) return no(new Error("déconnecté")); const id = ++this.id; this.wait.set(id, { yes, no }); this.ws.send(JSON.stringify({ id, ...msg })); if (msg.type === "subscribe_entities") this.sub = id; }); }
  /** Ne suit que les entités utiles, pas toute la maison. */
  async follow(ids = this.want?.() || []) { if (this.status !== "ok") return; const old = this.sub; if (old) this.call({ type: "unsubscribe_events", subscription: old }).catch(() => {}); this.sub = 0; if (ids.length) await this.call({ type: "subscribe_entities", entity_ids: ids }).catch((e) => console.warn("abonnement", e)); }
  /** Retrouve l'imprimante Bambu Lab quel que soit le nom choisi dans Home Assistant. Les commandes ne sont
   *  proposées que si le numéro de série prouve qu'elles appartiennent bien à l'imprimante affichée. */
  printer() {
    if (this.cached?.of === this.registry) return this.cached.out;
    const KEYS = { progress: ["print_progress"], status: ["print_status"], left: ["remaining_time"], task: ["subtask_name", "task_name"] }, out = {}, uid = (e) => String(e.unique_id || "");
    const reg = this.registry.filter((e) => e.platform === "bambu_lab" && !e.disabled_by); let serial = null;
    for (const [k, names] of Object.entries(KEYS)) for (const n of names) {
      out[k] ||= reg.find((e) => (!serial || uid(e).startsWith(`${serial}_`)) && (e.translation_key === n || uid(e).endsWith(`_${n}`)))?.entity_id;
      out[k] ||= Object.keys(this.states).find((id) => id.startsWith("sensor.") && id.endsWith(`_${n}`) && /p1s|bambu|x1|a1|p1p|print/i.test(id));
      if (k === "progress") serial = (reg.map(uid).find((u, i) => reg[i].entity_id === out.progress) || "").match(/^(.+)_print_progress$/)?.[1] || null;
    }
    if (!out.progress || !out.status) return null;
    const own = (n, dom) => serial && reg.find((e) => uid(e) === `${serial}_${n}` && e.entity_id.startsWith(`${dom}.`))?.entity_id;
    Object.assign(out, { nozzle: own("nozzle_temp", "sensor"), nozzleTo: own("target_nozzle_temp", "sensor"), bed: own("bed_temp", "sensor"), bedTo: own("target_bed_temp", "sensor"), layer: own("current_layer", "sensor"), layers: own("total_layers", "sensor"),
      pause: own("pause", "button"), resume: own("resume", "button"), stop: own("stop", "button"), cover: own("cover_image", "image"), cam: own("camera", "camera") || own("p1p_camera", "image") || own("p1p_camera", "camera") });
    out.trays = serial ? reg.filter((e) => uid(e).includes(`_${serial}_AMS_`) && /_tray_\d+$/.test(uid(e))).sort((a, b) => uid(a).localeCompare(uid(b), "en", { numeric: true })).slice(0, 8).map((e) => e.entity_id) : [];
    this.cached = { of: this.registry, out }; return out;
  }
  /** Adresse locale de l'image d'une caméra ou d'un aperçu, avec le laissez-passer temporaire fourni par Home Assistant. */
  image(id) { const v = this.states[id], p = v?.a.entity_picture; return v && v.s !== "unavailable" && this.origin && /^\/api\/(camera|image)_proxy\//.test(p || "") ? this.origin + p : null; }
  push(id) { return this.call({ type: "call_service", domain: "button", service: "press", target: { entity_id: id } }); }
  controls() {
    const hid = new Set(this.registry.filter((e) => e.hidden_by || e.disabled_by || e.entity_category).map((e) => e.entity_id)), rank = ["scene", "light", "script", "switch", "input_boolean", "fan"];
    return Object.entries(this.states).filter(([id]) => rank.includes(id.split(".")[0]) && !hid.has(id)).map(([id, v]) => ({ id, name: v.a.friendly_name || id, dom: id.split(".")[0] })).sort((a, b) => rank.indexOf(a.dom) - rank.indexOf(b.dom) || a.name.localeCompare(b.name, "fr"));
  }
  press(id) { const dom = id.split(".")[0], once = dom === "scene" || dom === "script"; return this.call({ type: "call_service", domain: once ? dom : "homeassistant", service: once ? "turn_on" : "toggle", target: { entity_id: id } }); }
}
/** Le jeton est chiffré sur le disque ; la clé, non extractible, reste dans le profil du navigateur intégré. */
const db = () => new Promise((yes, no) => { const r = indexedDB.open("ile-coffre", 1); r.onupgradeneeded = () => r.result.createObjectStore("k"); r.onsuccess = () => yes(r.result); r.onerror = () => no(r.error); });
const req = (r) => new Promise((yes, no) => { r.onsuccess = () => yes(r.result); r.onerror = () => no(r.error); });
async function vault() { const d = await db(); let k = await req(d.transaction("k").objectStore("k").get("k")); if (!k) { k = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]); await req(d.transaction("k", "readwrite").objectStore("k").put(k, "k")); } return k; }
const b64 = (u) => btoa(String.fromCharCode(...new Uint8Array(u))), un64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
export async function seal(t) { const iv = crypto.getRandomValues(new Uint8Array(12)); return { iv: b64(iv), d: b64(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await vault(), new TextEncoder().encode(t))) }; }
export async function unseal(o) { return new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: un64(o.iv) }, await vault(), un64(o.d))); }
