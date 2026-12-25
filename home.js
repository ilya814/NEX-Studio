export function render(container){
 container.innerHTML=`<section class="page"><div class="page-head"><h1>Welkom bij NEX Studio</h1><p>Ontwerp je eigen smartphone, van elektronica tot behuizing.</p></div>
 <div class="accessory-grid">
 ${[["specifications","▧","Telefoonspecificaties","Stel processor, RAM, opslag en batterij samen."],["electronics","▦","Elektronica","Plaats en rangschik onderdelen op je moederbord."],["pcb","▤","PCB-editor","Maak pads en printplaatverbindingen."],["case","▯","Behuizing","Bepaal afmetingen en materiaaluitstraling."],["display","▣","Scherm","Pas schermkleur en display-instellingen aan."],["assembly","⌘","Assemblage","Volg de montagevolgorde."],["accessories","◇","Accessoires","Kies aanvullende NEX-producten."],["3d","◈","3D-preview","Bekijk en draai je telefoonconcept."]].map(x=>`<article class="accessory-card"><div class="accessory-shape">${x[1]}</div><h3>${x[2]}</h3><p>${x[3]}</p><button class="tool-button" data-open="${x[0]}">Openen</button></article>`).join("")}
 </div><div class="panel" style="margin-top:16px"><h2>Begin met ontwerpen</h2><p>Je project wordt automatisch op dit apparaat opgeslagen. Gebruik Exporteren om een back-up te bewaren.</p></div></section>`;
 container.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>document.querySelector(`[data-page="${b.dataset.open}"]`).click());
}
