/* Écran de classe (vidéoprojecteur) : équipe Soleil (les dates) et équipe Lune (les chiffres du temps).
   Progression des 12 ateliers, score de chaque équipe, épreuve du Gardien, révélation finale, palmarès. */
(function(){
const G=window.GDT,R=G.rooms,SY=window.SYNC,U=window.GU,SC=window.SCENES;
const $=id=>document.getElementById(id),app=$("app"),fx=$("fx");
const ORDER=["eucl","bab","egy","inde","fibo","arch"];
const PAL="sessions/PALMARES-GDT3/list";
let CODE="";try{CODE=localStorage.getItem("gdt3-prof-code")||""}catch(e){}
let SES=null,prev=null,queue=[],showing=false;
const P=p=>`sessions/${CODE}/${p}`;
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const newCode=()=>{const a="ABCDEFGHJKMNPQRSTUVWXYZ23456789";let c="";for(let i=0;i<4;i++)c+=a[Math.floor(Math.random()*a.length)];return c};

async function boot(){
  if(SY.local)CODE="LOCAL";
  if(CODE){try{SES=await SY.get(P(""))}catch(e){SES=null}}
  if(!SES||!SES.meta||SES.meta.game!=="gdt3")return renderCreate();
  await SY.calibrate(CODE);start()}
function start(){prev=snapshot(SES);renderMain();setInterval(poll,1500);setInterval(clock,500)}

/* ---------- création ---------- */
function renderCreate(){
  app.innerHTML=`<div class="center"><div class="card create"><div class="astro"><i></i><i></i><i></i><b></b></div>
  <div class="kick">Écran de classe</div><h1>Les Gardiens du temps</h1>
  <p>Deux équipes, une seule frise : l'équipe ${U.SUN} <b>Soleil</b> trouve les dates, l'équipe ${U.MOON} <b>Lune</b> les chiffres du temps.</p>
  <label class="fl">Classe <input id="cl" class="inp" maxlength="12" placeholder="ex. 6e3" autocomplete="off"></label>
  <button class="btn solid wide" id="go">Créer la partie</button></div></div>`;
  $("go").onclick=()=>create($("cl").value.trim())}
async function create(classe){
  CODE=SY.local?"LOCAL":newCode();try{localStorage.setItem("gdt3-prof-code",CODE)}catch(e){}
  await SY.put(P(""),{meta:{game:"gdt3",classe,created:Date.now()},chrono:{running:false,base:0,startAt:0}});
  await SY.calibrate(CODE);SES=await SY.get(P(""));start();mission()}

/* ---------- suivi en direct ---------- */
async function poll(){try{const s=await SY.get(P(""));if(!s||!s.meta)return;SES=s;const now=snapshot(s);detect(prev,now);prev=now;renderBoard()}catch(e){}}
const snapshot=s=>{const o={};U.TEAMS.forEach(v=>G.chrono.forEach(id=>{const r=U.rs(s,v,id);o[v+id]={done:!!r.done,err:r.err,hints:r.hints}}));o.sceau={done:!!U.ss(s).done,err:U.ss(s).err};o.all=U.allDone(s);return o};
const tname=v=>`${U.vIcon(v)} ${U.vName(v)}`;
function detect(a,b){if(!a)return;
  U.TEAMS.forEach(v=>ORDER.forEach(id=>{const x=a[v+id],y=b[v+id],r=R[id];
    if(y.done&&!x.done)queue.push({room:id,c:r.c,txt:`${tname(v)} répare ${r.nom} : ${v==="B"?"un chiffre du temps":"une date"} de plus ! <span class="pts up">+${U.ptsRoom(SES,v,id)}</span>`});
    if(y.err>x.err)queue.push({room:id,c:r.c,txt:`${tname(v)} · écho brouillé ${U.prep(id)} ${r.nom} <span class="pts down">−2</span>`,bad:true});
    if(y.hints>x.hints)queue.push({room:id,c:r.c,txt:`${tname(v)} · coup de pouce ${U.prep(id)} ${r.nom} <span class="pts down">−1</span>`,bad:true})}));
  if(b.all&&!a.all)queue.push({room:"sceau",c:"#f2c14e",txt:`Les 12 ateliers sont réparés ! <b>Soleil et Lune, à la frise !</b>`,gold:true});
  if(b.sceau.done&&!a.sceau.done)queue.push({room:"sceau",c:"#f2c14e",txt:`Le Sceau final est ouvert : <b>la frise est réparée !</b>`,gold:true});
  if(b.sceau.err>a.sceau.err)queue.push({room:"sceau",c:"#f2c14e",txt:`Le Sceau résiste… vérifiez l'ordre des dates et les chiffres.`,bad:true});
  pump()}
function pump(){if(showing||!queue.length)return;showing=true;const q=queue.shift();
  const el=document.createElement("div");el.className="toast"+(q.gold?" gold":"")+(q.bad?" bad":"");el.style.setProperty("--tc",q.c);
  el.innerHTML=`<div class="tsc scene">${SC[q.room]}</div><div class="ttx">${q.txt}</div>`;$("toasts").appendChild(el);
  const d=q.bad?2600:3600;setTimeout(()=>el.classList.add("out"),d);setTimeout(()=>{el.remove();showing=false;pump()},d+500)}

/* ---------- mur principal ---------- */
function renderMain(){
  app.innerHTML=`<div class="wall">
   <header class="top"><div class="brand"><div class="astro sm"><i></i><i></i><i></i><b></b></div><div><div class="kick">Soleil + Lune${SES.meta.classe?` · ${esc(SES.meta.classe)}`:""}</div><h1>Les Gardiens du temps</h1></div></div>
   <div class="code"><div class="kick">Code iPad</div><b>${CODE}</b></div>
   <div class="clockbox"><div class="clock" id="clock">00:00</div><button class="btn" id="cbtn"></button></div></header>
   <div class="phases" id="phases"></div>
   <div class="board2" id="board"></div>
   <footer class="foot"><button class="lnk" id="mis">Ordre de mission</button><button class="lnk" id="gard">⚖ Épreuve du Gardien</button><button class="lnk" id="reveal">✦ Révéler le secret</button><button class="lnk" id="pal">Palmarès</button><button class="lnk" id="fs">Plein écran</button><button class="lnk" id="reset">Nouvelle partie</button></footer></div>`;
  $("cbtn").onclick=toggleClock;$("mis").onclick=mission;$("gard").onclick=gardien;$("pal").onclick=palmares;
  $("reveal").onclick=()=>{if(!U.ss(SES).done&&!confirm("Le Sceau n'est pas encore ouvert. Révéler quand même le secret ?"))return;finale()};
  $("fs").onclick=()=>{const d=document.documentElement;(d.requestFullscreen||d.webkitRequestFullscreen||(()=>{})).call(d)};
  $("reset").onclick=()=>{if(confirm("Créer une nouvelle partie ? (nouveau code à taper sur l'iPad)")){try{localStorage.removeItem("gdt3-prof-code")}catch(e){}location.reload()}};
  renderBoard();clock()}
function phase(){const s=U.ss(SES).done,g=((SES.gardien||[]).filter(Boolean)).length;return !U.allDone(SES)?1:!s?2:g<2?3:4}
function renderBoard(){const e=$("board");if(!e)return;const ph=phase();
  $("phases").innerHTML=["Les ateliers","La frise et le Sceau","L'épreuve du Gardien","Le secret"].map((t,i)=>`<div class="ph ${i+1<ph?"past":i+1===ph?"now":""}"><b>${i+1}</b>${t}</div>`).join("");
  const col=v=>`<section class="tcol ${v==="B"?"lune":"soleil"}"><header><span class="tic">${U.vIcon(v)}</span><div><h2>Équipe ${U.vName(v)}</h2><span>trouve les ${U.vRole(v)} · ${U.nDone(SES,v)} / 6</span></div>
     <div class="tsc"><b>${U.score(SES,v)}</b><span>/ ${U.MAX}</span></div></header>
     <div class="eps">${ORDER.map(id=>{const r=R[id],s=U.rs(SES,v,id);
      return `<div class="ept ${s.done?"done":""}" style="--rc:${r.c}"><div class="scene">${SC[id]}</div>${s.done?'<div class="chk">✓</div>':""}
       <div class="lab"><b>${r.nom}</b><span>${s.err?`<i class="bad">✗ ${s.err}</i>`:""}${s.hints?`<i>💡 ${s.hints}</i>`:""}${s.done?`<i class="ok">+${U.ptsRoom(SES,v,id)}</i>`:""}</span></div></div>`}).join("")}</div></section>`;
  const ss=U.ss(SES),all=U.allDone(SES);
  e.innerHTML=`${col("A")}<div class="mid"><div class="sealt ${ss.done?"open":all?"cur":""}"><div class="scene">${SC.sceau}</div><div class="lab">${ss.done?"Frise réparée ✓":all?"À la frise !":"Sceau final"}</div></div>
    <p class="sub">Dates du Soleil<br>+<br>chiffres de la Lune</p></div>${col("B")}`}

/* chrono commun */
const el=()=>{const c=SES.chrono||{};return(c.base||0)+(c.running?(SY.now()-c.startAt)/1000:0)};
function clock(){const c=$("clock"),b=$("cbtn");if(!c)return;c.textContent=U.fmt(el());b.textContent=(SES.chrono||{}).running?"Pause":el()>0?"Reprendre":"Lancer le chrono"}
async function toggleClock(){const c=SES.chrono||{};const nc=c.running?{running:false,base:el(),startAt:0}:{running:true,base:c.base||0,startAt:SY.now()};SES.chrono=nc;clock();await SY.put(P("chrono"),nc).catch(()=>{})}

/* ---------- ordre de mission (à projeter au lancement) ---------- */
function mission(){
  fx.innerHTML=`<div class="over mission"><button class="x" id="fx-x">×</button>
   <div class="kick">Ordre de mission</div><h1>Les Gardiens du temps</h1>
   <p class="lead">Cette nuit, la frise de l'histoire des mathématiques s'est déréglée : six savoirs ont été arrachés à leur époque.
   Deux ordres de Gardiens veillent sur le temps. ${U.SUN} <b>Le Soleil</b> sait retrouver les <b>dates</b>. ${U.MOON} <b>La Lune</b> sait retrouver les <b>chiffres du temps</b>.
   Aucun des deux ne peut réparer la frise seul.</p>
   <div class="mcols">
    <div class="mc"><h2>Dans votre équipe</h2>
     <p>Six ateliers vous attendent, un par époque. <b>Allez où vous voulez</b>, changez d'atelier quand vous voulez, aidez-vous.</p>
     <p>Pour chaque atelier, l'équipe rend <b>une seule feuille-réponse</b>. Signez celles des ateliers où vous avez travaillé : <b>chacun doit en signer au moins une</b>.</p></div>
    <div class="mc"><h2>Les trois lois</h2>
     <p><b>Loi du portail.</b> Un seul Gardien par équipe devant l'iPad. Avant de valider, ceux qui ont fait l'atelier doivent être d'accord.</p>
     <p><b>Loi de la frise.</b> Le Soleil place les époques grâce aux dates, la Lune y écrit les chiffres du temps. Le Sceau ne s'ouvre qu'ensemble.</p>
     <p><b>Loi du Gardien.</b> À la fin, un Gardien de chaque équipe est tiré au sort et explique un atelier qu'il a signé.</p></div>
    <div class="mc"><h2>Le petit défi</h2>
     <table class="bar2"><tr><td>Atelier réparé</td><td>+10</td></tr><tr><td>Mauvaise réponse</td><td>−2</td></tr><tr><td>Coup de pouce</td><td>−1</td></tr><tr><td>Épreuve du Gardien</td><td>+10</td></tr><tr class="tot"><td>Total par équipe</td><td>70</td></tr></table>
     <p class="note">La victoire, elle, est commune : la frise réparée et son secret.</p></div>
   </div></div>`;
  $("fx-x").onclick=()=>fx.innerHTML=""}

/* ---------- épreuve du Gardien : un tirage par équipe ---------- */
function gardien(){
  const list=(SES.gardien||[]).filter(Boolean),k=list.length;
  if(k>=2){fx.innerHTML=`<div class="over gard"><button class="x" id="fx-x">×</button><div class="kick">Épreuve du Gardien</div><h1>L'épreuve du Gardien est terminée</h1>
    <div class="gres">${list.map(g=>`<div class="gr" style="--rc:${R[g.room].c}"><div class="scene">${SC[g.room]}</div><b>${U.vIcon(g.v)} ${U.vName(g.v)} · ${R[g.room].nom}</b><span>Signature n° ${g.num} · ${g.ok?"réussi +10":"pas encore"}</span></div>`).join("")}</div></div>`;
    $("fx-x").onclick=()=>{fx.innerHTML="";renderBoard()};return}
  const v=k===0?"A":"B";let max=3;
  fx.innerHTML=`<div class="over gard ${v==="B"?"lune":"soleil"}"><button class="x" id="fx-x">×</button><div class="kick">Épreuve du Gardien · tirage ${k+1} / 2</div>
   <h1>${U.vIcon(v)} Équipe ${U.vName(v)} : qui défend son atelier ?</h1>
   <div class="roul" id="roul">${ORDER.map(id=>`<div class="rt" data-r="${id}" style="--rc:${R[id].c}"><div class="scene">${SC[id]}</div><b>${R[id].nom}</b></div>`).join("")}</div>
   <div class="gnum" id="gnum"></div><div class="gq" id="gq"></div>
   <div class="gctl" id="gctl"><span class="sub">Signatures numérotées de 1 à</span> <button class="btn" data-m="2">2</button><button class="btn solid" data-m="3">3</button><button class="btn" data-m="4">4</button>
   <button class="btn solid big" id="spin">Lancer le tirage</button></div></div>`;
  $("fx-x").onclick=()=>{fx.innerHTML="";renderBoard()};
  fx.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{max=+b.dataset.m;fx.querySelectorAll("[data-m]").forEach(x=>x.classList.toggle("solid",x===b))});
  $("spin").onclick=()=>{
    const tiles=[...fx.querySelectorAll(".rt")],target=Math.floor(Math.random()*tiles.length),pick=tiles[target].dataset.r;let num=1+Math.floor(Math.random()*max);
    $("gctl").innerHTML="";let i=0,steps=18+Math.floor(Math.random()*6);while((steps%tiles.length)!==target)steps++;
    const tickF=()=>{tiles.forEach(t=>t.classList.remove("hi"));tiles[i%tiles.length].classList.add("hi");if(i<steps){i++;setTimeout(tickF,60+i*i*.6)}else done()};
    const showNum=()=>{$("gnum").innerHTML=`<span>Feuille-réponse ${R[pick].nom} · signature</span><b>n° ${num}</b>`};
    const done=()=>{tiles[target].classList.add("win");
      setTimeout(()=>{showNum();$("gnum").classList.add("on")},500);
      setTimeout(()=>{$("gq").innerHTML=`<p>${R[pick].q[v]}</p>`;$("gq").classList.add("on");
        $("gctl").innerHTML=`<button class="btn" id="redo">Pas de signature n° ${num} : retirer</button><button class="btn" id="ko">Pas encore (0)</button><button class="btn solid" id="okb">Réussi ! (+10)</button>`;
        $("redo").onclick=()=>{num=1+Math.floor(Math.random()*max);showNum();$("redo").textContent=`Pas de signature n° ${num} : retirer`};
        const save=async ok=>{const arr=(SES.gardien||[]).filter(Boolean);arr.push({v,room:pick,num,ok});SES.gardien=arr;
          await SY.put(P("gardien"),arr).catch(()=>{});renderBoard();
          if(ok){queue.push({room:pick,c:R[pick].c,txt:`${tname(v)} : le Gardien a défendu ${R[pick].nom} ! <span class="pts up">+10</span>`,gold:true});pump()}
          gardien()};
        $("ko").onclick=()=>save(false);$("okb").onclick=()=>save(true)},1400)};
    tickF()}}

/* ---------- révélation finale ---------- */
function finale(){
  const pts=G.chrono.map(id=>[id,R[id].annee,R[id].chiffre]);
  const sa=U.score(SES,"A"),sb=U.score(SES,"B");
  fx.innerHTML=`<div class="finale"><button class="x" id="fx-x">×</button><div class="kick">La frise est réparée</div>
   <div class="ftl"><div class="ax"></div>${pts.map(([r,y,d],i)=>`<div class="fp" style="left:${8+i*16.8}%;--rc:${R[r].c}"><b>${d}</b><div class="fs scene">${SC[r]}</div><i>${R[r].nom}<br>${y}</i></div>`).join("")}</div>
   <div class="fnum" id="fnum"></div>
   <div class="fpi" id="fpi">π</div>
   <div class="fstory" id="fst"><p>Le savoir arraché à toutes les époques, c'était <b>π</b>, le nombre d'Archimède. Chaque époque en gardait un morceau :
   les Babyloniens l'approchaient par 3 + 1/8 (<b>3,125</b>), les calculs du papyrus d'Ahmès donnent environ <b>3,16</b>, Archimède l'encadre très près de <b>3,14</b>, Fibonacci trouve environ <b>3,1418</b>.</p>
   <p>Aujourd'hui, les ordinateurs en ont calculé plus de cent mille milliards de chiffres… et personne n'a jamais trouvé le dernier.</p>
   <p class="bravo">Bravo, Gardiens : la frise est sauvée !</p>
   <div class="fscore">${SES.meta.classe?`${esc(SES.meta.classe)} · `:""}${U.SUN} Soleil <b>${sa}</b> / ${U.MAX} · ${U.MOON} Lune <b>${sb}</b> / ${U.MAX} <span class="sub">· ${U.fmt(el())}</span></div></div></div>`;
  $("fx-x").onclick=()=>fx.innerHTML="";
  const fps=fx.querySelectorAll(".fp");let s="";
  fps.forEach((p,i)=>setTimeout(()=>{p.classList.add("lit");s+=pts[i][2];$("fnum").textContent=s},700+i*800));
  setTimeout(()=>{$("fnum").textContent="3,14159…";$("fnum").classList.add("on")},700+6*800+300);
  setTimeout(()=>$("fpi").classList.add("on"),700+6*800+1500);
  setTimeout(()=>$("fst").classList.add("on"),700+6*800+2600);
  if(!SY.local)SY.put(`${PAL}/${CODE}`,{classe:SES.meta.classe||"",soleil:sa,lune:sb,score:sa+sb,temps:Math.round(el()),date:Date.now()}).catch(()=>{})}

/* ---------- palmarès des classes ---------- */
async function palmares(){
  fx.innerHTML=`<div class="over pal"><button class="x" id="fx-x">×</button><div class="kick">Palmarès</div><h1>Les classes de Gardiens</h1><div id="pl" class="sub">Chargement…</div></div>`;
  $("fx-x").onclick=()=>fx.innerHTML="";
  let L={};try{L=(await SY.get(PAL))||{}}catch(e){}
  const rows=Object.values(L).filter(x=>x&&typeof x.score==="number").sort((a,b)=>b.score-a.score||a.temps-b.temps);
  $("pl").innerHTML=rows.length?`<table class="ptab"><tr><th></th><th>Classe</th><th>${U.SUN} Soleil</th><th>${U.MOON} Lune</th><th>Total</th><th>Temps</th><th>Date</th></tr>${rows.map((r,i)=>`<tr><td>${i+1}</td><td><b>${esc(r.classe||"—")}</b></td><td>${r.soleil}</td><td>${r.lune}</td><td><b>${r.score}</b> / ${2*U.MAX}</td><td>${U.fmt(r.temps)}</td><td>${new Date(r.date).toLocaleDateString("fr-FR")}</td></tr>`).join("")}</table>`
    :`<p>Aucune partie terminée pour l'instant. Le score d'une classe s'enregistre quand vous révélez le secret.</p>`}

boot();
})();
