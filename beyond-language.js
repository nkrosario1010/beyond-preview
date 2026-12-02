/* Language navigation with same-topic routing wherever a Spanish counterpart exists. */
(()=>{"use strict";
const pairs={"family-advocacy.html":"defensa-familiar.html","intake-path.html":"primeros-pasos.html","our-clinical-approach.html":"enfoque-clinico.html","family-events.html":"eventos-familiares.html","family-updates.html":"actualizaciones-familiares.html","index.html":"es.html","our-story.html":"historia.html","family-first-step.html":"comenzar.html","insurance.html":"seguros.html","contact.html":"contacto-es.html"};
const reverse=Object.fromEntries(Object.entries(pairs).map(([en,es])=>[es,en]));
const current=location.pathname.split("/").pop()||"index.html",spanish=(document.documentElement.lang||"").toLowerCase().startsWith("es");
const english=reverse[current]|| (spanish?"index.html":current);
const spanishPage=pairs[current]||(spanish?current:"es.html");
const style=document.createElement("style");
style.textContent='.beyond-lang-switch{position:fixed;right:14px;top:max(8px,env(safe-area-inset-top));z-index:99999;background:#fbf8f1;border:1px solid #a3b29d;border-radius:99px;display:flex;gap:3px;padding:4px;box-shadow:0 2px 13px #14274425;font:700 12px Nunito,Arial,sans-serif}.beyond-lang-switch a{display:block;padding:8px 10px;color:#203b48;text-decoration:none;border-radius:30px}.beyond-lang-switch a[aria-current="page"]{background:#355844;color:#fff}.beyond-lang-switch a:focus-visible{outline:3px solid #8868a0;outline-offset:2px}@media(max-width:700px){.beyond-lang-switch{top:max(6px,env(safe-area-inset-top));right:8px}.beyond-lang-switch a{padding:6px 8px}}';
document.head.append(style);
const n=document.createElement("nav");n.className="beyond-lang-switch";n.setAttribute("aria-label",spanish?"Seleccionar idioma":"Choose language");
const en=document.createElement("a");en.href=english;en.lang="en";en.textContent="EN";
const es=document.createElement("a");es.href=spanishPage;es.lang="es";es.textContent="Español";
(spanish?es:en).setAttribute("aria-current","page");n.append(en,es);document.body.append(n);
})();