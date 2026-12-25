import { showEditor, currentProject, changed, notify } from "./editor-utils.js";

const ICONS={app:"M4 4h16v16H4z",phone:"M7 2h10v20H7z M10 18h4",settings:"M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8",folder:"M3 6h7l2 2h9v11H3z",browser:"M3 4h18v16H3z M3 8h18",music:"M9 18V5l12-2v13 M9 18a3 2 0 1 1-3-2 3 2 0 0 1 3 2",game:"M6 10h12a4 4 0 0 1 4 5l-1 3a3 3 0 0 1-4 1l-3-3h-4l-3 3a3 3 0 0 1-4-1l-1-3a4 4 0 0 1 4-5z",notes:"M6 3h12v18H6z M9 8h6 M9 12h6",camera:"M3 7h4l2-3h6l2 3h4v13H3z M12 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8",photos:"M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z",messages:"M4 5h16v12H9l-5 4z",calendar:"M4 5h16v16H4z M8 3v4 M16 3v4",calculator:"M5 3h14v18H5z M8 7h8 M8 12h2 M14 12h2",maps:"M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z",weather:"M7 17h10a4 4 0 0 0 0-8 5 5 0 0 0-9-1 4 4 0 0 0-1 9z",battery:"M4 7h16v12H4z M20 11h2v4h-2",mail:"M3 5h18v14H3z M3 7l9 7 9-7",clock:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 7v5l3 2"};
const names=Object.keys(ICONS),uid=()=>crypto.randomUUID(),esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const svg=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(ICONS[n]||ICONS.app)+'"/></svg>';
const starter=()=>[{id:uid(),type:"text",name:"Klok",text:"09:41",x:50,y:18,w:80,h:10,size:34,color:"#fff",bg:"transparent",radius:0}];
const defaults={osName:"NEX OS",deviceName:"NEX One",wallpaper:"#202033",accent:"#8b5cf6",textColor:"#fff",font:"Arial",homeTitle:"",lockTitle:"Welkom",lockSubtitle:"Veeg omhoog om te ontgrendelen",statusBar:true,dock:true,apps:[],elements:[],lockElements:[],photos:[],quick:{wifi:true,bluetooth:true,airplane:false,torch:false}};
export function render(container){
 const saved=currentProject()?.data?.osConfig||{},data={...defaults,...saved,apps:Array.isArray(saved.apps)?saved.apps:[],elements:Array.isArray(saved.elements)?saved.elements:[],lockElements:Array.isArray(saved.lockElements)?saved.lockElements:[],photos:Array.isArray(saved.photos)?saved.photos:[],quick:{...defaults.quick,...saved.quick}};
 if(!data.apps.length)data.apps=[{id:uid(),name:"Instellingen",icon:"settings",color:"#8b5cf6",visible:true,elements:[]} ,{id:uid(),name:"Foto's",icon:"photos",color:"#ec4899",visible:true,elements:[]}];
 let screen="home",selectedApp=null,selectedElement=null,mode="design",overlay="",drag=null,startY=0;
 const els=()=>screen==="lock"?data.lockElements:screen==="app"?(data.apps.find(a=>a.id===selectedApp)?.elements||[]):data.elements;
 showEditor(container,"OS Studio","Ontwerp en test je eigen mobiele besturingssysteem.",`
 <section class="nexos">
  <header class="nexos-head"><div><b>NEX OS STUDIO</b><small>DEVICE DESIGNER</small></div><div><button id="nex-test">▶ Test</button><button id="nex-save" class="nex-primary">Opslaan</button></div></header>
  <div class="nexos-layout">
   <aside class="nexos-tools"><div class="nex-section-title">SCHERM</div><button data-screen="home" class="nex-nav active">Startscherm</button><button data-screen="lock" class="nex-nav">Vergrendelscherm</button><div class="nex-section-title">APPS</div><div id="nex-apps"></div><button id="nex-add-app" class="nex-add">＋ Nieuwe app</button><div class="nex-section-title">PLAATSEN</div><button id="nex-add-button" class="nex-add">＋ Knop plaatsen</button><button id="nex-add-text" class="nex-add">＋ Tekst plaatsen</button><button id="nex-add-photo" class="nex-add">＋ Foto plaatsen</button><input id="nex-photo-file" type="file" accept="image/*" hidden multiple><div class="nex-section-title">EIGENSCHAPPEN</div><div id="nex-props"><p>Selecteer iets op het scherm.</p></div></aside>
   <main class="nexos-preview"><div class="nex-preview-caption"><span id="nex-screen-label">STARTSCHERM</span><span>LIVE APPARAATVOORBEELD</span></div>
    <div class="nex-stage"><div class="nex-phone" id="nex-phone">
     <div class="nex-status" id="nex-status">9:41 <span>● ● ▰</span></div>
     <div class="nex-elements" id="nex-elements"></div>
     <div class="nex-home" id="nex-home"><div class="nex-home-title"></div><div class="nex-app-grid" id="nex-launcher"></div><div class="nex-dock" id="nex-dock"></div></div>
     <div class="nex-lock" id="nex-lock"><div class="nex-lock-time">09:41</div><h2></h2><p></p><div class="nex-lock-hint">↑ Veeg omhoog om te ontgrendelen</div></div>
     <div class="nex-shade" id="nex-shade"><div class="nex-shade-handle"></div><h3>Bedieningspaneel</h3><div class="nex-quick-grid" id="nex-quick"></div><label Helderheid <input id="nex-brightness" type="range" min="20" max="100" value="85"></label><button id="nex-shade-close">Gereed</button></div>
     <div class="nex-drawer" id="nex-drawer"><div class="nex-drawer-handle"></div><h3>Apps</h3><div id="nex-drawer-apps"></div></div>
    </div></div><p class="nex-hint">Tik om te selecteren · sleep om te verplaatsen · test de veegbewegingen op het toestelvoorbeeld.</p>
   </main>
  </div>
 </section>`);
 const $=s=>container.querySelector(s),phone=$("#nex-phone"),props=$("#nex-props");
 const active=()=>data.apps.find(a=>a.id===selectedApp),item=()=>els().find(e=>e.id===selectedElement);
 function add(type){
  const n={button:"Nieuwe knop",text:"Nieuwe tekst",image:"Foto"}[type],e={id:uid(),type,name:n,text:n,x:50,y:48,w:type==="button"?58:70,h:type==="text"?9:12,size:15,color:"#fff",bg:type==="button"?"#7655dc":"transparent",radius:13,action:"none",target:""};
  els().push(e);selectedElement=e.id;draw();
 }
 function draw(){
  phone.style.setProperty("--nex-bg",data.wallpaper);phone.style.setProperty("--nex-accent",data.accent);phone.style.setProperty("--nex-fg",data.textColor);phone.style.fontFamily=data.font;
  $("#nex-status").hidden=!data.statusBar;$("#nex-screen-label").textContent=screen==="lock"?"VERGRENDELSCHERM":screen==="app"?(active()?.name||"APP"):"STARTSCHERM";
  container.querySelectorAll("[data-screen]").forEach(b=>b.classList.toggle("active",b.dataset.screen===screen));
  $("#nex-elements").innerHTML=els().map(e=>'<div class="nex-element '+(selectedElement===e.id?"selected":"")+'" data-e="'+e.id+'" style="left:'+e.x+'%;top:'+e.y+'%;width:'+e.w+'%;height:'+e.h+'%;font-size:'+e.size+'px;color:'+esc(e.color)+';background:'+esc(e.bg)+';border-radius:'+e.radius+'px">'+(e.type==="image"?(e.src?'<img src="'+e.src+'" alt="">':'Foto kiezen'):e.type==="button"?'<span>'+esc(e.text)+'</span>':esc(e.text))+'</div>').join("");
  $("#nex-home").hidden=screen!=="home";$("#nex-lock").hidden=screen!=="lock";
  $("#nex-home .nex-home-title").textContent=data.homeTitle;
  $("#nex-lock h2").textContent=data.lockTitle;$("#nex-lock p").textContent=data.lockSubtitle;
  const appHtml=data.apps.filter(a=>a.visible!==false).map(a=>'<button data-open="'+a.id+'"><span style="--tile:'+esc(a.color||data.accent)+'">'+svg(a.icon)+'</span><small>'+esc(a.name)+'</small></button>').join("");
  $("#nex-launcher").innerHTML=appHtml;$("#nex-drawer-apps").innerHTML=appHtml;$("#nex-dock").innerHTML=data.dock?data.apps.filter(a=>a.visible!==false).slice(0,4).map(a=>'<span style="--tile:'+esc(a.color||data.accent)+'">'+svg(a.icon)+'</span>').join(""):"";
  $("#nex-apps").innerHTML=data.apps.map(a=>'<button class="nex-nav" data-pick-app="'+a.id+'">'+svg(a.icon)+' '+esc(a.name)+'</button>').join("");
  $("#nex-quick").innerHTML=[["wifi","Wi-Fi"],["bluetooth","Bluetooth"],["airplane","Vliegtuigmodus"],["torch","Zaklamp"]].map(([k,l])=>'<button class="'+(data.quick[k]?"on":"")+'" data-quick="'+k+'">'+l+'</button>').join("");
  $("#nex-shade").classList.toggle("open",overlay==="shade");$("#nex-drawer").classList.toggle("open",overlay==="drawer");
  renderProps();
 }
 function renderProps(){
  const e=item(),a=active();
  if(e){props.innerHTML='<label>Naam<input data-k="name" value="'+esc(e.name)+'"></label><label>Tekst / label<input data-k="text" value="'+esc(e.text)+'"></label><div class="nex-two"><label>X %<input type="number" data-k="x" value="'+e.x+'"></label><label>Y %<input type="number" data-k="y" value="'+e.y+'"></label><label>Breedte %<input type="number" data-k="w" value="'+e.w+'"></label><label>Hoogte %<input type="number" data-k="h" value="'+e.h+'"></label></div><label>Achtergrond<input type="color" data-k="bg" value="'+(e.bg&&e.bg!=="transparent"?e.bg:"#7655dc")+'"></label><label>Tekstkleur<input type="color" data-k="color" value="'+e.color+'"></label>'+(e.type==="button"?'<label>Wat doet deze knop?<select data-k="action"><option value="none">Niets</option><option value="app">Open een app</option><option value="lock">Vergrendel toestel</option><option value="drawer">Open app-overzicht</option><option value="shade">Open bedieningspaneel</option></select></label><label>App kiezen<select data-k="target"><option value="">Selecteer app</option>'+data.apps.map(x=>'<option value="'+x.id+'">'+esc(x.name)+'</option>').join("")+'</select></label>':'')+(e.type==="image"?'<button id="nex-pick-photo">Kies foto uit bibliotheek</button>':'')+'<button id="nex-delete" class="nex-danger">Verwijder</button>';
   props.querySelectorAll("[data-k]").forEach(inp=>{if(inp.tagName==="SELECT")inp.value=e[inp.dataset.k]||"";inp.addEventListener("change",()=>{const k=inp.dataset.k;e[k]=["x","y","w","h"].includes(k)?Number(inp.value):inp.value;draw();});inp.addEventListener("input",()=>{const k=inp.dataset.k;e[k]=["x","y","w","h"].includes(k)?Number(inp.value):inp.value;const node=layer.querySelector('[data-e="'+e.id+'"]');if(node){if(k==="text")node.textContent=e.type==="button"?e.text:e.text;if(k==="color")node.style.color=e.color;if(k==="bg")node.style.background=e.bg;if(["x","y","w","h"].includes(k))node.style[k==="w"?"width":k==="h"?"height":k==="x"?"left":"top"]=e[k]+"%";}});});
   if($("#nex-delete"))$("#nex-delete").onclick=()=>{const l=els();const i=l.findIndex(x=>x.id===e.id);if(i>=0)l.splice(i,1);selectedElement=null;draw();};
   if($("#nex-pick-photo"))$("#nex-pick-photo").onclick=()=>$("#nex-photo-file").click();
   if(e.type==="image"&&data.photos.length){const library=document.createElement("div");library.className="nex-photo-library";library.innerHTML='<small>MIJN FOTOBIBLIOTHEEK</small>'+data.photos.map(p=>'<button type="button" data-photo="'+p.id+'" title="'+esc(p.name)+'"><img src="'+p.src+'" alt=""><span>'+esc(p.name)+'</span></button>').join("");props.appendChild(library);library.onclick=event=>{const b=event.target.closest("[data-photo]");if(!b)return;const photo=data.photos.find(p=>p.id===b.dataset.photo);if(photo){e.src=photo.src;e.text=photo.name;draw();}};}
  }else if(a&&screen==="app"){props.innerHTML='<label>Appnaam<input id="nex-app-name" value="'+esc(a.name)+'"></label><label>Icoon<select id="nex-app-icon">'+names.map(n=>'<option value="'+n+'">'+n+'</option>').join("")+'</select></label><label>Kleur<input id="nex-app-color" type="color" value="'+(a.color||data.accent)+'"></label><button id="nex-app-delete" class="nex-danger">Verwijder app</button>';$("#nex-app-icon").value=a.icon||"app";$("#nex-app-name").onchange=e=>{a.name=e.target.value;draw();};$("#nex-app-icon").onchange=e=>{a.icon=e.target.value;draw();};$("#nex-app-color").oninput=e=>{a.color=e.target.value;draw();};$("#nex-app-delete").onclick=()=>{data.apps=data.apps.filter(x=>x.id!==a.id);selectedApp=null;screen="home";draw();};}
  else {props.innerHTML='<label>Naam besturingssysteem<input data-setting="osName" value="'+esc(data.osName)+'"></label><label>Apparaatnaam<input data-setting="deviceName" value="'+esc(data.deviceName)+'"></label><label>Achtergrondkleur<input type="color" data-setting="wallpaper" value="'+data.wallpaper+'"></label><label>Accentkleur<input type="color" data-setting="accent" value="'+data.accent+'"></label><label>Lettertype<input data-setting="font" value="'+esc(data.font)+'"></label><label>Startschermtitel<input data-setting="homeTitle" value="'+esc(data.homeTitle)+'"></label><label>Lockscreen titel<input data-setting="lockTitle" value="'+esc(data.lockTitle)+'"></label><label>Lockscreen tekst<input data-setting="lockSubtitle" value="'+esc(data.lockSubtitle)+'"></label><label><input type="checkbox" data-setting="statusBar" '+(data.statusBar?"checked":"")+'> Statusbalk tonen</label><label><input type="checkbox" data-setting="dock" '+(data.dock?"checked":"")+'> Dock tonen</label>';
   props.querySelectorAll("[data-setting]").forEach(inp=>inp.addEventListener("change",()=>{data[inp.dataset.setting]=inp.type==="checkbox"?inp.checked:inp.value;draw();}));
  }
 }
 container.querySelectorAll("[data-screen]").forEach(b=>b.onclick=()=>{screen=b.dataset.screen;selectedApp=null;selectedElement=null;draw();});
 $("#nex-add-button").onclick=()=>add("button");$("#nex-add-text").onclick=()=>add("text");$("#nex-add-photo").onclick=()=>{add("image");$("#nex-photo-file").click();};
 $("#nex-add-app").onclick=()=>{const a={id:uid(),name:"Nieuwe app",icon:"app",color:data.accent,visible:true,elements:[]};data.apps.push(a);selectedApp=a.id;screen="app";selectedElement=null;draw();};
 $("#nex-apps").onclick=e=>{const b=e.target.closest("[data-pick-app]");if(b){selectedApp=b.dataset.pickApp;screen="app";selectedElement=null;draw();}};
 $("#nex-elements").addEventListener("click",e=>{const n=e.target.closest("[data-e]");if(n){selectedElement=n.dataset.e;draw();}});
 $("#nex-launcher").onclick=e=>{const b=e.target.closest("[data-open]");if(b){selectedApp=b.dataset.open;screen="app";selectedElement=null;draw();}};
 $("#nex-drawer-apps").onclick=e=>{const b=e.target.closest("[data-open]");if(b){selectedApp=b.dataset.open;screen="app";overlay="";draw();}};
 $("#nex-photo-file").onchange=async e=>{const files=[...e.target.files];for(const f of files){if(!f.type.startsWith("image/"))continue;if(f.size>3*1024*1024){notify("Kies foto's kleiner dan 3 MB.");continue;}const src=await new Promise(resolve=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.readAsDataURL(f);});data.photos.push({id:uid(),name:f.name,src});const target=item();if(target?.type==="image"){target.src=src;target.text=f.name;}}e.target.value="";draw();};
 const layer=$("#nex-elements");
 layer.addEventListener("pointerdown",e=>{const n=e.target.closest("[data-e]");if(!n||mode==="test")return;const r=n.getBoundingClientRect();const p=phone.getBoundingClientRect();const el=els().find(x=>x.id===n.dataset.e);if(!el)return;selectedElement=el.id;drag={id:el.id,dx:e.clientX-r.left,dy:e.clientY-r.top,pointer:e.pointerId};layer.setPointerCapture(e.pointerId);e.preventDefault();renderProps();});
 layer.addEventListener("pointermove",e=>{if(!drag||drag.pointer!==e.pointerId)return;const p=phone.getBoundingClientRect(),el=els().find(x=>x.id===drag.id);if(!el)return;el.x=Math.max(0,Math.min(100,(e.clientX-p.left-drag.dx)/p.width*100));el.y=Math.max(0,Math.min(100,(e.clientY-p.top-drag.dy)/p.height*100));const n=layer.querySelector('[data-e="'+drag.id+'"]');if(n){n.style.left=el.x+"%";n.style.top=el.y+"%";}});
 const end=()=>{if(drag){drag=null;renderProps();layer.querySelectorAll(".nex-element").forEach(n=>n.classList.toggle("selected",n.dataset.e===selectedElement));}};layer.addEventListener("pointerup",end);layer.addEventListener("pointercancel",end);
 layer.addEventListener("click",e=>{const n=e.target.closest("[data-e]");if(!n)return;const el=els().find(x=>x.id===n.dataset.e);if(!el)return;selectedElement=el.id;if(mode==="test"&&el.type==="button"){if(el.action==="app"){selectedApp=el.target;screen="app";}if(el.action==="lock")screen="lock";if(el.action==="drawer")overlay="drawer";if(el.action==="shade")overlay="shade";}draw();});
 $("#nex-test").onclick=()=>{mode=mode==="test"?"design":"test";$("#nex-test").textContent=mode==="test"?"✎ Ontwerpen":"▶ Test";phone.classList.toggle("testing",mode==="test");selectedElement=null;draw();};
 $("#nex-save").onclick=()=>{changed({osConfig:data});notify("NEX OS-instellingen opgeslagen.");};
 $("#nex-quick").onclick=e=>{const b=e.target.closest("[data-quick]");if(b){const k=b.dataset.quick;data.quick[k]=!data.quick[k];draw();}};
 $("#nex-shade-close").onclick=()=>{overlay="";draw();};
 let touchStart=null;
 phone.addEventListener("touchstart",e=>{if(e.touches.length!==1)return;touchStart={y:e.touches[0].clientY,x:e.touches[0].clientX};},{passive:true});
 phone.addEventListener("touchend",e=>{if(!touchStart)return;const dy=e.changedTouches[0].clientY-touchStart.y;const fromTop=touchStart.y-phone.getBoundingClientRect().top<65;const fromBottom=phone.getBoundingClientRect().bottom-touchStart.y<65;if(dy>55&&fromTop&&screen!=="lock")overlay="shade";else if(dy< -55&&screen==="lock")screen="home";else if(dy< -55&&fromBottom&&screen==="home")overlay="drawer";else if(dy>55&&overlay)overlay="";touchStart=null;draw();},{passive:true});
 $("#nex-lock").addEventListener("click",()=>{if(mode==="test")screen="home";draw();});
 draw();
}
