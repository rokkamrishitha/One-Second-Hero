/* GAME: login, home, missions, freeze, water, inventory, rewards, save, main loop */
(function(){
var O=window.OSH;if(!O||!O.ok||!O.LOCS)return;
var $=O.$,T=O.T,R=O.R,sc=O.sc,cam=O.cam,NORM=O.NORM,FRZ=O.FRZ,hemi=O.hemi,sun=O.sun,world=O.world,player=O.player,tmk=O.tmk,edm=O.edm,ring=O.ring,cpm=O.cpm,wsg=O.wsg,pool=O.pool,dug=O.dug,DN=O.DN,LOCS=O.LOCS,ORDER=O.ORDER;
var P=null,pcol=0x3b5bdb;
function key(){return "osh2u_"+P.name.toLowerCase()}
function persist(){try{localStorage.setItem(key(),JSON.stringify(P))}catch(e){}}
function lvl(){return Math.floor(P.xp/200)+1}
/* ---------- state ---------- */
var S,M,E,tgt,rest,frozen=false,fa=0,gt=0,energy=100,yaw=0,pitch=.35,vy=0,keys={},ui=false,playing=false,paused=false,hintsUsed=0,penGlow=null,wAmt=0,near=null,anim=0,walk=0,drops=[];
function OBJ(){var n=M.tname;return["Find the "+n+" (marked ◆) and press E","Press F to freeze time, then search for hidden water","Fill the bottle with exactly "+M.need+" ml at the water source","Open the bag (I) and pour the water on the "+n,M.plane?"Walk to the glowing plane and press E to start the flight":"Pick up the glowing "+n+" (E)",M.plane?"Flying to the "+M.dname+"…":"Deliver it to the "+M.dname+" (yellow marker)","Done!"]}
function setStage(n){S.stage=n;$("obj").textContent="🎯 "+OBJ()[Math.min(n,6)]}
function toast(t,ms){var e=$("toast");e.textContent=t;e.style.display="block";clearTimeout(toast.h);toast.h=setTimeout(function(){e.style.display="none"},ms||2600)}
var ac;function beep(f,d){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();var o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=.05;o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
function setFreeze(on){if(on&&frozen)return;if(on&&energy<20)return toast("Not enough freeze energy – recharge at the green ring.");frozen=on;if(on)energy-=15;$("fz").classList.toggle("on",on);$("ft").style.display=on?"block":"none";beep(on?220:440,.4)}
function dist(x,z){var p=player.g.position;return Math.hypot(p.x-x,p.z-z)}
function hideAll(){["oLogin","oHome","oBrief","oWater","oInv","oPause","oEnd"].forEach(function(i){$(i).classList.remove("on")})}
function closeAll(){["oWater","oInv","oPause"].forEach(function(i){$(i).classList.remove("on")});ui=false;paused=false}

/* ---------- screens ---------- */
function showHome(){playing=false;document.body.classList.remove("ig");hideAll();ui=false;paused=false;if(document.exitPointerLock)document.exitPointerLock();if(frozen)setFreeze(false);$("prompt").style.display="none";
$("hw").textContent="Welcome, "+P.name+"!";$("hs").textContent="Level "+lvl()+" · "+P.xp+" XP · 🪙 "+P.coins+" · "+Object.keys(P.done).length+"/"+ORDER.length+" places completed"+(Object.keys(P.done).length?" · 🏅 "+ORDER.filter(function(i){return P.done[i]}).map(function(i){return LOCS[i].name+" Hero"}).join(", "):"");
$("grid").innerHTML=ORDER.map(function(id){var L=LOCS[id];return'<div class="loc" data-id="'+id+'"><div class="ic">'+L.icon+'</div><b>'+L.name+'</b><div class="sm">'+L.mis+'</div><span class="tag">'+L.lv+'</span> '+(P.done[id]?'<span class="tag">✓ Completed</span>':"")+'</div>'}).join("");
Array.prototype.forEach.call($("grid").querySelectorAll(".loc"),function(e){e.onclick=function(){brief(e.dataset.id)}});$("oHome").classList.add("on")}
var cur;function brief(id){cur=id;var L=LOCS[id];$("bi").textContent=L.icon;$("bt2").textContent=L.name+" – "+L.mis;$("bs").textContent=L.story;
$("bd").innerHTML="Difficulty: <b>"+L.lv+"</b> · Water needed: <b>"+L.need+" ml</b> · Time: <b>"+L.time+" s</b> · Freeze energy: <b>"+L.en+"</b><br>Goal: "+(L.plane?"activate the plane, start the flight and land at the landing zone.":"activate the "+L.tname+" and deliver it to the "+L.dname+".");$("oBrief").classList.add("on")}
$("bb").onclick=function(){$("oBrief").classList.remove("on")};$("bg").onclick=function(){start(cur)};
$("lo").onclick=function(){P=null;hideAll();$("oLogin").classList.add("on")};
Array.prototype.forEach.call(document.querySelectorAll(".sw"),function(b){b.onclick=function(){pcol=parseInt(b.dataset.c,16);Array.prototype.forEach.call(document.querySelectorAll(".sw"),function(x){x.classList.remove("sel")});b.classList.add("sel")}});
function login(){var n=$("nm").value.trim().slice(0,16);if(!n)return $("lm").textContent="Please type your name.";var s=null;try{s=JSON.parse(localStorage.getItem("osh2u_"+n.toLowerCase()))}catch(e){}
P=s&&s.name?s:{name:n,xp:0,coins:0,done:{}};if(!P.done)P.done={};P.col=pcol;persist();try{localStorage.setItem("osh2last",n)}catch(e){}$("lm").textContent="";showHome()}
$("lg").onclick=login;$("nm").addEventListener("keydown",function(e){if(e.key==="Enter")login()});
try{$("nm").value=localStorage.getItem("osh2last")||""}catch(e){}

/* ---------- mission start ---------- */
function start(id){hideAll();closeAll();M=LOCS[id];while(world.children.length)world.remove(world.children[0]);ring.scale.setScalar(1);E=M.build();tgt=E.tgt;rest=tgt.position.clone();
NORM.set(E.sky);sc.fog.near=E.fog[0];sc.fog.far=E.fog[1];S={stage:0,water:0,sel:[],pen:"idle",time:M.time,react:0,hint:0,fl:0,ft:0,left:Math.min(10,M.need+3)};
frozen=false;fa=0;gt=0;energy=M.en;vy=0;hintsUsed=0;yaw=E.yaw;pitch=.35;anim=0;
player.g.position.set(E.spawn[0],0,E.spawn[1]);player.g.visible=true;player.t.material.color.set(P.col||0x3b5bdb);
if(penGlow){sc.remove(penGlow);penGlow=null}drops.forEach(function(d){sc.remove(d.m)});drops=[];
wsg.position.set(E.W.x,E.wy,E.W.z);wsg.visible=false;cpm.position.set(E.cp[0],.05,E.cp[1]);
ring.position.set(E.D.c[0],.05,E.D.c[1]);edm.position.set(E.D.c[0],2,E.D.c[1]);
dbase=[];for(var i=0;i<DN;i++)dbase.push([E.bx[0]+Math.random()*(E.bx[1]-E.bx[0]),Math.random()*3.5,E.bx[2]+Math.random()*(E.bx[3]-E.bx[2]),Math.random()*6]);
$("fz").classList.remove("on");$("ft").style.display="none";$("react").style.display="none";$("pl").textContent=M.icon+" "+M.name;Array.prototype.forEach.call(document.querySelectorAll(".nd"),function(e){e.textContent=M.need});
buildTicks();setStage(0);document.body.classList.add("ig");playing=true;paused=false;ui=false;$("wt").textContent=0;toast("Mission: "+M.mis,2500)}
var dbase=[];

/* ---------- interactions ---------- */
function findNear(){near=null;if(!playing||ui||S.pen==="fly"){$("prompt").style.display="none";return}var best=2.8,tp=tgt.position;
function c(x,z,o,off){var d=dist(x,z)-(off||0);if(d<best){best=d;near=o}}
if(S.pen==="idle")c(rest.x,rest.z,{t:"tgt",l:"E: Inspect the "+M.tname},E.toff);
E.dec.forEach(function(d){c(d.x,d.z,{t:"dec",m:d.m,l:"E: Inspect"})});
if(frozen&&S.left>0)c(E.W.x,E.W.z,{t:"water",l:"E: Collect hidden water"});
if(S.pen==="active"&&S.fl<=0)c(tp.x,tp.z,{t:"pick",l:M.plane?"E: Start the flight":"E: Pick up the "+M.tname},E.toff);
if(!M.plane)c(E.D.x,E.D.z,{t:"dest",l:S.pen==="carry"?"E: Deliver the "+M.tname:"E: Talk"});
E.wr.forEach(function(w){c(w.x,w.z,{t:"wr",w:w,l:S.pen==="carry"&&w.c?"E: Give item":"E: Talk"})});
$("prompt").style.display=near?"block":"none";if(near)$("prompt").textContent=near.l}
function interact(){if(!near||!playing||ui||paused)return;anim=.5;var n=near;
if(n.t==="tgt"){if(S.stage>0)return toast("You already selected the "+M.tname+".");S.react=1;$("react").style.display="block";toast("Target selected – freeze within 1 second!")}
else if(n.t==="dec")toast(n.m);
else if(n.t==="water"){if(S.stage<2)return toast("Select the target first, then search for water.");if(S.water>0)return toast("You already carry the water – use it from the bag (I).");openWater()}
else if(n.t==="pick"){if(S.fl>0)return;if(M.plane){S.pen="fly";S.ft=0;setFreeze(false);player.g.visible=false;setStage(5);toast("✈ Engines on – flying to the landing zone!",3500)}else{S.pen="carry";setStage(5);toast("Picked up – deliver it to the "+M.dname+"!")}}
else if(n.t==="dest"){if(S.pen!=="carry")return toast(E.D.t);win()}
else if(n.t==="wr")toast(S.pen==="carry"&&n.w.c?n.w.c:n.w.t,3500)}
function openWater(){ui=true;wAmt=0;upd();$("wmsg").textContent="Fill the bottle until the level reaches the red "+M.need+" ml line. Too much? Pour back.";$("oWater").classList.add("on")}
function upd(){$("av").textContent=S.left-wAmt;$("sl").textContent=S.left-wAmt;$("wc").textContent=wAmt;$("bf").style.height=(wAmt*10)+"%"}
function buildTicks(){var h="";for(var k=0;k<=10;k++)h+='<div style="position:absolute;left:0;bottom:'+(k*10)+'%;transform:translateY(50%);font-size:12px;white-space:nowrap;'+(k===M.need?'color:#ff5c6c;font-weight:800':'')+'">— '+k+' ml'+(k===M.need?' ◀ needed':'')+'</div>';$("tk").innerHTML=h}
$("wm").onclick=function(){wAmt=Math.max(0,wAmt-1);upd()};$("wp").onclick=function(){wAmt=Math.min(S.left,10,wAmt+1);upd()};$("wp5").onclick=function(){wAmt=Math.min(S.left,10,wAmt+5);upd()};$("we").onclick=function(){wAmt=0;upd()};
$("wk").onclick=function(){if(wAmt!==M.need)return $("wmsg").textContent=wAmt<M.need?"Not enough – you need exactly "+M.need+" ml.":"Too much – you need exactly "+M.need+" ml.";
S.water=M.need;S.left-=M.need;$("wt").textContent=S.water;wsg.visible=S.left>0&&frozen;setStage(3);beep(520,.3);closeAll();toast("Collected "+M.need+" ml. Open the bag (I).")};
$("wx").onclick=closeAll;$("ix").onclick=closeAll;
function openInv(){if(!playing)return;ui=true;S.sel=[];renderInv();$("imsg").textContent="";$("oInv").classList.add("on")}
function renderInv(){var h="";if(S.water>0)h+='<div class="item'+(S.sel.indexOf("w")>-1?" sel":"")+'" data-k="w">💧 Water container · '+S.water+' ml</div>';
if(S.stage>=2)h+='<div class="item'+(S.sel.indexOf("p")>-1?" sel":"")+'" data-k="p">'+M.icon+' Target '+M.tname+(S.pen!=="idle"?" (activated)":"")+'</div>';
h+='<div class="item" style="cursor:default">💡 Free hints left: '+Math.max(0,3-hintsUsed)+'</div>';$("items").innerHTML=h;
Array.prototype.forEach.call($("items").querySelectorAll("[data-k]"),function(e){e.onclick=function(){var k=e.dataset.k,i=S.sel.indexOf(k);i>-1?S.sel.splice(i,1):S.sel.push(k);renderInv()}})}
function tint(g){g.traverse(function(o){if(o.material&&o.material.emissive)o.material.emissive.set(0x1188cc)})}
$("act").onclick=function(){var m=$("imsg");if(S.pen!=="idle")return m.textContent="Already activated.";
if(S.sel.indexOf("w")<0||S.sel.indexOf("p")<0)return m.textContent="Select the water container AND the target.";
if(S.water!==M.need)return m.textContent="You need exactly "+M.need+" ml of water.";
if(dist(rest.x,rest.z)>E.tr)return m.textContent="Walk closer to the "+M.tname+" first, then open the bag.";
S.water=0;S.pen="active";S.fl=1.4;
var a=player.g.localToWorld(new T.Vector3(.3,1,.3)),b=new T.Vector3(rest.x,rest.y+(M.plane?1.1:.3),rest.z);
for(var i=0;i<14;i++){var d=new T.Mesh(new T.SphereGeometry(.07,8,6),new T.MeshBasicMaterial({color:0x42d4ff}));sc.add(d);drops.push({m:d,a:a.clone(),b:b})}
var g=new T.Mesh(new T.TorusGeometry(M.plane?1.4:.25,.03,8,32),new T.MeshBasicMaterial({color:0x42d4ff}));penGlow=g;g.position.copy(b);sc.add(g);tint(tgt);
setStage(4);closeAll();toast("💧 The water flows into the "+M.tname+"…");$("wt").textContent=0};
function hint(){if(!playing||ui)return;var g=S.stage<2?0:S.stage===2?1:S.stage===3?2:3;if(hintsUsed>=3){if(P.coins<10)return toast("No free hints left. Extra hints cost 10 coins.");P.coins-=10;persist()}
toast("💡 "+M.hint[g][S.hint%2],4500);S.hint++;hintsUsed++}
function win(){playing=false;S.pen="done";setStage(6);if(document.exitPointerLock)document.exitPointerLock();var tb=Math.floor(S.time/10),first=!P.done[M.id],xp=200+(first?100:0),co=100+tb+(first?50:0);
var ol=lvl();P.xp+=xp;P.coins+=co;P.done[M.id]=1;persist();$("prompt").style.display="none";
$("et").textContent="🏆 MISSION COMPLETED!";$("eb").innerHTML=M.name+" – "+M.mis+"<br>+"+xp+" XP · +"+co+" coins (time bonus "+tb+")"+(first?"<br>🏅 Badge: "+M.name+" Hero":"")+(Object.keys(P.done).length===ORDER.length?"<br>🌟 Master Hero – all places done!":"")+"<br>Level "+lvl()+(lvl()>ol?" – LEVEL UP! 🎉":"");$("er").textContent="Play again";$("oEnd").classList.add("on")}
function lose(){playing=false;if(document.exitPointerLock)document.exitPointerLock();$("et").textContent="⌛ Time ran out";$("eb").textContent="You didn’t finish in time. Try again!";$("er").textContent="Retry";$("oEnd").classList.add("on")}
$("er").onclick=function(){start(M.id)};$("eh").onclick=showHome;$("rs").onclick=closeAll;$("rt").onclick=function(){start(M.id)};$("ph").onclick=showHome;
function pause(){if(!playing)return;paused=ui=true;$("oPause").classList.add("on")}
function doF(){if(!playing||ui)return;if(S.react>0){S.react=0;$("react").style.display="none";if(S.stage===0){setFreeze(true);if(frozen){setStage(2);toast("❄ Frozen! Search for the hidden water.")}}return}setFreeze(!frozen)}
function jump(){if(player.g.position.y<=.001&&playing&&!ui)vy=5.5}
$("bP").onclick=pause;$("bI").onclick=openInv;$("bH").onclick=hint;$("bE").onclick=interact;$("bF").onclick=doF;$("bJ").onclick=jump;
Array.prototype.forEach.call(document.querySelectorAll("button"),function(b){b.addEventListener("mousedown",function(e){e.preventDefault()});b.addEventListener("click",function(){b.blur()})});
addEventListener("keydown",function(e){if(e.target&&e.target.tagName==="INPUT")return;var k=e.code;keys[k]=true;if(playing&&(k.indexOf("Arrow")===0||k==="Enter"||k==="Space"))e.preventDefault();
if(k==="KeyE"||k==="Enter")interact();if(k==="KeyF")doF();if(k==="KeyI")(ui?closeAll():openInv());if(k==="KeyH")hint();if(k==="Escape")(paused?closeAll():pause());if(k==="Space")jump()});
addEventListener("keyup",function(e){keys[e.code]=false});addEventListener("blur",function(){keys={}});
R.domElement.addEventListener("click",function(){if(playing&&!ui&&!("ontouchstart"in window)&&R.domElement.requestPointerLock)R.domElement.requestPointerLock()});
addEventListener("mousemove",function(e){if(playing&&(document.pointerLockElement||e.buttons)){yaw-=e.movementX*.0028;pitch=Math.max(-.2,Math.min(1.1,pitch+e.movementY*.0025))}});
var jx=0,jz=0,jid=null,lid=null,lx=0,ly=0,joy=$("joy");if("ontouchstart"in window)joy.style.display="block";
joy.addEventListener("touchstart",function(e){jid=e.changedTouches[0].identifier;e.preventDefault()},{passive:false});
joy.addEventListener("touchmove",function(e){for(var i=0;i<e.changedTouches.length;i++){var t=e.changedTouches[i];if(t.identifier===jid){var r=joy.getBoundingClientRect(),dx=(t.clientX-r.left-55)/55,dy=(t.clientY-r.top-55)/55,m=Math.min(1,Math.hypot(dx,dy)),a=Math.atan2(dy,dx);jx=Math.cos(a)*m;jz=Math.sin(a)*m;joy.firstChild.style.transform="translate("+jx*30+"px,"+jz*30+"px)"}}e.preventDefault()},{passive:false});
joy.addEventListener("touchend",function(){jid=null;jx=jz=0;joy.firstChild.style.transform=""});
R.domElement.addEventListener("touchstart",function(e){var t=e.changedTouches[0];if(t.clientX>innerWidth/2){lid=t.identifier;lx=t.clientX;ly=t.clientY}});
R.domElement.addEventListener("touchmove",function(e){for(var i=0;i<e.changedTouches.length;i++){var t=e.changedTouches[i];if(t.identifier===lid){yaw-=(t.clientX-lx)*.005;pitch=Math.max(-.2,Math.min(1.1,pitch+(t.clientY-ly)*.004));lx=t.clientX;ly=t.clientY}}});

/* ---------- loop ---------- */
var last=performance.now(),tc=new T.Color(),hc=new T.Color(0x6fa8ff);
function loop(now){requestAnimationFrame(loop);var dt=Math.min(.05,(now-last)/1000);last=now;var rt=now/1000;
if(E&&S&&!paused&&playing){
 fa+=((frozen?1:0)-fa)*Math.min(1,dt*4);gt+=dt*(1-fa);var p=player.g.position;
 if(!ui&&S.pen!=="fly"){var f=(keys.ArrowUp?1:0)-(keys.ArrowDown?1:0)-jz,r=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0)+jx;
  var mx=-Math.sin(yaw)*f+Math.cos(yaw)*r,mz=-Math.cos(yaw)*f-Math.sin(yaw)*r,m=Math.hypot(mx,mz),sp=(keys.ShiftLeft||keys.ShiftRight)?6.5:3.8;
  if(m>.05){mx/=Math.max(1,m);mz/=Math.max(1,m);p.x+=mx*sp*dt;p.z+=mz*sp*dt;player.g.rotation.y=Math.atan2(mx,mz);walk+=dt*sp*2.2}else walk=0;
  E.cols.forEach(function(c){var dx=p.x-c[0],dz=p.z-c[1],d=Math.hypot(dx,dz);if(d<c[2]&&d>.001){p.x=c[0]+dx/d*c[2];p.z=c[1]+dz/d*c[2]}});
  p.x=Math.max(E.bx[0],Math.min(E.bx[1],p.x));p.z=Math.max(E.bx[2],Math.min(E.bx[3],p.z));
  vy-=14*dt;p.y=Math.max(0,p.y+vy*dt);if(p.y===0&&vy<0)vy=0;
  var sw=m>.05?Math.sin(walk)*.8:0;player.l[0].rotation.x=sw;player.l[1].rotation.x=-sw;player.a[0].rotation.x=-sw*.8;player.a[1].rotation.x=S.pen==="carry"?-1.1:sw*.8;
  if(anim>0){anim-=dt;player.a[0].rotation.x=-1.4}}
 if(frozen){energy-=5*dt;if(energy<=0){energy=0;setFreeze(false);toast("Freeze energy depleted!")}}else energy=Math.min(100,energy+2*dt);
 if(dist(E.cp[0],E.cp[1])<1.1)energy=Math.min(100,energy+30*dt);
 if(S.react>0){S.react-=dt;$("rb").style.transform="scaleX("+Math.max(0,S.react)+")";if(S.react<=0){S.react=0;$("react").style.display="none";toast("Too slow! Select the target again and freeze within 1 second.")}}
 if(!ui&&S.pen!=="fly"){S.time-=dt;if(S.time<=0){S.time=0;lose()}}
 E.anim(gt);
 var dd=dug.attributes.position.array;for(var i=0;i<DN;i++){var b=dbase[i];dd[i*3]=b[0]+Math.sin(gt*.3+b[3])*.5;dd[i*3+1]=(b[1]+gt*.1*(1+b[3]/6))%3.8;dd[i*3+2]=b[2]+Math.cos(gt*.25+b[3])*.5}dug.attributes.position.needsUpdate=true;
 wsg.visible=frozen&&S.left>0;pool.material.opacity=.6+.3*Math.sin(rt*3);
 /* flow, float, carry, fly */
 if(S.fl>0){S.fl=Math.max(0,S.fl-dt);var u=1-S.fl/1.4;drops.forEach(function(d,i){var q=Math.max(0,Math.min(1,u*1.4-i*.03));d.m.position.lerpVectors(d.a,d.b,q);d.m.position.y+=Math.sin(q*Math.PI)*.6});
  if(S.fl===0){drops.forEach(function(d){sc.remove(d.m)});drops=[];beep(660,.5);toast(M.plane?"✨ The plane powers up! Walk to it and press E to start the flight.":"✨ It absorbed the water and lights up! Walk to it and press E.",3800)}}
 if(E.prop&&(S.pen==="active"||S.pen==="fly")&&S.fl<=0)E.prop.rotation.x=rt*40;
 if(S.pen==="active"&&S.fl<=0){if(!M.plane){tgt.position.y=rest.y+.55+Math.sin(rt*2)*.08;tgt.rotation.y=rt;if(penGlow)penGlow.position.copy(tgt.position)}else if(penGlow){penGlow.position.set(rest.x,rest.y+1.1,rest.z);penGlow.rotation.y=rt*2}}
 if(S.pen==="carry"){tgt.position.copy(player.g.localToWorld(new T.Vector3(.3,.95,.35)));tgt.rotation.y=player.g.rotation.y;if(penGlow)penGlow.position.copy(tgt.position)}
 if(S.pen==="fly"){S.ft+=dt;var uu=Math.min(1,S.ft/10);tgt.position.set(rest.x+(E.D.x-rest.x)*uu,4.5*Math.sin(Math.PI*uu),rest.z);tgt.rotation.z=Math.cos(Math.PI*uu)*.25;if(penGlow)penGlow.position.set(tgt.position.x,tgt.position.y+1.1,tgt.position.z);if(uu>=1)win()}
 tmk.visible=S.stage===0;tmk.position.set(E.mk[0],E.mk[1]+Math.sin(rt*3)*.08,E.mk[2]);tmk.rotation.y=rt*2;
 var sd=(S.pen==="carry")||(M.plane&&S.stage>=4&&S.pen!=="done");edm.visible=ring.visible=sd;edm.position.y=2+Math.sin(rt*3)*.15;cpm.rotation.z=rt;
 findNear();
 $("tm").textContent=Math.ceil(S.time);$("en").style.width=energy+"%";$("st").textContent="Lv "+lvl()+" · "+P.xp+" XP · 🪙 "+P.coins;
 sc.background.copy(NORM).lerp(FRZ,fa);sc.fog.color.copy(sc.background);hemi.color.setHex(0xffffff).lerp(hc,fa);hemi.intensity=.8-.3*fa;sun.intensity=.9-.6*fa}
if(E){var q=player.g.position,cd=5.2,ch=Math.cos(pitch)*cd,cx=q.x+Math.sin(yaw)*ch,cz=q.z+Math.cos(yaw)*ch,cy=q.y+1.5+Math.sin(pitch)*cd;
 if(S&&S.pen==="fly"||(S&&S.pen==="done"&&M.plane)){var t=tgt.position;cam.position.set(t.x-7,t.y+3.5,t.z+11);cam.lookAt(t.x+2,t.y+1,t.z)}
 else{if(E.clamp){cx=Math.max(E.bx[0]-.2,Math.min(E.bx[1]+.2,cx));cz=Math.max(E.bx[2]-.2,Math.min(E.bx[3]+.2,cz))}cam.position.set(cx,Math.min(E.cy,Math.max(.4,cy)),cz);cam.lookAt(q.x,q.y+1.2,q.z)}}
else{cam.position.set(0,3,8);cam.lookAt(0,1,0)}
R.render(sc,cam);O.booted=true;}
requestAnimationFrame(loop);
/* test/debug hook (read-only helpers used by automated tests) */
O.debug={S:function(){return S},M:function(){return M},E:function(){return E},rest:function(){return rest},player:player,frozen:function(){return frozen},energy:function(){return energy},P:function(){return P},
tp:function(x,z){player.g.position.x=x;player.g.position.z=z},setTime:function(t){S.time=t}};
})();
