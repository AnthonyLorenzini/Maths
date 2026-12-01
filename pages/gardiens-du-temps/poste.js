/* Poste central (iPad) : deux équipes, Soleil et Lune, valident leurs ateliers.
   Soleil reçoit la date de chaque époque, Lune son chiffre du temps : la frise demande les deux. */
(function(){
const G=window.GDT,R=G.rooms,SY=window.SYNC,U=window.GU,SC=window.SCENES;
const $=id=>document.getElementById(id),app=$("app"),fx=$("fx");
const LOCK=20,IDLE=90;
/* ordre d'affichage neutre (alphabétique) : l'ordre chronologique est à trouver par la classe */
const ORDER=["eucl","bab","egy","inde","fibo","arch"];
let CODE="";try{CODE=localStorage.getItem("gdt3-code")||""}catch(e){}
let SES=null,view="home",ctx={},idleT=null,tick=null;
const P=p=>`sessions/${CODE}/${p}`;
const V=()=>ctx.v||"A";
/* champ propre à l'équipe ({A,B}) ou commun */
const M=(r,k)=>{const x=r[k];return x&&typeof x==="object"&&"A" in x?x[V()]:x};

async function boot(){
  if(SY.local){CODE="LOCAL";SES=await SY.get(P(""));if(!SES||!SES.meta||SES.meta.game!=="gdt3"){SES={meta:{game:"gdt3",v:"A",classe:"",created:Date.now()}};await SY.put(P(""),SES)}return start()}
  if(!CODE)return renderJoin();
  try{SES=await SY.get(P(""))}catch(e){SES=null}
  if(!SES||!SES.meta||SES.meta.game!=="gdt3")return renderJoin("Partie introuvable : vérifiez le code affiché sur le grand écran.");
  start()}
function start(){render();setInterval(poll,2000);document.addEventListener("pointerdown",armIdle,true)}
async function poll(){try{const s=await SY.get(P(""));if(s&&s.meta){SES=s;if(view==="home")render()}}catch(e){}}
async function refresh(){try{const s=await SY.get(P(""));if(s&&s.meta)SES=s}catch(e){}}
function armIdle(){clearTimeout(idleT);if(view!=="home")idleT=setTimeout(()=>go("home"),IDLE*1000)}
function go(v,c){view=v;if(c)ctx=Object.assign({},ctx,c);clearInterval(tick);fx.innerHTML="";render();armIdle()}

/* ---------- connexion ---------- */
function renderJoin(err){
  app.innerHTML=`<div class="center"><div class="card join"><div class="astro"><i></i><i></i><i></i><b></b></div>
  <div class="kick">Poste central</div><h1>Les Gardiens du temps</h1>
  <p>Tapez le <b>code de la partie</b> affiché sur le grand écran.</p>
  <form id="jf"><input id="jc" class="inp code" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD"><button class="btn solid">Rejoindre</button></form>
  <p class="err">${err||""}</p></div></div>`;
  $("jf").onsubmit=async e=>{e.preventDefault();const c=$("jc").value.trim().toUpperCase();if(c.length<4)return;
    try{const m=await SY.get(`sessions/${c}/meta`);if(!m||m.game!=="gdt3")throw 0;CODE=c;try{localStorage.setItem("gdt3-code",c)}catch(e){}SES=await SY.get(P(""));start()}
    catch(e){renderJoin("Code inconnu. Regardez bien le grand écran.")}}}

/* ---------- rendu ---------- */
function render(){({home,room,ok:okView,sceau}[view]||home)()}
const lockLeft=id=>Math.ceil((U.rs(SES,V(),id).lock-SY.now())/1000);

function home(){
  const all=U.allDone(SES),sd=U.ss(SES).done;
  const panel=v=>`<section class="tpan ${v==="B"?"lune":"soleil"}"><header><span class="tic">${U.vIcon(v)}</span><div><h2>Équipe ${U.vName(v)}</h2><span>trouve les ${U.vRole(v)}</span></div><b>${U.nDone(SES,v)} / 6</b></header>
    <div class="eps">${ORDER.map(id=>{const r=R[id],st=U.rs(SES,v,id);
     return `<button class="ep ${st.done?"done":""}" style="--rc:${r.c}" data-v="${v}" data-r="${id}"><div class="scene">${SC[id]}</div>${st.done?'<div class="chk">✓</div>':""}<div class="lab"><b>${r.nom}</b></div></button>`}).join("")}</div></section>`;
  app.innerHTML=`<div class="home">
   <header class="hhead"><div class="astro sm"><i></i><i></i><i></i><b></b></div><div><div class="kick">Poste central${SES.meta.classe?` · ${esc(SES.meta.classe)}`:""}</div><h1>Les Gardiens du temps</h1></div></header>
   <h2 class="ask">Touchez votre équipe, puis l'atelier que vous venez valider</h2>
   <div class="duo2">${panel("A")}${panel("B")}</div>
   <section class="scard ${all?"open":""} ${sd?"won":""}">${sd?`<div><b>La frise est réparée ✓</b> Gardez le secret : il sera révélé à toute la classe.</div>`
     :all?`<div><b>Les 12 ateliers sont réparés !</b><br>Assemblez dates et chiffres sur la frise, puis un Gardien Soleil et un Gardien Lune viennent ensemble ouvrir le Sceau.</div><button class="btn solid" id="sc">Ouvrir le Sceau final</button>`
     :`<div>Le <b>Sceau final</b> s'ouvrira quand les deux équipes auront réparé leurs 6 ateliers.</div>`}</section>
   <footer class="hfoot"><span>Un seul Gardien par équipe devant l'iPad · Partie ${CODE}</span><button class="lnk" id="quit">Changer de partie</button></footer></div>`;
  app.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{const v=b.dataset.v,id=b.dataset.r;go(U.rs(SES,v,id).done?"ok":"room",{v,room:id,input:"",msg:""})});
  const sc=$("sc");if(sc)sc.onclick=()=>go("sceau",{digits:"",comma:-1,step:1,msg:""});
  $("quit").onclick=()=>{if(SY.local)return;if(!confirm("Quitter cette partie ?"))return;try{localStorage.removeItem("gdt3-code")}catch(e){}location.reload()}}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);

