import { showEditor, changed, currentProject } from "./editor-utils.js";
const items=[["buds","NEX Buds","◖◗"],["watch","NEX Watch","◷"],["dock","NEX Dock","▰"],["controller","NEX Controller","⌘"],["vr","NEX VR","◉"],["pen","NEX Pen","✎"]];
export function render(container){
 const chosen=new Set(currentProject()?.data?.accessories||[]);
 showEditor(container,"Accessoires","Selecteer accessoires die bij jouw NEX-telefoon horen.",`<div class="accessory-grid" id="accessories"></div>`);
 const grid=container.querySelector("#accessories");
 items.forEach(([id,name,symbol])=>{const card=document.createElement("article");card.className="accessory-card";const shape=document.createElement("div");shape.className="accessory-shape";shape.textContent=symbol;const h=document.createElement("h3");h.textContent=name;const btn=document.createElement("button");btn.className="tool-button";btn.textContent=chosen.has(id)?"Toegevoegd":"Toevoegen";btn.onclick=()=>{chosen.has(id)?chosen.delete(id):chosen.add(id);btn.textContent=chosen.has(id)?"Toegevoegd":"Toevoegen";changed({accessories:[...chosen]})};card.append(shape,h,btn);grid.append(card)});
}
