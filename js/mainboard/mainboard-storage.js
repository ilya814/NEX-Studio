const KEY="nex-mainboard-design-v1";
export function readMainboard(project){return project?.data?.mainboardConfig||null;}
export function saveMainboard(config,components,buses=[]){const snapshot={config:{...config,updatedAt:Date.now()},components:components.map(item=>({...item})),buses:buses.map(item=>({...item}))};try{localStorage.setItem(KEY,JSON.stringify(snapshot));}catch(error){console.warn("NEX Mainboard local snapshot unavailable",error);}window.dispatchEvent(new CustomEvent("nex:projectchange",{detail:{data:{mainboardConfig:snapshot.config,mainboardBuses:snapshot.buses}}}));return snapshot;}
export function loadMainboardSnapshot(){try{const raw=localStorage.getItem(KEY);return raw?JSON.parse(raw):null;}catch{return null;}}
