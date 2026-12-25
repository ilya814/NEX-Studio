import { showEditor, changed, currentProject, notify } from "./editor-utils.js";
const catalog = [
 ["processor","NEX Core",90,76,"#33394d"],["ram","RAM",62,35,"#276b52"],
 ["storage","Opslag",66,40,"#344b75"],["battery","Batterij",130,65,"#80602d"],
 ["camera","Camera",55,55,"#292d3b"],["usb","USB-C",58,26,"#777f91"],
 ["speaker","Speaker",65,30,"#494d5c"],["antenna","Antenne",75,22,"#9b773b"],
 ["sensor","Sensor",38,38,"#4b5475"],["cooling","Koeling",90,55,"#286d85"]
];
export function render(container) {
 const project=currentProject(); let items=project?.data?.electronics || [];
 showEditor(container,"Elektronica","Sleep onderdelen op het moederbord. Selecteer een onderdeel om het te draaien of te verwijderen.",`
 <div class="toolbar" id="part-tools">${catalog.map(p=>`<button class="tool-button" data-add="${p[0]}">+ ${p[1]}</button>`).join("")}<button class="tool-button" id="rotate">Draaien 90°</button><button class="tool-button" id="delete">Verwijderen</button></div>
 <div class="studio"><div class="studio-workspace"><div class="electronics-board" id="board"></div></div><aside class="panel studio-sidebar"><h2>Eigenschappen</h2><p id="selection-label">Selecteer een onderdeel</p><label>Naam</label><input id="part-name"><label>X</label><input id="part-x" type="number"><label>Y</label><input id="part-y" type="number"><button class="tool-button" id="apply">Toepassen</button></aside></div>`);
 const board=container.querySelector("#board"); let selected=null, drag=null;
 function persist(){changed({electronics:items});}
 function draw(){
  board.innerHTML="";
  items.forEach(item=>{
   const el=document.createElement("div");el.className="electronics-component"+(selected===item.id?" selected":"");
   el.textContent=item.name;el.style.cssText=`left:${item.x}px;top:${item.y}px;width:${item.w}px;height:${item.h}px;background:${item.color};transform:rotate(${item.rotation||0}deg)`;
   el.addEventListener("pointerdown",e=>{selected=item.id;drag={item,sx:e.clientX,sy:e.clientY,ox:item.x,oy:item.y};el.setPointerCapture(e.pointerId);update();});
   el.addEventListener("pointermove",e=>{if(!drag||drag.item!==item)return;item.x=Math.max(0,Math.min(board.clientWidth-item.w,drag.ox+e.clientX-drag.sx));item.y=Math.max(0,Math.min(board.clientHeight-item.h,drag.oy+e.clientY-drag.sy));el.style.left=item.x+"px";el.style.top=item.y+"px";});
   el.addEventListener("pointerup",()=>{if(drag){drag=null;persist();}});
   board.appendChild(el);
  }); update();
 }
 function update(){const item=items.find(i=>i.id===selected);container.querySelector("#selection-label").textContent=item?`Geselecteerd: ${item.name}`:"Selecteer een onderdeel";container.querySelector("#part-name").value=item?.name||"";container.querySelector("#part-x").value=item?.x??"";container.querySelector("#part-y").value=item?.y??"";}
 container.querySelectorAll("[data-add]").forEach(btn=>btn.onclick=()=>{const p=catalog.find(x=>x[0]===btn.dataset.add);const item={id:crypto.randomUUID(),type:p[0],name:p[1],w:p[2],h:p[3],color:p[4],x:20+Math.random()*100,y:20+Math.random()*100,rotation:0};items.push(item);selected=item.id;draw();persist();});
 container.querySelector("#rotate").onclick=()=>{const item=items.find(i=>i.id===selected);if(!item)return notify("Selecteer eerst een onderdeel.");item.rotation=(item.rotation+90)%360;draw();persist();};
 container.querySelector("#delete").onclick=()=>{items=items.filter(i=>i.id!==selected);selected=null;draw();persist();};
 container.querySelector("#apply").onclick=()=>{const item=items.find(i=>i.id===selected);if(!item)return;item.name=container.querySelector("#part-name").value||item.name;item.x=Number(container.querySelector("#part-x").value)||0;item.y=Number(container.querySelector("#part-y").value)||0;draw();persist();};
 draw();
}
