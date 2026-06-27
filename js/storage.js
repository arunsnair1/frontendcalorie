export const store={get theme(){return localStorage.getItem('fusion-theme')||'light'},set theme(v){localStorage.setItem('fusion-theme',v)}};
