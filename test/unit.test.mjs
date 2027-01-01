import { looksSecret as s } from "../src/secret.js"; import { arrange } from "../src/tabs.js"; import { HA, localUrl as l } from "../src/ha.js"; import { catalog, drop, without } from "../src/apps.js";
const yes=["Tr0ub4dor&3","kX9!mPq2vL","sk-abcdefghijklmnopqrstuv","ghp_abcdefghijklmnopqrstuvwxyz0123","mdp : soleil42","4111 1111 1111 1111","eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.abc","aB3dE5gH8k","https://alice:motdepasse@serveur.lan/","a8f5f167f44f4964e6c998dee827110c"];
const no=["Bonjour à tous","https://seelen.io/docs?id=aB3!x","C:\\Users\\Alice\\Documents\\Rapport2026!.docx","alice@exemple.fr","Support_casque_v2.3mf","31/12/2026","06 12 34 56 78","#0a84ff","anticonstitutionnellement","192.168.0.10","2026.12.4","Aujourd'hui!","Projet-2026","rendu.png","1234567890123"];
let f=0; for(const x of yes) if(!s(x)){f++;console.log("RATÉ",x)} for(const x of no) if(s(x)){f++;console.log("À TORT",x)} if(!s("bonjour","KeePassXC"))f++;
for(const u of ["http://192.168.0.10:8123","http://mon-serveur:8123","http://ha.local"]) if(!l(u)){f++;console.log("refusé",u)} for(const u of ["https://exemple.com","http://192.168.0.10.exemple.com","http://8.8.8.8","ftp://192.168.1.2"]) if(l(u)){f++;console.log("accepté",u)}

// applis et dossiers
const A = (n) => ({ name: n, path: n }), names = (l) => l.map((x) => x.items ? `[${x.items.map((i) => i.name)}]` : x.name).join(" "), eq = (a, b) => { if (a !== b) { f++; console.log("applis", a, "≠", b); } };
const L = [A("a"), A("b"), A("c")]; let D = drop(L, 0, 2, "in", "Dossier"); eq(names(D), "b [c,a]"); D = drop(D, 0, 1, "in"); eq(names(D), "[c,a,b]"); eq(names(without(D, "a")), "[c,b]"); eq(names(without(without(D, "a"), "c")), "b");
eq(names(drop(L, 0, 2, "after")), "b c a"); eq(names(drop(L, 2, 0, "before")), "c a b"); eq(names(drop(L, 1, 1, "in")), "a b c"); eq(catalog([{ path: "1", display_name: "Zed" }, { path: "1", display_name: "Zed" }, { path: "2", display_name: "Uninstall Zed" }, { path: "3", display_name: "Art" }]).map((x) => x.name).join(), "Art,Zed");
// imprimante : rien ne se mélange entre deux machines
const reg = (s, k, d = "sensor") => ({ entity_id: `${d}.${s}_${k}`.toLowerCase(), platform: "bambu_lab", translation_key: k, unique_id: `${s}_${k}` }), h = new HA(() => {});
h.registry = [reg("B", "stop", "button"), reg("A", "print_progress"), reg("B", "print_status"), reg("A", "print_status"), { entity_id: "sensor.t1", platform: "bambu_lab", unique_id: "P1S_A_AMS_9_tray_1" }, { entity_id: "sensor.t2", platform: "bambu_lab", unique_id: "P1S_B_AMS_9_tray_1" }];
const pr = h.printer(); eq(pr.status, "sensor.a_print_status"); eq(String(pr.stop), "undefined"); eq(pr.trays.join(), "sensor.t1");
h.origin = "http://ha.local"; h.states = { c: { s: "idle", a: { entity_picture: "/api/camera_proxy/camera.x?token=1" } }, d: { s: "idle", a: { entity_picture: "https://exemple.com/x.png" } } }; eq(h.image("c"), "http://ha.local/api/camera_proxy/camera.x?token=1"); eq(String(h.image("d")), "null");
// onglets
const O = (o) => arrange(["a", "b", "c", "d"], o).join(""); eq(O(), "abcd"); eq(O(["d", "a"]), "dabc"); eq(O(["c", "zz", "c", "b", "a", "d"]), "cbad"); eq(O([]), "abcd");
console.log(f ? `${f} échecs` : "unit OK"); if (f) process.exit(1);
