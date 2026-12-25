import { showEditor, currentProject, changed, notify } from "./editor-utils.js";

const defaults={osName:"NEX OS",deviceName:"NEX One",version:"1.0",wallpaper:"#211b3a",accent:"#a78bfa",textColor:"#ffffff",font:"Arial",homeTitle:"Mijn startscherm",lockTitle:"Welkom",lockSubtitle:"Veeg omhoog om te ontgrendelen",statusBar:true,dock:true,apps:[],elements:[]};
const icons=["📱","⚙️","📁","🌐","🎵","🎮","📝","📷","🖼️","💬","📅","🧮","🗺️","☀️","🔋","⭐"];
const esc=s=>String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const uid=()=>crypto.randomUUID();
const starter=()=>[
{id:"clock",type:"text",name:"Klok",text:"09:41",x:50,y:12,w:80,h:12,size:34,color:"#ffffff",bg:"transparent",radius:0},
{id:"welcome",type:"text",name:"Welkomsttekst",text:"Welkom op mijn OS",x:50,y:29,w:90,h:8,size:16,color:"#ffffff",bg:"transparent",radius:0}
];

export function render(container){
 const saved=currentProject()?.data?.osConfig||{};
 const data={...defaults,...saved,apps:Array.isArray(saved.apps)?saved.apps.map((a,i)=>typeof a==="string"?{id:uid(),name:a,icon:icons[i%icons.length],color:"#c4b5fd",description:a,visible:true,elements:starter()}:({...a,elements:Array.isArray(a.elements)?a.elements:starter(),visible:a.visible!==false})):[],elements:Array.isArray(saved.elements)?saved.elements:starter()};
 if(!data.apps.length)data.apps=[{id:uid(),name:"Instellingen",icon:"⚙️",color:"#c4b5fd",description:"Pas instellingen aan",visible:true,elements:starter()}];
 let selectedApp=null,selectedElement=null,screen="home",mode="design",dragId=null;
 showEditor(container,"OS Studio","Professionele visuele editor voor je eigen besturingssysteem.",`
 <div class="os-pro">
  <header class="os-probar"><div><b>NEX OS DESIGNER</b><small>PROJECT / ${esc(data.osName)}</small></div><div class="os-pro-actions"><button data-screen="home">Startscherm</button><button data-screen="lock">Lockscreen</button><button data-screen="app">App ontwerpen</button><button id="os-preview-mode">▶ Testen</button><button id="os-save" class="primary-button">Opslaan</button></div></header>
  <div class="os-workspace">
   <aside class="os-explorer"><div class="os-pane-title">EXPLORER <span>＋</span></div><button class="os-tree-row" data-screen="home">▣ Startscherm</button><button class="os-tree-row" data-screen="lock">▣ Vergrendelscherm</button><div class="os-tree-section">APPS <button id="os-new-app">＋</button></div><div id="os-app-tree"></div><div class="os-tree-section">ELEMENTEN <button id="os-new-element">＋</button></div><div id="os-element-tree"></div><div class="os-insert"><div class="os-pane-title">INSERT ELEMENT</div><button data-add="button">▣ Knop</button><button data-add="text">T Tekst</button><button data-add="image">▧ Afbeelding</button><button data-add="panel">▤ Paneel</button><button data-add="input">▭ Tekstveld</button></div></aside>
   <main class="os-design-center"><div class="os-canvas-toolbar"><span id="os-canvas-title">STARTSCHERM</span><span>100% · LIVE CANVAS</span><button id="os-reset-view">Reset</button></div><div class="os-stage"><div class="os-device-pro" id="os-device-pro"><div class="os-device-status" id="os-status">9:41　● ● ▰</div><div class="os-screen-elements" id="os-screen-elements"></div><div class="os-app-launcher" id="os-app-launcher"></div><div class="os-device-dock" id="os-dock"></div></div></div><div class="os-canvas-footer">SELECTEER · SLEEP · BEWERK · TEST</div></main>
   <aside class="os-properties"><div class="os-pane-title">PROPERTIES <span id="os-selection-type">GEEN SELECTIE</span></div><div id="os-property-content"><div class="os-inspector-empty">Selecteer een element in de Explorer of op het canvas om alle eigenschappen te bewerken.</div></div></aside>
  </div>
 </div>`);
 const $=s=>container.querySelector(s), props=$("#os-property-content");
 const activeApp=()=>data.apps.find(a=>a.id===selectedApp);
 const currentElements=()=>screen==="app"?(activeApp()?.elements||[]):screen==="lock"?(data.lockElements||(data.lockElements=starter())):data.elements;
 const elem=()=>currentElements().find(e=>e.id===selectedElement);
 const colorField=(label,key,value)=>`<label class="os-prop-field">${label}<input type="color" data-prop="${key}" value="${esc(value||"#ffffff")}"></label>`;
 const textField=(label,key,value)=>`<label class="os-prop-field">${label}<input data-prop="${key}" value="${esc(value)}"></label>`;
 const numField=(label,key,value,min=0,max=100)=>`<label class="os-prop-field">${label}<input type="number" min="${min}" max="${max}" data-prop="${key}" value="${Number(value)||0}"></label>`;
 function renderTree(){
  $("#os-app-tree").innerHTML=data.apps.map(a=>`<button class="os-tree-row ${selectedApp===a.id?"selected":""}" data-pick-app="${a.id}">${esc(a.icon)}　${esc(a.name)}</button>`).join("");
  $("#os-element-tree").innerHTML=currentElements().map(e=>`<button class="os-tree-row ${selectedElement===e.id?"selected":""}" data-pick-element="${e.id}">◇　${esc(e.name)}</button>`).join("");
 }
 function renderCanvas(){
  const device=$("#os-device-pro");device.style.setProperty("--os-bg",data.wallpaper);device.style.setProperty("--os-accent",data.accent);device.style.setProperty("--os-fg",data.textColor);device.style.fontFamily=data.font;
  $("#os-status").hidden=!data.statusBar;$("#os-dock").hidden=!data.dock||screen!=="home";
  $("#os-canvas-title").textContent=screen==="app"?(activeApp()?.name||"APP") : screen==="lock"?"LOCKSCREEN":"STARTSCHERM";
  const list=currentElements();
  $("#os-screen-elements").innerHTML=list.map(e=>`<div class="os-canvas-element ${selectedElement===e.id?"is-selected":""}" data-canvas-element="${e.id}" draggable="true" style="left:${e.x}%;top:${e.y}%;width:${e.w}%;height:${e.h}%;font-size:${e.size||14}px;color:${esc(e.color)};background:${esc(e.bg||"transparent")};border-radius:${e.radius||0}px">${e.type==="button"?`<button tabindex="-1">${esc(e.text)}</button>`:e.type==="image"?`<span>▧ ${esc(e.text||"Afbeelding")}</span>`:e.type==="input"?`<span>▭ ${esc(e.text||"Tekstveld")}</span>`:e.type==="panel"?`<span>${esc(e.text||"Paneel")}</span>`:esc(e.text)}</div>`).join("");
  $("#os-app-launcher").hidden=screen!=="home";
  $("#os-app-launcher").innerHTML=screen==="home"?`<div class="os-home-heading">${esc(data.homeTitle)}</div><div class="os-home-icons">${data.apps.filter(a=>a.visible).map(a=>`<button data-launch-app="${a.id}"><span style="background:${esc(a.color)}">${esc(a.icon)}</span><small>${esc(a.name)}</small></button>`).join("")}</div>`:"";
  $("#os-dock").innerHTML=screen==="home"?data.apps.filter(a=>a.visible).slice(0,4).map(a=>`<span>${esc(a.icon)}</span>`).join(""):"";
  renderTree();
 }
 function renderProps(){
  const e=elem(),a=activeApp();
  if(e){
   $("#os-selection-type").textContent=e.type.toUpperCase();
   props.innerHTML=`<div class="os-inspector-group"><h4>Algemeen</h4>${textField("Naam","name",e.name)}${textField("Inhoud / tekst","text",e.text)}${textField("Elementtype","type",e.type)}</div><div class="os-inspector-group"><h4>Transform</h4><div class="os-prop-grid">${numField("X positie (%)","x",e.x)}${numField("Y positie (%)","y",e.y)}${numField("Breedte (%)","w",e.w,1,100)}${numField("Hoogte (%)","h",e.h,1,100)}</div></div><div class="os-inspector-group"><h4>Vormgeving</h4><div class="os-prop-grid">${numField("Tekstgrootte","size",e.size,8,72)}${numField("Hoekradius","radius",e.radius,0,60)}</div>${colorField("Tekstkleur","color",e.color)}${colorField("Achtergrond","bg",e.bg&&e.bg!=="transparent"?e.bg:"#ffffff")}</div><div class="os-inspector-group"><h4>Acties</h4><button class="os-delete-element" id="os-delete-element">Verwijder element</button></div>`;
   props.querySelectorAll("[data-prop]").forEach(input=>input.addEventListener("input",()=>{const k=input.dataset.prop;e[k]=["x","y","w","h","size","radius"].includes(k)?Number(input.value):input.value;renderCanvas();}));
   $("#os-delete-element").onclick=()=>{const list=currentElements();const i=list.findIndex(x=>x.id===selectedElement);if(i>=0)list.splice(i,1);selectedElement=null;renderCanvas();renderProps();};
  }else if(a&&screen==="app"){
   $("#os-selection-type").textContent="APP";
   props.innerHTML=`<div class="os-inspector-group"><h4>App-identiteit</h4>${textField("Naam","app-name",a.name)}${textField("Icoon","app-icon",a.icon)}${colorField("App-kleur","app-color",a.color)}${textField("Beschrijving","app-description",a.description)}</div><div class="os-inspector-group"><h4>App scherm</h4><p class="os-inspector-empty">Voeg elementen toe via Insert Element. Versleep ze en pas hun eigenschappen hier aan.</p></div><button id="os-remove-app" class="os-delete-element">Verwijder app</button>`;
   props.querySelectorAll("[data-prop]").forEach(input=>input.addEventListener("input",()=>{const k=input.dataset.prop.replace("app-","");a[k]=input.value;renderCanvas();}));
   $("#os-remove-app").onclick=()=>{data.apps=data.apps.filter(x=>x.id!==a.id);selectedApp=null;screen="home";renderCanvas();renderProps();};
  }else{
   $("#os-selection-type").textContent=screen.toUpperCase();
   props.innerHTML=`<div class="os-inspector-group"><h4>${screen==="home"?"Startschermontwerp": "Vergrendelschermontwerp"}</h4>${textField("Naam OS","osName",data.osName)}${textField("Apparaatnaam","deviceName",data.deviceName)}${textField("Schermtitel",screen==="home"?"homeTitle":"lockTitle",screen==="home"?data.homeTitle:data.lockTitle)}${colorField("Achtergrond","wallpaper",data.wallpaper)}${colorField("Accentkleur","accent",data.accent)}${colorField("Tekstkleur","textColor",data.textColor)}${textField("Lettertype","font",data.font)}<label class="os-prop-check"><input type="checkbox" data-toggle="statusBar" ${data.statusBar?"checked":""}> Statusbalk zichtbaar</label><label class="os-prop-check"><input type="checkbox" data-toggle="dock" ${data.dock?"checked":""}> Dock zichtbaar</label></div>`;
   props.querySelectorAll("[data-prop]").forEach(input=>input.addEventListener("input",()=>{data[input.dataset.prop]=input.value;renderCanvas();}));
   props.querySelectorAll("[data-toggle]").forEach(input=>input.addEventListener("change",()=>{data[input.dataset.toggle]=input.checked;renderCanvas();}));
  }
 }
 function selectElement(id){selectedElement=id;renderCanvas();renderProps();}
 function addElement(type){
  const names={button:"Nieuwe knop",text:"Nieuwe tekst",image:"Afbeelding",panel:"Paneel",input:"Tekstveld"};
  const e={id:uid(),type,name:names[type],text:names[type],x:15,y:38,w:type==="button"?65:70,h:type==="text"?10:12,size:15,color:"#ffffff",bg:type==="button"?"#7c3aed":type==="panel"?"#ffffff33":"transparent",radius:10};
  currentElements().push(e);selectedElement=e.id;renderCanvas();renderProps();
 }
 $("#os-new-app").onclick=()=>{const a={id:uid(),name:"Nieuwe app",icon:"✨",color:"#a78bfa",description:"Mijn zelfgemaakte app",visible:true,elements:[]};data.apps.push(a);selectedApp=a.id;screen="app";selectedElement=null;renderCanvas();renderProps();};
 $("#os-new-element").onclick=()=>addElement("button");
 container.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>addElement(b.dataset.add));
 $("#os-app-tree").onclick=e=>{const b=e.target.closest("[data-pick-app]");if(!b)return;selectedApp=b.dataset.pickApp;screen="app";selectedElement=null;renderCanvas();renderProps();};
 $("#os-element-tree").onclick=e=>{const b=e.target.closest("[data-pick-element]");if(b)selectElement(b.dataset.pickElement);};
 $("#os-screen-elements").onclick=e=>{const b=e.target.closest("[data-canvas-element]");if(b)selectElement(b.dataset.canvasElement);};
 $("#os-app-launcher").onclick=e=>{const b=e.target.closest("[data-launch-app]");if(b){selectedApp=b.dataset.launchApp;screen="app";selectedElement=null;renderCanvas();renderProps();}};
 container.querySelectorAll("[data-screen]").forEach(b=>b.onclick=()=>{screen=b.dataset.screen;selectedElement=null;if(screen==="app"&&!selectedApp)selectedApp=data.apps[0]?.id;renderCanvas();renderProps();});
 $("#os-screen-elements").addEventListener("dragstart",e=>{const b=e.target.closest("[data-canvas-element]");if(!b)return;dragId=b.dataset.canvasElement;e.dataTransfer.setData("text/plain",dragId);});
 $("#os-screen-elements").addEventListener("dragover",e=>e.preventDefault());
 $("#os-screen-elements").addEventListener("drop",e=>{e.preventDefault();const id=e.dataTransfer.getData("text/plain")||dragId;const target=e.target.closest("[data-canvas-element]");const item=currentElements().find(x=>x.id===id);if(!item)return;const rect=$("#os-screen-elements").getBoundingClientRect();item.x=Math.max(0,Math.min(100,(e.clientX-rect.left)/rect.width*100));item.y=Math.max(0,Math.min(95,(e.clientY-rect.top)/rect.height*100));selectElement(id);});
 $("#os-preview-mode").onclick=()=>{const testing=$("#os-device-pro").classList.toggle("os-testing");$("#os-preview-mode").textContent=testing?"✎ Ontwerpen":"▶ Testen";};
 $("#os-reset-view").onclick=()=>{selectedElement=null;renderCanvas();renderProps();};
 $("#os-save").onclick=()=>{data.version=data.version||"1.0";changed({osConfig:data});notify("OS-ontwerp opgeslagen.");};
 renderCanvas();renderProps();
}