const KEYS={heure:"123456789 0",fraction:"123456789/0",decimal:"123456789,0",entier:"123456789 0"};
function display(type,s){if(type==="heure"){const d=(s+"____").slice(0,4).split("");return `${d[0]}${d[1]} h ${d[2]}${d[3]}`.replace(/_/g,'<u>&nbsp;</u>')}return s||'<u>&nbsp;</u>'}

function room(){
  clearInterval(tick);const id=ctx.room,r=R[id],s=U.rs(SES,V(),id);
  if(s.done)return go("ok");
  app.innerHTML=`<div class="roomv" style="--rc:${r.c}">
   <header class="bar"><button class="back" id="bk">← Les ateliers</button><div class="tbadge ${V()==="B"?"lune":"soleil"}">${U.vIcon(V())} Équipe ${U.vName(V())}</div></header>
   <div class="banner scene">${SC[id]}<div class="bt"><h1>${r.nom}</h1><span>${M(r,"lieu")}</span></div></div>
   <div class="rgrid">
    <section class="left"><div class="kick">Votre mission</div><p class="mis">${M(r,"mission")}</p>
      <div class="law"><b>Une seule réponse par équipe</b> Une erreur coûte <b>2 points</b> à votre équipe, un coup de pouce <b>1 point</b>. En échange, l'iPad vous donnera ${V()==="B"?"<b>le chiffre du temps</b> de cette époque":"<b>la date</b> de cette époque"}.</div>
      <div class="mini"><span>Erreurs : <b>${s.err}</b></span><span>Coups de pouce : <b>${s.hints}</b></span></div>
      <button class="lnk" id="hint">Bloqués ? Coup de pouce</button></section>
    <section class="right"><div class="kick">La réponse de votre équipe</div>
      <div class="disp" id="disp">${display(M(r,"type"),ctx.input)}</div>
      <div class="pad" id="pad">${KEYS[M(r,"type")].split("").map(k=>k===" "?"<span></span>":`<button data-k="${k}">${k}</button>`).join("")}<button data-k="del" class="del">⌫</button></div>
      <button class="btn solid wide" id="val">Valider</button>
      <p class="msg" id="msg">${ctx.msg||""}</p></section>
   </div></div>`;
  $("bk").onclick=()=>go("home");
  const ty=M(r,"type"),max=ty==="heure"?4:7;
  app.querySelectorAll("#pad button").forEach(b=>b.onclick=()=>{const k=b.dataset.k;
    if(k==="del")ctx.input=ctx.input.slice(0,-1);
    else if((k==="/"||k===",")&&(ctx.input.includes(k)||!ctx.input))return;
    else if(ctx.input.length<max)ctx.input+=k;
    $("disp").innerHTML=display(ty,ctx.input)});
  $("val").onclick=()=>askConfirm(id);
  $("hint").onclick=()=>openHint(id);
  const lockUI=()=>{const l=lockLeft(id),on=l>0;$("val").disabled=on;app.querySelectorAll("#pad button").forEach(b=>b.disabled=on);
    if(on)$("msg").innerHTML=(ctx.msg?ctx.msg+"<br>":"")+`<span class="lockt">Le portail se recharge… ${l} s</span>`;return on};
  if(lockUI())tick=setInterval(()=>{if(!$("val")){clearInterval(tick);return}if(!lockUI()){clearInterval(tick);$("msg").innerHTML=ctx.msg||""}},500)}

