// Requires /root/ns-keys.txt with K_DEEPSEEK / K_GPT / K_GEMINI / K_MINIMAX (0600).
// Usage: node -r ./fetch-shim.js /root/ns-matrix.js <photo.jpg> <rounds>
"use strict";
const fs = require("fs");
function kv(p){ const o={}; for (const l of fs.readFileSync(p,"utf8").split("\n")) { const i=l.indexOf("="); if(i>0) o[l.slice(0,i).trim()]=l.slice(i+1).trim(); } return o; }
const K = kv("/root/ns-keys.txt");
const src = fs.readFileSync("/www/wwwroot/notescope-backend/server.js","utf8");
const m = src.match(/const VISION_PROMPT = \[([\s\S]*?)\]\.join\(" "\);/);
const PROMPT = (m[1].match(/"([^"]*)"/g)||[]).map(s=>s.slice(1,-1)).join(" ");
const BASE = "https://sub.vankit.top/v1";
const CH = [
  { label:"deepseek-v4-pro",      key:K.K_DEEPSEEK, model:"deepseek-v4-pro" },
  { label:"deepseek-v4.1-flash",  key:K.K_DEEPSEEK, model:"deepseek-v4.1-flash" },
  { label:"gpt-6.2-sol(PROD)",    key:K.K_GPT,      model:"gpt-6.2-sol" },
  { label:"gemini-4-hydrogen",    key:K.K_GEMINI,   model:"gemini-4-hydrogen" },
  { label:"gemini-4-argon",       key:K.K_GEMINI,   model:"gemini-4-argon" },
  { label:"gemini-4-carbon",      key:K.K_GEMINI,   model:"gemini-4-carbon" },
  { label:"MiniMax-M4",           key:K.K_MINIMAX,  model:"MiniMax-M4" },
];
const img = process.argv[2] || "/root/ns-latency/red1928.jpg";
const ROUNDS = Number(process.argv[3] || 4);
const b64 = fs.readFileSync(img).toString("base64");
function strip(t){ return String(t||"").replace(/```json|```/g,"").trim(); }
async function run(c){
  const t0 = Date.now();
  try {
    const res = await fetch(BASE + "/chat/completions", { method:"POST",
      headers:{ "Content-Type":"application/json", Authorization:"Bearer "+c.key },
      body: JSON.stringify({ model:c.model, messages:[{role:"user",content:[
        {type:"text",text:PROMPT},
        {type:"image_url",image_url:{url:"data:image/jpeg;base64,"+b64}}]}],
        response_format:{type:"json_object"} }) });
    const d = await res.json(); const ms = Date.now()-t0;
    if(!res.ok) return { ch:c.label, ms, http:res.status, err:JSON.stringify(d.error||{}).slice(0,110) };
    const u = d.usage||{}; const rd=(d.completion_tokens_details||{}).reasoning_tokens;
    const txt = strip(d.choices&&d.choices[0]&&d.choices[0].message&&d.choices[0].message.content);
    let j=null; try{ j=JSON.parse(txt); }catch(e){ return { ch:c.label, ms, http:res.status, jsonOk:false, raw:txt.slice(0,90) }; }
    return { ch:c.label, ms, http:200, jsonOk:true, ctry:j.country, denom:j.denomination, cc:j.currency_code,
      yr:j.series_year, seal:j.seal_color, star:j.star_note, grade:j.grade, conf:j.confidence,
      pt:u.prompt_tokens, ct:u.completion_tokens, rt:rd==null?"-":rd };
  } catch(e){ return { ch:c.label, ms:Date.now()-t0, err:"EXC "+String(e.message).slice(0,90) }; }
}
(async()=>{
  console.log("image="+img+" rounds="+ROUNDS+" (ground truth: US 2 USD 1928B red, grade=au)");
  for(let r=1;r<=ROUNDS;r++){ for(const c of CH){ console.log("r"+r+" "+JSON.stringify(await run(c))); } }
})();
