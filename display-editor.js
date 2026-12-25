import { showEditor, changed, currentProject } from "./editor-utils.js";
export function render(container){
 const saved=currentProject()?.data?.display||{};
 showEditor(container,"Schermontwerp","Stel het uiterlijk en de specificaties van het scherm in.",`
 <div class="studio"><div class="studio-workspace" style="display:grid;place-items:center"><div class="display-preview"><div class="display-screen" id="screen"><div class="display-camera-hole"></div></div></div></div>
 <aside class="panel studio-sidebar"><h2>Scherminstellingen</h2><label>Achtergrondkleur</label><input id="color" type="color" value="${saved.color||"#252044"}"><label>Resolutie</label><select id="resolution"><option>1920 × 1080</option><option selected>3200 × 1440</option><option>3840 × 2160</option></select><label>Verversingssnelheid</label><select id="refresh"><option>60 Hz</option><option>120 Hz</option><option selected>165 Hz</option><option>240 Hz</option></select><button class="tool-button" id="apply">Toepassen</button></aside></div>`);
 const apply=()=>{const color=container.querySelector("#color").value,resolution=container.querySelector("#resolution").value,refresh=container.querySelector("#refresh").value;container.querySelector("#screen").style.background=color;changed({display:{color,resolution,refresh}})};
 container.querySelector("#apply").onclick=apply;apply();
}