/* confirmation : le groupe doit être d'accord avant de valider */
function askConfirm(id){
  const r=R[id],ty=M(r,"type"),a=U.norm(ty,ctx.input);if(!a)return;
  if(ty==="heure"&&a.length<3){ctx.msg="Écrivez l'heure en entier : heures, puis minutes.";return render()}
  fx.innerHTML=`<div class="modal"><div class="hcard" style="--rc:${r.c}"><div class="hhd">${r.nom} · on valide ?</div>
   <div class="h cf"><div class="disp">${display(ty,ctx.input)}</div>
   <p>Ceux qui ont fait cet atelier sont d'accord ?<br><span class="sub">Si la réponse est fausse, votre équipe perd 2 points.</span></p></div>
   <div class="hb"><button class="btn" id="no">On revérifie</button><button class="btn solid" id="yes">Oui, on valide</button></div></div></div>`;
  $("no").onclick=()=>fx.innerHTML="";
  $("yes").onclick=()=>{fx.innerHTML="";check(id,a)}}

async function check(id,a){
  const r=R[id],v=V(),h=await U.hash(id,v,a);
  await refresh();const s=U.rs(SES,v,id);
  if(r.ok[v].includes(h)){
    await SY.patch(P(`rooms/${v}/${id}`),{done:SY.now()}).catch(()=>{});await refresh();
    portal(r.c,()=>go("ok"))}
  else{const tip=(r.wrong[v]||{})[a];ctx.msg=tip?`<b>Écho brouillé.</b> ${tip}`:`<b>Écho brouillé.</b> Ce n'est pas la bonne réponse : vérifiez votre épreuve.`;ctx.input="";
    await SY.patch(P(`rooms/${v}/${id}`),{err:s.err+1,lock:SY.now()+LOCK*1000}).catch(()=>{});await refresh();render();
    const d=$("disp");if(d)d.classList.add("shake")}}

function portal(c,cb){fx.innerHTML=`<div class="portal" style="--rc:${c}"><i></i><i></i><i></i><i></i><b></b></div>`;setTimeout(()=>{fx.innerHTML="";cb()},1700)}

