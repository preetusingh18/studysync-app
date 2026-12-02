const $ = id => document.getElementById(id);
const esc = s => String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const DB = {
  get(k, d){ try{ const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; }catch(e){ return d; } },
  set(k, v){ localStorage.setItem(k, JSON.stringify(v)); }
};
function today(){
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");
}
function logStudy(min, subject){
  const log = DB.get("studyLog", []);
  log.push({date: today(), min: Math.round(min), subject: subject || "General"});
  DB.set("studyLog", log);
}
function toast(msg){
  let t = $("toast");
  if(!t){ t = document.createElement("div"); t.id = "toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 1800);
}
function buildNav(active){
  const items = [["dashboard.html","🏠","Home"],["planner.html","✅","Plan"],["timer.html","⏱️","Focus"],["flashcards.html","🃏","Cards"],["mynotes.html","📒","Notes"],["stats.html","📊","Stats"]];
  const n = $("nav");
  if(!n) return;
  n.className = "nav";
  n.innerHTML = items.map(i => '<a href="' + i[0] + '" class="' + (i[0].startsWith(active) ? "on" : "") + '"><span>' + i[1] + '</span>' + i[2] + '</a>').join("");
  const net = $("net");
  if(net){
    const upd = () => net.textContent = navigator.onLine ? "🟢 Online" : "🔴 Offline mode";
    upd(); addEventListener("online", upd); addEventListener("offline", upd);
  }
}
if("serviceWorker" in navigator){
  addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
