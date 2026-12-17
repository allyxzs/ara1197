
import {test} from "node:test";import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
import {DICIONARIOS,paginaHtml} from "../src/pagina.ts";
const root=new URL("..",import.meta.url);
test("dictionaries share keys, non-empty",()=>{const en=Object.keys(DICIONARIOS.en).sort();
 assert.deepEqual(Object.keys(DICIONARIOS.pt).sort(),en);assert.deepEqual(Object.keys(DICIONARIOS.es).sort(),en);
 for(const l of ["en","pt","es"] as const)for(const v of Object.values(DICIONARIOS[l]))assert.ok(v.trim().length>0);});
test("html selector/default/localStorage/disclaimer",()=>{const h=paginaHtml();
 for(const l of ["en","pt","es"])assert.ok(h.includes(`data-lang="${l}"`));
 assert.ok(h.includes('localStorage.getItem("ara1197-lang") || "en"'));
 assert.ok(h.includes('localStorage.setItem("ara1197-lang"'));
 assert.ok(h.includes('<html lang="en">'));assert.ok(h.includes("NÃO substitui"));assert.ok(h.includes("NO sustituye"));
 assert.ok(!/https?:\/\/(?!127\.0\.0\.1)/.test(h));});
test("readmes exist and link",()=>{for(const f of ["README.md","README.pt-BR.md","README.es.md"]){
 assert.ok(existsSync(new URL(f,root)));const t=readFileSync(new URL(f,root),"utf-8");
 assert.ok(t.slice(0,1200).includes("README"));assert.ok(t.includes("assets/demo.gif"));assert.ok(t.includes("127.0.0.1:11970"));}});
