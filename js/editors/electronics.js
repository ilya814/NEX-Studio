import { showEditor, changed, currentProject, notify } from "./editor-utils.js";
import { COMPONENTS } from "../data/data-catalog.js";
import { MODULE } from "../electronics/mainboard.js";
import { makeConnection, getConnectionIssues } from "../electronics/connection-system.js";
import { drawCircuitLayer } from "../electronics/circuit-editor.js";

export function render(container) {
 let items=[...(currentProject()?.data?.electronics||[])], connections=[...(currentProject()?.data?.connections||[])];
 let selected=null, drag=null, category="Alles", query="", wireMode=false, wireStart=null, activeLayer="Alles";
 if(!items.length){items.push({...MODULE,id:crypto.randomUUID(),type:MODULE.id,x:220,y:70,rotation:0});}
 showEditor(container,"Elektronica & NEX Mainboard","Bouw de volledige interne elektronica van je NEX-smartphone. Plaats modules, verbind onderdelen en controleer je circuit.",`
 <div class="electronics-toolbar">
  <input id="part-search" placeholder="Zoek hardware…" aria-label="Zoek component">
  <select id="part-category"><option>Alles</option>${[...new Set(COMPONENTS.map(x=>x.group))].map(x=>`<option>${x}</option>`).join("")}</select>
  <select id="layer-filter"><option>Alles</option><option>PCB</option><option>Chips</option><option>Connectors</option><option>Mechanisch</option></select>
  <button class="tool-button" id="wire-mode">Verbinding maken</button>
  <button class="tool-button" id="rotate">Draaien 90°</button><button class="tool-button" id="duplicate">Dupliceren</button><button class="tool-button" id="delete">Verwijderen</button>
 </div>
 <div class="electronics-layout">
  <aside class="electronics-panel"><h2>Hardwarebibliotheek</h2><p class="electronics-hint">Kies een module om deze op het moederbord te plaatsen.</p><div id="catalog" class="component-catalog"></div></aside>
  <section class="electronics-center"><div class="board-heading"><b>NEX MAINBOARD</b><span id="board-count">0 componenten</span></div><div class="electronics-board-wrap"><div class="electronics-board" id="board"><div class="board-label">NEX · MAINBOARD · TOP VIEW</div></div></div><div class="electronics-status" id="electronics-status">Selecteer een component om eigenschappen te bekijken.</div></section>
  <aside class="electronics-panel electronics-inspector"><h2>Eigenschappen</h2><p id="selection-label">Geen selectie</p>
   <label>Naam</label><input id="part-name">
   <div class="inspector-grid"><div><label>Positie X</label><input id="part-x" type="number"></div><div><label>Positie Y</label><input id="part-y" type="number"></div><div><label>Breedte</label><input id="part-w" type="number"></div><div><label>Hoogte</label><input id="part-h" type="number"></div></div>
   <div id="part-info" class="spec-info"></div><button class="tool-button primary" id="apply">Toepassen</button>
   <div class="circuit-check"><h3>Circuitcontrole</h3><p id="circuit-result">Nog niet gecontroleerd</p><button class="tool-button" id="check-circuit">Controleer verbindingen</button></div>
  </aside>
 </div>`);
 const board=container.querySelector("#board"), catalog=container.querySelector("#catalog");
 const el=id=>container.querySelector("#"+id), save=()=>changed({electronics:items,connections});
 const filtered=()=>COMPONENTS.filter(p=>(category==="Alles"||p.group===category)&&(activeLayer==="Alles"||(p.layer||"Chips")===activeLayer)&&(`${p.name} ${p.group} ${p.description}`).toLowerCase().includes(query.toLowerCase()));
 function drawCatalog(){catalog.innerHTML="";filtered().forEach(p=>{const b=document.createElement("button");b.className="catalog-item";b.innerHTML=`<span class="catalog-swatch" style="background:${p.color}"></span><span><b>${p.name}</b><small>${p.group}</small></span><span>+</span>`;b.onclick=()=>add(p);catalog.append(b)});if(!catalog.children.length)catalog.textContent="Geen onderdelen gevonden."}
 function add(p){const item={...p,id:crypto.randomUUID(),type:p.id,x:35+(items.length%5)*34,y:105+(items.length%6)*32,rotation:0,layer:p.layer||"Chips"};items.push(item);selected=item.id;draw();save();el("electronics-status").textContent=p.name+" toegevoegd."}
 function updatePanel(){const p=items.find(x=>x.id===selected);el("selection-label").textContent=p?`Geselecteerd: ${p.name}`:"Geen selectie";for(const [key,id] of [["name","part-name"],["x","part-x"],["y","part-y"],["w","part-w"],["h","part-h"]])el(id).value=p?.[key]??"";el("part-info").innerHTML=p?`<b>${p.group||"Hardware"}</b><p>${p.description||""}</p><small>Pinnen: ${p.pins??"—"} · Voeding: ${p.voltage||"—"} · Laag: ${p.layer||"Chips"}</small>`:""}
 function draw(){board.querySelectorAll(".electronics-component").forEach(e=>e.remove());items.forEach(item=>{const node=document.createElement("button");node.className="electronics-component"+(selected===item.id?" selected":"");node.textContent=item.name;node.title=item.name;node.style.cssText=`left:${item.x}px;top:${item.y}px;width:${item.w}px;height:${item.h}px;background:${item.color};transform:rotate(${item.rotation||0}deg)`;node.onpointerdown=e=>{if(e.button!==0)return;e.preventDefault();if(wireMode){if(!wireStart){wireStart=item.id;selected=item.id;el("electronics-status").textContent="Startpunt gekozen. Klik nu op het doelcomponent."}else if(wireStart!==item.id){connections.push(makeConnection(wireStart,item.id));wireStart=null;el("electronics-status").textContent="Verbinding toegevoegd.";save();drawCircuitLayer(board,items,connections)}else{wireStart=null;el("electronics-status").textContent="Verbinding geannuleerd."}updatePanel();return}selected=item.id;drag={item,sx:e.clientX,sy:e.clientY,ox:item.x,oy:item.y};node.setPointerCapture(e.pointerId);updatePanel();drawSelection()};node.onpointermove=e=>{if(!drag||drag.item!==item)return;item.x=Math.max(0,Math.min(board.clientWidth-item.w,drag.ox+e.clientX-drag.sx));item.y=Math.max(0,Math.min(board.clientHeight-item.h,drag.oy+e.clientY-drag.sy));node.style.left=item.x+"px";node.style.top=item.y+"px";drawCircuitLayer(board,items,connections)};node.onpointerup=()=>{if(drag){drag=null;save();draw()}};board.append(node)});drawCircuitLayer(board,items,connections);el("board-count").textContent=items.length+" componenten · "+connections.length+" verbindingen";updatePanel()}
 function drawSelection(){board.querySelectorAll(".electronics-component").forEach(n=>n.classList.toggle("selected",n.title===items.find(x=>x.id===selected)?.name))}
 el("part-search").oninput=e=>{query=e.target.value;drawCatalog()};el("part-category").onchange=e=>{category=e.target.value;drawCatalog()};el("layer-filter").onchange=e=>{activeLayer=e.target.value;drawCatalog()};
 el("wire-mode").onclick=()=>{wireMode=!wireMode;wireStart=null;el("wire-mode").classList.toggle("active",wireMode);el("wire-mode").textContent=wireMode?"Verbindingsmodus: aan":"Verbinding maken";el("electronics-status").textContent=wireMode?"Klik op twee componenten om ze te verbinden.":"Verbindingsmodus uit."};
 el("rotate").onclick=()=>{const p=items.find(x=>x.id===selected);if(!p)return notify("Selecteer eerst een onderdeel.");p.rotation=(p.rotation+90)%360;draw();save()};
 el("duplicate").onclick=()=>{const p=items.find(x=>x.id===selected);if(!p)return notify("Selecteer eerst een onderdeel.");const copy={...p,id:crypto.randomUUID(),x:p.x+24,y:p.y+24};items.push(copy);selected=copy.id;draw();save()};
 el("delete").onclick=()=>{if(!selected)return;items=items.filter(x=>x.id!==selected);connections=connections.filter(c=>c.from!==selected&&c.to!==selected);selected=null;draw();save()};
 el("apply").onclick=()=>{const p=items.find(x=>x.id===selected);if(!p)return;for(const k of ["name","x","y","w","h"]){const v=el("part-"+k).value;if(k==="name")p[k]=v.trim()||p[k];else p[k]=Math.max(1,Number(v)||p[k])}draw();save()};
 el("check-circuit").onclick=()=>{const issues=getConnectionIssues(items,connections);el("circuit-result").textContent=issues?issues+" ongeldige verbinding(en) gevonden.":"Geen ongeldige verbindingen gevonden. "+connections.length+" verbinding(en) gecontroleerd.";};
 drawCatalog();draw();save();
}