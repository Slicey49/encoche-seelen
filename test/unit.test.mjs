import { looksSecret as s } from "../src/secret.js"; import { localUrl as l } from "../src/ha.js";
const yes=["Tr0ub4dor&3","kX9!mPq2vL","sk-abcdefghijklmnopqrstuv","ghp_abcdefghijklmnopqrstuvwxyz0123","mdp : soleil42","4111 1111 1111 1111","eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.abc","aB3dE5gH8k","https://alice:motdepasse@serveur.lan/","a8f5f167f44f4964e6c998dee827110c"];
const no=["Bonjour à tous","https://seelen.io/docs?id=aB3!x","C:\\Users\\Alice\\Documents\\Rapport2026!.docx","alice@exemple.fr","Support_casque_v2.3mf","31/12/2026","06 12 34 56 78","#0a84ff","anticonstitutionnellement","192.168.0.10","2026.12.4","Aujourd'hui!","Projet-2026","rendu.png","1234567890123"];
let f=0; for(const x of yes) if(!s(x)){f++;console.log("RATÉ",x)} for(const x of no) if(s(x)){f++;console.log("À TORT",x)} if(!s("bonjour","KeePassXC"))f++;
for(const u of ["http://192.168.0.10:8123","http://mon-serveur:8123","http://ha.local"]) if(!l(u)){f++;console.log("refusé",u)} for(const u of ["https://exemple.com","http://192.168.0.10.exemple.com","http://8.8.8.8","ftp://192.168.1.2"]) if(l(u)){f++;console.log("accepté",u)}
console.log(f ? `${f} échecs` : "unit OK"); if (f) process.exit(1);
