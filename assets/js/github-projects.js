"use strict";
(function(){
 const allowed=new Set(["binesh-os","lettervault","opentv","climora","navic-gps-bridge","parking-management","id-card-generator","noop","universal-scanner","windows-ai-agent"]);
 const ttl=86400000, pending=new Map();
 let blockedUntil=0;
 async function request(url,optional=false){
  if(Date.now()<blockedUntil)throw Error("rate limited");
  const res=await fetch(url,{credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(10000)});
  if(res.status===403||res.status===429){blockedUntil=Date.now()+3600000;throw Error("rate limited");}
  if(optional&&res.status===404)return null;
  if(!res.ok)throw Error("unavailable");
  return res.json();
 }
 async function load(repo){
  const key="bnsh-github-v1:"+repo;
  let cached;
  try{cached=JSON.parse(localStorage.getItem(key));}catch{}
  if(cached&&Date.now()-cached.time<ttl)return cached;
  try{
   const base="https://api.github.com/repos/binesheb/"+repo;
   const info=await request(base);
   const release=await request(base+"/releases/latest",true);
   const result={time:Date.now(),stars:info.stargazers_count,forks:info.forks_count,updated:info.updated_at,archived:info.archived,release:release?release.tag_name:null};
   try{localStorage.setItem(key,JSON.stringify(result));}catch{}
   return result;
  }catch{return cached||null;}
 }
 function render(el,d){
  if(!d||!Number.isFinite(d.stars)||!Number.isFinite(d.forks))return;
  const date=new Date(d.updated);
  const parts=["Stars: "+d.stars,"Forks: "+d.forks,"Latest release: "+(typeof d.release==="string"?d.release:"No stable release published")];
  if(!Number.isNaN(date.getTime()))parts.push("Repository updated: "+date.toISOString().slice(0,10));
  if(d.archived===true)parts.push("Archived");
  if(Date.now()-d.time>=ttl)parts.push("Cached data");
  el.textContent=parts.join(" · ");el.hidden=false;
 }
 const nodes=[...document.querySelectorAll("[data-github-repo]")];
 async function activate(el){const repo=el.dataset.githubRepo;if(!allowed.has(repo))return;if(!pending.has(repo))pending.set(repo,load(repo));render(el,await pending.get(repo));}
 if("IntersectionObserver" in window){
 const actual=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){actual.unobserve(e.target);for(const el of nodes)if(el.parentElement===e.target)activate(el);}},{rootMargin:"100px"});
 for(const el of nodes)actual.observe(el.parentElement);
 }else for(const el of nodes)activate(el);
})();