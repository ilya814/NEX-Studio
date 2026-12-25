import { showEditor, currentProject, changed, notify } from "./editor-utils.js";

const base = {
  osName:"NEX OS", version:"1.0.0", deviceName:"NEX One",
  wallpaper:"#211b3a", accent:"#a78bfa", textColor:"#ffffff",
  font:"Arial", clock:true, statusBar:true, dock:true,
  apps:[
    {id:"settings",name:"Instellingen",icon:"⚙️",color:"#c4b5fd",action:"screen",description:"Pas je apparaatinstellingen aan.",visible:true},
    {id:"files",name:"Bestanden",icon:"📁",color:"#fbbf24",action:"message",description:"Je bestanden verschijnen hier.",visible:true},
    {id:"camera",name:"Camera",icon:"📷",color:"#94a3b8",action:"message",description:"Camera-app",visible:true},
    {id:"gallery",name:"Galerij",icon:"🖼️",color:"#f9a8d4",action:"message",description:"Je foto's verschijnen hier.",visible:true},
    {id:"browser",name:"Browser",icon:"🌐",color:"#7dd3fc",action:"url",description:"https://example.com",visible:true},
    {id:"messages",name:"Berichten",icon:"💬",color:"#86efac",action:"message",description:"Welkom bij Berichten.",visible:true}
  ],
  lockTitle:"Welkom", lockSubtitle:"Veeg omhoog om te ontgrendelen",
  homeTitle:"Mijn startscherm", widgets:[]
};
const icons=["📱","⚙️","📁","🌐","🎵","🎮","📝","📷","🖼️","💬","📅","🧮","🗺️","☀️","🔋","⭐"];
const esc=s=>String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");

