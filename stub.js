(function(){
function V3(x,y,z){this.x=x||0;this.y=y||0;this.z=z||0}
V3.prototype={set:function(x,y,z){this.x=x;this.y=y;this.z=z;return this},copy:function(v){this.x=v.x;this.y=v.y;this.z=v.z;return this},clone:function(){return new V3(this.x,this.y,this.z)},
lerpVectors:function(a,b,t){this.x=a.x+(b.x-a.x)*t;this.y=a.y+(b.y-a.y)*t;this.z=a.z+(b.z-a.z)*t;return this},setScalar:function(s){this.x=this.y=this.z=s;return this}};
function Col(h){this.r=this.g=this.b=0;if(h!=null)this.set(h)}
Col.prototype={set:function(h){if(h&&h.r!=null)return this.copy(h);this.r=((h>>16)&255)/255;this.g=((h>>8)&255)/255;this.b=(h&255)/255;return this},setHex:function(h){return this.set(h)},
copy:function(c){this.r=c.r;this.g=c.g;this.b=c.b;return this},clone:function(){return new Col().copy(this)},lerp:function(c,t){this.r+=(c.r-this.r)*t;this.g+=(c.g-this.g)*t;this.b+=(c.b-this.b)*t;return this}};
function Obj(){this.position=new V3();this.rotation=new V3();this.scale=new V3(1,1,1);this.children=[];this.visible=true;this.parent=null}
Obj.prototype.add=function(c){this.children.push(c);c.parent=this;return this};
Obj.prototype.remove=function(c){this.children=this.children.filter(function(x){return x!==c});return this};
Obj.prototype.traverse=function(f){f(this);this.children.forEach(function(c){c.traverse(f)})};
Obj.prototype.localToWorld=function(v){return new V3(v.x+this.position.x,v.y+this.position.y,v.z+this.position.z)};
function sub(n,extra){var C=function(a,b){Obj.call(this);if(extra)extra.call(this,a,b)};C.prototype=Object.create(Obj.prototype);return C}
function Mat(o){o=o||{};this.color=new Col(o.color);this.emissive=new Col(0);this.opacity=o.opacity==null?1:o.opacity;this.transparent=!!o.transparent}
function G(){}
window.THREE={Vector3:V3,Color:Col,Group:sub(),
Mesh:sub('m',function(g,m){this.geometry=g;this.material=m}),Points:sub('p',function(g,m){this.geometry=g;this.material=m}),
Scene:sub(),PerspectiveCamera:sub('c',function(){this.aspect=1;this.updateProjectionMatrix=function(){};this.lookAt=function(){}}),
HemisphereLight:sub('h',function(c){this.color=new Col(c);this.intensity=1}),
DirectionalLight:sub('d',function(){this.shadow={mapSize:{set:function(){}},camera:{}};this.intensity=1;this.castShadow=false}),
PointLight:sub('l'),Fog:function(c,n,f){this.color=new Col(c);this.near=n;this.far=f},
MeshStandardMaterial:Mat,MeshBasicMaterial:Mat,PointsMaterial:Mat,
BoxGeometry:G,CylinderGeometry:G,SphereGeometry:G,ConeGeometry:G,TorusGeometry:G,RingGeometry:G,OctahedronGeometry:G,
BufferGeometry:function(){this.attributes={};this.setAttribute=function(n,a){this.attributes[n]=a}},BufferAttribute:function(a,n){this.array=a},
WebGLRenderer:function(){this.domElement=document.createElement("canvas");this.shadowMap={};this.setPixelRatio=function(){};this.setSize=function(){};this.render=function(){}}};
})();
