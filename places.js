/* PLACES: the four environments and their missions (data-driven) */
(function(){
var O=window.OSH;if(!O||!O.ok)return;
var T=O.T,world=O.world,mat=O.mat,B=O.B,Cy=O.Cy,Sp=O.Sp,human=O.human,put=O.put,sit=O.sit,wa=O.wa,ring=O.ring;
/* ---------- environments ---------- */
function mk(bx,cy,sky,fog,spawn,cp){return{bx:bx,cy:cy,sky:sky,fog:fog,spawn:spawn,cp:cp,cols:[],dec:[],wr:[],nm:[],tr:3.5,toff:0,wy:0,yaw:0,clamp:0,prop:null}}
function tree(E,x,z){Cy(.3,2,0x6b4423,x,1,z);Sp(1.6,0x2f8f3a,x,3.2,z);E.cols.push([x,z,.6])}
function bClass(){var E=mk([-7.5,7.5,-5.5,5.5],3.8,0xcfe3ff,[14,34],[5.5,4.5],[6.2,4.4]);E.clamp=1;E.yaw=0;
B(16,.2,12,0xb08a5c,0,-.1,0);B(16,.2,12,0xe8ecf2,0,4.1,0);B(16,4,.2,0xe9e4d6,0,2,-6);B(16,4,.2,0xe9e4d6,0,2,6);B(.2,4,12,0xe9e4d6,-8,2,0);B(.2,4,12,0xe9e4d6,8,2,0);
B(6,1.6,.1,0x1f4d3a,0,2,-5.85);B(6.2,.1,.15,0x8a6a40,0,1.15,-5.8);B(1.4,2.4,.1,0x6b4423,6.5,1.2,5.88);
for(var i=0;i<3;i++)B(.05,1.5,2,0x9fd4ff,-7.88,2.3,-3.5+i*3.5).material.emissive.set(0x4a7bb0);
var sh=[0xd9534f,0x5cb85c,0xf0ad4e,0x5bc0de,0x9b59b6,0xe67e22],ci=0;
[-4.5,-1.5,1.5].forEach(function(x,xi){[-2,.5,3].forEach(function(z,zi){
B(1.4,.08,.8,0x9a6b3b,x,.75,z);B(1.3,.7,.06,0x6b4a2b,x,.37,z-.3);B(.5,.05,.45,0x3b6ea5,x,.45,z+.85);B(.5,.5,.05,0x3b6ea5,x,.7,z+1.07);E.cols.push([x,z,.85]);
var t=xi==2&&zi==2;if(!t&&(xi+zi)%2==0)E.nm.push(sit(human(sh[ci++%6],0xd2a077),x,z+.85,Math.PI));
var p=new T.Group(),m=Cy(.018,.16,t?0x2a3a9a:0x777777,0,0,0,p);m.rotation.z=Math.PI/2;p.position.set(x+.2,.82,z);world.add(p);
if(t){E.tgt=p;E.mk=[x+.2,1.3,z]}else E.dec.push({x:x+.2,z:z,m:"That isn’t the student’s pen. Look for the ◆ marker."})})});
B(1.5,.75,.7,0x7a5230,-5.5,.37,-4.2);E.cols.push([-5.5,-4.2,1]);var te=put(human(0x2f4858,0xc99471),-1,-3.2);
B(1.6,.75,.9,0xc08a4a,6.3,.37,-2.8);E.cols.push([6.3,-2.8,.95]);B(.4,.01,.3,0xffffff,6.3,.8,-2.7);sit(human(0x4cc9f0,0xe0ac82),6.3,-1.9,Math.PI);
B(.5,2.6,3,0x6b4423,-7.3,1.3,3.2);for(i=0;i<4;i++)for(var j=0;j<7;j++)B(.3,.3,.22,[0xc0392b,0x2980b9,0x27ae60,0xf1c40f][(i+j)%4],-7,.4+i*.6,2+j*.4);
E.cols.push([-7.3,2.3,.9],[-7.3,3.2,.9],[-7.3,4.1,.9]);E.W={x:-7.45,z:5.2};
E.D={x:6.3,z:-1.6,c:[6.3,-1.0],t:"Student: “I can’t start my exam without my pen!”"};
E.wr.push({x:-5.5,z:-3.3,t:"Teacher: “The exam is on. Someone must help our student.”",c:"Teacher: “That isn’t for me – the exam desk is on the right wall.”"});
E.anim=function(gt){te.g.position.x=-1+3.5*Math.sin(gt*.4);te.g.rotation.y=Math.cos(gt*.4)>0?Math.PI/2:-Math.PI/2;wa(te,gt*5);E.nm.forEach(function(n,i){n.head.rotation.y=Math.sin(gt*.8+i)*.4;n.a[1].rotation.x=-.9+Math.sin(gt*6+i)*.15})};return E}

function bGarden(){var E=mk([-12.5,12.5,-9.5,9.5],8,0x9fd8ff,[26,70],[0,7.5],[3,8]);
B(34,.2,28,0x5fa04e,0,-.1,0);B(3,.03,20,0xd9c9a0,0,.01,0);B(26,.8,.1,0xffffff,0,.4,-10.2);B(26,.8,.1,0xffffff,0,.4,10.2);B(.1,.8,20,0xffffff,-13.2,.4,0);B(.1,.8,20,0xffffff,13.2,.4,0);
[[-10,-7],[10,7],[-11,6],[11,-1],[-6,-9],[3,9],[-11,-2]].forEach(function(p){tree(E,p[0],p[1])});
[[-6,-4],[6,-3],[-4,5]].forEach(function(b,k){B(4,.15,1.5,0x6b4a2b,b[0],.07,b[1]);for(var i=0;i<14;i++)Sp(.13,[0xff4d6d,0xffd166,0xf78fb3,0xffffff][(i+k)%4],b[0]-1.8+i*.28,.3,b[1]+(i%2?.3:-.3))});
Cy(2.2,.5,0xb8bcc2,0,.25,0);Cy(1.9,.1,0x4aa8d8,0,.47,0);Cy(.3,1.4,0xb8bcc2,0,1.1,0);Cy(.8,.2,0xb8bcc2,0,1.8,0);E.cols.push([0,0,2.4]);E.W={x:0,z:-1.3};E.wy=.5;
B(2,.1,.6,0x8a5a2b,-8,.45,3.5);B(.1,.45,.5,0x5a3a22,-8.8,.22,3.5);B(.1,.45,.5,0x5a3a22,-7.2,.22,3.5);
var k=new T.Group();var ro=new T.Mesh(new T.TorusGeometry(.1,.025,8,16),mat(0xffc400));ro.rotation.x=Math.PI/2;k.add(ro);B(.3,.03,.03,0xffc400,.22,0,0,k);k.position.set(-8,.56,3.5);world.add(k);E.tgt=k;E.mk=[-8,1.3,3.5];
B(.5,.4,.3,0x2e7d32,-5,.2,7);B(.4,.06,.06,0x2e7d32,-4.7,.4,7);E.dec.push({x:-5,z:7,m:"That’s a watering can, not the key."});B(.5,.05,.12,0xaaaaaa,6,.05,6);E.dec.push({x:6,z:6,m:"A trowel – not the key."});
B(4,3,3,0x9c6b3c,10,1.5,-7);B(4.4,.3,3.4,0x5a3a22,10,3.1,-7);E.cols.push([10,-7,2.6]);var g=put(human(0x2e7d32,0xc99471),8,-5.3,0);
var v=put(human(0xd6336c,0xd2a077),-3,-6,0);E.wr.push({x:-3,z:-6,t:"Visitor: “Lovely garden! The gardener is by the shed.”",c:"Visitor: “That key looks like the gardener’s – he’s by the shed!”"});
E.D={x:8,z:-4,c:[8,-3.4],t:"Gardener: “I can’t open the shed – I lost my key!”"};
E.anim=function(gt){g.head.rotation.y=Math.sin(gt*.7)*.5;g.a[1].rotation.x=Math.sin(gt*2)*.4;v.g.rotation.y=Math.sin(gt*.3)*.8;v.head.rotation.y=Math.sin(gt)*.3};return E}

function bPlay(){var E=mk([-12.5,12.5,-9.5,9.5],8,0xa9e0ff,[26,70],[0,7],[-3,8]);
B(34,.2,28,0x8ab86a,0,-.1,0);B(5,.12,5,0xe8d49a,-8,.03,-6);
B(.15,3,.15,0x3b6ea5,-10.5,1.5,3);B(.15,3,.15,0x3b6ea5,-7.5,1.5,3);B(3.3,.15,.15,0x3b6ea5,-9,3,3);E.cols.push([-10.5,3,.4],[-7.5,3,.4]);
var sw=[-9.5,-8.5].map(function(x){var g=new T.Group();g.position.set(x,3,3);B(.04,2,.04,0x444,0,-1,0,g);B(.5,.06,.25,0xf0ad4e,0,-2,0,g);world.add(g);return g});
B(1.2,2.2,1,0xf0c419,4,1.1,-6.2);B(1,.12,3.6,0xd9534f,4,1.15,-4.2).rotation.x=.53;E.cols.push([4,-6.2,1.1]);
var pl=new T.Group();pl.position.set(8,.45,4);B(4,.12,.5,0x2b6cb0,0,0,0,pl);world.add(pl);B(.3,.45,.5,0x555555,8,.22,4);E.cols.push([8,4,1]);
[-3,3].forEach(function(x){B(.12,2.2,.12,0xffffff,x,1.1,-9)});B(6.1,.12,.12,0xffffff,0,2.2,-9);var net=B(6,2.2,.02,0xdddddd,0,1.1,-9.4);net.material.transparent=true;net.material.opacity=.3;
var kids=[0xff6b6b,0x4dabf7,0xffd43b].map(function(c){return put(human(c,0xe0ac82),0,0,0)});
B(2,.1,.6,0x8a5a2b,-4,.45,6);B(.1,.45,.5,0x5a3a22,-4.8,.22,6);B(.1,.45,.5,0x5a3a22,-3.2,.22,6);
var w=new T.Group();var c1=Cy(.06,.22,0xffd400,0,0,0,w);c1.rotation.z=Math.PI/2;Sp(.1,0xffd400,.12,0,0,w);w.position.set(-4,.58,6);world.add(w);E.tgt=w;E.mk=[-4,1.3,6];
[[5,6],[-2,-2.5],[9,-6]].forEach(function(p){Sp(.25,0xffffff,p[0],.25,p[1]);E.dec.push({x:p[0],z:p[1],m:"That’s a football, not the coach’s whistle."})});
E.W={x:4,z:-8};put(human(0x1c7ed6,0xc99471),1.5,-7.8,0);E.D={x:1.5,z:-6.6,c:[1.5,-6],t:"Coach: “Where is my whistle? We can’t start the game!”"};
var par=put(human(0x862e9c,0xd2a077),10,-2,-1.5);E.wr.push({x:10,z:-2,t:"Parent: “The coach lost his whistle near the goal.”",c:"Parent: “Take it to the coach at the goal!”"});
E.anim=function(gt){sw.forEach(function(s,i){s.rotation.x=Math.sin(gt*1.6+i*1.2)*.5});pl.rotation.z=Math.sin(gt*.9)*.22;
kids.forEach(function(k,i){var r=3+i*1.3,a=gt*(.7-i*.1)+i*2;k.g.position.set(-1+Math.cos(a)*r,0,Math.sin(a)*r);k.g.rotation.y=-a;wa(k,gt*9)});par.head.rotation.y=Math.sin(gt*.5)*.4};return E}

function plane(col,s){var g=new T.Group(),f=Cy(.55,4.6,col,0,1.1,0,g);f.rotation.z=Math.PI/2;var n=Cy(.55,.9,col,2.7,1.1,0,g,0);n.rotation.z=-Math.PI/2;
B(1.1,.1,7.2,0x2b6cb0,.3,1.15,0,g);B(.9,1.3,.1,0x2b6cb0,-2.2,1.8,0,g);B(.7,.08,2.4,0x2b6cb0,-2.2,1.25,0,g);B(.8,.4,.9,0x223a5e,.9,1.55,0,g);
[[.8,.8],[.8,-.8],[-1.8,0]].forEach(function(w){Cy(.2,.15,0x222222,w[0],.2,w[1],g).rotation.x=Math.PI/2});
var pr=new T.Group();pr.position.set(3.2,1.1,0);Sp(.12,0x222222,0,0,0,pr);B(.05,1.5,.18,0x222222,0,0,0,pr);B(.05,.18,1.5,0x222222,0,0,0,pr);g.add(pr);g.scale.setScalar(s);return{g:g,pr:pr}}
function bAero(){var E=mk([-15,19,-8.8,8.8],12,0x8fc8ff,[30,90],[6,6.5],[9,6.5]);E.yaw=Math.PI/2;E.tr=6;E.toff=1.8;
B(46,.2,24,0x6b7078,2,-.1,0);B(40,.02,5,0x3b3f46,2,.01,2);for(var x=-16;x<=20;x+=3)B(1.4,.03,.2,0xffffff,x,.02,2);
B(10,5,8,0xcfd4dc,-12,2.5,-6);B(6,4,.1,0x1d2229,-12,2,-1.95);E.cols.push([-12,-6,5.2]);
Cy(.8,8,0xe8e8e8,12,4,-7);B(3,1.5,3,0x9fd8ff,12,8.7,-7);E.cols.push([12,-7,1.3]);
[-3,0].forEach(function(x){Cy(1.2,3,0xdd4444,x,1.5,-6);E.cols.push([x,-6,1.3])});E.W={x:-1.5,z:-8};
var p=plane(0xf2f4f7,1);p.g.position.set(-8,0,2);world.add(p.g);E.tgt=p.g;E.prop=p.pr;E.mk=[-8,3.4,2];E.cols.push([-8,2,3.2]);
var d=plane(0xcc3333,.55);d.g.position.set(8,0,-3);d.g.rotation.y=.6;world.add(d.g);E.cols.push([8,-3,2]);E.dec.push({x:8,z:-3,m:"That plane is grounded for repairs. Find the glowing target plane!"});
var e1=put(human(0xff9f1c,0xd2a077),-5,-3,0),e2=put(human(0xff9f1c,0xc99471),3,-3,0);
var pi=put(human(0x1c3d6e,0xe0ac82),9,5,Math.PI);E.wr.push({x:9,z:5,t:"Pilot: “Get that plane running – it must reach the landing zone!”",c:""});
E.D={x:17,z:2,c:[17,2]};
ring.scale.setScalar(2);E.anim=function(gt){e1.g.position.x=-5+3*Math.sin(gt*.5);e1.g.rotation.y=Math.cos(gt*.5)>0?Math.PI/2:-Math.PI/2;wa(e1,gt*5);e2.g.position.x=3+2*Math.sin(gt*.4+1);e2.g.rotation.y=Math.cos(gt*.4+1)>0?Math.PI/2:-Math.PI/2;wa(e2,gt*5);pi.head.rotation.y=Math.sin(gt*.6)*.5};return E}

var LOCS={
classroom:{id:"classroom",name:"Classroom",icon:"🏫",mis:"The Missing Pen",lv:"Easy",need:5,time:240,en:100,tname:"pen",dname:"exam desk",build:bClass,story:"A student in the exam corner has lost his pen. Find the right pen, freeze time, discover the hidden water and bring the pen to life.",
 hint:[["The pen is on a student desk at the front-right.","Look for the yellow ◆ above one pen."],["Freeze time. Hidden water glows only in frozen time.","Check behind the tall bookshelf on the left wall."],["Open the bag (I): select the water AND the pen.","Stand close to the pen, then Activate."],["Take the glowing pen to the exam desk on the right wall.","Follow the yellow arrow."]]},
garden:{id:"garden",name:"Garden",icon:"🌳",mis:"The Garden Key",lv:"Medium",need:3,time:220,en:90,tname:"garden key",dname:"gardener at the shed",build:bGarden,story:"The gardener lost the key to the tool shed. Find the golden key on a bench, freeze time, find the water hidden in the fountain and deliver the key.",
 hint:[["The key lies on a wooden bench on the left side.","Look for the yellow ◆."],["Freeze time. The water is hidden inside the fountain.","Walk to the fountain in the middle."],["Open the bag (I): water + key, then Activate.","Stand next to the key."],["The gardener waits by the shed at the right side.","Follow the yellow arrow."]]},
playground:{id:"playground",name:"Playground",icon:"🛝",mis:"The Coach’s Whistle",lv:"Medium",need:4,time:200,en:90,tname:"coach’s whistle",dname:"coach at the goal",build:bPlay,story:"The coach lost his whistle and the match cannot start. Find it on the bench, freeze the playground, find the water hidden behind the slide and deliver it.",
 hint:[["The whistle is on a bench near the front.","Look for the yellow ◆. Footballs are decoys."],["Freeze time. Water hides behind the red slide.","Walk around the slide tower."],["Open the bag (I): water + whistle, then Activate.","Stand next to the whistle."],["The coach stands at the football goal.","Follow the yellow arrow."]]},
aero:{id:"aero",name:"Aerospace",icon:"✈️",mis:"Wake the Aircraft",lv:"Hard",need:7,time:300,en:75,plane:true,tname:"plane",dname:"landing zone",build:bAero,story:"The airfield is frozen and the mission plane cannot start. Freeze time, find the water hidden behind the fuel tanks, pour it into the plane, start the flight and land it at the landing zone.",
 hint:[["The big white plane on the runway is the target.","The red plane is grounded – ignore it."],["Freeze time. Water hides behind the red fuel tanks.","Check the back side of the tanks."],["Open the bag (I): water + plane. Stand near the plane.","You need 7 ml – fill the bottle to the red line."],["Press E next to the glowing plane to start the flight.","It flies by itself to the landing zone."]]}};
var ORDER=["classroom","garden","playground","aero"];


O.LOCS=LOCS;O.ORDER=ORDER;
})();
