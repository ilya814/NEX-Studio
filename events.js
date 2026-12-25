export const emit = (name, detail = {}) => window.dispatchEvent(new CustomEvent(name, { detail }));
export const listen = (name, callback) => window.addEventListener(name, callback);
