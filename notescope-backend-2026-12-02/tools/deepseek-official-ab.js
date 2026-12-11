"use strict";
const fs = require("fs");
function kv(p){ const o={}; for (const l of fs.readFileSync(p,"utf8").split("\n")) { const i=l.indexOf("="); if(i>0) o[l.slice(0,i).trim()]=l.slice(i+1).trim(); } return o; }
const KEY = kv("/root/ns-keys.txt").K_DS_OFFICIAL;
const src = fs.readFileSync("/www/wwwroot/notescope-backend/server.js","utf8");
const m = src.match(/const VISION_PROMPT = \[([\s\S]*?)\]\.join\(" "\);/);
const PROMPT = (m[1].match(/"([^"]*)"/g)||[]).map(s=>s.slice(1,-1)).join(" ");
const IMGS = { red:"/root/ns-latency/red1928.jpg", two:"/root/ns-latency/two1976.jpg", silv:"/root/ns-latency/silver1935.jpg" };
const JOB = [ ["red",""], ["red","low"], ["two",""], ["red",""], ["silv",""], ["two","low"], ["red","low"], ["silv",""], ["two",""], ["red","low"], ["silv","low"], ["two",""], ["silv",""] ];
async function call(img, effort){
  const b64 = fs.readFileSync(img).toString("base64");
  const body = { model:"deepseek-flash", messages:[{role:"user",content:[
    {type:"text",text:PROMPT},{type:"image_url",image_url:{url:"data:image/jpeg;base64,"+b64}}]}] };
  if (effort) body.effort = effort;
  const t0 = Date.now();
  try {
    const res = await fetch("https://api.deepseek.com/v1/chat/completions", { method:"POST",
      headers:{ "Content-Type":"application/json", Authorization:"Bearer "+KEY }, body: JSON.stringify(body) });
    const d = await res.json(); const ms = Date.now()-t0;
    if (!res.ok) return { img, effort:effort||"default", ms, http:res.status, err:JSON.stringify(d.error||d).slice(0,120) };
    const u=d.usage||{}; const txt=String((d.choices&&d.choices[0]&&d.choices[0].message&&d.choices[0].message.content)||"").replace(/```json|```/g,"").trim();
    let j=null; try{ j=JSON.parse(txt); }catch(e){ return { img, effort:effort||"default", ms, http:res.status, jsonOk:false, raw:txt.slice(0,80) }; }
    return { img, effort:effort||"default", ms, http:200, jsonOk:true, yr:j.series_year, seal:j.seal_color, star:j.star_note, grade:j.grade, conf:j.confidence, pt:u.prompt_tokens, ct:u.completion_tokens };
  } catch(e){ return { img, effort:effort||"default", ms:Date.now()-t0, err:"EXC "+String(e.message).slice(0,100) }; }
}
(async()=>{
  const acc={};
  for (let i=0;i<JOB.length;i++){
    const [k,ef]=JOB[i];
    const r = await call(IMGS[k], ef);
    const key=r.img+"/"+r.effort;
    (acc[key]=acc[key]||[]).push(r.ms);
    console.log((i+1)+"/"+JOB.length+" "+JSON.stringify(r));
  }
  console.log("=== summary (median / max) ===");
  for(const k of Object.keys(acc)){ const a=acc[k].slice().sort((x,y)=>x-y);
    console.log(k+" n="+a.length+" med="+(a[Math.floor(a.length/2)]/1000).toFixed(2)+"s max="+(a[a.length-1]/1000).toFixed(2)+"s"); }
})();
