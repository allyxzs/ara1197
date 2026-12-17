
import {test} from "node:test";import assert from "node:assert/strict";
import {DEMO,analyze} from "../src/core.ts";
import {graficoSvg} from "../src/grafico.ts";
test("demo summary",()=>{const s=analyze(DEMO);assert.equal(s.total,6);assert.equal(s.alerts,3);assert.equal(s.score,57);});
test("overdue follow-up is critical",()=>{const s=analyze([{name:"x",type:"cut",severity:1,resolved:false,follow_up_days:-1}]);assert.equal(s.items[0].status,"critical");});
test("empty diary",()=>{assert.equal(analyze([]).score,0);});
test("grafico deterministic",()=>{assert.equal(graficoSvg(),graficoSvg());});
