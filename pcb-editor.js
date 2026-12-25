import { showEditor, changed, currentProject, notify } from "./editor-utils.js";
export function render(container){
 const saved=currentProject()?.data?.pcb||{};let pads=saved.pads||[],traces=saved.traces||[],selected=null,connecting=false;
 showEditor(container,"PCB-editor","Plaats soldeerpads en verbind ze met printsporen.",`
 <div class="toolbar"><button class="tool-button" id="add-pad">Pad toevoegen</button><button class="tool-button" id="connect">Verbinding maken</button><button class="tool-button" id="delete-pad">Verwijderen</button><button class="tool-button" id="clear">Leegmaken</button></div>
 <div class="studio-workspace"><div class="pcb-board" id="pcb"><div class="pcb-grid"></div><svg id="traces" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"></svg></div></div><p id="pcb-status">Klaar.</p>`);
 const board=container.querySelector("#pcb"),svg=container.querySelector("#traces"),status=container.querySelector("#pcb-status");
 function save(){changed({pcb:{pads,traces}})}
 function draw(){board.querySelectorAll(".pcb-pad").forEach(e=>e.remove());svg.innerHTML="";
  traces.forEach(t=>{const a=pads.find(p=>p.id===t.a),b=pads.find(p=>p.id===t.b);if(!a||!b)return;const l=document.createElementNS("http://www.w3.org/2000/svg","line");l.setAttribute("x1",a.x+7);l.setAttribute("y1",a.y+7);l.setAttribute("x2",b.x+7);l.setAttribute("y2",b.y+7);l.setAttribute("stroke","#e0b75e");l.setAttribute("stroke-width","4");svg.append(l)});
  pads.forEach(p=>{const b=document.createElement("button");b.className="pcb-pad";b.style.left=p.x+"px";b.style.top=p.y+"px";b.title=p.name;b.style.outline=selected===p.id?"3px solid white":"none";b.onclick=()=>{if(connecting&&selected&&selected!==p.id){traces.push({id:crypto.randomUUID(),a:selected,b:p.id});connecting=false;status.textContent="Verbinding toegevoegd.";save()}else{selected=p.id;status.textContent="Geselecteerd: "+p.name}draw()};board.append(b)});
 }
 container.querySelector("#add-pad").onclick=()=>{pads.push({id:crypto.randomUUID(),name:"Pad "+(pads.length+1),x:15+Math.random()*Math.max(30,board.clientWidth-45),y:15+Math.random()*Math.max(30,board.clientHeight-45)});draw();save()};
 container.querySelector("#connect").onclick=()=>{if(!selected)return notify("Selecteer eerst een startpad.");connecting=true;status.textContent="Klik op het tweede pad."};
 container.querySelector("#delete-pad").onclick=()=>{if(!selected)return; pads=pads.filter(p=>p.id!==selected);traces=traces.filter(t=>t.a!==selected&&t.b!==selected);selected=null;draw();save()};
 container.querySelector("#clear").onclick=()=>{if(!confirm("De hele PCB leegmaken?"))return;pads=[];traces=[];selected=null;draw();save()};
 draw();
}
