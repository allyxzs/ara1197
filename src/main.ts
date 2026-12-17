
import {readFileSync,writeFileSync} from "node:fs";
import {DEMO,analyze} from "./core.ts";
import {graficoSvg} from "./grafico.ts";
import {serve} from "./servidor.ts";
const [cmd,arg]=process.argv.slice(2);
if(cmd==="--version")console.log("ara1197 1.0.0");
else if(cmd==="serve")serve();
else if(cmd==="grafico"){const out=arg||"assets/grafico.svg";writeFileSync(out,graficoSvg());console.log("wrote "+out);}
else if(cmd==="analyze"){console.log(JSON.stringify(analyze(JSON.parse(readFileSync(arg,"utf-8")).entries||[]),null,2));}
else{const s=analyze(DEMO);console.log("ARA 1197 — First Aid Diary (demo, 2026-12-17)");
 for(const i of s.items)console.log(`- ${i.name.padEnd(22)} ${String(i.value).padStart(3)}%  ${i.status}`);
 console.log(`resolution ${s.score}% · ${s.total} entries · ${s.alerts} open · avg severity ${s.avg_severity}/5`);
 console.log("STRONG DISCLAIMER: This tool does NOT replace emergency services or medical care. In an emergency, call your local emergency number immediately and follow professional guidance.");}
