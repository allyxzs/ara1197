
export interface Entry{name:string;type:string;severity:number;resolved:boolean;follow_up_days:number}
export const DEMO:Entry[]=[
 {name:"Cut — kitchen",type:"cut",severity:2,resolved:true,follow_up_days:5},
 {name:"Burn — stove",type:"burn",severity:3,resolved:true,follow_up_days:3},
 {name:"Sprain — football",type:"sprain",severity:3,resolved:false,follow_up_days:-2},
 {name:"Fainting — queue",type:"fainting",severity:4,resolved:true,follow_up_days:7},
 {name:"Bee sting — garden",type:"sting",severity:2,resolved:false,follow_up_days:1},
 {name:"Fall — stairs",type:"fall",severity:5,resolved:false,follow_up_days:-6}];
export function analyze(entries:Entry[]){
 const items=entries.map(e=>({name:e.name,
  status:e.resolved?"ok":(e.follow_up_days<0?"critical":"attention"),
  value:e.resolved?100:(e.follow_up_days<0?0:40)}));
 const score=entries.length?Math.round(items.reduce((s,i)=>s+i.value,0)/entries.length):0;
 const alerts=items.filter(i=>i.status!=="ok").length;
 const avgSeverity=entries.length?Math.round(entries.reduce((s,e)=>s+e.severity,0)/entries.length*10)/10:0;
 const byType:Record<string,number>={};for(const e of entries)byType[e.type]=(byType[e.type]||0)+1;
 return {score,total:entries.length,alerts,avg_severity:avgSeverity,by_type:byType,items};}
