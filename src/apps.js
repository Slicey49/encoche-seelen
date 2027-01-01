/** Onglet Applis : une grille d'applications et de dossiers, réorganisable à la souris. */
export const keyOf = (a) => (a.umid || a.path || "").toLowerCase();
/** Retire une application où qu'elle soit ; un dossier qui n'en garde qu'une redevient une simple application. */
export const without = (list, key) => list.flatMap((x) => {
  if (!x.items) return keyOf(x) === key ? [] : [x];
  const items = x.items.filter((a) => keyOf(a) !== key);
  if (items.length === x.items.length) return [x];
  return items.length > 1 ? [{ ...x, items }] : items;
});
/** Dépose l'élément `from` sur `to` (création ou remplissage d'un dossier), ou à côté. */
export function drop(list, from, to, where, name) {
  if (from === to || !list[from] || !list[to]) return list;
  const a = list[from], b = list[to];
  if (where === "in" && !a.items) { const box = b.items ? { ...b, items: [...b.items, a] } : { name, items: [b, a] }; return list.map((x) => (x === b ? box : x)).filter((x) => x !== a); }
  const rest = list.filter((x) => x !== a); rest.splice(rest.indexOf(b) + (where === "before" ? 0 : 1), 0, a); return rest;
}
/** Menu Démarrer de Windows, sans doublons ni désinstalleurs. */
export const catalog = (items) => {
  const seen = new Set();
  return items.map((i) => ({ name: i.display_name || i.displayName || "", path: i.path, umid: i.umid || null }))
    .filter((a) => a.name && !/uninstall|désinstall|readme|lisez-moi/i.test(a.name) && !seen.has(keyOf(a)) && seen.add(keyOf(a)))
    .sort((a, b) => a.name.localeCompare(b.name, "fr", { sensitivity: "base" }));
};
const plain = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export function appsTab({ root, store, S, mk, ibtn, setIcon, redraw, T, icon, launch, save, render, load }) {
  const $ = (s) => root.querySelector(s), grid = $(".a-grid"), list = $(".a-list"), name = $(".a-name"), query = $(".a-q"), back = $(".a-back");
  let all = null, folder = null, moved = false;
  const top = () => store().apps, here = () => (folder === null ? top() : top()[folder]?.items || []);
  const set = (l) => { store().apps = l; save(); render(); };
  const setHere = (l) => (folder === null ? set(l) : set(top().map((x, i) => (i === folder ? { ...x, items: l } : x))));
  const close = () => { folder = null; };
  setIcon(back, "back"); back.addEventListener("click", () => { close(); render(); });
  name.addEventListener("input", () => { const f = top()[folder]; if (f) { f.name = name.value.trim() || T("Dossier"); save(); } });
  query.addEventListener("input", () => render());

  function remove(a) {
    if (a.items) return set(top().flatMap((x) => (x === a ? x.items : [x]))); // défaire un dossier ne perd aucune application
    const n = folder === null ? 0 : here().length; if (folder !== null && n <= 2) close();
    set(without(top(), keyOf(a)));
  }
  const pic = (a) => { const src = icon(a), letter = () => mk("b", "ini", (a.name[0] || "?").toUpperCase()); if (!src) return letter(); const im = mk("img"); im.draggable = false; im.onerror = () => im.replaceWith(letter()); im.src = src; return im; };
  function tile(a, i) {
    const w = mk("div", `ap ${a.items ? "dir" : ""}`), face = mk("span", "a-i"); w.title = a.name; w.dataset.n = i;
    face.append(...(a.items ? a.items.slice(0, 4).map(pic) : [pic(a)]));
    w.append(face, mk("span", "x", a.name), ibtn("close", a.items ? T("Défaire le dossier") : T("Retirer"), () => remove(a)));
    w.addEventListener("click", () => { if (moved) return; if (a.items) { folder = i; name.value = a.name; render(); } else launch(a); });
    w.addEventListener("pointerdown", (e) => { if (e.button === 0 && !e.target.closest(".ib")) grab(e, w, i); });
    return w;
  }
  function grab(e, w, i) {
    const x0 = e.clientX, y0 = e.clientY; let ghost = null, goal = null; moved = false;
    const clear = () => grid.querySelectorAll(".into,.before,.after").forEach((n) => n.classList.remove("into", "before", "after")) || back.classList.remove("into");
    const move = (v) => {
      if (!ghost) { if (Math.hypot(v.clientX - x0, v.clientY - y0) < 6) return; moved = S.grab = true; w.setPointerCapture(e.pointerId); ghost = w.querySelector(".a-i").cloneNode(true); ghost.classList.add("ghost"); document.body.append(ghost); w.classList.add("held"); w.removeAttribute("title"); }
      ghost.style.left = `${v.clientX}px`; ghost.style.top = `${v.clientY}px`; clear(); goal = null;
      const under = document.elementFromPoint(v.clientX, v.clientY), t = under?.closest?.(".ap");
      if (folder !== null && under?.closest?.(".a-head")) { goal = { out: true }; back.classList.add("into"); }
      else if (t && t !== w) { const r = t.getBoundingClientRect(), k = (v.clientX - r.left) / r.width, item = here()[i], where = folder === null && !item?.items && k > .25 && k < .75 ? "in" : k < .5 ? "before" : "after"; goal = { to: Number(t.dataset.n), where }; t.classList.add(where === "in" ? "into" : where); }
    };
    const end = (ok) => () => {
      w.removeEventListener("pointermove", move); w.removeEventListener("pointerup", up); w.removeEventListener("pointercancel", no);
      clear(); ghost?.remove(); w.classList.remove("held"); w.title = here()[i]?.name || ""; S.grab = false; setTimeout(() => { moved = false; }, 0);
      if (!ok || !goal) return;
      if (goal.out) { const a = here()[i], n = here().length; if (n <= 2) close(); set([...without(top(), keyOf(a)), a]); }
      else setHere(drop(here(), i, goal.to, goal.where, T("Dossier")));
    };
    const up = end(true), no = end(false);
    w.addEventListener("pointermove", move); w.addEventListener("pointerup", up); w.addEventListener("pointercancel", no);
  }
  return {
    reset: () => { S.add = false; query.value = ""; close(); },
    async pick() { S.add = !S.add; query.value = ""; render(); if (S.add) { all = catalog(await load()); render(); } },
    /** Affiche l'onglet et rend sa hauteur. */
    draw() {
      if (folder !== null && !top()[folder]?.items) close();
      $(".a-head").hidden = S.add || folder === null; query.hidden = list.hidden = !S.add; grid.hidden = S.add;
      if (S.add) {
        const q = plain(query.value.trim()), mine = new Set(top().flatMap((x) => x.items || [x]).map(keyOf));
        const found = (all || []).filter((a) => plain(a.name).includes(q)).slice(0, 60);
        redraw(list, `${all ? "" : "…"}${found.map((a) => keyOf(a) + mine.has(keyOf(a)) + !!icon(a)).join("|")}`, () => found.length ? found.map((a) => {
          const on = mine.has(keyOf(a)), w = mk("div", `it ${on ? "sel" : ""}`), k = mk("span", "ck"); if (on) setIcon(k, "check"); const im = pic(a); im.classList.add("sm");
          w.append(k, im, mk("span", "x", a.name)); w.addEventListener("click", () => { if (on) { const f = top()[folder]; if (f && f.items.length <= 2 && f.items.some((x) => keyOf(x) === keyOf(a))) close(); set(without(top(), keyOf(a))); } else setHere([...here(), a]); }); return w;
        }) : [mk("div", "empty", all ? T("Aucune application trouvée") : T("Lecture du menu Démarrer…"))]);
        return 200;
      }
      const l = here();
      redraw(grid, `${folder}#${l.map((a) => a.name + (a.items ? a.items.map((x) => keyOf(x) + !!icon(x)) : keyOf(a) + !!icon(a))).join("|")}`, () => l.length ? l.map(tile) : [mk("div", "empty", T("Ajoute tes applis avec le lien en bas à droite, puis pose l'une sur l'autre pour créer un dossier"))]);
      return (folder === null ? 0 : 38) + Math.min(folder === null ? 3 : 2, Math.max(1, Math.ceil(l.length / 6))) * 76;
    },
  };
}
