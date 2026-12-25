const pages = {
  os: () => import('../editors/os-studio.js'),
  home: () => import("../ui/pages/home.js"),
  specifications: () => import("../editors/specifications.js"),
  electronics: () => import("../editors/electronics.js"),
  pcb: () => import("../editors/pcb-editor.js"),
  case: () => import("../editors/case-editor.js"),
  display: () => import("../editors/display-editor.js"),
  assembly: () => import("../editors/assembly.js"),
  accessories: () => import("../editors/accessories.js"),
  "3d": () => import("../editors/3d-editor.js")
};

export async function renderPage(name) {
  const loader = pages[name] || pages.home;
  const module = await loader();
  const render = module.render || module.mount || module.default?.render;
  if (render) await render(document.querySelector("#workspace"));
}