export function render(container){
  const saved=currentProject()?.data?.osConfig||{};
  const data={...base,...saved,apps:Array.isArray(saved.apps)?saved.apps.map((a,i)=>typeof a==="string"?{id:"legacy-"+i,name:a,icon:icons[i%icons.length],color:"#c4b5fd",action:"message",description:a,visible:true}:({...a,visible:a.visible!==false})):base.apps.map(a=>({...a}))};
  let selected=data.apps[0]?.id||null, mode="design", dragged=null;
  const persist=()=>changed({osConfig:data});
  showEditor(container,"OS Studio","Bouw je eigen besturingssysteem. Ontwerp het startscherm, maak apps en pas onderdelen aan.",`
    <div class="os-builder">
      <header class="os-toolbar">
        <div><strong>${esc(data.osName)}</strong><small>OS BUILDER</small></div>
        <div class="os-toolbar-actions">
          <button type="button" class="os-mode active" data-mode="design">Ontwerpen</button>
          <button type="button" class="os-mode" data-mode="test">Testen</button>
          <button type="button" class="primary-button" id="os-save">Opslaan</button>
        </div>
      </header>
      <div class="os-builder-grid">
        <aside class="os-toolbox">
          <h3>Onderdelen</h3>
          <button type="button" id="os-add-app" class="os-add">＋ App maken</button>
          <button type="button" id="os-add-widget" class="os-tool">▦ Widget toevoegen</button>
          <button type="button" id="os-home-settings" class="os-tool">⌂ Startscherm</button>
          <button type="button" id="os-lock-settings" class="os-tool">▣ Vergrendelscherm</button>
          <button type="button" id="os-system-settings" class="os-tool">⚙ OS-instellingen</button>
          <h3>Mijn apps <span id="os-app-count"></span></h3>
          <div id="os-app-list" class="os-app-list"></div>
          <p class="os-hint">Sleep apps in het voorbeeld naar een andere plek.</p>
        </aside>
        <section class="os-canvas-area">
          <div class="os-canvas-heading"><span>LIVE VOORBEELD</span><span id="os-preview-label">STARTSCHERM</span></div>
          <div class="os-phone-frame">
            <div class="os-phone" id="os-phone">
              <div class="os-statusbar" id="os-statusbar"><span>9:41</span><span>● ● ▰</span></div>
              <div class="os-lock-screen" id="os-lock-screen">
                <div class="os-lock-clock">9:41</div><h2 id="os-lock-title"></h2><p id="os-lock-subtitle"></p>
                <button type="button" id="os-unlock">Ontgrendelen ↑</button>
              </div>
              <div class="os-home-screen" id="os-home-screen">
                <h2 id="os-home-title"></h2>
                <div class="os-widget-zone" id="os-widget-zone"></div>
                <div class="os-home-apps" id="os-home-apps"></div>
                <div class="os-dock" id="os-dock"></div>
              </div>
              <div class="os-running-app" id="os-running-app" hidden>
                <button type="button" id="os-back">← Terug</button><div id="os-running-content"></div>
              </div>
            </div>
          </div>
          <p class="os-canvas-note">Dit is een interactieve simulatie van je OS, geen installeerbare firmware.</p>
        </section>
        <aside class="os-inspector" id="os-inspector">
          <h3>Eigenschappen</h3><div id="os-properties"></div>
        </aside>
      </div>
    </div>`);

  const q=s=>container.querySelector(s);
  const props=q("#os-properties");
  const field=(label,id,value,type="text")=>`<label class="os-field">${label}<input id="${id}" type="${type}" value="${esc(value)}"></label>`;
  const select=(label,id,value,opts)=>`<label class="os-field">${label}<select id="${id}">${opts.map(v=>`<option ${v===value?"selected":""}>${esc(v)}</option>`).join("")}</select></label>`;
  function appById(id){return data.apps.find(a=>a.id===id);}
  function renderList(){
    q("#os-app-count").textContent=String(data.apps.length);
    q("#os-app-list").innerHTML=data.apps.map(a=>`<button type="button" class="os-app-row ${a.id===selected?"selected":""}" data-select-app="${esc(a.id)}"><span>${esc(a.icon)}</span><span>${esc(a.name)}</span><small>›</small></button>`).join("");
  }
  function renderPhone(){
    const phone=q("#os-phone");phone.style.setProperty("--os-wallpaper",data.wallpaper);phone.style.setProperty("--os-accent",data.accent);phone.style.setProperty("--os-text",data.textColor);phone.style.fontFamily=data.font;
    q("#os-statusbar").hidden=!data.statusBar;q("#os-home-title").textContent=data.homeTitle;
    q("#os-lock-title").textContent=data.lockTitle;q("#os-lock-subtitle").textContent=data.lockSubtitle;
    q("#os-lock-screen").hidden=true;q("#os-running-app").hidden=true;q("#os-home-screen").hidden=false;
    const visible=data.apps.filter(a=>a.visible!==false);
    q("#os-home-apps").innerHTML=visible.map(a=>appMarkup(a)).join("");
    q("#os-dock").hidden=!data.dock;
    q("#os-dock").innerHTML=visible.slice(0,4).map(a=>appMarkup(a,true)).join("");
    q("#os-widget-zone").innerHTML=data.widgets.map((w,i)=>`<div class="os-widget" data-widget-index="${i}">${esc(w.text)}</div>`).join("");
    renderList();
    q("#os-preview-label").textContent=mode==="test"?"TESTMODUS":"STARTSCHERM";
  }
  function appMarkup(a,dock=false){return `<button type="button" class="os-icon-item ${a.id===selected?"chosen":""}" data-open-app="${esc(a.id)}" draggable="true" data-drag-app="${esc(a.id)}"><span class="os-app-icon" style="--app-color:${esc(a.color||"#c4b5fd")}">${esc(a.icon)}</span><small>${esc(a.name)}</small></button>`;}
  function showApp(a){
    if(mode!=="test"){selected=a.id;renderList();renderProperties();return;}
    q("#os-home-screen").hidden=true;q("#os-running-app").hidden=false;
    q("#os-running-content").innerHTML=`<div class="os-app-open-icon">${esc(a.icon)}</div><h2>${esc(a.name)}</h2><p>${esc(a.description||"Welkom in "+a.name)}</p>${a.action==="url"?`<p>Link: ${esc(a.description)}</p>`:""}`;
  }
  function renderProperties(){
    const a=appById(selected);
    if(!a){props.innerHTML=`<p class="os-empty">Selecteer een app of onderdeel om de eigenschappen te wijzigen.</p>`;return;}
    props.innerHTML=`<h4>App aanpassen</h4>${field("Naam","os-prop-name",a.name)}${field("Icoon (emoji of teken)","os-prop-icon",a.icon)}${field("Achtergrondkleur","os-prop-color",a.color,"color")}${select("Wat gebeurt er bij openen?","os-prop-action",a.action||"message",["message","screen","url"])}<label class="os-field">Inhoud / beschrijving<textarea id="os-prop-description" rows="4">${esc(a.description||"")}</textarea></label><label class="os-check"><input id="os-prop-visible" type="checkbox" ${a.visible!==false?"checked":""}> Tonen op startscherm</label><button type="button" class="os-danger" id="os-delete-app">App verwijderen</button>`;
  }
  function showGlobal(kind){
    selected=null;renderList();
    if(kind==="home")props.innerHTML=`<h4>Startscherm</h4>${field("Titel","os-home-title-input",data.homeTitle)}${field("Achtergrondkleur","os-bg",data.wallpaper,"color")}${field("Accentkleur","os-accent-input",data.accent,"color")}${field("Tekstkleur","os-text-input",data.textColor,"color")}${select("Lettertype","os-font",data.font,["Arial","Verdana","Georgia","monospace","system-ui"])}<label class="os-check"><input id="os-clock" type="checkbox" ${data.clock?"checked":""}> Klok tonen</label><label class="os-check"><input id="os-dock-toggle" type="checkbox" ${data.dock?"checked":""}> Dock tonen</label>`;
    if(kind==="lock")props.innerHTML=`<h4>Vergrendelscherm</h4>${field("Titel","os-lock-title-input",data.lockTitle)}${field("Ondertitel","os-lock-sub-input",data.lockSubtitle)}${field("Achtergrondkleur","os-bg",data.wallpaper,"color")}`;
    if(kind==="system")props.innerHTML=`<h4>OS-instellingen</h4>${field("Naam besturingssysteem","os-name",data.osName)}${field("Apparaatnaam","os-device",data.deviceName)}${field("Versie","os-version",data.version)}${field("Accentkleur","os-accent-input",data.accent,"color")}<label class="os-check"><input id="os-status-toggle" type="checkbox" ${data.statusBar?"checked":""}> Statusbalk tonen</label>`;
    bindGlobal();
  }
  function bindGlobal(){
    const bind=(id,fn,event="input")=>q("#"+id)?.addEventListener(event,e=>{fn(e.target);renderPhone();});
    bind("os-home-title-input",e=>data.homeTitle=e.value);bind("os-bg",e=>data.wallpaper=e.value);bind("os-accent-input",e=>data.accent=e.value);bind("os-text-input",e=>data.textColor=e.value);bind("os-font",e=>data.font=e.value,"change");bind("os-lock-title-input",e=>data.lockTitle=e.value);bind("os-lock-sub-input",e=>data.lockSubtitle=e.value);bind("os-name",e=>data.osName=e.value);bind("os-device",e=>data.deviceName=e.value);bind("os-version",e=>data.version=e.value);bind("os-clock",e=>data.clock=e.checked,"change");bind("os-dock-toggle",e=>data.dock=e.checked,"change");bind("os-status-toggle",e=>data.statusBar=e.checked,"change");
  }
  function bindApp(){
    const a=appById(selected);if(!a)return;
    const bind=(id,key,event="input")=>q("#"+id)?.addEventListener(event,e=>{a[key]=event==="change"?e.target.value:e.target.value;renderPhone();});
    bind("os-prop-name","name");bind("os-prop-icon","icon");bind("os-prop-color","color","change");bind("os-prop-action","action","change");
    q("#os-prop-description")?.addEventListener("input",e=>{a.description=e.target.value;});
    q("#os-prop-visible")?.addEventListener("change",e=>{a.visible=e.target.checked;renderPhone();});
    q("#os-delete-app")?.addEventListener("click",()=>{data.apps=data.apps.filter(x=>x.id!==selected);selected=data.apps[0]?.id||null;renderPhone();renderProperties();});
  }
  q("#os-add-app").addEventListener("click",()=>{
    const a={id:crypto.randomUUID(),name:"Nieuwe app",icon:"✨",color:"#c4b5fd",action:"message",description:"Mijn eigen app",visible:true};
    data.apps.push(a);selected=a.id;mode="design";renderPhone();renderProperties();bindApp();
  });
  q("#os-add-widget").addEventListener("click",()=>{data.widgets.push({text:"Mijn widget"});renderPhone();showGlobal("home");});
  q("#os-home-settings").addEventListener("click",()=>showGlobal("home"));
  q("#os-lock-settings").addEventListener("click",()=>showGlobal("lock"));
  q("#os-system-settings").addEventListener("click",()=>showGlobal("system"));
  q("#os-app-list").addEventListener("click",e=>{const b=e.target.closest("[data-select-app]");if(!b)return;selected=b.dataset.selectApp;renderList();renderProperties();bindApp();});
  q("#os-home-apps").addEventListener("click",e=>{const b=e.target.closest("[data-open-app]");if(b)showApp(appById(b.dataset.openApp));});
  q("#os-dock").addEventListener("click",e=>{const b=e.target.closest("[data-open-app]");if(b)showApp(appById(b.dataset.openApp));});
  q("#os-phone").addEventListener("dragstart",e=>{const b=e.target.closest("[data-drag-app]");if(!b)return;dragged=b.dataset.dragApp;e.dataTransfer.setData("text/plain",dragged);e.dataTransfer.effectAllowed="move";});
  q("#os-home-apps").addEventListener("dragover",e=>e.preventDefault());
  q("#os-home-apps").addEventListener("drop",e=>{e.preventDefault();const target=e.target.closest("[data-drag-app]");const id=e.dataTransfer.getData("text/plain")||dragged;if(!id)return;const from=data.apps.findIndex(a=>a.id===id),to=target?data.apps.findIndex(a=>a.id===target.dataset.dragApp):data.apps.length-1;if(from<0||to<0)return;const [moved]=data.apps.splice(from,1);data.apps.splice(Math.min(to,data.apps.length),0,moved);renderPhone();});
  q("#os-back").addEventListener("click",()=>{q("#os-running-app").hidden=true;q("#os-home-screen").hidden=false;});
  q("#os-unlock").addEventListener("click",()=>{q("#os-lock-screen").hidden=true;q("#os-home-screen").hidden=false;});
  container.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>{mode=b.dataset.mode;container.querySelectorAll("[data-mode]").forEach(x=>x.classList.toggle("active",x===b));renderPhone();if(mode==="test"){q("#os-lock-screen").hidden=false;q("#os-home-screen").hidden=true;}else{q("#os-lock-screen").hidden=true;q("#os-home-screen").hidden=false;}}));
  q("#os-save").addEventListener("click",()=>{persist();notify("Je OS-ontwerp is opgeslagen in je project.");});
  renderPhone();renderProperties();bindApp();
}
