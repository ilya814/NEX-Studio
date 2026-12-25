import { showEditor, changed, currentProject } from "./editor-utils.js";
export function render(container){
 const saved=currentProject()?.data?.case||{};
 showEditor(container,"Behuizing","Pas de afmetingen en de kleur van je telefoonbehuizing aan.",`
 <div class="studio"><div class="studio-workspace" style="display:grid;place-items:center"><div class="case-preview" id="case-preview"><div class="case-camera-cutout"></div></div></div>
 <aside class="panel studio-sidebar"><h2>Afmetingen</h2><label>Breedte (mm)</label><input id="case-width" type="number" value="${saved.width||85}"><label>Hoogte (mm)</label><input id="case-height" type="number" value="${saved.height||185}"><label>Kleur</label><input id="case-color" type="color" value="${saved.color||"#596070"}"><button class="tool-button" id="apply">Toepassen</button></aside></div>`);
 const preview=container.querySelector("#case-preview");
 const apply=()=>{const width=Math.max(45,Math.min(110,Number(container.querySelector("#case-width").value)||85)),height=Math.max(100,Math.min(230,Number(container.querySelector("#case-height").value)||185)),color=container.querySelector("#case-color").value;preview.style.width=(width*2.2)+"px";preview.style.height=(height*2.2)+"px";preview.style.background=color;changed({case:{width,height,color}})};
 container.querySelector("#apply").onclick=apply;apply();
}
