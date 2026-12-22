/* ENGINE: renderer, scene, lights, helpers, human model, shared markers */
(function(){
var $=function(i){return document.getElementById(i)};
var O=window.OSH={ok:false,booted:false,$:$};
O.fatal=function(){$("err").classList.add("on")};
window.addEventListener("error",function(){if(!O.booted)O.fatal()});
if(!window.THREE){O.fatal();return}
var T=THREE,R;try{R=new T.WebGLRenderer({antialias:true})}catch(e){O.fatal();return}
R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;document.body.appendChild(R.domElement);
var sc=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.1,120),NORM=new T.Color(0xcfe3ff),FRZ=new T.Color(0x1b4a9c);
sc.background=NORM.clone();sc.fog=new T.Fog(0xcfe3ff,14,34);
var hemi=new T.HemisphereLight(0xffffff,0x887766,.8);sc.add(hemi);
var sun=new T.DirectionalLight(0xfff2d6,.9);sun.position.set(-6,12,6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);var s2=sun.shadow.camera;s2.left=-22;s2.right=22;s2.top=18;s2.bottom=-18;s2.far=50;sc.add(sun);
var world=new T.Group();sc.add(world);
function resize(){R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}addEventListener("resize",resize);resize();
function mat(c){return new T.MeshStandardMaterial({color:c,roughness:.8})}
function B(w,h,d,c,x,y,z,p){var m=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;(p||world).add(m);return m}
function Cy(r,h,c,x,y,z,p,rt){var m=new T.Mesh(new T.CylinderGeometry(rt==null?r:rt,r,h,16),mat(c));m.position.set(x,y,z);m.castShadow=true;(p||world).add(m);return m}
function Sp(r,c,x,y,z,p){var m=new T.Mesh(new T.SphereGeometry(r,14,10),mat(c));m.position.set(x,y,z);m.castShadow=true;(p||world).add(m);return m}
function human(sh,sk){var g=new T.Group();function part(geo,c,x,y,z,p){var m=new T.Mesh(geo,mat(c));m.position.set(x,y,z);m.castShadow=true;(p||g).add(m);return m}
var t=part(new T.BoxGeometry(.5,.7,.28),sh,0,1.05,0),head=part(new T.SphereGeometry(.17,16,12),sk,0,1.55,0);part(new T.SphereGeometry(.175,16,8,0,6.3,0,1.5),0x2b1d14,0,1.57,-.01);
var l=[],a=[];for(var s=-1;s<=1;s+=2){var lp=new T.Group();lp.position.set(s*.13,.7,0);g.add(lp);part(new T.BoxGeometry(.2,.7,.22),0x2d3a5a,0,-.35,0,lp);l.push(lp);
var ap=new T.Group();ap.position.set(s*.33,1.35,0);g.add(ap);part(new T.BoxGeometry(.14,.6,.14),sh,0,-.28,0,ap);part(new T.SphereGeometry(.07,8,6),sk,0,-.6,0,ap);a.push(ap)}
return{g:g,head:head,l:l,a:a,t:t}}
function put(h,x,z,ry){h.g.position.set(x,0,z);h.g.rotation.y=ry||0;world.add(h.g);return h}
function sit(h,x,z,ry){put(h,x,z,ry);h.g.position.y=-.22;h.l.forEach(function(l){l.rotation.x=-1.45});h.a.forEach(function(a){a.rotation.x=-.9});return h}
function wa(h,t){var s=Math.sin(t)*.6;h.l[0].rotation.x=s;h.l[1].rotation.x=-s;h.a[0].rotation.x=-s*.6;h.a[1].rotation.x=s*.6}
var player=human(0x3b5bdb,0xe0ac82);sc.add(player.g);B(.4,.5,.2,0x1b2437,0,1.05,-.25,player.g);

/* shared markers */
var tmk=new T.Mesh(new T.OctahedronGeometry(.14),new T.MeshBasicMaterial({color:0xffc400}));sc.add(tmk);
var edm=new T.Mesh(new T.ConeGeometry(.25,.6,4),new T.MeshBasicMaterial({color:0xffc400}));edm.rotation.x=Math.PI;sc.add(edm);
var ring=new T.Mesh(new T.RingGeometry(.5,.7,32),new T.MeshBasicMaterial({color:0xffc400,side:T.DoubleSide}));ring.rotation.x=-Math.PI/2;sc.add(ring);
var cpm=new T.Mesh(new T.RingGeometry(.6,.8,32),new T.MeshBasicMaterial({color:0x4ef0a0,side:T.DoubleSide}));cpm.rotation.x=-Math.PI/2;sc.add(cpm);
var wsg=new T.Group();sc.add(wsg);var pool=new T.Mesh(new T.CylinderGeometry(.5,.5,.08,24),new T.MeshBasicMaterial({color:0x42d4ff,transparent:true,opacity:.8}));pool.position.y=.06;wsg.add(pool);
var wl=new T.PointLight(0x42d4ff,1.8,6);wl.position.y=1;wsg.add(wl);
var dg=new T.BufferGeometry(),dp=new Float32Array(120);for(var i=0;i<40;i++){var a=i*2.4,r=.1+(i%7)*.06;dp[i*3]=Math.cos(a)*r;dp[i*3+1]=.1+i/40*1.3;dp[i*3+2]=Math.sin(a)*r}
dg.setAttribute("position",new T.BufferAttribute(dp,3));wsg.add(new T.Points(dg,new T.PointsMaterial({color:0x8fe6ff,size:.08})));wsg.visible=false;
var DN=160,dug=new T.BufferGeometry(),dbase=[];dug.setAttribute("position",new T.BufferAttribute(new Float32Array(DN*3),3));sc.add(new T.Points(dug,new T.PointsMaterial({color:0xffffff,size:.05,transparent:true,opacity:.7})));


O.T=T;O.R=R;O.sc=sc;O.cam=cam;O.NORM=NORM;O.FRZ=FRZ;O.hemi=hemi;O.sun=sun;O.world=world;O.mat=mat;O.B=B;O.Cy=Cy;O.Sp=Sp;
O.human=human;O.put=put;O.sit=sit;O.wa=wa;O.player=player;O.tmk=tmk;O.edm=edm;O.ring=ring;O.cpm=cpm;O.wsg=wsg;O.pool=pool;O.dug=dug;O.DN=DN;
O.ok=true;
})();
