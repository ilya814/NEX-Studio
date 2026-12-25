import { showEditor, changed, currentProject } from "./editor-utils.js";
const steps=["Moederbord plaatsen","Processor installeren","Werkgeheugen installeren","Opslag installeren","Camera's aansluiten","Batterij plaatsen","Scherm aansluiten","Behuizing sluiten","Eindcontrole uitvoeren"];
export function render(container){
 const completed=new Set(currentProject()?.data?.assembly||[]);
 showEditor(container,"Assemblage","Vink de stappen af terwijl je je smartphone samenstelt.",`<div class="panel"><h2>Montagevolgorde</h2><p id="progress"></p><div id="steps" class="assembly-list"></div></div>`);
 const list=container.querySelector("#steps"),progress=container.querySelector("#progress");
 function draw(){progress.textContent=`${completed.size} van ${steps.length} stappen voltooid`;list.innerHTML="";steps.forEach((s,i)=>{const label=document.createElement("label");label.className="assembly-item"+(completed.has(i)?" complete":"");const span=document.createElement("span");span.textContent=(i+1)+". "+s;const input=document.createElement("input");input.type="checkbox";input.checked=completed.has(i);input.onchange=()=>{input.checked?completed.add(i):completed.delete(i);changed({assembly:[...completed]});draw()};label.append(span,input);list.append(label)})}draw();
}
