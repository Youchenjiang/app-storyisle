/* Friend Archipelago prototype. Includes three.js r188, Copyright 2010-2026 Three.js Authors, SPDX-License-Identifier: MIT */
var of=0,Ch=1,lf=2;var Es=1,cf=2,vr=3,Ki=0,bn=1,Vn=2,Ts=0,Mr=1,br=2,Ih=3,Ph=4,hf=5;var As=100,uf=101,df=102,ff=103,pf=104,mf=200,gf=201,xf=202,yf=203,Lh=204,Dh=205,_f=206,vf=207,Mf=208,bf=209,Sf=210,wf=211,Ef=212,Tf=213,Af=214,Do=0,No=1,Uo=2,lr=3,Fo=4,Oo=5,Bo=6,ko=7,Nh=0,Rf=1,Cf=2,Wn=0,Uh=1,Fh=2,Oh=3,Bh=4,kh=5,zh=6,Hh=7;var Gh=300,Pi=301,Qi=302,Sa=303,wa=304,zo=1e3,hi=1001,Ho=1002,Fe=1003,vl=1004;var Vh=1005;var _n=1006,If=1007;var Rs=1008;var wn=1009,Wh=1010,Xh=1011,Sr=1012,Ml=1013,ei=1014,Xn=1015,ni=1016,bl=1017,Sl=1018,Cs=1020,qh=35902,Yh=35899,$h=1021,Zh=1022,ii=1023,di=1026,yi=1027,Jh=1028,wl=1029,ji=1030,El=1031;var Tl=1033,Ea=33776,Ta=33777,Aa=33778,Ra=33779,Al=35840,Rl=35841,Cl=35842,Il=35843,Pl=36196,Ll=37492,Dl=37496,Nl=37488,Ul=37489,Ca=37490,Fl=37491,Ol=37808,Bl=37809,kl=37810,zl=37811,Hl=37812,Gl=37813,Vl=37814,Wl=37815,Xl=37816,ql=37817,Yl=37818,$l=37819,Zl=37820,Jl=37821,Kl=36492,Ql=36494,jl=36495,tc=36283,ec=36284,Ia=36285,nc=36286;var Yr=2300,Go=2301,Po=2302,yh=2303,_h=2400,vh=2401,Mh=2402;var Pf=3200;var ic=0,Lf=1,Li="",yn="srgb",$r="srgb-linear",Zr="linear",ve="srgb";var Lo=7680;var Df=519,Nf=512,Uf=513,Ff=514,Kh=515,Of=516,Bf=517,Qh=518,jh=519,tu=35044;var eu="300 es",zn=2e3,cr=2001;function Wm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Xm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xm.Float16Array=Float16Array);function qm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Jr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function kf(){let n=Jr("canvas");return n.style.display="block",n}var Ed={},hr=null;function Kr(...n){let t="THREE."+n.shift();hr?hr("log",t,...n):console.log(t,...n)}function zf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xt(...n){n=zf(n);let t="THREE."+n.shift();if(hr)hr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Vt(...n){n=zf(n);let t="THREE."+n.shift();if(hr)hr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ui(...n){let t=n.join(" ");t in Ed||(Ed[t]=!0,Xt(...n))}function Hf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Gf={[Do]:Do,[Uo]:Bo,[Fo]:Fo,[lr]:Oo,[No]:No,[Bo]:Uo,[ko]:ko,[Oo]:lr},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wc=Math.PI/180,Vo=180/Math.PI;function ts(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function Ym(n,t){return(n%t+t)%t}function Xc(n,t,e){return(1-e)*n+e*t}function sc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function rc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=rc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Wf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=rc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ou=class ou{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ou.prototype.isVector2=!0;var st=ou,pi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],x=r[a+2],w=r[a+3];if(d!==w||l!==u||c!==p||h!==x){let g=l*u+c*p+h*x+d*w;g<0&&(u=-u,p=-p,x=-x,w=-w,g=-g);let m=1-o;if(g<.9995){let b=Math.acos(g),E=Math.sin(b);m=Math.sin(m*b)/E,o=Math.sin(o*b)/E,l=l*m+u*o,c=c*m+p*o,h=h*m+x*o,d=d*m+w*o}else{l=l*m+u*o,c=c*m+p*o,h=h*m+x*o,d=d*m+w*o;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+h*d+l*p-c*u,t[e+1]=l*x+h*u+c*d-o*p,t[e+2]=c*x+h*p+o*u-l*d,t[e+3]=h*x-o*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*x,this._y=c*p*d-u*h*x,this._z=c*h*x+u*p*d,this._w=c*h*d-u*p*x;break;case"YXZ":this._x=u*h*d+c*p*x,this._y=c*p*d-u*h*x,this._z=c*h*x-u*p*d,this._w=c*h*d+u*p*x;break;case"ZXY":this._x=u*h*d-c*p*x,this._y=c*p*d+u*h*x,this._z=c*h*x+u*p*d,this._w=c*h*d-u*p*x;break;case"ZYX":this._x=u*h*d-c*p*x,this._y=c*p*d+u*h*x,this._z=c*h*x-u*p*d,this._w=c*h*d+u*p*x;break;case"YZX":this._x=u*h*d+c*p*x,this._y=c*p*d+u*h*x,this._z=c*h*x-u*p*d,this._w=c*h*d-u*p*x;break;case"XZY":this._x=u*h*d-c*p*x,this._y=c*p*d-u*h*x,this._z=c*h*x+u*p*d,this._w=c*h*d+u*p*x;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lu=class lu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Td.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Td.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return qc.copy(this).projectOnVector(t),this.sub(qc)}reflect(t){return this.sub(qc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lu.prototype.isVector3=!0;var P=lu,qc=new P,Td=new pi,cu=class cu{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],x=i[8],w=s[0],g=s[3],m=s[6],b=s[1],E=s[4],S=s[7],T=s[2],y=s[5],f=s[8];return r[0]=a*w+o*b+l*T,r[3]=a*g+o*E+l*y,r[6]=a*m+o*S+l*f,r[1]=c*w+h*b+d*T,r[4]=c*g+h*E+d*y,r[7]=c*m+h*S+d*f,r[2]=u*w+p*b+x*T,r[5]=u*g+p*E+x*y,r[8]=u*m+p*S+x*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,x=e*d+i*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/x;return t[0]=d*w,t[1]=(s*c-h*i)*w,t[2]=(o*i-s*a)*w,t[3]=u*w,t[4]=(h*e-s*l)*w,t[5]=(s*r-o*e)*w,t[6]=p*w,t[7]=(i*l-c*e)*w,t[8]=(a*e-i*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yc.makeScale(t,e)),this}rotate(t){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yc.makeRotation(-t)),this}translate(t,e){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};cu.prototype.isMatrix3=!0;var Zt=cu,Yc=new Zt,Ad=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rd=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $m(){let n={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?Zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[$r]:{primaries:t,whitePoint:i,transfer:Zr,toXYZ:Ad,fromXYZ:Rd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:Ad,fromXYZ:Rd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),n}var de=$m();function Ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ws,Wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ws===void 0&&(Ws=Jr("canvas")),Ws.width=t.width,Ws.height=t.height;let s=Ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ws}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ai(e[i]/255)*255):e[i]=Ai(e[i]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zm=0,ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=ts(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($c(s[a].image)):r.push($c(s[a]))}else r=$c(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function $c(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var Jm=0,Zc=new P,vn=class n extends fi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=hi,s=hi,r=_n,a=Rs,o=ii,l=wn,c=n.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=ts(),this.name="",this.source=new ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zo:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zo:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Gh;vn.DEFAULT_ANISOTROPY=1;var hu=class hu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],x=l[9],w=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-w)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+w)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,S=(p+1)/2,T=(m+1)/2,y=(h+u)/4,f=(d+w)/4,_=(x+g)/4;return E>S&&E>T?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=y/i,r=f/i):S>T?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=y/s,r=_/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=f/r,s=_/r),this.set(i,s,r,e),this}let b=Math.sqrt((g-x)*(g-x)+(d-w)*(d-w)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-x)/b,this.y=(d-w)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hu.prototype.isVector4=!0;var Ie=hu,Xo=class extends fi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Xo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Qr=class extends vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qo=class extends vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var _l=class _l{constructor(t,e,i,s,r,a,o,l,c,h,d,u,p,x,w,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,p,x,w,g)}set(t,e,i,s,r,a,o,l,c,h,d,u,p,x,w,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=x,m[11]=w,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _l().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),a=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*d,x=o*h,w=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+x*c,e[5]=u-w*c,e[9]=-o*l,e[2]=w-u*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,x=c*h,w=c*d;e[0]=u+w*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-x,e[6]=w+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,x=c*h,w=c*d;e[0]=u-w*o,e[4]=-a*d,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*h,e[9]=w-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*d,x=o*h,w=o*d;e[0]=l*h,e[4]=x*c-p,e[8]=u*c+w,e[1]=l*d,e[5]=w*c+u,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,x=o*l,w=o*c;e[0]=l*h,e[4]=w-u*d,e[8]=x*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+x,e[10]=u-w*d}else if(t.order==="XZY"){let u=a*l,p=a*c,x=o*l,w=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+w,e[5]=a*h,e[9]=p*d-x,e[2]=x*d-p,e[6]=o*h,e[10]=w*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Km,t,Qm)}lookAt(t,e,i){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),zi.crossVectors(i,An),zi.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),zi.crossVectors(i,An)),zi.normalize(),to.crossVectors(An,zi),s[0]=zi.x,s[4]=to.x,s[8]=An.x,s[1]=zi.y,s[5]=to.y,s[9]=An.y,s[2]=zi.z,s[6]=to.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],x=i[2],w=i[6],g=i[10],m=i[14],b=i[3],E=i[7],S=i[11],T=i[15],y=s[0],f=s[4],_=s[8],C=s[12],R=s[1],D=s[5],F=s[9],L=s[13],B=s[2],O=s[6],X=s[10],G=s[14],Q=s[3],q=s[7],tt=s[11],ut=s[15];return r[0]=a*y+o*R+l*B+c*Q,r[4]=a*f+o*D+l*O+c*q,r[8]=a*_+o*F+l*X+c*tt,r[12]=a*C+o*L+l*G+c*ut,r[1]=h*y+d*R+u*B+p*Q,r[5]=h*f+d*D+u*O+p*q,r[9]=h*_+d*F+u*X+p*tt,r[13]=h*C+d*L+u*G+p*ut,r[2]=x*y+w*R+g*B+m*Q,r[6]=x*f+w*D+g*O+m*q,r[10]=x*_+w*F+g*X+m*tt,r[14]=x*C+w*L+g*G+m*ut,r[3]=b*y+E*R+S*B+T*Q,r[7]=b*f+E*D+S*O+T*q,r[11]=b*_+E*F+S*X+T*tt,r[15]=b*C+E*L+S*G+T*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],x=t[3],w=t[7],g=t[11],m=t[15],b=l*p-c*u,E=o*p-c*d,S=o*u-l*d,T=a*p-c*h,y=a*u-l*h,f=a*d-o*h;return e*(w*b-g*E+m*S)-i*(x*b-g*T+m*y)+s*(x*E-w*T+m*f)-r*(x*S-w*y+g*f)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],x=t[12],w=t[13],g=t[14],m=t[15],b=e*o-i*a,E=e*l-s*a,S=e*c-r*a,T=i*l-s*o,y=i*c-r*o,f=s*c-r*l,_=h*w-d*x,C=h*g-u*x,R=h*m-p*x,D=d*g-u*w,F=d*m-p*w,L=u*m-p*g,B=b*L-E*F+S*D+T*R-y*C+f*_;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/B;return t[0]=(o*L-l*F+c*D)*O,t[1]=(s*F-i*L-r*D)*O,t[2]=(w*f-g*y+m*T)*O,t[3]=(u*y-d*f-p*T)*O,t[4]=(l*R-a*L-c*C)*O,t[5]=(e*L-s*R+r*C)*O,t[6]=(g*S-x*f-m*E)*O,t[7]=(h*f-u*S+p*E)*O,t[8]=(a*F-o*R+c*_)*O,t[9]=(i*R-e*F-r*_)*O,t[10]=(x*y-w*S+m*b)*O,t[11]=(d*S-h*y-p*b)*O,t[12]=(o*C-a*D-l*_)*O,t[13]=(e*D-i*C+s*_)*O,t[14]=(w*E-x*T-g*b)*O,t[15]=(h*T-d*E+u*b)*O,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,x=r*d,w=a*h,g=a*d,m=o*d,b=l*c,E=l*h,S=l*d,T=i.x,y=i.y,f=i.z;return s[0]=(1-(w+m))*T,s[1]=(p+S)*T,s[2]=(x-E)*T,s[3]=0,s[4]=(p-S)*y,s[5]=(1-(u+m))*y,s[6]=(g+b)*y,s[7]=0,s[8]=(x+E)*f,s[9]=(g-b)*f,s[10]=(1-(u+w))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Xs.set(s[0],s[1],s[2]).length(),o=Xs.set(s[4],s[5],s[6]).length(),l=Xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Jn.copy(this);let c=1/a,h=1/o,d=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=d,Jn.elements[9]*=d,Jn.elements[10]*=d,e.setFromRotationMatrix(Jn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=zn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s),x,w;if(l)x=r/(a-r),w=a*r/(a-r);else if(o===zn)x=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(o===cr)x=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=zn,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),p=-(i+s)/(i-s),x,w;if(l)x=1/(a-r),w=a/(a-r);else if(o===zn)x=-2/(a-r),w=-(a+r)/(a-r);else if(o===cr)x=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};_l.prototype.isMatrix4=!0;var Me=_l,Xs=new P,Jn=new Me,Km=new P(0,0,0),Qm=new P(1,1,1),zi=new P,to=new P,An=new P,Cd=new Me,Id=new pi,Ri=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Cd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Id.setFromEuler(this),this.setFromQuaternion(Id,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jm=0,Pd=new P,qs=new pi,bi=new Me,eo=new P,Or=new P,t0=new P,e0=new pi,Ld=new P(1,0,0),Dd=new P(0,1,0),Nd=new P(0,0,1),Ud={type:"added"},n0={type:"removed"},Ys={type:"childadded",child:null},Jc={type:"childremoved",child:null},Kc=!0,Qc=!0,Mn=class n extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new Ri,i=new pi,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new Zt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=Kc,this.matrixWorldAutoUpdate=Qc,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(Ld,t)}rotateY(t){return this.rotateOnAxis(Dd,t)}rotateZ(t){return this.rotateOnAxis(Nd,t)}translateOnAxis(t,e){return Pd.copy(t).applyQuaternion(this.quaternion),this.position.add(Pd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ld,t)}translateY(t){return this.translateOnAxis(Dd,t)}translateZ(t){return this.translateOnAxis(Nd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?eo.copy(t):eo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Or,eo,this.up):bi.lookAt(eo,Or,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(bi),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ud),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(n0),Jc.child=t,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ud),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,t,t0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qc=t}};Mn.DEFAULT_UP=new P(0,1,0);var te=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},i0={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let w of t.hand.values()){let g=e.getJointPose(w,i),m=this._getHandJoint(c,w);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,x=.005;c.inputState.pinching&&u>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(i0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new te;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},fs={h:0,s:0,l:0};function jc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=de.workingColorSpace){if(t=Ym(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=jc(a,r,t+1/3),this.g=jc(a,r,t),this.b=jc(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=yn){function i(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let i=Xf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=or(t.r),this.g=or(t.g),this.b=or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return de.workingToColorSpace(hn.copy(this),t),Math.round(ce(hn.r*255,0,255))*65536+Math.round(ce(hn.g*255,0,255))*256+Math.round(ce(hn.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(hn.copy(this),e);let i=hn.r,s=hn.g,r=hn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=yn){de.workingToColorSpace(hn.copy(this),t);let e=hn.r,i=hn.g,s=hn.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(fs),Kn.s===0&&(Kn.h=fs.h),fs.s===0&&(fs.h=Kn.h);let i=Xc(Kn.h,fs.h,e),s=Xc(Kn.s,fs.s,e),r=Xc(Kn.l,fs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new qt;qt.NAMES=Xf;var ta=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new P,Si=new P,th=new P,wi=new P,$s=new P,Zs=new P,Fd=new P,eh=new P,nh=new P,ih=new P,sh=new Ie,rh=new Ie,ah=new Ie,fr=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Qn.subVectors(s,e),Si.subVectors(i,e),th.subVectors(t,e);let a=Qn.dot(Qn),o=Qn.dot(Si),l=Qn.dot(th),c=Si.dot(Si),h=Si.dot(th),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-p-x,x,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return sh.setScalar(0),rh.setScalar(0),ah.setScalar(0),sh.fromBufferAttribute(t,e),rh.fromBufferAttribute(t,i),ah.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(sh,r.x),a.addScaledVector(rh,r.y),a.addScaledVector(ah,r.z),a}static isFrontFacing(t,e,i,s){return Qn.subVectors(i,e),Si.subVectors(t,e),Qn.cross(Si).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Qn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;$s.subVectors(s,i),Zs.subVectors(r,i),eh.subVectors(t,i);let l=$s.dot(eh),c=Zs.dot(eh);if(l<=0&&c<=0)return e.copy(i);nh.subVectors(t,s);let h=$s.dot(nh),d=Zs.dot(nh);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector($s,a);ih.subVectors(t,r);let p=$s.dot(ih),x=Zs.dot(ih);if(x>=0&&p<=x)return e.copy(r);let w=p*c-l*x;if(w<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(Zs,o);let g=h*x-p*d;if(g<=0&&d-h>=0&&p-x>=0)return Fd.subVectors(r,s),o=(d-h)/(d-h+(p-x)),e.copy(s).addScaledVector(Fd,o);let m=1/(g+w+u);return a=w*m,o=u*m,e.copy(i).addScaledVector($s,a).addScaledVector(Zs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wi=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),no.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),no.copy(i.boundingBox)),no.applyMatrix4(t.matrixWorld),this.union(no)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Br),io.subVectors(this.max,Br),Js.subVectors(t.a,Br),Ks.subVectors(t.b,Br),Qs.subVectors(t.c,Br),!oh(s0,Js,Ks,Qs,io)))return!1;Hi.subVectors(Ks,Js),Gi.subVectors(Qs,Ks),ps.subVectors(Js,Qs);let e=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-ps.z,ps.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,ps.z,0,-ps.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-ps.y,ps.x,0];return oh(e,Js,Ks,Qs,io)?(so.crossVectors(Hi,Gi),e=[so.x,so.y,so.z],oh(e,Js,Ks,Qs,io)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ei=[new P,new P,new P,new P,new P,new P,new P,new P],jn=new P,no=new Wi,Js=new P,Ks=new P,Qs=new P,Hi=new P,Gi=new P,ps=new P,Br=new P,io=new P,so=new P,ms=new P,s0=[1,0,0,0,1,0,0,0,1];function oh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ms.fromArray(n,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),h=i.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var We=new P,ro=new st,r0=0,Sn=class extends fi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=tu,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=t!==void 0?rc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ro.fromBufferAttribute(this,e),ro.applyMatrix3(t),this.setXY(e,ro.x,ro.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wf(t,this.array)}};var ea=class extends Sn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var na=class extends Sn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var be=class extends Sn{constructor(t,e,i){super(new Float32Array(t),e,i)}},a0=new Wi,kr=new P,lh=new P,pr=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):a0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(kr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(lh)),this.expandByPoint(kr.copy(t.center).sub(lh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},o0=0,kn=new Me,ch=new Mn,js=new P,Rn=new Wi,zr=new Wi,li=new P,ao=new P,oo=new P,rn=class n extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wm(t)?na:ea)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,i){return kn.makeTranslation(t,e,i),this.applyMatrix4(kn),this}scale(t,e,i){return kn.makeScale(t,e,i),this.applyMatrix4(kn),this}lookAt(t){return ch.lookAt(t),ch.updateMatrix(),this.applyMatrix4(ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(ao.addVectors(this.boundingBox.min,Rn.min),oo.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(ao),this.boundingBox.expandByPoint(oo)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];zr.setFromBufferAttribute(o),this.morphTargetsRelative?(ao.addVectors(Rn.min,zr.min),oo.addVectors(Rn.max,zr.max),Rn.expandByPoint(ao),Rn.expandByPoint(oo)):(Rn.expandByPoint(zr.min),Rn.expandByPoint(zr.max))}Rn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)li.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(li));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)li.fromBufferAttribute(o,c),l&&(js.fromBufferAttribute(t,c),li.add(js)),s=Math.max(s,i.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Sn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new P,l[C]=new P;let h=new P,d=new P,u=new P,p=new st,x=new st,w=new st,g=new P,m=new P;function b(C,R,D){c[C]=c[R]=c[D]=1,h.fromBufferAttribute(i,C),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,D),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,R),w.fromBufferAttribute(r,D),d.sub(h),u.sub(h),x.sub(p),w.sub(p);let F=1/(x.x*w.y-w.x*x.y);isFinite(F)&&(g.copy(d).multiplyScalar(w.y).addScaledVector(u,-x.y).multiplyScalar(F),m.copy(u).multiplyScalar(x.x).addScaledVector(d,-w.x).multiplyScalar(F),o[C].add(g),o[R].add(g),o[D].add(g),l[C].add(m),l[R].add(m),l[D].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let C=0,R=E.length;C<R;++C){let D=E[C],F=D.start,L=D.count;for(let B=F,O=Math.min(t.count,F+L);B<O;B+=3)b(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let S=new P,T=new P,y=new P,f=new P;function _(C){y.fromBufferAttribute(s,C),f.copy(y);let R=o[C];S.copy(R),S.sub(y.multiplyScalar(y.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(f.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(f,S).normalize()),T.crossVectors(f,R);let F=T.dot(l[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,F)}for(let C=0,R=i.count;C<R;++C)c[C]&&_(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Sn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,d=new P;if(t)for(let u=0,p=t.count;u<p;u+=3){let x=t.getX(u+0),w=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,w),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,w),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(w,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)li.fromBufferAttribute(t,e),li.normalize(),t.setXYZ(e,li.x,li.y,li.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,x=0;for(let w=0,g=l.length;w<g;w++){o.isInterleavedBufferAttribute?p=l[w]*o.data.stride+o.offset:p=l[w]*h;for(let m=0;m<h;m++)u[x++]=c[p++]}return new Sn(u,h,d)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=tu,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Od(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Od(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Od(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ts()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var xn=new P,ia=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?rc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Kr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Sn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Kr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wf(t,this.data.array)}},hh=new P,l0=new P,c0=new Zt,ti=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=hh.subVectors(i,e).cross(l0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(hh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||c0.getNormalMatrix(t),s=this.coplanarPoint(hh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},h0=0,mi=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=Mr,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lh,this.blendDst=Dh,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lo,this.stencilZFail=Lo,this.stencilZPass=Lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ti().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new st().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_s=class extends mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},tr,Hr=new P,er=new P,nr=new P,ir=new st,Gr=new st,qf=new Me,lo=new P,Vr=new P,co=new P,Bd=new st,uh=new st,kd=new st,mr=class extends Mn{constructor(t=new _s){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new rn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Yo(e,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new ia(i,3,0,!1)),tr.setAttribute("uv",new ia(i,2,3,!1))}this.geometry=tr,this.material=t,this.center=new st(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Vt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),er.setFromMatrixScale(this.matrixWorld),qf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),nr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&er.multiplyScalar(-nr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ho(lo.set(-.5,-.5,0),nr,a,er,s,r),ho(Vr.set(.5,-.5,0),nr,a,er,s,r),ho(co.set(.5,.5,0),nr,a,er,s,r),Bd.set(0,0),uh.set(1,0),kd.set(1,1);let o=t.ray.intersectTriangle(lo,Vr,co,!1,Hr);if(o===null&&(ho(Vr.set(-.5,.5,0),nr,a,er,s,r),uh.set(0,1),o=t.ray.intersectTriangle(lo,co,Vr,!1,Hr),o===null))return;let l=t.ray.origin.distanceTo(Hr);l<t.near||l>t.far||e.push({distance:l,point:Hr.clone(),uv:fr.getInterpolation(Hr,lo,Vr,co,Bd,uh,kd,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ho(n,t,e,i,s,r){ir.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Gr.x=r*ir.x-s*ir.y,Gr.y=s*ir.x+r*ir.y):Gr.copy(ir),n.copy(t),n.x+=Gr.x,n.y+=Gr.y,n.applyMatrix4(qf)}var Ti=new P,dh=new P,uo=new P,fo=new P,$o=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){dh.copy(t).add(e).multiplyScalar(.5),uo.copy(e).sub(t).normalize(),fo.copy(this.origin).sub(dh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(uo),o=fo.dot(this.direction),l=-fo.dot(uo),c=fo.lengthSq(),h=Math.abs(1-a*a),d,u,p,x;if(h>0)if(d=a*l-o,u=a*o-l,x=r*h,d>=0)if(u>=-x)if(u<=x){let w=1/h;d*=w,u*=w,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-x?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=x?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(dh).addScaledVector(uo,u),p}intersectSphere(t,e){if(t.radius<0)return null;Ti.subVectors(t.center,this.origin);let i=Ti.dot(this.direction),s=Ti.dot(Ti)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,p=t.z-a.z,x=e.x-a.x,w=e.y-a.y,g=e.z-a.z,m=i.x-a.x,b=i.y-a.y,E=i.z-a.z,S=Math.abs(l),T=Math.abs(c),y=Math.abs(h),f,_,C,R,D,F,L,B,O,X,G,Q;if(S>=T&&S>=y?(C=l,F=d,O=x,Q=m,l>=0?(f=c,_=h,R=u,D=p,L=w,B=g,X=b,G=E):(f=h,_=c,R=p,D=u,L=g,B=w,X=E,G=b)):T>=y?(C=c,F=u,O=w,Q=b,c>=0?(f=h,_=l,R=p,D=d,L=g,B=x,X=E,G=m):(f=l,_=h,R=d,D=p,L=x,B=g,X=m,G=E)):(C=h,F=p,O=g,Q=E,h>=0?(f=l,_=c,R=d,D=u,L=x,B=w,X=m,G=b):(f=c,_=l,R=u,D=d,L=w,B=x,X=b,G=m)),C===0)return null;let q=f/C,tt=_/C,ut=1/C,Tt=R-q*F,Kt=D-tt*F,$=L-q*O,xt=B-tt*O,Rt=X-q*Q,kt=G-tt*Q,yt=Rt*xt-kt*$,zt=Tt*kt-Kt*Rt,Le=$*Kt-xt*Tt;if(s){if(yt<0||zt<0||Le<0)return null}else if((yt<0||zt<0||Le<0)&&(yt>0||zt>0||Le>0))return null;let Ht=yt+zt+Le;if(Ht===0)return null;let ie=ut*(yt*F+zt*O+Le*Q);return(Ht>0?ie<0:ie>0)?null:this.at(ie/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xi=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zd=new Me,gs=new $o,po=new pr,Hd=new P,mo=new P,go=new P,xo=new P,Gd=new P,Vd=new P,Wd=new P,yo=new st,_o=new st,vo=new st,fh=new Ie,Mo=new Ie,Xd=new P,bo=new P,Xe=class extends Mn{constructor(t=new rn,e=new Xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Mo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(fh.fromBufferAttribute(a[c],e),o?Mo.addScaledVector(fh,d):Mo.addScaledVector(fh.sub(i),d))}i.add(Mo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),po.copy(i.boundingSphere),po.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(po.containsPoint(gs.origin)===!1&&(gs.intersectSphere(po,Hd)===null||gs.origin.distanceToSquared(Hd)>(t.far-t.near)**2))&&(zd.copy(r).invert(),gs.copy(t.ray).applyMatrix4(zd),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,w=u.length;x<w;x++){let g=u[x],m=a[g.materialIndex],b=Math.max(g.start,p.start),E=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let S=b,T=E;S<T;S+=3){let y=o.getX(S),f=o.getX(S+1),_=o.getX(S+2);s=So(this,m,t,i,c,h,d,y,f,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),w=Math.min(o.count,p.start+p.count);for(let g=x,m=w;g<m;g+=3){let b=o.getX(g),E=o.getX(g+1),S=o.getX(g+2);s=So(this,a,t,i,c,h,d,b,E,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,w=u.length;x<w;x++){let g=u[x],m=a[g.materialIndex],b=Math.max(g.start,p.start),E=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let S=b,T=E;S<T;S+=3){let y=S,f=S+1,_=S+2;s=So(this,m,t,i,c,h,d,y,f,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),w=Math.min(l.count,p.start+p.count);for(let g=x,m=w;g<m;g+=3){let b=g,E=g+1,S=g+2;s=So(this,a,t,i,c,h,d,b,E,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function u0(n,t,e,i,s,r,a,o){let l;if(t.side===bn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ki,o),l===null)return null;bo.copy(o),bo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(bo);return c<e.near||c>e.far?null:{distance:c,point:bo.clone(),object:n}}function So(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,mo),n.getVertexAttribute("position",l,go),n.getVertexAttribute("position",c,xo);let h=u0(n,t,e,i,mo,go,xo,Xd);if(h){let d=new P;fr.getBarycoord(Xd,mo,go,xo,d),s&&(n.getVertexAttribute("uv",o,yo),n.getVertexAttribute("uv",l,_o),n.getVertexAttribute("uv",c,vo),h.uv=new st().addScaledVector(yo,d.x).addScaledVector(_o,d.y).addScaledVector(vo,d.z)),r&&(n.getVertexAttribute("uv1",o,yo),n.getVertexAttribute("uv1",l,_o),n.getVertexAttribute("uv1",c,vo),h.uv1=new st().addScaledVector(yo,d.x).addScaledVector(_o,d.y).addScaledVector(vo,d.z)),a&&(n.getVertexAttribute("normal",o,Gd),n.getVertexAttribute("normal",l,Vd),n.getVertexAttribute("normal",c,Wd),h.normal=new P().addScaledVector(Gd,d.x).addScaledVector(Vd,d.y).addScaledVector(Wd,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new P,materialIndex:0};fr.getNormal(mo,go,xo,u.normal),h.face=u,h.barycoord=d}return h}var Zo=class extends vn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Fe,h=Fe,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xs=new pr,d0=new st(.5,.5),wo=new P,qi=class{constructor(t=new ti,e=new ti,i=new ti,s=new ti,r=new ti,a=new ti){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=zn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],x=r[8],w=r[9],g=r[10],m=r[11],b=r[12],E=r[13],S=r[14],T=r[15];if(s[0].setComponents(c-a,p-h,m-x,T-b).normalize(),s[1].setComponents(c+a,p+h,m+x,T+b).normalize(),s[2].setComponents(c+o,p+d,m+w,T+E).normalize(),s[3].setComponents(c-o,p-d,m-w,T-E).normalize(),i)s[4].setComponents(l,u,g,S).normalize(),s[5].setComponents(c-l,p-u,m-g,T-S).normalize();else if(s[4].setComponents(c-l,p-u,m-g,T-S).normalize(),e===zn)s[5].setComponents(c+l,p+u,m+g,T+S).normalize();else if(e===cr)s[5].setComponents(l,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=d0.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(wo.x=s.normal.x>0?t.max.x:t.min.x,wo.y=s.normal.y>0?t.max.y:t.min.y,wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qd=new Me,Jo=class n{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];qd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new qi),i[s].setFromProjectionMatrix(qd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var sa=class extends vn{constructor(t=[],e=Pi,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gr=class extends vn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends vn{constructor(t,e,i=ei,s,r,a,o=Fe,l=Fe,c,h=di,d=1){if(h!==di&&h!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ra=class extends Ci{constructor(t,e=ei,i=Pi,s,r,a=Fe,o=Fe,l,c=di){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},aa=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},gi=class n extends rn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(d,2));function x(w,g,m,b,E,S,T,y,f,_,C){let R=S/f,D=T/_,F=S/2,L=T/2,B=y/2,O=f+1,X=_+1,G=0,Q=0,q=new P;for(let tt=0;tt<X;tt++){let ut=tt*D-L;for(let Tt=0;Tt<O;Tt++){let Kt=Tt*R-F;q[w]=Kt*b,q[g]=ut*E,q[m]=B,c.push(q.x,q.y,q.z),q[w]=0,q[g]=0,q[m]=y>0?1:-1,h.push(q.x,q.y,q.z),d.push(Tt/f),d.push(1-tt/_),G+=1}}for(let tt=0;tt<_;tt++)for(let ut=0;ut<f;ut++){let Tt=u+ut+O*tt,Kt=u+ut+O*(tt+1),$=u+(ut+1)+O*(tt+1),xt=u+(ut+1)+O*tt;l.push(Tt,Kt,xt),l.push(Kt,$,xt),Q+=6}o.addGroup(p,Q,C),p+=Q,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Pn=class n extends rn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],x=0,w=[],g=i/2,m=0;b(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(p,2));function b(){let S=new P,T=new P,y=0,f=(e-t)/i;for(let _=0;_<=r;_++){let C=[],R=_/r,D=R*(e-t)+t;for(let F=0;F<=s;F++){let L=F/s,B=L*l+o,O=Math.sin(B),X=Math.cos(B);T.x=D*O,T.y=-R*i+g,T.z=D*X,d.push(T.x,T.y,T.z),S.set(O,f,X).normalize(),u.push(S.x,S.y,S.z),p.push(L,1-R),C.push(x++)}w.push(C)}for(let _=0;_<s;_++)for(let C=0;C<r;C++){let R=w[C][_],D=w[C+1][_],F=w[C+1][_+1],L=w[C][_+1];(t>0||C!==0)&&(h.push(R,D,L),y+=3),(e>0||C!==r-1)&&(h.push(D,F,L),y+=3)}c.addGroup(m,y,0),m+=y}function E(S){let T=x,y=new st,f=new P,_=0,C=S===!0?t:e,R=S===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,g*R,0),u.push(0,R,0),p.push(.5,.5),x++;let D=x;for(let F=0;F<=s;F++){let B=F/s*l+o,O=Math.cos(B),X=Math.sin(B);f.x=C*X,f.y=g*R,f.z=C*O,d.push(f.x,f.y,f.z),u.push(0,R,0),y.x=O*.5+.5,y.y=X*.5*R+.5,p.push(y.x,y.y),x++}for(let F=0;F<s;F++){let L=T+F,B=D+F;S===!0?h.push(B,B+1,L):h.push(B+1,B,L),_+=3}c.addGroup(m,_,S===!0?1:2),m+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xi=class n extends Pn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ko=class n extends rn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new be(r,3)),this.setAttribute("normal",new be(r.slice(),3)),this.setAttribute("uv",new be(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let E=new P,S=new P,T=new P;for(let y=0;y<e.length;y+=3)p(e[y+0],E),p(e[y+1],S),p(e[y+2],T),l(E,S,T,b)}function l(b,E,S,T){let y=T+1,f=[];for(let _=0;_<=y;_++){f[_]=[];let C=b.clone().lerp(S,_/y),R=E.clone().lerp(S,_/y),D=y-_;for(let F=0;F<=D;F++)F===0&&_===y?f[_][F]=C:f[_][F]=C.clone().lerp(R,F/D)}for(let _=0;_<y;_++)for(let C=0;C<2*(y-_)-1;C++){let R=Math.floor(C/2);C%2===0?(u(f[_][R+1]),u(f[_+1][R]),u(f[_][R])):(u(f[_][R+1]),u(f[_+1][R+1]),u(f[_+1][R]))}}function c(b){let E=new P;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(b),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function h(){let b=new P;for(let E=0;E<r.length;E+=3){b.x=r[E+0],b.y=r[E+1],b.z=r[E+2];let S=g(b)/2/Math.PI+.5,T=m(b)/Math.PI+.5;a.push(S,1-T)}x(),d()}function d(){for(let b=0;b<a.length;b+=6){let E=a[b+0],S=a[b+2],T=a[b+4],y=Math.max(E,S,T),f=Math.min(E,S,T);y>.9&&f<.1&&(E<.2&&(a[b+0]+=1),S<.2&&(a[b+2]+=1),T<.2&&(a[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function p(b,E){let S=b*3;E.x=t[S+0],E.y=t[S+1],E.z=t[S+2]}function x(){let b=new P,E=new P,S=new P,T=new P,y=new st,f=new st,_=new st;for(let C=0,R=0;C<r.length;C+=9,R+=6){b.set(r[C+0],r[C+1],r[C+2]),E.set(r[C+3],r[C+4],r[C+5]),S.set(r[C+6],r[C+7],r[C+8]),y.set(a[R+0],a[R+1]),f.set(a[R+2],a[R+3]),_.set(a[R+4],a[R+5]),T.copy(b).add(E).add(S).divideScalar(3);let D=g(T);w(y,R+0,b,D),w(f,R+2,E,D),w(_,R+4,S,D)}}function w(b,E,S,T){T<0&&b.x===1&&(a[E]=b.x-1),S.x===0&&S.z===0&&(a[E]=T/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new st:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new P,s=[],r=[],a=[],o=new P,l=new Me;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(ce(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ce(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},xr=class extends Ln{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qo=class extends xr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nu(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Yd=new P,$d=new P,ph=new nu,mh=new nu,gh=new nu,jo=class extends Ln{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new P){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:($d.subVectors(s[0],s[1]).add(s[0]),c=$d);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Yd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),p),w=Math.pow(d.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);w<1e-4&&(w=1),x<1e-4&&(x=w),g<1e-4&&(g=w),ph.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,x,w,g),mh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,x,w,g),gh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,x,w,g)}else this.curveType==="catmullrom"&&(ph.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),mh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),gh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(ph.calc(l),mh.calc(l),gh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function f0(n,t){let e=1-n;return e*e*t}function p0(n,t){return 2*(1-n)*n*t}function m0(n,t){return n*n*t}function Xr(n,t,e,i){return f0(n,t)+p0(n,e)+m0(n,i)}function g0(n,t){let e=1-n;return e*e*e*t}function x0(n,t){let e=1-n;return 3*e*e*n*t}function y0(n,t){return 3*(1-n)*n*n*t}function _0(n,t){return n*n*n*t}function qr(n,t,e,i,s){return g0(n,t)+x0(n,e)+y0(n,i)+_0(n,s)}var oa=class extends Ln{constructor(t=new st,e=new st,i=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(qr(t,s.x,r.x,a.x,o.x),qr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tl=class extends Ln{constructor(t=new P,e=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(qr(t,s.x,r.x,a.x,o.x),qr(t,s.y,r.y,a.y,o.y),qr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},la=class extends Ln{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends Ln{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends Ln{constructor(t=new st,e=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Xr(t,s.x,r.x,a.x),Xr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends Ln{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Xr(t,s.x,r.x,a.x),Xr(t,s.y,r.y,a.y),Xr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Zd(o,l.x,c.x,h.x,d.x),Zd(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},bh=Object.freeze({__proto__:null,ArcCurve:Qo,CatmullRomCurve3:jo,CubicBezierCurve:oa,CubicBezierCurve3:tl,EllipseCurve:xr,LineCurve:la,LineCurve3:el,QuadraticBezierCurve:ca,QuadraticBezierCurve3:nl,SplineCurve:ha}),il=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new bh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ua=class extends il{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new la(this.currentPoint.clone(),new st(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ca(this.currentPoint.clone(),new st(t,e),new st(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new oa(this.currentPoint.clone(),new st(t,e),new st(i,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ha(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new xr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Yi=class extends ua{constructor(t){super(t),this.uuid=ts(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ua().fromJSON(s))}return this}};function v0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Yf(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=E0(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let u=e;u<s;u+=e){let p=n[u],x=n[u+1];p<o&&(o=p),x<l&&(l=x),p>h&&(h=p),x>d&&(d=x)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return da(r,a,e,o,l,c,0),a}function Yf(n,t,e,i,s){let r;if(s===F0(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Jd(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Jd(a/i|0,n[a],n[a+1],r);return r&&yr(r,r.next)&&(pa(r),r=r.next),r}function vs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(yr(e,e.next)||Ue(e.prev,e,e.next)===0)){if(pa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function da(n,t,e,i,s,r,a){if(!n)return;!a&&r&&I0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?b0(n,i,s,r):M0(n)){t.push(l.i,n.i,c.i),pa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=S0(vs(n),t),da(n,t,e,i,s,r,2)):a===2&&w0(n,t,e,i,s,r):da(vs(n),t,e,i,s,r,1);break}}}function M0(n){let t=n.prev,e=n,i=n.next;if(Ue(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=u&&x.y>=d&&x.y<=p&&Wr(s,o,r,l,a,c,x.x,x.y)&&Ue(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function b0(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ue(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,p=Math.min(o,l,c),x=Math.min(h,d,u),w=Math.max(o,l,c),g=Math.max(h,d,u),m=Sh(p,x,t,e,i),b=Sh(w,g,t,e,i),E=n.prevZ,S=n.nextZ;for(;E&&E.z>=m&&S&&S.z<=b;){if(E.x>=p&&E.x<=w&&E.y>=x&&E.y<=g&&E!==s&&E!==a&&Wr(o,h,l,d,c,u,E.x,E.y)&&Ue(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=p&&S.x<=w&&S.y>=x&&S.y<=g&&S!==s&&S!==a&&Wr(o,h,l,d,c,u,S.x,S.y)&&Ue(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=m;){if(E.x>=p&&E.x<=w&&E.y>=x&&E.y<=g&&E!==s&&E!==a&&Wr(o,h,l,d,c,u,E.x,E.y)&&Ue(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=b;){if(S.x>=p&&S.x<=w&&S.y>=x&&S.y<=g&&S!==s&&S!==a&&Wr(o,h,l,d,c,u,S.x,S.y)&&Ue(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function S0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!yr(i,s)&&Zf(i,e,e.next,s)&&fa(i,s)&&fa(s,i)&&(t.push(i.i,e.i,s.i),pa(e),pa(e.next),e=n=s),e=e.next}while(e!==n);return vs(e)}function w0(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&D0(a,o)){let l=Jf(a,o);a=vs(a,a.next),l=vs(l,l.next),da(a,t,e,i,s,r,0),da(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function E0(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Yf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(L0(c))}s.sort(T0);for(let r=0;r<s.length;r++)e=A0(s[r],e);return e}function T0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function A0(n,t){let e=R0(n,t);if(!e)return t;let i=Jf(e,n);return vs(i,i.next),vs(e,e.next)}function R0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(yr(n,e))return e;do{if(yr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&$f(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);fa(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&C0(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function C0(n,t){return Ue(n.prev,n,t.prev)<0&&Ue(t.next,n,n.next)<0}function I0(n,t,e,i){let s=n;do s.z===0&&(s.z=Sh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,P0(s)}function P0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Sh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function L0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function $f(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Wr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&$f(n,t,e,i,s,r,a,o)}function D0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!N0(n,t)&&(fa(n,t)&&fa(t,n)&&U0(n,t)&&(Ue(n.prev,n,t.prev)||Ue(n,t.prev,t))||yr(n,t)&&Ue(n.prev,n,n.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function yr(n,t){return n.x===t.x&&n.y===t.y}function Zf(n,t,e,i){let s=To(Ue(n,t,e)),r=To(Ue(n,t,i)),a=To(Ue(e,i,n)),o=To(Ue(e,i,t));return!!(s!==r&&a!==o||s===0&&Eo(n,e,t)||r===0&&Eo(n,i,t)||a===0&&Eo(e,n,i)||o===0&&Eo(e,t,i))}function Eo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function To(n){return n>0?1:n<0?-1:0}function N0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Zf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function fa(n,t){return Ue(n.prev,n,n.next)<0?Ue(n,t,n.next)>=0&&Ue(n,n.prev,t)>=0:Ue(n,t,n.prev)<0||Ue(n,n.next,t)<0}function U0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Jf(n,t){let e=wh(n.i,n.x,n.y),i=wh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Jd(n,t,e,i){let s=wh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function pa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function wh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function F0(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Eh=class{static triangulate(t,e,i=2){return v0(t,e,i)}},ys=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Kd(t),Qd(i,t);let a=t.length;e.forEach(Kd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Qd(i,e[l]);let o=Eh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Kd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Qd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ms=class n extends rn{constructor(t=new Yi([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new be(s,3)),this.setAttribute("uv",new be(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:p-.1,w=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:O0,E,S=!1,T,y,f,_;if(m){E=m.getSpacedPoints(h),S=!0,u=!1;let j=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,j),y=new P,f=new P,_=new P}u||(g=0,p=0,x=0,w=0);let C=o.extractPoints(c),R=C.shape,D=C.holes;!ys.isClockWise(R)&&(R=R.reverse());for(let j=0,ct=D.length;j<ct;j++){let at=D[j];ys.isClockWise(at)&&(D[j]=at.reverse())}function L(j){let at=10000000000000001e-36,At=j[0];for(let mt=1;mt<=j.length;mt++){let Qt=mt%j.length,Ut=j[Qt],ae=Ut.x-At.x,he=Ut.y-At.y,xe=ae*ae+he*he,U=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(At.x),Math.abs(At.y)),Ge=at*U*U;if(xe<=Ge){j.splice(Qt,1),mt--;continue}At=Ut}}L(R),D.forEach(L);let B=D.length,O=R;for(let j=0;j<B;j++){let ct=D[j];R=R.concat(ct)}function X(j,ct,at){return ct||Vt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ct,at)}let G=R.length;function Q(j,ct,at){let At,mt,Qt,Ut=j.x-ct.x,ae=j.y-ct.y,he=at.x-j.x,xe=at.y-j.y,U=Ut*Ut+ae*ae,Ge=Ut*xe-ae*he;if(Math.abs(Ge)>Number.EPSILON){let oe=Math.sqrt(U),Ee=Math.sqrt(he*he+xe*xe),ot=ct.x-ae/oe,Be=ct.y+Ut/oe,Gt=at.x-xe/Ee,$t=at.y+he/Ee,A=((Gt-ot)*xe-($t-Be)*he)/(Ut*xe-ae*he);At=ot+Ut*A-j.x,mt=Be+ae*A-j.y;let v=At*At+mt*mt;if(v<=2)return new st(At,mt);Qt=Math.sqrt(v/2)}else{let oe=!1;Ut>Number.EPSILON?he>Number.EPSILON&&(oe=!0):Ut<-Number.EPSILON?he<-Number.EPSILON&&(oe=!0):Math.sign(ae)===Math.sign(xe)&&(oe=!0),oe?(At=-ae,mt=Ut,Qt=Math.sqrt(U)):(At=Ut,mt=ae,Qt=Math.sqrt(U/2))}return new st(At/Qt,mt/Qt)}let q=[];for(let j=0,ct=O.length,at=ct-1,At=j+1;j<ct;j++,at++,At++)at===ct&&(at=0),At===ct&&(At=0),q[j]=Q(O[j],O[at],O[At]);let tt=[],ut,Tt=q.concat();for(let j=0,ct=B;j<ct;j++){let at=D[j];ut=[];for(let At=0,mt=at.length,Qt=mt-1,Ut=At+1;At<mt;At++,Qt++,Ut++)Qt===mt&&(Qt=0),Ut===mt&&(Ut=0),ut[At]=Q(at[At],at[Qt],at[Ut]);tt.push(ut),Tt=Tt.concat(ut)}let Kt;if(g===0)Kt=ys.triangulateShape(O,D);else{let j=[],ct=[];for(let at=0;at<g;at++){let At=at/g,mt=p*Math.cos(At*Math.PI/2),Qt=x*Math.sin(At*Math.PI/2)+w;for(let Ut=0,ae=O.length;Ut<ae;Ut++){let he=X(O[Ut],q[Ut],Qt);zt(he.x,he.y,-mt),At===0&&j.push(he)}for(let Ut=0,ae=B;Ut<ae;Ut++){let he=D[Ut];ut=tt[Ut];let xe=[];for(let U=0,Ge=he.length;U<Ge;U++){let oe=X(he[U],ut[U],Qt);zt(oe.x,oe.y,-mt),At===0&&xe.push(oe)}At===0&&ct.push(xe)}}Kt=ys.triangulateShape(j,ct)}let $=Kt.length,xt=x+w;for(let j=0;j<G;j++){let ct=u?X(R[j],Tt[j],xt):R[j];S?(f.copy(T.normals[0]).multiplyScalar(ct.x),y.copy(T.binormals[0]).multiplyScalar(ct.y),_.copy(E[0]).add(f).add(y),zt(_.x,_.y,_.z)):zt(ct.x,ct.y,0)}for(let j=1;j<=h;j++)for(let ct=0;ct<G;ct++){let at=u?X(R[ct],Tt[ct],xt):R[ct];S?(f.copy(T.normals[j]).multiplyScalar(at.x),y.copy(T.binormals[j]).multiplyScalar(at.y),_.copy(E[j]).add(f).add(y),zt(_.x,_.y,_.z)):zt(at.x,at.y,d/h*j)}for(let j=g-1;j>=0;j--){let ct=j/g,at=p*Math.cos(ct*Math.PI/2),At=x*Math.sin(ct*Math.PI/2)+w;for(let mt=0,Qt=O.length;mt<Qt;mt++){let Ut=X(O[mt],q[mt],At);zt(Ut.x,Ut.y,d+at)}for(let mt=0,Qt=D.length;mt<Qt;mt++){let Ut=D[mt];ut=tt[mt];for(let ae=0,he=Ut.length;ae<he;ae++){let xe=X(Ut[ae],ut[ae],At);S?zt(xe.x,xe.y+E[h-1].y,E[h-1].x+at):zt(xe.x,xe.y,d+at)}}}Rt(),kt();function Rt(){let j=s.length/3;if(u){let ct=0,at=G*ct;for(let At=0;At<$;At++){let mt=Kt[At];Le(mt[2]+at,mt[1]+at,mt[0]+at)}ct=h+g*2,at=G*ct;for(let At=0;At<$;At++){let mt=Kt[At];Le(mt[0]+at,mt[1]+at,mt[2]+at)}}else{for(let ct=0;ct<$;ct++){let at=Kt[ct];Le(at[2],at[1],at[0])}for(let ct=0;ct<$;ct++){let at=Kt[ct];Le(at[0]+G*h,at[1]+G*h,at[2]+G*h)}}i.addGroup(j,s.length/3-j,0)}function kt(){let j=s.length/3,ct=0;yt(O,ct),ct+=O.length;for(let at=0,At=D.length;at<At;at++){let mt=D[at];yt(mt,ct),ct+=mt.length}i.addGroup(j,s.length/3-j,1)}function yt(j,ct){let at=j.length;for(;--at>=0;){let At=at,mt=at-1;mt<0&&(mt=j.length-1);for(let Qt=0,Ut=h+g*2;Qt<Ut;Qt++){let ae=G*Qt,he=G*(Qt+1),xe=ct+At+ae,U=ct+mt+ae,Ge=ct+mt+he,oe=ct+At+he;Ht(xe,U,Ge,oe)}}}function zt(j,ct,at){l.push(j),l.push(ct),l.push(at)}function Le(j,ct,at){ie(j),ie(ct),ie(at);let At=s.length/3,mt=b.generateTopUV(i,s,At-3,At-2,At-1);fe(mt[0]),fe(mt[1]),fe(mt[2])}function Ht(j,ct,at,At){ie(j),ie(ct),ie(At),ie(ct),ie(at),ie(At);let mt=s.length/3,Qt=b.generateSideWallUV(i,s,mt-6,mt-3,mt-2,mt-1);fe(Qt[0]),fe(Qt[1]),fe(Qt[3]),fe(Qt[1]),fe(Qt[2]),fe(Qt[3])}function ie(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function fe(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return B0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new bh[s.type]().fromJSON(s)),new n(i,t.options)}},O0={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new st(r,a),new st(o,l),new st(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],p=t[s*3+1],x=t[s*3+2],w=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-d),new st(u,1-x),new st(w,1-m)]:[new st(o,1-l),new st(h,1-d),new st(p,1-x),new st(g,1-m)]}};function B0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Hn=class n extends Ko{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ii=class n extends rn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,p=[],x=[],w=[],g=[];for(let m=0;m<h;m++){let b=m*u-a;for(let E=0;E<c;E++){let S=E*d-r;x.push(S,-b,0),w.push(0,0,1),g.push(E/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let E=b+c*m,S=b+c*(m+1),T=b+1+c*(m+1),y=b+1+c*m;p.push(E,S,y),p.push(S,T,y)}this.setIndex(p),this.setAttribute("position",new be(x,3)),this.setAttribute("normal",new be(w,3)),this.setAttribute("uv",new be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ma=class n extends rn{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/s,p=new P,x=new st;for(let w=0;w<=s;w++){for(let g=0;g<=i;g++){let m=r+g/i*a;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,h.push(x.x,x.y)}d+=u}for(let w=0;w<s;w++){let g=w*(i+1);for(let m=0;m<i;m++){let b=m+g,E=b,S=b+i+1,T=b+i+2,y=b+1;o.push(E,S,y),o.push(S,T,y)}}this.setIndex(o),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ga=class n extends rn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new P,u=new P,p=[],x=[],w=[],g=[];for(let m=0;m<=i;m++){let b=[],E=m/i,S=a+E*o,T=t*Math.cos(S),y=Math.sqrt(t*t-T*T),f=0;m===0&&a===0?f=.5/e:m===i&&l===Math.PI&&(f=-.5/e);for(let _=0;_<=e;_++){let C=_/e,R=s+C*r;d.x=-y*Math.cos(R),d.y=T,d.z=y*Math.sin(R),x.push(d.x,d.y,d.z),u.copy(d).normalize(),w.push(u.x,u.y,u.z),g.push(C+f,1-E),b.push(c++)}h.push(b)}for(let m=0;m<i;m++)for(let b=0;b<e;b++){let E=h[m][b+1],S=h[m][b],T=h[m+1][b],y=h[m+1][b+1];(m!==0||a>0)&&p.push(E,S,y),(m!==i-1||l<Math.PI)&&p.push(S,T,y)}this.setIndex(p),this.setAttribute("position",new be(x,3)),this.setAttribute("normal",new be(w,3)),this.setAttribute("uv",new be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var bs=class n extends rn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new P,p=new P,x=new P;for(let w=0;w<=i;w++){let g=a+w/i*o;for(let m=0;m<=s;m++){let b=m/s*r;p.x=(t+e*Math.cos(g))*Math.cos(b),p.y=(t+e*Math.cos(g))*Math.sin(b),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),x.subVectors(p,u).normalize(),h.push(x.x,x.y,x.z),d.push(m/s),d.push(w/i)}}for(let w=1;w<=i;w++)for(let g=1;g<=s;g++){let m=(s+1)*w+g-1,b=(s+1)*(w-1)+g-1,E=(s+1)*(w-1)+g,S=(s+1)*w+g;l.push(m,b,S),l.push(b,E,S)}this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var xa=class extends mi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new qt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Is(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(jd(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(jd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function un(n){let t={};for(let e=0;e<n.length;e++){let i=Is(n[e]);for(let s in i)t[s]=i[s]}return t}function jd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function k0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function iu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var Kf={clone:Is,merge:un},z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=z0,this.fragmentShader=H0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=k0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new qt().setHex(s.value);break;case"v2":this.uniforms[i].value=new st().fromArray(s.value);break;case"v3":this.uniforms[i].value=new P().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Me().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},sl=class extends Gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ss=class extends mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var rl=class extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},al=class extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ao(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var $i=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ol=class extends $i{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_h,endingEnd:_h}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vh:r=t,o=2*e-i;break;case Mh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vh:a=t,l=2*i-e;break;case Mh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(i-e)/(s-e),w=x*x,g=w*x,m=-u*g+2*u*w-u*x,b=(1+u)*g+(-1.5-2*u)*w+(-.5+u)*x+1,E=(-1-p)*g+(1.5+p)*w+.5*x,S=p*g-p*w;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+b*a[c+T]+E*a[l+T]+S*a[d+T];return r}},ll=class extends $i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},cl=class extends $i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hl=class extends $i{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(i-e)/(s-e),w=1-x;for(let g=0;g!==o;++g)r[g]=a[c+g]*w+a[l+g]*x;return r}let u=o*2,p=t-1;for(let x=0;x!==o;++x){let w=a[c+x],g=a[l+x],m=p*u+x*2,b=d[m],E=d[m+1],S=t*u+x*2,T=h[S],y=h[S+1],f=V0(i,e,b,T,s);r[x]=Qf(f,w,E,y,g)}return r}};function Qf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function G0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function V0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Qf(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=G0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Dn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sr(e,this.TimeBufferType),this.values=sr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:sr(t.times,Array),values:sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ao(t.settings)&&(i.settings={inTangents:sr(t.settings.inTangents,Array),outTangents:sr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new hl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Yr:e=this.InterpolantFactoryMethodDiscrete;break;case Go:e=this.InterpolantFactoryMethodLinear;break;case Po:e=this.InterpolantFactoryMethodSmooth;break;case yh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return Po;case this.InterpolantFactoryMethodBezier:return yh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ao(this.settings)&&(tf(this.settings.inTangents,t),tf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ao(this.settings)&&(ef(this.settings.inTangents,t),ef(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Vt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&qm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Vt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Po,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,p=d+i;for(let x=0;x!==i;++x){let w=e[d+x];if(w!==e[u+x]||w!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)e[u+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ao(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function ef(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Go;var Zi=class extends Dn{constructor(t,e,i){super(t,e,i)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Yr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};ul.prototype.ValueTypeName="color";var dl=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};dl.prototype.ValueTypeName="number";var fl=class extends $i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)pi.slerpFlat(r,0,a,c-o,a,c,l);return r}},ya=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}};ya.prototype.ValueTypeName="quaternion";ya.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Dn{constructor(t,e,i){super(t,e,i)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Yr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};pl.prototype.ValueTypeName="vector";var ml=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],x=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jf=new ml,gl=class{constructor(t){this.manager=t!==void 0?t:jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var _a=class extends Mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},va=class extends _a{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},xh=new Me,nf=new P,sf=new P,xl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;nf.setFromMatrixPosition(t.matrixWorld),e.position.copy(nf),sf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){xh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(xh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===cr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(xh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ro=new P,Co=new pi,ci=new P,Ma=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ro,Co,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Co,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ro,Co,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Co,ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Vi=new P,rf=new st,af=new st,Cn=class extends Ma{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(Wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,rf,af),e.subVectors(af,rf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ws=class extends Ma{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Th=class extends xl{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ba=class extends _a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new Th}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var rr=-90,ar=1,_r=class extends Mn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(rr,ar,t,e);s.layers=this.layers,this.add(s);let r=new Cn(rr,ar,t,e);r.layers=this.layers,this.add(r);let a=new Cn(rr,ar,t,e);a.layers=this.layers,this.add(a);let o=new Cn(rr,ar,t,e);o.layers=this.layers,this.add(o);let l=new Cn(rr,ar,t,e);l.layers=this.layers,this.add(l);let c=new Cn(rr,ar,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===cr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let w=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=w,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},yl=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var su="\\[\\]\\.:\\/",W0=new RegExp("["+su+"]","g"),ru="[^"+su+"]",X0="[^"+su.replace("\\.","")+"]",q0=/((?:WC+[\/:])*)/.source.replace("WC",ru),Y0=/(WCOD+)?/.source.replace("WCOD",X0),$0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),Z0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),J0=new RegExp("^"+q0+Y0+$0+Z0+"$"),K0=["material","materials","bones","map"],Io=["__proto__","constructor","prototype"],Ah=class{constructor(t,e,i){let s=i||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ne=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(W0,"")}static parseTrackName(t){let e=J0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);K0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Io.includes(i)||Io.includes(e.objectIndex)||Io.includes(s)||Io.includes(r)){Vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Ah;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var YM=new Float32Array(1);var uu=class uu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};uu.prototype.isMatrix2=!0;var Rh=uu;function au(n,t,e,i){let s=Q0(i);switch(e){case $h:return n*t;case Jh:return n*t/s.components*s.byteLength;case wl:return n*t/s.components*s.byteLength;case ji:return n*t*2/s.components*s.byteLength;case El:return n*t*2/s.components*s.byteLength;case Zh:return n*t*3/s.components*s.byteLength;case ii:return n*t*4/s.components*s.byteLength;case Tl:return n*t*4/s.components*s.byteLength;case Ea:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rl:case Il:return Math.max(n,16)*Math.max(t,8)/4;case Al:case Cl:return Math.max(n,8)*Math.max(t,8)/2;case Pl:case Ll:case Nl:case Ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Dl:case Ca:case Fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case kl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ql:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case $l:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Kl:case Ql:case jl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case tc:case ec:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ia:case nc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Q0(n){switch(n){case wn:case Wh:return{byteLength:1,components:1};case Sr:case Xh:case ni:return{byteLength:2,components:1};case bl:case Sl:return{byteLength:2,components:4};case ei:case Ml:case Xn:return{byteLength:4,components:1};case qh:case Yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Mp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function tg(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,d),l.onUploadCallback();let x;if(h instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=n.HALF_FLOAT;else if(h instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=n.SHORT;else if(h instanceof Uint32Array)x=n.UNSIGNED_INT;else if(h instanceof Int32Array)x=n.INT;else if(h instanceof Int8Array)x=n.BYTE;else if(h instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let x=1;x<u.length;x++){let w=u[p],g=u[x];g.start<=w.start+w.count+1?w.count=Math.max(w.count,g.start+g.count-w.start):(++p,u[p]=g)}u.length=p+1;for(let x=0,w=u.length;x<w;x++){let g=u[x];n.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var eg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ng=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ig=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,og=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,lg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,hg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ug=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,pg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,mg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,wg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Eg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,qg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$g=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Qg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,jg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ex=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ox=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,hx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ux=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,px=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_x=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,wx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ux=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ox=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Bx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,kx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$x=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ty=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ey=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ry=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,oy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ly=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,cy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,py=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,my=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,_y=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,My=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,by=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ey=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ty=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ay=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ry=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Cy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Iy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Py=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ly=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ne={alphahash_fragment:eg,alphahash_pars_fragment:ng,alphamap_fragment:ig,alphamap_pars_fragment:sg,alphatest_fragment:rg,alphatest_pars_fragment:ag,aomap_fragment:og,aomap_pars_fragment:lg,batching_pars_vertex:cg,batching_vertex:hg,begin_vertex:ug,beginnormal_vertex:dg,bsdfs:fg,iridescence_fragment:pg,bumpmap_pars_fragment:mg,clipping_planes_fragment:gg,clipping_planes_pars_fragment:xg,clipping_planes_pars_vertex:yg,clipping_planes_vertex:_g,color_fragment:vg,color_pars_fragment:Mg,color_pars_vertex:bg,color_vertex:Sg,common:wg,defaultnormal_vertex:Eg,displacementmap_pars_vertex:Tg,displacementmap_vertex:Ag,emissivemap_fragment:Rg,emissivemap_pars_fragment:Cg,colorspace_fragment:Ig,colorspace_pars_fragment:Pg,envmap_fragment:Lg,envmap_common_pars_fragment:Dg,envmap_pars_fragment:Ng,envmap_pars_vertex:Ug,envmap_physical_pars_fragment:qg,envmap_vertex:Fg,fog_vertex:Og,fog_pars_vertex:Bg,fog_fragment:kg,fog_pars_fragment:zg,gradientmap_pars_fragment:Hg,lightmap_pars_fragment:Gg,lights_lambert_fragment:Vg,lights_lambert_pars_fragment:Wg,lights_pars_begin:Xg,lights_toon_fragment:Yg,lights_toon_pars_fragment:$g,lights_phong_fragment:Zg,lights_phong_pars_fragment:Jg,lights_physical_fragment:Kg,lights_physical_pars_fragment:Qg,lights_fragment_begin:jg,lights_fragment_maps:tx,lights_fragment_end:ex,lightprobes_pars_fragment:nx,logdepthbuf_fragment:ix,logdepthbuf_pars_fragment:sx,logdepthbuf_pars_vertex:rx,logdepthbuf_vertex:ax,map_fragment:ox,map_pars_fragment:lx,map_particle_fragment:cx,map_particle_pars_fragment:hx,metalnessmap_fragment:ux,metalnessmap_pars_fragment:dx,morphinstance_vertex:fx,morphcolor_vertex:px,morphnormal_vertex:mx,morphtarget_pars_vertex:gx,morphtarget_vertex:xx,normal_fragment_begin:yx,normal_fragment_maps:_x,normal_pars_fragment:vx,normal_pars_vertex:Mx,normal_vertex:bx,normalmap_pars_fragment:Sx,clearcoat_normal_fragment_begin:wx,clearcoat_normal_fragment_maps:Ex,clearcoat_pars_fragment:Tx,iridescence_pars_fragment:Ax,opaque_fragment:Rx,packing:Cx,premultiplied_alpha_fragment:Ix,project_vertex:Px,dithering_fragment:Lx,dithering_pars_fragment:Dx,roughnessmap_fragment:Nx,roughnessmap_pars_fragment:Ux,shadowmap_pars_fragment:Fx,shadowmap_pars_vertex:Ox,shadowmap_vertex:Bx,shadowmask_pars_fragment:kx,skinbase_vertex:zx,skinning_pars_vertex:Hx,skinning_vertex:Gx,skinnormal_vertex:Vx,specularmap_fragment:Wx,specularmap_pars_fragment:Xx,tonemapping_fragment:qx,tonemapping_pars_fragment:Yx,transmission_fragment:$x,transmission_pars_fragment:Zx,uv_pars_fragment:Jx,uv_pars_vertex:Kx,uv_vertex:Qx,worldpos_vertex:jx,background_vert:ty,background_frag:ey,backgroundCube_vert:ny,backgroundCube_frag:iy,cube_vert:sy,cube_frag:ry,depth_vert:ay,depth_frag:oy,distance_vert:ly,distance_frag:cy,equirect_vert:hy,equirect_frag:uy,linedashed_vert:dy,linedashed_frag:fy,meshbasic_vert:py,meshbasic_frag:my,meshlambert_vert:gy,meshlambert_frag:xy,meshmatcap_vert:yy,meshmatcap_frag:_y,meshnormal_vert:vy,meshnormal_frag:My,meshphong_vert:by,meshphong_frag:Sy,meshphysical_vert:wy,meshphysical_frag:Ey,meshtoon_vert:Ty,meshtoon_frag:Ay,points_vert:Ry,points_frag:Cy,shadow_vert:Iy,shadow_frag:Py,sprite_vert:Ly,sprite_frag:Dy},Da=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new sa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new gi(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:Is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:Ts});r.uniforms.tEquirect.value=e;let a=new Xe(s,r),o=e.minFilter;return e.minFilter===Rs&&(e.minFilter=_n),new _r(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},lc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new _r(1,10,null),this._boxMesh=new Xe(new gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Pi||t.mapping===Qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ep(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ep(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function cc(n,t,e){return new Da(n,{minFilter:Rs,generateMipmaps:t,type:ni,colorSpace:$r,depthBuffer:e})}function Er(n,t,e){return new Gn({name:n,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:bn,blending:Ts,depthTest:!1,depthWrite:!1})}function tp(n){return Er(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ep(n){return Er(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ny=256,np=256,Uy=512,pu=class{constructor(t){this._cubeMapGenerator=new lc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(sc(6/r),16),Ny),o=Math.min(2*a,np),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=cc(a,!1,!1),i.texture.minFilter=_n);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Fy());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Pi||t.mapping===Qi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(sc(s),np),Uy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Fy(){return Er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var bt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},vi={basic:{uniforms:un([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:un([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:un([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:un([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:un([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new qt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:un([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:un([bt.points,bt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:un([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:un([bt.common,bt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:un([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:un([bt.sprite,bt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:un([bt.common,bt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:un([bt.lights,bt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};vi.physical={uniforms:un([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var ac={r:0,b:0,g:0},Oy=new Me,bp=new Zt;bp.set(-1,0,0,0,1,0,0,0,1);function By(n,t,e,i,s,r){let a=new qt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,p=new WeakMap,x=null;function w(T){let y=T.isScene===!0?T.background:null;if(y&&y.isTexture){let f=y.mapping;(f===Pi||f===Qi||f===Sa||f===wa)&&T.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=g(T):y=t.get(y)}return y}function g(T){let y=T.background,f=p.get(T);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(T,f));let _=T.backgroundBlurriness;if(f.texture!==y||f.version!==y.pmremVersion||f.blurriness!==_){let C=y.image;if(!(C&&(y.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;x===null&&(x=new pu(n)),f.renderTarget=x.fromTexture(y,_,f.renderTarget),f.texture!==y&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),y.addEventListener("dispose",f.onTextureDispose),f.texture=y),f.version=y.pmremVersion,f.blurriness=_}return f.renderTarget.texture}function m(T){let y=!1,f=w(T);f===null?E(a,o):f&&f.isColor&&(E(f,1),y=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(T,y){let f=w(y);f&&f.isCubeTexture?(c===void 0&&(c=new Xe(new gi(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Is(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Oy.makeRotationFromEuler(y.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bp),c.material.toneMapped=de.getTransfer(f.colorSpace)!==ve,(h!==f||d!==f.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=f,d=f.version,u=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new Xe(new Ii(2,2),new Gn({name:"BackgroundMaterial",uniforms:Is(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=de.getTransfer(f.colorSpace)!==ve,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||d!==f.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=f,d=f.version,u=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,y){T.getRGB(ac,iu(n)),e.buffers.color.setClear(ac.r,ac.g,ac.b,y,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),o=y,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,E(a,o)},render:m,addToRenderList:b,dispose:S}}function ky(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(D,F,L,B,O){let X=!1,G=d(D,B,L,F);r!==G&&(r=G,c(r.object)),X=p(D,B,L,O),X&&x(D,B,L,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,S(D,F,L,B),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function d(D,F,L,B){let O=B.wireframe===!0,X=i[F.id];X===void 0&&(X={},i[F.id]=X);let G=D.isInstancedMesh===!0?D.id:0,Q=X[G];Q===void 0&&(Q={},X[G]=Q);let q=Q[L.id];q===void 0&&(q={},Q[L.id]=q);let tt=q[O];return tt===void 0&&(tt=u(l()),q[O]=tt),tt}function u(D){let F=[],L=[],B=[];for(let O=0;O<e;O++)F[O]=0,L[O]=0,B[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:B,object:D,attributes:{},index:null}}function p(D,F,L,B){let O=r.attributes,X=F.attributes,G=0,Q=L.getAttributes();for(let q in Q)if(Q[q].location>=0){let ut=O[q],Tt=X[q];if(Tt===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(Tt=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(Tt=D.instanceColor)),ut===void 0||ut.attribute!==Tt||Tt&&ut.data!==Tt.data)return!0;G++}return r.attributesNum!==G||r.index!==B}function x(D,F,L,B){let O={},X=F.attributes,G=0,Q=L.getAttributes();for(let q in Q)if(Q[q].location>=0){let ut=X[q];ut===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(ut=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(ut=D.instanceColor));let Tt={};Tt.attribute=ut,ut&&ut.data&&(Tt.data=ut.data),O[q]=Tt,G++}r.attributes=O,r.attributesNum=G,r.index=B}function w(){let D=r.newAttributes;for(let F=0,L=D.length;F<L;F++)D[F]=0}function g(D){m(D,0)}function m(D,F){let L=r.newAttributes,B=r.enabledAttributes,O=r.attributeDivisors;L[D]=1,B[D]===0&&(n.enableVertexAttribArray(D),B[D]=1),O[D]!==F&&(n.vertexAttribDivisor(D,F),O[D]=F)}function b(){let D=r.newAttributes,F=r.enabledAttributes;for(let L=0,B=F.length;L<B;L++)F[L]!==D[L]&&(n.disableVertexAttribArray(L),F[L]=0)}function E(D,F,L,B,O,X,G){G===!0?n.vertexAttribIPointer(D,F,L,O,X):n.vertexAttribPointer(D,F,L,B,O,X)}function S(D,F,L,B){w();let O=B.attributes,X=L.getAttributes(),G=F.defaultAttributeValues;for(let Q in X){let q=X[Q];if(q.location>=0){let tt=O[Q];if(tt===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor)),tt!==void 0){let ut=tt.normalized,Tt=tt.itemSize,Kt=t.get(tt);if(Kt===void 0)continue;let $=Kt.buffer,xt=Kt.type,Rt=Kt.bytesPerElement,kt=xt===n.INT||xt===n.UNSIGNED_INT||tt.gpuType===Ml;if(tt.isInterleavedBufferAttribute){let yt=tt.data,zt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Le=tt.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Ht=0;Ht<q.locationSize;Ht++)m(q.location+Ht,yt.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Ht=0;Ht<q.locationSize;Ht++)g(q.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Ht=0;Ht<q.locationSize;Ht++)E(q.location+Ht,Tt/q.locationSize,xt,ut,zt*Rt,(Le+Tt/q.locationSize*Ht)*Rt,kt)}else{if(tt.isInstancedBufferAttribute){for(let yt=0;yt<q.locationSize;yt++)m(q.location+yt,tt.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let yt=0;yt<q.locationSize;yt++)g(q.location+yt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let yt=0;yt<q.locationSize;yt++)E(q.location+yt,Tt/q.locationSize,xt,ut,Tt*Rt,Tt/q.locationSize*yt*Rt,kt)}}else if(G!==void 0){let ut=G[Q];if(ut!==void 0)switch(ut.length){case 2:n.vertexAttrib2fv(q.location,ut);break;case 3:n.vertexAttrib3fv(q.location,ut);break;case 4:n.vertexAttrib4fv(q.location,ut);break;default:n.vertexAttrib1fv(q.location,ut)}}}}b()}function T(){C();for(let D in i){let F=i[D];for(let L in F){let B=F[L];for(let O in B){let X=B[O];for(let G in X)h(X[G].object),delete X[G];delete B[O]}}delete i[D]}}function y(D){if(i[D.id]===void 0)return;let F=i[D.id];for(let L in F){let B=F[L];for(let O in B){let X=B[O];for(let G in X)h(X[G].object),delete X[G];delete B[O]}}delete i[D.id]}function f(D){for(let F in i){let L=i[F];for(let B in L){let O=L[B];if(O[D.id]===void 0)continue;let X=O[D.id];for(let G in X)h(X[G].object),delete X[G];delete O[D.id]}}}function _(D){for(let F in i){let L=i[F],B=D.isInstancedMesh===!0?D.id:0,O=L[B];if(O!==void 0){for(let X in O){let G=O[X];for(let Q in G)h(G[Q].object),delete G[Q];delete O[X]}delete L[B],Object.keys(L).length===0&&delete i[F]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:_,releaseStatesOfProgram:f,initAttributes:w,enableAttribute:g,disableUnusedAttributes:b}}function zy(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Hy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==ii&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let _=f===ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==wn&&f!==Xn&&!_&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:w,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:S,maxSamples:T,samples:y}}function Gy(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ti,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let x=d.clippingPlanes,w=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||x===null||x.length===0||r&&!g)r?h(null):c();else{let b=r?0:i,E=b*4,S=m.clippingState||null;l.value=S,S=h(x,u,E,p);for(let T=0;T!==E;++T)S[T]=e[T];m.clippingState=S,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,p,x){let w=d!==null?d.length:0,g=null;if(w!==0){if(g=l.value,x!==!0||g===null){let m=p+w*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,S=p;E!==w;++E,S+=4)a.copy(d[E]).applyMatrix4(b,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,g}}var ip=256,Vy=3,Wy=20,Sp=256,wp=16,Xy=3,qy=new P,Yy=new qt,hc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=qy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,w=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(t.background=l.getClearColor(Yy));let g=new _r(i,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=x,t.background=w,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ip,sc(t))}_fromTexture(t,e){t.mapping===Pi||t.mapping===Qi?this._setSize(t.image.length===0?ip:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=cc(t,!1,!1),i=Math.log2(t)-Vy;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=cc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$y(),this._integrationMaterial=Zy());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Xy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Sp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Jy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function $y(){return Er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Zy(){return Er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Jy(){return Er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ky(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Sa||p===wa)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let w=new Da(x.height);return w.fromEquirectangularTexture(n,u),t.set(u,w),u.addEventListener("dispose",c),o(w.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,x=p===Sa||p===wa,w=p===Pi||p===Qi;if(x||w){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new hc(n)),g=x?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let b=u.image;return x&&b&&b.height>0||w&&b&&l(b)?(i===null&&(i=new hc(n)),g=x?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,p){return p===Sa?u.mapping=Pi:p===wa&&(u.mapping=Qi),u}function l(u){let p=0,x=6;for(let w=0;w<x;w++)u[w]!==void 0&&p++;return p===x}function c(u){let p=u.target;p.removeEventListener("dispose",c);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Qy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ui("WebGLRenderer: "+i+" extension not supported."),s}}}function jy(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let g in x.attributes)t.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let w=r.get(x);w&&(t.remove(w),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,w){return s[w.id]!==void 0||(w.addEventListener("dispose",o),s[w.id]=new WeakRef(w),a.register(w,w.id,w),e.memory.geometries++),w}function h(x){let w=x.attributes;for(let g in w)t.update(w[g],n.ARRAY_BUFFER)}function d(x){let w=x.index,g=x.attributes.position,m=0;if(g===void 0)return;let b=w!==null?w.count:g.count-1,E=g.count>=65535?na:ea,S=new E(Math.ceil(b/3)*6,1),T=S.array;if(w!==null){let f=w.array;m=w.version;for(let _=0,C=0;_<b;_+=3){let R=f[_+0],D=f[_+1],F=f[_+2];T[C++]=R,T[C++]=D,T[C++]=D,T[C++]=F,T[C++]=F,T[C++]=R}}else{m=g.version;for(let f=0,_=0;f<b;f+=3){let C=f+0,R=f+1,D=f+2;T[_++]=C,T[_++]=R,T[_++]=R,T[_++]=D,T[_++]=D,T[_++]=C}}S.version=m;let y=r.get(x);y&&t.remove(y),r.set(x,S)}function u(x){let w=r.get(x);if(w){let g=x.index;g!==null&&w.version<g.version&&d(x)}else d(x);return r.get(x)}function p(){for(let x in s){let w=s[x].deref();w!==void 0&&l(w)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function t_(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),e.update(u,i,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let w=0;for(let g=0;g<p;g++)w+=u[g];e.update(w,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function e_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Vt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function n_(n,t,e){let i=new WeakMap,s=new Ie;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let C=function(){f.dispose(),i.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],E=0;p===!0&&(E=1),x===!0&&(E=2),w===!0&&(E=3);let S=o.attributes.position.count*E,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let y=new Float32Array(S*T*4*d),f=new Qr(y,S,T,d);f.type=Xn,f.needsUpdate=!0;let _=E*4;for(let R=0;R<d;R++){let D=g[R],F=m[R],L=b[R],B=S*T*4*R;for(let O=0;O<D.count;O++){let X=O*_;p===!0&&(s.fromBufferAttribute(D,O),y[B+X+0]=s.x,y[B+X+1]=s.y,y[B+X+2]=s.z,y[B+X+3]=0),x===!0&&(s.fromBufferAttribute(F,O),y[B+X+4]=s.x,y[B+X+5]=s.y,y[B+X+6]=s.z,y[B+X+7]=0),w===!0&&(s.fromBufferAttribute(L,O),y[B+X+8]=s.x,y[B+X+9]=s.y,y[B+X+10]=s.z,y[B+X+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:f,size:new st(S,T)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let w=0;w<c.length;w++)p+=c[w];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function i_(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var s_={[Uh]:"LINEAR_TONE_MAPPING",[Fh]:"REINHARD_TONE_MAPPING",[Oh]:"CINEON_TONE_MAPPING",[Bh]:"ACES_FILMIC_TONE_MAPPING",[zh]:"AGX_TONE_MAPPING",[Hh]:"NEUTRAL_TONE_MAPPING",[kh]:"CUSTOM_TONE_MAPPING"};function r_(n,t,e,i,s,r){let a=new In(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new rn;h.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new be([0,2,0,0,2,0],2));let d=new sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Xe(h,d),p=new ws(-1,1,1,-1,0,1),x=null,w=null,g=!1,m,b=null,E=[],S=!1,T=performance.now();this.setSize=function(y,f){a.setSize(y,f),o!==null&&o.setSize(y,f),l!==null&&l.setSize(y,f);for(let _=0;_<E.length;_++){let C=E[_];C.setSize&&C.setSize(y,f)}},this.setEffects=function(y){E=y,S=E.length>0&&E[0].isRenderPass===!0;let f=a.width,_=a.height;E.length>0&&o===null&&(o=new In(f,_,{type:ni,depthBuffer:!1,stencilBuffer:!1}),l=new In(f,_,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&E.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Ci(f,_),r===!0&&(c.format=yi,c.type=Cs)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<E.length;R++){let D=E[R];D.setSize&&D.setSize(f,_),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(y,f){if(g||y.toneMapping===Wn&&E.length===0)return!1;if(b=f,f!==null){let _=f.width,C=f.height;(a.width!==_||a.height!==C)&&this.setSize(_,C)}return S===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=Wn,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=m,g=!0;let f=performance.now(),_=(f-T)/1e3;T=f;let C=a,R=o;for(let D=0;D<E.length;D++){let F=E[D];F.enabled!==!1&&(F.render(y,R,C,_),F.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(x!==y.outputColorSpace||w!==y.toneMapping){x=y.outputColorSpace,w=y.toneMapping,d.defines={},de.getTransfer(x)===ve&&(d.defines.SRGB_TRANSFER="");let D=s_[w];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,y.setRenderTarget(b),y.render(u,p),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Ep=new vn,Tp=new Ci(1,1),Ap=new ra(1),Rp=new Qr,Cp=new qo,Ip=new sa,sp=[],rp=[],ap=new Float32Array(16),op=new Float32Array(9),lp=new Float32Array(4);function Tr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=sp[s];if(r===void 0&&(r=new Float32Array(s),sp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function dc(n,t){let e=rp[t];e===void 0&&(e=new Int32Array(t),rp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function a_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2fv(this.addr,t),Ke(e,t)}}function l_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;n.uniform3fv(this.addr,t),Ke(e,t)}}function c_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4fv(this.addr,t),Ke(e,t)}}function h_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,i))return;lp.set(i),n.uniformMatrix2fv(this.addr,!1,lp),Ke(e,i)}}function u_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,i))return;op.set(i),n.uniformMatrix3fv(this.addr,!1,op),Ke(e,i)}}function d_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,i))return;ap.set(i),n.uniformMatrix4fv(this.addr,!1,ap),Ke(e,i)}}function f_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function p_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2iv(this.addr,t),Ke(e,t)}}function m_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3iv(this.addr,t),Ke(e,t)}}function g_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4iv(this.addr,t),Ke(e,t)}}function x_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2uiv(this.addr,t),Ke(e,t)}}function __(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3uiv(this.addr,t),Ke(e,t)}}function v_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4uiv(this.addr,t),Ke(e,t)}}function fc(n){return n.version===0&&(n.compareFunction=jh,n.needsUpdate=!0),n}function M_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=fc(Tp):r=Ep,e.setTexture2D(t||r,s)}function b_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Cp,s)}function S_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=fc(Ap):r=Ip,e.setTextureCube(t||r,s)}function w_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Rp,s)}function E_(n){switch(n){case 5126:return a_;case 35664:return o_;case 35665:return l_;case 35666:return c_;case 35674:return h_;case 35675:return u_;case 35676:return d_;case 5124:case 35670:return f_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return g_;case 5125:return x_;case 36294:return y_;case 36295:return __;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return M_;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return w_}}function T_(n,t){n.uniform1fv(this.addr,t)}function A_(n,t){let e=Tr(t,this.size,2);n.uniform2fv(this.addr,e)}function R_(n,t){let e=Tr(t,this.size,3);n.uniform3fv(this.addr,e)}function C_(n,t){let e=Tr(t,this.size,4);n.uniform4fv(this.addr,e)}function I_(n,t){let e=Tr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function P_(n,t){let e=Tr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function L_(n,t){let e=Tr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function D_(n,t){n.uniform1iv(this.addr,t)}function N_(n,t){n.uniform2iv(this.addr,t)}function U_(n,t){n.uniform3iv(this.addr,t)}function F_(n,t){n.uniform4iv(this.addr,t)}function O_(n,t){n.uniform1uiv(this.addr,t)}function B_(n,t){n.uniform2uiv(this.addr,t)}function k_(n,t){n.uniform3uiv(this.addr,t)}function z_(n,t){n.uniform4uiv(this.addr,t)}function H_(n,t,e){let i=this.cache,s=t.length,r=dc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=fc(Tp):a=Ep;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function G_(n,t,e){let i=this.cache,s=t.length,r=dc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Cp,r[a])}function V_(n,t,e){let i=this.cache,s=t.length,r=dc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=fc(Ap):a=Ip;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function W_(n,t,e){let i=this.cache,s=t.length,r=dc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Rp,r[a])}function X_(n){switch(n){case 5126:return T_;case 35664:return A_;case 35665:return R_;case 35666:return C_;case 35674:return I_;case 35675:return P_;case 35676:return L_;case 5124:case 35670:return D_;case 35667:case 35671:return N_;case 35668:case 35672:return U_;case 35669:case 35673:return F_;case 5125:return O_;case 36294:return B_;case 36295:return k_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return W_}}var mu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=E_(e.type)}},gu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=X_(e.type)}},xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},du=/(\w+)(\])?(\[|\.)?/g;function cp(n,t){n.seq.push(t),n.map[t.id]=t}function q_(n,t,e){let i=n.name,s=i.length;for(du.lastIndex=0;;){let r=du.exec(i),a=du.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){cp(e,c===void 0?new mu(o,n,t):new gu(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new xu(o),cp(e,d)),e=d}}}var wr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);q_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function hp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Y_=37297,$_=0;function Z_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var up=new Zt;function J_(n){de._getMatrix(up,de.workingColorSpace,n);let t=`mat3( ${up.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(n)){case Zr:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function dp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Z_(n.getShaderSource(t),o)}else return r}function K_(n,t){let e=J_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Q_={[Uh]:"Linear",[Fh]:"Reinhard",[Oh]:"Cineon",[Bh]:"ACESFilmic",[zh]:"AgX",[Hh]:"Neutral",[kh]:"Custom"};function j_(n,t){let e=Q_[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var oc=new P;function tv(){de.getLuminanceCoefficients(oc);let n=oc.x.toFixed(4),t=oc.y.toFixed(4),e=oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ev(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function nv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function iv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function La(n){return n!==""}function fp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(n){return n.replace(sv,rv)}function rv(n,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yu(e)}var av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mp(n){return n.replace(av,ov)}function ov(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var lv={[Es]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function cv(n){return lv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hv={[Qi]:"ENVMAP_MODE_REFRACTION"};function uv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":hv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dv={[Nh]:"ENVMAP_BLENDING_MULTIPLY",[Rf]:"ENVMAP_BLENDING_MIX",[Cf]:"ENVMAP_BLENDING_ADD"};function fv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":dv[n.combine]||"ENVMAP_BLENDING_NONE"}function pv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=cv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=uv(e),d=fv(e),u=ev(e),p=nv(r),x=s.createProgram(),w,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(La).join(`
`),w.length>0&&(w+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(La).join(`
`),g.length>0&&(g+=`
`)):(w=[gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),g=[gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wn?"#define TONE_MAPPING":"",e.toneMapping!==Wn?ne.tonemapping_pars_fragment:"",e.toneMapping!==Wn?j_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,K_("linearToOutputTexel",e.outputColorSpace),tv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(La).join(`
`)),a=yu(a),a=fp(a,e),a=pp(a,e),o=yu(o),o=fp(o,e),o=pp(o,e),a=mp(a),o=mp(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,w=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,g=["#define varying in",e.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+w+a,E=m+g+o,S=hp(s,s.VERTEX_SHADER,b),T=hp(s,s.FRAGMENT_SHADER,E);s.attachShader(x,S),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function y(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(T)||"",B=D.trim(),O=F.trim(),X=L.trim(),G=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,T);else{let q=dp(s,S,"vertex"),tt=dp(s,T,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+q+`
`+tt)}else B!==""?Xt("WebGLProgram: Program Info Log:",B):(O===""||X==="")&&(Q=!1);Q&&(R.diagnostics={runnable:G,programLog:B,vertexShader:{log:O,prefix:w},fragmentShader:{log:X,prefix:g}})}s.deleteShader(S),s.deleteShader(T),f=new wr(s,x),_=iv(s,x)}let f;this.getUniforms=function(){return f===void 0&&y(this),f};let _;this.getAttributes=function(){return _===void 0&&y(this),_};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(x,Y_)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=T,this}var mv=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new vu(t),e.set(t,i)),i}},vu=class{constructor(t){this.id=mv++,this.code=t,this.usedTimes=0}};function gv(n){return n===ji||n===Ca||n===Ia}function xv(n,t,e,i,s,r){let a=new jr,o=new _u,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return l.add(f),f===0?"uv":`uv${f}`}function x(f,_,C,R,D,F){let L=R.fog,B=D.geometry,O=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?R.environment:null,X=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,G=t.get(f.envMap||O,X),Q=u[f.type],q=i.precision;f.precision!==null&&(q=i.getMaxPrecision(f.precision),q!==f.precision&&Xt("WebGLProgram.getParameters:",f.precision,"not supported, using",q,"instead."));let tt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ut=tt!==void 0?tt.length:0,Tt=0;B.morphAttributes.position!==void 0&&(Tt=1),B.morphAttributes.normal!==void 0&&(Tt=2),B.morphAttributes.color!==void 0&&(Tt=3);let Kt,$,xt,Rt;if(Q){let vt=vi[Q];Kt=vt.vertexShader,$=vt.fragmentShader}else{Kt=f.vertexShader,$=f.fragmentShader;let vt=o.getVertexShaderStage(f),ee=o.getFragmentShaderStage(f);o.update(f,vt,ee),xt=vt.id,Rt=ee.id}let kt=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),zt=D.isInstancedMesh===!0,Le=D.isBatchedMesh===!0,Ht=!!f.map,ie=!!f.matcap,fe=!!G,j=fe&&G.isPMREMTexture===!0,ct=!!f.aoMap,at=!!f.lightMap,At=!!f.bumpMap&&f.wireframe===!1,mt=!!f.normalMap,Qt=!!f.displacementMap,Ut=!!f.emissiveMap,ae=!!f.metalnessMap,he=!!f.roughnessMap,xe=f.anisotropy>0,U=f.clearcoat>0,Ge=f.diffuseRoughness>0,oe=f.dispersion>0,Ee=f.retroreflectivity>0,ot=f.iridescence>0,Be=f.sheen>0,Gt=f.transmission>0,$t=xe&&!!f.anisotropyMap,A=U&&!!f.clearcoatMap,v=U&&!!f.clearcoatNormalMap,z=U&&!!f.clearcoatRoughnessMap,et=Ge&&!!f.diffuseRoughnessMap,K=ot&&!!f.iridescenceMap,lt=ot&&!!f.iridescenceThicknessMap,dt=Be&&!!f.sheenColorMap,Z=Be&&!!f.sheenRoughnessMap,J=!!f.specularMap,ht=!!f.specularColorMap,Ct=!!f.specularIntensityMap,I=Gt&&!!f.transmissionMap,Y=Gt&&!!f.thicknessMap,nt=!!f.gradientMap,rt=!!f.alphaMap,gt=f.alphaTest>0,_t=!!f.alphaHash,Wt=!!f.extensions,it=Wn;f.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(it=n.toneMapping);let jt=j?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Dt={shaderID:Q,shaderType:f.type,shaderName:f.name,vertexShader:Kt,fragmentShader:$,defines:f.defines,customVertexShaderID:xt,customFragmentShaderID:Rt,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:q,batching:Le,batchingColor:Le&&D._colorsTexture!==null,instancing:zt,instancingColor:zt&&D.instanceColor!==null,instancingMorph:zt&&D.morphTexture!==null,outputColorSpace:kt===null?n.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ht,matcap:ie,envMap:fe,envMapMode:fe&&G.mapping,envMapPMREM:j,envMapMaxLod:j?jt.length-1:null,envMapSize:j?jt[0].width:null,aoMap:ct,lightMap:at,bumpMap:At,normalMap:mt,displacementMap:Qt,emissiveMap:Ut,normalMapObjectSpace:mt&&f.normalMapType===Lf,normalMapTangentSpace:mt&&f.normalMapType===ic,packedNormalMap:mt&&f.normalMapType===ic&&gv(f.normalMap.format),metalnessMap:ae,roughnessMap:he,anisotropy:xe,anisotropyMap:$t,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:z,diffuseRoughness:Ge,diffuseRoughnessMap:et,dispersion:oe,retroreflection:Ee,iridescence:ot,iridescenceMap:K,iridescenceThicknessMap:lt,sheen:Be,sheenColorMap:dt,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ht,specularIntensityMap:Ct,transmission:Gt,transmissionMap:I,thicknessMap:Y,gradientMap:nt,opaque:f.transparent===!1&&f.blending===Mr&&f.alphaToCoverage===!1,alphaMap:rt,alphaTest:gt,alphaHash:_t,combine:f.combine,mapUv:Ht&&p(f.map.channel),aoMapUv:ct&&p(f.aoMap.channel),lightMapUv:at&&p(f.lightMap.channel),bumpMapUv:At&&p(f.bumpMap.channel),normalMapUv:mt&&p(f.normalMap.channel),displacementMapUv:Qt&&p(f.displacementMap.channel),emissiveMapUv:Ut&&p(f.emissiveMap.channel),metalnessMapUv:ae&&p(f.metalnessMap.channel),roughnessMapUv:he&&p(f.roughnessMap.channel),anisotropyMapUv:$t&&p(f.anisotropyMap.channel),clearcoatMapUv:A&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:v&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(f.sheenRoughnessMap.channel),specularMapUv:J&&p(f.specularMap.channel),specularColorMapUv:ht&&p(f.specularColorMap.channel),specularIntensityMapUv:Ct&&p(f.specularIntensityMap.channel),transmissionMapUv:I&&p(f.transmissionMap.channel),thicknessMapUv:Y&&p(f.thicknessMap.channel),alphaMapUv:rt&&p(f.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(mt||xe),vertexNormals:!!B.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(Ht||rt),fog:!!L,useFog:f.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||B.attributes.normal===void 0&&mt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:yt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Tt,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:Ht&&f.map.isVideoTexture===!0&&de.getTransfer(f.map.colorSpace)===ve,decodeVideoTextureEmissive:Ut&&f.emissiveMap.isVideoTexture===!0&&de.getTransfer(f.emissiveMap.colorSpace)===ve,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Vn,flipSided:f.side===bn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Wt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&f.extensions.multiDraw===!0||Le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function w(f){let _=[];if(f.shaderID?_.push(f.shaderID):(_.push(f.customVertexShaderID),_.push(f.customFragmentShaderID)),f.defines!==void 0)for(let C in f.defines)_.push(C),_.push(f.defines[C]);return f.isRawShaderMaterial===!1&&(g(_,f),m(_,f)),_.push(f.customProgramCacheKey),_.join()}function g(f,_){f.push(_.precision),f.push(_.outputColorSpace),f.push(_.envMapMode),f.push(_.envMapPMREM),f.push(_.envMapMaxLod),f.push(_.envMapSize),f.push(_.mapUv),f.push(_.alphaMapUv),f.push(_.lightMapUv),f.push(_.aoMapUv),f.push(_.bumpMapUv),f.push(_.normalMapUv),f.push(_.displacementMapUv),f.push(_.emissiveMapUv),f.push(_.metalnessMapUv),f.push(_.roughnessMapUv),f.push(_.anisotropyMapUv),f.push(_.clearcoatMapUv),f.push(_.clearcoatNormalMapUv),f.push(_.clearcoatRoughnessMapUv),f.push(_.diffuseRoughnessMapUv),f.push(_.iridescenceMapUv),f.push(_.iridescenceThicknessMapUv),f.push(_.sheenColorMapUv),f.push(_.sheenRoughnessMapUv),f.push(_.specularMapUv),f.push(_.specularColorMapUv),f.push(_.specularIntensityMapUv),f.push(_.transmissionMapUv),f.push(_.thicknessMapUv),f.push(_.combine),f.push(_.fogExp2),f.push(_.sizeAttenuation),f.push(_.morphTargetsCount),f.push(_.numSunLights),f.push(_.numDirLights),f.push(_.numPointLights),f.push(_.numSpotLights),f.push(_.numSpotLightMaps),f.push(_.numHemiLights),f.push(_.numRectAreaLights),f.push(_.numSunLightShadows),f.push(_.numDirLightShadows),f.push(_.numPointLightShadows),f.push(_.numSpotLightShadows),f.push(_.numSpotLightShadowsWithMaps),f.push(_.numLightProbeGrids),f.push(_.shadowMapType),f.push(_.toneMapping),f.push(_.numClippingPlanes),f.push(_.numClipIntersection),f.push(_.depthPacking)}function m(f,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function b(f){let _=u[f.type],C;if(_){let R=vi[_];C=Kf.clone(R.uniforms)}else C=f.uniforms;return C}function E(f,_){let C=h.get(_);return C!==void 0?++C.usedTimes:(C=new pv(n,_,f,s),c.push(C),h.set(_,C)),C}function S(f){if(--f.usedTimes===0){let _=c.indexOf(f);c[_]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function T(f){o.remove(f)}function y(){o.dispose()}return{getParameters:x,getProgramCacheKey:w,getUniforms:b,acquireProgram:E,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:y}}function yv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function _v(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function xp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function yp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,x,w,g,m){let b=n[t];return b===void 0?(b={id:u.id,object:u,geometry:p,material:x,materialVariant:a(u),groupOrder:w,renderOrder:u.renderOrder,z:g,group:m},n[t]=b):(b.id=u.id,b.object=u,b.geometry=p,b.material=x,b.materialVariant=a(u),b.groupOrder=w,b.renderOrder=u.renderOrder,b.z=g,b.group=m),t++,b}function l(u,p,x,w,g,m,b){b.reversedDepth===!0&&(g=-g);let E=o(u,p,x,w,g,m);x.transmission>0?i.push(E):x.transparent===!0?s.push(E):e.push(E)}function c(u,p,x,w,g,m){let b=o(u,p,x,w,g,m);x.transmission>0?i.unshift(b):x.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,p){e.length>1&&e.sort(u||_v),i.length>1&&i.sort(p||xp),s.length>1&&s.sort(p||xp)}function d(){for(let u=t,p=n.length;u<p;u++){let x=n[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function vv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new yp,n.set(i,[a])):s>=r.length?(a=new yp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Mv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new qt};break;case"SpotLight":e={position:new P,direction:new P,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function bv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Sv=0;function wv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ev(n){let t=new Mv,e=bv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Me,a=new Me;function o(c){let h=0,d=0,u=0,p=0,x=0,w=0,g=0,m=0,b=0,E=0,S=0,T=0,y=0,f=0,_=0,C=0;c.sort(wv);for(let D=0,F=c.length;D<F;D++){let L=c[D],B=L.color,O=L.intensity,X=L.distance,G=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ji?G=L.shadow.map.texture:G=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*O,d+=B.g*O,u+=B.b*O;else if(L.isSunLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,tt=e.get(L);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[x]=tt,i.sunShadowMap[x]=G;let ut=q.getViewportCount();for(let Tt=0;Tt<ut;Tt++)i.sunShadowMatrix[w+Tt]=q.getMatrix(Tt),i.sunShadowCascade[w+Tt]=q._cascadeData[Tt];w+=ut,x++}i.sun[p]=Q,p++}else if(L.isDirectionalLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,tt=e.get(L);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,i.directionalShadow[g]=tt,i.directionalShadowMap[g]=G,i.directionalShadowMatrix[g]=L.shadow.matrix,T++}i.directional[g]=Q,g++}else if(L.isSpotLight){let Q=t.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(B).multiplyScalar(O),Q.distance=X,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,i.spot[b]=Q;let q=L.shadow;if(L.map&&(i.spotLightMap[_]=L.map,_++,q.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[b]=q.matrix,L.castShadow){let tt=e.get(L);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,i.spotShadow[b]=tt,i.spotShadowMap[b]=G,f++}b++}else if(L.isRectAreaLight){let Q=t.get(L);Q.color.copy(B).multiplyScalar(O),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),i.rectArea[E]=Q,E++}else if(L.isPointLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){let q=L.shadow,tt=e.get(L);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,tt.shadowCameraNear=q.camera.near,tt.shadowCameraFar=q.camera.far,i.pointShadow[m]=tt,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=L.shadow.matrix,y++}i.point[m]=Q,m++}else if(L.isHemisphereLight){let Q=t.get(L);Q.skyColor.copy(L.color).multiplyScalar(O),Q.groundColor.copy(L.groundColor).multiplyScalar(O),i.hemi[S]=Q,S++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let R=i.hash;(R.sunLength!==p||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==b||R.rectAreaLength!==E||R.hemiLength!==S||R.numSunShadows!==x||R.numDirectionalShadows!==T||R.numPointShadows!==y||R.numSpotShadows!==f||R.numSpotMaps!==_)&&(i.sun.length=p,i.directional.length=g,i.spot.length=b,i.rectArea.length=E,i.point.length=m,i.hemi.length=S,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+_-C,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=C,R.sunLength=p,R.directionalLength=g,R.pointLength=m,R.spotLength=b,R.rectAreaLength=E,R.hemiLength=S,R.numSunShadows=x,R.numDirectionalShadows=T,R.numPointShadows=y,R.numSpotShadows=f,R.numSpotMaps=_,i.version=Sv++)}function l(c,h){let d=0,u=0,p=0,x=0,w=0,g=0,m=h.matrixWorldInverse;for(let b=0,E=c.length;b<E;b++){let S=c[b];if(S.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),d++}else if(S.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(S.isSpotLight){let T=i.spot[x];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),x++}else if(S.isRectAreaLight){let T=i.rectArea[w];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),w++}else if(S.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function _p(n){let t=new Ev(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Tv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new _p(n),t.set(s,[o])):r>=a.length?(o=new _p(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Cv=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Iv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],vp=new Me,Pa=new P,fu=new P;function Pv(n,t,e){let i=new qi,s=new st,r=new st,a=new Ie,o=new rl,l=new al,c={},h=e.maxTextureSize,d={[Ki]:bn,[bn]:Ki,[Vn]:Vn},u=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Av,fragmentShader:Rv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new rn;x.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Xe(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let m=this.type;this.render=function(y,f,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===cf&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);let C=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Ts),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=m!==this.type;L&&f.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(O=>O.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,O=y.length;B<O;B++){let X=y[B],G=X.shadow;if(G===void 0){Xt("WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Q=G.getFrameExtents();s.multiply(Q),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,G.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||L===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===vr){if(X.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new In(s.x,s.y,{format:ji,type:ni,minFilter:_n,magFilter:_n,generateMipmaps:!1}),G.map.texture.name=X.name+".shadowMap",G.map.depthTexture=new Ci(s.x,s.y,Xn),G.map.depthTexture.name=X.name+".shadowMapDepth",G.map.depthTexture.format=di,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Fe,G.map.depthTexture.magFilter=Fe}else X.isPointLight?(G.map=new Da(s.x),G.map.depthTexture=new ra(s.x,ei)):(G.map=new In(s.x,s.y),G.map.depthTexture=new Ci(s.x,s.y,ei)),G.map.depthTexture.name=X.name+".shadowMap",G.map.depthTexture.format=di,this.type===Es?(G.map.depthTexture.compareFunction=q?Qh:Kh,G.map.depthTexture.minFilter=_n,G.map.depthTexture.magFilter=_n):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Fe,G.map.depthTexture.magFilter=Fe);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let tt=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();X.isPointLight!==!0&&G.updateMatrices(X,_);let ut=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:_.layers;for(let Tt=0;Tt<tt;Tt++){let Kt=G.getCamera(Tt);if(X.isPointLight){let $=G.camera,xt=G.matrix,Rt=X.distance||$.far;Rt!==$.far&&($.far=Rt,$.updateProjectionMatrix()),Pa.setFromMatrixPosition(X.matrixWorld),$.position.copy(Pa),fu.copy($.position),fu.add(Cv[Tt]),$.up.copy(Iv[Tt]),$.lookAt(fu),$.updateMatrixWorld(),xt.makeTranslation(-Pa.x,-Pa.y,-Pa.z),vp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),G._frustum.setFromProjectionMatrix(vp,$.coordinateSystem,$.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,Tt),n.clear();else{Tt===0&&(n.setRenderTarget(G.map),n.clear());let $=G.getViewport(Tt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),F.viewport(a)}i=G.getFrustum(Tt),S(f,_,Kt,X,ut,this.type)}G.isPointLightShadow!==!0&&this.type===vr&&b(G,_),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(C,R,D)};function b(y,f){let _=t.update(w);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new In(s.x,s.y,{format:ji,type:ni}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(f,null,_,u,w,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(f,null,_,p,w,null)}function E(y,f,_,C){let R=null,D=_.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(D!==void 0)R=D;else if(R=_.isPointLight===!0?l:o,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let F=R.uuid,L=f.uuid,B=c[F];B===void 0&&(B={},c[F]=B);let O=B[L];O===void 0&&(O=R.clone(),B[L]=O,f.addEventListener("dispose",T)),R=O}if(R.visible=f.visible,R.wireframe=f.wireframe,C===vr?R.side=f.shadowSide!==null?f.shadowSide:f.side:R.side=f.shadowSide!==null?f.shadowSide:d[f.side],R.alphaMap=f.alphaMap,R.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,R.map=f.map,R.clipShadows=f.clipShadows,R.clippingPlanes=f.clippingPlanes,R.clipIntersection=f.clipIntersection,R.displacementMap=f.displacementMap,R.displacementScale=f.displacementScale,R.displacementBias=f.displacementBias,R.wireframeLinewidth=f.wireframeLinewidth,R.linewidth=f.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=n.properties.get(R);F.light=_}return R}function S(y,f,_,C,R,D){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&D===vr)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,y.matrixWorld);let B=t.update(y),O=y.material;if(Array.isArray(O)){let X=B.groups;for(let G=0,Q=X.length;G<Q;G++){let q=X[G],tt=O[q.materialIndex];if(tt&&tt.visible){let ut=E(y,tt,C,D);y.onBeforeShadow(n,y,f,_,B,ut,q),n.renderBufferDirect(_,null,B,ut,y,q),y.onAfterShadow(n,y,f,_,B,ut,q)}}}else if(O.visible){let X=E(y,O,C,D);y.onBeforeShadow(n,y,f,_,B,X,null),n.renderBufferDirect(_,null,B,X,y,null),y.onAfterShadow(n,y,f,_,B,X,null)}}let L=y.children;for(let B=0,O=L.length;B<O;B++)S(L[B],f,_,C,R,D)}function T(y){y.target.removeEventListener("dispose",T);for(let _ in c){let C=c[_],R=y.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function Lv(n,t){function e(){let I=!1,Y=new Ie,nt=null,rt=new Ie(0,0,0,0);return{setMask:function(gt){nt!==gt&&!I&&(n.colorMask(gt,gt,gt,gt),nt=gt)},setLocked:function(gt){I=gt},setClear:function(gt,_t,Wt,it,jt){jt===!0&&(gt*=it,_t*=it,Wt*=it),Y.set(gt,_t,Wt,it),rt.equals(Y)===!1&&(n.clearColor(gt,_t,Wt,it),rt.copy(Y))},reset:function(){I=!1,nt=null,rt.set(-1,0,0,0)}}}function i(){let I=!1,Y=!1,nt=null,rt=null,gt=null;return{setReversed:function(_t){if(Y!==_t){let Wt=t.get("EXT_clip_control");_t?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),Y=_t;let it=gt;gt=null,this.setClear(it)}},getReversed:function(){return Y},setTest:function(_t){_t?yt(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(_t){nt!==_t&&!I&&(n.depthMask(_t),nt=_t)},setFunc:function(_t){if(Y&&(_t=Gf[_t]),rt!==_t){switch(_t){case Do:n.depthFunc(n.NEVER);break;case No:n.depthFunc(n.ALWAYS);break;case Uo:n.depthFunc(n.LESS);break;case lr:n.depthFunc(n.LEQUAL);break;case Fo:n.depthFunc(n.EQUAL);break;case Oo:n.depthFunc(n.GEQUAL);break;case Bo:n.depthFunc(n.GREATER);break;case ko:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=_t}},setLocked:function(_t){I=_t},setClear:function(_t){gt!==_t&&(gt=_t,Y&&(_t=1-_t),n.clearDepth(_t))},reset:function(){I=!1,nt=null,rt=null,gt=null,Y=!1}}}function s(){let I=!1,Y=null,nt=null,rt=null,gt=null,_t=null,Wt=null,it=null,jt=null;return{setTest:function(Dt){I||(Dt?yt(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(Dt){Y!==Dt&&!I&&(n.stencilMask(Dt),Y=Dt)},setFunc:function(Dt,vt,ee){(nt!==Dt||rt!==vt||gt!==ee)&&(n.stencilFunc(Dt,vt,ee),nt=Dt,rt=vt,gt=ee)},setOp:function(Dt,vt,ee){(_t!==Dt||Wt!==vt||it!==ee)&&(n.stencilOp(Dt,vt,ee),_t=Dt,Wt=vt,it=ee)},setLocked:function(Dt){I=Dt},setClear:function(Dt){jt!==Dt&&(n.clearStencil(Dt),jt=Dt)},reset:function(){I=!1,Y=null,nt=null,rt=null,gt=null,_t=null,Wt=null,it=null,jt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,x=[],w=null,g=!1,m=null,b=null,E=null,S=null,T=null,y=null,f=null,_=new qt(0,0,0),C=0,R=!1,D=null,F=null,L=null,B=null,O=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=Q>=1):q.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=Q>=2);let tt=null,ut={},Tt=n.getParameter(n.SCISSOR_BOX),Kt=n.getParameter(n.VIEWPORT),$=new Ie().fromArray(Tt),xt=new Ie().fromArray(Kt);function Rt(I,Y,nt,rt){let gt=new Uint8Array(4),_t=n.createTexture();n.bindTexture(I,_t),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<nt;Wt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,gt):n.texImage2D(Y+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,gt);return _t}let kt={};kt[n.TEXTURE_2D]=Rt(n.TEXTURE_2D,n.TEXTURE_2D,1),kt[n.TEXTURE_CUBE_MAP]=Rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[n.TEXTURE_2D_ARRAY]=Rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),kt[n.TEXTURE_3D]=Rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(n.DEPTH_TEST),a.setFunc(lr),mt(!1),Qt(Ch),yt(n.CULL_FACE),at(Ts);function yt(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function zt(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Le(I,Y){return I===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Y&&u[n.READ_FRAMEBUFFER]===Y?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Y),u[n.DRAW_FRAMEBUFFER]=Y,u[n.READ_FRAMEBUFFER]=Y,!0):u[I]===Y?!1:(n.bindFramebuffer(I,Y),u[I]=Y,!0)}function Ht(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),u[I]||null}function ie(I,Y){let nt=x,rt=!1;if(I){nt=p.get(Y),nt===void 0&&(nt=[],p.set(Y,nt));let gt=I.textures;if(nt.length!==gt.length||nt[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,Wt=gt.length;_t<Wt;_t++)nt[_t]=n.COLOR_ATTACHMENT0+_t;nt.length=gt.length,rt=!0}}else nt[0]!==n.BACK&&(nt[0]=n.BACK,rt=!0);rt&&n.drawBuffers(nt)}function fe(I){return w!==I?(n.useProgram(I),w=I,!0):!1}let j={[As]:n.FUNC_ADD,[uf]:n.FUNC_SUBTRACT,[df]:n.FUNC_REVERSE_SUBTRACT};j[ff]=n.MIN,j[pf]=n.MAX;let ct={[mf]:n.ZERO,[gf]:n.ONE,[xf]:n.SRC_COLOR,[Lh]:n.SRC_ALPHA,[Sf]:n.SRC_ALPHA_SATURATE,[Mf]:n.DST_COLOR,[_f]:n.DST_ALPHA,[yf]:n.ONE_MINUS_SRC_COLOR,[Dh]:n.ONE_MINUS_SRC_ALPHA,[bf]:n.ONE_MINUS_DST_COLOR,[vf]:n.ONE_MINUS_DST_ALPHA,[wf]:n.CONSTANT_COLOR,[Ef]:n.ONE_MINUS_CONSTANT_COLOR,[Tf]:n.CONSTANT_ALPHA,[Af]:n.ONE_MINUS_CONSTANT_ALPHA};function at(I,Y,nt,rt,gt,_t,Wt,it,jt,Dt){if(I===Ts){g===!0&&(zt(n.BLEND),g=!1);return}if(g===!1&&(yt(n.BLEND),g=!0),I!==hf){if(I!==m||Dt!==R){if((b!==As||T!==As)&&(n.blendEquation(n.FUNC_ADD),b=As,T=As),Dt)switch(I){case Mr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case br:n.blendFunc(n.ONE,n.ONE);break;case Ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ph:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Vt("WebGLState: Invalid blending: ",I);break}else switch(I){case Mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ih:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ph:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",I);break}E=null,S=null,y=null,f=null,_.set(0,0,0),C=0,m=I,R=Dt}return}gt=gt||Y,_t=_t||nt,Wt=Wt||rt,(Y!==b||gt!==T)&&(n.blendEquationSeparate(j[Y],j[gt]),b=Y,T=gt),(nt!==E||rt!==S||_t!==y||Wt!==f)&&(n.blendFuncSeparate(ct[nt],ct[rt],ct[_t],ct[Wt]),E=nt,S=rt,y=_t,f=Wt),(it.equals(_)===!1||jt!==C)&&(n.blendColor(it.r,it.g,it.b,jt),_.copy(it),C=jt),m=I,R=!1}function At(I,Y){I.side===Vn?zt(n.CULL_FACE):yt(n.CULL_FACE);let nt=I.side===bn;Y&&(nt=!nt),mt(nt),I.blending===Mr&&I.transparent===!1?at(Ts):at(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let rt=I.stencilWrite;o.setTest(rt),rt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ae(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?yt(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function mt(I){D!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),D=I)}function Qt(I){I!==of?(yt(n.CULL_FACE),I!==F&&(I===Ch?n.cullFace(n.BACK):I===lf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),F=I}function Ut(I){I!==L&&(G&&n.lineWidth(I),L=I)}function ae(I,Y,nt){I?(yt(n.POLYGON_OFFSET_FILL),(B!==Y||O!==nt)&&(B=Y,O=nt,a.getReversed()&&(Y=-Y,nt=-nt),n.polygonOffset(Y,nt))):zt(n.POLYGON_OFFSET_FILL)}function he(I){I?yt(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function xe(I){I===void 0&&(I=n.TEXTURE0+X-1),tt!==I&&(n.activeTexture(I),tt=I)}function U(I,Y,nt){nt===void 0&&(tt===null?nt=n.TEXTURE0+X-1:nt=tt);let rt=ut[nt];rt===void 0&&(rt={type:void 0,texture:void 0},ut[nt]=rt),(rt.type!==I||rt.texture!==Y)&&(tt!==nt&&(n.activeTexture(nt),tt=nt),n.bindTexture(I,Y||kt[I]),rt.type=I,rt.texture=Y)}function Ge(){let I=ut[tt];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function oe(){try{n.compressedTexImage2D(...arguments)}catch(I){Vt("WebGLState:",I)}}function Ee(){try{n.compressedTexImage3D(...arguments)}catch(I){Vt("WebGLState:",I)}}function ot(){try{n.texSubImage2D(...arguments)}catch(I){Vt("WebGLState:",I)}}function Be(){try{n.texSubImage3D(...arguments)}catch(I){Vt("WebGLState:",I)}}function Gt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Vt("WebGLState:",I)}}function $t(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Vt("WebGLState:",I)}}function A(){try{n.texStorage2D(...arguments)}catch(I){Vt("WebGLState:",I)}}function v(){try{n.texStorage3D(...arguments)}catch(I){Vt("WebGLState:",I)}}function z(){try{n.texImage2D(...arguments)}catch(I){Vt("WebGLState:",I)}}function et(){try{n.texImage3D(...arguments)}catch(I){Vt("WebGLState:",I)}}function K(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function lt(I,Y){d[I]!==Y&&(n.pixelStorei(I,Y),d[I]=Y)}function dt(I){$.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),$.copy(I))}function Z(I){xt.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),xt.copy(I))}function J(I,Y){let nt=c.get(Y);nt===void 0&&(nt=new WeakMap,c.set(Y,nt));let rt=nt.get(I);rt===void 0&&(rt=n.getUniformBlockIndex(Y,I.name),n.uniformBlockBinding(Y,rt,rt),nt.set(I,rt))}function ht(I,Y,nt){let gt=c.get(Y).get(I);l[gt]!==nt&&(n.bindBufferBase(n.UNIFORM_BUFFER,gt,nt),l[gt]=nt)}function Ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,ut={},u={},l={},p=new WeakMap,x=[],w=null,g=!1,m=null,b=null,E=null,S=null,T=null,y=null,f=null,_=new qt(0,0,0),C=0,R=!1,D=null,F=null,L=null,B=null,O=null,$.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:zt,bindFramebuffer:Le,getBoundFramebuffer:Ht,drawBuffers:ie,useProgram:fe,setBlending:at,setMaterial:At,setFlipSided:mt,setCullFace:Qt,setLineWidth:Ut,setPolygonOffset:ae,setScissorTest:he,activeTexture:xe,bindTexture:U,unbindTexture:Ge,compressedTexImage2D:oe,compressedTexImage3D:Ee,texImage2D:z,texImage3D:et,pixelStorei:lt,getParameter:K,updateUBOMapping:J,uniformBlockBinding:ht,texStorage2D:A,texStorage3D:v,texSubImage2D:ot,texSubImage3D:Be,compressedTexSubImage2D:Gt,compressedTexSubImage3D:$t,scissor:dt,viewport:Z,reset:Ct}}function Dv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,d=new Set,u,p=new WeakMap,x=new Set,w=new FinalizationRegistry(A=>x.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,v){return g?new OffscreenCanvas(A,v):Jr("canvas")}function b(A,v,z){let et=1,K=$t(A);if((K.width>z||K.height>z)&&(et=z/Math.max(K.width,K.height)),et<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let lt=Math.floor(et*K.width),dt=Math.floor(et*K.height);u===void 0&&(u=m(lt,dt));let Z=v?m(lt,dt):u;return Z.width=lt,Z.height=dt,Z.getContext("2d").drawImage(A,0,0,lt,dt),Xt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+lt+"x"+dt+")."),Z}else return"data"in A&&Xt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function E(A){return A.type===Xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function S(A){n.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(A,v,z,et,K,lt=!1){if(A!==null){if(n[A]!==void 0)return n[A];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let dt;et&&(dt=t.get("EXT_texture_norm16"),dt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===n.RED&&(z===n.FLOAT&&(Z=n.R32F),z===n.HALF_FLOAT&&(Z=n.R16F),z===n.UNSIGNED_BYTE&&(Z=n.R8),z===n.UNSIGNED_SHORT&&dt&&(Z=dt.R16_EXT),z===n.SHORT&&dt&&(Z=dt.R16_SNORM_EXT)),v===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.R8UI),z===n.UNSIGNED_SHORT&&(Z=n.R16UI),z===n.UNSIGNED_INT&&(Z=n.R32UI),z===n.BYTE&&(Z=n.R8I),z===n.SHORT&&(Z=n.R16I),z===n.INT&&(Z=n.R32I)),v===n.RG&&(z===n.FLOAT&&(Z=n.RG32F),z===n.HALF_FLOAT&&(Z=n.RG16F),z===n.UNSIGNED_BYTE&&(Z=n.RG8),z===n.UNSIGNED_SHORT&&dt&&(Z=dt.RG16_EXT),z===n.SHORT&&dt&&(Z=dt.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RG8UI),z===n.UNSIGNED_SHORT&&(Z=n.RG16UI),z===n.UNSIGNED_INT&&(Z=n.RG32UI),z===n.BYTE&&(Z=n.RG8I),z===n.SHORT&&(Z=n.RG16I),z===n.INT&&(Z=n.RG32I)),v===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),z===n.UNSIGNED_INT&&(Z=n.RGB32UI),z===n.BYTE&&(Z=n.RGB8I),z===n.SHORT&&(Z=n.RGB16I),z===n.INT&&(Z=n.RGB32I)),v===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),z===n.UNSIGNED_INT&&(Z=n.RGBA32UI),z===n.BYTE&&(Z=n.RGBA8I),z===n.SHORT&&(Z=n.RGBA16I),z===n.INT&&(Z=n.RGBA32I)),v===n.RGB&&(z===n.UNSIGNED_SHORT&&dt&&(Z=dt.RGB16_EXT),z===n.SHORT&&dt&&(Z=dt.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),v===n.RGBA){let J=lt?Zr:de.getTransfer(K);z===n.FLOAT&&(Z=n.RGBA32F),z===n.HALF_FLOAT&&(Z=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Z=J===ve?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&dt&&(Z=dt.RGBA16_EXT),z===n.SHORT&&dt&&(Z=dt.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function f(A,v){let z;return A?v===null||v===ei||v===Cs?z=n.DEPTH24_STENCIL8:v===Xn?z=n.DEPTH32F_STENCIL8:v===Sr&&(z=n.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ei||v===Cs?z=n.DEPTH_COMPONENT24:v===Xn?z=n.DEPTH_COMPONENT32F:v===Sr&&(z=n.DEPTH_COMPONENT16),z}function _(A,v){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==Fe&&A.minFilter!==_n?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function C(A){let v=new WeakRef(A);i.get(A).__ref=v,x.add(v),w.register(A,v,v)}function R(A){let v=i.get(A).__ref;v!==void 0&&(x.delete(v),w.unregister(v))}function D(A){L(A.target)}function F(A){B(A.target)}function L(A){A.removeEventListener("dispose",D),R(A),X(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function B(A){A.removeEventListener("dispose",F),R(A),Q(A)}function O(){for(let A of x){let v=A.deref();v!==void 0&&(v.isRenderTarget===!0?B(v):L(v))}x.clear(),d.clear()}function X(A){let v=i.get(A);if(v.__webglInit===void 0)return;let z=A.source,et=p.get(z);if(et){let K=et[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&G(A),Object.keys(et).length===0&&p.delete(z)}i.remove(A)}function G(A){let v=i.get(A);n.deleteTexture(v.__webglTexture);let z=A.source,et=p.get(z);delete et[v.__cacheKey],a.memory.textures--}function Q(A){let v=i.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();let z=A.depthTexture;if(z&&z.renderTarget===A&&L(z),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let lt=0;lt<v.__webglFramebuffer[K].length;lt++)n.deleteFramebuffer(v.__webglFramebuffer[K][lt]);else n.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)n.deleteFramebuffer(v.__webglFramebuffer[K]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let et=A.textures;for(let K=0,lt=et.length;K<lt;K++){let dt=i.get(et[K]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),a.memory.textures--),i.remove(et[K])}i.remove(A)}let q=0;function tt(){q=0}function ut(){return q}function Tt(A){q=A}function Kt(){let A=q;return A>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function $(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function xt(A,v){let z=i.get(A);if(A.isVideoTexture&&Be(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let et=A.image;if(et===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{at(z,A,v);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+v)}function Rt(A,v){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){at(z,A,v);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+v)}function kt(A,v){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){at(z,A,v);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+v)}function yt(A,v){let z=i.get(A);if(A.version>0&&z.__version!==A.version){At(z,A,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+v)}let zt={[zo]:n.REPEAT,[hi]:n.CLAMP_TO_EDGE,[Ho]:n.MIRRORED_REPEAT},Le={[Fe]:n.NEAREST,[vl]:n.NEAREST_MIPMAP_NEAREST,[Vh]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[If]:n.LINEAR_MIPMAP_NEAREST,[Rs]:n.LINEAR_MIPMAP_LINEAR},Ht={[Nf]:n.NEVER,[jh]:n.ALWAYS,[Uf]:n.LESS,[Kh]:n.LEQUAL,[Ff]:n.EQUAL,[Qh]:n.GEQUAL,[Of]:n.GREATER,[Bf]:n.NOTEQUAL};function ie(A,v){let z=v.magFilter,et=v.minFilter;if(v.type===Xn&&v.format!==di&&v.format!==yi&&t.has("OES_texture_float_linear")===!1&&((z!==Fe||et!==Fe&&et!==vl)&&ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Fe,et=et!==Fe&&et!==_n&&v.mipmaps.length>0?vl:Fe),n.texParameteri(A,n.TEXTURE_WRAP_S,zt[v.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,zt[v.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,zt[v.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Le[z]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Le[et]),v.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ht[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Fe||v.minFilter!==Vh&&v.minFilter!==Rs||v.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function fe(A,v){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",D),C(v));let et=v.source,K=p.get(et);K===void 0&&(K={},p.set(et,K));let lt=$(v);if(lt!==A.__cacheKey){K[lt]===void 0&&(K[lt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),K[lt].usedTimes++;let dt=K[A.__cacheKey];dt!==void 0&&(K[A.__cacheKey].usedTimes--,dt.usedTimes===0&&G(v)),A.__cacheKey=lt,A.__webglTexture=K[lt].texture}return z}function j(A,v,z){return Math.floor(Math.floor(A/z)/v)}function ct(A,v,z,et){let lt=A.updateRanges;if(lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,z,et,v.data);else{lt.sort((Ct,I)=>Ct.start-I.start);let dt=0;for(let Ct=1;Ct<lt.length;Ct++){let I=lt[dt],Y=lt[Ct],nt=I.start+I.count,rt=j(Y.start,v.width,4),gt=j(I.start,v.width,4);Y.start<=nt+1&&rt===gt&&j(Y.start+Y.count-1,v.width,4)===rt?I.count=Math.max(I.count,Y.start+Y.count-I.start):(++dt,lt[dt]=Y)}lt.length=dt+1;let Z=e.getParameter(n.UNPACK_ROW_LENGTH),J=e.getParameter(n.UNPACK_SKIP_PIXELS),ht=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let Ct=0,I=lt.length;Ct<I;Ct++){let Y=lt[Ct],nt=Math.floor(Y.start/4),rt=Math.ceil(Y.count/4),gt=nt%v.width,_t=Math.floor(nt/v.width),Wt=rt,it=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(n.TEXTURE_2D,0,gt,_t,Wt,it,z,et,v.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Z),e.pixelStorei(n.UNPACK_SKIP_PIXELS,J),e.pixelStorei(n.UNPACK_SKIP_ROWS,ht)}}function at(A,v,z){let et=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(et=n.TEXTURE_3D);let K=fe(A,v),lt=v.source;e.bindTexture(et,A.__webglTexture,n.TEXTURE0+z);let dt=i.get(lt);if(lt.version!==dt.__version||K===!0){if(e.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let it=de.getPrimaries(de.workingColorSpace),jt=v.colorSpace===Li?null:de.getPrimaries(v.colorSpace),Dt=v.colorSpace===Li||it===jt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let J=b(v.image,!1,s.maxTextureSize);J=Gt(v,J);let ht=r.convert(v.format,v.colorSpace),Ct=r.convert(v.type),I=y(v.internalFormat,ht,Ct,v.normalized,v.colorSpace,v.isVideoTexture);ie(et,v);let Y,nt=v.mipmaps,rt=v.isVideoTexture!==!0,gt=dt.__version===void 0||K===!0,_t=lt.dataReady,Wt=_(v,J);if(v.isDepthTexture)I=f(v.format===yi,v.type),gt&&(rt?e.texStorage2D(n.TEXTURE_2D,1,I,J.width,J.height):e.texImage2D(n.TEXTURE_2D,0,I,J.width,J.height,0,ht,Ct,null));else if(v.isDataTexture)if(nt.length>0){rt&&gt&&e.texStorage2D(n.TEXTURE_2D,Wt,I,nt[0].width,nt[0].height);for(let it=0,jt=nt.length;it<jt;it++)Y=nt[it],rt?_t&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,Y.width,Y.height,ht,Ct,Y.data):e.texImage2D(n.TEXTURE_2D,it,I,Y.width,Y.height,0,ht,Ct,Y.data);v.generateMipmaps=!1}else rt?(gt&&e.texStorage2D(n.TEXTURE_2D,Wt,I,J.width,J.height),_t&&ct(v,J,ht,Ct)):e.texImage2D(n.TEXTURE_2D,0,I,J.width,J.height,0,ht,Ct,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){rt&&gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,I,nt[0].width,nt[0].height,J.depth);for(let it=0,jt=nt.length;it<jt;it++)if(Y=nt[it],v.format!==ii)if(ht!==null)if(rt){if(_t)if(v.layerUpdates.size>0){let Dt=au(Y.width,Y.height,v.format,v.type);for(let vt of v.layerUpdates){let ee=Y.data.subarray(vt*Dt/Y.data.BYTES_PER_ELEMENT,(vt+1)*Dt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,vt,Y.width,Y.height,1,ht,ee)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,J.depth,ht,Y.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,I,Y.width,Y.height,J.depth,0,Y.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?_t&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,J.depth,ht,Ct,Y.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,I,Y.width,Y.height,J.depth,0,ht,Ct,Y.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{rt&&gt&&e.texStorage2D(n.TEXTURE_2D,Wt,I,nt[0].width,nt[0].height);for(let it=0,jt=nt.length;it<jt;it++)Y=nt[it],v.format!==ii?ht!==null?rt?_t&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,Y.width,Y.height,ht,Y.data):e.compressedTexImage2D(n.TEXTURE_2D,it,I,Y.width,Y.height,0,Y.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?_t&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,Y.width,Y.height,ht,Ct,Y.data):e.texImage2D(n.TEXTURE_2D,it,I,Y.width,Y.height,0,ht,Ct,Y.data)}else if(v.isDataArrayTexture)if(rt){if(gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,I,J.width,J.height,J.depth),_t)if(v.layerUpdates.size>0){let it=au(J.width,J.height,v.format,v.type);for(let jt of v.layerUpdates){let Dt=J.data.subarray(jt*it/J.data.BYTES_PER_ELEMENT,(jt+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,jt,J.width,J.height,1,ht,Ct,Dt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ht,Ct,J.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,I,J.width,J.height,J.depth,0,ht,Ct,J.data);else if(v.isData3DTexture)rt?(gt&&e.texStorage3D(n.TEXTURE_3D,Wt,I,J.width,J.height,J.depth),_t&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ht,Ct,J.data)):e.texImage3D(n.TEXTURE_3D,0,I,J.width,J.height,J.depth,0,ht,Ct,J.data);else if(v.isFramebufferTexture){if(gt)if(rt)e.texStorage2D(n.TEXTURE_2D,Wt,I,J.width,J.height);else{let it=J.width,jt=J.height;for(let Dt=0;Dt<Wt;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,I,it,jt,0,ht,Ct,null),it>>=1,jt>>=1}}else if(v.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let it=n.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==it){it.appendChild(J),d.add(v),it.onpaint=ee=>{let Ve=ee.changedElements;for(let $n of d)Ve.includes($n.image)&&($n.needsUpdate=!0)},it.requestPaint();return}let jt;try{jt=it.getElementImageDefaultSize(J)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;it.requestPaint();return}let Dt=Math.ceil(jt.width),vt=Math.ceil(jt.height);if(Dt===0||vt===0)return;(gt||A.__width!==Dt||A.__height!==vt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Dt,vt,0,n.RGBA,n.UNSIGNED_BYTE,null),A.__width=Dt,A.__height=vt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,J,{width:Dt,height:vt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&gt){let it=$t(nt[0]);e.texStorage2D(n.TEXTURE_2D,Wt,I,it.width,it.height)}for(let it=0,jt=nt.length;it<jt;it++)Y=nt[it],rt?_t&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,ht,Ct,Y):e.texImage2D(n.TEXTURE_2D,it,I,ht,Ct,Y);v.generateMipmaps=!1}else if(rt){if(gt){let it=$t(J);e.texStorage2D(n.TEXTURE_2D,Wt,I,it.width,it.height)}_t&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,Ct,J)}else e.texImage2D(n.TEXTURE_2D,0,I,ht,Ct,J);E(v)&&v.mipmapsAutoUpdate===!0&&S(et),dt.__version=lt.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function At(A,v,z){if(v.image.length!==6)return;let et=fe(A,v),K=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+z);let lt=i.get(K);if(K.version!==lt.__version||et===!0){e.activeTexture(n.TEXTURE0+z);let dt=de.getPrimaries(de.workingColorSpace),Z=v.colorSpace===Li?null:de.getPrimaries(v.colorSpace),J=v.colorSpace===Li||dt===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ht=v.isCompressedTexture||v.image[0].isCompressedTexture,Ct=v.image[0]&&v.image[0].isDataTexture,I=[];for(let vt=0;vt<6;vt++)!ht&&!Ct?I[vt]=b(v.image[vt],!0,s.maxCubemapSize):I[vt]=Ct?v.image[vt].image:v.image[vt],I[vt]=Gt(v,I[vt]);let Y=I[0],nt=r.convert(v.format,v.colorSpace),rt=r.convert(v.type),gt=y(v.internalFormat,nt,rt,v.normalized,v.colorSpace),_t=v.isVideoTexture!==!0,Wt=lt.__version===void 0||et===!0,it=K.dataReady,jt=_(v,Y);ie(n.TEXTURE_CUBE_MAP,v);let Dt;if(v.isDepthTexture){if(gt=f(v.format===yi,v.type),Wt)if(_t)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,gt,Y.width,Y.height);else for(let vt=0;vt<6;vt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,Y.width,Y.height,0,nt,rt,null)}else if(ht){_t&&Wt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,gt,Y.width,Y.height);for(let vt=0;vt<6;vt++){Dt=I[vt].mipmaps;for(let ee=0;ee<Dt.length;ee++){let Ve=Dt[ee];v.format!==ii?nt!==null?_t?it&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ee,0,0,Ve.width,Ve.height,nt,Ve.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ee,gt,Ve.width,Ve.height,0,Ve.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ee,0,0,Ve.width,Ve.height,nt,rt,Ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ee,gt,Ve.width,Ve.height,0,nt,rt,Ve.data)}}}else{if(Dt=v.mipmaps,_t&&Wt){Dt.length>0&&jt++;let vt=$t(I[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,gt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Ct){_t?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,I[vt].width,I[vt].height,nt,rt,I[vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,I[vt].width,I[vt].height,0,nt,rt,I[vt].data);for(let ee=0;ee<Dt.length;ee++){let $n=Dt[ee].image[vt].image;_t?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ee+1,0,0,$n.width,$n.height,nt,rt,$n.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ee+1,gt,$n.width,$n.height,0,nt,rt,$n.data)}}else{_t?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,nt,rt,I[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,nt,rt,I[vt]);for(let ee=0;ee<Dt.length;ee++){let Ve=Dt[ee];_t?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ee+1,0,0,nt,rt,Ve.image[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ee+1,gt,nt,rt,Ve.image[vt])}}}E(v)&&v.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),lt.__version=K.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function mt(A,v,z,et,K,lt){let dt=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),J=y(z.internalFormat,dt,Z,z.normalized,z.colorSpace),ht=i.get(v),Ct=i.get(z);if(Ct.__renderTarget=v,!ht.__hasExternalTextures){let I=Math.max(1,v.width>>lt),Y=Math.max(1,v.height>>lt);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,lt,J,I,Y,v.depth,0,dt,Z,null):e.texImage2D(K,lt,J,I,Y,0,dt,Z,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),ot(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,K,Ct.__webglTexture,0,Ee(v)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,K,Ct.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(A,v,z){if(n.bindRenderbuffer(n.RENDERBUFFER,A),v.depthBuffer){let et=v.depthTexture,K=et&&et.isDepthTexture?et.type:null,lt=f(v.stencilBuffer,K),dt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ot(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(v),lt,v.width,v.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(v),lt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,lt,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,A)}else{let et=v.textures;for(let K=0;K<et.length;K++){let lt=et[K],dt=r.convert(lt.format,lt.colorSpace),Z=r.convert(lt.type),J=y(lt.internalFormat,dt,Z,lt.normalized,lt.colorSpace);ot(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(v),J,v.width,v.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(v),J,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,J,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ut(A,v,z){let et=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(v.depthTexture);K.__renderTarget=v;let lt=et?v.depthTexture.image[0]:v.depthTexture.image;(!K.__webglTexture||lt.width!==v.width||lt.height!==v.height)&&(lt.width=v.width,lt.height=v.height,v.depthTexture.needsUpdate=!0),et?yt(v.depthTexture,0):xt(v.depthTexture,0);let dt=K.__webglTexture,Z=Ee(v),J=et?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,ht=v.depthTexture.format===yi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===di)ot(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,J,dt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ht,J,dt,0);else if(v.depthTexture.format===yi)ot(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,J,dt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ht,J,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(A){let v=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let et=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),et){let K=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,et.removeEventListener("dispose",K)};et.addEventListener("dispose",K),v.__depthDisposeCallback=K}v.__boundDepthTexture=et}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(z)for(let et=0;et<6;et++)Ut(v.__webglFramebuffer[et],A,et);else A.texture.mipmaps.length>0?Ut(v.__webglFramebuffer[0],A,0):Ut(v.__webglFramebuffer,A,0);else if(z){v.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[et]),v.__webglDepthbuffer[et]===void 0)v.__webglDepthbuffer[et]=n.createRenderbuffer(),Qt(v.__webglDepthbuffer[et],A,!1);else{let K=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,lt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Qt(v.__webglDepthbuffer,A,!1);else{let K=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function he(A,v,z){let et=i.get(A);v!==void 0&&mt(et.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&ae(A)}function xe(A){let v=A.texture,z=i.get(A),et=i.get(v);A.addEventListener("dispose",F),C(A);let K=A.textures,lt=A.isWebGLCubeRenderTarget===!0,dt=K.length>1;if(dt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=v.version,a.memory.textures++),lt){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let J=0;J<v.mipmaps.length;J++)z.__webglFramebuffer[Z][J]=n.createFramebuffer()}else z.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(v.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)z.__webglFramebuffer[Z]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(dt)for(let Z=0,J=K.length;Z<J;Z++){let ht=i.get(K[Z]);ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&ot(A)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<K.length;Z++){let J=K[Z];z.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);let ht=r.convert(J.format,J.colorSpace),Ct=r.convert(J.type),I=y(J.internalFormat,ht,Ct,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),Y=Ee(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,I,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Qt(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),ie(n.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)mt(z.__webglFramebuffer[Z][J],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else mt(z.__webglFramebuffer[Z],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(v)?S(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Z=0,J=K.length;Z<J;Z++){let ht=K[Z],Ct=i.get(ht),I=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,Ct.__webglTexture),ie(I,ht),mt(z.__webglFramebuffer,A,ht,n.COLOR_ATTACHMENT0+Z,I,0),E(ht)&&S(I)}e.unbindTexture()}else{let Z=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Z,et.__webglTexture),ie(Z,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)mt(z.__webglFramebuffer[J],A,v,n.COLOR_ATTACHMENT0,Z,J);else mt(z.__webglFramebuffer,A,v,n.COLOR_ATTACHMENT0,Z,0);E(v)?S(Z):v.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&ae(A)}function U(A){let v=A.textures;for(let z=0,et=v.length;z<et;z++){let K=v[z];if(E(K)&&K.mipmapsAutoUpdate===!0){let lt=T(A),dt=i.get(K).__webglTexture;e.bindTexture(lt,dt),S(lt),e.unbindTexture()}}}let Ge=[];function oe(A){if(A.samples>0){if(ot(A)===!1){let v=A.textures,z=A.width,et=A.height,K=n.COLOR_BUFFER_BIT,lt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(A),Z=v.length>1;if(Z)for(let ht=0;ht<v.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ht=0;ht<v.length;ht++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let Ct=i.get(v[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ct,0)}n.blitFramebuffer(0,0,z,et,0,0,z,et,K,n.NEAREST),l===!0&&(Ge.length=0,Ge.push(n.COLOR_ATTACHMENT0+ht),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ge.push(lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ge))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let ht=0;ht<v.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let Ct=i.get(v[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,Ct,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let v=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Ee(A){return Math.min(s.maxSamples,A.samples)}function ot(A){let v=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Be(A){let v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function Gt(A,v){let z=A.colorSpace,et=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==$r&&z!==Li&&(de.getTransfer(z)===ve?(et!==ii||K!==wn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",z)),v}function $t(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Kt,this.resetTextureUnits=tt,this.getTextureUnits=ut,this.setTextureUnits=Tt,this.setTexture2D=xt,this.setTexture2DArray=Rt,this.setTexture3D=kt,this.setTextureCube=yt,this.rebindTextures=he,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=ot,this.dispose=O}function Nv(n,t){function e(i,s=Li){let r,a=de.getTransfer(s);if(i===wn)return n.UNSIGNED_BYTE;if(i===bl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Yh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wh)return n.BYTE;if(i===Xh)return n.SHORT;if(i===Sr)return n.UNSIGNED_SHORT;if(i===Ml)return n.INT;if(i===ei)return n.UNSIGNED_INT;if(i===Xn)return n.FLOAT;if(i===ni)return n.HALF_FLOAT;if(i===$h)return n.ALPHA;if(i===Zh)return n.RGB;if(i===ii)return n.RGBA;if(i===di)return n.DEPTH_COMPONENT;if(i===yi)return n.DEPTH_STENCIL;if(i===Jh)return n.RED;if(i===wl)return n.RED_INTEGER;if(i===ji)return n.RG;if(i===El)return n.RG_INTEGER;if(i===Tl)return n.RGBA_INTEGER;if(i===Ea||i===Ta||i===Aa||i===Ra)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Al||i===Rl||i===Cl||i===Il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pl||i===Ll||i===Dl||i===Nl||i===Ul||i===Ca||i===Fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pl||i===Ll)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Dl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Nl)return r.COMPRESSED_R11_EAC;if(i===Ul)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ca)return r.COMPRESSED_RG11_EAC;if(i===Fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ol||i===Bl||i===kl||i===zl||i===Hl||i===Gl||i===Vl||i===Wl||i===Xl||i===ql||i===Yl||i===$l||i===Zl||i===Jl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ol)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ql)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$l)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Kl||i===Ql||i===jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Kl)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tc||i===ec||i===Ia||i===nc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===tc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Gn({vertexShader:Uv,fragmentShader:Fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xe(new Ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends fi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,x=null,w=typeof XRWebGLBinding<"u",g=new Mu,m={},b=e.getContextAttributes(),E=null,S=null,T=[],y=[],f=new st,_=null,C=null,R=new Cn;R.viewport=new Ie;let D=new Cn;D.viewport=new Ie;let F=[R,D],L=new yl,B=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let xt=T[$];return xt===void 0&&(xt=new dr,T[$]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function($){let xt=T[$];return xt===void 0&&(xt=new dr,T[$]=xt),xt.getGripSpace()},this.getHand=function($){let xt=T[$];return xt===void 0&&(xt=new dr,T[$]=xt),xt.getHandSpace()};function X($){let xt=y.indexOf($.inputSource);if(xt===-1)return;let Rt=T[xt];Rt!==void 0&&(Rt.update($.inputSource,$.frame,c||a),Rt.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Q);for(let $=0;$<T.length;$++){let xt=y[$];xt!==null&&(y[$]=null,T[$].disconnect(xt))}B=null,O=null,g.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(E),p=null,u=null,d=null,s=null,S=null,Kt.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(f.width,f.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&w&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Q),b.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(f),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,kt=null,yt=null;b.depth&&(yt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=b.stencil?yi:di,kt=b.stencil?Cs:ei);let zt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new In(u.textureWidth,u.textureHeight,{format:ii,type:wn,depthTexture:new Ci(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Rt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new In(p.framebufferWidth,p.framebufferHeight,{format:ii,type:wn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Kt.setContext(s),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q($){for(let xt=0;xt<$.removed.length;xt++){let Rt=$.removed[xt],kt=y.indexOf(Rt);kt>=0&&(y[kt]=null,T[kt].disconnect(Rt))}for(let xt=0;xt<$.added.length;xt++){let Rt=$.added[xt],kt=y.indexOf(Rt);if(kt===-1){for(let zt=0;zt<T.length;zt++)if(zt>=y.length){y.push(Rt),kt=zt;break}else if(y[zt]===null){y[zt]=Rt,kt=zt;break}if(kt===-1)break}let yt=T[kt];yt&&yt.connect(Rt)}}function q($,xt){xt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(xt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let xt=$.near,Rt=$.far;g.texture!==null&&(g.depthNear>0&&(xt=g.depthNear),g.depthFar>0&&(Rt=g.depthFar)),L.near=D.near=R.near=xt,L.far=D.far=R.far=Rt,(B!==L.near||O!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,O=L.far),L.layers.mask=$.layers.mask|6,R.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let kt=$.parent,yt=L.cameras;q(L,kt);for(let zt=0;zt<yt.length;zt++)q(yt[zt],kt);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),tt($,L,kt)};function tt($,xt,Rt){Rt===null?$.matrix.copy(xt.matrixWorld):($.matrix.copy(Rt.matrixWorld),$.matrix.invert(),$.matrix.multiply(xt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(xt.projectionMatrix),$.projectionMatrixInverse.copy(xt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Vo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function($){return m[$]};let ut=null;function Tt($,xt){if(h=xt.getViewerPose(c||a),x=xt,h!==null){let Rt=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let kt=!1;Rt.length!==L.cameras.length&&(L.cameras.length=0,kt=!0);for(let Ht=0;Ht<Rt.length;Ht++){let ie=Rt[Ht],fe=null;if(p!==null)fe=p.getViewport(ie);else{let ct=d.getViewSubImage(u,ie);fe=ct.viewport,Ht===0&&(t.setRenderTargetTextures(S,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(S))}let j=F[Ht];j===void 0&&(j=new Cn,j.layers.enable(Ht),j.viewport=new Ie,F[Ht]=j),j.matrix.fromArray(ie.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(ie.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(fe.x,fe.y,fe.width,fe.height),Ht===0&&(L.matrix.copy(j.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),kt===!0&&L.cameras.push(j)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){d=i.getBinding();let Ht=d.getDepthInformation(Rt[0]);Ht&&Ht.isValid&&Ht.texture&&g.init(Ht,s.renderState)}if(yt&&yt.includes("camera-access")&&w){t.state.unbindTexture(),d=i.getBinding();for(let Ht=0;Ht<Rt.length;Ht++){let ie=Rt[Ht].camera;if(ie){let fe=m[ie];fe||(fe=new aa,m[ie]=fe);let j=d.getCameraImage(ie);fe.sourceTexture=j}}}}for(let Rt=0;Rt<T.length;Rt++){let kt=y[Rt],yt=T[Rt];kt!==null&&yt!==void 0&&yt.update(kt,xt,c||a)}ut&&ut($,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),x=null}let Kt=new Mp;Kt.setAnimationLoop(Tt),this.setAnimationLoop=function($){ut=$},this.dispose=function(){}}},Ov=new Me,Pp=new Zt;Pp.set(-1,0,0,0,1,0,0,0,1);function Bv(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,iu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,E,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),w(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===bn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===bn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),E=b.envMap,S=b.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Pp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=E*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function w(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function kv(n,t,e,i){let s={},r={};function a(b,E){let S=E.program;i.uniformBlockBinding(b,S,s[b.id])}function o(b,E){let S=s[b.id];S===void 0&&(x(b),S=l(b),s[b.id]=S,b.addEventListener("dispose",g));let T=E.program;i.updateUBOMapping(b,T);let y=t.render.frame;r[b.id]!==y&&(c(b),r[b.id]=y)}function l(b){let E=n.createBuffer(),S=b.__size,T=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,S,T),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(b){let E=s[b.id],S=b.uniforms,T=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let y=0,f=S.length;y<f;y++){let _=S[y];if(Array.isArray(_))for(let C=0,R=_.length;C<R;C++)h(_[C],y,C,T);else h(_,y,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,E,S,T){if(u(b,E,S,T)===!0){let y=b.__offset,f=b.value;if(Array.isArray(f)){let _=0;for(let C=0;C<f.length;C++){let R=f[C],D=w(R,!0);d(R,b.__data,_),_+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,b.__data)}}function d(b,E,S){typeof b=="number"||typeof b=="boolean"?E[S]=b:b.isMatrix3?(E[S]=b.elements[0],E[S+1]=b.elements[1],E[S+2]=b.elements[2],E[S+3]=0,E[S+4]=b.elements[3],E[S+5]=b.elements[4],E[S+6]=b.elements[5],E[S+7]=0,E[S+8]=b.elements[6],E[S+9]=b.elements[7],E[S+10]=b.elements[8],E[S+11]=0):ArrayBuffer.isView(b)?E.set(b.subarray(0,E.length-S),S):b.toArray(E,S)}function u(b,E,S,T){let y=b.value,f=E+"_"+S;if(Array.isArray(y)){T[f]===void 0&&(T[f]=[]);let _=T[f],C=!1;for(let R=0;R<y.length;R++)p(y[R],_,R)===!0&&(C=!0);return C}return p(y,T,f)}function p(b,E,S){if(E[S]===void 0)return typeof b=="number"||typeof b=="boolean"?E[S]=b:ArrayBuffer.isView(b)?E[S]=b.slice():E[S]=b.clone(),!0;{let T=E[S];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return E[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function x(b){let E=b.uniforms,S=0,T=16;for(let f=0,_=E.length;f<_;f++){let C=Array.isArray(E[f])?E[f]:[E[f]];for(let R=0,D=C.length;R<D;R++){let F=C[R],L=Array.isArray(F.value)?F.value:[F.value],B=Array.isArray(E[f])||Array.isArray(F.value),O=S;for(let G=0,Q=L.length;G<Q;G++){let q=L[G],tt=w(q,B),ut=S%T,Tt=ut%tt.boundary,Kt=ut+Tt;S+=Tt,Kt!==0&&T-Kt<tt.storage&&(S+=T-Kt),G===0&&(O=S),S+=tt.storage}let X=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new X((S-O)/Float32Array.BYTES_PER_ELEMENT),F.__offset=O}}let y=S%T;return y>0&&(S+=T-y),b.__size=S,b.__cache={},this}function w(b,E){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",b),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(b){let E=b.target;E.removeEventListener("dispose",g),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}var zv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function Hv(){return _i===null&&(_i=new Zo(zv,16,16,ji,ni),_i.name="DFG_LUT",_i.minFilter=_n,_i.magFilter=_n,_i.wrapS=hi,_i.wrapT=hi,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var uc=class{constructor(t={}){let{canvas:e=kf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=wn}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let w=p,g=new Set([Tl,El,wl]),m=new Set([wn,ei,Sr,Cs,bl,Sl]),b=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,y=null,f=[],_=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,F=null,L=null,B=null,O=null;this._outputColorSpace=yn;let X=0,G=0,Q=null,q=-1,tt=null,ut=new Ie,Tt=new Ie,Kt=null,$=new qt(0),xt=0,Rt=e.width,kt=e.height,yt=1,zt=null,Le=null,Ht=new Ie(0,0,Rt,kt),ie=new Ie(0,0,Rt,kt),fe=!1,j=new qi,ct=new Jo,at=!1,At=!1,mt=new Me,Qt=new P,Ut=new Ie,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function xe(){return Q===null?yt:1}let U=i;function Ge(M,N){return e.getContext(M,N)}let oe,Ee,ot,Be,Gt,$t,A,v,z,et,K,lt,dt,Z,J,ht,Ct,I,Y,nt,rt,gt,_t;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),U===null){let N="webgl2";if(U=Ge(N,M),U===null)throw Ge(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(M){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Vt("WebGLRenderer: "+M.message),M}function Wt(){oe=new Qy(U),oe.init(),rt=new Nv(U,oe),Ee=new Hy(U,oe,t,rt),ot=new Lv(U,oe),Ee.reversedDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),L=U.createFramebuffer(),B=U.createFramebuffer(),O=U.createFramebuffer(),Be=new e_(U),Gt=new yv,$t=new Dv(U,oe,ot,Gt,Ee,rt,Be),A=new Ky(R),v=new tg(U),gt=new ky(U,v),z=new jy(U,v,Be,gt),et=new i_(U,z,v,gt,Be),I=new n_(U,Ee,$t),J=new Gy(Gt),K=new xv(R,A,oe,Ee,gt,J),lt=new Bv(R,Gt),dt=new vv,Z=new Tv(oe),Ct=new By(R,A,ot,et,x,l),ht=new Pv(R,et,Ee),_t=new kv(U,Be,Ee,ot),Y=new zy(U,oe,Be),nt=new t_(U,oe,Be),Be.programs=K.programs,R.capabilities=Ee,R.extensions=oe,R.properties=Gt,R.renderLists=dt,R.shadowMap=ht,R.state=ot,R.info=Be}w!==wn&&(C=new r_(w,e.width,e.height,o,s,r));let it=new bu(R,U);this.xr=it,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=oe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=oe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(M){M===void 0||M===yt||(yt=M,this.setSize(Rt,kt,!1))},this.getSize=function(M){return M.set(Rt,kt)},this.setSize=function(M,N,W=!0){if(it.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=M,kt=N,e.width=Math.floor(M*yt),e.height=Math.floor(N*yt),W===!0&&(e.style.width=M+"px",e.style.height=N+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(Rt*yt,kt*yt).floor()},this.setDrawingBufferSize=function(M,N,W){Rt=M,kt=N,yt=W,e.width=Math.floor(M*W),e.height=Math.floor(N*W),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(w===wn){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ut)},this.getViewport=function(M){return M.copy(Ht)},this.setViewport=function(M,N,W,H){M.isVector4?Ht.set(M.x,M.y,M.z,M.w):Ht.set(M,N,W,H),ot.viewport(ut.copy(Ht).multiplyScalar(xe()).round())},this.getScissor=function(M){return M.copy(ie)},this.setScissor=function(M,N,W,H){M.isVector4?ie.set(M.x,M.y,M.z,M.w):ie.set(M,N,W,H),ot.scissor(Tt.copy(ie).multiplyScalar(xe()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(M){ot.setScissorTest(fe=M)},this.setOpaqueSort=function(M){zt=M},this.setTransparentSort=function(M){Le=M},this.getClearColor=function(M){return M.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,W=!0){let H=0;if(M){let V=!1;if(Q!==null){let ft=Q.texture.format;V=g.has(ft)}if(V){let ft=Q.texture.type,It=m.has(ft),pt=Ct.getClearColor(),St=Ct.getClearAlpha(),Ot=pt.r,Yt=pt.g,ue=pt.b;It?(b[0]=Ot,b[1]=Yt,b[2]=ue,b[3]=St,U.clearBufferuiv(U.COLOR,0,b)):(E[0]=Ot,E[1]=Yt,E[2]=ue,E[3]=St,U.clearBufferiv(U.COLOR,0,E))}else H|=U.COLOR_BUFFER_BIT}N&&(H|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),F=M},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),C!==null&&C.dispose(),Ct.dispose(),dt.dispose(),Z.dispose(),$t.dispose(),Gt.dispose(),A.dispose(),et.dispose(),z.dispose(),gt.dispose(),_t.dispose(),K.dispose(),it.dispose(),it.removeEventListener("sessionstart",md),it.removeEventListener("sessionend",gd),hs.stop()};function jt(M){M.preventDefault(),Kr("WebGLRenderer: Context Lost."),D=!0}function Dt(){Kr("WebGLRenderer: Context Restored."),D=!1;let M=Be.autoReset,N=ht.enabled,W=ht.autoUpdate,H=ht.needsUpdate,V=ht.type;Wt(),Be.autoReset=M,ht.enabled=N,ht.autoUpdate=W,ht.needsUpdate=H,ht.type=V}function vt(M){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ee(M){let N=M.target;N.removeEventListener("dispose",ee),Ve(N)}function Ve(M){$n(M),Gt.remove(M)}function $n(M){let N=Gt.get(M).programs;N!==void 0&&(N.forEach(function(W){K.releaseProgram(W)}),(M.isShaderMaterial||M.isNodeMaterial)&&K.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,W,H,V,ft){N===null&&(N=ae);let It=V.isMesh&&V.matrixWorld.determinantAffine()<0,pt=Hm(M,N,W,H,V);ot.setMaterial(H,It);let St=W.index,Ot=1;if(H.wireframe===!0){if(St=z.getWireframeAttribute(W),St===void 0)return;Ot=2}let Yt=W.drawRange,ue=W.attributes.position,Lt=Yt.start*Ot,le=(Yt.start+Yt.count)*Ot;ft!==null&&(Lt=Math.max(Lt,ft.start*Ot),le=Math.min(le,(ft.start+ft.count)*Ot)),St!==null?(Lt=Math.max(Lt,0),le=Math.min(le,St.count)):ue!=null&&(Lt=Math.max(Lt,0),le=Math.min(le,ue.count));let ke=le-Lt;if(ke<0||ke===1/0)return;gt.setup(V,H,pt,W,St);let Ce,Te=Y;if(St!==null&&(Ce=v.get(St),Te=nt,Te.setIndex(Ce)),V.isMesh)H.wireframe===!0?(ot.setLineWidth(H.wireframeLinewidth*xe()),Te.setMode(U.LINES)):Te.setMode(U.TRIANGLES);else if(V.isLine){let on=H.linewidth;on===void 0&&(on=1),ot.setLineWidth(on*xe()),V.isLineSegments?Te.setMode(U.LINES):V.isLineLoop?Te.setMode(U.LINE_LOOP):Te.setMode(U.LINE_STRIP)}else V.isPoints?Te.setMode(U.POINTS):V.isSprite&&Te.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Te.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let on=V._multiDrawStarts,Pt=V._multiDrawCounts,gn=V._multiDrawCount,ye=St?v.get(St).bytesPerElement:1,us=Gt.get(H).currentProgram.getUniforms();for(let ln=0;ln<gn;ln++)us.setValue(U,"_gl_DrawID",ln),Te.render(on[ln]/ye,Pt[ln])}else if(V.isInstancedMesh)Te.renderInstances(Lt,ke,V.count);else if(W.isInstancedBufferGeometry){let on=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Pt=Math.min(W.instanceCount,on);Te.renderInstances(Lt,ke,Pt)}else Te.render(Lt,ke)};function pd(M,N,W,H){F!==null&&M.isNodeMaterial&&F.setObject(H,M),at===!0&&J.setState(M,W,!1),M.transparent===!0&&M.side===Vn&&M.forceSinglePass===!1?(M.side=bn,M.needsUpdate=!0,Fr(M,N,H),M.side=Ki,M.needsUpdate=!0,Fr(M,N,H),M.side=Vn):Fr(M,N,H)}this.compile=function(M,N,W=null){W===null&&(W=M),F!==null&&F.renderStart(M,N,W),y=Z.get(W),y.init(N),_.push(y),W.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(y.pushLight(V),V.castShadow&&y.pushShadow(V))}),M!==W&&M.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(y.pushLight(V),V.castShadow&&y.pushShadow(V))}),y.setupLights(),F!==null&&F.updateLights(y.state.lightsArray),At=this.localClippingEnabled,at=J.init(this.clippingPlanes,At),at===!0&&J.setGlobalState(this.clippingPlanes,N),F!==null&&ht.render(y.state.shadowsArray,W,N);let H=new Set;return M.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ft=V.material;if(ft)if(Array.isArray(ft))for(let It=0;It<ft.length;It++){let pt=ft[It];pd(pt,W,N,V),H.add(pt)}else pd(ft,W,N,V),H.add(ft)}),y=_.pop(),F!==null&&F.renderEnd(),H},this.compileAsync=function(M,N,W=null){let H=this.compile(M,N,W);return new Promise(V=>{function ft(){if(H.forEach(function(It){let St=Gt.get(It).currentProgram;(St===void 0||St.isReady())&&H.delete(It)}),H.size===0){V(M);return}setTimeout(ft,10)}oe.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Gc=null;function km(M){Gc&&Gc(M)}function md(){hs.stop()}function gd(){hs.start()}let hs=new Mp;hs.setAnimationLoop(km),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(M){Gc=M,it.setAnimationLoop(M),M===null?hs.stop():hs.start()},it.addEventListener("sessionstart",md),it.addEventListener("sessionend",gd),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(M,N);let W=it.enabled===!0&&it.isPresenting===!0,H=C!==null&&(Q===null||W)&&C.begin(R,Q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(N),N=it.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,N,Q),y=Z.get(M,_.length),y.init(N),y.state.textureUnits=$t.getTextureUnits(),_.push(y),mt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ct.setFromArrayCamera(N):j.setFromProjectionMatrix(mt,zn,N.reversedDepth),At=this.localClippingEnabled,at=J.init(this.clippingPlanes,At),T=dt.get(M,f.length),T.init(),f.push(T),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let It=R.xr.getDepthSensingMesh();It!==null&&Vc(It,N,-1/0,R.sortObjects)}Vc(M,N,0,R.sortObjects),T.finish(),F!==null&&F.updateLights(y.state.lightsArray),R.sortObjects===!0&&T.sort(zt,Le),he=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,he&&Ct.addToRenderList(T,M),this.info.autoReset===!0&&this.info.reset(),at===!0&&J.beginShadows();let V=y.state.shadowsArray;if(ht.render(V,M,N),at===!0&&J.endShadows(),(H&&C.hasRenderPass())===!1){let It=T.opaque,pt=T.transmissive;if(y.setupLights(),N.isArrayCamera){let St=N.cameras;if(pt.length>0)for(let Ot=0,Yt=St.length;Ot<Yt;Ot++){let ue=St[Ot];yd(It,pt,M,ue)}he&&Ct.render(M);for(let Ot=0,Yt=St.length;Ot<Yt;Ot++){let ue=St[Ot];xd(T,M,ue,ue.viewport)}}else pt.length>0&&yd(It,pt,M,N),he&&Ct.render(M),xd(T,M,N)}Q!==null&&G===0&&($t.updateMultisampleRenderTarget(Q),$t.updateRenderTargetMipmap(Q)),H&&C.end(R),M.isScene===!0&&M.onAfterRender(R,M,N),gt.resetDefaultState(),q=-1,tt=null,_.pop(),_.length>0?(y=_[_.length-1],$t.setTextureUnits(y.state.textureUnits),at===!0&&J.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,f.pop(),f.length>0?T=f[f.length-1]:T=null,F!==null&&F.renderEnd()};function Vc(M,N,W,H){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)W=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)y.pushLight(M),M.castShadow&&y.pushShadow(M);else if(M.isSprite){let It=N.isArrayCamera?ct:j;if(!M.frustumCulled||M.intersectsFrustum(It)){H&&Ut.setFromMatrixPosition(M.matrixWorld).applyMatrix4(mt);let pt=et.update(M),St=M.material;St.visible&&T.push(M,pt,St,W,Ut.z,null,N)}}else if(M.isMesh||M.isLine||M.isPoints){let It=N.isArrayCamera?ct:j;if(!M.frustumCulled||M.intersectsFrustum(It)){let pt=et.update(M),St=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ut.copy(M.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ut.copy(pt.boundingSphere.center)),Ut.applyMatrix4(M.matrixWorld).applyMatrix4(mt)),Array.isArray(St)){let Ot=pt.groups;for(let Yt=0,ue=Ot.length;Yt<ue;Yt++){let Lt=Ot[Yt],le=St[Lt.materialIndex];le&&le.visible&&T.push(M,pt,le,W,Ut.z,Lt,N)}}else St.visible&&T.push(M,pt,St,W,Ut.z,null,N)}}}let ft=M.children;for(let It=0,pt=ft.length;It<pt;It++)Vc(ft[It],N,W,H)}function xd(M,N,W,H){let{opaque:V,transmissive:ft,transparent:It}=M;y.setupLightsView(W),at===!0&&J.setGlobalState(R.clippingPlanes,W),H&&ot.viewport(ut.copy(H)),V.length>0&&Qa(V,N,W),ft.length>0&&Qa(ft,N,W),It.length>0&&Qa(It,N,W),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function yd(M,N,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[H.id]===void 0){let Lt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[H.id]=new In(1,1,{generateMipmaps:!0,type:Lt?ni:wn,minFilter:Rs,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let ft=y.state.transmissionRenderTarget[H.id],It=H.viewport||ut;ft.setSize(It.z*R.transmissionResolutionScale,It.w*R.transmissionResolutionScale);let pt=R.getRenderTarget(),St=R.getActiveCubeFace(),Ot=R.getActiveMipmapLevel();R.setRenderTarget(ft),R.getClearColor($),xt=R.getClearAlpha(),xt<1&&R.setClearColor(16777215,.5),R.clear(),he&&Ct.render(W);let Yt=R.toneMapping;R.toneMapping=Wn;let ue=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),y.setupLightsView(H),at===!0&&J.setGlobalState(R.clippingPlanes,H),Qa(M,W,H),$t.updateMultisampleRenderTarget(ft),$t.updateRenderTargetMipmap(ft),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let le=0,ke=N.length;le<ke;le++){let Ce=N[le],{object:Te,geometry:on,material:Pt,group:gn}=Ce;if(Pt.side===Vn&&Te.layers.test(H.layers)){let ye=Pt.side;Pt.side=bn,Pt.needsUpdate=!0,_d(Te,W,H,on,Pt,gn),Pt.side=ye,Pt.needsUpdate=!0,Lt=!0}}Lt===!0&&($t.updateMultisampleRenderTarget(ft),$t.updateRenderTargetMipmap(ft))}R.setRenderTarget(pt,St,Ot),R.setClearColor($,xt),ue!==void 0&&(H.viewport=ue),R.toneMapping=Yt}function Qa(M,N,W){let H=N.isScene===!0?N.overrideMaterial:null;for(let V=0,ft=M.length;V<ft;V++){let It=M[V],{object:pt,geometry:St,group:Ot}=It,Yt=It.material;Yt.allowOverride===!0&&H!==null&&(Yt=H),pt.layers.test(W.layers)&&_d(pt,N,W,St,Yt,Ot)}}function _d(M,N,W,H,V,ft){F!==null&&V.isNodeMaterial&&F.setObject(M,V),M.onBeforeRender(R,N,W,H,V,ft),M.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),V.onBeforeRender(R,N,W,H,M,ft),V.transparent===!0&&V.side===Vn&&V.forceSinglePass===!1?(V.side=bn,V.needsUpdate=!0,R.renderBufferDirect(W,N,H,V,M,ft),V.side=Ki,V.needsUpdate=!0,R.renderBufferDirect(W,N,H,V,M,ft),V.side=Vn):R.renderBufferDirect(W,N,H,V,M,ft),M.onAfterRender(R,N,W,H,V,ft)}function vd(M){let N=0;for(let W of M)W.texture!==null&&N++;return N}function Fr(M,N,W){N.isScene!==!0&&(N=ae);let H=Gt.get(M),V=y.state.lights,ft=y.state.shadowsArray,It=V.state.version,pt=K.getParameters(M,V.state,ft,N,W,y.state.lightProbeGridArray),St=K.getProgramCacheKey(pt),Ot=H.programs;H.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let Yt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;H.envMap=A.get(M.envMap||H.environment,Yt),H.envMapRotation=H.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Ot===void 0&&(M.addEventListener("dispose",ee),Ot=new Map,H.programs=Ot,H.programVariants=new Map);let ue=Ot.get(St);if(ue!==void 0){if(H.currentProgram===ue&&H.lightsStateVersion===It)return bd(M,pt),ue}else pt.uniforms=K.getUniforms(M),F!==null&&M.isNodeMaterial&&F.build(M,W,pt),M.onBeforeCompile(pt,R),ue=K.acquireProgram(pt,St),Ot.set(St,ue),H.uniforms=pt.uniforms;let Lt=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Lt.clippingPlanes=J.uniform),bd(M,pt),H.needsLights=Vm(M),H.lightsStateVersion=It,H.needsLights&&(Lt.ambientLightColor.value=V.state.ambient,Lt.sunLights.value=V.state.sun,Lt.sunLightShadows.value=V.state.sunShadow,Lt.directionalLights.value=V.state.directional,Lt.directionalLightShadows.value=V.state.directionalShadow,Lt.spotLights.value=V.state.spot,Lt.spotLightShadows.value=V.state.spotShadow,Lt.rectAreaLights.value=V.state.rectArea,Lt.ltc_1.value=V.state.rectAreaLTC1,Lt.ltc_2.value=V.state.rectAreaLTC2,Lt.pointLights.value=V.state.point,Lt.pointLightShadows.value=V.state.pointShadow,Lt.hemisphereLights.value=V.state.hemi,Lt.sunShadowMatrix.value=V.state.sunShadowMatrix,Lt.sunShadowCascade.value=V.state.sunShadowCascade,Lt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Lt.spotLightMatrix.value=V.state.spotLightMatrix,Lt.spotLightMap.value=V.state.spotLightMap,Lt.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=vd(y.state.lightProbeGridArray),H.currentProgram=ue,H.uniformsList=null,ue}function zm(M,N,W,H,V){let ft=Gt.get(M),It=ft.currentProgram.id+","+H+","+V,pt=ft.programVariants.get(It);return pt===void 0?(pt=Fr(M,N,W),ft.programVariants.set(It,pt)):(ft.currentProgram=pt,ft.uniformsList=null,ft.outputColorSpace=H,ft.toneMapping=V),pt}function Md(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=wr.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function bd(M,N){let W=Gt.get(M);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Hm(M,N,W,H,V){N.isScene!==!0&&(N=ae),$t.resetTextureUnits();let ft=N.fog,It=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,pt=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:de.workingColorSpace,St=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ot=A.get(H.envMap||It,St),Yt=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ue=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Lt=!!W.morphAttributes.position,le=!!W.morphAttributes.normal,ke=!!W.morphAttributes.color,Ce=Wn;H.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ce=R.toneMapping);let Te=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,on=Te!==void 0?Te.length:0,Pt=Gt.get(H),gn=y.state.lights;if(at===!0&&(At===!0||M!==tt)){let De=M===tt&&H.id===q;J.setState(H,M,De)}let ye=!1,us=!1;H.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==gn.state.version||V.isBatchedMesh&&Pt.batching===!1||!V.isBatchedMesh&&Pt.batching===!0||V.isBatchedMesh&&Pt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Pt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Pt.instancing===!1||!V.isInstancedMesh&&Pt.instancing===!0||V.isSkinnedMesh&&Pt.skinning===!1||!V.isSkinnedMesh&&Pt.skinning===!0||V.isInstancedMesh&&Pt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Pt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Pt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Pt.instancingMorph===!1&&V.morphTexture!==null||Pt.envMap!==Ot||H.fog===!0&&Pt.fog!==ft||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==J.numPlanes||Pt.numIntersection!==J.numIntersection)||Pt.vertexAlphas!==Yt||Pt.vertexTangents!==ue||Pt.morphTargets!==Lt||Pt.morphNormals!==le||Pt.morphColors!==ke||Pt.morphTargetsCount!==on||Pt.numLightProbeGrids!==vd(y.state.lightProbeGridArray)?ye=!0:(Pt.outputColorSpace!==pt||Pt.toneMapping!==Ce)&&(us=!0):(ye=!0,Pt.__version=H.version);let ln=Pt.currentProgram;(ye===!0||us===!0)&&(ln=us===!0?zm(H,N,V,pt,Ce):Fr(H,N,V),F&&H.isNodeMaterial&&F.onUpdateProgram(H,ln,Pt));let ja=!1,ki=!1,ds=!1,pe=ln.getUniforms(),tn=Pt.uniforms;if(ot.useProgram(ln.program)&&(ja=!0,ki=!0,ds=!0),H.id!==q&&(q=H.id,ki=!0),ja||tt!==M){ot.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),pe.setValue(U,"projectionMatrix",M.projectionMatrix),pe.setValue(U,"viewMatrix",M.matrixWorldInverse);let Ze=pe.map.cameraPosition;Ze!==void 0&&Ze.setValue(U,Qt.setFromMatrixPosition(M.matrixWorld)),Ee.logarithmicDepthBuffer&&pe.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&pe.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),tt!==M&&(tt=M,ki=!0,ds=!0)}if(Pt.needsLights&&(gn.state.sunShadowMap.length>0&&pe.setValue(U,"sunShadowMap",gn.state.sunShadowMap,$t),gn.state.directionalShadowMap.length>0&&pe.setValue(U,"directionalShadowMap",gn.state.directionalShadowMap,$t),gn.state.spotShadowMap.length>0&&pe.setValue(U,"spotShadowMap",gn.state.spotShadowMap,$t),gn.state.pointShadowMap.length>0&&pe.setValue(U,"pointShadowMap",gn.state.pointShadowMap,$t)),V.isSkinnedMesh){pe.setOptional(U,V,"bindMatrix"),pe.setOptional(U,V,"bindMatrixInverse");let De=V.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),pe.setValue(U,"boneTexture",De.boneTexture,$t))}V.isBatchedMesh&&(pe.setOptional(U,V,"batchingTexture"),pe.setValue(U,"batchingTexture",V._matricesTexture,$t),pe.setOptional(U,V,"batchingIdTexture"),pe.setValue(U,"batchingIdTexture",V._indirectTexture,$t),pe.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&pe.setValue(U,"batchingColorTexture",V._colorsTexture,$t));let Zn=W.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&I.update(V,W,ln),(ki||Pt.receiveShadow!==V.receiveShadow)&&(Pt.receiveShadow=V.receiveShadow,pe.setValue(U,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(tn.envMapIntensity.value=N.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=Hv()),ki){if(pe.setValue(U,"toneMappingExposure",R.toneMappingExposure),Pt.needsLights&&Gm(tn,ds),ft&&H.fog===!0&&lt.refreshFogUniforms(tn,ft),lt.refreshMaterialUniforms(tn,H,yt,kt,y.state.transmissionRenderTarget[M.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let De=S,Ze=0;for(let oi of y.state.lightProbeGridArray)oi.texture!==null&&(De.textures[Ze]=oi.texture,De.min[Ze]=oi.boundingBox.min,De.max[Ze]=oi.boundingBox.max,De.resolution[Ze]=oi.resolution,De.intensity[Ze]=oi.intensity,Ze++);for(let oi in De)De[oi].length=Ze;tn.probesSH.value=De.textures,tn.probesMin.value=De.min,tn.probesMax.value=De.max,tn.probesResolution.value=De.resolution,tn.probesIntensity.value=De.intensity}wr.upload(U,Md(Pt),tn,$t)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(wr.upload(U,Md(Pt),tn,$t),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&pe.setValue(U,"center",V.center),pe.setValue(U,"modelViewMatrix",V.modelViewMatrix),pe.setValue(U,"normalMatrix",V.normalMatrix),pe.setValue(U,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let De=H.uniformsGroups;for(let Ze=0,oi=De.length;Ze<oi;Ze++){let wd=De[Ze];_t.update(wd,ln),_t.bind(wd,ln)}}return ln}function Gm(M,N){M.ambientLightColor.needsUpdate=N,M.sunLights.needsUpdate=N,M.sunLightShadows.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function Vm(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(M,N,W){let H=Gt.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Gt.get(M.texture).__webglTexture=N,Gt.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:W,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let W=Gt.get(M);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,W=0){Q=M,X=N,G=W;let H=null,V=!1,ft=!1;if(M){let pt=Gt.get(M);if(pt.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(U.FRAMEBUFFER,pt.__webglFramebuffer),ut.copy(M.viewport),Tt.copy(M.scissor),Kt=M.scissorTest,ot.viewport(ut),ot.scissor(Tt),ot.setScissorTest(Kt),q=-1;return}else if(pt.__webglFramebuffer===void 0)$t.setupRenderTarget(M);else if(pt.__hasExternalTextures)$t.rebindTextures(M,Gt.get(M.texture).__webglTexture,Gt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Yt=M.depthTexture;if(pt.__boundDepthTexture!==Yt){if(Yt!==null&&Gt.has(Yt)&&(M.width!==Yt.image.width||M.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(M)}}let St=M.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(ft=!0);let Ot=Gt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ot[N])?H=Ot[N][W]:H=Ot[N],V=!0):M.samples>0&&$t.useMultisampledRTT(M)===!1?H=Gt.get(M).__webglMultisampledFramebuffer:Array.isArray(Ot)?H=Ot[W]:H=Ot,ut.copy(M.viewport),Tt.copy(M.scissor),Kt=M.scissorTest}else ut.copy(Ht).multiplyScalar(yt).round(),Tt.copy(ie).multiplyScalar(yt).round(),Kt=fe;if(W!==0&&(H=L),ot.bindFramebuffer(U.FRAMEBUFFER,H)&&ot.drawBuffers(M,H),ot.viewport(ut),ot.scissor(Tt),ot.setScissorTest(Kt),V){let pt=Gt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,pt.__webglTexture,W)}else if(ft){let pt=N;for(let St=0;St<M.textures.length;St++){let Ot=Gt.get(M.textures[St]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+St,Ot.__webglTexture,W,pt)}}else if(M!==null&&W!==0){let pt=Gt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pt.__webglTexture,W)}q=-1};function Sd(M){let N=Gt.get(M);return(N.__readFormat!==M.format||N.__readType!==M.type)&&(N.__readFormat=M.format,N.__readType=M.type,N.__formatReadable=Ee.textureFormatReadable(M.format),N.__typeReadable=Ee.textureTypeReadable(M.type)),N}this.readRenderTargetPixels=function(M,N,W,H,V,ft,It,pt=0){if(!(M&&M.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Gt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&It!==void 0&&(St=St[It]),Array.isArray(St)&&(St=St[0]),St){let Ot=ot.getBoundFramebuffer(U.READ_FRAMEBUFFER);ot.bindFramebuffer(U.READ_FRAMEBUFFER,St);try{let Yt=M.textures[pt],ue=Yt.format,Lt=Yt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pt);let le=Sd(Yt);if(le.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-H&&W>=0&&W<=M.height-V&&U.readPixels(N,W,H,V,rt.convert(ue),rt.convert(Lt),ft)}finally{ot.bindFramebuffer(U.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(M,N,W,H,V,ft,It,pt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Gt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&It!==void 0&&(St=St[It]),Array.isArray(St)&&(St=St[0]),St)if(N>=0&&N<=M.width-H&&W>=0&&W<=M.height-V){let Ot=ot.getBoundFramebuffer(U.READ_FRAMEBUFFER);ot.bindFramebuffer(U.READ_FRAMEBUFFER,St);let Yt=M.textures[pt],ue=Yt.format,Lt=Yt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pt);let le=Sd(Yt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ke),U.bufferData(U.PIXEL_PACK_BUFFER,ft.byteLength,U.STREAM_READ),U.readPixels(N,W,H,V,rt.convert(ue),rt.convert(Lt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(U.READ_FRAMEBUFFER,Ot);let Ce=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Hf(U,Ce,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ke),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ft),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ke),U.deleteSync(Ce),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,W=0){let H=Math.pow(2,-W),V=Math.floor(M.image.width*H),ft=Math.floor(M.image.height*H),It=N!==null?N.x:0,pt=N!==null?N.y:0;$t.setTexture2D(M,0),ot.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,It,pt,V,ft),ot.unbindTexture()},this.copyTextureToTexture=function(M,N,W=null,H=null,V=0,ft=0){let It,pt,St,Ot,Yt,ue,Lt,le,ke,Ce=M.isCompressedTexture?M.mipmaps[ft]:M.image;if(W!==null)It=W.max.x-W.min.x,pt=W.max.y-W.min.y,St=W.isBox3?W.max.z-W.min.z:1,Ot=W.min.x,Yt=W.min.y,ue=W.isBox3?W.min.z:0;else{let pe=Math.pow(2,-V);It=Math.floor(M.width*pe),pt=Math.floor(M.height*pe),M.isDataArrayTexture?St=Ce.depth:M.isData3DTexture?St=Math.floor(Ce.depth*pe):St=1,Ot=0,Yt=0,ue=0}H!==null?(Lt=H.x,le=H.y,ke=H.z):(Lt=0,le=0,ke=0);let Te=rt.convert(N.format),on=rt.convert(N.type),Pt;N.isData3DTexture?($t.setTexture3D(N,0),Pt=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?($t.setTexture2DArray(N,0),Pt=U.TEXTURE_2D_ARRAY):($t.setTexture2D(N,0),Pt=U.TEXTURE_2D),ot.activeTexture(U.TEXTURE0),ot.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ot.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ot.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let gn=ot.getParameter(U.UNPACK_ROW_LENGTH),ye=ot.getParameter(U.UNPACK_IMAGE_HEIGHT),us=ot.getParameter(U.UNPACK_SKIP_PIXELS),ln=ot.getParameter(U.UNPACK_SKIP_ROWS),ja=ot.getParameter(U.UNPACK_SKIP_IMAGES);ot.pixelStorei(U.UNPACK_ROW_LENGTH,Ce.width),ot.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ce.height),ot.pixelStorei(U.UNPACK_SKIP_PIXELS,Ot),ot.pixelStorei(U.UNPACK_SKIP_ROWS,Yt),ot.pixelStorei(U.UNPACK_SKIP_IMAGES,ue);let ki=M.isDataArrayTexture||M.isData3DTexture,ds=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let pe=Gt.get(M),tn=Gt.get(N),Zn=Gt.get(pe.__renderTarget),De=Gt.get(tn.__renderTarget);ot.bindFramebuffer(U.READ_FRAMEBUFFER,Zn.__webglFramebuffer),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ze=0;Ze<St;Ze++)ki&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gt.get(M).__webglTexture,V,ue+Ze),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gt.get(N).__webglTexture,ft,ke+Ze)),U.blitFramebuffer(Ot,Yt,Ot+It,Yt+pt,Lt,le,Lt+It,le+pt,U.DEPTH_BUFFER_BIT,U.NEAREST);ot.bindFramebuffer(U.READ_FRAMEBUFFER,null),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||M.isRenderTargetTexture||Gt.has(M)){let pe=Gt.get(M),tn=Gt.get(N);ot.bindFramebuffer(U.READ_FRAMEBUFFER,B),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,O);for(let Zn=0;Zn<St;Zn++)ki?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pe.__webglTexture,V,ue+Zn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pe.__webglTexture,V),ds?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,tn.__webglTexture,ft,ke+Zn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,tn.__webglTexture,ft),V!==0?U.blitFramebuffer(Ot,Yt,Ot+It,Yt+pt,Lt,le,Lt+It,le+pt,U.COLOR_BUFFER_BIT,U.NEAREST):ds?U.copyTexSubImage3D(Pt,ft,Lt,le,ke+Zn,Ot,Yt,It,pt):U.copyTexSubImage2D(Pt,ft,Lt,le,Ot,Yt,It,pt);ot.bindFramebuffer(U.READ_FRAMEBUFFER,null),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ds?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Pt,ft,Lt,le,ke,It,pt,St,Te,on,Ce.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Pt,ft,Lt,le,ke,Ce.width,Ce.height,St,Te,Ce.data):U.texSubImage3D(Pt,ft,Lt,le,ke,It,pt,St,Te,on,Ce):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ft,Lt,le,It,pt,Te,on,Ce.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ft,Lt,le,Ce.width,Ce.height,Te,Ce.data):U.texSubImage2D(U.TEXTURE_2D,ft,Lt,le,It,pt,Te,on,Ce);ot.pixelStorei(U.UNPACK_ROW_LENGTH,gn),ot.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ye),ot.pixelStorei(U.UNPACK_SKIP_PIXELS,us),ot.pixelStorei(U.UNPACK_SKIP_ROWS,ln),ot.pixelStorei(U.UNPACK_SKIP_IMAGES,ja),ft===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Pt),ot.unbindTexture()},this.initRenderTarget=function(M){Gt.get(M).__webglFramebuffer===void 0&&$t.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?$t.setTextureCube(M,0):M.isData3DTexture?$t.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?$t.setTexture2DArray(M,0):$t.setTexture2D(M,0),ot.unbindTexture()},this.resetState=function(){X=0,G=0,Q=null,ot.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var k={sand:15390900,sandDark:14073748,grass:10730876,grassDark:8824168,rock:10721934,wood:12094048,woodDark:8806980,cream:16182489,white:16381420,coral:14251868,red:13130312,purple:8089518,blue:6129332,navy:3360106,yellow:14988364,mint:8373422,pink:14523042,orange:14651730,leaf:6264946,leafDark:4751200,stone:13159630,dark:3420490,glow:16767370},Su=new Map;function Ps(n,t){let e=n+(t?JSON.stringify(t):"");return Su.has(e)||Su.set(e,new Ss({color:n,roughness:.9,metalness:0,flatShading:!0,...t||{}})),Su.get(e)}function Fa(n,t){return new Ss({color:n,roughness:.9,metalness:0,flatShading:!0,...t||{}})}function we(n,t){let e=new Xe(n,t&&t.isMaterial?t:Ps(t));return e.castShadow=!0,e.receiveShadow=!0,e}function Mt(n,t,e,i,s=0,r=0,a=0){let o=we(new gi(n,t,e),i);return o.position.set(s,r+t/2,a),o}function Bt(n,t,e,i,s,r=0,a=0,o=0){let l=we(new Pn(n,t,e,i),s);return l.position.set(r,a+e/2,o),l}function Na(n,t,e,i,s=0,r=0,a=0){let o=we(new xi(n,t,e),i);return o.position.set(s,r+t/2,a),o}function me(n,t,e=0,i=0,s=0,r=1){let a=we(new Hn(n,r),t);return a.position.set(e,i,s),a}function Tu(n,t,e,i,s=0,r=0,a=0){let o=new Yi;o.moveTo(-n/2,0),o.lineTo(n/2,0),o.lineTo(0,t),o.closePath();let l=new Ms(o,{depth:e,bevelEnabled:!1});l.translate(0,0,-e/2);let c=we(l,i);return c.position.set(s,r,a),c}function Pe(n){n.updateMatrixWorld(!0);let t=new Me().copy(n.matrixWorld).invert(),e=new Me,i=new Map;n.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();r.applyMatrix4(e.multiplyMatrices(t,s.matrixWorld));let a=i.get(s.material)||{pos:[],nor:[],cast:!1,recv:!1};a.pos.push(r.attributes.position.array),a.nor.push(r.attributes.normal.array),a.cast=a.cast||s.castShadow,a.recv=a.recv||s.receiveShadow,i.set(s.material,a),r.dispose(),s.geometry.dispose()}),n.clear();for(let[s,r]of i){let a=r.pos.reduce((u,p)=>u+p.length,0),o=new Float32Array(a),l=new Float32Array(a),c=0;r.pos.forEach((u,p)=>{o.set(u,c),l.set(r.nor[p],c),c+=u.length});let h=new rn;h.setAttribute("position",new Sn(o,3)),h.setAttribute("normal",new Sn(l,3));let d=new Xe(h,s);d.castShadow=r.cast,d.receiveShadow=r.recv,n.add(d)}return n}function Oe(...n){let t=new te;return n.forEach(e=>e&&t.add(e)),t}function Oa(n=k.yellow){let t=Fa(n,{emissive:k.glow,emissiveIntensity:0});return t.userData.glow=!0,t}function pc(n,t,e=.1){let i=n.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s),a=i.getZ(s),o=Math.atan2(a,r),l=1+e*Math.sin(o*3+t)+e*.55*Math.sin(o*5+t*2.3)+e*.3*Math.sin(o*2-t);i.setX(s,r*l),i.setZ(s,a*l)}return n.computeVertexNormals(),n}function Dp(n,t){let e=new te,i=we(pc(new Pn(n*1,n*1.22,.7,16),t),k.sand);i.position.y=-.2;let s=we(pc(new Pn(n*1.2,n*1.3,.3,16),t),k.sandDark);s.position.y=-.2,s.castShadow=!1;let r=new te,a=we(pc(new Pn(n*.8,n*.86,.3,14),t+1.7,.12),k.grassDark);a.position.y=.27;let o=we(pc(new Pn(n*.76,n*.8,.16,14),t+1.7,.12),k.grass);return o.position.y=.46,r.add(a,o),e.add(s,i,r),e.userData={sand:i,sandRim:s,grass:r,yGrass:.54,ySand:.15},e}function gc(n=2,t=k.pink){let e=[.55,.8,1,1.2][n]||1,i=Oe(Bt(.09*e,.13*e,.6*e,6,k.woodDark));return i.add(me(.46*e,k.leaf,0,.9*e,0)),n>=1&&i.add(me(.34*e,k.leafDark,.3*e,.72*e,.12*e),me(.3*e,k.leaf,-.28*e,.75*e,-.1*e)),n>=2&&i.add(me(.26*e,k.leafDark,.02*e,1.24*e,.05*e)),n>=2&&[[.34,.95,.3],[-.2,1.05,.36],[.42,.7,-.05],[0,1.32,.26],[-.42,.78,.15]].slice(0,n>=3?5:3).forEach(([s,r,a])=>i.add(me(.075*e,t,s*e,r*e,a*e,0))),i}function Au(){let n=new te,t=0,e=0;for(let i=0;i<5;i++){let s=Bt(.07,.085,.27,6,k.wood,e,t,0);s.rotation.z=-.12-i*.05,n.add(s),t+=.25,e+=.04+i*.022}for(let i=0;i<6;i++){let s=i/6*Math.PI*2,r=we(new xi(.13,.75,4),i%2?k.leaf:k.leafDark);r.scale.z=.35;let a=new te;a.position.set(e,t,0),a.rotation.y=s,r.rotation.z=-Math.PI/2-.35,r.position.set(.34,-.03,0),a.add(r),n.add(a)}return n.add(me(.07,k.woodDark,e+.06,t-.08,.05,0),me(.07,k.woodDark,e-.05,t-.09,-.04,0)),n}function Ru(n=1){let t=me(.22*n,k.rock,0,.12*n,0,0);return t.scale.set(1.2,.8,1),t.rotation.y=n*2,Oe(t,me(.12*n,k.stone,.2*n,.07*n,.1*n,0))}function Cu(n=k.leaf){return Oe(me(.2,n,0,.15,0),me(.14,k.leafDark,.17,.11,.05))}function Np(n=k.pink){let t=new te;return[[0,0],[.14,.08],[-.1,.12],[.05,-.13]].forEach(([e,i],s)=>{t.add(Bt(.012,.012,.12,4,k.leafDark,e,0,i),me(.05,s%2?n:k.yellow,e,.15,i,0))}),t}function Up(){let n=Oa(k.cream),t=Oe(Bt(.03,.04,.7,6,k.dark),(()=>{let e=we(new Hn(.1,0),n);return e.position.y=.76,e})());return t.userData.lampAt=new P(0,.76,0),t}function Ua(n,t,e,i,s,r="z"){let a=we(new gi(r==="z"?n:.04,t,r==="z"?.04:n),Oa());return a.position.set(e,i,s),a.castShadow=!1,a}function Iu(n=k.cream,t=k.coral){return Oe(Mt(1.15,.75,1,n),Tu(1.35,.6,1.18,t,0,.75,0),Mt(.16,.42,.16,k.rock,.3,.95,-.2),Mt(.26,.45,.04,k.woodDark,0,0,.51),Ua(.24,.24,-.36,.42,.51),Ua(.24,.24,.36,.42,.51),Ua(.3,.24,.585,.42,0,"x"))}function Gv(){let n=Fa(k.mint,{emissive:k.mint,emissiveIntensity:.25});n.userData.glow=!0,n.userData.glowColor=k.mint,n.userData.base=.25;let t=we(new gi(.7,.42,.05),n);t.position.set(0,.62,.53);let e=Pe(Oe(Mt(1.2,1,1,k.purple),Mt(1.3,.12,1.1,6181775,0,1,0),t,Mt(.8,.14,.2,6181775,0,.26,.56),me(.06,k.yellow,-.2,.44,.6,0),me(.06,k.pink,.2,.44,.6,0),Mt(.04,.5,.5,k.yellow,.62,.3,0),Bt(.2,.24,.1,8,k.dark,0,1.12,0))),i=Pe(Oe(Bt(.04,.04,.36,6,k.stone,0,0,0),me(.14,k.red,0,.44,0)));i.position.set(0,1.2,0);let s=Oe(e,i);return s.userData.tick=r=>{i.rotation.z=Math.sin(r*3.1)*.35,i.rotation.x=Math.cos(r*2.3)*.25,n.userData.base=.3+.25*Math.sin(r*7)*Math.sin(r*1.3)},s}function Vv(){let n=Oe(Mt(1.5,.1,1.2,k.stone),Mt(1.3,.78,.95,16181192,0,.1,-.05),Tu(1.5,.45,1.25,k.blue,0,.96,0),Mt(1.5,.09,1.25,k.navy,0,.88,0));for(let t=0;t<4;t++)n.add(Bt(.06,.06,.78,6,k.white,-.51+t*.34,.1,.5));return n.add(Mt(.24,.5,.04,k.woodDark,0,.1,.44),Ua(.3,.3,.66,.5,0,"x")),n.add(Mt(.44,.1,.3,k.coral,.98,0,.36),Mt(.4,.1,.28,k.yellow,.96,.1,.38),Mt(.36,.1,.26,k.mint,.99,.2,.35)),n}function Wv(){let n=Oe(Bt(.2,.12,.14,10,k.white,0,1.22,-.12),Bt(.17,.17,.03,10,k.orange,0,1.335,-.12)),t=Mt(.02,.36,.02,k.woodDark,.06,1.3,-.12);t.rotation.z=-.5;let e=Mt(.02,.36,.02,k.woodDark,.12,1.3,-.12);e.rotation.z=-.62,n.add(t,e);let i=Oe(n,Mt(1,.42,.5,k.wood,0,0,.05),Mt(1.06,.06,.58,k.cream,0,.42,.05));[[-.5,-.25],[.5,-.25],[-.5,.35],[.5,.35]].forEach(([r,a])=>i.add(Bt(.03,.03,1,5,k.woodDark,r,0,a)));for(let r=0;r<6;r++){let a=Mt(.19,.06,.85,r%2?k.white:k.red,-.475+r*.19,1,.08);a.rotation.x=.28,i.add(a)}i.add(Bt(.11,.07,.09,8,k.white,-.2,.48,.1),me(.07,k.orange,-.2,.57,.1,0),Bt(.11,.07,.09,8,k.white,.2,.48,.1),me(.07,k.yellow,.2,.57,.1,0));let s=we(new Hn(.09,0),Oa(k.red));return s.position.set(.5,.82,.42),i.add(s),i.userData.puff={at:new P(-.2,.7,.1),every:.9,color:16777215},i}function Xv(){let n=Oe(Mt(.9,.7,.8,k.pink,-.1,0,-.1),Mt(1,.1,.9,k.cream,-.1,.7,-.1),Ua(.4,.3,-.1,.42,.31),Mt(.2,.42,.04,k.woodDark,.2,0,.31)),t=Mt(.9,.05,.36,k.mint,-.1,.62,.46);return t.rotation.x=.3,n.add(t),n.add(Bt(.16,.16,.04,8,k.white,.62,.26,.45),Bt(.025,.025,.26,5,k.dark,.62,0,.45),Bt(.02,.02,.7,5,k.woodDark,.62,.3,.45),Na(.34,.16,8,k.yellow,.62,.92,.45)),n}function qv(){let n=Oe(Bt(.42,.5,.14,10,k.stone)),t=[k.white,k.red,k.white,k.red],e=.36,i=.14;t.forEach(l=>{n.add(Bt(e-.045,e,.36,10,l,0,i,0)),i+=.36,e-=.045}),n.add(Bt(.3,.3,.05,10,k.dark,0,i,0));let s=we(new Pn(.15,.15,.22,8),Fa(k.yellow,{emissive:k.glow,emissiveIntensity:.5}));s.material.userData.glow=!0,s.material.userData.base=.5,s.position.set(0,i+.16,0),n.add(s),n.add(Na(.24,.22,10,k.red,0,i+.27,0)),Pe(n);let r=new te;r.position.set(0,i+.16,0);let a=new Xi({color:16771488,transparent:!0,opacity:0,depthWrite:!1,blending:br,side:Vn});a.userData.beam=!0;let o=new Xe(new xi(.5,4.2,14,1,!0),a);return o.rotation.z=Math.PI/2,o.position.x=2.1,r.add(o),n.add(r),n.userData.tick=l=>{r.rotation.y=l*.8},n.userData.beamMat=a,n}function Yv(){let n=new te,t=new te;t.position.y=1;let e=we(new bs(.72,.035,5,14),k.white);t.add(e);for(let c=0;c<7;c++){let h=Mt(.03,1.44,.03,k.stone,0,-.72,0),d=new te;d.rotation.z=c/7*Math.PI,d.add(h),t.add(d)}let i=[k.coral,k.yellow,k.mint,k.blue,k.pink,k.purple,k.orange],s=[];for(let c=0;c<7;c++){let h=c/7*Math.PI*2,d=Mt(.2,.18,.16,i[c],0,-.2,0),u=new te;u.position.set(Math.cos(h)*.72,Math.sin(h)*.72,0),u.add(d),t.add(u),s.push(u)}t.add(Bt(.09,.09,.2,8,k.coral,0,-.1,0)),t.children[t.children.length-1].rotation.x=Math.PI/2;let r=Mt(.06,1.15,.06,k.navy,-.28,0,.18);r.rotation.z=-.27;let a=Mt(.06,1.15,.06,k.navy,.28,0,.18);a.rotation.z=.27;let o=r.clone();o.position.z=-.18;let l=a.clone();return l.position.z=-.18,n.add(t,r,a,o,l,Mt(1,.08,.6,k.stone)),n.rotation.y=Math.PI/4,n.userData.tick=c=>{t.rotation.z=c*.35,s.forEach(h=>{h.rotation.z=-t.rotation.z})},n}function $v(){let n=Oe(Na(.75,1.15,6,10134958,-.25,0,-.3),Na(.32,.42,6,k.white,-.25,.75,-.3),Na(.5,.7,6,8885152,.3,0,-.45)),t=Tu(.6,.42,.6,k.orange,.32,0,.32);n.add(t,Mt(.14,.24,.02,k.dark,.32,0,.63));let e=we(new xi(.07,.18,5),Fa(k.orange,{emissive:16742954,emissiveIntensity:.9}));return e.position.set(-.25,.1,.45),n.add(e,Bt(.1,.12,.04,6,k.woodDark,-.25,0,.45)),n}function Zv(){let n=Oe(Bt(.07,.08,1.1,8,k.red,-.42,0,0),Bt(.07,.08,1.1,8,k.red,.42,0,0),Mt(1.25,.1,.16,k.red,0,1.08,0),Mt(1,.08,.1,k.red,0,.82,0),Mt(1.35,.06,.2,k.dark,0,1.18,0));return n.rotation.y=Math.PI/4,n}function Jv(){let n=Oe(Mt(1.3,.05,1,k.orange),Mt(1.2,.055,.03,k.white,0,0,0),Bt(.04,.04,1,6,k.dark,0,0,-.5),Mt(.5,.36,.04,k.white,0,.85,-.44)),t=we(new bs(.11,.02,4,10),k.red);t.rotation.x=Math.PI/2,t.position.set(0,.88,-.3),n.add(t),Pe(n);let e=me(.1,k.orange,.3,.15,.2,1),i=Oe(n,e);return i.userData.tick=s=>{let r=s*1.3%1;e.position.y=.15+Math.abs(Math.sin(r*Math.PI))*.55,e.position.x=.3+Math.sin(s*.65)*.25},i}function Kv(){let n=Oe(Mt(1.2,.18,.8,k.wood),Mt(1.2,.9,.06,k.navy,0,.18,-.37),Mt(.18,.4,.16,k.dark,-.42,.18,-.2),Mt(.18,.4,.16,k.dark,.42,.18,-.2));n.add(Bt(.015,.015,.5,4,k.stone,0,.18,.1),me(.05,k.dark,0,.7,.1,0));let t=[];return[k.pink,k.yellow,k.mint].forEach((e,i)=>{let s=Oa(e);s.userData.glowColor=e,t.push(s);let r=we(new Hn(.06,0),s);r.position.set(-.4+i*.4,1.12,-.36),n.add(r)}),Pe(n),n.userData.tick=e=>{t.forEach((i,s)=>{i.userData.base=.35+.35*Math.sin(e*5+s*2.1)})},n.userData.puff={at:new P(.1,.9,.1),every:1.3,color:k.pink,up:1.4},n}function Fp(){let n=Mt(.03,.14,.1,k.yellow,.12,.52,0),t=Oe(Bt(.035,.035,.42,5,k.woodDark),Mt(.2,.2,.3,k.red,0,.42,0),Mt(.21,.04,.31,11029051,0,.62,0),n);return t.userData.flag=n,t}function Pu(n=5){let t=new te,e=n*.2;for(let i=0;i<n;i++)t.add(Mt(.5,.05,.17,i%2?k.wood:13146734,0,.16,i*.2));for(let i=e-.15;i>.3;i-=1)t.add(Bt(.04,.04,.5,5,k.woodDark,-.24,-.2,i),Bt(.04,.04,.5,5,k.woodDark,.24,-.2,i));return t}function Op(n=k.coral,t=k.white){let e=we(new Pn(.16,.1,.62,6),n);e.rotation.z=Math.PI/2,e.scale.set(1,1,1.35),e.position.y=.08;let i=new Yi;i.moveTo(0,0),i.lineTo(.34,0),i.lineTo(0,.5),i.closePath();let s=we(new Ms(i,{depth:.015,bevelEnabled:!1}),t);return s.position.set(.02,.22,0),Oe(e,Bt(.014,.014,.6,4,k.woodDark,0,.14,0),s)}function Bp(){let n=we(new Pn(.26,.17,1,6),k.blue);n.rotation.z=Math.PI/2,n.scale.set(1,1,1.3),n.position.y=.12;let t=Mt(1.02,.07,.5,k.white,0,.2,0),e=new Yi;e.moveTo(0,0),e.lineTo(.5,0),e.lineTo(0,.72),e.closePath();let i=we(new Ms(e,{depth:.02,bevelEnabled:!1}),k.cream);i.position.set(0,.42,0);let s=Mt(.2,.14,.015,k.coral,.13,.5,.02),r=Mt(.18,.1,.01,k.red,.09,1.2,0),a=me(.14,15325104,-.28,.36,0,1);a.scale.y=1.15;let o=Oe(n,t,Bt(.02,.02,1,4,k.woodDark,0,.28,0),i,s,r,a),l=Lu({shirt:k.navy,hair:2829107,cap:k.red,top:"shirt",pants:2765648});return l.scale.setScalar(.85),l.position.set(.3,.28,0),l.rotation.y=Math.PI/2,o.add(l),o.userData.postman=l,o}function Lu({shirt:n=k.coral,hair:t=k.dark,skin:e=15780004,cap:i=null,style:s="short",top:r="tee",bottom:a="pants",pants:o=4015456,shoes:l=15986662,acc:c=null,accent:h=k.cream}={}){let d=new te,u=new te;i&&s==="short"&&(s="cap");for(let y of[-1,1]){let f=y*.05;u.add(Mt(.07,.04,.115,l,f,0,.012)),a==="shorts"?u.add(Bt(.031,.029,.15,6,e,f,.035,0),Bt(.043,.04,.13,6,o,f,.18,0)):a==="skirt"?u.add(Bt(.031,.029,.26,6,e,f,.035,0)):u.add(Bt(.04,.034,.275,6,o,f,.035,0))}if(a==="skirt"){let y=Bt(.082,.125,.15,8,o,0,.2,0);y.scale.z=.8,u.add(y)}let p=Bt(.098,.08,.25,8,n,0,.31,0);if(p.scale.z=.72,u.add(p),r==="jacket"&&u.add(Mt(.06,.24,.02,h,0,.315,.058)),r==="hoodie"){let y=me(.062,n,0,.565,-.062,0);y.scale.set(1.25,.8,1),u.add(y,Mt(.1,.05,.02,n,0,.36,.066))}r==="shirt"&&u.add(Mt(.11,.028,.09,h,0,.548,.012)),u.add(Bt(.032,.036,.04,6,e,0,.555,0));let x=me(.1,e,0,.675,0,2);x.scale.y=1.08,u.add(x),u.add(me(.0155,k.dark,-.037,.672,.092,0),me(.0155,k.dark,.037,.672,.092,0));let w=(y,f,_=t)=>{let C=we(new ga(y,10,6,0,Math.PI*2,0,Math.PI*f),_);return C.position.set(0,.684,-.01),C.rotation.x=-.62,C};if(s==="cap"||s==="beanie"){let y=i||h;if(u.add(w(.106,.56)),s==="cap"){let f=w(.113,.44,y);f.rotation.x=-.2,f.position.y=.692,u.add(f,Mt(.13,.016,.085,y,0,.705,.11))}else{let f=w(.116,.47,y);f.rotation.x=-.4,f.position.y=.698,u.add(f,me(.028,y,0,.812,-.03,0))}}else if(u.add(w(.109,s==="bob"||s==="long"?.58:.53)),s==="long"&&u.add(Mt(.185,.27,.06,t,0,.44,-.082)),s==="bob"&&u.add(Mt(.21,.13,.085,t,0,.585,-.062)),s==="bun"&&u.add(me(.046,t,0,.795,-.035,0)),s==="pony"){u.add(me(.04,t,0,.715,-.118,0));let y=Bt(.028,.014,.15,5,t,0,.555,-.135);u.add(y)}if(c==="headphones"){let y=we(new bs(.108,.012,4,10,Math.PI),k.dark);y.position.set(0,.69,0),u.add(y,Bt(.03,.03,.03,6,k.dark,-.108,.66,0),Bt(.03,.03,.03,6,k.dark,.108,.66,0)),u.children[u.children.length-1].rotation.z=u.children[u.children.length-2].rotation.z=Math.PI/2}if(c==="backpack"&&u.add(Mt(.13,.17,.06,h,0,.35,-.095)),c==="tote"&&u.add(Mt(.03,.11,.1,h,.135,.22,0),Mt(.012,.2,.012,h,.125,.33,0)),c==="scarf"){let y=Bt(.062,.07,.05,8,h,0,.535,0);u.add(y,Mt(.04,.12,.02,h,.03,.42,.062))}u.traverse(y=>{y.receiveShadow=!1}),Pe(u),d.add(u);let g=r!=="tee",m=y=>{let f=new te;return f.position.set(y*.118,.535,0),g?f.add(Bt(.031,.027,.2,6,n,0,-.2,0)):f.add(Bt(.033,.03,.09,6,n,0,-.09,0),Bt(.025,.023,.115,6,e,0,-.2,0)),f.add(me(.03,e,0,-.222,0,0)),f.traverse(_=>{_.receiveShadow=!1}),Pe(f),f.userData.sx=y,f},b=m(-1),E=m(1);d.add(b,E);let S=(y,f)=>{let _=Math.min(1,Math.max(0,(f-.24)/.18)),C=_<.45?0:(_-.45)/.55,R=C*C*(3-2*C);y.rotation.x=-Math.sin(Math.min(1,_/.5)*Math.PI/2)*1.25*(1-R),y.rotation.z=y.userData.sx*(.1+R*2.45)},T=(y,f=y)=>{S(b,y),S(E,f)};return T(.24),d.userData={armL:b,armR:E,arms:T,phase:Math.random()*10},d.scale.setScalar(1.4),d}var mc=null;function Qv(){return mc||(mc=Oa(k.cream),mc.userData.base=.15),mc}function kp(n,t,{green:e=!1}={}){let i=new te,s=new P().subVectors(t,n),r=s.length(),a=s.clone().normalize(),o=new P(-a.z,0,a.x),l=Math.max(6,Math.round(r/.27)),c=Math.atan2(a.x,a.z),h=[],d=[],u=[],p=new te,x=new te,w=new te;i.add(p,x,w);let g=e?[9421984,7909516]:[k.wood,13146734],m=y=>.2+Math.sin(Math.PI*y)*Math.min(.5,r*.05);for(let y=0;y<l;y++){let f=(y+.5)/l,_=n.clone().addScaledVector(s,f),C=Mt(.62,.07,.21,g[y%2],0,0,0);C.position.set(_.x,m(f),_.z),C.rotation.y=c,C.userData={t:f,y:m(f),order:Math.min(y,l-1-y)},C.visible=!1,p.add(C),h.push(C)}for(let y=1;y<l-1;y+=3)for(let f of[-1,1]){let _=(y+.5)/l,C=n.clone().addScaledVector(s,_).addScaledVector(o,f*.33),R=Bt(.03,.035,.5,5,k.woodDark,0,0,0);R.position.set(C.x,m(_)+.25,C.z);let D=new Ss({color:16773577,emissive:k.glow,emissiveIntensity:0,roughness:.6,flatShading:!0}),F=new Xe(new Hn(.1,0),D);F.position.set(C.x,m(_)+.58,C.z),F.castShadow=!1,R.visible=F.visible=!1,R.userData=F.userData={t:_,order:Math.min(y,l-1-y)},R.visible=!0,w.add(R),i.add(F),d.push({bulb:F,mat:D,post:R,t:_+(f>0?.001:0),pos:F.position,on:0})}let b=new te,E=[k.coral,k.yellow,k.mint,k.pink,k.blue],S=Math.round(l*1.4);for(let y of[-1,1])for(let f=0;f<S;f++){let _=.05+.9*(f+.5)/S,C=n.clone().addScaledVector(s,_).addScaledVector(o,y*.33),R=we(new xi(.06,.15,3),E[(f+(y>0?2:0))%5]);R.castShadow=!1,R.scale.z=.3,R.rotation.set(Math.PI,c+Math.PI/2,0),R.position.set(C.x,m(_)+.47-.05*Math.abs(Math.sin(f*1.05)),C.z),b.add(R)}Pe(b),b.visible=!1,i.add(b),Pe(w),w.visible=!1,[.12,.5,.88].forEach(y=>{let f=n.clone().addScaledVector(s,y),_=Bt(.04,.04,m(y)+.4,5,k.woodDark,0,0,0);_.position.set(f.x,(m(y)-.4)/2,f.z),_.userData={t:y,order:Math.round(Math.min(y,1-y)*l)},_.visible=!1,x.add(_),u.push(_)});let T=new te;return[[.05,1],[.95,-1]].forEach(([y,f])=>{let _=n.clone().addScaledVector(s,y).addScaledVector(o,f*.42),C=Bt(.035,.045,.78,6,k.dark,0,0,0);C.position.set(_.x,m(y)+.3,_.z);let R=we(new Hn(.11,0),Qv());R.position.set(_.x,m(y)+.74,_.z),R.castShadow=!1,T.add(C,R)}),Pe(T),i.add(T),i.userData={planks:h,lanterns:d,posts:u,n:l,a:n,b:t,len:r,half:Math.ceil(l/2),yAt:m,gP:p,gO:x,gLP:w,gEnd:T,fest:b,mid:n.clone().lerp(t,.5),baked:!1},i}function zp(){let n=new Gn({uniforms:{t:{value:0},deep:{value:new qt(2913159)},shallow:{value:new qt(6468530)},line:{value:new qt(14873838)},lineAmt:{value:.55},center:{value:new P},isles:{value:Array.from({length:16},()=>new P(0,0,0))}},vertexShader:"varying vec3 wp; void main(){ vec4 w = modelMatrix*vec4(position,1.0); wp = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`
      uniform float t; uniform vec3 deep; uniform vec3 shallow; uniform vec3 line; uniform float lineAmt; uniform vec3 center; uniform vec3 isles[16]; varying vec3 wp;
      void main(){
        vec2 p = wp.xz;
        float n = sin(p.x*0.35 + t*0.25)*cos(p.y*0.3 - t*0.2)*0.5 + 0.5;
        vec3 col = mix(deep, shallow, n*0.55);
        // shallow turquoise halo and a foam line around every island
        float halo = 0.0; float foam = 0.0;
        for(int i=0;i<16;i++){ float r = isles[i].z; if(r>0.0){ float d = distance(p, isles[i].xy); if (d > r*2.05 + 1.0) continue;
          float an = atan(p.y-isles[i].y, p.x-isles[i].x); float w = r*1.28 + 0.12*sin(an*5.0 + t*0.8);
          halo = max(halo, 1.0 - smoothstep(w, w + r*0.75, d));
          float ring = w + 0.22 + 0.07*sin(t*1.3 + float(i));
          foam = max(foam, (1.0 - smoothstep(0.0, 0.07, abs(d - ring))) * 0.8);
          float ring2 = w + 0.62 + 0.1*sin(t*0.9 + float(i)*2.0);
          foam = max(foam, (1.0 - smoothstep(0.0, 0.045, abs(d - ring2))) * 0.35 * step(0.0, sin(an*3.0 + t*0.4 + float(i))));
        } }
        col = mix(col, shallow*1.12 + vec3(0.03,0.08,0.06), halo*0.75);
        // little drifting wave marks
        vec2 q = p*vec2(0.55,1.5) + vec2(t*0.22, 0.0);
        vec2 cell = floor(q); vec2 f = fract(q) - 0.5;
        float h = fract(sin(dot(cell, vec2(12.9898,78.233)))*43758.5453);
        float mark = (1.0 - smoothstep(0.0, 0.05, abs(f.y + 0.12*sin(f.x*6.283)))) * smoothstep(0.42, 0.2, abs(f.x)) * step(0.72, h) * (0.6+0.4*sin(t*1.5 + h*20.0));
        col = mix(col, line, clamp(foam + mark*0.8, 0.0, 1.0) * lineAmt);
        float cn = sin(p.x*0.07 + t*0.05)*sin(p.y*0.09 - t*0.04) + 0.6*sin((p.x+p.y)*0.05 + t*0.03);
        col *= 1.0 - 0.09*smoothstep(0.45, 1.1, cn);
        float v = smoothstep(14.0, 44.0, distance(p, center.xz));
        col = mix(col, deep*0.72, v*0.7);
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`}),t=new Xe(new Ii(400,400),n);return t.rotation.x=-Math.PI/2,t.position.y=0,t}var wu=null;function Hp(n=16766571,t=1.2){if(!wu){let i=document.createElement("canvas");i.width=i.height=128;let s=i.getContext("2d"),r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.25,"rgba(255,255,255,0.55)"),r.addColorStop(.6,"rgba(255,255,255,0.12)"),r.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),wu=new gr(i)}let e=new mr(new _s({map:wu,color:n,transparent:!0,opacity:0,depthWrite:!1,blending:br}));return e.scale.setScalar(t),e}var Eu={};function Gp(n){if(Eu[n])return Eu[n];let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.fillStyle="rgba(40,50,80,.22)",e.beginPath(),e.arc(64,60,50,0,7),e.fill(),e.fillStyle="#fff",e.beginPath(),e.arc(64,56,50,0,7),e.fill(),e.beginPath(),e.moveTo(50,100),e.lineTo(64,124),e.lineTo(78,100),e.fill(),e.lineCap="round",e.lineJoin="round";let i=(a,o,l,c,h,d)=>{e.fillStyle=d,e.beginPath(),e.roundRect?e.roundRect(a,o,l,c,h):e.rect(a,o,l,c),e.fill()},s=(a,o,l,c)=>{e.fillStyle=c,e.beginPath(),e.arc(a,o,l,0,7),e.fill()};if(n==="game")i(28,40,72,36,16,"#8a6cf0"),i(40,53,18,6,2,"#fff"),i(46,47,6,18,2,"#fff"),s(78,52,5,"#ffc94d"),s(88,62,5,"#ff8fb1");else if(n==="study")i(30,34,34,46,4,"#4f8fe8"),i(64,34,34,46,4,"#6aa5f5"),e.strokeStyle="#fff",e.lineWidth=4,[44,54,64].forEach(a=>{e.beginPath(),e.moveTo(38,a),e.lineTo(56,a),e.moveTo(72,a),e.lineTo(90,a),e.stroke()});else if(n==="food")e.fillStyle="#f2705a",e.beginPath(),e.arc(64,54,30,0,Math.PI),e.fill(),i(34,48,60,8,4,"#d6523e"),e.strokeStyle="#9a6238",e.lineWidth=5,e.beginPath(),e.moveTo(52,46),e.lineTo(70,20),e.moveTo(62,46),e.lineTo(84,22),e.stroke();else if(n==="trip")e.fillStyle="#8fd46b",e.beginPath(),e.moveTo(26,80),e.lineTo(52,36),e.lineTo(70,62),e.lineTo(82,46),e.lineTo(102,80),e.fill(),s(86,30,9,"#ffc94d");else if(n==="sport")s(64,56,28,"#ff9a4a"),e.strokeStyle="#7a3d12",e.lineWidth=4,e.beginPath(),e.moveTo(36,56),e.lineTo(92,56),e.moveTo(64,28),e.lineTo(64,84),e.stroke(),e.beginPath(),e.arc(30,56,22,-.9,.9),e.stroke(),e.beginPath(),e.arc(98,56,22,Math.PI-.9,Math.PI+.9),e.stroke();else if(n==="music")e.strokeStyle="#3b3550",e.lineWidth=7,e.beginPath(),e.moveTo(52,74),e.lineTo(52,32),e.lineTo(84,26),e.lineTo(84,68),e.stroke(),s(44,76,11,"#3b3550"),s(76,70,11,"#3b3550");else if(n==="coffee")i(36,40,44,40,8,"#c98b53"),e.strokeStyle="#c98b53",e.lineWidth=7,e.beginPath(),e.arc(82,58,12,-1.2,1.2),e.stroke(),e.strokeStyle="#b9b2a6",e.lineWidth=4,e.beginPath(),e.moveTo(50,32),e.quadraticCurveTo(44,24,52,16),e.moveTo(66,32),e.quadraticCurveTo(60,24,68,16),e.stroke();else if(n==="quiet")s(42,58,7,"#b9c2cc"),s(64,58,7,"#b9c2cc"),s(86,58,7,"#b9c2cc");else if(n==="heart")e.fillStyle="#ff6f91",e.beginPath(),e.moveTo(64,86),e.bezierCurveTo(20,56,36,22,64,42),e.bezierCurveTo(92,22,108,56,64,86),e.fill();else{e.fillStyle="#ffc94d",e.beginPath();for(let a=0;a<10;a++){let o=a*Math.PI/5-Math.PI/2,l=a%2?13:30;e.lineTo(64+Math.cos(o)*l,56+Math.sin(o)*l)}e.fill()}let r=new gr(t);return r.colorSpace=yn,Eu[n]=r,r}function Vp(n){let t=new mr(new _s({map:Gp(n),transparent:!0,depthTest:!1,depthWrite:!1}));return t.renderOrder=10,t.center.set(.5,0),t.userData.kind=n,t}function es(n,t){n.material.map=Gp(t),n.userData.kind=t}function Wp(){let n=we(new xi(.09,.24,5),Fa(k.orange,{emissive:16742954,emissiveIntensity:.9}));n.position.y=.16,n.castShadow=!1;let t=Oe(Bt(.16,.18,.05,7,k.rock),n);t.userData.puff={at:new P(0,.35,0),every:.8,color:14540253};let e=Mt(.3,.06,.06,k.woodDark,0,.03,0);e.rotation.y=.7;let i=Mt(.3,.06,.06,k.woodDark,0,.03,0);return i.rotation.y=-.7,t.add(e,i),t.userData.fire=n,t}function Xp(){let n=new te,t=me(.09,k.white,0,0,0,0);t.scale.set(1,.7,2.2);let e=new te,i=new te,s=Mt(.34,.02,.14,k.white,.17,0,0),r=Mt(.34,.02,.14,k.white,-.17,0,0);return e.add(s),i.add(r),n.add(t,e,i,me(.03,k.orange,0,0,.2,0)),n.userData={wl:e,wr:i},n.traverse(a=>{a.receiveShadow=!1}),n}function qp(){let n=Oe(Mt(.5,.5,.5,16774108),Mt(.52,.1,.52,k.coral,0,.2,0),Mt(.1,.52,.52,k.coral,0,0,0)),t=me(.1,k.coral,0,.56,0,0);return n.add(t),Pe(n)}var Yp={tree:gc,palm:Au,house:Iu,arcade:Gv,library:Vv,stall:Wv,cafe:Xv,lighthouse:qv,ferris:Yv,camp:$v,torii:Zv,court:Jv,stage:Kv},Ar={tree:"Friendship tree",arcade:"Arcade",library:"Library",stall:"Noodle stall",cafe:"Caf\xE9",lighthouse:"Lighthouse",ferris:"Ferris wheel",camp:"Mountain camp",torii:"Shrine gate",court:"Court",stage:"Stage",house:"House"};function Du(n=3){let t=new te;for(let e=0;e<n;e++){let i=Bt(.17-e*.015,.19-e*.015,.05,7,e%2?k.stone:12568525,0,0,0);i.castShadow=!1,i.userData.i=e,t.add(i)}return t}var Qe=null,Ds=null,xc=!1;function Nn(){if(Qe){Qe.state!=="running"&&Qe.resume().catch(()=>{});return}try{let n=window.AudioContext||window.webkitAudioContext;Qe=new n,Ds=Qe.createGain(),Ds.gain.value=.9,Ds.connect(Qe.destination)}catch{Qe=null}}function $p(n){xc=n,Ds&&(Ds.gain.value=n?0:.9)}function Uu(){return xc}function En(n,{type:t="sine",dur:e=.2,vol:i=.3,to:s=null,delay:r=0,attack:a=.005}={}){if(!Qe||xc)return;let o=Qe.currentTime+r,l=Qe.createOscillator(),c=Qe.createGain();l.type=t,l.frequency.setValueAtTime(n,o),s&&l.frequency.exponentialRampToValueAtTime(s,o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i,o+a),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c),c.connect(Ds),l.start(o),l.stop(o+e+.05)}function Ls({dur:n=.2,vol:t=.2,freq:e=1200,q:i=.8,to:s=null,delay:r=0,type:a="bandpass"}={}){if(!Qe||xc)return;let o=Qe.currentTime+r,l=Math.max(1,Math.floor(Qe.sampleRate*n)),c=Qe.createBuffer(1,l,Qe.sampleRate),h=c.getChannelData(0);for(let x=0;x<l;x++)h[x]=Math.random()*2-1;let d=Qe.createBufferSource();d.buffer=c;let u=Qe.createBiquadFilter();u.type=a,u.frequency.setValueAtTime(e,o),s&&u.frequency.exponentialRampToValueAtTime(s,o+n),u.Q.value=i;let p=Qe.createGain();p.gain.setValueAtTime(t,o),p.gain.exponentialRampToValueAtTime(1e-4,o+n),d.connect(u),u.connect(p),p.connect(Ds),d.start(o)}var Nu=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.5,1568,1760],Nt={tap(){En(660,{dur:.07,vol:.2,type:"triangle"})},pop(){En(420,{to:880,dur:.12,vol:.3,type:"triangle"}),En(1320,{dur:.18,vol:.12,delay:.08})},thump(){En(150,{to:60,dur:.22,vol:.5}),Ls({dur:.12,vol:.18,freq:300})},tok(n=0){En(300+n%5*28,{to:180,dur:.07,vol:.32,type:"triangle"}),Ls({dur:.03,vol:.1,freq:2200})},ding(n=0){let t=Nu[Math.min(n,Nu.length-1)];En(t,{dur:.7,vol:.22}),En(t*2,{dur:.4,vol:.07})},chime(){[0,2,4,5,7].forEach((n,t)=>{En(Nu[n],{dur:.6,vol:.18,delay:t*.09})})},splash(){Ls({dur:.5,vol:.3,freq:900,to:300,q:.6}),En(220,{to:90,dur:.3,vol:.25})},whoosh(){Ls({dur:.35,vol:.5,freq:500,to:2600,q:1.2})},shutter(){Ls({dur:.05,vol:.45,freq:3500,q:.5}),Ls({dur:.07,vol:.34,freq:1800,q:.5,delay:.09})},bell(){En(1568,{dur:.9,vol:.2}),En(2093,{dur:.7,vol:.1,delay:.02}),En(1568,{dur:.9,vol:.16,delay:.28})},page(){Ls({dur:.28,vol:.38,freq:2500,to:700,q:.7})},horn(){En(196,{dur:.45,vol:.3,type:"sawtooth",attack:.05}),En(247,{dur:.5,vol:.22,type:"sawtooth",delay:.3,attack:.05})}};var dn=n=>`<svg viewBox="0 0 80 80" preserveAspectRatio="xMidYMid slice">${n}</svg>`,tM=[dn(`<rect width="80" height="80" fill="#b78a5f"/><path d="M0 17h80M0 40h80M0 62h80" stroke="#a67a50" stroke-width="1"/><path d="M0 28h30M46 51h34M10 73h40" stroke="#c39a70" stroke-width="1"/>
<circle cx="5" cy="9" r="20" fill="#f4efe6"/><circle cx="5" cy="9" r="16.5" fill="#d98a4e"/><path d="M-4 6c6-4 9 3 15 0M-2 13c6-4 9 3 14 0" stroke="#f3d79a" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="14" cy="5" r="3.2" fill="#8fae5b"/>
<circle cx="46" cy="45" r="27" fill="#2e3440"/><circle cx="46" cy="45" r="23.5" fill="#e7b25e"/>
<path d="M28 40c5-6 9 3 14-2s8 3 13-1M27 47c5-5 9 3 14-1s9 4 14 0M30 54c5-5 8 3 13-1s8 3 12 0M32 34c4-4 8 2 12-1" stroke="#f8e3a6" stroke-width="2.3" fill="none" stroke-linecap="round"/>
<ellipse cx="57" cy="37" rx="6.5" ry="5.2" fill="#fffaf0" transform="rotate(-20 57 37)"/><circle cx="57" cy="37" r="2.8" fill="#f0a22c"/>
<circle cx="37" cy="56" r="6.5" fill="#c58a6c"/><circle cx="37" cy="56" r="4" fill="none" stroke="#e7b9a0" stroke-width="1.5"/>
<rect x="55" y="48" width="9" height="12" rx="1" fill="#27402f" transform="rotate(18 59 54)"/>
<circle cx="45" cy="30" r="3.4" fill="#fff"/><path d="M43.3 30a1.7 1.7 0 1 1 1.7 1.7" stroke="#e7849a" stroke-width="1.1" fill="none"/>
<circle cx="33" cy="42" r="1.3" fill="#86b15a"/><circle cx="49" cy="50" r="1.3" fill="#86b15a"/><circle cx="41" cy="38" r="1.2" fill="#86b15a"/><circle cx="52" cy="43" r="1.2" fill="#86b15a"/>
<path d="M76 3L53 33M80 9L57 36" stroke="#6b4530" stroke-width="2.4" stroke-linecap="round"/>
<circle cx="13" cy="67" r="8" fill="#e6f0ef" stroke="#fff" stroke-width="1.5"/><circle cx="13" cy="67" r="4.5" fill="#cfe2e2"/>`),dn(`<rect width="80" height="80" fill="#272a45"/><rect y="0" width="80" height="26" fill="#32355a"/>
<circle cx="10" cy="12" r="7" fill="#f2b65a" opacity=".55"/><circle cx="28" cy="7" r="5" fill="#e98a6a" opacity=".5"/><circle cx="47" cy="13" r="8" fill="#f6d27a" opacity=".45"/><circle cx="66" cy="8" r="6" fill="#f2b65a" opacity=".55"/><circle cx="76" cy="20" r="4" fill="#e98a6a" opacity=".45"/><circle cx="20" cy="24" r="3.5" fill="#f6d27a" opacity=".4"/><circle cx="58" cy="26" r="3" fill="#9fd6cf" opacity=".4"/>
<path d="M0 30h80" stroke="#f2b65a" stroke-width="1" opacity=".35"/><rect y="32" width="80" height="14" fill="#3a2f45" opacity=".7"/>
<path d="M-4 80c2-16 8-24 18-28l14 6c2 8 0 16-6 22z" fill="#d8a98a"/><path d="M-6 80c0-8 3-13 8-16l10 16z" fill="#d9775c"/>
<path d="M84 80c-2-16-8-24-18-28l-14 6c-2 8 0 16 6 22z" fill="#f0cdb0"/><path d="M86 80c0-8-3-13-8-16L68 80z" fill="#6f9a8f"/>
<path d="M11 26h22l-3 34a3 3 0 0 1-3 2.700H17a3 3 0 0 1-3-2.700z" fill="#f3e7d2"/><path d="M12.4 34h19.200l-2.2 25a2 2 0 0 1-2 1.800H16.600a2 2 0 0 1-2-1.800z" fill="#cf9f6e"/><rect x="9.5" y="23" width="25" height="4" rx="2" fill="#fff"/><path d="M25 8l-3 46" stroke="#e4604e" stroke-width="2.8" stroke-linecap="round"/>
<circle cx="18" cy="56" r="2" fill="#3a2a22"/><circle cx="23" cy="57.5" r="2" fill="#3a2a22"/><circle cx="27.5" cy="55.5" r="2" fill="#3a2a22"/><circle cx="20.5" cy="52" r="2" fill="#3a2a22"/><circle cx="25.5" cy="51.5" r="2" fill="#3a2a22"/>
<path d="M47 22h22l-3 34a3 3 0 0 1-3 2.700H53a3 3 0 0 1-3-2.700z" fill="#f3e7d2"/><path d="M48.4 30h19.200l-2.2 25a2 2 0 0 1-2 1.800H52.600a2 2 0 0 1-2-1.800z" fill="#9fc48a"/><rect x="45.5" y="19" width="25" height="4" rx="2" fill="#fff"/><path d="M56 5l3 45" stroke="#3f8f86" stroke-width="2.8" stroke-linecap="round"/>
<circle cx="54" cy="52" r="2" fill="#3a2a22"/><circle cx="59" cy="53.5" r="2" fill="#3a2a22"/><circle cx="63.5" cy="51.5" r="2" fill="#3a2a22"/><circle cx="56.5" cy="48" r="2" fill="#3a2a22"/><circle cx="61.5" cy="47.5" r="2" fill="#3a2a22"/>
<path d="M8 58c5-3 16-3 24 1l-1 7c-8-3-16-3-22 0z" fill="#d8a98a"/><path d="M72 54c-5-3-16-3-24 1l1 7c8-3 16-3 22 0z" fill="#f0cdb0"/>`),dn(`<rect width="80" height="80" fill="#e9dcc4"/><rect x="-6" y="52" width="60" height="40" rx="3" fill="#7d9a8c" transform="rotate(-8 20 70)"/>
<circle cx="42" cy="38" r="28" fill="#b98648"/><circle cx="42" cy="38" r="24.5" fill="#d9ae6c"/><circle cx="42" cy="38" r="22" fill="#f3e6c4"/><path d="M22 30h40M21 38h42M22 46h40" stroke="#e3d2a6" stroke-width="1.2"/>
<g fill="#fdf7e8" stroke="#e2d3b3" stroke-width=".8"><circle cx="42" cy="38" r="6.3"/><circle cx="42" cy="24" r="6.3"/><circle cx="54.5" cy="31" r="6.3"/><circle cx="54.5" cy="45" r="6.3"/><circle cx="42" cy="52" r="6.3"/><circle cx="29.5" cy="45" r="6.3"/><circle cx="29.5" cy="31" r="6.3"/></g>
<g stroke="#d8c7a2" stroke-width=".9" fill="none" stroke-linecap="round"><path d="M42 35.500v5M39.5 36.500l5 3M44.5 36.500l-5 3"/><path d="M42 21.500v5M39.5 22.500l5 3M44.5 22.500l-5 3"/><path d="M54.5 28.500v5M52 29.500l5 3M57 29.500l-5 3"/><path d="M54.5 42.500v5M52 43.500l5 3M57 43.500l-5 3"/><path d="M42 49.500v5M39.5 50.500l5 3M44.5 50.500l-5 3"/><path d="M29.5 42.500v5M27 43.500l5 3M32 43.500l-5 3"/><path d="M29.5 28.500v5M27 29.500l5 3M32 29.500l-5 3"/></g>
<circle cx="10" cy="14" r="9" fill="#fff"/><circle cx="10" cy="14" r="6.3" fill="#4a2c1c"/><circle cx="8" cy="12.5" r="1.2" fill="#d9775c"/>
<circle cx="71" cy="70" r="8" fill="#f6f1e6"/><circle cx="71" cy="70" r="5.5" fill="#b9c78a"/>
<path d="M2 78l34-9M4 83l33-10" stroke="#5a3a28" stroke-width="2.2" stroke-linecap="round"/>`)],eM=[dn(`<rect width="80" height="80" fill="#2a283d"/><rect y="50" width="80" height="30" fill="#353049"/><ellipse cx="40" cy="52" rx="38" ry="7" fill="#6fb7c9" opacity=".16"/>
<rect x="6" y="6" width="68" height="40" rx="3" fill="#0f0e17"/><rect x="8.5" y="8.5" width="31" height="35" fill="#7dc0cf"/><rect x="40.5" y="8.5" width="31" height="35" fill="#f0a878"/>
<path d="M8.5 30h31v13.500h-31z" fill="#8fb56c"/><path d="M40.5 30h31v13.500h-31z" fill="#c98f5c"/>
<path d="M20 43.500l3-13.500h3l5 13.500z" fill="#5b6070"/><path d="M53 43.500l4-13.500h3l4 13.500z" fill="#5b6070"/><path d="M24.5 32v2.500M24.8 37v3.5" stroke="#fff" stroke-width=".9"/><path d="M58.5 32v2.500M58.6 37v3.5" stroke="#fff" stroke-width=".9"/>
<rect x="21" y="36" width="7" height="4.5" rx="1.5" fill="#d9584a"/><rect x="55" y="34" width="7" height="4.5" rx="1.5" fill="#4c7fb0"/><circle cx="33" cy="16" r="3.5" fill="#fff4c8"/><circle cx="48" cy="22" r="4" fill="#fbe3a2"/>
<path d="M8.5 30l8-7 6 5 5-4 12 6z" fill="#6a9a78"/><path d="M40.5 30l9-6 7 4 6-5 9 7z" fill="#a66a55"/>
<rect x="10" y="10" width="9" height="4.5" rx="1" fill="#1b1a26" opacity=".7"/><rect x="42" y="10" width="9" height="4.5" rx="1" fill="#1b1a26" opacity=".7"/><path d="M12 12.300h5M44 12.300h5" stroke="#fff" stroke-width="1.2"/>
<rect x="34" y="46" width="12" height="3" fill="#0f0e17"/><rect x="26" y="48.5" width="28" height="2" rx="1" fill="#0f0e17"/>
<g transform="rotate(-10 20 68)"><rect x="3" y="59" width="34" height="18" rx="8" fill="#ece6d8"/><circle cx="12" cy="67" r="4.5" fill="#3b3850"/><circle cx="27.5" cy="64.5" r="1.8" fill="#d9775c"/><circle cx="31" cy="68" r="1.8" fill="#e4b44c"/><circle cx="24" cy="68" r="1.8" fill="#6f9a8f"/><circle cx="27.5" cy="71.5" r="1.8" fill="#5d86b4"/><ellipse cx="11" cy="66" rx="5.5" ry="4" fill="#e3b792"/><ellipse cx="28" cy="74" rx="6" ry="4" fill="#e3b792"/></g>
<g transform="rotate(9 60 68)"><rect x="43" y="59" width="34" height="18" rx="8" fill="#4b4a63"/><circle cx="52" cy="67" r="4.5" fill="#23222f"/><circle cx="67.5" cy="64.5" r="1.8" fill="#d9775c"/><circle cx="71" cy="68" r="1.8" fill="#e4b44c"/><circle cx="64" cy="68" r="1.8" fill="#6f9a8f"/><circle cx="67.5" cy="71.5" r="1.8" fill="#5d86b4"/><ellipse cx="52" cy="74" rx="6" ry="4" fill="#f2cfae"/><ellipse cx="68" cy="66" rx="5.5" ry="4" fill="#f2cfae"/></g>`),dn(`<rect width="80" height="80" fill="#a9794f"/><path d="M0 22h80M0 58h80" stroke="#9a6c44" stroke-width="1"/>
<g transform="rotate(-9 40 36)"><rect x="12" y="8" width="56" height="56" rx="3" fill="#f1e4c6"/><rect x="15" y="11" width="50" height="50" rx="2" fill="none" stroke="#d8c59c" stroke-width="1"/>
<g><rect x="17" y="13" width="9" height="9" fill="#d9775c"/><rect x="27" y="13" width="9" height="9" fill="#f6ecd9"/><rect x="37" y="13" width="9" height="9" fill="#e4b44c"/><rect x="47" y="13" width="9" height="9" fill="#f6ecd9"/><rect x="57" y="13" width="6" height="9" fill="#6f9a8f"/>
<rect x="17" y="23" width="9" height="9" fill="#f6ecd9"/><rect x="57" y="23" width="6" height="9" fill="#f6ecd9"/><rect x="17" y="33" width="9" height="9" fill="#5d86b4"/><rect x="57" y="33" width="6" height="9" fill="#d9775c"/><rect x="17" y="43" width="9" height="9" fill="#f6ecd9"/><rect x="57" y="43" width="6" height="9" fill="#e4b44c"/>
<rect x="17" y="53" width="9" height="6" fill="#6f9a8f"/><rect x="27" y="53" width="9" height="6" fill="#f6ecd9"/><rect x="37" y="53" width="9" height="6" fill="#d9775c"/><rect x="47" y="53" width="9" height="6" fill="#f6ecd9"/><rect x="57" y="53" width="6" height="6" fill="#5d86b4"/></g>
<rect x="30" y="27" width="23" height="22" rx="2" fill="#8fae7c"/><circle cx="41.5" cy="38" r="6" fill="#a9c594"/>
<ellipse cx="22" cy="29.5" rx="3" ry="1.6" fill="#000" opacity=".18"/><circle cx="21.5" cy="26" r="3" fill="#d9584a"/><ellipse cx="42" cy="18.5" rx="3" ry="1.6" fill="#000" opacity=".18"/><circle cx="41.5" cy="15" r="3" fill="#3f6fa5"/><ellipse cx="61" cy="39.5" rx="3" ry="1.6" fill="#000" opacity=".18"/><circle cx="60.5" cy="36" r="3" fill="#e4b44c"/></g>
<rect x="62" y="60" width="8" height="8" rx="1.6" fill="#fff" transform="rotate(14 66 64)"/><circle cx="64.5" cy="62.5" r=".9" fill="#333"/><circle cx="67.5" cy="65.5" r=".9" fill="#333"/><rect x="69" y="67" width="8" height="8" rx="1.6" fill="#fff" transform="rotate(-20 73 71)"/><circle cx="73" cy="71" r=".9" fill="#333"/>
<circle cx="72" cy="12" r="11" fill="#f6f1e6"/><circle cx="72" cy="12" r="8.5" fill="#e9c46a"/><path d="M66 10l5 3-4 3zM72 7l5 2-3 4zM73 14l5 1-3 4z" fill="#f4d98f"/>
<g transform="rotate(-14 20 74)"><rect x="4" y="62" width="13" height="19" rx="1.8" fill="#fff" stroke="#ddd" stroke-width=".5"/><rect x="6" y="64" width="9" height="7" fill="#d9775c"/></g><g transform="rotate(2 26 73)"><rect x="17" y="60" width="13" height="19" rx="1.8" fill="#fff" stroke="#ddd" stroke-width=".5"/><rect x="19" y="62" width="9" height="7" fill="#5d86b4"/></g><g transform="rotate(16 36 74)"><rect x="30" y="61" width="13" height="19" rx="1.8" fill="#fff" stroke="#ddd" stroke-width=".5"/><rect x="32" y="63" width="9" height="7" fill="#e4b44c"/></g>
<path d="M0 80c2-7 10-9 22-6l18 3c4 1 6 3 6 6z" fill="#e3b792"/>`)],nM=[dn(`<rect width="80" height="80" fill="#bfe0e2"/><rect width="80" height="14" fill="#a9d3da"/><g fill="#fff" opacity=".9"><ellipse cx="16" cy="12" rx="10" ry="3.2"/><ellipse cx="24" cy="10" rx="7" ry="3"/><ellipse cx="62" cy="18" rx="9" ry="2.8"/></g>
<rect y="30" width="80" height="30" fill="#4a97a8"/><path d="M0 30h80v3H0z" fill="#7fbcc4"/><path d="M4 40h10M22 45h8M6 52h12M30 38h7" stroke="#cfe8ea" stroke-width="1" stroke-linecap="round"/>
<path d="M38 34c8-8 20-10 42-9v40H38c6-9 6-20 0-31z" fill="#86a96a"/><path d="M44 36c7-6 17-8 36-7v8c-14-2-26-1-36 5z" fill="#9dbd7c"/>
<path d="M60 26l1.8-17h5.400L69 26z" fill="#fbf7ee"/><path d="M60.9 18h7.300l.4 3.800h-8.100z" fill="#d9584a"/><rect x="61.3" y="5.5" width="6.4" height="4" fill="#3b3850"/><rect x="62.5" y="6.3" width="4" height="2.5" fill="#fbe9a8"/><path d="M60.5 5.500h8L64.5 1.500z" fill="#d9584a"/><rect x="69" y="21" width="7" height="5" fill="#fbf7ee"/><path d="M68.5 21h8l-4-3z" fill="#c9684f"/>
<path d="M0 80V64c14-6 26-4 36 0s16 4 24-2 14-9 20-9v27z" fill="#d8c59a"/><path d="M-2 80c10-12 26-13 38-8s22 2 30-5 10-8 14-8v9c-6 1-10 5-16 10z" fill="#7d8089"/><path d="M8 76c6-3 10-3 14-2M30 75c5 1 9 1 13-1M52 70c4-2 6-4 9-6" stroke="#f4efe2" stroke-width="1.3" stroke-linecap="round" fill="none"/>
<path d="M0 62c14-6 26-4 36 0s16 4 24-2 14-9 20-9" stroke="#f1ede2" stroke-width="1.6" fill="none"/><path d="M6 60v4M16 58v4M27 58.500v4M38 62v4M50 63v4M60 59v4M70 54v4" stroke="#f1ede2" stroke-width="1.3"/>
<path d="M14 22l3-2 3 2M24 26l2.5-1.7 2.5 1.7" stroke="#55606a" stroke-width="1" fill="none" stroke-linecap="round"/>`),dn(`<rect width="80" height="80" fill="#f3c9a0"/><rect width="80" height="16" fill="#e9a98a"/><rect y="16" width="80" height="10" fill="#f0b993"/><circle cx="40" cy="40" r="11" fill="#fff3cf"/><circle cx="40" cy="40" r="16" fill="#fff3cf" opacity=".35"/>
<path d="M0 44l12-9 9 6 12-11 10 9 11-8 12 9 14-7v20H0z" fill="#8c96ad"/><path d="M0 50l14-7 12 6 13-8 14 9 12-6 15 7v12H0z" fill="#64758f"/>
<g fill="#fff" opacity=".9"><ellipse cx="10" cy="57" rx="16" ry="5"/><ellipse cx="34" cy="60" rx="18" ry="5.5"/><ellipse cx="60" cy="57" rx="17" ry="5"/><ellipse cx="78" cy="61" rx="12" ry="5"/><ellipse cx="22" cy="63" rx="14" ry="4.5"/><ellipse cx="50" cy="64" rx="16" ry="4.5"/></g>
<path d="M0 66h80v14H0z" fill="#3b4a45"/><path d="M0 66c12-3 20-3 34 0s30 2 46-1v3H0z" fill="#4f6257"/>
<path d="M0 62h80" stroke="#2b2a33" stroke-width="1.8"/><path d="M6 62v12M24 62v12M42 62v12M60 62v12M76 62v12" stroke="#2b2a33" stroke-width="1.8"/><path d="M0 68h80" stroke="#2b2a33" stroke-width="1.2"/>
<circle cx="30" cy="52" r="3.3" fill="#3a2a22"/><path d="M25.5 70v-10.500a4.5 4.5 0 0 1 9 0V70z" fill="#d9775c"/><path d="M26 59l-5-8M34 59l4-9" stroke="#d9775c" stroke-width="2.4" stroke-linecap="round"/>
<circle cx="48" cy="53.5" r="3.2" fill="#5b3a29"/><path d="M44.5 49.500c1-3 6-3 7 0v7h-7z" fill="#5b3a29"/><path d="M43.5 70V61a4.5 4.5 0 0 1 9 0v9z" fill="#e7c36a"/><path d="M44 60l-5-9" stroke="#e7c36a" stroke-width="2.4" stroke-linecap="round"/>`)],Zp={trip:`<rect width="80" height="80" fill="#a9d6dc"/><rect width="80" height="14" fill="#93c9d4"/><circle cx="62" cy="15" r="8" fill="#fff4cf"/><circle cx="62" cy="15" r="12" fill="#fff4cf" opacity=".35"/><g fill="#fff" opacity=".9"><ellipse cx="18" cy="12" rx="11" ry="3.2"/><ellipse cx="27" cy="9.5" rx="7" ry="3"/></g>
<rect y="30" width="80" height="18" fill="#3f93a6"/><path d="M0 30h80v3H0z" fill="#72b7c2"/><path d="M6 38h9M26 41h7M50 37h10M66 42h8" stroke="#d3ecee" stroke-width="1" stroke-linecap="round"/><path d="M0 46c8-3 14 2 22 0s14-3 22 0 14 2 20 0 10-2 16 0v6H0z" fill="#f4f9f6"/>
<rect y="49" width="80" height="31" fill="#ecd9b0"/><path d="M70 49l-8-14h16z" fill="#d9775c"/><path d="M70 49l-3-14h6z" fill="#f6ecd9"/><path d="M70 34v20" stroke="#7a5a3a" stroke-width="1.2"/>`,food:'<rect width="80" height="80" fill="#2b2c48"/><rect y="38" width="80" height="42" fill="#3a3350"/><path d="M0 9c14 7 26 7 40 2s28-5 40 3" stroke="#6b5a48" stroke-width=".8" fill="none"/><g><circle cx="9" cy="14" r="4" fill="#e4604e"/><circle cx="24" cy="16.5" r="4" fill="#f2b65a"/><circle cx="40" cy="14" r="4" fill="#e4604e"/><circle cx="56" cy="11.5" r="4" fill="#f2b65a"/><circle cx="71" cy="12.5" r="4" fill="#e4604e"/></g><rect x="2" y="24" width="30" height="16" fill="#d9775c"/><path d="M2 24h30l-3-5H5z" fill="#f6ecd9"/><path d="M7 29h20M7 33h14" stroke="#f6ecd9" stroke-width="1.6"/><rect x="48" y="22" width="30" height="18" fill="#e4b44c"/><path d="M48 22h30l-3-5H51z" fill="#6f9a8f"/><path d="M53 28h20M53 32h12" stroke="#5a3a28" stroke-width="1.6"/><circle cx="40" cy="30" r="6" fill="#f6d27a" opacity=".35"/>',game:'<rect width="80" height="80" fill="#2a2548"/><rect x="2" y="8" width="22" height="46" rx="2" fill="#3f3870"/><rect x="5" y="12" width="16" height="13" fill="#7fd6c8"/><path d="M5 22l5-5 4 3 3-3 4 5z" fill="#4fa99a"/><circle cx="9" cy="32" r="2" fill="#e4604e"/><circle cx="16" cy="32" r="2" fill="#f2b65a"/><rect x="29" y="4" width="22" height="50" rx="2" fill="#4a3f7c"/><rect x="32" y="8" width="16" height="13" fill="#f2a9c0"/><circle cx="40" cy="14.5" r="3.5" fill="#fff1c2"/><circle cx="36" cy="28" r="2" fill="#7fd6c8"/><circle cx="43" cy="28" r="2" fill="#e4604e"/><rect x="56" y="8" width="22" height="46" rx="2" fill="#3f3870"/><rect x="59" y="12" width="16" height="13" fill="#f6d27a"/><path d="M61 23v-6h4v6M68 23v-9h4v9" fill="#d9775c"/><circle cx="63" cy="32" r="2" fill="#7fd6c8"/><circle cx="70" cy="32" r="2" fill="#f2a9c0"/><path d="M0 3h80" stroke="#f2a9c0" stroke-width="2" opacity=".7"/>',study:'<rect width="80" height="80" fill="#e4d9c2"/><rect x="0" y="2" width="80" height="50" fill="#9a7252"/><g><rect x="2" y="4" width="76" height="13" fill="#6b4a32"/><rect x="2" y="20" width="76" height="13" fill="#6b4a32"/><rect x="2" y="36" width="76" height="13" fill="#6b4a32"/></g><g><rect x="4" y="6" width="4" height="11" fill="#d9775c"/><rect x="9" y="5" width="3" height="12" fill="#f6ecd9"/><rect x="13" y="7" width="5" height="10" fill="#5d86b4"/><rect x="19" y="5" width="3" height="12" fill="#e4b44c"/><rect x="24" y="6" width="4" height="11" fill="#6f9a8f"/><rect x="31" y="5" width="3" height="12" fill="#f6ecd9"/><rect x="35" y="7" width="5" height="10" fill="#d9775c"/><rect x="44" y="5" width="4" height="12" fill="#5d86b4"/><rect x="49" y="6" width="3" height="11" fill="#e4b44c"/><rect x="56" y="5" width="5" height="12" fill="#6f9a8f"/><rect x="62" y="7" width="3" height="10" fill="#f6ecd9"/><rect x="69" y="5" width="4" height="12" fill="#d9775c"/><rect x="5" y="22" width="5" height="11" fill="#e4b44c"/><rect x="11" y="21" width="3" height="12" fill="#6f9a8f"/><rect x="17" y="23" width="4" height="10" fill="#f6ecd9"/><rect x="26" y="21" width="4" height="12" fill="#d9775c"/><rect x="31" y="22" width="5" height="11" fill="#5d86b4"/><rect x="40" y="21" width="3" height="12" fill="#f6ecd9"/><rect x="47" y="23" width="4" height="10" fill="#e4b44c"/><rect x="55" y="21" width="4" height="12" fill="#d9775c"/><rect x="60" y="22" width="3" height="11" fill="#6f9a8f"/><rect x="66" y="21" width="5" height="12" fill="#5d86b4"/><rect x="72" y="23" width="3" height="10" fill="#f6ecd9"/><rect x="6" y="38" width="4" height="11" fill="#5d86b4"/><rect x="64" y="37" width="4" height="12" fill="#e4b44c"/><rect x="70" y="38" width="5" height="11" fill="#d9775c"/></g>',sport:'<rect width="80" height="80" fill="#93c6dc"/><rect width="80" height="18" fill="#7fb8d6"/><g fill="#fff" opacity=".9"><ellipse cx="60" cy="10" rx="12" ry="3.5"/><ellipse cx="68" cy="7.5" rx="7" ry="3"/></g><path d="M0 34h80v14H0z" fill="#6f9a6a"/><g stroke="#55606a" stroke-width=".7" opacity=".7"><path d="M0 22h80M0 28h80M0 34h80"/><path d="M6 20v16M16 20v16M26 20v16M36 20v16M46 20v16M56 20v16M66 20v16M76 20v16"/></g><rect y="44" width="80" height="36" fill="#c9684f"/><path d="M0 50h80" stroke="#f6efe2" stroke-width="1.5"/><path d="M12 44V8" stroke="#4a4a58" stroke-width="2.6"/><rect x="6" y="6" width="18" height="12" fill="#fbfaf5" stroke="#d9d6cc" stroke-width=".8"/><rect x="11.5" y="10" width="7" height="5" fill="none" stroke="#d9584a" stroke-width="1.2"/><ellipse cx="15" cy="19" rx="5" ry="1.6" fill="none" stroke="#e2703a" stroke-width="1.5"/>',music:'<rect width="80" height="80" fill="#231f3d"/><path d="M12 0L-8 52h28z" fill="#e98aa8" opacity=".32"/><path d="M40 0L22 52h36z" fill="#f6d27a" opacity=".3"/><path d="M68 0L60 52h30z" fill="#7fd6c8" opacity=".32"/><circle cx="12" cy="2" r="3.5" fill="#ffd0de"/><circle cx="40" cy="2" r="3.5" fill="#fff1c2"/><circle cx="68" cy="2" r="3.5" fill="#c9f3ec"/><rect y="40" width="80" height="6" fill="#57507a"/><g fill="#15122a"><circle cx="30" cy="27" r="3"/><path d="M26.5 40V33a3.5 3.5 0 0 1 7 0v7z"/><circle cx="50" cy="26" r="3"/><path d="M46.5 40V32a3.5 3.5 0 0 1 7 0v8z"/></g><rect y="46" width="80" height="34" fill="#17142b"/>',coffee:'<rect width="80" height="80" fill="#e6d8c0"/><rect y="0" width="80" height="34" fill="#3f5a4f"/><rect x="6" y="6" width="30" height="22" rx="1.5" fill="#2b2f36"/><path d="M10 11h14M10 15.500h20M10 20h17M10 24h11" stroke="#f6ecd9" stroke-width="1.3" stroke-linecap="round"/><path d="M52 0v8M68 0v5" stroke="#22302a" stroke-width="1"/><path d="M46 15a6 6 0 0 1 12 0z" fill="#e4b44c"/><path d="M62 12a6 6 0 0 1 12 0z" fill="#e4b44c"/><circle cx="52" cy="17" r="5" fill="#f6d27a" opacity=".35"/><circle cx="68" cy="14" r="5" fill="#f6d27a" opacity=".35"/><rect y="34" width="80" height="4" fill="#b98a5e"/><rect x="60" y="24" width="14" height="10" rx="1" fill="#c9c4b8"/><rect x="63" y="20" width="8" height="4" fill="#8a8f98"/><path d="M44 34h8l-1-7h-6z" fill="#c9684f"/><path d="M48 27c-3-4-3-7-1-9M48 27c1-5 3-7 5-7" stroke="#6f9a5a" stroke-width="1.6" fill="none" stroke-linecap="round"/>'},Jp=(n,t,e="trip")=>dn(`${Zp[e]||Zp.trip}
<path d="M4 84L-4 58l8-3 12 22z" fill="${n.arm}"/>
<svg x="-3" y="26" width="52" height="52" viewBox="0 0 40 40">${n.body}</svg><svg x="31" y="23" width="54" height="54" viewBox="0 0 40 40">${t.body}</svg>
<path d="M14.5 60.5c1.5 1.8 4.5 1.8 6 0" stroke="#34314a" stroke-width="1.1" fill="none" stroke-linecap="round"/><path d="M54.5 58.5c1.5 1.9 4.7 1.9 6.2 0" stroke="#34314a" stroke-width="1.1" fill="none" stroke-linecap="round"/>`),iM=[dn(`<rect width="80" height="80" fill="#e7dfcd"/><rect x="4" y="4" width="34" height="30" rx="1.5" fill="#fff"/><rect x="6" y="6" width="30" height="26" fill="#a9d3df"/><path d="M6 24c6-6 10-6 15-2s10 2 15-3v13H6z" fill="#8fb57c"/><path d="M21 6v26M6 19h30" stroke="#fff" stroke-width="1.5"/>
<rect x="46" y="6" width="28" height="8" rx="1" fill="#b98a5e"/><rect x="48" y="2" width="4" height="4" fill="#d9775c"/><rect x="53" y="1" width="3.5" height="5" fill="#5d86b4"/><rect x="57.5" y="2.5" width="4" height="3.5" fill="#e4b44c"/><rect x="63" y="1.5" width="3.5" height="4.5" fill="#6f9a8f"/><rect x="67.5" y="2" width="4" height="4" fill="#d9775c"/>
<rect y="46" width="80" height="34" fill="#c69a6c"/><path d="M0 46h80v2.500H0z" fill="#d6ad80"/>
<path d="M30 20h38a2 2 0 0 1 2 2v26H28V22a2 2 0 0 1 2-2z" fill="#3b3850"/><rect x="30.5" y="22.5" width="37" height="23" fill="#f8f5ee"/><rect x="33" y="25" width="14" height="2.2" fill="#d9775c"/><path d="M33 30h20M33 33.500h17M33 37h19M33 40.500h12" stroke="#b9b4c4" stroke-width="1.3"/><rect x="55" y="29" width="10" height="12" fill="#9fc0d8"/><path d="M56.5 38l2.5-4 2 2.5 1.5-2 1.5 3.500z" fill="#5d86b4"/>
<path d="M22 48h54l4 8H18z" fill="#56536e"/><path d="M26 50h46M25 52.500h48" stroke="#3b3850" stroke-width="1.3"/>
<g transform="rotate(-8 18 66)"><rect x="3" y="56" width="30" height="22" rx="1" fill="#fffdf6"/><path d="M18 56v22" stroke="#e1dccb" stroke-width="1"/><path d="M5.5 61h10M5.5 64.500h9M5.5 68h10M5.5 71.500h7M20.5 61h10M20.5 64.500h8M20.5 68h10" stroke="#aeb7c6" stroke-width="1.1"/><rect x="5.5" y="63.2" width="9" height="2.6" fill="#f4dc72" opacity=".7"/><rect x="20.5" y="66.7" width="10" height="2.6" fill="#f2a9b5" opacity=".7"/></g>
<path d="M36 62l16 12" stroke="#d9775c" stroke-width="2.2" stroke-linecap="round"/>
<circle cx="64" cy="68" r="7" fill="#fff"/><circle cx="64" cy="68" r="5" fill="#8a5a3a"/><path d="M70.5 68h3.5" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
<rect x="50" y="62" width="7" height="7" fill="#f4dc72" transform="rotate(8 53 65)"/>`),dn(`<rect width="80" height="80" fill="#d6c19c"/><path d="M0 30h80M0 62h80" stroke="#c9b28a" stroke-width="1"/>
<g transform="rotate(-6 36 34)"><rect x="4" y="8" width="62" height="46" rx="2" fill="#5d86b4"/><rect x="6" y="9.5" width="29" height="43" fill="#fffdf6"/><rect x="35" y="9.5" width="29" height="43" fill="#fbf8ee"/><path d="M35 9.500v43" stroke="#d7d2c2" stroke-width="1.2"/>
<path d="M9 15h18M9 19h22M9 23h20M9 27h22M9 31h15M9 44h22M9 48h17" stroke="#b3b9c6" stroke-width="1.1"/><rect x="9" y="21.5" width="20" height="3" fill="#f4dc72" opacity=".75"/><rect x="9" y="35" width="22" height="6" fill="#e9eef3"/>
<circle cx="49" cy="22" r="8" fill="none" stroke="#d9775c" stroke-width="1.3"/><path d="M41 22h16M49 14v16M43.5 27.500l11-11" stroke="#8f98a8" stroke-width=".9"/><path d="M39 35h22M39 39h19M39 43h22M39 47h14" stroke="#b3b9c6" stroke-width="1.1"/><rect x="39" y="37.5" width="19" height="3" fill="#bfe0c6" opacity=".8"/></g>
<rect x="60" y="4" width="17" height="25" rx="2" fill="#3b3850" transform="rotate(8 68 16)"/><g transform="rotate(8 68 16)"><rect x="62" y="6" width="13" height="6" rx="1" fill="#c9d8c4"/><g fill="#77748f"><rect x="62" y="14" width="3" height="3"/><rect x="67" y="14" width="3" height="3"/><rect x="72" y="14" width="3" height="3"/><rect x="62" y="19" width="3" height="3"/><rect x="67" y="19" width="3" height="3"/><rect x="62" y="24" width="3" height="3"/><rect x="67" y="24" width="3" height="3"/></g><rect x="72" y="19" width="3" height="8" fill="#d9775c"/></g>
<circle cx="12" cy="68" r="9" fill="#f6f1e6"/><circle cx="12" cy="68" r="6.5" fill="#b98a62"/><circle cx="10" cy="66" r="2" fill="#e9dcc6"/><circle cx="14.5" cy="70" r="1.7" fill="#e9dcc6"/><path d="M12 68L22 54" stroke="#6f9a8f" stroke-width="2" stroke-linecap="round"/>
<rect x="26" y="62" width="22" height="7" rx="3.5" fill="#d9775c"/><rect x="28" y="71" width="16" height="3" rx="1.5" fill="#f4dc72"/><rect x="30" y="76" width="16" height="3" rx="1.5" fill="#f2a9b5"/>
<path d="M84 84L62 62c-3-3-1-8 3-8l9 2 10 12z" fill="#f2cfae"/><path d="M90 78L76 62l6-5 10 12z" fill="#6f9a8f"/><path d="M52 44l16 18" stroke="#34314a" stroke-width="2.2" stroke-linecap="round"/><path d="M52 44l1.2 3.8 2.2-2z" fill="#34314a"/>`)],sM=[dn(`<rect width="80" height="80" fill="#8ec3dc"/><rect width="80" height="30" fill="#79b5d4"/><circle cx="12" cy="12" r="7" fill="#fff6d6"/><circle cx="12" cy="12" r="12" fill="#fff6d6" opacity=".3"/><g fill="#fff" opacity=".9"><ellipse cx="56" cy="62" rx="14" ry="4"/><ellipse cx="68" cy="59" rx="9" ry="3.5"/><ellipse cx="20" cy="46" rx="10" ry="3"/></g>
<path d="M0 80V70c5-5 9-5 13 0s9 3 12-2v12zM80 80V66c-6-4-10-2-13 3s-7 4-9 1v10z" fill="#5f8f6a"/>
<path d="M60 80V40" stroke="#4a4a58" stroke-width="5"/><path d="M60 42L48 30" stroke="#4a4a58" stroke-width="4"/>
<path d="M22 8l46 5-3 30-44-7z" fill="#fbfaf5" stroke="#d9d6cc" stroke-width="1"/><path d="M36 21l17 2-1.5 13-16.5-2.500z" fill="none" stroke="#d9584a" stroke-width="1.8"/>
<ellipse cx="43" cy="41" rx="13" ry="4.2" fill="none" stroke="#e2703a" stroke-width="2.4"/><path d="M31 42l4 17M36 44.500l2.5 15M43 45.200v15M50 44.500l-2.5 15M55 42l-4 17M35 59c5 2 11 2 16 0M32.5 49c7 3 14 3 21 0M34 54c6 2.5 12 2.5 18 0" stroke="#fff" stroke-width="1" fill="none" opacity=".95"/>
<circle cx="24" cy="26" r="9.5" fill="#e0843f"/><path d="M14.5 26h19M24 16.500v19M17.5 19c4 4 4 10 0 14M30.5 19c-4 4-4 10 0 14" stroke="#7a3d12" stroke-width="1.1" fill="none"/>`),dn(`<rect width="80" height="80" fill="#c5674e"/><g fill="#b85a43"><circle cx="10" cy="14" r="1"/><circle cx="30" cy="8" r="1"/><circle cx="52" cy="18" r="1"/><circle cx="70" cy="10" r="1"/><circle cx="20" cy="40" r="1"/><circle cx="62" cy="44" r="1"/><circle cx="8" cy="66" r="1"/><circle cx="44" cy="70" r="1"/><circle cx="74" cy="72" r="1"/></g>
<path d="M27 0v80M54 0v80" stroke="#f6efe2" stroke-width="2.6"/><text x="40.5" y="20" font-family="Arial,sans-serif" font-weight="700" font-size="15" fill="#f6efe2" text-anchor="middle">4</text>
<g><path d="M6 44c0-7 3-10 6-10s6 3 6 10v20c0 5-2 8-6 8s-6-3-6-8z" fill="#fbfaf5"/><path d="M7 42c1-5 3-7 5-7s4 2 5 7z" fill="#5d86b4"/><path d="M8.5 47h7M8.5 51h7M8.5 55h7" stroke="#5d86b4" stroke-width="1.2"/><path d="M7 62h10v3c0 4-2 6-5 6s-5-2-5-6z" fill="#dfe5ea"/>
<path d="M21 46c0-7 3-10 6-10s6 3 6 10v20c0 5-2 8-6 8s-6-3-6-8z" fill="#fbfaf5" transform="translate(-1 -3)"/><g transform="translate(-1 -3)"><path d="M22 44c1-5 3-7 5-7s4 2 5 7z" fill="#5d86b4"/><path d="M23.5 49h7M23.5 53h7M23.5 57h7" stroke="#5d86b4" stroke-width="1.2"/><path d="M22 64h10v3c0 4-2 6-5 6s-5-2-5-6z" fill="#dfe5ea"/></g></g>
<g transform="rotate(180 60 46)"><path d="M47 36c0-7 3-10 6-10s6 3 6 10v20c0 5-2 8-6 8s-6-3-6-8z" fill="#3b3850"/><path d="M48 34c1-5 3-7 5-7s4 2 5 7z" fill="#d9775c"/><path d="M49.5 39h7M49.5 43h7M49.5 47h7" stroke="#f6efe2" stroke-width="1.2"/><path d="M48 54h10v3c0 4-2 6-5 6s-5-2-5-6z" fill="#55526e"/>
<path d="M62 38c0-7 3-10 6-10s6 3 6 10v20c0 5-2 8-6 8s-6-3-6-8z" fill="#3b3850"/><path d="M63 36c1-5 3-7 5-7s4 2 5 7z" fill="#d9775c"/><path d="M64.5 41h7M64.5 45h7M64.5 49h7" stroke="#f6efe2" stroke-width="1.2"/><path d="M63 56h10v3c0 4-2 6-5 6s-5-2-5-6z" fill="#55526e"/></g>
<rect x="36" y="46" width="9" height="20" rx="4" fill="#9fd0d8" transform="rotate(28 40 56)"/><rect x="38" y="44" width="5" height="4" rx="1" fill="#3f8fa3" transform="rotate(28 40 56)"/>`)],rM=[dn(`<rect width="80" height="80" fill="#221e3b"/><path d="M14 0L-6 50h26z" fill="#e98aa8" opacity=".3"/><path d="M40 0L24 52h32z" fill="#f6d27a" opacity=".3"/><path d="M66 0L60 50h28z" fill="#7fd6c8" opacity=".3"/><circle cx="14" cy="2" r="3.5" fill="#ffd0de"/><circle cx="40" cy="2" r="3.5" fill="#fff1c2"/><circle cx="66" cy="2" r="3.5" fill="#c9f3ec"/>
<rect y="46" width="80" height="8" fill="#3a3358"/><rect y="44" width="80" height="3" fill="#57507a"/>
<g fill="#15122a"><circle cx="24" cy="30" r="3"/><path d="M20.5 46V37a3.5 3.5 0 0 1 7 0v9z"/><path d="M27 38l6-3" stroke="#15122a" stroke-width="2" stroke-linecap="round"/><circle cx="41" cy="28" r="3"/><path d="M37.5 46V35a3.5 3.5 0 0 1 7 0v11z"/><path d="M41 24v-8" stroke="#15122a" stroke-width="1.2"/><circle cx="58" cy="31" r="3"/><path d="M54.5 46V38a3.5 3.5 0 0 1 7 0v8z"/></g>
<path d="M28 41l8-7" stroke="#c98b53" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="27.5" cy="41.5" rx="3.2" ry="2.6" fill="#c98b53"/><circle cx="64" cy="40" r="4.5" fill="#4a4368"/><circle cx="52" cy="41" r="3.5" fill="#4a4368"/>
<g fill="#0f0d1d"><circle cx="8" cy="66" r="7"/><circle cx="24" cy="70" r="8"/><circle cx="42" cy="68" r="7.5"/><circle cx="59" cy="71" r="8"/><circle cx="75" cy="67" r="7"/><rect y="70" width="80" height="12"/>
<path d="M14 66l-2-16 3-1 3 16zM50 64l3-17 3 1-2 17zM68 62l-1-13 3-.5 2 13z"/><path d="M30 68l1-20h6l1 20z"/></g>
<rect x="29.5" y="40" width="9" height="15" rx="1.5" fill="#0f0d1d"/><rect x="30.7" y="41.5" width="6.6" height="12" rx=".8" fill="#4a4570"/><path d="M31.5 49.500h5v3h-5z" fill="#3a3358"/><circle cx="34" cy="46" r="1.5" fill="#fff1c2"/><path d="M32 41.500l-1 8M35.8 41.500l1.2 8" stroke="#f6d27a" stroke-width=".7" opacity=".7"/>`),dn(`<rect width="80" height="80" fill="#d8c7ac"/><rect y="56" width="80" height="24" fill="#9a7252"/><path d="M0 56h80v2H0z" fill="#b08862"/><path d="M0 68h80M20 56v12M48 68v12M66 56v12" stroke="#8a6446" stroke-width=".8"/>
<rect x="6" y="6" width="20" height="26" fill="#3b3850"/><circle cx="16" cy="17" r="6" fill="#d9775c"/><circle cx="16" cy="17" r="2" fill="#3b3850"/><path d="M9 27h14M11 29.500h10" stroke="#f6ecd9" stroke-width="1.2"/>
<path d="M0 8c12 6 24 6 38 2s28-4 42 2" stroke="#6b5a48" stroke-width=".7" fill="none"/><g fill="#fbe6a0"><circle cx="8" cy="11.5" r="1.8"/><circle cx="22" cy="13.5" r="1.8"/><circle cx="36" cy="11.5" r="1.8"/><circle cx="50" cy="8.5" r="1.8"/><circle cx="64" cy="8.5" r="1.8"/><circle cx="76" cy="11" r="1.8"/></g>
<rect x="4" y="40" width="26" height="26" rx="2" fill="#2f2c3f"/><rect x="6.5" y="46" width="21" height="17.5" rx="1" fill="#55506b"/><circle cx="17" cy="55" r="6.5" fill="#3b3850"/><circle cx="17" cy="55" r="2.5" fill="#2a2838"/><circle cx="9" cy="43" r="1.2" fill="#e4b44c"/><circle cx="13" cy="43" r="1.2" fill="#f6ecd9"/><circle cx="17" cy="43" r="1.2" fill="#f6ecd9"/><circle cx="26" cy="43" r="1" fill="#d9584a"/>
<g transform="rotate(14 52 44)"><rect x="49.5" y="4" width="5" height="34" fill="#5a3a28"/><rect x="48" y="0" width="8" height="8" rx="1.5" fill="#3a2a22"/><circle cx="52" cy="46" r="10" fill="#c98b53"/><circle cx="52" cy="59" r="13" fill="#c98b53"/><circle cx="52" cy="46" r="8.5" fill="#d9a066"/><circle cx="52" cy="59" r="11.5" fill="#d9a066"/><circle cx="52" cy="52" r="4.2" fill="#3a2a22"/><rect x="47" y="63" width="10" height="2.5" rx="1" fill="#3a2a22"/><path d="M50.5 2v62M52 2v62M53.5 2v62" stroke="#f1ead8" stroke-width=".45"/></g>
<path d="M30 60c8 6 10 12 20 12" stroke="#2f2c3f" stroke-width="1.3" fill="none"/>
<path d="M70 78V44" stroke="#4a4a58" stroke-width="1.8"/><path d="M64 78l6-8 6 8" stroke="#4a4a58" stroke-width="1.8" fill="none"/><rect x="62" y="30" width="16" height="15" fill="#fffdf6" transform="rotate(-6 70 37)"/><path d="M64 34h12M64 37h12M64 40h12" stroke="#8f98a8" stroke-width=".7" transform="rotate(-6 70 37)"/><circle cx="67" cy="36.5" r="1" fill="#34314a"/><circle cx="72" cy="39" r="1" fill="#34314a"/>`)],aM=[dn(`<rect width="80" height="80" fill="#eee8dd"/><path d="M-4 20c14-6 20 8 34 2s22-12 54-4M-4 60c18-8 30 6 46-2s24-4 42 2" stroke="#ddd5c6" stroke-width="1" fill="none"/>
<circle cx="29" cy="33" r="23" fill="#fff" stroke="#e3dccd" stroke-width="1"/><circle cx="29" cy="33" r="16" fill="#fbf8f1" stroke="#e3dccd" stroke-width="1"/><circle cx="29" cy="33" r="13.5" fill="#b47c50"/>
<path d="M29 43c-7-5-10-9-8-13 1.5-3 6-3 8 .5 2-3.5 6.5-3.5 8-.5 2 4-1 8-8 13z" fill="#f6ead8"/><path d="M29 40c-4-3-6-6-5-8.5 1-2 3.8-1.8 5 .5 1.2-2.3 4-2.5 5-.5 1 2.5-1 5.5-5 8.500z" fill="#c9966a"/><path d="M29 37.500c-2-1.5-3-3-2.5-4.3.5-1 2-1 2.5.3.5-1.3 2-1.3 2.5-.3.5 1.3-.5 2.8-2.5 4.300z" fill="#f6ead8"/>
<path d="M45 22c5-3 10 0 10 5" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M8 54l14-10" stroke="#c9c4b8" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="6.5" cy="55" rx="3.5" ry="2.5" fill="#c9c4b8" transform="rotate(-35 6.5 55)"/>
<circle cx="60" cy="60" r="17" fill="#fff" stroke="#e3dccd" stroke-width="1"/><path d="M50 68l22-6-16-14z" fill="#f3d9a4"/><path d="M50 68l22-6-1.5-3.5-21 6z" fill="#fbf4e4"/><path d="M52.5 62l17-5-1.2-2.8-16.5 5z" fill="#e7b9a0"/><path d="M54 56.500l12-3.8-10-4.700z" fill="#fbf4e4"/><circle cx="59" cy="52" r="3" fill="#d9584a"/><path d="M59 49.500l1.5-2" stroke="#6f9a5a" stroke-width="1.2" stroke-linecap="round"/>
<path d="M70 70l8 8" stroke="#c9c4b8" stroke-width="2" stroke-linecap="round"/><path d="M66 72l3-3M68 74l3-3" stroke="#c9c4b8" stroke-width="1.2" stroke-linecap="round"/>
<circle cx="74" cy="6" r="13" fill="#fff" stroke="#e3dccd" stroke-width="1"/><circle cx="74" cy="6" r="9" fill="#8a5a3a"/>`),dn(`<rect width="80" height="80" fill="#3f5a4f"/><rect x="5" y="4" width="70" height="46" fill="#bfe0e6"/><rect x="5" y="30" width="70" height="20" fill="#d8cdb8"/>
<rect x="9" y="16" width="14" height="34" fill="#e7b9a0"/><rect x="24" y="10" width="13" height="40" fill="#f6ecd9"/><rect x="43" y="14" width="15" height="36" fill="#9fc0c8"/><rect x="59" y="20" width="14" height="30" fill="#e9c98a"/>
<g fill="#fff" opacity=".8"><rect x="11.5" y="20" width="3.5" height="4"/><rect x="17" y="20" width="3.5" height="4"/><rect x="11.5" y="28" width="3.5" height="4"/><rect x="17" y="28" width="3.5" height="4"/><rect x="26.5" y="14" width="3" height="4"/><rect x="31.5" y="14" width="3" height="4"/><rect x="26.5" y="22" width="3" height="4"/><rect x="31.5" y="22" width="3" height="4"/><rect x="46" y="18" width="3.5" height="4"/><rect x="52" y="18" width="3.5" height="4"/><rect x="46" y="26" width="3.5" height="4"/><rect x="52" y="26" width="3.5" height="4"/><rect x="62" y="24" width="3" height="4"/><rect x="67.5" y="24" width="3" height="4"/></g>
<rect x="9" y="38" width="14" height="5" fill="#d9775c"/><rect x="43" y="40" width="15" height="4" fill="#6f9a8f"/><circle cx="40" cy="36" r="7" fill="#7fa86a"/><circle cx="36" cy="40" r="5" fill="#8fb57c"/><path d="M40 42v8" stroke="#6b4a32" stroke-width="1.8"/>
<path d="M40 4v46M5 4h70v46H5z" stroke="#2c4038" stroke-width="2.6" fill="none"/>
<path d="M22 0v8" stroke="#22302a" stroke-width="1"/><path d="M16 14a6 6 0 0 1 12 0z" fill="#e4b44c"/><path d="M60 0v6" stroke="#22302a" stroke-width="1"/><path d="M54 12a6 6 0 0 1 12 0z" fill="#e4b44c"/>
<rect y="54" width="80" height="26" fill="#b98a5e"/><rect y="52" width="80" height="3.5" fill="#caa074"/>
<ellipse cx="24" cy="70" rx="12" ry="3.5" fill="#fff"/><path d="M15 56h18v8a7 7 0 0 1-7 7h-4a7 7 0 0 1-7-7z" fill="#fff"/><ellipse cx="24" cy="56.5" rx="9" ry="2.3" fill="#a8744a"/><path d="M33 59h3a3.5 3.5 0 0 1 0 7h-3" stroke="#fff" stroke-width="2.2" fill="none"/>
<ellipse cx="52" cy="72" rx="12" ry="3.5" fill="#fff"/><path d="M43 58h18v8a7 7 0 0 1-7 7h-4a7 7 0 0 1-7-7z" fill="#f2cdb9"/><ellipse cx="52" cy="58.5" rx="9" ry="2.3" fill="#8fae6c"/><path d="M43 61h-3a3.5 3.5 0 0 0 0 7h3" stroke="#f2cdb9" stroke-width="2.2" fill="none"/>
<path d="M21 51c-2-3 2-4 0-7M27 51c-2-3 2-4 0-7M50 53c-2-3 2-4 0-7" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".75"/>
<path d="M69 54h8l-1 10h-6z" fill="#c9684f"/><path d="M73 54c-5-6-6-11-3-13M73 54c0-7 2-11 5-12M73 54c4-5 7-6 9-5" stroke="#5f8f5a" stroke-width="2" fill="none" stroke-linecap="round"/>`)],Ba={food:tM,game:eM,trip:nM,study:iM,sport:sM,music:rM,coffee:aM};var Et=n=>document.querySelector(n),re=Et("#app"),Mi=Et("#scene"),ju=Et("#labels"),Ha=Et("#fx"),Ft=k,Ni=n=>"#"+new qt(n).getHexString(),ai=new uc({canvas:Mi,antialias:!0,powerPreference:"high-performance"});ai.setPixelRatio(Math.min(window.devicePixelRatio||1,2));ai.shadowMap.enabled=!0;ai.shadowMap.type=Es;ai.toneMapping=Wn;var On=new ta;On.background=new qt(2383730);var si=new ws(-1,1,1,-1,.1,400),Pr=42*Math.PI/180,oM=new P(Math.cos(Pr)/Math.SQRT2,Math.sin(Pr),Math.cos(Pr)/Math.SQRT2),Bs=new P(1,0,-1).normalize(),Fi=new P(-1,0,-1).normalize(),Ga=(n,t,e=0)=>new P().addScaledVector(Bs,n).addScaledVector(Fi,t).setY(e),ks={x:0,y:1.3,zoom:24},se={...ks},He=1,Ae=1,vc=new va(15003376,15520934,1.7);On.add(vc);var sn=new ba(16772303,2.55);sn.castShadow=!0;sn.shadow.autoUpdate=!1;sn.shadow.mapSize.set(2048,2048);sn.shadow.bias=-4e-4;sn.shadow.normalBias=.03;On.add(sn,sn.target);var lM=new P(-7,12,9).normalize(),Xa=zp();On.add(Xa);var Pc=new Xe(new Ii(400,400),new xa({opacity:.16}));Pc.rotation.x=-Math.PI/2;Pc.position.y=.02;Pc.receiveShadow=!0;On.add(Pc);function Lc(){He=re.clientWidth||window.innerWidth||1,Ae=re.clientHeight||window.innerHeight||1,ai.setSize(He,Ae,!1)}new ResizeObserver(()=>{Lc(),typeof Ic<"u"&&Ic&&!Nr&&Ka()}).observe(re);Lc();function td(){return Math.max(se.zoom,11.5/(He/Ae)*(se.zoom/25))}function ed(){let n=td(),t=He/Ae;si.top=n/2,si.bottom=-n/2,si.left=-n*t/2,si.right=n*t/2;let e=Ga(se.x,se.y);si.position.copy(e).addScaledVector(oM,90),si.lookAt(e),si.updateProjectionMatrix(),si.updateMatrixWorld(),sn.target.position.copy(e),sn.position.copy(e).addScaledVector(lM,60);let i=Math.min(46,Math.max(18,n*.95)),s=sn.shadow.camera;s.left=-i,s.right=i,s.top=i,s.bottom=-i,s.near=1,s.far=160,s.updateProjectionMatrix(),Xa.material.uniforms.center.value.copy(e)}var ls=n=>{let t=n.clone().project(si);return{x:(t.x*.5+.5)*He,y:(-t.y*.5+.5)*Ae}},Kp={day:{sun:16772303,sunI:2.55,sky:15003376,ground:15520934,hemiI:1.7,deep:2913159,shallow:6468530,line:14873838,lineAmt:.55,glow:0},dusk:{sun:16752756,sunI:2.1,sky:12034798,ground:16100744,hemiI:1.4,deep:3689605,shallow:8159165,line:16767432,lineAmt:.45,glow:.85},night:{sun:10335487,sunI:1.15,sky:5597124,ground:3556487,hemiI:1.45,deep:1253710,shallow:2243974,line:10469631,lineAmt:.3,glow:1},dawn:{sun:16760970,sunI:2.2,sky:16767431,ground:15910810,hemiI:1.45,deep:3898771,shallow:9226431,line:16773852,lineAmt:.6,glow:.2}},bc={glow:0,name:"day"},cM=new qt,hM=new qt;function Qp(n,t,e){let i=Kp[n],s=Kp[t],r=(l,c)=>l+(c-l)*e,a=(l,c)=>cM.set(l).lerp(hM.set(c),e);sn.color.copy(a(i.sun,s.sun)),sn.intensity=r(i.sunI,s.sunI),vc.color.copy(a(i.sky,s.sky)),vc.groundColor.copy(a(i.ground,s.ground)),vc.intensity=r(i.hemiI,s.hemiI);let o=Xa.material.uniforms;o.deep.value.copy(a(i.deep,s.deep)),o.shallow.value.copy(a(i.shallow,s.shallow)),o.line.value.copy(a(i.line,s.line)),o.lineAmt.value=r(i.lineAmt,s.lineAmt),On.background.copy(o.deep.value).multiplyScalar(.7),bc.glow=r(i.glow,s.glow)}function an(n,t=0){let e=bc.name;return bc.name=n,t?Se(t,i=>Qp(e,n,i),_e.inOut):(Qp(n,n,1),Promise.resolve())}var _e={lin:n=>n,inOut:n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,out:n=>1-Math.pow(1-n,3),in:n=>n*n,back:n=>1+2.70158*Math.pow(n-1,3)+1.70158*Math.pow(n-1,2),elastic:n=>n===0?0:n===1?1:Math.pow(2,-10*n)*Math.sin((n*10-.75)*(2*Math.PI)/3)+1},ka=new Set,Tn=0;function Se(n,t,e=_e.inOut){let i=Tn;return new Promise(s=>{t(e(0)),ka.add({t:0,dur:Math.max(1e-4,n),fn:t,e,res:s,my:i})})}var wt=n=>Se(n,()=>{},_e.lin);function uM(n){for(let t of ka){if(t.my!==Tn){ka.delete(t);continue}t.t+=n;let e=Math.min(1,t.t/t.dur);t.fn(t.e(e)),e>=1&&(ka.delete(t),t.res())}}var Ou=0,Us=null;function qe(n,t=1.1){let e={...se},i={...e,...n},s=++Ou;return Se(t,r=>{s===Ou&&(se.x=e.x+(i.x-e.x)*r,se.y=e.y+(i.y-e.y)*r,se.zoom=e.zoom+(i.zoom-e.zoom)*r)},_e.inOut)}function cs(n,t=.7,e=1){return n.visible=!0,Se(t,i=>{let s=Math.max(.001,i)*e;n.scale.set(s,s*(1+.25*Math.sin(Math.min(1,i)*Math.PI)),s)},_e.elastic).then(()=>n.scale.setScalar(e))}var ss=[15912878,15252372,13869175,16177599],qa={you:{style:"short",top:"jacket",accent:16182489,pants:5003896},mei:{style:"long",top:"tee",bottom:"skirt",pants:4867160,acc:"tote",accent:16182489},jay:{style:"short",top:"hoodie",pants:3816004,acc:"headphones"},ken:{style:"short",top:"shirt",accent:16381420,pants:12034943,acc:"backpack"},lin:{style:"bob",top:"jacket",accent:16182489,pants:3092800},bo:{style:"short",top:"tee",bottom:"shorts",pants:3092800},sam:{style:"beanie",top:"jacket",accent:3360106,pants:7035722,acc:"backpack"},yu:{style:"pony",top:"hoodie",pants:3092800},tina:{style:"bun",top:"tee",bottom:"shorts",pants:5003896,acc:"tote",accent:6129332},leo:{style:"cap",top:"tee",bottom:"shorts",pants:9080728,accent:14988364},nina:{style:"bob",top:"shirt",accent:16381420,bottom:"skirt",pants:7031354},ann:{style:"long",top:"tee",pants:5003896}},dM=()=>[{id:"mei",name:"Mei",tag:"food & trips",act:"food",sx:-3.3,sy:7.6,r:2.35,shirt:Ft.pink,hair:5978665,things:["tree","lighthouse","cafe"],queue:["stall","ferris"],lit:!0,swaps:86,treeLv:3,fruit:Ft.pink},{id:"jay",name:"Jay",tag:"game buddy",act:"game",sx:3.4,sy:8.8,r:2.2,shirt:Ft.orange,hair:2829114,things:["tree","cafe"],queue:["arcade","court"],ask:!0,lit:!1,swaps:31,treeLv:2,fruit:Ft.orange},{id:"ken",name:"Ken",tag:"study buddy",act:"study",sx:-3.8,sy:-6.2,r:2.25,shirt:Ft.mint,hair:3811874,things:["tree","library","stall"],queue:["cafe","torii"],lit:!0,swaps:64,treeLv:3,fruit:Ft.yellow},{id:"lin",name:"Lin",tag:"concerts & coffee",act:"music",sx:3.9,sy:-7.8,r:2.1,shirt:Ft.blue,hair:7035466,things:["tree","stage","cafe"],queue:["camp"],lit:!1,swaps:40,treeLv:2,fruit:Ft.pink},{id:"bo",name:"Bo",tag:"basketball",act:"sport",sx:-10.4,sy:1.2,r:1.9,shirt:Ft.red,hair:2236962,things:["tree","court"],queue:["stall"],lit:!1,swaps:22,treeLv:2,fruit:Ft.orange},{id:"sam",name:"Sam",tag:"road trips",act:"trip",sx:10.4,sy:.4,r:2,shirt:Ft.yellow,hair:8014378,things:["tree","camp","torii"],queue:["lighthouse"],lit:!0,swaps:58,treeLv:3,fruit:Ft.pink},{id:"yu",name:"Yu",tag:"band mate",act:"music",sx:-12,sy:8.6,r:1.9,shirt:Ft.purple,hair:3878746,things:["tree","stage"],queue:["cafe"],lit:!1,swaps:17,treeLv:1,fruit:Ft.yellow},{id:"tina",name:"Tina",tag:"travel pal",act:"trip",sx:11.6,sy:-7.6,r:2,shirt:16052196,hair:9067066,things:["tree","ferris","lighthouse"],queue:["torii"],lit:!0,swaps:49,treeLv:3,fruit:Ft.orange},{id:"leo",name:"Leo",tag:"new last month",act:"sport",sx:12,sy:9.4,r:1.75,shirt:Ft.navy,hair:4864554,things:["tree"],queue:["court"],lit:!1,swaps:6,treeLv:0,fruit:Ft.pink},{id:"nina",name:"Nina",tag:"coffee runs",act:"coffee",sx:-12,sy:-6.6,r:1.9,shirt:5214090,hair:3092271,things:["tree","cafe"],queue:["stall"],lit:!1,swaps:19,treeLv:2,fruit:Ft.pink}],je=He/Ae<.8,fM={mei:[-6.1,6.7],jay:[5.9,4.9],bo:[-6.5,-1],tina:[6,-3.2],ken:[-6.1,-8],sam:[.5,11],yu:[-4.9,14.8],lin:[5.6,-10.9],leo:[5.7,12.6],nina:[-4.6,-14.9]},Sc=je?[.5,-11.2]:[.4,-14.4],pM=()=>{let n=dM();return je&&n.forEach(t=>{[t.sx,t.sy]=fM[t.id]}),n},nd=()=>{let n=He/Ae;return n>=.8?36:Math.min(66,Math.max(18.6/n,23.9/Math.max(.3,(Ae-345)/Ae)))},Di=()=>{let n=nd();return{x:-.35,y:He/Ae<.8?-.8+37.5*n/Ae/Math.sin(Pr):1.2,zoom:n}};je&&(Object.assign(ks,Di()),Object.assign(se,ks),re.classList.add("port"));var mM=()=>({id:"ann",name:"Ann",tag:"new friend",act:"star",sx:Sc[0],sy:Sc[1],r:1.9,shirt:Ft.yellow,hair:4861730,things:[],queue:["stall","court"],lit:!1,isNew:!0,swaps:0,treeLv:0,fruit:Ft.pink}),Bu=[[-.42,.34],[.42,.38],[-.52,-.2],[.54,-.24],[.02,.62]],Oi=.86,id={stall:"food",cafe:"coffee",arcade:"game",library:"study",lighthouse:"trip",ferris:"trip",camp:"trip",torii:"trip",court:"sport",stage:"music",tree:"star"},nn=null,ze=[],Jt=null,Yn=[],Va=[],sd=[],Ye={photos:412};function wc(n){n.traverse(t=>{let e=t.material;e&&e.userData&&e.userData.glow&&!Va.includes(e)&&Va.push(e)})}function rd(n){let t=n*9301+49297;return()=>(t=(t*9301+49297)%233280,t/233280)}function am(n,t){let e=new te;e.position.copy(Ga(n.sx,n.sy));let i=Dp(n.r,t);return e.add(i),n.g=e,n.terr=i,n.props=new te,e.add(n.props),n.slot=0,n.dev=1,n.pos=e.position,n.thingObjs=[],nn.add(e),e}function Ui(n,t,e,i){return new P().addScaledVector(Bs,t*n.r).addScaledVector(Fi,e*n.r).setY(i)}function om(n,t){n.dev=t;let e=n.terr.userData,i=Math.max(.001,t);e.grass.scale.set(i,Math.max(.001,t),i),e.grass.visible=t>.01;let s=.62+.38*t;e.sand.scale.set(s,1,s),e.sandRim.scale.set(s,1,s)}function Dc(n,t,{hidden:e=!1,lvl:i}={}){let s=Yp[t],r=t==="tree"?s(i??n.treeLv??2,n.fruit):s();r.userData.tick||Pe(r);let o=Bu[n.slot%Bu.length];return n.slot++,r.position.copy(Ui(n,o[0],o[1],n.terr.userData.yGrass)),r.scale.setScalar(e?.001:Oi),r.userData.id=t,r.userData.photos=t==="tree"?n.swaps:2+(n.swaps+n.slot*7)%9,n.props.add(r),wc(r),r.userData.tick&&Yn.push(r.userData.tick),r.userData.beamMat&&sd.push(r.userData.beamMat),lm(r),t==="tree"&&(n.tree=r),n.thingObjs.push(r),r}function lm(n){let t=n.userData.puff;if(!t)return;let e=Math.random()*t.every;Yn.push((i,s)=>{if(e+=s,e<t.every||(e=0,!n.visible||n.scale.x<.5||!n.parent))return;let r=n.localToWorld(t.at.clone());pn(r,{n:1,colors:[t.color],speed:.1,up:t.up||.7,life:1.7,size:.09,gravity:-.1,spread:.02,glow:0})})}function ad(n,t,e=6){let i=new te;for(let s=0;s<e;s++){let r=t()*Math.PI*2,a=t()<.35,o=a?.95+t()*.12:.66+t()*.06,l=t(),c=a?l<.6?Ru(.6+t()*.6):Cu(Ft.leafDark):l<.45?Np(t()<.5?Ft.pink:Ft.white):l<.8?Cu():Ru(.5);c.position.set(Math.cos(r)*n.r*o,a?n.terr.userData.ySand:n.terr.userData.yGrass,Math.sin(r)*n.r*o),c.rotation.y=t()*6,i.add(c)}return n.props.add(i),Pe(i),i.traverse(s=>{s.castShadow=!1}),i}function cm(n,t){let e=Lu(t),i=Ui(n,0,-.5,n.terr.userData.yGrass);e.position.copy(i),e.rotation.y=Math.PI/4,n.g.add(e);let s={c:i,target:i.clone(),pause:1+Math.random()*2,jump:0,still:!1,script:!1};if(e.userData.st=s,n.res=e,n.act){let r=Vp(n.act);r.position.set(0,.92,0),r.scale.setScalar(.001),e.add(r),n.bub=r;let a=Math.random()*9;Yn.push(o=>{let l=(o+a)%9,c=(s.showUntil||0)>o?1:s.script?0:l<.3?l/.3:l<3.2?1:l<3.45?1-(l-3.2)/.25:0;r.visible=c>.01,r.scale.setScalar(.48*(c<1?_e.back(Math.max(0,c)):1))})}return Yn.push((r,a)=>{if(!e.parent||!e.visible)return;let o=e.userData;if(s.script)return;if(s.jump>0){s.jump-=a,e.position.y=i.y+Math.abs(Math.sin(s.jump*9))*.32,o.arms(.4);return}if(o.arms(.24),s.still){e.position.y=i.y;return}if(s.pause>0){if(s.pause-=a,e.position.y=i.y+Math.sin(r*3+o.phase)*.012,e.rotation.y+=(Math.PI/4-e.rotation.y)*Math.min(1,a*5),s.pause<=0){let u=Math.random()*6.28,p=Math.random()*.2*n.r;s.target.set(i.x+Math.cos(u)*p,i.y,i.z+Math.sin(u)*p)}return}let l=s.target.x-e.position.x,c=s.target.z-e.position.z,h=Math.hypot(l,c);if(h<.05){s.pause=1.2+Math.random()*2.5;return}let d=.55*a;e.position.x+=l/h*Math.min(d,h),e.position.z+=c/h*Math.min(d,h),e.position.y=i.y+Math.abs(Math.sin(r*9+o.phase))*.07,e.rotation.y=Math.atan2(l,c)}),e}function en(n,t=1.4){if(!(!n||!n.res)){if(n.res.userData.st.script){n===Jt&&Jt.at&&cd(n.res,t);return}n.res.userData.st.jump=t}}function gM(){let n={id:"you",name:"You",sx:0,sy:0,r:2.6};am(n,.7);let t=n.terr.userData.yGrass,e=Pe(Iu());e.position.copy(Ui(n,.05,.42,t)),n.props.add(e),wc(e),n.chimney=e.position.clone().add(new P(.3,1.42,-.2)).add(n.pos);let i=Pe(gc(3,Ft.coral));i.position.copy(Ui(n,-.5,.18,t)),n.props.add(i);let s=new P().addScaledVector(Bs,-.139).addScaledVector(Fi,-.99).normalize(),r=Pe(Pu(10));r.position.copy(s).multiplyScalar(n.r*.9),r.rotation.y=Math.atan2(s.x,s.z),n.props.add(r),n.dockDir=s,n.dockEnd=n.pos.clone().addScaledVector(s,n.r*.9+1.75).addScaledVector(Bs,.85);let a=Fp();a.position.copy(s).multiplyScalar(n.r*.9+1.8).setY(.19),a.rotation.y=Math.PI/4,n.props.add(a),n.mailbox=a,[[-.6,-.3],[.5,.05]].forEach(([d,u])=>{let p=Pe(Up());p.position.copy(Ui(n,d,u,t)),n.props.add(p),wc(p)}),ad(n,rd(11),8),n.act="heart",cm(n,{shirt:Ft.coral,hair:3091002,skin:ss[0],...qa.you});let o=Bt(.025,.025,1,5,Ft.woodDark),l=Mt(.34,.2,.02,Ft.coral,.18,.78,0),c=new te;c.add(o,l),c.position.copy(Ui(n,.5,.5,t)),n.props.add(c),Yn.push(d=>{l.rotation.y=Math.sin(d*2.2)*.25});let h=0;return Yn.push((d,u)=>{h+=u,h>.7&&(h=0,pn(n.chimney,{n:1,colors:[16777215],speed:.12,up:.75,life:2.3,size:.13,gravity:-.12,spread:.02,glow:0}))}),n}function hm(n,t){let e={...n,queue:[...n.queue]};am(e,1.3+t*1.91);let i=e.terr.userData.ySand;if(e.isNew){om(e,0);let h=Pe(Au());h.position.set(-.3,i,-.1),e.props.add(h),e.palm=h;let d=Wp();d.position.set(.5,i,.05),e.props.add(d),e.campfire=d,lm(d),Yn.push(x=>{d.userData.fire.scale.set(1+Math.sin(x*9)*.12,1+Math.sin(x*13)*.2,1+Math.cos(x*11)*.12)});let u=new P().addScaledVector(Bs,-.7).addScaledVector(Fi,-.7).normalize(),p=Pe(Pu());p.scale.setScalar(.8),p.position.copy(u).multiplyScalar(e.r*.5),p.rotation.y=Math.atan2(u.x,u.z),e.props.add(p),e.starter=[h,d,p]}else n.things.forEach(h=>Dc(e,h)),ad(e,rd(t+3),5+(e.swaps>40?3:0));e.skin=ss[t%ss.length];let s=cm(e,{shirt:e.shirt,hair:e.hair,skin:e.skin,...qa[e.id]||{}});e.isNew&&(s.position.set(.05,i,.55),s.userData.st.c.copy(s.position),s.userData.st.still=!0);let r=new P().subVectors(e.pos,Jt.pos).setY(0).normalize();e.dir=r;let a=Jt.pos.clone().addScaledVector(r,Jt.r*.98),o=e.pos.clone().addScaledVector(r,-e.r*(e.isNew?.72:.98));e.bridgeG=kp(a,o),nn.add(e.bridgeG),wc(e.bridgeG);let l=e.bridgeG.userData;if(l.lanterns.forEach(h=>{h.sprite=Hp(Ft.glow,1.5),h.sprite.position.copy(h.pos),h.sprite.visible=!1,e.bridgeG.add(h.sprite),h.bulb.visible=!1}),e.bridge=e.isNew?0:1,e.festK=0,e.isNew?l.gEnd.visible=!1:(l.planks.forEach(h=>h.visible=!0),l.posts.forEach(h=>h.visible=!0),Pe(l.gP),Pe(l.gO),l.baked=!0),um(e,e.lit?1:0),!e.isNew){let h=Du(3);h.children.forEach(d=>{let u=d.userData.i,p=[.9,.7,.5][u];d.position.copy(r).multiplyScalar(-e.r*p).setY((u===0?e.terr.userData.ySand:e.terr.userData.yGrass)+.025)}),e.props.add(h),Pe(h)}let c=Du(2);return c.children.forEach(h=>{let d=h.userData.i;h.position.copy(r).multiplyScalar(Jt.r*[.9,.72][d]).setY((d===0?Jt.terr.userData.ySand:Jt.terr.userData.yGrass)+.025)}),Jt.props.add(c),Pe(c),e}function um(n,t){n.bridgeG.userData.lanterns.forEach(e=>{e.on=t}),n.lit=t>.5,n.festK=t}var xM={winter:{leaf:15004142,leafDark:12836056,grass:15594992,grassDark:13492698},spring:{leaf:15378877,leafDark:14061736,grass:11586694,grassDark:9483376},summer:{leaf:Ft.leaf,leafDark:Ft.leafDark,grass:Ft.grass,grassDark:Ft.grassDark},autumn:{leaf:14520138,leafDark:12741944,grass:12764282,grassDark:10856546}},yc={leaf:Ps(Ft.leaf),leafDark:Ps(Ft.leafDark),grass:Ps(Ft.grass),grassDark:Ps(Ft.grassDark)},yM="summer";function Ns(n,t=0){let e=xM[n];if(!e)return;yM=n;let i=Object.keys(yc),s=i.map(a=>yc[a].color.clone()),r=i.map(a=>new qt(e[a]));if(!t){i.forEach((a,o)=>yc[a].color.copy(r[o]));return}return Se(t,a=>{let o=Math.min(1,Math.max(0,a));i.forEach((l,c)=>yc[l].color.copy(s[c]).lerp(r[c],o))},_e.inOut)}function jp(n=22,t=5,e=26){for(let i=0;i<n;i++)wt(i*.16).then(()=>{for(let s=0;s<t;s++){let r=Ga(se.x+(Math.random()-.5)*e,se.y+(Math.random()-.5)*e+1);pn(r.setY(5+Math.random()*3),{n:1,colors:[16777215],speed:.15,up:-1.6,life:3.2,size:.07,gravity:.1,spread:.1,glow:.5})}})}function Un(n={}){Tn++,Us=null,ka.clear(),Ns("summer"),za.splice(0).forEach(e=>On.remove(e.m)),Ye.hold!=null&&(Ye.photos=Ye.hold,Ye.hold=null),re.classList.remove("compact"),re.classList.remove("yearing"),nn&&(On.remove(nn),nn.traverse(e=>{e.geometry&&e.geometry.dispose()})),nn=new te,On.add(nn),Yn=[],Va=[],sd=[],ze=[],ju.innerHTML="",Ha.innerHTML="",mm(),Jt=gM(),ze=pM().map(e=>({...e,...n[e.id]||{}})).map((e,i)=>hm(e,i)),_M(),ri=Bp(),ri.visible=!1,nn.add(ri),Fn(),MM(),fn(),Dr(),Et(".me h1").textContent="Your islands",Et(".me p").textContent="December 2026",Ye.as=null,Et("#btn-mail .badge").style.display=""}function _M(){(je?[[1.6,17.6,1.5,0],[-.4,-18,1.5,2],[-1.6,5.2,1,4]]:[[-7,4,2.2,0],[7.5,-3.5,1.8,2],[1,13.5,2,4]]).forEach(([n,t,e,i],s)=>{let r=Pe(Op(s%2?Ft.coral:Ft.yellow));nn.add(r),Yn.push(a=>{let o=a*.12+i,l=Ga(n,t);r.position.set(l.x+Math.cos(o)*e,.02+Math.sin(a*2+i)*.03,l.z+Math.sin(o)*e*1.3),r.rotation.y=-o+Math.PI,r.rotation.z=Math.sin(a*1.7+i)*.06})});for(let n=0;n<3;n++){let t=Xp();nn.add(t);let e=n*.55;Yn.push(i=>{let s=i*.16+e,r=Ga(Math.sin(i*.03)*4,2);t.position.set(r.x+Math.cos(s)*(9+n),5.2+n*.4+Math.sin(i+n)*.3,r.z+Math.sin(s)*(7+n)),t.rotation.y=-s;let a=Math.sin(i*7+n)*.55;t.userData.wl.rotation.z=a,t.userData.wr.rotation.z=-a})}}function Fn(){let n=Xa.material.uniforms.isles.value,t=[Jt,...ze];for(let e=0;e<16;e++){let i=t[e];i&&i.g.visible?n[e].set(i.pos.x,i.pos.z,i.r*(i.id==="you"?1:.62+.38*i.dev)*(i.rise??1)):n[e].set(0,0,0)}}var ri=null;function vM(n){return n.swaps===0?"Your bridge just opened":`${n.swaps} photos together`}function dm(n){let t=document.createElement("button");t.className="tag",t.type="button",t.style.setProperty("--dot",Ni(n.shirt)),t.innerHTML=`<b>${n.name}</b><span></span>`,t.addEventListener("click",e=>{e.stopPropagation(),Re||Uc(n)}),ju.appendChild(t),n.label=t,Ya(n)}function MM(){ze.forEach(dm);let n=document.createElement("div");n.className="tag tag-home",n.innerHTML="<b>You</b>",ju.appendChild(n),Jt.label=n}function Ya(n){n.label&&(n.label.querySelector("span").textContent=n.tag,n.label.classList.toggle("lit",!!n.lit))}var ku=96,tm=!1,zu=!1;function Hu(){let n=Et("#pick").classList.contains("open")?Et("#pick"):Et("#sure").classList.contains("open")?Et("#sure"):Et("#ask"),t=1e9;n.classList.contains("open")&&(t=n.getBoundingClientRect().top-re.getBoundingClientRect().top-6);{let e=je?se.zoom>30:Nc()&&se.zoom>18;e!==tm&&(tm=e,re.classList.toggle("far",e))}[Jt,...ze].forEach(e=>{if(!e.label)return;let i=e.id==="you"?ls(e.pos.clone().addScaledVector(Fi,e.r*.42).setY(2.35)):ls(e.pos.clone().addScaledVector(Fi,-e.r*(.62+.6*(.62+.38*e.dev))));e.id==="you"&&(i.y-=26);let s=e.label.offsetWidth;s&&(e.lw=s);let r=(e.lw||80)/2,a=Math.abs(i.x-He/2),o=je&&!zu&&(i.y+24>Ae-136&&a<52+r||i.y+24>Ae-100&&a<128+r),l=e.g.visible&&!e.hideLabel&&!(e.id==="you"&&mn)&&i.x-r>2&&i.x+r<He-2&&i.y>ku&&i.y<Ae-8&&!o&&i.y+24<t;e.label.style.display=l?"":"none",l&&(e.label.style.transform=`translate(-50%,0) translate(${i.x.toFixed(1)}px,${i.y.toFixed(1)}px)`)})}function fn(){Et("#n-isles").textContent=1+ze.filter(n=>n.g.visible).length,Et("#n-photos").textContent=Ye.as!=null?Ye.as:Ye.photos}var za=[];function pn(n,{n:t=12,colors:e=[16777215],speed:i=2.2,up:s=3,life:r=.8,size:a=.1,gravity:o=7,spread:l=.4,glow:c=.25}={}){for(let h=0;h<t;h++){let d=e[h%e.length],u=new Xe(new Hn(a*(.6+Math.random()*.8),0),Ps(d,{emissive:d,emissiveIntensity:c})),p=Math.random()*6.28,x=i*(.4+Math.random()*.8);u.position.copy(n).add(new P((Math.random()-.5)*l,Math.random()*.2,(Math.random()-.5)*l)),On.add(u),za.push({m:u,v:new P(Math.cos(p)*x,s*(.5+Math.random()*.7),Math.sin(p)*x),life:r,t:0,gravity:o})}}function bM(n){for(let t=za.length-1;t>=0;t--){let e=za[t];e.t+=n,e.v.y-=e.gravity*n,e.m.position.addScaledVector(e.v,n),e.m.rotation.x+=n*5,e.m.rotation.y+=n*4;let i=1-e.t/e.life;e.m.scale.setScalar(Math.max(.001,i<.4?i/.4:1)),(e.t>=e.life||e.m.position.y<-.2)&&(On.remove(e.m),e.m.geometry.dispose(),za.splice(t,1))}}function Cr(n,t=3,e=1.1){let i=new Xe(new ma(.9,1,28),new Xi({color:16777215,transparent:!0,opacity:.9,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.copy(n).setY(.04),nn.add(i),Se(e,s=>{i.scale.setScalar(.3+s*t),i.material.opacity=.9*(1-s)},_e.out).then(()=>{nn.remove(i),i.geometry.dispose()})}function Gu(n,t=9){pn(n,{n:t,colors:[16777215,16048294],speed:1.6,up:1.2,life:.55,size:.13,gravity:2})}function zs(n,t=14){pn(n,{n:t,colors:[Ft.yellow,Ft.pink,Ft.mint,16777215],speed:2.4,up:4.2,life:.95,size:.08,gravity:8})}function od(n,t=10){pn(n,{n:t,colors:[16740241,16753592,16777215],speed:1.2,up:2.6,life:1.3,size:.09,gravity:1.5})}function Hs(n,t,e=""){let i=document.createElement("div");i.className="float "+e,i.textContent=t;let s=ls(n);i.style.left=s.x+"px",i.style.top=s.y+"px",Ha.appendChild(i),wt(1.9).then(()=>i.remove())}function SM(n){let t=Et("#toast");t.textContent=n,t.classList.remove("show"),t.offsetWidth,t.classList.add("show")}function fm(){let n=Et("#flash");n.classList.remove("go"),n.offsetWidth,n.classList.add("go")}var Gs=Object.fromEntries(Object.entries(Ba).map(([n,t])=>[n,t[0]]));Gs.star=Gs.trip;function pm(n,t,e){let i=document.createElement("div");i.className="polaroid fly",i.innerHTML=`<div class="pic">${e||ld(t,Ye.photos,n)}</div>`;let s=Et("#btn-cam").getBoundingClientRect(),r=re.getBoundingClientRect(),a=s.left-r.left+s.width/2,o=s.top-r.top+s.height/2;return i.style.left="0px",i.style.top="0px",Ha.appendChild(i),Nt.whoosh(),Se(.85,l=>{let c=ls(n.pos.clone().setY(1.2)),h=a+(c.x-a)*l,d=o+(c.y-o)*l-Math.sin(l*Math.PI)*150,u=l<.45?.4+l/.45*.9:1.3-(l-.45)/.55*1.05;i.style.transform=`translate(${h}px,${d}px) translate(-50%,-50%) scale(${u}) rotate(${(-12+l*20).toFixed(1)}deg)`},_e.inOut).then(()=>{i.remove(),pn(n.pos.clone().setY(1),{n:6,colors:[16777215,Ft.yellow],speed:1.2,up:2,life:.4,size:.06,gravity:5})})}async function wM(n){if(Nt.thump(),Cr(n.pos,3.4),await Se(.9,i=>{om(n,i),Fn()},_e.back),n.starter){let[i,s,r]=n.starter;i.position.copy(Ui(n,-.74,-.42,n.terr.userData.ySand)),s.position.copy(Ui(n,.3,-.62,n.terr.userData.yGrass));let a=new P().addScaledVector(Bs,-.7).addScaledVector(Fi,-.7).normalize();r.position.copy(a).multiplyScalar(n.r*.88)}let t=n.res.userData.st;t.c.copy(Ui(n,0,-.5,n.terr.userData.yGrass)),t.still=!1,n.res.position.copy(t.c),n.isNew=!1,Jt.at===n&&Jt.res.userData.st.script&&Jt.res.position.copy(gm(n));let e=Dc(n,"tree",{hidden:!0,lvl:0});Nt.pop(),await cs(e,.6,Oi),ad(n,rd(5),4)}async function em(n,t){let e=Dc(n,t,{hidden:!0});e.visible=!1;let i=e.position.clone(),s=e.getWorldPosition(new P),r=qp();r.position.copy(i),n.props.add(r),Nt.whoosh(),await Se(.42,o=>{r.position.y=i.y+(1-o)*5.5,r.rotation.y=(1-o)*2},_e.in),Nt.thump(),Gu(s.clone().setY(s.y+.1),10),await Se(.22,o=>{let l=Math.sin(o*Math.PI);r.scale.set(1+l*.3,1-l*.38,1+l*.3)},_e.lin);for(let o=0;o<3;o++)Nt.tok(o*2),await Se(.13,l=>{r.rotation.z=Math.sin(l*Math.PI*2)*.2,r.scale.setScalar(1+.06*(o+l))},_e.lin);n.props.remove(r),e.visible=!0,Nt.pop(),Gu(s.clone().setY(s.y+.2),12),zs(s.clone().setY(s.y+1),16);let a=cs(e,.85,Oi);return await wt(.15),Hs(s.clone().setY(s.y+1.25),"+ "+(Ar[t]||t),"big"),en(n),n.bub&&es(n.bub,id[t]||n.act),await a,e}async function Vu(n){if(!n.tree)return;if((n.treeLv||0)>=3){let r=n.tree.getWorldPosition(new P);Nt.pop(),zs(r.clone().setY(r.y+1.2),14),Hs(r.clone().setY(r.y+1.8),"Tree in full bloom","big"),en(n),n.tree.userData.photos=(n.tree.userData.photos||0)+1,await cs(n.tree,.6,Oi);return}let t=Math.min(3,(n.treeLv||0)+1);n.treeLv=t;let e=n.tree,i=Pe(gc(t,n.fruit));i.position.copy(e.position),i.userData={...e.userData},n.props.remove(e),n.props.add(i),n.tree=i,n.thingObjs[n.thingObjs.indexOf(e)]=i;let s=i.getWorldPosition(new P);Nt.pop(),zs(s.clone().setY(s.y+1.2),10),Hs(s.clone().setY(s.y+1.8),"Tree grew","big"),en(n),await cs(i,.6,Oi)}async function EM(n){let t=n.bridgeG.userData,e=[...t.planks].sort((s,r)=>s.userData.order-r.userData.order),i=0;for(let s of e){s.visible=!0;let r=s.userData.y;Se(.32,a=>{s.position.y=r+(1-a)*.9,s.scale.setScalar(.6+.4*a)},_e.back),Nt.tok(i++),i%2===0&&await wt(.07)}t.posts.forEach(s=>{s.visible=!0}),t.gEnd.visible=!0,n.bridge=1,await wt(.3)}async function Wu(n){let t=[...n.bridgeG.userData.lanterns].sort((i,s)=>i.t-s.t),e=0;for(let i of t)Se(.4,s=>{i.on=s},_e.back),e%2===0&&Nt.ding(e/2),e++,pn(i.pos.clone(),{n:3,colors:[Ft.glow,16777215],speed:.8,up:1.6,life:.5,size:.05,gravity:4}),e%2===0&&await wt(.17);Se(.6,i=>{n.festK=i},_e.back),n.lit=!0,Ya(n),fn(),Nt.chime(),en(n,1.8),en(Jt,1.8),Hs(n.bridgeG.userData.mid.clone().setY(1.5),"Bridge lights on","big gold"),await wt(.7)}async function TM(n){let t=[...n.bridgeG.userData.lanterns].sort((i,s)=>i.t-s.t),e=0;for(let i of t)pn(i.pos.clone(),{n:2,colors:[Ft.glow,16777215],speed:.8,up:1.8,life:.5,size:.05,gravity:4}),++e%2===0&&(Nt.ding(e/2),await wt(.07))}async function nm(n,t=2.6){await Se(t,e=>{n.bridgeG.userData.lanterns.forEach(i=>{i.on=1-e}),n.festK=1-e},_e.inOut),n.lit=!1,Ya(n),fn()}var ns=null;function im(n,t){let e=Et("#ask");return e.querySelector(".ask-photo").innerHTML=$a||Gs.game,e.classList.add("open"),e.querySelectorAll("button").forEach(i=>i.classList.remove("pressed")),new Promise(i=>{ns=s=>{ns=null,Nt.tap(),e.classList.remove("open"),i(s)},t&&wt(t).then(()=>ns?(e.querySelector('button[data-k="arcade"]').classList.add("pressed"),wt(.45)):void 0).then(()=>{ns&&ns("arcade")})})}function mm(){Et("#ask").classList.remove("open"),ns=null}var Ec={food:"A meal",game:"Game night",study:"Studying",sport:"Sport",music:"Music",coffee:"Coffee",trip:"A trip"},AM={food:["stall"],game:["arcade"],study:["library"],sport:["court"],music:["stage"],coffee:["cafe"],trip:["lighthouse","camp","torii","ferris"]},RM={food:"a meal",game:"game night",study:"studying",sport:"sport",music:"music",coffee:"coffee",trip:"a trip"},sm=n=>n.replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"");function ld(n,t=0,e=null){let i=Ba[n]||Ba.food,s=Ba[n]?n:"food",r=i;return e&&e.id&&(r=[i[0],Jp({arm:Ni(ss[0]),body:sm(hd({hair:3091002,shirt:Ft.coral,skin:ss[0],...qa.you}))},{arm:Ni(e.skin||ss[0]),body:sm(ud(e))},s),...i.slice(1)]),r[(t%r.length+r.length)%r.length]}var rs=null,$a=null;function CM(n){let t=Et("#pick");t.querySelectorAll(".pick-who").forEach(r=>{r.textContent=n.name}),$a=null;let e=Ec[n.act]?n.act:"trip",i=["food","trip","game","coffee","study","sport","music"].filter(r=>r!==e),s=[[e,0],[i[0],0],[e,1],[i[1],0],[i[2],0],[e,2],[i[3],0],[i[0],2]];return t.querySelector(".pick-row").innerHTML=s.map(([r,a])=>`<button data-k="${r}" aria-label="${Ec[r]}"><span class="pic">${ld(r,a,n)}</span></button>`).join(""),t.classList.add("open"),new Promise(r=>{rs=a=>{rs=null,t.classList.remove("open"),r(a)}})}var Fs=null;function IM(n,t,e){let i=Et("#sure"),s=i.querySelector(".sure-row"),r=i.querySelector(".ask-top p");i.querySelector(".ask-photo").innerHTML=$a||Gs[t];let a=o=>{r.innerHTML=`<b>${o}</b><br>Tap what it shows.`,s.innerHTML=Object.keys(Ec).filter(l=>e||l!==t).map(l=>`<button data-k="${l}">${Ec[l]}</button>`).join("")};return e?a("Your phone is not sure what this is."):(r.innerHTML=`<b>Your phone thinks this is ${RM[t]}.</b><br>Is that right?`,s.innerHTML='<button class="yes" data-a="yes">Yes</button><button data-a="no">No, change it</button>'),i.classList.add("open"),new Promise(o=>{Fs=l=>{if(l&&l.dataset.a==="no"){Nt.tap(),a("What is in this photo?");return}Fs=null,l&&(Nt.tap(),l.classList.add("pressed")),i.classList.remove("open"),o(l?l.dataset.k||t:null)}})}function PM(){Et("#sure").classList.remove("open"),Fs&&Fs(null)}function LM(){if(Et("#pick").classList.remove("open"),rs){let n=rs;rs=null,n(null)}}async function DM(n,t){t.userData.photos=(t.userData.photos||0)+1;let e=t.getWorldPosition(new P);Nt.pop(),zs(e.clone().setY(e.y+1),10),Hs(e.clone().setY(e.y+1.5),"+1 photo \xB7 "+(Ar[t.userData.id]||"island"),"big"),en(n),n.bub&&es(n.bub,id[t.userData.id]||n.act),await cs(t,.6,Oi)}async function Tc(n,{kind:t,autoAsk:e,onPick:i,picked:s,pic:r}={}){if(Nt.shutter(),fm(),Ye.photos++,fn(),await pm(n,t||n.act,r),n.isNew&&await wM(n),s){let a=h=>n.thingObjs.find(d=>d.userData.id===h),o=null;if(n.ask&&t==="game")n.bub&&es(n.bub,"star"),o=await im(n,e),n.ask=!1,i&&i();else{let h=AM[t]||[];o=h.find(d=>!a(d))||h[0]||null}let l=n.queue.indexOf(o);l>=0&&n.queue.splice(l,1);let c=o&&a(o);c?await DM(n,c):o&&n.slot<Bu.length?await em(n,o):await Vu(n)}else{let a=n.queue.shift();a&&n.ask&&a==="arcade"&&(n.bub&&es(n.bub,"star"),a=await im(n,e),n.ask=!1,i&&i()),a?await em(n,a):await Vu(n)}n.swaps++,n.lit?await TM(n):await Wu(n),Ya(n),fn(),SM(`${n.name} gets this photo tomorrow morning`)}async function Xu(n,t,e=1.7,i=()=>!1){let s=n.userData.st;s.script=!0,nn.attach(n);let r=n.position.clone();for(let a of t){if(i())return!1;let o=r.distanceTo(a),l=r.clone();n.rotation.y=Math.atan2(a.x-l.x,a.z-l.z),await Se(o/e,c=>{i()||(n.position.lerpVectors(l,a,c),n.position.y+=Math.abs(Math.sin(c*o*5))*.08)},_e.lin),r=a.clone()}return!i()}var qu=0;function gm(n){return n.g.localToWorld(n.res.userData.st.c.clone()).addScaledVector(Bs,.6)}function xm(){_m();let n=Jt.res,t=n.userData.st;t.script&&(Gu(n.position.clone(),6),Jt.g.attach(n),n.position.copy(t.c),n.rotation.y=Math.PI/4,t.script=!1,t.pause=.6,Jt.at=null,n.userData.arms(.24))}async function ym(n,t){let e=++qu,i=()=>e!==qu;if(Jt.at===n)return;xm(),Jt.at=n;let s=n.bridgeG.userData;if(n.bridge<1)return;let r=l=>s.a.clone().lerp(s.b,l).setY(s.yAt(l)+.05),a=gm(n);await Xu(Jt.res,[r(.02),r(.98),a],Math.max(2.6,s.len/2.2),i)&&(Jt.res.rotation.y=Math.PI/4,cd(Jt.res,.7),en(n,.7),Jt.bub&&n.bub&&(es(Jt.bub,n.bub.userData.kind),Jt.res.userData.st.showUntil=n.res.userData.st.showUntil=os+1.5),await wt(1.5),!(i()||Jt.at!==n)&&await NM(n,t))}function _m(){if(Us){let n=Us;Us=null,n()}}function NM(n,t=5.2){_m();let e=Jt.res,i=n.res;if(!e||!i||!n.dev)return Promise.resolve();let s=n.act||"star",r=e.userData,a=i.userData,o=a.st,l=os,c=Tn,h=[],d=!0,u=.35,p=()=>{};o.script=!0,i.position.copy(o.c);let x=Math.PI/4-.85,w=Math.PI/4+.85;e.rotation.set(0,x,0),i.rotation.set(0,w,0);let g=e.position.y,m=o.c.y,b=s==="sport"?0:os+t;e.userData.st&&(e.userData.st.showUntil=b),o.showUntil=b,Jt.bub&&n.bub&&(es(Jt.bub,s),es(n.bub,s));let E=(D,F)=>(F.traverse(L=>{L.castShadow=!1,L.receiveShadow=!1}),D.add(F),h.push(F),F),S=D=>D.getWorldPosition(new P),T=Math.sin,y=(D,F,L)=>new P(D,F,L);if(s==="food"&&[e,i].forEach(D=>E(D,Bt(.09,.06,.06,8,16774368,0,.41,.2))),s==="coffee"&&[e,i].forEach(D=>E(D,Bt(.04,.033,.09,8,16777215,0,.4,.2))),s==="game"&&[e,i].forEach(D=>E(D,Mt(.16,.045,.08,3817301,0,.4,.2))),s==="study"&&[e,i].forEach(D=>E(D,Mt(.2,.025,.14,16774368,0,.38,.19))),s==="trip"){let D=new te,F=Bt(.05,.05,.07,10,14278112,0,0,0);F.rotation.x=Math.PI/2,F.position.set(0,.06,.07);let L=Bt(.034,.034,.012,10,2040627,0,0,0);L.rotation.x=Math.PI/2,L.position.set(0,.06,.111),D.add(Mt(.2,.12,.075,3093318,0,0,0),F,L,Mt(.06,.03,.05,3093318,-.04,.12,0),Mt(.035,.02,.03,Ft.coral,.065,.12,0),Mt(.2,.025,.077,14278112,0,.085,0)),D.position.set(0,.5,.19),E(e,D)}let f=null;s==="sport"&&(f=me(.16,15764028,0,0,0,1),f.castShadow=!1,nn.add(f),h.push(f));let _=(D,F,L=F)=>D.arms(F,L),C=(D,F)=>{if(!d)return;let L=os-l,B=O=>L>u?(u=L+O,!0):!1;if(s==="food"||s==="coffee"){let O=s==="food"?.34:.2;e.rotation.x=Math.max(0,T(L*5))*O,i.rotation.x=Math.max(0,T(L*5+2))*O,_(r,.3),_(a,.3),B(.7)&&[e,i].forEach(X=>pn(S(X).add(y(0,.8,0)),{n:2,colors:[16777215],speed:.25,up:1,life:.8,size:.06,gravity:-.4,spread:.15,glow:.1}))}else if(s==="sport"){let O=L/.95%2,X=O<1?O:2-O,G=S(e),Q=S(i);f.position.lerpVectors(G,Q,X),f.position.y=Math.max(G.y,Q.y)+.62+T(Math.PI*(O%1))*.7,f.rotation.x+=F*9,e.position.y=g+(X<.16?.16:0),i.position.y=m+(X>.84?.16:0),_(r,X<.3?.42:.24),_(a,X>.7?.42:.24)}else if(s==="game"){if([[e,r,0],[i,a,1.3]].forEach(([O,X,G])=>{O.rotation.z=T(L*17+G)*.07,_(X,.26+Math.max(0,T(L*15+G))*.12,.26+Math.max(0,-T(L*15+G))*.12)}),B(.45)){let O=S(e).lerp(S(i),.5);pn(O.setY(O.y+.95),{n:4,colors:[Ft.pink,Ft.yellow,8381439],speed:1.1,up:2.4,life:.6,size:.07,gravity:6,spread:.3})}}else if(s==="music"){if(e.rotation.y=x+T(L*6)*.55,i.rotation.y=w-T(L*6)*.55,e.position.y=g+Math.abs(T(L*6))*.15,i.position.y=m+Math.abs(T(L*6+.6))*.15,_(r,.3+Math.max(0,T(L*6))*.14,.3+Math.max(0,-T(L*6))*.14),_(a,.3+Math.max(0,-T(L*6))*.14,.3+Math.max(0,T(L*6))*.14),B(.5)){let O=S(e).lerp(S(i),.5);pn(O.setY(O.y+1),{n:3,colors:[11832575,Ft.pink,16777215],speed:.9,up:2.2,life:.9,size:.07,gravity:2.5,spread:.5})}}else if(s==="study"){if(e.rotation.x=.26+T(L*1.4)*.04,i.rotation.x=.26+T(L*1.4+1.5)*.04,_(r,.28),_(a,.28),B(1.5)){let O=Math.floor(L/1.5)%2?e:i;pn(S(O).add(y(0,1.15,0)),{n:5,colors:[Ft.yellow,16777215],speed:.8,up:1.6,life:.6,size:.06,gravity:4,spread:.1,glow:.6}),O.position.y+=0}}else if(s==="trip"){_(r,.335);let O=L%1.3;i.position.y=m+(O>.9?Math.abs(T((O-.9)/.4*Math.PI))*.22:0),_(a,O>.8?.42:.24),i.rotation.y=Math.PI/4+.3,B(1.3)&&(Nt.shutter(),pn(S(e).add(y(0,.55,0)),{n:7,colors:[16777215],speed:1.8,up:.8,life:.28,size:.07,gravity:0,spread:.1,glow:1}))}else if(e.rotation.z=T(L*2)*.09,i.rotation.z=T(L*2+1)*.09,B(.9)){let O=S(e).lerp(S(i),.5);pn(O.setY(O.y+1.6),{n:3,colors:[Ft.yellow,16777215],speed:.5,up:1.2,life:1,size:.05,gravity:.6,spread:.9,glow:.8})}if(L>t){let O=S(e).lerp(S(i),.5);od(O.setY(O.y+1),8),R(),en(n,.9),cd(e,.9)}},R=()=>{d&&(d=!1,h.forEach(D=>{D.parent&&D.parent.remove(D),D.traverse(F=>{F.geometry&&F.geometry.dispose()})}),c===Tn&&(e.rotation.set(0,Math.PI/4,0),i.rotation.set(0,Math.PI/4,0),e.position.y=g,i.position.y=m,_(r,.24),_(a,.24),o.script=!1,o.pause=1.2),Us===R&&(Us=null),c===Tn&&p())};return Yn.push(C),Us=R,new Promise(D=>{p=D})}function cd(n,t=1.2){let e=n.position.y,i=n.userData;return Se(t,s=>{n.position.y=e+Math.abs(Math.sin(s*Math.PI*Math.round(t*3)))*.3,i.arms(s<1?.4:.24)},_e.lin)}async function UM(n){let t=n.bridgeG.userData,e=s=>t.a.clone().lerp(t.b,s).setY(t.yAt(s)+.05),i=.36/t.len;await Promise.all([Xu(Jt.res,[e(.02),e(.5-i)]),Xu(n.res,[e(.98),e(.5+i)])]),Jt.res.rotation.y=n.res.rotation.y=Math.PI/4,Nt.chime(),od(e(.5).setY(1.3),12),await Se(1.5,s=>{let r=Math.abs(Math.sin(s*Math.PI*4))*.28;Jt.res.position.y=e(.5-i).y+r,n.res.position.y=e(.5+i).y+r,[Jt.res,n.res].forEach(a=>{a.userData.arms(.4)})},_e.lin)}function hd({hair:n=3355443,shirt:t=Ft.coral,skin:e=ss[0],style:i="short",acc:s=null,accent:r=Ft.cream,cap:a=null}={}){let o=Ni(n),l=Ni(t),c=Ni(e),h=Ni(a||r),d="",u="",p="",x=`<path d="M12.4 17.6c2.5-.3 6-1.8 8.2-4.6 1.5 2.3 4.3 3.9 7 4.4-.6-4.3-3.6-7-7.6-7s-7.2 2.9-7.6 7.2z" fill="${o}"/>`,w=`<path d="M12.2 19c.2-5.2 3.5-8.9 7.8-8.9s7.6 3.7 7.8 8.9c-1.9-2.6-4.3-4.6-6.6-5.6-2.6 2.3-5.8 4.4-9 5.6z" fill="${o}"/>`,g=`<circle cx="20" cy="16.2" r="9.6" fill="${o}"/>`;return i==="long"?(d=`<path d="M9.6 17.2a10.4 10.4 0 0 1 20.8 0V33a2 2 0 0 1-2 2H11.6a2 2 0 0 1-2-2z" fill="${o}"/>`,u=w):i==="bob"?(d=`<path d="M9.4 17.4a10.6 10.6 0 0 1 21.2 0v6.8a3 3 0 0 1-3 3H12.4a3 3 0 0 1-3-3z" fill="${o}"/>`,u=w):i==="bun"?(d=`<circle cx="20" cy="5.8" r="4.3" fill="${o}"/>`+g,u=w):i==="pony"?(d=`<path d="M27.5 12.5c5.5 1 6.5 8.5 4.2 15.5-2.2-1.5-3.8-5.500-4.7-10z" fill="${o}"/>`+g,u=w):i==="cap"?(d=`<circle cx="20" cy="17" r="9" fill="${o}"/>`,u=`<path d="M10.6 15.8a9.4 9.4 0 0 1 18.8 0z" fill="${h}"/><rect x="19" y="14.3" width="14.5" height="2.6" rx="1.3" fill="${h}"/>`):i==="beanie"?(d=`<circle cx="20" cy="17" r="9" fill="${o}"/>`,u=`<path d="M10.3 15.6a9.7 10.7 0 0 1 19.4 0z" fill="${h}"/><rect x="9.8" y="13.6" width="20.4" height="3.4" rx="1.7" fill="${h}" opacity=".82"/><circle cx="20" cy="4.6" r="2" fill="${h}"/>`):(d=g,u=x),s==="headphones"&&(p='<path d="M10.8 19a9.2 9.6 0 0 1 18.4 0" fill="none" stroke="#34314a" stroke-width="1.7"/><rect x="9" y="17.4" width="3.4" height="5.6" rx="1.6" fill="#34314a"/><rect x="27.6" y="17.4" width="3.4" height="5.6" rx="1.6" fill="#34314a"/>'),`<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="41" rx="15" ry="11" fill="${l}"/>${d}<rect x="17" y="25" width="6" height="7" rx="2" fill="${c}" style="filter:brightness(.93)"/><circle cx="20" cy="19" r="7.7" fill="${c}"/>${u}<circle cx="17" cy="20.2" r="1.05" fill="#34314a"/><circle cx="23" cy="20.2" r="1.05" fill="#34314a"/>${p}</svg>`}var ud=n=>hd({hair:n.hair,shirt:n.shirt,skin:n.skin,...qa[n.id]||{}});{let n=Et(".me .face");n&&(n.innerHTML=hd({hair:3091002,shirt:Ft.coral,skin:ss[0],...qa.you}))}var mn=null;function vm(n){mn=n;let t=Et("#sheet");t.querySelector(".s-name").textContent=n.name,t.querySelector(".s-tag").textContent=n.tag,t.querySelector(".s-face").innerHTML=ud(n),t.querySelector(".s-face").style.setProperty("--hair",Ni(n.hair)),t.querySelector(".s-face").style.setProperty("--shirt",Ni(n.shirt)),t.querySelector(".s-things").innerHTML=n.thingObjs.length?n.thingObjs.map((e,i)=>`<button data-i="${i}">${Ar[e.userData.id]}</button>`).join(""):"<span>A palm, a dock and a campfire so far</span>",t.querySelector(".s-stage").textContent=vM(n),t.querySelector(".s-next").textContent=`Only you and ${n.name} can see this island.`,t.classList.add("open"),re.classList.add("sheet-open")}function Dr(){mn=null,Et("#sheet").classList.remove("open"),re.classList.remove("sheet-open")}var Nc=()=>He>Ae&&Ae<=520,Mm=n=>Nc()?{x:n.sx-3.6,y:n.sy-.4,zoom:13.5}:{x:n.sx,y:n.sy-3.4,zoom:14};async function Uc(n){typeof Lr<"u"&&Lr&&(Lr=!1,ge("")),Nt.tap(),vm(n),ym(n),await qe(Mm(n),.8)}async function bm(){Dr(),qu++,xm(),await qe(ks,.9)}function dd(n,t){Ha.querySelectorAll(".built").forEach(o=>o.remove()),Nt.page();let e=t.getWorldPosition(new P),i=ls(e.clone().setY(e.y+1.7)),s=id[t.userData.id]||n.act,r=Math.min(3,t.userData.photos),a=document.createElement("div");a.className="built",a.style.left=Math.max(120,Math.min(He-120,i.x))+"px",a.style.top=Math.max(300,i.y)+"px",a.innerHTML=`<div class="fan">${Array.from({length:r},(o,l)=>`<div class="polaroid" style="--rot:${(l-(r-1)/2)*9}deg;--i:${l}"><div class="pic">${ld(s,l,n)}</div></div>`).join("")}</div><p><b>${Ar[t.userData.id]}</b> built by ${t.userData.photos} photos with ${n.name}</p>`,Ha.appendChild(a),cs(t,.5,Oi),wt(5).then(()=>(a.classList.add("out"),wt(.5))).then(()=>a.remove())}var Re=!1;function ge(n){let t=Et("#caption");if(!n){t.classList.remove("show"),ku=96;return}t.innerHTML=n,t.classList.remove("show"),t.offsetWidth,t.classList.add("show"),ku=Math.max(96,t.offsetTop+t.offsetHeight+6)}function Ac(n){document.querySelectorAll("#moments button").forEach(t=>{if(t.classList.toggle("on",t.dataset.m===n),t.dataset.m===n){let e=t.parentElement;e.scrollTo({left:t.offsetLeft-(e.clientWidth-t.offsetWidth)/2,behavior:"smooth"})}})}var Ir=n=>ze.find(t=>t.id===n),Rc={async"friend-view"(){Un(),an("day");let n=Ir("mei"),t=He/Ae,e=t<.8;je?Object.assign(se,Di(),{zoom:nd()*.86}):(se.x=0,se.y=1.2,se.zoom=(e?Math.min(74,31.5/t):27)*.86),re.classList.add("compact"),ge("<b>Only you</b> see this whole map."),await qe(je?Di():{x:0,y:1.2,zoom:e?Math.min(74,31.5/t):27},2.4),await wt(.5),ge("Mei sees just <b>the island you two share.</b>"),Et(".me h1").textContent="What Mei sees",Et(".me p").textContent="on her phone",Ye.as=n.swaps,fn(),ze.filter(r=>r!==n).sort((r,a)=>Math.hypot(a.sx,a.sy)-Math.hypot(r.sx,r.sy)).forEach((r,a)=>wt(a*.07).then(()=>(r.hideLabel=!0,a%3===0&&Nt.splash(),Cr(r.pos,2.6,.8),Se(.55,o=>{let l=-2.3*Math.min(1,o);r.g.position.y=l,r.bridgeG.position.y=l,r.rise=Math.max(.001,1-o),Fn()},_e.in))).then(()=>{r.g.visible=!1,r.bridgeG.visible=!1,Fn(),fn()})),await wt(.9),re.classList.remove("compact"),await qe({x:n.sx*.5,y:n.sy*.5-(e?.3:.4),zoom:je?e?28:17:e?19:15},1.8),en(Jt,1.4),en(n,1.4);let s=n.bridgeG.userData.mid.clone();od(s.setY(1.4),10),Nt.chime(),await wt(2)},async"new-friend"(){Un(),an("day");let n=hm(mM(),ze.length);ze.push(n),dm(n),n.g.visible=!1,n.hideLabel=!0,n.rise=.001,Fn(),fn(),ge("<b>Ann added you.</b> A new island is on its way."),await qe({x:.2,y:Sc[1]+3,zoom:17},1.4),await wt(.3);for(let e=0;e<3;e++)Cr(n.pos,1.6+e*.5,.9),Nt.tok(e),await wt(.22);n.g.visible=!0,n.g.position.y=-1.6,Nt.splash(),Cr(n.pos,4.2,1.4),pn(n.pos.clone().setY(.2),{n:22,colors:[16777215,12447743,9428208],speed:3,up:5,life:1,size:.1,gravity:9,spread:1.6});let t=EM(n);qe({x:.2,y:Sc[1]+6.4,zoom:22},2.2),await Se(1,e=>{n.g.position.y=-1.6+1.6*e,n.rise=Math.max(.001,Math.min(1,e)),Fn()},_e.back),n.rise=1,Fn(),n.hideLabel=!1,n.label.classList.add("drop"),Nt.pop(),en(n,1.6),fn(),Hs(n.pos.clone().setY(2.2),"+1 island","big"),await t,await wt(.6),ge("A small island. <b>The bridge is there from day one.</b>"),en(Jt,1.4),en(n,1.4),await wt(2.4)},async build(){Un(),an("day");let n=Ir("mei");ge("You send Mei a photo of <b>dinner</b>."),await qe(je?{x:n.sx+.2,y:n.sy+1.2,zoom:11}:{x:n.sx+.9,y:n.sy-2.8,zoom:15},1.3),await wt(.4),await Tc(n,{kind:"food"}),ge("Meals grow a <b>noodle stall</b>. Sport grows a court."),await wt(1.6),ge("Then you walk over and <b>eat there together.</b>"),await ym(n,3.6),await wt(.9)},async bridge(){Un({mei:{lit:!1},sam:{lit:!1},tina:{lit:!1},ken:{lit:!1},lin:{lit:!1},bo:{lit:!1},jay:{lit:!1}}),an("day");let n=Ir("lin");ge("Now <b>send Lin a photo.</b>"),await qe(je?{x:n.sx*.62,y:n.sy*.5-1,zoom:17.5}:{x:1.9,y:-4.9,zoom:16.5},1.3),an("dusk",2),await wt(1.3),Nt.shutter(),fm(),Ye.photos++,fn(),await pm(n,"music"),n.swaps++,ge("Your bridge to Lin <b>lights up.</b>"),await Wu(n),await UM(n),await wt(.9),ge("The lights fade. <b>The bridge always stays.</b>"),an("day",2.6),await nm(n,2.8),await wt(.4)},async label(){Un(),an("day");let n=Ir("jay");ge("Your phone sorts each photo. <b>If unsure, it asks.</b>"),await qe(je?{x:n.sx-1.2,y:n.sy-2,zoom:17}:Nc()?{x:n.sx-4.2,y:n.sy-.6,zoom:14}:{x:n.sx-.6,y:n.sy-2,zoom:15},1.3),await wt(.4),await Tc(n,{kind:"game",autoAsk:2.2,onPick:()=>ge("<b>One tap</b> and game night grows an arcade.")}),await wt(.8)},async mail(){Un(),an("night"),ge("Photos arrive <b>the next morning</b>, like film."),se.x=0,se.y=-3.6,se.zoom=15.5,await wt(1),an("dawn",3.2);let n=Jt.dockEnd.clone(),t=n.clone().addScaledVector(Fi,-13.5);ri.visible=!0,ri.position.copy(t);let e=new P().subVectors(n,t).normalize();ri.rotation.y=Math.atan2(e.x,e.z)-Math.PI/2,Nt.horn();let i=0;await Se(4.2,c=>{ri.position.copy(t).lerp(n,c),ri.position.y=Math.sin(c*30)*.03,ri.rotation.z=Math.sin(c*24)*.05,c-i>.05&&c<.95&&(i=c,Cr(ri.position.clone().addScaledVector(e,-.5),.9,.9))},_e.out),ge("Good morning. <b>The mail boat is here.</b>"),Nt.bell();let s=Mt(.3,.2,.03,16775142),r=Mt(.08,.08,.035,Ft.coral,0,.06,0),a=new te;a.add(s,r),nn.add(a);let o=ri.position.clone().setY(.9),l=Jt.mailbox.getWorldPosition(new P).setY(1.35);for(let c=0;c<3;c++)Nt.pop(),await Se(.55,h=>{a.position.copy(o).lerp(l,h),a.position.y+=Math.sin(h*Math.PI)*1.6,a.rotation.y=h*6,a.scale.setScalar(1.4-.5*h)},_e.inOut),zs(l.clone(),6);nn.remove(a),Jt.mailbox.userData.flag.rotation.x=-1.2,en(Jt,1.6),await wt(.9),OM()},async year(){Un(),an("day");let n=["January","February","March","April","May","June","July","August","September","October","November","December"],t=.85,e={mei:1,ken:1.5,sam:2.1,tina:2.9,lin:3.6,jay:4.5,bo:5.5,nina:7,yu:8.1,leo:10.2},i={};ze.forEach(h=>{i[h.id]=h.lit,h.g.visible=!1,h.hideLabel=!0,h.bridgeG.visible=!1,um(h,0),h.lit=!1,h.thingObjs.forEach(d=>{d.visible=!1})}),Fn(),fn();let s=Et(".me p");s.textContent="January 2026",Ns("winter"),wt(1+1.6*t).then(()=>Ns("spring",1.3)),wt(1+4.7*t).then(()=>Ns("summer",1.3)),wt(1+7.9*t).then(()=>Ns("autumn",1.3)),wt(1+10.6*t).then(()=>{Ns("winter",1.3),jp(22)});let r=He/Ae,a=r<.8;se.x=0,se.y=1.3,se.zoom=24,ge("January. <b>One island: yours.</b>");let o=a?Math.min(74,31.5/r):Math.max(27,30/r*.9);re.classList.add("compact"),re.classList.add("yearing");let l=Et("#month");l.innerHTML="<b>January</b><span>0 photos</span>",qe(je?Di():{x:0,y:a?1.6:1.2,zoom:o},2.4);let c=Ye.photos;Ye.hold=c,Ye.photos=0,fn(),wt(1+1*t).then(()=>Se(11*t,h=>{Ye.photos=Math.round(c*Math.min(1,h)),fn(),l.lastChild.textContent=Ye.photos+" photos"},_e.lin)),await wt(1);for(let h=0;h<12;h++)wt(h*t).then(()=>{s.textContent=n[h]+" 2026",l.firstChild.textContent=n[h],h===1&&ge("Each friend arrives as <b>a small island.</b>"),h===5&&ge("Every photo <b>builds something.</b>"),h===9&&ge("Seasons turn. <b>The bridges stay.</b>")});ze.forEach(h=>{let d=(e[h.id]??6)*t,u=h.bridgeG.userData;wt(d).then(()=>{h.g.visible=!0,h.g.position.y=-1.6,h.rise=.001,Nt.splash(),Cr(h.pos,3.2,.9),Se(.5,p=>{h.g.position.y=-1.6+1.6*p,h.rise=Math.max(.001,Math.min(1,p)),Fn()},_e.back).then(()=>{h.rise=1,Fn(),h.hideLabel=!1,fn()}),h.bridgeG.visible=!0,h.bridgeG.position.y=-1.6,Se(.3,p=>{h.bridgeG.position.y=-1.6+1.6*Math.min(1,p)},_e.out).then(()=>{h.bridgeG.position.y=0})}),h.thingObjs.forEach((p,x)=>{let w=d+.5+x*t*1.15+(x===0?0:.3);wt(Math.min(w,11.2*t)).then(()=>{p.visible=!0,p.scale.setScalar(.001),Nt.pop();let g=p.getWorldPosition(new P);if(zs(g.setY(g.y+.8),5),cs(p,.5,Oi),x>0){Se(.3,b=>{u.lanterns.forEach(E=>{E.on=Math.max(E.on,b)}),h.festK=Math.max(h.festK,b)},_e.out),h.lit=!0,Ya(h),fn();let m=h.litStamp=(h.litStamp||0)+1;wt(t*1.8).then(()=>{h.litStamp===m&&!i[h.id]&&nm(h,.8)})}})})}),await wt(12*t+.4),Ye.photos=c,Ye.hold=null,l.innerHTML="<b>December</b><span>"+c+" photos</span>",ze.forEach(h=>{i[h.id]&&!h.lit&&Wu(h)}),s.textContent="December 2026",ge("December. <b>Your year, built from photos.</b>"),Nt.chime(),en(Jt,1.6),ze.forEach(h=>en(h,1.6)),await wt(2.2)},async seasons(){Un(),an("day");let t=He/Ae<.8,e=Et("#month");re.classList.add("yearing"),re.classList.add("compact"),e.innerHTML="<b>Summer</b><span>Island Pass</span>",ge("Island Pass: <b>your islands follow the seasons.</b>"),await qe(je?Di():{x:0,y:t?-1.6:1,zoom:t?31:24},1.4),await wt(.6);for(let[i,s]of[["autumn","Autumn"],["winter","Winter"],["spring","Spring"],["summer","Summer"]]){Nt.chime(),i==="winter"&&jp(10,4,18);let r=Ns(i,1.1);await wt(.45),e.firstChild.textContent=s,await r,en(Jt,.8),await wt(1.3)}await wt(.6)},async book(){Un(),an("day"),re.classList.add("compact"),ge("December. <b>This is your year.</b>");let n=He/Ae,t=n<.8,e=t?Math.min(72,30.5/n):Math.max(27,30/n*.9);await qe(je?Di():{x:0,y:t?-.5-e*.085/Math.sin(Pr):-1.5,zoom:e},2.2),await wt(.5),await HM()}},is=["friend-view","new-friend","build","bridge","label","mail","year","book"],as=-1;function Os(n=!0){let t=n&&!Bi&&as<is.length-1?is[as+1]:null;document.querySelectorAll("#moments button").forEach(e=>{let i=e.dataset.m===t;e.classList.toggle("next",i),i&&as>=0&&e.parentElement.scrollTo({left:e.offsetLeft-46,behavior:"smooth"})})}async function Ur(n){if(Re||!Rc[n])return;Re=!0,Cc(),Dr(),Ac(n),Os(!1),as=is.indexOf(n),re.classList.add("playing");let t=Tn+1;try{await Rc[n]()}catch(e){console.error(e)}Tn===t&&(Re=!1,re.classList.remove("playing"),Os())}addEventListener("keydown",n=>{if(n.metaKey||n.ctrlKey||n.altKey)return;let t=n.key,e=null;if(t>="1"&&t<="8")e=is[+t-1];else if(t==="9")e="seasons";else if(t===" "||t==="ArrowRight"||t==="PageDown"||t==="Enter")e=is[(as+1)%is.length];else if(t==="ArrowLeft"||t==="PageUp")e=is[Math.max(0,as-1)];else if(t==="Escape"||t==="0"){n.preventDefault(),Bi=!1,as=-1,Os(!1),Za();return}else if(t==="p"||t==="P"){n.preventDefault(),Nn(),Os(!1),Vs();return}else if(t==="c"||t==="C"){n.preventDefault(),Nn(),Os(!1),Vs(fd);return}if(!e)return;if(n.preventDefault(),Nn(),!(t>="1"&&t<="9")&&t!=="ArrowLeft"&&t!=="PageUp"&&!Re&&Et("#book").classList.contains("bound")){kc();return}Ur(e)});var Bi=!1;async function Vs(n=is,t=!1){if(!Re){if(Bi=!0,Os(!1),t){console.log("MOMENT home"),Re=!0,Cc(),Dr(),Ac(""),re.classList.add("playing"),Un(),an("day");let e=He/Ae;se.x=0,se.y=1.3,se.zoom=24*.8,re.classList.add("compact"),ge("Only you see this map. <b>Each friend sees just the island you share.</b>"),await qe(je?Di():{x:0,y:1.2,zoom:e<.8?Math.min(74,31.5/e):27},4.2),await wt(1.2)}for(let e of n){console.log("MOMENT "+e),Re=!0,Cc(),Dr(),Ac(e),re.classList.add("playing");try{await Rc[e]()}catch(i){console.error(i);break}if(e==="mail"){await wt(1.5),wm(0),await wt(1);let i=Et('#mail .mail-reply button[data-q="2"]');i&&i.classList.add("pressed"),await wt(.4),Em(2),await wt(1.3),Et("#mail").classList.remove("open"),await Sm()}e==="book"&&(await wt(7),n.length>6&&(kc(),await wt(4.2))),await wt(n.length>6?1.5:.9)}console.log("MOMENT end"),Bi=!1,Za()}}var fd=["friend-view","new-friend","label","mail","book"];function Za(){Bi=!1,Re=!1,as=-1,Os(!1),re.classList.remove("playing"),Ac(""),ge(""),Cc(),Un(),an("day"),qe(ks,.01)}var Fc=[["food","Mei","noodles",-7],["sport","Leo","basketball",3],["trip","Sam","coast road",-2]],Yu=["Haha","I miss this","Again soon?"],FM='<svg viewBox="0 0 20 20"><path d="M10 17s-7-4.4-7-9.2A3.8 3.8 0 0110 5.600 3.800 3.800 0 0117 7.800C17 12.600 10 17 10 17z" fill="#fff"/></svg>';function OM(){let n=Et("#mail");n.classList.remove("ready"),n.querySelector(".mail-photos").innerHTML=Fc.map(([t,e,i,s],r)=>`<div class="polaroid" data-i="${r}" style="--rot:${s}deg;--i:${r}"><div class="pic">${Gs[t]}</div><p>${e} \xB7 ${i}</p></div>`).join(""),n.querySelector(".mail-reply").innerHTML="<span>Tap a photo to send a quick reply.</span>",n.classList.add("open"),Nt.page(),wt(.5).then(()=>Nt.chime()),wt(1.3).then(()=>n.classList.add("ready"))}async function Sm(){let n=He/Ae,t=n<.8;re.classList.add("compact"),ge("Each photo <b>adds something to that island.</b>"),an("day",1.5),Et("#btn-mail .badge").style.display="none",await qe(je?Di():{x:0,y:t?1.6:1.2,zoom:t?Math.min(74,31.5/n):27},1.2);let e=Jt.mailbox.getWorldPosition(new P).setY(1.3);for(let[,i]of Fc){let s=Ir(i.toLowerCase());!s||!s.g.visible||((async()=>{let r=Mt(.42,.5,.03,16777215);r.castShadow=!1,nn.add(r);let a=s.pos.clone().setY(1.4);Nt.whoosh(),await Se(.6,c=>{r.position.copy(e).lerp(a,c),r.position.y+=Math.sin(c*Math.PI)*3.2,r.rotation.y=c*7,r.scale.setScalar(1.6-.6*c)},_e.inOut),nn.remove(r),r.geometry.dispose();let o=s.queue.shift();if(o){let c=Dc(s,o,{hidden:!0});c.visible=!0;let h=c.getWorldPosition(new P);Nt.pop(),zs(h.clone().setY(h.y+.9),12),Hs(h.clone().setY(h.y+1.3),"+ "+(Ar[o]||o),"pill"),cs(c,.7,Oi)}else Vu(s);s.swaps++,en(s,1.2);let l=s.bridgeG.userData;Se(.5,c=>{l.lanterns.forEach(h=>{h.on=Math.max(h.on,c)}),s.festK=Math.max(s.festK||0,c)},_e.out),s.lit=!0})(),await wt(.5))}await wt(2),Ye.photos+=3,fn()}function wm(n){let t=Et("#mail"),e=[...t.querySelectorAll(".mail-photos .polaroid")];if(!e[n]||e[n].classList.contains("sent"))return;Nt.tap(),t.classList.add("ready"),e.forEach((s,r)=>s.classList.toggle("pick",r===n));let i=t.querySelector(".mail-reply");i.dataset.i=n,i.innerHTML=`<span>Reply to <b>${Fc[n][1]}</b></span><div>${Yu.map((s,r)=>`<button data-q="${r}">${s}</button>`).join("")}</div>`}function Em(n){let t=Et("#mail"),e=t.querySelector(".mail-reply"),i=+e.dataset.i,s=t.querySelectorAll(".mail-photos .polaroid")[i];!s||!Yu[n]||(Nt.pop(),s.classList.remove("pick"),s.classList.add("sent"),s.insertAdjacentHTML("beforeend",`<i class="stamp">${FM}</i>`),e.innerHTML=`<span class="ok">Sent to <b>${Fc[i][1]}</b>: \u201C${Yu[n]}\u201D</span>`)}var BM={mei:"the lighthouse",ken:"library nights",jay:"the arcade",sam:"the coast road",tina:"the big wheel",lin:"front row seats",bo:"Sunday basketball",nina:"coffee runs",yu:"the first concert",leo:"a new island"},Ja=[{n:"Chapter one",h:"Mei and the lighthouse",k:"trip",p:[[{t:"It began with a bowl of beef noodles in March.",s:"It began with beef noodles in March.",k:"food",when:"Mar 8",what:"Dinner \xB7 noodle stall",q:"You: \u201CWorth the queue.\u201D"},{t:"By August there was a lighthouse on her island.",k:"trip",when:"Aug 14",what:"New place \xB7 the coast",q:"Mei: \u201CWe made it!\u201D"}],[{t:"Nine of our photos are from the same noodle stall.",f:"Nine photos. Same noodle stall. Every time.",k:"food",when:"Mar to Dec",what:"Same place \xB7 9 photos",q:"Counted by the app"},{t:"Our bridge was full of lights all summer.",k:"trip",when:"Jun to Aug",what:"Island log \xB7 bridge lights on",q:"31 photos swapped that summer"}]],meta:"86 photos \xB7 3 new places",line:"Same noodle stall next year?",by:"Mei"},{n:"Chapter two",h:"Ken and the library nights",k:"study",p:[[{t:"Finals week built a library on his island, one late photo at a time.",f:"Seven photos in finals week. All seven were of a desk.",k:"study",when:"Jun 10 to 16",what:"Studying \xB7 7 photos",q:"Ken: \u201COne more chapter.\u201D"}],[{t:"The noodle stall next door came from our late dinners.",k:"food",when:"Jun 12",what:"Dinner \xB7 after the library",q:"You: \u201CBrain food.\u201D"},{t:"It opened the night we both passed.",k:"food",when:"Jun 20",what:"Dinner \xB7 results day",q:"Ken: \u201CWe passed!\u201D"}]],meta:"64 photos \xB7 2 buildings",line:"We passed. I still owe you dinner.",by:"Ken"},{n:"Chapter five",h:"Lin, front row",k:"music",p:[[{t:"Two concerts in spring, and one more in December.",s:"Three concerts this year.",k:"music",when:"Mar 2 \xB7 Apr 19 \xB7 Dec 5",what:"Concert \xB7 3 nights",q:"Lin: \u201CFront row!\u201D"}],[{t:"Each time she sent a photo of the stage, the lights on our bridge came on again.",k:"music",when:"Dec 5",what:"Island log \xB7 bridge lights on",q:"After 3 photos that week"}]],meta:"41 photos \xB7 1 stage",line:"Front row again in March.",by:"Lin"}],Bn=0,$e={edits:[{},{},{}],ok:[!1,!0,!0],sent:!1,touched:!1},Tm=(n,t)=>t==="f"?n.f:t==="s"?n.s:n.t,Am=(n,t)=>{let e=$e.ok[t]?"ok":$e.sent?"sent":"draft";return`${n.meta}<b class="${e}">${e==="ok"?`\u2713 Approved by you and ${n.by}`:e==="sent"?`Sent to ${n.by}\u2026`:"Draft \xB7 only you can see this"}</b>${e==="draft"?`<button class="send" type="button">Send to ${n.by} to approve</button>`:""}`},kM=(n,t)=>{let e=0,i=$e.edits[t];return`<div class="stamp" style="--d:.1">${Gs[n.k]}</div><small style="--d:.1">${n.n}</small><h3 style="--d:.2">${n.h}</h3><div class="from" style="--d:.35">Tap a sentence to see its record</div>${n.p.map((s,r)=>`<p style="--d:${.7+r*.35}">${s.map(a=>{let o=i[e];return`<span class="s${o==="out"?" out":""}" data-r="${e++}">${Tm(a,o)}</span>`}).join(" ")}</p>`).join("")}<p class="hand" style="--d:${.7+n.p.length*.35}">\u201C${n.line}\u201D<span>${n.by} wrote this line</span></p><div class="meta" style="--d:${1.05+n.p.length*.35}">${Am(n,t)}</div>`},Wa=0,Oc=()=>Et("#book .bk-inside:not(.bk-leaf)"),rm=(n,t,e)=>{Bc(),Wa++,$e.sent=!1,n.style.setProperty("--b",e+"s"),n.innerHTML=kM(Ja[t],t)};function $u(){let n=Oc().querySelector(".meta");n&&(n.innerHTML=Am(Ja[Bn],Bn))}function Bc(){let n=Et("#rec");n.classList.remove("on"),delete n.dataset.i,document.querySelectorAll("#book .bk-inside:not(.bk-leaf) .s.on").forEach(t=>t.classList.remove("on"))}function Rm(n){let t=Ja[Bn].p.flat()[n],e=$e.edits[Bn][n],i=(s,r)=>`<button type="button" data-a="${s}">${r}</button>`;return`<i>${Gs[t.k]}</i><div><small>Record \xB7 ${t.when}</small><b>${t.what}</b><span>${t.q}</span></div><nav>${e?i("undo",e==="out"?"Put it back":"Undo"):`${t.f?i("f","Funnier"):""}${t.s?i("s","Shorter"):""}${i("out","Leave this out")}`}</nav>`}function Cm(n,t=!0){let e=Et("#book");if(!e.classList.contains("opened"))return;let i=Oc().querySelector(`.s[data-r="${n}"]`);if(!i)return;let s=i.classList.contains("on");if(Bc(),s&&t)return;let r=Et("#rec");i.classList.add("on"),Nt.tap(),r.dataset.i=n,r.innerHTML=Rm(n);let a=e.querySelector(".bk").getBoundingClientRect(),o=re.getBoundingClientRect(),l=He>Ae&&!Nc();r.style.top=(l?a.top-o.top+a.height*.3:a.bottom-o.top+12)+"px",r.style.left=(l?a.right-o.left+22+r.offsetWidth/2:a.left-o.left+a.width/2)+"px",r.classList.remove("on"),r.offsetWidth,r.classList.add("on")}function zM(n,t){let e=Ja[Bn].p.flat()[n],i=$e.edits[Bn];t==="undo"?delete i[n]:i[n]=t;let s=Oc().querySelector(`.s[data-r="${n}"]`);if(!s)return;s.textContent=Tm(e,i[n]),s.classList.toggle("out",i[n]==="out"),s.classList.remove("flash"),s.offsetWidth,s.classList.add("flash"),Nt.pop(),$e.ok[Bn]=!1,$e.sent=!1,$u();let r=Et("#rec");r.classList.contains("on")&&(r.innerHTML=Rm(n))}function Im(){if($e.ok[Bn]||$e.sent)return;Nt.tap(),$e.sent=!0,$u();let n=Wa,t=Bn;wt(1.1).then(()=>{if(n!==Wa)return;$e.ok[t]=!0,$e.sent=!1,$u();let e=Oc().querySelector(".meta b");e&&e.classList.add("pop"),Nt.chime()})}async function Pm(n){let t=Et(`#rec nav button[data-a="${n}"]`);if(!t)return;t.classList.add("pressed"),await wt(.28);let e=+Et("#rec").dataset.i;Number.isNaN(e)||zM(e,n)}async function HM(){let n=Et("#book");ed(),Hu(),ai.render(On,si);let t=Mi.toDataURL("image/jpeg",.9),e=[Jt,...ze].filter(r=>r.g.visible).map(r=>{let a=ls(r.pos.clone().addScaledVector(Fi,-r.r*1.15));return`<span style="left:${(a.x/He*100).toFixed(2)}%;top:${(a.y/Ae*100).toFixed(2)}%">${r.id==="you"?"Home":r.name}</span>`}).join("");n.querySelector(".map-img").src=t,n.querySelector(".map-names").innerHTML=e,n.querySelector(".map-toc ol").innerHTML=ze.filter(r=>r.g.visible).sort((r,a)=>a.swaps-r.swaps).map(r=>`<li><b>${r.name}</b> ${BM[r.id]||""}</li>`).join(""),Bn=0,$e.edits=[{},{},{}],$e.ok=[!1,!0,!0],$e.sent=!1,$e.touched=!1,n.querySelector(".bk-inside").innerHTML="",n.className="open",re.classList.add("booking"),Nt.page(),await wt(.1),n.classList.add("inked"),ge("Your islands become <b>the map in your novel.</b>"),await wt(2.3);let i=n.querySelector(".slot").getBoundingClientRect(),s=re.getBoundingClientRect();n.querySelector(".map-sheet").style.inset=`${i.top-s.top}px ${s.right-i.right}px ${s.bottom-i.bottom}px ${i.left-s.left}px`,n.classList.add("bound"),Nt.whoosh(),ge("One chapter per friend."),await wt(1.4),Nt.thump(),await wt(1.3),n.classList.contains("bound")&&!n.classList.contains("opened")&&(kc(),ge("One chapter per friend. <b>Every fact links to a record.</b>"))}function kc(){let n=Et("#book");if(!n.classList.contains("bound"))return;if(Nt.page(),!n.classList.contains("opened")){rm(n.querySelector(".bk-inside"),0,.75),n.classList.add("opened"),ge("Tap again to turn the page.");let i=Wa,s=()=>i===Wa&&!$e.touched&&n.classList.contains("opened");wt(2.6).then(()=>(s()&&Cm(2,!1),wt(1))).then(()=>{if(s()&&Et("#rec").classList.contains("on"))return ge("Tap to change it. <b>Mei must approve.</b>"),Pm("f")}).then(()=>wt(1)).then(()=>{s()&&(Bc(),Im())});return}let t=n.querySelector(".bk-inside"),e=n.querySelector(".bk-leaf");e.getAnimations().forEach(i=>i.cancel()),e.innerHTML=t.innerHTML,e.style.display="block",Bn=(Bn+1)%Ja.length,rm(t,Bn,.5),e.animate([{transform:"rotateY(0deg)"},{transform:"rotateY(-150deg)"}],{duration:750,easing:"cubic-bezier(.5,0,.2,1)"}).onfinish=()=>{e.style.display="none"}}function Cc(){Et("#mail").classList.remove("open"),Bc(),Et("#book").className="",Et("#book .map-sheet").style.inset="",re.classList.remove("booking"),mm(),LM(),PM()}var Mc=(n,t,e)=>Math.max(t,Math.min(e,n)),qn=new Map,Zu=0,Ju=0,Lm=0,Dm=0,Nm=0,Ku=!1;Mi.addEventListener("pointerdown",n=>{Nn(),zc=!0,je&&!Re&&re.classList.remove("yearing"),n.isPrimary?(qn.clear(),Ku=!1,Dm=n.clientX,Nm=n.clientY,Re||Ou++):Ku=!0;try{Mi.setPointerCapture(n.pointerId)}catch{}if(qn.set(n.pointerId,{x:n.clientX,y:n.clientY}),Zu=0,qn.size===2){let[t,e]=[...qn.values()];Ju=Math.hypot(t.x-e.x,t.y-e.y),Lm=se.zoom}});Mi.addEventListener("pointermove",n=>{let t=qn.get(n.pointerId);if(!t||Re){t&&(t.x=n.clientX,t.y=n.clientY);return}let e=n.clientX-t.x,i=n.clientY-t.y;if(t.x=n.clientX,t.y=n.clientY,qn.size===1){Zu+=Math.abs(e)+Math.abs(i);let s=td()/Ae;se.x=Mc(se.x-e*s,-14,14),se.y=Mc(se.y+i*s/Math.sin(Pr),-19,14)}else if(qn.size===2){let[s,r]=[...qn.values()],a=Math.hypot(s.x-r.x,s.y-r.y);Ju>0&&(se.zoom=Mc(Lm*Ju/a,11,60)),Zu+=10}});Mi.addEventListener("pointerup",n=>{let t=qn.has(n.pointerId);qn.delete(n.pointerId),!(!t||Re)&&!Ku&&qn.size===0&&Math.hypot(n.clientX-Dm,n.clientY-Nm)<12&&GM(n.clientX,n.clientY)});Mi.addEventListener("pointercancel",n=>qn.delete(n.pointerId));window.addEventListener("pointerdown",()=>{zc=!0},{passive:!0});window.addEventListener("pointerup",Nn,{passive:!0});window.addEventListener("touchend",Nn,{passive:!0});Mi.addEventListener("wheel",n=>{n.preventDefault(),!Re&&(se.zoom=Mc(se.zoom*(1+Math.sign(n.deltaY)*.08),11,60))},{passive:!1});function GM(n,t){let e=re.getBoundingClientRect(),i=n-e.left,s=t-e.top,r=Ae/td();if(mn){let l=null,c=2116;if(mn.thingObjs.forEach(h=>{let d=h.getWorldPosition(new P),u=ls(d.setY(d.y+.6)),p=(i-u.x)**2+(s-u.y)**2;p<c&&(c=p,l=h)}),l){dd(mn,l);return}}let a=null,o=1e9;ze.forEach(l=>{if(!l.g.visible)return;let c=ls(l.pos.clone().setY(.6)),h=(i-c.x)/(l.r*1.15*r),d=(s-c.y)/(l.r*1*r),u=h*h+d*d;u<1&&u<o&&(o=u,a=l)}),a&&a!==mn?Uc(a):!a&&mn&&bm()}document.querySelectorAll("#moments button").forEach(n=>n.addEventListener("click",()=>{Nn(),Nt.tap(),n.dataset.m==="free"?(Bi=!1,Za()):n.dataset.m==="all"?Vs():n.dataset.m==="cut"?Vs(fd):Ur(n.dataset.m)}));Et("#sheet .s-send").addEventListener("click",async()=>{if(Nn(),Re||!mn)return;let n=mn,t=Tn;Re=!0,Dr();try{await qe({x:n.sx,y:n.sy-1.6,zoom:14},.4);let e=await CM(n);if(t!==Tn)return;if(e){let i=!!(n.ask&&e==="game"),s=await IM(n,e,i);if(t!==Tn)return;s&&(i&&(n.ask=!1),await Tc(n,{kind:s,picked:!0,pic:$a}))}}catch(e){console.error(e)}t===Tn&&(Re=!1,vm(n),qe(Mm(n),.5))});Et("#pick").addEventListener("click",n=>{let t=n.target.closest("button");!t||!rs||(Nt.tap(),t.classList.contains("pick-x")?rs(null):(t.classList.add("pressed"),$a=t.querySelector(".pic").innerHTML,rs(t.dataset.k)))});Et("#sheet .s-close").addEventListener("click",()=>{Nt.tap(),bm()});Et("#sheet .s-things").addEventListener("click",n=>{let t=n.target.closest("button");!t||!mn||Re||dd(mn,mn.thingObjs[+t.dataset.i])});Et("#sure").addEventListener("click",n=>{let t=n.target.closest("button");!t||!Fs||(t.classList.contains("pick-x")?(Nt.tap(),Fs(null)):Fs(t))});Et("#ask").addEventListener("click",n=>{let t=n.target.closest("button");t&&ns&&ns(t.dataset.k)});Et("#btn-cam").addEventListener("click",()=>{if(Nn(),!Re){if(mn){Et("#sheet .s-send").click();return}Uc(Ir("mei")||ze[0])}});Et("#btn-mail").addEventListener("click",()=>{Nn(),Nt.tap(),Re||Ur("mail")});Et("#btn-book").addEventListener("click",()=>{Nn(),Nt.tap(),Re||Ur("book")});Et("#mail .mail-photos").addEventListener("click",n=>{if(Bi)return;let t=n.target.closest(".polaroid");t&&wm(+t.dataset.i)});Et("#mail .mail-reply").addEventListener("click",n=>{if(Bi)return;let t=n.target.closest("button");t&&Em(+t.dataset.q)});Et("#mail .mail-ok").addEventListener("click",()=>{if(Bi)return;Re=!0,Nt.tap(),Et("#mail").classList.remove("open");let n=Tn;Sm().then(()=>qe(ks,1.4)).then(()=>{n===Tn&&(re.classList.remove("compact"),Re=!1,re.classList.remove("playing"),ge(""))})});Et("#book .bk").addEventListener("click",n=>{if($e.touched=!0,n.target.closest(".bk-inside:not(.bk-leaf) .send")){Im();return}let t=n.target.closest(".bk-inside:not(.bk-leaf) .s");if(t){Cm(+t.dataset.r);return}kc()});Et("#rec").addEventListener("click",n=>{$e.touched=!0;let t=n.target.closest("button[data-a]");t&&Pm(t.dataset.a)});Et("#book .book-close").addEventListener("click",()=>{Nt.tap(),Za()});Et("#btn-sound").addEventListener("click",()=>{Nn(),$p(!Uu()),Et("#btn-sound").classList.toggle("off",Uu())});var Qu=performance.now(),os=0,Um=.05,Nr=!1;function VM(n){for(let t of document.getAnimations())try{if(t.playState==="finished")continue;t.pause();let e=(Number(t.currentTime)||0)+n,i=t.effect?t.effect.getComputedTiming().endTime:1/0;Number.isFinite(i)&&e>=i?t.finish():t.currentTime=e}catch{}}function Fm(n){os+=n,uM(n),bM(n);for(let t of Yn)t(os,n)}var Rr=0,Fu=0,_c=0,Ic=!1,zc=!1;function WM(n){if(!zc||n>.1||(Rr++,Rr<=40)||(Fu+=n,Rr<130))return;let t=Fu/(Rr-40);Rr=0,Fu=0,t>.042&&_c<2?(_c++,ai.setPixelRatio(Math.min(window.devicePixelRatio||1,_c===1?1.5:1)),_c===2&&(sn.shadow.mapSize.set(1024,1024),sn.shadow.map&&(sn.shadow.map.dispose(),sn.shadow.map=null)),Lc(),Ka()):t<=.042&&(Rr=-1e5)}var Hc=!1;Mi.addEventListener("webglcontextlost",n=>{n.preventDefault(),Hc=!0});Mi.addEventListener("webglcontextrestored",()=>{Hc=!1;try{Va.forEach(n=>{n.needsUpdate=!0}),sn.shadow.needsUpdate=!0,Lc(),Nr||Ka()}catch{location.reload()}});document.addEventListener("visibilitychange",()=>{document.hidden||(Qu=performance.now(),setTimeout(()=>{(Hc||ai.getContext().isContextLost())&&location.reload()},2500))});function Om(n){let t=(n-Qu)/1e3,e=Math.min(Um,t);if(Qu=n,requestAnimationFrame(Om),!Nr&&(Fm(e),Hc||Ka(),WM(t),!Ic)){Ic=!0;let i=Et("#splash");i&&(i.classList.add("gone"),setTimeout(()=>i.remove(),700))}}var XM=0;function Ka(){if(re.classList.contains("booking")&&!Nr){Hu();return}((XM++&1)===0||Nr)&&(sn.shadow.needsUpdate=!0);let n=bc.glow;for(let t of Va)t.emissive.set(t.userData.glowColor||Ft.glow),t.emissiveIntensity=(t.userData.base||0)+n*1.25;for(let t of sd)t.opacity=Math.max(0,n-.15)*.22;for(let t of ze){let e=t.bridgeG.userData;for(let r of e.lanterns){let a=r.on,o=a>.02;r.bulb.visible=o,r.sprite.visible=o,o&&(r.bulb.scale.setScalar(Math.max(.001,a)),r.mat.emissiveIntensity=Math.min(1,a)*(.9+n*1.4),r.sprite.material.opacity=Math.min(1,a)*(.18+n*.28)*(.92+.08*Math.sin(os*3+r.t*20)),r.sprite.scale.setScalar(.95+n*.6))}let i=t.festK;for(let r of e.lanterns)r.on>i&&(i=r.on);e.gLP.visible=i>.02;let s=t.festK;e.fest.visible=s>.02,e.fest.visible&&(e.fest.scale.setScalar(s),e.fest.position.copy(e.mid).multiplyScalar(1-s))}Xa.material.uniforms.t.value=os,ed(),ai.render(On,si),Hu()}Un();an("day");ed();requestAnimationFrame(Om);var Lr=!1;function qM(){let n=He/Ae;je?Object.assign(se,Di(),{zoom:nd()*1.12}):(se.x=0,se.y=1.2,se.zoom=n<.8?Math.min(74,31.5/n):30),re.classList.add("compact");let t=[...ze].sort((e,i)=>Math.hypot(e.sx,e.sy)-Math.hypot(i.sx,i.sy));ze.forEach(e=>{e.g.visible=!1,e.bridgeG.visible=!1,e.hideLabel=!0}),Fn(),t.forEach((e,i)=>wt(.5+i*.11).then(()=>(e.g.visible=!0,e.bridgeG.visible=!0,e.g.position.y=-1.6,e.bridgeG.position.y=-1.6,e.rise=.001,i%2===0&&Nt.pop(),Se(.45,s=>{e.g.position.y=-1.6+1.6*s,e.bridgeG.position.y=-1.6+1.6*Math.min(1,s),e.rise=Math.max(.001,Math.min(1,s)),Fn()},_e.back))).then(()=>{e.g.position.y=0,e.bridgeG.position.y=0,e.rise=1,e.hideLabel=!1,Fn()})),wt(.5+t.length*.11+.8).then(()=>{if(!Re&&!mn&&!zc)return qe(ks,2)}).then(()=>{if(re.classList.remove("compact"),!(Re||mn))return ge("Drag to look around. <b>Tap an island.</b>"),Lr=!0,wt(5).then(()=>{Lr&&(Lr=!1,Re||ge(""))})})}qM();var Bm=()=>{let n=location.hash.replace("#","");Rc[n]?Ur(n):n==="play-all"&&Vs()};window.addEventListener("hashchange",Bm);setTimeout(Bm,400);window.__isle={info:()=>({calls:ai.info.render.calls,tris:ai.info.render.triangles}),set maxDt(n){Um=n},set manual(n){Nr=n},async advance(n,t=30){let e=Math.max(1,Math.round(n*t));for(let i=0;i<e;i++)Fm(1/t),await new Promise(s=>setTimeout(s,0)),VM(1e3/t);Ka()},playAll:Vs,playCut:()=>Vs(fd),play:Ur,free:Za,cam:se,setTime:an,reset:Un,clean:n=>{zu=n!==!1,re.classList.toggle("clean",zu)},nochips:n=>re.classList.toggle("nochips",n!==!1),menu:n=>re.classList.toggle("nomenu",n===!1),get busy(){return Re},friends:()=>ze,sendPhoto:Tc,flyTo:qe,focusFriend:Uc,showPhotos:dd,faceOf:ud};
