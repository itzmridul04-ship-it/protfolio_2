let D;
const RM="(prefers-reduced-motion: reduce)";
const $=(s,r=document)=>r.querySelector(s);
const h=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const add=(p,...k)=>{k.flat().forEach(n=>n&&p.append(n));return p};
const safe=u=>/^(https:\/\/|\/images\/)/.test(u||"")?u:"";
const chips=(a,c)=>a.map(t=>h("span","chip "+(c||""),t));
const link=(txt,url,c)=>{const a=h("a",c||"",txt);a.href=url;if(url[0]!=="m"){a.target="_blank";a.rel="noopener"}return a};
const SEC=[["about","About"],["skills","Skills"],["projects","Projects"],["articles","Articles"],["gallery","Gallery"],["certs","Certificates"],["testimonials","Testimonials"],["education","Education"],["open","Open to"],["contact","Contact"]];
const LST=["projects","articles","gallery","certs","testimonials"];
const vis=id=>D.show[id]&&(!LST.includes(id)||(D[id]||[]).some(x=>!x.hidden));
const FLOW='<svg viewBox="0 0 400 230" role="img" aria-label="Automation workflow: an incoming message goes through an AI step and gets a reply"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#2f7bff"/><stop offset="1" stop-color="#6fa3ff"/></linearGradient></defs><g fill="none" stroke="url(#g)" stroke-width="2.5" class="pulse"><path d="M110 60C160 60 160 115 200 115"/><path d="M110 170C160 170 160 115 200 115"/><path d="M270 115H300"/></g><g fill="#0e1a36" stroke="#2f7bff" stroke-width="1.5"><rect x="20" y="35" width="90" height="50" rx="10"/><rect x="20" y="145" width="90" height="50" rx="10"/><rect x="200" y="85" width="70" height="60" rx="12" stroke-width="2.5"/><rect x="300" y="85" width="80" height="60" rx="12"/></g><g fill="#e8eefc" font-family="Sora,sans-serif" font-size="13" text-anchor="middle"><text x="65" y="65">New email</text><text x="65" y="175">Form entry</text><text x="235" y="120" fill="#6fa3ff">AI</text><text x="340" y="120">Reply</text></g></svg>';
let tm,io;
function typing(el){clearTimeout(tm);const R=D.profile.roles.filter(Boolean);if(!R.length)return;
 if(matchMedia(RM).matches){el.textContent=R.join(" · ");return}
 let r=0,i=0,d=0;(function k(){const w=R[r%R.length];el.textContent=w.slice(0,i);
  if(!d&&i>=w.length){d=1;tm=setTimeout(k,1400);return}
  if(d&&i<=0){d=0;r++}i+=d?-1:1;tm=setTimeout(k,d?45:85)})()}
