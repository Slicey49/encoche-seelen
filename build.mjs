import { build } from "esbuild";
import fs from "fs";
const out = "widget/encoche";
fs.mkdirSync(out, { recursive: true });
const o = { entryPoints: ["src/index.js"], bundle: true, format: "esm", target: "chrome120", charset: "utf8", legalComments: "eof" };
await build({ ...o, minifySyntax: true, outfile: `${out}/index.js` });
await build({ ...o, outfile: "test/build/index.js", alias: { "@seelen-ui/lib": "./test/lib.js", "@tauri-apps/api/webview": "./test/webview.js" } });
for (const f of ["src/index.html", "src/index.css", "metadata.yml", "LICENSE"]) fs.copyFileSync(f, `${out}/${f.split("/").pop()}`);
