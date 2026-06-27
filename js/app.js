import{store}from'./storage.js';import{initAnimations}from'./animations.js';import{shell,dashboard,meals,analytics,workout,coach,profile,settings}from'./ui.js';
const routes={index:dashboard,dashboard,meals,analytics,workout,coach,profile,settings};
const page=document.body.dataset.page||location.pathname.split('/').pop().replace('.html','')||'dashboard';
document.documentElement.dataset.theme=store.theme;document.body.dataset.theme=store.theme;
document.getElementById('app').innerHTML=shell((routes[page]||dashboard)(),page);
document.getElementById('themeToggle')?.addEventListener('click',()=>{store.theme=store.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=store.theme;document.body.dataset.theme=store.theme});
initAnimations();
