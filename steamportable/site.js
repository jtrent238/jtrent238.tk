const REPO="jtrent238/SteamPortable";
const API=`https://api.github.com/repos/${REPO}`;
const $=id=>document.getElementById(id);
const set=(id,value)=>{const el=$(id);if(el)el.textContent=value;};
const safe=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const date=value=>value?new Intl.DateTimeFormat(undefined,{year:"numeric",month:"short",day:"numeric"}).format(new Date(value)):"Date unavailable";
const bytes=value=>{if(value==null)return "Size unavailable";let n=value,u=["B","KB","MB","GB"],i=0;while(n>=1024&&i<3){n/=1024;i++;}return `${n.toFixed(i?1:0)} ${u[i]}`;};

const toggle=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav-links");
if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");});}
set("year",new Date().getFullYear());
const page=(location.pathname.split("/").pop()||"index.html").replace(".html","");
document.querySelectorAll("[data-page]").forEach(a=>{if(a.dataset.page===page)a.setAttribute("aria-current","page");});

function renderRelease(r){
 set("assets-release-title",r.name||r.tag_name||"Latest release");
 set("assets-release-description",`${r.tag_name||"Version unavailable"} · Published ${date(r.published_at)}`);
 set("release-version",r.name||r.tag_name||"Latest release");
 set("release-tag",`Version ${r.tag_name||"latest"}`);
 const link=$("release-link");if(link)link.href=r.html_url||`https://github.com/${REPO}/releases/latest`;
 set("release-date",`Published ${date(r.published_at)}`);
 const list=$("asset-list");
 if(list){const assets=Array.isArray(r.assets)?r.assets:[];list.innerHTML=assets.length?assets.map(a=>`<div class="asset-row"><div style="min-width:0"><div class="asset-name">${safe(a.name)}</div><div class="asset-meta">${bytes(a.size)} · ${Number(a.download_count||0).toLocaleString()} downloads</div></div><a class="small-link" href="${safe(a.browser_download_url)}" target="_blank" rel="noreferrer">Download ↓</a></div>`).join(""):'<div class="loading">No release assets are attached. Check GitHub for source archives.</div>';}
 set("assets-status",r.prerelease?"This is marked as a pre-release.":"Release data supplied by GitHub.");
}
function renderHistory(items){
 const history=$("history-list"),changelog=$("changelog-list");
 if(!Array.isArray(items)||!items.length){if(history)history.innerHTML='<div class="loading">No published releases found.</div>';if(changelog)changelog.innerHTML='<div class="loading">No published release notes found.</div>';return;}
 if(history)history.innerHTML=items.map(r=>`<a class="history-row" href="${safe(r.html_url)}" target="_blank" rel="noreferrer"><div><strong>${safe(r.name||r.tag_name||"Release")}</strong><span>${safe(r.tag_name||"")} · ${date(r.published_at)}</span></div><span class="small-link">Details ↗</span></a>`).join("");
 if(changelog)changelog.innerHTML=items.slice(0,6).map(r=>{const body=(r.body||"").trim();const excerpt=body?body.slice(0,240)+(body.length>240?"…":""):"No release notes provided.";return `<article class="change-item"><strong>${safe(r.name||r.tag_name||"Release")}</strong><span>${safe(r.tag_name||"")} · ${date(r.published_at)}</span><p>${safe(excerpt)}</p><a class="small-link" href="${safe(r.html_url)}" target="_blank" rel="noreferrer">Read release notes ↗</a></article>`;}).join("");
 set("gallery-version",items[0].name||items[0].tag_name||"See GitHub");
}
async function loadGitHub(){
 try{
  const [repoRes,latestRes,releasesRes]=await Promise.all([fetch(API,{headers:{Accept:"application/vnd.github+json"}}),fetch(`${API}/releases/latest`,{headers:{Accept:"application/vnd.github+json"}}),fetch(`${API}/releases?per_page=8`,{headers:{Accept:"application/vnd.github+json"}})]);
  if(repoRes.ok){const r=await repoRes.json();set("stars-count",Number(r.stargazers_count||0).toLocaleString());set("forks-count",Number(r.forks_count||0).toLocaleString());set("watchers-count",Number(r.subscribers_count||0).toLocaleString());}
  if(latestRes.ok)renderRelease(await latestRes.json());else{const l=$("asset-list");if(l)l.innerHTML='<div class="loading">Latest release unavailable. <a class="small-link" href="https://github.com/jtrent238/SteamPortable/releases">Open GitHub releases ↗</a></div>';set("assets-status",`GitHub returned ${latestRes.status}.`);}
  if(releasesRes.ok)renderHistory(await releasesRes.json());else throw new Error("Release history unavailable");
 }catch(e){
  const l=$("asset-list");if(l)l.innerHTML='<div class="loading">Could not load GitHub data. Visit the repository releases page.</div>';
  const h=$("history-list");if(h)h.innerHTML='<div class="loading">Version history unavailable. <a class="small-link" href="https://github.com/jtrent238/SteamPortable/releases">View on GitHub ↗</a></div>';
  const c=$("changelog-list");if(c)c.innerHTML='<div class="loading">Changelog unavailable. Visit GitHub for release notes.</div>';
  set("assets-status","GitHub API or network request failed.");
 }
}
if($("asset-list")||$("history-list")||$("changelog-list")||$("stars-count"))loadGitHub();