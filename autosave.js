export function registerAutosave(callback, delay = 400) {
  let timer;
  window.addEventListener("nex:projectchange", () => {
    clearTimeout(timer);
    timer = setTimeout(callback, delay);
  });
}
