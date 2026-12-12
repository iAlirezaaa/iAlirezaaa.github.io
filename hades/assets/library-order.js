/* HADES / library order — native controls, no dependencies. */
(()=>{
"use strict";
const fa=document.documentElement.lang==="fa";
const digits=new Intl.NumberFormat(fa?"fa-IR":"en",{useGrouping:false});
const normalize=s=>String(s||"").normalize("NFKC").replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[\u064b-\u065f\u0670\u0640]/g,"").replace(/[۰-۹٠-٩]/g,d=>String(d.charCodeAt(0)-(d.charCodeAt(0)>=0x6f0?0x6f0:0x660))).replace(/[\u200c\u200d]/g," ").replace(/\s+/g," ").toLocaleLowerCase().trim();
const matchesQuery=(text,compact,q)=>!q||text.includes(q)||compact.includes(q.replace(/\s+/g,""))||q.split(" ").every(term=>text.includes(term)||compact.includes(term));
const grid=document.querySelector("[data-hades-gallery]");
let revealCard=null;
if(grid){
const cards=Array.from(grid.querySelectorAll("[data-gallery-card]"));
const search=document.getElementById("hades-study-search"),category=document.getElementById("hades-study-category"),count=document.getElementById("hades-study-count"),more=document.getElementById("hades-study-more"),empty=document.getElementById("hades-study-empty"),tools=document.querySelector(".hades-gallery-tools");
if(search&&category&&count&&more&&empty&&tools){
let limit=12;const step=12;
const index=cards.map(card=>{const text=normalize(card.textContent+" "+(card.dataset.searchAliases||"")+" "+Array.from(card.querySelectorAll("img")).map(i=>i.alt||"").join(" "));return {card,text,compact:text.replace(/\s+/g,""),category:card.dataset.category};});
const update=()=>{const q=normalize(search.value),cat=category.value;const matches=index.filter(x=>(cat==="all"||x.category===cat)&&matchesQuery(x.text,x.compact,q));const visible=new Set(matches.slice(0,limit).map(x=>x.card));cards.forEach(c=>c.hidden=!visible.has(c));const status=fa?digits.format(visible.size)+" از "+digits.format(matches.length)+" اثر":digits.format(visible.size)+" of "+digits.format(matches.length)+" studies";if(count.textContent!==status)count.textContent=status;empty.hidden=matches.length!==0;more.hidden=matches.length<=limit;reset.hidden=!q&&cat==="all";};
const reset=document.createElement("button");reset.type="button";reset.id="hades-study-reset";reset.className="hades-more hades-filter-reset";reset.hidden=true;reset.textContent=fa?"پاک کردن فیلترها":"Clear filters";tools.append(reset);reset.addEventListener("click",()=>{search.value="";category.value="all";limit=step;update();search.focus();});
if(!grid.id)grid.id="hades-gallery-results";[search,category,more,reset].forEach(control=>control.setAttribute("aria-controls",grid.id));
tools.hidden=false;search.addEventListener("input",()=>{limit=step;update()});search.addEventListener("keydown",e=>{if(e.key==="Escape"&&search.value){e.preventDefault();search.value="";limit=step;update();}});category.addEventListener("change",()=>{limit=step;update()});
more.addEventListener("click",()=>{const old=cards.filter(c=>!c.hidden).length;limit+=step;update();const next=cards.filter(c=>!c.hidden)[old];if(next){next.setAttribute("tabindex","-1");next.focus({preventScroll:true});next.scrollIntoView({block:"start"});}});
revealCard=target=>{const card=target.closest("[data-gallery-card]");if(!card||!grid.contains(card)||!card.hidden)return;search.value="";category.value="all";limit=Math.max(step,cards.indexOf(card)+1);update();};update();
}}
function revealHash(){if(!location.hash)return;let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return}const target=document.getElementById(id);if(!target)return;if(revealCard)revealCard(target);for(let el=target;el;el=el.parentElement){if(el.tagName==="DETAILS")el.open=true;}requestAnimationFrame(()=>target.scrollIntoView({block:"start"}));}
window.addEventListener("hashchange",revealHash);revealHash();
})();