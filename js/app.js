(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],D=window.D,V=$("#view");
const tabs=[["overview","Overview"],["architecture","Layout"],["guide","Guide"],["checklists","Checks"],["tools","Tools"],["faults","Faults"]];
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const toast=m=>{const t=$("#toast");t.textContent=m;t.className="show";clearTimeout(toast.h);toast.h=setTimeout(()=>t.className="",3500)};
const F=[],subs=Object.keys(D.chk);subs.forEach(s=>D.chk[s].forEach(t=>F.push([s,t])));
let done=ld("done2",{}),filt="All",cq="",hdr=ld("hdr",{}),notes=ld("notes",{}),pun=ld("pun",{});
const pct=()=>Math.round(100*F.filter((c,i)=>done[i]).length/F.length);
const cpb=t=>`<button class="btn cp" data-c="${esc(t)}" aria-label="Copy ${esc(t)}">Copy</button>`;
$("#nav").innerHTML=tabs.map(t=>`<a href="#${t[0]}" data-r="${t[0]}">${t[1]}</a>`).join("");
const nd=(id,x,y,w,h,l)=>`<g class="nd" data-n="${id}" tabindex="0" role="button" aria-label="${l}: show details"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><text x="${x+w/2}" y="${y+h/2+4}" text-anchor="middle">${l}</text></g>`;
const topo=()=>`<div class="card"><svg class="topo" viewBox="0 0 640 360" role="group" aria-label="System topology. Select a node for details."><path d="M180 54V90M460 54V90M165 124V147H300V170M475 124V147H340V170M320 220V250M125 250H515M125 250V290M320 250V290M515 250V290"/>${nd("srv",120,10,400,44,"FactoryTalk SE servers and clients")}${nd("neta",40,90,250,34,"Network A (EtherNet/IP)")}${nd("netb",350,90,250,34,"Network B (redundant)")}${nd("plc",240,170,160,50,"ControlLogix L73")}${nd("mcc",40,290,170,50,"Withdrawable MCC")}${nd("rio",235,290,170,50,"Remote I/O")}${nd("fld",430,290,170,50,"Field and gas detection")}</svg><div id="insp" class="card" aria-live="polite"><p>Select a node, by tap or the Enter key, to see its specs and failover behavior.</p></div></div>`;
function insp(id){const n=D.nodes[id];if(!n)return;$$(".nd").forEach(g=>g.classList.toggle("sel",g.dataset.n==id));$("#insp").innerHTML=`<h3>${esc(n.n)}</h3><p><b>Hardware:</b> ${esc(n.spec)}</p><p><b>Failover:</b> ${esc(n.fail)}</p><button class="btn" data-go="${n.p}">Open ${esc(D.phases.find(p=>p.id==n.p).t.split(" —")[0])} guide</button>`}
const tbl=(t,c)=>`<div class="wrap"><table><thead><tr>${t.c.map(x=>`<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>${t.r.map(r=>`<tr>${r.map((x,i)=>`<td>${i===c?`<code>${esc(x)}</code>${cpb(x)}`:esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const scr=x=>`<div class="scr"><h4>${esc(x.t)}</h4><p><b>Preconditions:</b> ${esc(x.pre)}</p><ol>${x.st.map(y=>`<li>${esc(y)}</li>`).join("")}</ol><p><b>Expected response:</b> ${esc(x.resp)}</p><p><b>Pass criteria:</b> ${esc(x.pass)}</p><p><b>Recovery:</b> ${esc(x.rec)}</p><p>Result: Pass / Fail &nbsp; Witness: ____________ Date: ______</p></div>`;
const sec=s=>`<h3>${esc(s.h)}</h3>${s.ul?`<ul>${s.ul.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}${s.ol?`<ol>${s.ol.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>`:""}${s.tb?tbl(s.tb,s.cp):""}${s.scr?s.scr.map(scr).join(""):""}`;
const flat=[];D.phases.forEach(p=>p.s.forEach(s=>{(s.ul||s.ol||[]).forEach(x=>flat.push({p,h:s.h,x}));s.tb&&s.tb.r.forEach(r=>flat.push({p,h:s.h,x:r.join(" | "),c:s.cp!=null?r[s.cp]:null}))}));
const R={
overview:()=>`<h1>HLW SCADA Engineer Working Guide</h1><p>Hazardous Liquid Waste Treatment Plant, Dubai Municipality, UAE. ControlLogix L73, FactoryTalk View SE, withdrawable MCC panels and a dual redundant network.</p><div class="grid"><div class="card"><h3>Commissioning readiness</h3><div class="kpi">${pct()}%</div><div class="bar"><i style="width:${pct()}%"></i></div></div><div class="card"><h3>Redundancy reference</h3><p><span class="pill ok">✔ Redundant</span> Expected end state: path A and B healthy, no controller or network fault.</p></div><div class="card"><h3>Jump to</h3><p class="jump"><a href="#guide">Working guide</a><a href="#checklists">Checklists</a><a href="#tools">Tools</a></p></div></div>${EXTRAS.overview()}${topo()}`,
architecture:()=>`<h1>System architecture</h1>${topo()}`,
guide:()=>`<h1>Working guide</h1>`+D.phases.map(p=>`<details id="${p.id}"><summary>${esc(p.t)}</summary><div>${p.s.map(sec).join("")}</div></details>`).join("")+`<button class="btn" onclick="print()">Print guide</button>`,
checklists:()=>`<h1>FAT/SAT checklists</h1><div class="card"><h2>Inspection header</h2><div class="row">${[["pr","Project ref"],["ar","Panel / area ID"],["en","Commissioning engineer"],["wt","Dubai Municipality witness"],["dt","Date"]].map(f=>`<label>${f[1]}<input data-h="${f[0]}" type="${f[0]=="dt"?"date":"text"}" value="${esc(hdr[f[0]]||"")}"></label>`).join("")}</div></div><label>Search checklist<input id="cq" type="search" value="${esc(cq)}"></label><div class="row" role="group" aria-label="Filter by subsystem">${["All",...subs].map(c=>`<button class="btn ${c==filt?"on":""}" data-f="${esc(c)}" aria-pressed="${c==filt}">${esc(c)}</button>`).join("")}</div><div id="cl"></div><div class="row"><button class="btn" id="ex">Export JSON</button><button class="btn" id="xc">Export CSV</button><button class="btn" onclick="print()">Print report</button><button class="btn" id="rs">Reset</button></div><div class="sign"><p>Commissioning engineer signature: ______________________ Date: ________</p><p>Witness signature: ______________________ Date: ________</p></div>`,
tools:()=>TOOLS.html(),
faults:()=>`<h1>Faults: troubleshooting playbook</h1><label>Search faults<input id="fq" type="search" placeholder="LED, code, symptom"></label><div class="wrap card"><table><thead><tr><th>Symptom</th><th>LED</th><th>Code</th><th>Corrective action</th></tr></thead><tbody id="tb"></tbody></table></div><h2>Studio 5000 GSV health reference</h2><div class="wrap card"><table><thead><tr><th>Check</th><th>How</th></tr></thead><tbody>${D.gsv.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join("")}</tbody></table></div>`};
const pill=(c,t)=>`<span class="pill ${c}">${t}</span>`;
function fill(){
if($("#toolsroot"))TOOLS.init();
if($("#tb")){const d=q=>{q=q.toLowerCase();const r=D.ts.filter(t=>t.join(" ").toLowerCase().includes(q));$("#tb").innerHTML=r.length?r.map(t=>`<tr><td>${esc(t[0])}</td><td><code>${esc(t[1])}</code></td><td><code>${esc(t[2])}</code></td><td><ol>${t[3].split(";").map(x=>`<li>${esc(x)}</li>`).join("")}</ol></td></tr>`).join(""):`<tr><td colspan="4">No match. Try an LED (BUSF), OB number or symptom word.</td></tr>`};$("#fq").oninput=e=>d(e.target.value);d("")}
if($("#cl")){drawCl();$("#cq").oninput=e=>{cq=e.target.value;drawCl()};
$$("[data-f]").forEach(b=>b.onclick=()=>{filt=b.dataset.f;show()});
$$("[data-h]").forEach(i=>i.oninput=()=>{hdr[i.dataset.h]=i.value;sv("hdr",hdr)});
const dl=(n,t,ty)=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:ty}));a.download=n;a.click();toast("Exported")};
$("#ex").onclick=()=>dl("fat-sat-checklist.json",JSON.stringify({header:hdr,date:new Date().toISOString(),progress:pct(),items:F.map((c,i)=>({area:c[0],item:c[1],done:!!done[i],punch:!!pun[i],note:notes[i]||""}))},null,2),"application/json");
$("#xc").onclick=()=>{const q=x=>'"'+String(x).replace(/"/g,'""')+'"';dl("fat-sat-punchlist.csv",["Area,Item,Done,Punch,Note",...F.map((c,i)=>[q(c[0]),q(c[1]),done[i]?"Yes":"No",pun[i]?"Yes":"No",q(notes[i]||"")].join(","))].join("\n"),"text/csv")};
$("#rs").onclick=()=>{if(confirm("Clear all progress?")){done={};sv("done2",done);show()}}}}
function drawCl(){const bars=subs.map(s=>{const t=F.filter(c=>c[0]==s).length,d=F.filter((c,i)=>c[0]==s&&done[i]).length;return `<div><div class="sub"><span>${esc(s)}</span><span>${d}/${t}</span></div><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${t}" aria-valuenow="${d}" aria-label="${esc(s)} progress"><i style="width:${100*d/t}%"></i></div></div>`}).join("");
const rows=F.map((c,i)=>[c,i]).filter(([c])=>(filt=="All"||c[0]==filt)&&(c[1]+c[0]).toLowerCase().includes(cq.toLowerCase()));
$("#cl").innerHTML=`<p>${pct()}% complete overall</p><div class="grid">${bars}</div><div class="card">${rows.length?rows.map(([c,i])=>`<label class="chk"><input type="checkbox" data-i="${i}" ${done[i]?"checked":""}><span>${esc(c[1])} <span class="tag">${esc(c[0])}</span></span></label><div class="nt"><input data-nt="${i}" aria-label="Field note" placeholder="Field note" value="${esc(notes[i]||"")}"><label class="pn"><input type="checkbox" data-pn="${i}" ${pun[i]?"checked":""}>Punch</label></div>`).join(""):"<p>No items match. Clear the search or pick All.</p>"}</div>`;
$$("[data-nt]").forEach(i=>i.oninput=()=>{notes[i.dataset.nt]=i.value;sv("notes",notes)});$$("[data-pn]").forEach(c=>c.onchange=()=>{pun[c.dataset.pn]=c.checked;sv("pun",pun)});
$$("[data-i]").forEach(c=>c.onchange=()=>{done[c.dataset.i]=c.checked;sv("done2",done);drawCl();toast(c.checked?"Marked done":"Marked open")})}
function search(q){const h=flat.filter(e=>(e.h+e.x).toLowerCase().includes(q)).slice(0,40).map(e=>`<li><a href="#${e.p.id}">${esc(e.p.t.split(" —")[0])}</a> · ${esc(e.h)}: ${esc(e.x)}${e.c?cpb(e.c):""}</li>`);
D.ts.forEach(t=>t.join(" ").toLowerCase().includes(q)&&h.push(`<li><a href="#faults">Fault</a>: ${esc(t[0])} (${esc(t[1])}, ${esc(t[2])})</li>`));
F.forEach(c=>c[1].toLowerCase().includes(q)&&h.push(`<li><a href="#checklists">Checklist</a>: ${esc(c[1])}</li>`));
V.innerHTML=`<h1>Search results</h1>${h.length?`<ul>${h.join("")}</ul>`:"<p>No results. Try a tag such as LIT-2101, a fault code, or a phase word.</p>"}`}
const cp=async t=>{let ok=false;try{await Promise.race([navigator.clipboard.writeText(t),new Promise((_,r)=>setTimeout(r,800))]);ok=true}catch(e){const a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();try{ok=document.execCommand("copy")}catch(_){}a.remove()}toast(ok?"Copied "+t.slice(0,60):"Copy is not available here. Select the text and copy it manually.")};
document.addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(b)cp(b.dataset.c);const g=e.target.closest("[data-go]");if(g)location.hash=g.dataset.go;const n=e.target.closest("[data-n]");if(n)insp(n.dataset.n)});
document.addEventListener("keydown",e=>{const n=e.target.closest&&e.target.closest("[data-n]");if(n&&(e.key=="Enter"||e.key==" ")){e.preventDefault();insp(n.dataset.n)}});
let pend=null;
const hl=p=>{let el=null;if(p.sel)el=document.querySelector("#view "+p.sel);else if(p.n){const q=p.n.toLowerCase();el=[...document.querySelectorAll("#view li,#view tr,#view summary,#view h2,#view h3,#view h4,#view label.chk")].find(x=>x.textContent.toLowerCase().includes(q))}
if(p.fn)p.fn();if(el){const d=el.closest("details");if(d)d.open=true;el.scrollIntoView({block:"center"});el.classList.add("hl");setTimeout(()=>el.classList.remove("hl"),3000)}};
const runPend=()=>{if(pend){const p=pend;pend=null;hl(p)}};
const jump=(r,p)=>{pend=p||{};if(pend.pre)pend.pre();if(location.hash=="#"+r)show();else location.hash=r};
function show(){let r=location.hash.slice(1);if(r=="diagnostics"){history.replaceState(null,"","#faults");r="faults"}const k=R[r]?r:D.phases.some(p=>p.id==r)?"guide":"overview";V.innerHTML=R[k]();fill();EXTRAS.after(k);setTimeout(runPend,0);
$$("nav a").forEach(a=>a.dataset.r==k?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
if(k=="guide"&&r!="guide"){const d=document.getElementById(r);if(d){d.open=true;d.scrollIntoView()}}else scrollTo(0,0)}
addEventListener("hashchange",()=>{$("#q").value="";show()});
$("#q").oninput=e=>{const q=e.target.value.trim().toLowerCase();q.length>1?search(q):show()};
const th=["auto","light","dark","hc"];let ti=Math.max(0,th.indexOf(ld("theme","auto")));
const at=()=>{const t=th[ti];t=="auto"?document.documentElement.removeAttribute("data-t"):document.documentElement.dataset.t=t;$("meta[name=theme-color]").content=getComputedStyle(document.body).backgroundColor};
$("#theme").onclick=()=>{ti=(ti+1)%4;sv("theme",th[ti]);at();toast("Theme: "+th[ti])};at();
const on=()=>$("#offline").hidden=navigator.onLine;addEventListener("online",on);addEventListener("offline",on);on();
let dp;addEventListener("beforeinstallprompt",e=>{e.preventDefault();dp=e;$("#install").hidden=false});
$("#install").onclick=async()=>{if(dp){dp.prompt();await dp.userChoice;dp=null;$("#install").hidden=true}};
$("#rl").onclick=()=>location.reload();
const dg=$("#dlg");$("#howto").onclick=()=>dg.showModal();$("#dclose").onclick=()=>dg.close();
if(/iphone|ipad/i.test(navigator.userAgent)&&!navigator.standalone&&!ld("iosShown",false)){sv("iosShown",true);setTimeout(()=>dg.showModal(),800)}
if("serviceWorker"in navigator)addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").then(r=>{r.addEventListener("updatefound",()=>{const w=r.installing;w&&w.addEventListener("statechange",()=>{if(w.state=="installed"&&navigator.serviceWorker.controller){$("#upd").hidden=false}})})}).catch(()=>{}));
window.H={D,F,esc,pill,toast,sv,ld,insp,jump,copy:cp,setCl:(f,q)=>{filt=f;cq=q},reload:()=>{done=ld("done2",{});hdr=ld("hdr",{});notes=ld("notes",{});pun=ld("pun",{});ti=Math.max(0,th.indexOf(ld("theme","auto")));at();show()}};
show()})();
