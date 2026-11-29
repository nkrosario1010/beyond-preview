/* Bilingual navigation for the Beyond public preview. English pages remain English; Spanish goes to the curated Spanish family hub. */
(()=>{
"use strict";
const spanish=location.pathname.endsWith("/es.html"),style=document.createElement("style");
style.textContent='.beyond-lang-switch{position:fixed;right:14px;top:max(8px,env(safe-area-inset-top));z-index:99999;background:#fbf8f1;border:1px solid #a3b29d;border-radius:99px;display:flex;gap:3px;padding:4px;box-shadow:0 2px 13px #14274425;font:700 12px Nunito,Arial,sans-serif}.beyond-lang-switch a{display:block;padding:8px 10px;color:#203b48;text-decoration:none;border-radius:30px}.beyond-lang-switch a[aria-current="page"]{background:#355844;color:#fff}.beyond-lang-switch a:focus-visible{outline:3px solid #8868a0;outline-offset:2px}@media(max-width:700px){.beyond-lang-switch{top:max(6px,env(safe-area-inset-top));right:8px}.beyond-lang-switch a{padding:6px 8px}}';
document.head.append(style);
const nav=document.createElement("nav");nav.className="beyond-lang-switch";nav.setAttribute("aria-label",spanish?"Idioma":"Language");nav.innerHTML='<a href="index.html" lang="en">EN</a><a href="es.html" lang="es">Español</a>';
nav.querySelector(spanish?'a[lang="es"]':'a[lang="en"]').setAttribute("aria-current","page");document.body.append(nav);
})();