function sec(id,title,body){const s=h("section");s.id=id;const w=h("div","wrap");add(w,h("h2","",title),body);s.append(w);return s}
function render(){
 const app=$("#app"),P=D.profile,C=D.contact;app.replaceChildren();
 if(D.seo){if(D.seo.title)document.title=D.seo.title;const m=document.querySelector('meta[name=description]');if(m&&D.seo.desc)m.content=D.seo.desc;}
 /* header */
 const hd=h("header"),nv=h("nav");nv.setAttribute("aria-label","Main");const hw=h("div","wrap");
 const lg=h("a","logo",P.nick||P.name);lg.href="#top";lg.append(h("span","","."));
 const mb=h("button","","Menu");mb.id="menu";mb.setAttribute("aria-expanded","false");
 const ul=h("ul","links");
 SEC.filter(s=>vis(s[0])).forEach(s=>{const li=h("li");li.append(link(s[1],"#"+s[0]));li.firstChild.removeAttribute("target");ul.append(li)});
 mb.onclick=()=>{mb.setAttribute("aria-expanded",ul.classList.toggle("open"))};
 ul.onclick=e=>{if(e.target.tagName==="A"){ul.classList.remove("open");mb.setAttribute("aria-expanded","false")}};
 add(nv,lg,mb,ul);hw.append(nv);hd.append(hw);
 /* hero */
 const main=h("main");main.id="top";const hs=h("section","hero"),hwr=h("div","wrap"),L=h("div");
 if(D.show.availability&&P.availability){const b=h("span","badge");add(b,h("span","dot"),h("span","",P.availability));L.append(b)}
 const tp=h("div","typed");tp.setAttribute("aria-label",P.roles.join(", "));
 add(L,h("h1","",P.name+(P.nick?" ("+P.nick+")":"")),tp,h("p","",P.intro));
 const bt=h("div","btns");add(bt,link("View Projects","#projects","btn main"),link("Contact Me","#contact","btn"));
 bt.querySelectorAll("a").forEach(a=>a.removeAttribute("target"));
 if(safe(C.cv))bt.append(link("Download CV",C.cv,"btn"));
 L.append(bt);
 if(D.show.learning&&D.learning.length){const r=h("div","row");add(r,h("span","muted","Currently learning:"),chips(D.learning,"blue"));L.append(r)}
 let R;if(safe(P.photo)){R=h("img","photo");R.src=P.photo;R.alt="Portrait of "+P.name}else{R=h("div","flow");R.innerHTML=FLOW;R.append(h("p","cap","An automation idea: incoming messages go through an AI step and get a reply."))}
 add(hwr,L,R);hs.append(hwr);main.append(hs);
 /* sections */
 if(vis("about")){const w=h("div");add(w,h("p","",P.about),(()=>{const t=h("div","tags");t.append(...chips(P.facts));return t})());main.append(sec("about","About",w))}
 if(vis("skills")){const g=h("div","grid");D.skills.forEach(s=>{const c=h("div","card"),t=h("div","tags");t.append(...chips(s.items));add(c,h("h3","",s.title),t);g.append(c)});main.append(sec("skills","Skills",g))}
 if(vis("projects")){const g=h("div","grid");D.projects.filter(p=>!p.hidden).forEach(p=>{const c=h("article","card");
  if(safe(p.image)){const i=h("img");i.src=p.image;i.alt=p.title;i.loading="lazy";c.append(i)}
  add(c,p.status&&h("span","status",p.status),h("h3","",p.title),p.text&&h("p","muted",p.text));
  if(p.features.length){const u=h("ul","f");p.features.forEach(f=>u.append(h("li","",f)));c.append(u)}
  if(p.tech.length){const t=h("div","tags");t.append(...chips(p.tech,"blue"));c.append(t)}
  const r=h("div","tags");if(safe(p.demo))r.append(link("Live demo",p.demo));if(safe(p.code))r.append(link("Source code",p.code));if(r.children.length)c.append(r);g.append(c)});
  main.append(sec("projects","Projects",g))}
 if(vis("articles")){const g=h("div","grid");D.articles.filter(a=>!a.hidden).forEach(a=>{const c=h("article","card");
  if(safe(a.image)){const i=h("img");i.src=a.image;i.alt=a.title;i.loading="lazy";c.append(i)}
  const d=h("details");d.append(h("summary","","Read article"));a.text.split("\n").filter(Boolean).forEach(x=>d.append(h("p","muted",x)));
  add(c,a.date&&h("p","muted",a.date),h("h3","",a.title),d);g.append(c)});main.append(sec("articles","Articles",g))}
 if(vis("gallery")){const g=h("div","grid");D.gallery.filter(x=>!x.hidden).forEach(x=>{const c=h("figure","card");c.style.margin="0";if(safe(x.image)){const i=h("img");i.src=x.image;i.alt=x.caption||"Photo";i.loading="lazy";c.append(i)}add(c,x.caption&&h("p","muted",x.caption));g.append(c)});main.append(sec("gallery","Gallery",g))}
 if(vis("certs")){const g=h("div","grid");D.certs.filter(x=>!x.hidden).forEach(x=>{const c=h("div","card");if(safe(x.image)){const i=h("img");i.src=x.image;i.alt=x.title;i.loading="lazy";c.append(i)}add(c,h("h3","",x.title),h("p","muted",[x.issuer,x.date].filter(Boolean).join(" · ")),safe(x.link)&&link("View certificate",x.link));g.append(c)});main.append(sec("certs","Certificates",g))}
 if(vis("testimonials")){const g=h("div","grid");D.testimonials.filter(x=>!x.hidden).forEach(x=>{const c=h("div","card");add(c,h("p","","“"+x.text+"”"),h("strong","",x.name),x.role&&h("p","muted",x.role));g.append(c)});main.append(sec("testimonials","Testimonials",g))}
 if(vis("education")){const g=h("div","grid"),E=D.education,c1=h("div","card"),c2=h("div","card"),c3=h("div","card"),u=h("ul","f");
  D.goals.forEach(x=>u.append(h("li","",x)));
  add(c1,h("h3","",E.degree),h("p","muted",E.school));add(c2,h("h3","","Learning goals"),u);add(c3,h("h3","","Next step"),h("p","muted",D.startup));
  add(g,c1,c2,c3);main.append(sec("education","Education and goals",g))}
 if(vis("open")){const g=h("div","grid");D.open.forEach(o=>{const c=h("div","card");add(c,h("h3","",o.t),h("p","muted",o.d));g.append(c)});main.append(sec("open","What I’m open to",g))}
 if(vis("contact")){const b=h("div","cbox"),r=h("div","btns"),s=h("div","btns");
  let pe;if(C.showEmail&&C.email){r.append(link("Email me","https://mail.google.com/mail/?view=cm&fs=1&to="+encodeURIComponent(C.email),"btn main"));const cp=h("button","btn","Copy email");cp.onclick=async()=>{try{await navigator.clipboard.writeText(C.email);cp.textContent="Copied!"}catch(e){cp.textContent=C.email}};r.append(cp);pe=h("p","muted");pe.append(link(C.email,"mailto:"+C.email))}
  if(C.showWa&&C.whatsapp)r.append(link("Message on WhatsApp","https://wa.me/"+C.whatsapp.replace(/\D/g,""),"btn"));
  Object.entries(C.links).forEach(([n,u])=>{if(safe(u))s.append(link(n,u,"btn"))});
  add(b,h("h2","","Let’s work together"),h("p","muted","I’m looking for freelance work and internships."),r,pe,s,C.location&&h("p","muted",C.location));
  const w=h("section");w.id="contact";const x=h("div","wrap");x.append(b);w.append(x);main.append(w)}
 const f=h("footer"),fw=h("div","wrap","© "+new Date().getFullYear()+" "+P.name);f.append(fw);
 add(app,hd,main,f);typing(tp);
 io&&io.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.querySelectorAll(".links a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
 document.querySelectorAll("main section[id]").forEach(s=>io.observe(s));
}
fetch("content/site.json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{D=d;render()}).catch(()=>{document.getElementById("app").textContent="Could not load content/site.json"});
