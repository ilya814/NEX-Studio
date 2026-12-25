let state = { currentPage: "home", selectedComponent: null };
export const getState = () => state;
export const setState = patch => { state = { ...state, ...patch }; return state; };