function okView(){
  const id=ctx.room,r=R[id],v=V();
  const gift=v==="B"?`<div class="clue digit"><div class="kick">Chiffre du temps de ${r.nom}</div><b>${r.chiffre}</b></div>
    <p class="sub">Notez-le sur la feuille-réponse. Seule l'équipe Soleil sait où le placer sur la frise : vous aurez besoin d'elle !</p>`
   :`<div class="clue"><div class="kick">Indice de date : recopiez-le sur la feuille-réponse</div><p>${r.clue}</p></div>
    <p class="sub">Avec cet indice, placez ${r.nom} sur la frise. Le chiffre du temps, c'est l'équipe Lune qui le trouve : vous aurez besoin d'elle !</p>`;
  app.innerHTML=`<div class="okv" style="--rc:${r.c}">
   <div class="echo"><div class="kick">${U.vIcon(v)} Équipe ${U.vName(v)} · ${r.nom}</div><h1>Atelier réparé ✦</h1>
    <div class="okscene scene">${SC[id]}</div>${gift}</div>
   <button class="btn solid wide" id="done">Terminé</button></div>`;
  $("done").onclick=()=>go("home")}

function openHint(id){
  const r=R[id],v=V(),n=U.rs(SES,v,id).hints;
  const show=async lvl=>{if(lvl>U.rs(SES,v,id).hints){await SY.patch(P(`rooms/${v}/${id}`),{hints:lvl}).catch(()=>{});await refresh()}
    const k=U.rs(SES,v,id).hints;
    fx.innerHTML=`<div class="modal"><div class="hcard" style="--rc:${r.c}"><div class="hhd">${r.nom} · coup de pouce</div>
     <div class="h"><div class="kick">Coup de pouce 1</div><p>${r.h1[v]}</p></div>
     ${k>=2?`<div class="h"><div class="kick">Coup de pouce 2</div><p>${r.h2[v]}</p></div>`:""}
     <div class="hb">${k<2?`<button class="btn" id="more" disabled>Encore bloqués ? (20 s)</button>`:""}<button class="btn solid" id="hx">Fermer</button></div></div></div>`;
    $("hx").onclick=()=>{clearInterval(iv);fx.innerHTML="";render()};
    let iv=null;const m=$("more");if(m){let t=20;iv=setInterval(()=>{t--;if(t<=0){clearInterval(iv);m.disabled=false;m.textContent="Coup de pouce 2 (−1 point)"}else m.textContent=`Encore bloqués ? (${t} s)`},1000);
      m.onclick=()=>{clearInterval(iv);show(2)}}};
  if(n>=1)return show(n);
  fx.innerHTML=`<div class="modal"><div class="hcard" style="--rc:${r.c}"><div class="hhd">${r.nom} · coup de pouce</div>
   <div class="h"><p>Un coup de pouce coûte <b>1 point</b> à votre équipe.<br><span class="sub">Avez-vous relu la consigne et demandé de l'aide dans votre équipe ?</span></p></div>
   <div class="hb"><button class="btn" id="hx">Non, on cherche encore</button><button class="btn solid" id="hy">Oui, on l'ouvre</button></div></div></div>`;
  $("hx").onclick=()=>fx.innerHTML="";$("hy").onclick=()=>show(1)}

