
import {createServer} from "node:http";
import {DEMO,analyze} from "./core.ts";
import {paginaHtml} from "./pagina.ts";
export function serve(){createServer((req,res)=>{
 if(req.url==="/api/health"){res.setHeader("content-type","application/json");res.end(JSON.stringify({ok:true,agente:"ara1197",porta:11970}));}
 else if(req.url==="/api/demo"){res.setHeader("content-type","application/json");res.end(JSON.stringify(analyze(DEMO)));}
 else if(req.url==="/api/analyze"&&req.method==="POST"){let b="";req.on("data",c=>b+=c);req.on("end",()=>{
   res.setHeader("content-type","application/json");
   try{res.end(JSON.stringify(analyze(JSON.parse(b).entries||[])));}catch{res.statusCode=400;res.end('{"error":"invalid json"}');}});}
 else{res.setHeader("content-type","text/html; charset=utf-8");res.end(paginaHtml());}
}).listen(11970,"127.0.0.1",()=>console.log("http://127.0.0.1:11970"));}