/* ---------- Sceau final ---------- */
function sceau(){
  const slots=gaps=>{let h="";for(let i=0;i<6;i++){h+=`<div class="slot">${ctx.digits[i]??""}</div>`;if(i<5)h+=`<div class="gap ${gaps?"tap":""} ${ctx.comma===i?"comma":""}" data-g="${i}"></div>`}return h};
  clearInterval(tick);const l=Math.ceil(((U.ss(SES).lock||0)-SY.now())/1000);
  let body="";
  if(ctx.step===1)body=`<div class="kick">Étape 1</div><h2>Tapez les 6 chiffres du temps</h2><p class="sub">Les chiffres de la Lune, dans l'ordre des dates du Soleil : de l'époque la plus ancienne à la plus récente.</p>
   <div class="slots">${slots(false)}</div><div class="pad six">${"1234567890".split("").map(k=>`<button data-k="${k}">${k}</button>`).join("")}<button data-k="del" class="del">⌫</button></div>
   <button class="btn solid" id="sv" ${ctx.digits.length<6?"disabled":""}>Valider</button>`;
  if(ctx.step===2)body=`<div class="kick">Étape 2</div><h2>Placez la virgule</h2><p class="sub">Touchez l'endroit où la mettre pour obtenir un nombre <b>entre 3 et 4</b>.</p>
   <div class="slots">${slots(true)}</div><button class="btn solid" id="cv">Valider</button>`;
  if(ctx.step===3)body=`<div class="kick">Étape 3</div><h2>Ce nombre se cache dans votre calculatrice…</h2>
   <div class="slots">${slots(false)}</div><p class="sub">Trouvez la <b>touche</b> qui affiche ce nombre. Revenez quand vous l'avez trouvée.</p>
   <div class="hb"><button class="btn" id="later">On va chercher</button><button class="btn solid" id="found">On l'a trouvée !</button></div>`;
  if(ctx.step===4)body=`<div class="sealdone"><div class="astro"><i></i><i></i><i></i><b></b></div><h1>La frise est réparée !</h1>
   <p>Bravo, Gardiens. <b>Gardez le secret</b> : le professeur va le révéler sur le grand écran.</p><button class="btn solid" id="end">Terminé</button></div>`;
  app.innerHTML=`<div class="sceauv"><header class="bar"><button class="back" id="bk">← Les ateliers</button><div class="kick">Sceau final · ${U.SUN} Soleil + ${U.MOON} Lune</div></header>
   <div class="sbody">${body}<p class="msg" id="msg">${ctx.msg||""}</p></div></div>`;
  $("bk").onclick=()=>go("home");
  app.querySelectorAll(".pad button").forEach(b=>b.onclick=()=>{const k=b.dataset.k;ctx.msg="";
    if(k==="del")ctx.digits=ctx.digits.slice(0,-1);else if(ctx.digits.length<6)ctx.digits+=k;render()});
  const sv=$("sv");if(sv){if(l>0){sv.disabled=true;$("msg").innerHTML=(ctx.msg?ctx.msg+"<br>":"")+`<span class="lockt">Le Sceau se recharge… ${l} s</span>`;tick=setTimeout(()=>{if(view==="sceau"&&ctx.step===1)render()},1000)}
    sv.onclick=async()=>{const h=await U.sha(`${G.salt}|sceau|-|${ctx.digits}`);await refresh();
      if(h===G.sceau){ctx.step=2;ctx.msg=""}else{const s=U.ss(SES);await SY.patch(P("sceau"),{err:s.err+1,lock:SY.now()+LOCK*1000}).catch(()=>{});await refresh();
        ctx.msg="La frise est encore déréglée. Vérifiez l'ordre des époques et chaque chiffre du temps.";ctx.digits=""}
      clearInterval(tick);render()}}
  app.querySelectorAll(".gap.tap").forEach(g=>g.onclick=()=>{ctx.comma=+g.dataset.g;ctx.msg="";render()});
  const cv=$("cv");if(cv)cv.onclick=()=>{if(ctx.comma<0){ctx.msg="Touchez d'abord un espace entre deux chiffres.";return render()}
    if(ctx.comma!==0){ctx.msg="Ce nombre n'est pas entre 3 et 4. Déplacez la virgule.";return render()}ctx.step=3;ctx.msg="";render()};
  const lt=$("later");if(lt)lt.onclick=()=>go("home");
  const fd=$("found");if(fd)fd.onclick=async()=>{await SY.patch(P("sceau"),{done:SY.now()}).catch(()=>{});await refresh();portal("#f2c14e",()=>{ctx.step=4;render()})};
  const en=$("end");if(en)en.onclick=()=>go("home")}

boot();
})();
