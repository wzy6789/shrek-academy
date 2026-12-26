(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Xl=0,Zo=1,ql=2;var Vi=1,Jl=2,ni=3,ra=0,It=1,Yt=2,An=0,ai=1,Qo=2,$o=3,ec=4,Kl=5;var va=100,Yl=101,Zl=102,Ql=103,$l=104,eh=200,th=201,nh=202,ah=203,tc=204,nc=205,ih=206,sh=207,rh=208,oh=209,ch=210,lh=211,hh=212,dh=213,fh=214,Ds=0,Us=1,Ls=2,qa=3,Os=4,Bs=5,zs=6,js=7,ac=0,uh=1,ph=2,mn=0,ic=1,sc=2,rc=3,oc=4,cc=5,lc=6,hc=7;var dc=300,oa=301,_a=302,hr=303,dr=304,Gi=306,$n=1e3,an=1001,Hs=1002,ut=1003,bh=1004;var Wi=1005;var ct=1006,fr=1007;var Ln=1008,fc=1008,Zt=1009,uc=1010,pc=1011,ii=1012,ur=1013,Qt=1014,kt=1015,Vt=1016,pr=1017,br=1018,si=1020,bc=35902,mc=35899,gc=1021,xc=1022,Gt=1023,_n=1026,ca=1027,mr=1028,gr=1029,la=1030,xr=1031;var yr=1033,Xi=33776,qi=33777,Ji=33778,Ki=33779,vr=35840,_r=35841,Mr=35842,Sr=35843,wr=36196,Ar=37492,Er=37496,Tr=37488,Rr=37489,Yi=37490,Cr=37491,Ir=37808,kr=37809,Pr=37810,Fr=37811,Nr=37812,Dr=37813,Ur=37814,Lr=37815,Or=37816,Br=37817,zr=37818,jr=37819,Hr=37820,Vr=37821,Gr=36492,Wr=36494,Xr=36495,qr=36283,Jr=36284,Zi=36285,Kr=36286;var Mi=2300,Vs=2301,Fs=2302,Vo=2303,Go=2400,Wo=2401,Xo=2402;var mh=3200;var yc=0,gh=1,On="",At="srgb",ga="srgb-linear",Si="linear",et="srgb";var Ns=7680;var xh=519,yh=512,vh=513,_h=514,Yr=515,Mh=516,Sh=517,Zr=518,wh=519,Ah=35044,vc=35048;var _c="300 es",un=2e3,wi=2001;function Bd(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function zd(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}function Ja(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Eh(){let a=Ja("canvas");return a.style.display="block",a}var _l={},Ka=null;function Mc(...a){let e="THREE."+a.shift();Ka?Ka("log",e,...a):console.log(e,...a)}function Th(a){let e=a[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=a[1];t&&t.isStackTrace?a[0]+=" "+t.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function Ie(...a){a=Th(a);let e="THREE."+a.shift();if(Ka)Ka("warn",e,...a);else{let t=a[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...a)}}function Fe(...a){a=Th(a);let e="THREE."+a.shift();if(Ka)Ka("error",e,...a);else{let t=a[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...a)}}function ma(...a){let e=a.join(" ");e in _l||(_l[e]=!0,Ie(...a))}function Rh(a,e,t){return new Promise(function(n,i){function s(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:i();break;case a.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Ch={[Ds]:Us,[Ls]:zs,[Os]:js,[qa]:Bs,[Us]:Ds,[zs]:Ls,[js]:Os,[Bs]:qa},Mn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ml=1234567,vi=Math.PI/180,Ya=180/Math.PI;function ri(){let a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nt[a&255]+Nt[a>>8&255]+Nt[a>>16&255]+Nt[a>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function Ve(a,e,t){return Math.max(e,Math.min(t,a))}function Sc(a,e){return(a%e+e)%e}function jd(a,e,t,n,i){return n+(a-e)*(i-n)/(t-e)}function Hd(a,e,t){return a!==e?(t-a)/(e-a):0}function _i(a,e,t){return(1-t)*a+t*e}function Vd(a,e,t,n){return _i(a,e,1-Math.exp(-t*n))}function Gd(a,e=1){return e-Math.abs(Sc(a,e*2)-e)}function Wd(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*(3-2*a))}function Xd(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*a*(a*(a*6-15)+10))}function qd(a,e){return a+Math.floor(Math.random()*(e-a+1))}function Jd(a,e){return a+Math.random()*(e-a)}function Kd(a){return a*(.5-Math.random())}function Yd(a){a!==void 0&&(Ml=a);let e=Ml+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zd(a){return a*vi}function Qd(a){return a*Ya}function $d(a){return a>0&&Number.isInteger(a)&&2**Math.round(Math.log2(a))===a}function ef(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function tf(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function nf(a,e,t,n,i){let s=Math.cos,r=Math.sin,o=s(t/2),c=r(t/2),l=s((e+n)/2),f=r((e+n)/2),p=s((e-n)/2),h=r((e-n)/2),u=s((n-e)/2),g=r((n-e)/2);switch(i){case"XYX":a.set(o*f,c*p,c*h,o*l);break;case"YZY":a.set(c*h,o*f,c*p,o*l);break;case"ZXZ":a.set(c*p,c*h,o*f,o*l);break;case"XZX":a.set(o*f,c*g,c*u,o*l);break;case"YXY":a.set(c*u,o*f,c*g,o*l);break;case"ZYZ":a.set(c*g,c*u,o*f,o*l);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ga(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:case Uint8ClampedArray:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function jt(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Qr={DEG2RAD:vi,RAD2DEG:Ya,generateUUID:ri,clamp:Ve,euclideanModulo:Sc,mapLinear:jd,inverseLerp:Hd,lerp:_i,damp:Vd,pingpong:Gd,smoothstep:Wd,smootherstep:Xd,randInt:qd,randFloat:Jd,randFloatSpread:Kd,seededRandom:Yd,degToRad:Zd,radToDeg:Qd,isPowerOfTwo:$d,ceilPowerOfTwo:ef,floorPowerOfTwo:tf,setQuaternionFromProperEuler:nf,normalize:jt,denormalize:Ga},Rc=class Rc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rc.prototype.isVector2=!0;var Xe=Rc,sn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let c=n[i+0],l=n[i+1],f=n[i+2],p=n[i+3],h=s[r+0],u=s[r+1],g=s[r+2],x=s[r+3];if(p!==x||c!==h||l!==u||f!==g){let b=c*h+l*u+f*g+p*x;b<0&&(h=-h,u=-u,g=-g,x=-x,b=-b);let d=1-o;if(b<.9995){let m=Math.acos(b),M=Math.sin(m);d=Math.sin(d*m)/M,o=Math.sin(o*m)/M,c=c*d+h*o,l=l*d+u*o,f=f*d+g*o,p=p*d+x*o}else{c=c*d+h*o,l=l*d+u*o,f=f*d+g*o,p=p*d+x*o;let m=1/Math.sqrt(c*c+l*l+f*f+p*p);c*=m,l*=m,f*=m,p*=m}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,i,s,r){let o=n[i],c=n[i+1],l=n[i+2],f=n[i+3],p=s[r],h=s[r+1],u=s[r+2],g=s[r+3];return e[t]=o*g+f*p+c*u-l*h,e[t+1]=c*g+f*h+l*p-o*u,e[t+2]=l*g+f*u+o*h-c*p,e[t+3]=f*g-o*p-c*h-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(n/2),f=o(i/2),p=o(s/2),h=c(n/2),u=c(i/2),g=c(s/2);switch(r){case"XYZ":this._x=h*f*p+l*u*g,this._y=l*u*p-h*f*g,this._z=l*f*g+h*u*p,this._w=l*f*p-h*u*g;break;case"YXZ":this._x=h*f*p+l*u*g,this._y=l*u*p-h*f*g,this._z=l*f*g-h*u*p,this._w=l*f*p+h*u*g;break;case"ZXY":this._x=h*f*p-l*u*g,this._y=l*u*p+h*f*g,this._z=l*f*g+h*u*p,this._w=l*f*p-h*u*g;break;case"ZYX":this._x=h*f*p-l*u*g,this._y=l*u*p+h*f*g,this._z=l*f*g-h*u*p,this._w=l*f*p+h*u*g;break;case"YZX":this._x=h*f*p+l*u*g,this._y=l*u*p+h*f*g,this._z=l*f*g-h*u*p,this._w=l*f*p-h*u*g;break;case"XZY":this._x=h*f*p-l*u*g,this._y=l*u*p-h*f*g,this._z=l*f*g+h*u*p,this._w=l*f*p+h*u*g;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],c=t[9],l=t[2],f=t[6],p=t[10],h=n+o+p;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-c)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>o&&n>p){let u=2*Math.sqrt(1+n-o-p);this._w=(f-c)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(o>p){let u=2*Math.sqrt(1+o-n-p);this._w=(s-l)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(c+f)/u}else{let u=2*Math.sqrt(1+p-n-o);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(c+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ve(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,r=e._w,o=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+r*o+i*l-s*c,this._y=i*f+r*c+s*o-n*l,this._z=s*f+r*l+n*c-i*o,this._w=r*f-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,r=-r,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,t=Math.sin(t*l)/f,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+r*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Cc=class Cc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*i-o*n),f=2*(o*t-s*i),p=2*(s*n-r*t);return this.x=t+c*l+r*p-o*f,this.y=n+c*f+o*l-s*p,this.z=i+c*p+s*f-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,r=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*r-n*c,this.z=n*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return So.copy(this).projectOnVector(e),this.sub(So)}reflect(e){return this.sub(So.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cc.prototype.isVector3=!0;var G=Cc,So=new G,Sl=new sn,Ic=class Ic{constructor(e,t,n,i,s,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,o,c,l)}set(e,t,n,i,s,r,o,c,l){let f=this.elements;return f[0]=e,f[1]=i,f[2]=o,f[3]=t,f[4]=s,f[5]=c,f[6]=n,f[7]=r,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],f=n[4],p=n[7],h=n[2],u=n[5],g=n[8],x=i[0],b=i[3],d=i[6],m=i[1],M=i[4],v=i[7],S=i[2],_=i[5],E=i[8];return s[0]=r*x+o*m+c*S,s[3]=r*b+o*M+c*_,s[6]=r*d+o*v+c*E,s[1]=l*x+f*m+p*S,s[4]=l*b+f*M+p*_,s[7]=l*d+f*v+p*E,s[2]=h*x+u*m+g*S,s[5]=h*b+u*M+g*_,s[8]=h*d+u*v+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return t*r*f-t*o*l-n*s*f+n*o*c+i*s*l-i*r*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],f=e[8],p=f*r-o*l,h=o*c-f*s,u=l*s-r*c,g=t*p+n*h+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=p*x,e[1]=(i*l-f*n)*x,e[2]=(o*n-i*r)*x,e[3]=h*x,e[4]=(f*t-i*c)*x,e[5]=(i*s-o*t)*x,e[6]=u*x,e[7]=(n*c-l*t)*x,e[8]=(r*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*r+l*o)+r+e,-i*l,i*c,-i*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return ma("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wo.makeScale(e,t)),this}rotate(e){return ma("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wo.makeRotation(-e)),this}translate(e,t){return ma("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ic.prototype.isMatrix3=!0;var Ue=Ic,wo=new Ue,wl=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Al=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function af(){let a={enabled:!0,workingColorSpace:ga,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===et&&(i.r=Un(i.r),i.g=Un(i.g),i.b=Un(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===et&&(i.r=Wa(i.r),i.g=Wa(i.g),i.b=Wa(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===On?Si:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ma("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ma("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[ga]:{primaries:e,whitePoint:n,transfer:Si,toXYZ:wl,fromXYZ:Al,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:n,transfer:et,toXYZ:wl,fromXYZ:Al,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),a}var We=af();function Un(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Wa(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var Ca,Gs=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ca===void 0&&(Ca=Ja("canvas")),Ca.width=e.width,Ca.height=e.height;let i=Ca.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ca}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ja("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Un(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Un(t[n]/255)*255):t[n]=Un(t[n]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sf=0,Za=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(Ao(i[r].image)):s.push(Ao(i[r]))}else s=Ao(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ao(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Gs.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var rf=0,Eo=new G,Ht=class a extends Mn{constructor(e=a.DEFAULT_IMAGE,t=a.DEFAULT_MAPPING,n=an,i=an,s=ct,r=Ln,o=Gt,c=Zt,l=a.DEFAULT_ANISOTROPY,f=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=ri(),this.name="",this.source=new Za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Eo).x}get height(){return this.source.getSize(Eo).y}get depth(){return this.source.getSize(Eo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $n:e.x=e.x-Math.floor(e.x);break;case an:e.x=e.x<0?0:1;break;case Hs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $n:e.y=e.y-Math.floor(e.y);break;case an:e.y=e.y<0?0:1;break;case Hs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=dc;Ht.DEFAULT_ANISOTROPY=1;var kc=class kc{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],f=c[4],p=c[8],h=c[1],u=c[5],g=c[9],x=c[2],b=c[6],d=c[10];if(Math.abs(f-h)<.01&&Math.abs(p-x)<.01&&Math.abs(g-b)<.01){if(Math.abs(f+h)<.1&&Math.abs(p+x)<.1&&Math.abs(g+b)<.1&&Math.abs(l+u+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,v=(u+1)/2,S=(d+1)/2,_=(f+h)/4,E=(p+x)/4,y=(g+b)/4;return M>v&&M>S?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=_/n,s=E/n):v>S?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=_/i,s=y/i):S<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(S),n=E/s,i=y/s),this.set(n,i,s,t),this}let m=Math.sqrt((b-g)*(b-g)+(p-x)*(p-x)+(h-f)*(h-f));return Math.abs(m)<.001&&(m=1),this.x=(b-g)/m,this.y=(p-x)/m,this.z=(h-f)/m,this.w=Math.acos((l+u+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this.w=Ve(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this.w=Ve(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kc.prototype.isVector4=!0;var pt=kc,Ws=class extends Mn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let i={width:e,height:t,depth:n.depth},s=new Ht(i),r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Za(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lt=class extends Ws{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ai=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ut,this.minFilter=ut,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xs=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ut,this.minFilter=ut,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lr=class lr{constructor(e,t,n,i,s,r,o,c,l,f,p,h,u,g,x,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,o,c,l,f,p,h,u,g,x,b)}set(e,t,n,i,s,r,o,c,l,f,p,h,u,g,x,b){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=s,d[5]=r,d[9]=o,d[13]=c,d[2]=l,d[6]=f,d[10]=p,d[14]=h,d[3]=u,d[7]=g,d[11]=x,d[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lr().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ia.setFromMatrixColumn(e,0).length(),s=1/Ia.setFromMatrixColumn(e,1).length(),r=1/Ia.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),f=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let h=r*f,u=r*p,g=o*f,x=o*p;t[0]=c*f,t[4]=-c*p,t[8]=l,t[1]=u+g*l,t[5]=h-x*l,t[9]=-o*c,t[2]=x-h*l,t[6]=g+u*l,t[10]=r*c}else if(e.order==="YXZ"){let h=c*f,u=c*p,g=l*f,x=l*p;t[0]=h+x*o,t[4]=g*o-u,t[8]=r*l,t[1]=r*p,t[5]=r*f,t[9]=-o,t[2]=u*o-g,t[6]=x+h*o,t[10]=r*c}else if(e.order==="ZXY"){let h=c*f,u=c*p,g=l*f,x=l*p;t[0]=h-x*o,t[4]=-r*p,t[8]=g+u*o,t[1]=u+g*o,t[5]=r*f,t[9]=x-h*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){let h=r*f,u=r*p,g=o*f,x=o*p;t[0]=c*f,t[4]=g*l-u,t[8]=h*l+x,t[1]=c*p,t[5]=x*l+h,t[9]=u*l-g,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){let h=r*c,u=r*l,g=o*c,x=o*l;t[0]=c*f,t[4]=x-h*p,t[8]=g*p+u,t[1]=p,t[5]=r*f,t[9]=-o*f,t[2]=-l*f,t[6]=u*p+g,t[10]=h-x*p}else if(e.order==="XZY"){let h=r*c,u=r*l,g=o*c,x=o*l;t[0]=c*f,t[4]=-p,t[8]=l*f,t[1]=h*p+x,t[5]=r*f,t[9]=u*p-g,t[2]=g*p-u,t[6]=o*f,t[10]=x*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(of,e,cf)}lookAt(e,t,n){let i=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),qn.crossVectors(n,Xt),qn.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),qn.crossVectors(n,Xt)),qn.normalize(),ds.crossVectors(Xt,qn),i[0]=qn.x,i[4]=ds.x,i[8]=Xt.x,i[1]=qn.y,i[5]=ds.y,i[9]=Xt.y,i[2]=qn.z,i[6]=ds.z,i[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],f=n[1],p=n[5],h=n[9],u=n[13],g=n[2],x=n[6],b=n[10],d=n[14],m=n[3],M=n[7],v=n[11],S=n[15],_=i[0],E=i[4],y=i[8],A=i[12],R=i[1],k=i[5],F=i[9],P=i[13],C=i[2],I=i[6],D=i[10],U=i[14],V=i[3],O=i[7],j=i[11],q=i[15];return s[0]=r*_+o*R+c*C+l*V,s[4]=r*E+o*k+c*I+l*O,s[8]=r*y+o*F+c*D+l*j,s[12]=r*A+o*P+c*U+l*q,s[1]=f*_+p*R+h*C+u*V,s[5]=f*E+p*k+h*I+u*O,s[9]=f*y+p*F+h*D+u*j,s[13]=f*A+p*P+h*U+u*q,s[2]=g*_+x*R+b*C+d*V,s[6]=g*E+x*k+b*I+d*O,s[10]=g*y+x*F+b*D+d*j,s[14]=g*A+x*P+b*U+d*q,s[3]=m*_+M*R+v*C+S*V,s[7]=m*E+M*k+v*I+S*O,s[11]=m*y+M*F+v*D+S*j,s[15]=m*A+M*P+v*U+S*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],c=e[9],l=e[13],f=e[2],p=e[6],h=e[10],u=e[14],g=e[3],x=e[7],b=e[11],d=e[15],m=c*u-l*h,M=o*u-l*p,v=o*h-c*p,S=r*u-l*f,_=r*h-c*f,E=r*p-o*f;return t*(x*m-b*M+d*v)-n*(g*m-b*S+d*_)+i*(g*M-x*S+d*E)-s*(g*v-x*_+b*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],o=e[9],c=e[2],l=e[6],f=e[10];return t*(r*f-o*l)-n*(s*f-o*c)+i*(s*l-r*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],f=e[8],p=e[9],h=e[10],u=e[11],g=e[12],x=e[13],b=e[14],d=e[15],m=t*o-n*r,M=t*c-i*r,v=t*l-s*r,S=n*c-i*o,_=n*l-s*o,E=i*l-s*c,y=f*x-p*g,A=f*b-h*g,R=f*d-u*g,k=p*b-h*x,F=p*d-u*x,P=h*d-u*b,C=m*P-M*F+v*k+S*R-_*A+E*y;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/C;return e[0]=(o*P-c*F+l*k)*I,e[1]=(i*F-n*P-s*k)*I,e[2]=(x*E-b*_+d*S)*I,e[3]=(h*_-p*E-u*S)*I,e[4]=(c*R-r*P-l*A)*I,e[5]=(t*P-i*R+s*A)*I,e[6]=(b*v-g*E-d*M)*I,e[7]=(f*E-h*v+u*M)*I,e[8]=(r*F-o*R+l*y)*I,e[9]=(n*R-t*F-s*y)*I,e[10]=(g*_-x*v+d*m)*I,e[11]=(p*v-f*_-u*m)*I,e[12]=(o*A-r*k-c*y)*I,e[13]=(t*k-n*A+i*y)*I,e[14]=(x*M-g*S-b*m)*I,e[15]=(f*S-p*M+h*m)*I,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,r=e.x,o=e.y,c=e.z,l=s*r,f=s*o;return this.set(l*r+n,l*o-i*c,l*c+i*o,0,l*o+i*c,f*o+n,f*c-i*r,0,l*c-i*o,f*c+i*r,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,r=t._y,o=t._z,c=t._w,l=s+s,f=r+r,p=o+o,h=s*l,u=s*f,g=s*p,x=r*f,b=r*p,d=o*p,m=c*l,M=c*f,v=c*p,S=n.x,_=n.y,E=n.z;return i[0]=(1-(x+d))*S,i[1]=(u+v)*S,i[2]=(g-M)*S,i[3]=0,i[4]=(u-v)*_,i[5]=(1-(h+d))*_,i[6]=(b+m)*_,i[7]=0,i[8]=(g+M)*E,i[9]=(b-m)*E,i[10]=(1-(h+x))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Ia.set(i[0],i[1],i[2]).length(),o=Ia.set(i[4],i[5],i[6]).length(),c=Ia.set(i[8],i[9],i[10]).length();s<0&&(r=-r),ln.copy(this);let l=1/r,f=1/o,p=1/c;return ln.elements[0]*=l,ln.elements[1]*=l,ln.elements[2]*=l,ln.elements[4]*=f,ln.elements[5]*=f,ln.elements[6]*=f,ln.elements[8]*=p,ln.elements[9]*=p,ln.elements[10]*=p,t.setFromRotationMatrix(ln),n.x=r,n.y=o,n.z=c,this}makePerspective(e,t,n,i,s,r,o=un,c=!1){let l=this.elements,f=2*s/(t-e),p=2*s/(n-i),h=(t+e)/(t-e),u=(n+i)/(n-i),g,x;if(c)g=s/(r-s),x=r*s/(r-s);else if(o===un)g=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(o===wi)g=-r/(r-s),x=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=p,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=un,c=!1){let l=this.elements,f=2/(t-e),p=2/(n-i),h=-(t+e)/(t-e),u=-(n+i)/(n-i),g,x;if(c)g=1/(r-s),x=r/(r-s);else if(o===un)g=-2/(r-s),x=-(r+s)/(r-s);else if(o===wi)g=-1/(r-s),x=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=p,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};lr.prototype.isMatrix4=!0;var Ye=lr,Ia=new G,ln=new Ye,of=new G(0,0,0),cf=new G(1,1,1),qn=new G,ds=new G,Xt=new G,El=new Ye,Tl=new sn,Sn=class a{constructor(e=0,t=0,n=0,i=a.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],c=i[1],l=i[5],f=i[9],p=i[2],h=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ve(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ve(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,u),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return El.makeRotationFromQuaternion(e),this.setFromRotationMatrix(El,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tl.setFromEuler(this),this.setFromQuaternion(Tl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Ei=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lf=0,Rl=new G,ka=new sn,Cn=new Ye,fs=new G,pi=new G,hf=new G,df=new sn,Cl=new G(1,0,0),Il=new G(0,1,0),kl=new G(0,0,1),Pl={type:"added"},ff={type:"removed"},Pa={type:"childadded",child:null},To={type:"childremoved",child:null},Jt=class a extends Mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let e=new G,t=new Sn,n=new sn,i=new G(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Ue}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ei,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ka.setFromAxisAngle(e,t),this.quaternion.multiply(ka),this}rotateOnWorldAxis(e,t){return ka.setFromAxisAngle(e,t),this.quaternion.premultiply(ka),this}rotateX(e){return this.rotateOnAxis(Cl,e)}rotateY(e){return this.rotateOnAxis(Il,e)}rotateZ(e){return this.rotateOnAxis(kl,e)}translateOnAxis(e,t){return Rl.copy(e).applyQuaternion(this.quaternion),this.position.add(Rl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cl,e)}translateY(e){return this.translateOnAxis(Il,e)}translateZ(e){return this.translateOnAxis(kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fs.copy(e):fs.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),pi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(pi,fs,this.up):Cn.lookAt(fs,pi,this.up),this.quaternion.setFromRotationMatrix(Cn),i&&(Cn.extractRotation(i.matrixWorld),ka.setFromRotationMatrix(Cn),this.quaternion.premultiply(ka.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pl),Pa.child=e,this.dispatchEvent(Pa),Pa.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ff),To.child=e,this.dispatchEvent(To),To.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pl),Pa.child=e,this.dispatchEvent(Pa),Pa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pi,e,hf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pi,df,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let p=c[l];s(e.shapes,p)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=r(e.geometries),c=r(e.materials),l=r(e.textures),f=r(e.images),p=r(e.shapes),h=r(e.skeletons),u=r(e.animations),g=r(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Jt.DEFAULT_UP=new G(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ba=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},uf={type:"move"},Qa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ba,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ba,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ba,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,r=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let x of e.hand.values()){let b=t.getJointPose(x,n),d=this._getHandJoint(l,x);b!==null&&(d.matrix.fromArray(b.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=b.radius),d.visible=b!==null}let f=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],h=f.position.distanceTo(p.position),u=.02,g=.005;l.inputState.pinching&&h>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(uf)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ba;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},us={h:0,s:0,l:0};function Ro(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=We.workingColorSpace){if(e=Sc(e,1),t=Ve(t,0,1),n=Ve(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Ro(r,s,e+1/3),this.g=Ro(r,s,e),this.b=Ro(r,s,e-1/3)}return We.colorSpaceToWorking(this,i),this}setStyle(e,t=At){function n(s){s!==void 0&&parseFloat(s)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let n=Ih[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Un(e.r),this.g=Un(e.g),this.b=Un(e.b),this}copyLinearToSRGB(e){return this.r=Wa(e.r),this.g=Wa(e.g),this.b=Wa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return We.workingToColorSpace(Dt.copy(this),e),Math.round(Ve(Dt.r*255,0,255))*65536+Math.round(Ve(Dt.g*255,0,255))*256+Math.round(Ve(Dt.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.workingToColorSpace(Dt.copy(this),t);let n=Dt.r,i=Dt.g,s=Dt.b,r=Math.max(n,i,s),o=Math.min(n,i,s),c,l,f=(o+r)/2;if(o===r)c=0,l=0;else{let p=r-o;switch(l=f<=.5?p/(r+o):p/(2-r-o),r){case n:c=(i-s)/p+(i<s?6:0);break;case i:c=(s-n)/p+2;break;case s:c=(n-i)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=We.workingColorSpace){return We.workingToColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=At){We.workingToColorSpace(Dt.copy(this),e);let t=Dt.r,n=Dt.g,i=Dt.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(us);let n=_i(Jn.h,us.h,t),i=_i(Jn.s,us.s,t),s=_i(Jn.l,us.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dt=new Je;Je.NAMES=Ih;var Ti=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hn=new G,In=new G,Co=new G,kn=new G,Fa=new G,Na=new G,Fl=new G,Io=new G,ko=new G,Po=new G,Fo=new pt,No=new pt,Do=new pt,Qn=class a{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),hn.subVectors(e,t),i.cross(hn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){hn.subVectors(i,t),In.subVectors(n,t),Co.subVectors(e,t);let r=hn.dot(hn),o=hn.dot(In),c=hn.dot(Co),l=In.dot(In),f=In.dot(Co),p=r*l-o*o;if(p===0)return s.set(0,0,0),null;let h=1/p,u=(l*c-o*f)*h,g=(r*f-o*c)*h;return s.set(1-u-g,g,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(e,t,n,i,s,r,o,c){return this.getBarycoord(e,t,n,i,kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,kn.x),c.addScaledVector(r,kn.y),c.addScaledVector(o,kn.z),c)}static getInterpolatedAttribute(e,t,n,i,s,r){return Fo.setScalar(0),No.setScalar(0),Do.setScalar(0),Fo.fromBufferAttribute(e,t),No.fromBufferAttribute(e,n),Do.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Fo,s.x),r.addScaledVector(No,s.y),r.addScaledVector(Do,s.z),r}static isFrontFacing(e,t,n,i){return hn.subVectors(n,t),In.subVectors(e,t),hn.cross(In).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),hn.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return a.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return a.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return a.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return a.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return a.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,o;Fa.subVectors(i,n),Na.subVectors(s,n),Io.subVectors(e,n);let c=Fa.dot(Io),l=Na.dot(Io);if(c<=0&&l<=0)return t.copy(n);ko.subVectors(e,i);let f=Fa.dot(ko),p=Na.dot(ko);if(f>=0&&p<=f)return t.copy(i);let h=c*p-f*l;if(h<=0&&c>=0&&f<=0)return r=c/(c-f),t.copy(n).addScaledVector(Fa,r);Po.subVectors(e,s);let u=Fa.dot(Po),g=Na.dot(Po);if(g>=0&&u<=g)return t.copy(s);let x=u*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Na,o);let b=f*g-u*p;if(b<=0&&p-f>=0&&u-g>=0)return Fl.subVectors(s,i),o=(p-f)/(p-f+(u-g)),t.copy(i).addScaledVector(Fl,o);let d=1/(b+x+h);return r=x*d,o=h*d,t.copy(n).addScaledVector(Fa,r).addScaledVector(Na,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,dn):dn.fromBufferAttribute(s,r),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ps.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ps.copy(n.boundingBox)),ps.applyMatrix4(e.matrixWorld),this.union(ps)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bi),bs.subVectors(this.max,bi),Da.subVectors(e.a,bi),Ua.subVectors(e.b,bi),La.subVectors(e.c,bi),Kn.subVectors(Ua,Da),Yn.subVectors(La,Ua),da.subVectors(Da,La);let t=[0,-Kn.z,Kn.y,0,-Yn.z,Yn.y,0,-da.z,da.y,Kn.z,0,-Kn.x,Yn.z,0,-Yn.x,da.z,0,-da.x,-Kn.y,Kn.x,0,-Yn.y,Yn.x,0,-da.y,da.x,0];return!Uo(t,Da,Ua,La,bs)||(t=[1,0,0,0,1,0,0,0,1],!Uo(t,Da,Ua,La,bs))?!1:(ms.crossVectors(Kn,Yn),t=[ms.x,ms.y,ms.z],Uo(t,Da,Ua,La,bs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pn=[new G,new G,new G,new G,new G,new G,new G,new G],dn=new G,ps=new rn,Da=new G,Ua=new G,La=new G,Kn=new G,Yn=new G,da=new G,bi=new G,bs=new G,ms=new G,fa=new G;function Uo(a,e,t,n,i){for(let s=0,r=a.length-3;s<=r;s+=3){fa.fromArray(a,s);let o=i.x*Math.abs(fa.x)+i.y*Math.abs(fa.y)+i.z*Math.abs(fa.z),c=e.dot(fa),l=t.dot(fa),f=n.dot(fa);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var Dn=pf();function pf(){let a=new ArrayBuffer(4),e=new Float32Array(a),t=new Uint32Array(a),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let s=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,f=0;for(;(l&8388608)===0;)l<<=1,f-=8388608;l&=-8388609,f+=947912704,s[c]=l|f}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:r,offsetTable:o}}function bf(a){Math.abs(a)>65504&&Ie("DataUtils.toHalfFloat(): Value out of range."),a=Ve(a,-65504,65504),Dn.floatView[0]=a;let e=Dn.uint32View[0],t=e>>23&511;return Dn.baseTable[t]+((e&8388607)>>Dn.shiftTable[t])}function mf(a){let e=a>>10;return Dn.uint32View[0]=Dn.mantissaTable[Dn.offsetTable[e]+(a&1023)]+Dn.exponentTable[e],Dn.floatView[0]}var ea=class{static toHalfFloat(e){return bf(e)}static fromHalfFloat(e){return mf(e)}},vt=new G,gs=new Xe,gf=0,ft=class extends Mn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ah,this.updateRanges=[],this.gpuType=kt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gs.fromBufferAttribute(this,t),gs.applyMatrix3(e),this.setXY(t,gs.x,gs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ga(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ga(t,this.array)),t}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ga(t,this.array)),t}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ga(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ga(t,this.array)),t}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),i=jt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),i=jt(i,this.array),s=jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Ri=class extends ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ci=class extends ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Rt=class extends ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},xf=new rn,mi=new G,Lo=new G,pn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xf.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mi.subVectors(e,this.center);let t=mi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(mi,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mi.copy(e.center).add(Lo)),this.expandByPoint(mi.copy(e.center).sub(Lo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yf=0,nn=new Ye,Oo=new Jt,Oa=new G,qt=new rn,gi=new rn,wt=new G,Et=class a extends Mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bd(e)?Ci:Ri)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ue().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return Oo.lookAt(e),Oo.updateMatrix(),this.applyMatrix4(Oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oa).negate(),this.translate(Oa.x,Oa.y,Oa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Rt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];qt.setFromBufferAttribute(s),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];gi.setFromBufferAttribute(o),this.morphTargetsRelative?(wt.addVectors(qt.min,gi.min),qt.expandByPoint(wt),wt.addVectors(qt.max,gi.max),qt.expandByPoint(wt)):(qt.expandByPoint(gi.min),qt.expandByPoint(gi.max))}qt.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)wt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(wt));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)wt.fromBufferAttribute(o,l),c&&(Oa.fromBufferAttribute(e,l),wt.add(Oa)),i=Math.max(i,n.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],c=[];for(let y=0;y<n.count;y++)o[y]=new G,c[y]=new G;let l=new G,f=new G,p=new G,h=new Xe,u=new Xe,g=new Xe,x=new G,b=new G;function d(y,A,R){l.fromBufferAttribute(n,y),f.fromBufferAttribute(n,A),p.fromBufferAttribute(n,R),h.fromBufferAttribute(s,y),u.fromBufferAttribute(s,A),g.fromBufferAttribute(s,R),f.sub(l),p.sub(l),u.sub(h),g.sub(h);let k=1/(u.x*g.y-g.x*u.y);isFinite(k)&&(x.copy(f).multiplyScalar(g.y).addScaledVector(p,-u.y).multiplyScalar(k),b.copy(p).multiplyScalar(u.x).addScaledVector(f,-g.x).multiplyScalar(k),o[y].add(x),o[A].add(x),o[R].add(x),c[y].add(b),c[A].add(b),c[R].add(b))}let m=this.groups;m.length===0&&(m=[{start:0,count:e.count}]);for(let y=0,A=m.length;y<A;++y){let R=m[y],k=R.start,F=R.count;for(let P=k,C=k+F;P<C;P+=3)d(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new G,v=new G,S=new G,_=new G;function E(y){S.fromBufferAttribute(i,y),_.copy(S);let A=o[y];M.copy(A),M.sub(S.multiplyScalar(S.dot(A))).normalize(),v.crossVectors(_,A);let k=v.dot(c[y])<0?-1:1;r.setXYZW(y,M.x,M.y,M.z,k)}for(let y=0,A=m.length;y<A;++y){let R=m[y],k=R.start,F=R.count;for(let P=k,C=k+F;P<C;P+=3)E(e.getX(P+0)),E(e.getX(P+1)),E(e.getX(P+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let i=new G,s=new G,r=new G,o=new G,c=new G,l=new G,f=new G,p=new G;if(e)for(let h=0,u=e.count;h<u;h+=3){let g=e.getX(h+0),x=e.getX(h+1),b=e.getX(h+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,b),f.subVectors(r,s),p.subVectors(i,s),f.cross(p),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,b),o.add(f),c.add(f),l.add(f),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(b,l.x,l.y,l.z)}else for(let h=0,u=t.count;h<u;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),f.subVectors(r,s),p.subVectors(i,s),f.cross(p),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(o,c){let l=o.array,f=o.itemSize,p=o.normalized,h=new l.constructor(c.length*f),u=0,g=0;for(let x=0,b=c.length;x<b;x++){o.isInterleavedBufferAttribute?u=c[x]*o.data.stride+o.offset:u=c[x]*f;for(let d=0;d<f;d++)h[g++]=l[u++]}return new ft(h,f,p)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new a,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let f=0,p=l.length;f<p;f++){let h=l[f],u=e(h,n);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,c=r.length;o<c;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let p=0,h=l.length;p<h;p++){let u=l[p];f.push(u.toJSON(e.data))}f.length>0&&(i[c]=f,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let f=i[l];this.setAttribute(l,f.clone(t))}let s=e.morphAttributes;for(let l in s){let f=[],p=s[l];for(let h=0,u=p.length;h<u;h++)f.push(p[h].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,f=r.length;l<f;l++){let p=r[l];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Bo=new G,vf=new G,_f=new Ue,fn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Bo.subVectors(n,t).cross(vf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Bo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_f.getNormalMatrix(e),i=this.coplanarPoint(Bo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Mf=0,ta=class extends Mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=ai,this.side=ra,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=nc,this.blendEquation=va,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=qa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let o in s){let c=s[o];delete c.metadata,r.push(c)}return r}if(t){let s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Fn=new G,zo=new G,xs=new G,ys=new G,Ii=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){zo.copy(e).add(t).multiplyScalar(.5),xs.copy(t).sub(e).normalize(),ys.copy(this.origin).sub(zo);let s=e.distanceTo(t)*.5,r=-this.direction.dot(xs),o=ys.dot(this.direction),c=-ys.dot(xs),l=ys.lengthSq(),f=Math.abs(1-r*r),p,h,u,g;if(f>0)if(p=r*c-o,h=r*o-c,g=s*f,p>=0)if(h>=-g)if(h<=g){let x=1/f;p*=x,h*=x,u=p*(p+r*h+2*o)+h*(r*p+h+2*c)+l}else h=s,p=Math.max(0,-(r*h+o)),u=-p*p+h*(h+2*c)+l;else h=-s,p=Math.max(0,-(r*h+o)),u=-p*p+h*(h+2*c)+l;else h<=-g?(p=Math.max(0,-(-r*s+o)),h=p>0?-s:Math.min(Math.max(-s,-c),s),u=-p*p+h*(h+2*c)+l):h<=g?(p=0,h=Math.min(Math.max(-s,-c),s),u=h*(h+2*c)+l):(p=Math.max(0,-(r*s+o)),h=p>0?s:Math.min(Math.max(-s,-c),s),u=-p*p+h*(h+2*c)+l);else h=r>0?-s:s,p=Math.max(0,-(r*h+o)),u=-p*p+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(zo).addScaledVector(xs,h),u}intersectSphere(e,t){if(e.radius<0)return null;Fn.subVectors(e.center,this.origin);let n=Fn.dot(this.direction),i=Fn.dot(Fn)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,r,o,c,l=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),f>=0?(s=(e.min.y-h.y)*f,r=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,r=(e.min.y-h.y)*f),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),p>=0?(o=(e.min.z-h.z)*p,c=(e.max.z-h.z)*p):(o=(e.max.z-h.z)*p,c=(e.min.z-h.z)*p),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,p=e.x-r.x,h=e.y-r.y,u=e.z-r.z,g=t.x-r.x,x=t.y-r.y,b=t.z-r.z,d=n.x-r.x,m=n.y-r.y,M=n.z-r.z,v=Math.abs(c),S=Math.abs(l),_=Math.abs(f),E,y,A,R,k,F,P,C,I,D,U,V;if(v>=S&&v>=_?(A=c,F=p,I=g,V=d,c>=0?(E=l,y=f,R=h,k=u,P=x,C=b,D=m,U=M):(E=f,y=l,R=u,k=h,P=b,C=x,D=M,U=m)):S>=_?(A=l,F=h,I=x,V=m,l>=0?(E=f,y=c,R=u,k=p,P=b,C=g,D=M,U=d):(E=c,y=f,R=p,k=u,P=g,C=b,D=d,U=M)):(A=f,F=u,I=b,V=M,f>=0?(E=c,y=l,R=p,k=h,P=g,C=x,D=d,U=m):(E=l,y=c,R=h,k=p,P=x,C=g,D=m,U=d)),A===0)return null;let O=E/A,j=y/A,q=1/A,ne=R-O*F,ie=k-j*F,xe=P-O*I,ye=C-j*I,Oe=D-O*V,Y=U-j*V,ee=Oe*ye-Y*xe,se=ne*Y-ie*Oe,Pe=xe*ie-ye*ne;if(i){if(ee<0||se<0||Pe<0)return null}else if((ee<0||se<0||Pe<0)&&(ee>0||se>0||Pe>0))return null;let ge=ee+se+Pe;if(ge===0)return null;let Ne=q*(ee*F+se*I+Pe*V);return(ge>0?Ne<0:Ne>0)?null:this.at(Ne/ge,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ki=class extends ta{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nl=new Ye,ua=new Ii,vs=new pn,Dl=new G,_s=new G,Ms=new G,Ss=new G,jo=new G,ws=new G,Ul=new G,As=new G,Tt=class extends Jt{constructor(e=new Et,t=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){ws.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let f=o[c],p=s[c];f!==0&&(jo.fromBufferAttribute(p,e),r?ws.addScaledVector(jo,f):ws.addScaledVector(jo.sub(t),f))}t.add(ws)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vs.copy(n.boundingSphere),vs.applyMatrix4(s),ua.copy(e.ray).recast(e.near),!(vs.containsPoint(ua.origin)===!1&&(ua.intersectSphere(vs,Dl)===null||ua.origin.distanceToSquared(Dl)>(e.far-e.near)**2))&&(Nl.copy(s).invert(),ua.copy(e.ray).applyMatrix4(Nl),!(n.boundingBox!==null&&ua.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ua)))}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,p=s.attributes.normal,h=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,x=h.length;g<x;g++){let b=h[g],d=r[b.materialIndex],m=Math.max(b.start,u.start),M=Math.min(o.count,Math.min(b.start+b.count,u.start+u.count));for(let v=m,S=M;v<S;v+=3){let _=o.getX(v),E=o.getX(v+1),y=o.getX(v+2);i=Es(this,d,e,n,l,f,p,_,E,y),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=b.materialIndex,t.push(i))}}else{let g=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let b=g,d=x;b<d;b+=3){let m=o.getX(b),M=o.getX(b+1),v=o.getX(b+2);i=Es(this,r,e,n,l,f,p,m,M,v),i&&(i.faceIndex=Math.floor(b/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,x=h.length;g<x;g++){let b=h[g],d=r[b.materialIndex],m=Math.max(b.start,u.start),M=Math.min(c.count,Math.min(b.start+b.count,u.start+u.count));for(let v=m,S=M;v<S;v+=3){let _=v,E=v+1,y=v+2;i=Es(this,d,e,n,l,f,p,_,E,y),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=b.materialIndex,t.push(i))}}else{let g=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let b=g,d=x;b<d;b+=3){let m=b,M=b+1,v=b+2;i=Es(this,r,e,n,l,f,p,m,M,v),i&&(i.faceIndex=Math.floor(b/3),t.push(i))}}}};function Sf(a,e,t,n,i,s,r,o){let c;if(e.side===It?c=n.intersectTriangle(r,s,i,!0,o):c=n.intersectTriangle(i,s,r,e.side===ra,o),c===null)return null;As.copy(o),As.applyMatrix4(a.matrixWorld);let l=t.ray.origin.distanceTo(As);return l<t.near||l>t.far?null:{distance:l,point:As.clone(),object:a}}function Es(a,e,t,n,i,s,r,o,c,l){a.getVertexPosition(o,_s),a.getVertexPosition(c,Ms),a.getVertexPosition(l,Ss);let f=Sf(a,e,t,n,_s,Ms,Ss,Ul);if(f){let p=new G;Qn.getBarycoord(Ul,_s,Ms,Ss,p),i&&(f.uv=Qn.getInterpolatedAttribute(i,o,c,l,p,new Xe)),s&&(f.uv1=Qn.getInterpolatedAttribute(s,o,c,l,p,new Xe)),r&&(f.normal=Qn.getInterpolatedAttribute(r,o,c,l,p,new G),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new G,materialIndex:0};Qn.getNormal(_s,Ms,Ss,h.normal),f.face=h,f.barycoord=p}return f}var bn=class extends Ht{constructor(e=null,t=1,n=1,i,s,r,o,c,l=ut,f=ut,p,h){super(null,r,o,c,l,f,i,s,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pi=class extends ft{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ba=new Ye,Ll=new Ye,Ts=[],Ol=new rn,wf=new Ye,xi=new Tt,yi=new pn,Fi=class extends Tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,wf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ba),Ol.copy(e.boundingBox).applyMatrix4(Ba),this.boundingBox.union(Ol)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ba),yi.copy(e.boundingSphere).applyMatrix4(Ba),this.boundingSphere.union(yi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(xi.geometry=this.geometry,xi.material=this.material,xi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yi.copy(this.boundingSphere),yi.applyMatrix4(n),e.ray.intersectsSphere(yi)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ba),Ll.multiplyMatrices(n,Ba),xi.matrixWorld=Ll,xi.raycast(e,Ts);for(let r=0,o=Ts.length;r<o;r++){let c=Ts[r];c.instanceId=s,c.object=this,t.push(c)}Ts.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new bn(new Float32Array(i*this.count),i,this.count,mr,kt));let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,c=i*e;return s[c]=o,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pa=new pn,Af=new Xe(.5,.5),Rs=new G,xa=class{constructor(e=new fn,t=new fn,n=new fn,i=new fn,s=new fn,r=new fn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=un,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],c=s[2],l=s[3],f=s[4],p=s[5],h=s[6],u=s[7],g=s[8],x=s[9],b=s[10],d=s[11],m=s[12],M=s[13],v=s[14],S=s[15];if(i[0].setComponents(l-r,u-f,d-g,S-m).normalize(),i[1].setComponents(l+r,u+f,d+g,S+m).normalize(),i[2].setComponents(l+o,u+p,d+x,S+M).normalize(),i[3].setComponents(l-o,u-p,d-x,S-M).normalize(),n)i[4].setComponents(c,h,b,v).normalize(),i[5].setComponents(l-c,u-h,d-b,S-v).normalize();else if(i[4].setComponents(l-c,u-h,d-b,S-v).normalize(),t===un)i[5].setComponents(l+c,u+h,d+b,S+v).normalize();else if(t===wi)i[5].setComponents(c,h,b,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pa)}intersectsSprite(e){pa.center.set(0,0,0);let t=Af.distanceTo(e.center);return pa.radius=.7071067811865476+t,pa.applyMatrix4(e.matrixWorld),this.intersectsSphere(pa)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Rs.x=i.normal.x>0?e.max.x:e.min.x,Rs.y=i.normal.y>0?e.max.y:e.min.y,Rs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Rs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $a=class extends ta{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bl=new Ye,qo=new Ii,Cs=new pn,Is=new G,Ni=class extends Jt{constructor(e=new Et,t=new $a){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(i),Cs.radius+=s,e.ray.intersectsSphere(Cs)===!1)return;Bl.copy(i).invert(),qo.copy(e.ray).applyMatrix4(Bl);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,p=n.attributes.position;if(l!==null){let h=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let g=h,x=u;g<x;g++){let b=l.getX(g);Is.fromBufferAttribute(p,b),zl(Is,b,c,i,e,t,this)}}else{let h=Math.max(0,r.start),u=Math.min(p.count,r.start+r.count);for(let g=h,x=u;g<x;g++)Is.fromBufferAttribute(p,g),zl(Is,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function zl(a,e,t,n,i,s,r){let o=qo.distanceSqToPoint(a);if(o<t){let c=new G;qo.closestPointToPoint(a,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Di=class extends Ht{constructor(e=[],t=oa,n,i,s,r,o,c,l,f){super(e,t,n,i,s,r,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var wn=class extends Ht{constructor(e,t,n=Qt,i,s,r,o=ut,c=ut,l,f=_n,p=1){if(f!==_n&&f!==ca)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:p};super(h,i,s,r,o,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Za(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qs=class extends wn{constructor(e,t=Qt,n=oa,i,s,r=ut,o=ut,c,l=_n){let f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,t,n,i,s,r,o,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ui=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ei=class a extends Et{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let c=[],l=[],f=[],p=[],h=0,u=0;g("z","y","x",-1,-1,n,t,e,r,s,0),g("z","y","x",1,-1,n,t,-e,r,s,1),g("x","z","y",1,1,e,n,t,i,r,2),g("x","z","y",1,-1,e,n,-t,i,r,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(f,3)),this.setAttribute("uv",new Rt(p,2));function g(x,b,d,m,M,v,S,_,E,y,A){let R=v/E,k=S/y,F=v/2,P=S/2,C=_/2,I=E+1,D=y+1,U=0,V=0,O=new G;for(let j=0;j<D;j++){let q=j*k-P;for(let ne=0;ne<I;ne++){let ie=ne*R-F;O[x]=ie*m,O[b]=q*M,O[d]=C,l.push(O.x,O.y,O.z),O[x]=0,O[b]=0,O[d]=_>0?1:-1,f.push(O.x,O.y,O.z),p.push(ne/E),p.push(1-j/y),U+=1}}for(let j=0;j<y;j++)for(let q=0;q<E;q++){let ne=h+q+I*j,ie=h+q+I*(j+1),xe=h+(q+1)+I*(j+1),ye=h+(q+1)+I*j;c.push(ne,ie,ye),c.push(ie,xe,ye),V+=6}o.addGroup(u,V,A),u+=V,h+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Li=class a extends Et{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,f=c+1,p=e/o,h=t/c,u=[],g=[],x=[],b=[];for(let d=0;d<f;d++){let m=d*h-r;for(let M=0;M<l;M++){let v=M*p-s;g.push(v,-m,0),x.push(0,0,1),b.push(M/o),b.push(1-d/c)}}for(let d=0;d<c;d++)for(let m=0;m<o;m++){let M=m+l*d,v=m+l*(d+1),S=m+1+l*(d+1),_=m+1+l*d;u.push(M,v,_),u.push(v,S,_)}this.setIndex(u),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.widthSegments,e.heightSegments)}};var Oi=class a extends Et{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(r+o,Math.PI),l=0,f=[],p=new G,h=new G,u=[],g=[],x=[],b=[];for(let d=0;d<=n;d++){let m=[],M=d/n,v=r+M*o,S=e*Math.cos(v),_=Math.sqrt(e*e-S*S),E=0;d===0&&r===0?E=.5/t:d===n&&c===Math.PI&&(E=-.5/t);for(let y=0;y<=t;y++){let A=y/t,R=i+A*s;p.x=-_*Math.cos(R),p.y=S,p.z=_*Math.sin(R),g.push(p.x,p.y,p.z),h.copy(p).normalize(),x.push(h.x,h.y,h.z),b.push(A+E,1-M),m.push(l++)}f.push(m)}for(let d=0;d<n;d++)for(let m=0;m<t;m++){let M=f[d][m+1],v=f[d][m],S=f[d+1][m],_=f[d+1][m+1];(d!==0||r>0)&&u.push(M,v,_),(d!==n-1||c<Math.PI)&&u.push(v,S,_)}this.setIndex(u),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ma(a){let e={};for(let t in a){e[t]={};for(let n in a[t]){let i=a[t][n];if(jl(i))i.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(jl(i[0])){let s=[];for(let r=0,o=i.length;r<o;r++)s[r]=i[r].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Ot(a){let e={};for(let t=0;t<a.length;t++){let n=Ma(a[t]);for(let i in n)e[i]=n[i]}return e}function jl(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function Ef(a){let e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function wc(a){let e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}var kh={clone:Ma,merge:Ot},Tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends ta{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tf,this.fragmentShader=Rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ma(e.uniforms),this.uniformsGroups=Ef(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Je().setHex(i.value);break;case"v2":this.uniforms[n].value=new Xe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new G().fromArray(i.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ue().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ye().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Js=class extends Ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ks=class extends ta{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ys=class extends ta{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function za(a,e){return!a||a.constructor===e?a:typeof e.BYTES_PER_ELEMENT=="number"?new e(a):Array.prototype.slice.call(a)}function Ho(a){return a!==void 0&&a.inTangents!==void 0&&a.outTangents!==void 0}var na=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let r;n:{a:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break a;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break t}r=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break t}r=n,n=0;break n}break e}for(;n<r;){let o=n+r>>>1;e<t[o]?r=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zs=class extends na{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Go,endingEnd:Go}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],c=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Wo:s=e,o=2*t-n;break;case Xo:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Wo:r=e,c=2*n-t;break;case Xo:r=1,c=n+i[1]-i[0];break;default:r=e-1,c=t}let l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*f,this._offsetNext=r*f}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,u=this._weightNext,g=(n-t)/(i-t),x=g*g,b=x*g,d=-h*b+2*h*x-h*g,m=(1+h)*b+(-1.5-2*h)*x+(-.5+h)*g+1,M=(-1-u)*b+(1.5+u)*x+.5*g,v=u*b-u*x;for(let S=0;S!==o;++S)s[S]=d*r[f+S]+m*r[l+S]+M*r[c+S]+v*r[p+S];return s}},Qs=class extends na{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=(n-t)/(i-t),p=1-f;for(let h=0;h!==o;++h)s[h]=r[l+h]*p+r[c+h]*f;return s}},$s=class extends na{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},er=class extends na{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let g=(n-t)/(i-t),x=1-g;for(let b=0;b!==o;++b)s[b]=r[l+b]*x+r[c+b]*g;return s}let h=o*2,u=e-1;for(let g=0;g!==o;++g){let x=r[l+g],b=r[c+g],d=u*h+g*2,m=p[d],M=p[d+1],v=e*h+g*2,S=f[v],_=f[v+1],E=If(n,t,m,S,i);s[g]=Ph(E,x,M,_,b)}return s}};function Ph(a,e,t,n,i){let s=1-a;return s*s*s*e+3*s*s*a*t+3*s*a*a*n+a*a*a*i}function Cf(a,e,t,n,i){let s=1-a;return 3*s*s*(t-e)+6*s*a*(n-t)+3*a*a*(i-n)}function If(a,e,t,n,i){let s=(a-e)/(i-e);for(let r=0;r<8;r++){let o=Ph(s,e,t,n,i)-a;if(Math.abs(o)<1e-10)break;let c=Cf(s,e,t,n,i);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var Kt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=za(t,this.TimeBufferType),this.values=za(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:za(e.times,Array),values:za(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Ho(e.settings)&&(n.settings={inTangents:za(e.settings.inTangents,Array),outTangents:za(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $s(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new er(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Mi:t=this.InterpolantFactoryMethodDiscrete;break;case Vs:t=this.InterpolantFactoryMethodLinear;break;case Fs:t=this.InterpolantFactoryMethodSmooth;break;case Vo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ie("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mi;case this.InterpolantFactoryMethodLinear:return Vs;case this.InterpolantFactoryMethodSmooth:return Fs;case this.InterpolantFactoryMethodBezier:return Vo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Ho(this.settings)&&(Hl(this.settings.inTangents,e),Hl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Fe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(r!==null&&r>c){Fe("KeyframeTrack: Out of order keys.",this,o,c,r),e=!1;break}r=c}if(i!==void 0&&zd(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){Fe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Fs,s=e.length-1,r=1;for(let o=1;o<s;++o){let c=!1,l=e[o],f=e[o+1];if(l!==f&&(o!==1||l!==e[0]))if(i)c=!0;else{let p=o*n,h=p-n,u=p+n;for(let g=0;g!==n;++g){let x=t[p+g];if(x!==t[h+g]||x!==t[u+g]){c=!0;break}}}if(c){if(o!==r){e[r]=e[o];let p=o*n,h=r*n;for(let u=0;u!==n;++u)t[h+u]=t[p+u]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Ho(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Hl(a,e){for(let t=0,n=a.length;t!==n;t+=2)a[t]*=e}Kt.prototype.ValueTypeName="";Kt.prototype.TimeBufferType=Float32Array;Kt.prototype.ValueBufferType=Float32Array;Kt.prototype.DefaultInterpolation=Vs;var aa=class extends Kt{constructor(e,t,n){super(e,t,n)}};aa.prototype.ValueTypeName="bool";aa.prototype.ValueBufferType=Array;aa.prototype.DefaultInterpolation=Mi;aa.prototype.InterpolantFactoryMethodLinear=void 0;aa.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends Kt{constructor(e,t,n,i){super(e,t,n,i)}};tr.prototype.ValueTypeName="color";var nr=class extends Kt{constructor(e,t,n,i){super(e,t,n,i)}};nr.prototype.ValueTypeName="number";var ar=class extends na{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let f=l+o;l!==f;l+=4)sn.slerpFlat(s,0,r,l-o,r,l,c);return s}},Bi=class extends Kt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ar(this.times,this.values,this.getValueSize(),e)}};Bi.prototype.ValueTypeName="quaternion";Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends Kt{constructor(e,t,n){super(e,t,n)}};ia.prototype.ValueTypeName="string";ia.prototype.ValueBufferType=Array;ia.prototype.DefaultInterpolation=Mi;ia.prototype.InterpolantFactoryMethodLinear=void 0;ia.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends Kt{constructor(e,t,n,i){super(e,t,n,i)}};ir.prototype.ValueTypeName="vector";var Xa={enabled:!1,files:{},add:function(a,e){this.enabled!==!1&&(Vl(a)||(this.files[a]=e))},get:function(a){if(this.enabled!==!1&&!Vl(a))return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}};function Vl(a){try{let e=a.slice(a.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var sr=class{constructor(e,t,n){let i=this,s=!1,r=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,s===!1&&i.onStart!==void 0&&i.onStart(f,r,o),s=!0},this.itemEnd=function(f){r++,i.onProgress!==void 0&&i.onProgress(f,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,p){return l.push(f,p),this},this.removeHandler=function(f){let p=l.indexOf(f);return p!==-1&&l.splice(p,2),this},this.getHandler=function(f){for(let p=0,h=l.length;p<h;p+=2){let u=l[p],g=l[p+1];if(u.global&&(u.lastIndex=0),u.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fh=new sr,sa=class{constructor(e){this.manager=e!==void 0?e:Fh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nn={},Jo=class extends Error{constructor(e,t){super(e),this.response=t}},rr=class extends sa{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Xa.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Nn[e]!==void 0){Nn[e].push({onLoad:t,onProgress:n,onError:i});return}Nn[e]=[],Nn[e].push({onLoad:t,onProgress:n,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let f=Nn[e],p=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),u=h?parseInt(h):0,g=u!==0,x=0,b=new ReadableStream({start(d){m();function m(){p.read().then(({done:M,value:v})=>{if(M)d.close();else{x+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:u});for(let _=0,E=f.length;_<E;_++){let y=f[_];y.onProgress&&y.onProgress(S)}d.enqueue(v),m()}},M=>{d.error(M)})}}});return new Response(b)}else throw new Jo(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(f=>new DOMParser().parseFromString(f,o));case"json":return l.json();default:if(o==="")return l.text();{let p=/charset="?([^;"\s]*)"?/i.exec(o),h=p&&p[1]?p[1].toLowerCase():void 0,u=new TextDecoder(h);return l.arrayBuffer().then(g=>u.decode(g))}}}).then(l=>{Xa.add(`file:${e}`,l);let f=Nn[e];delete Nn[e];for(let p=0,h=f.length;p<h;p++){let u=f[p];u.onLoad&&u.onLoad(l)}}).catch(l=>{let f=Nn[e];if(f===void 0)throw this.manager.itemError(e),l;delete Nn[e];for(let p=0,h=f.length;p<h;p++){let u=f[p];u.onError&&u.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ja=new WeakMap,or=class extends sa{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=Xa.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);else{let p=ja.get(r);p===void 0&&(p=[],ja.set(r,p)),p.push({onLoad:t,onError:i})}return r}let o=Ja("img");function c(){f(),t&&t(this);let p=ja.get(this)||[];for(let h=0;h<p.length;h++){let u=p[h];u.onLoad&&u.onLoad(this)}ja.delete(this),s.manager.itemEnd(e)}function l(p){f(),i&&i(p),Xa.remove(`image:${e}`);let h=ja.get(this)||[];for(let u=0;u<h.length;u++){let g=h[u];g.onError&&g.onError(p)}ja.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Xa.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var zi=class extends sa{constructor(e){super(e)}load(e,t,n,i){let s=this,r=new bn,o=new rr(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(c){let l;try{l=s.parse(c)}catch(f){i!==void 0?i(f):Fe(f);return}s._applyTexData(r,l),t&&t(r,l)},n,i),r}createDataTexture(e){let t=new bn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:an,e.wrapT=t.wrapT!==void 0?t.wrapT:an,e.magFilter=t.magFilter!==void 0?t.magFilter:ct,e.minFilter=t.minFilter!==void 0?t.minFilter:ct,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Ln),t.mipmapCount===1&&(e.minFilter=ct),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},ji=class extends sa{constructor(e){super(e)}load(e,t,n,i){let s=new Ht,r=new or(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}};var ks=new G,Ps=new sn,vn=new G,Hi=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ks,Ps,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ks,Ps,vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ks,Ps,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ks,Ps,vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zn=new G,Gl=new Xe,Wl=new Xe,Ut=class extends Hi{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ya*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ya*2*Math.atan(Math.tan(vi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z)}getViewSize(e,t){return this.getViewBounds(e,Gl,Wl),t.subVectors(Wl,Gl)}setViewOffset(e,t,n,i,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vi*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*i/c,t-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ya=class extends Hi{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ha=-90,Va=1,ti=class extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ut(Ha,Va,e,t);i.layers=this.layers,this.add(i);let s=new Ut(Ha,Va,e,t);s.layers=this.layers,this.add(s);let r=new Ut(Ha,Va,e,t);r.layers=this.layers,this.add(r);let o=new Ut(Ha,Va,e,t);o.layers=this.layers,this.add(o);let c=new Ut(Ha,Va,e,t);c.layers=this.layers,this.add(c);let l=new Ut(Ha,Va,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,o,c]=t;for(let l of t)this.remove(l);if(e===un)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===wi)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,c,l,f]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let b=!1;e.isWebGLRenderer===!0?b=e.state.buffers.depth.getReversed():b=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,i),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(p,h,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},cr=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ac="\\[\\]\\.:\\/",kf=new RegExp("["+Ac+"]","g"),Ec="[^"+Ac+"]",Pf="[^"+Ac.replace("\\.","")+"]",Ff=/((?:WC+[\/:])*)/.source.replace("WC",Ec),Nf=/(WCOD+)?/.source.replace("WCOD",Pf),Df=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ec),Uf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ec),Lf=new RegExp("^"+Ff+Nf+Df+Uf+"$"),Of=["material","materials","bones","map"],Ko=class{constructor(e,t,n){let i=n||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ht=class a{constructor(e,t,n){this.path=t,this.parsedPath=n||a.parseTrackName(t),this.node=a.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new a.Composite(e,t,n):new a(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kf,"")}static parseTrackName(e){let t=Lf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Of.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=a.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=Ko;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r0=new Float32Array(1);var Pc=class Pc{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};Pc.prototype.isMatrix2=!0;var Yo=Pc;function Tc(a,e,t,n){let i=Bf(n);switch(t){case gc:return a*e;case mr:return a*e/i.components*i.byteLength;case gr:return a*e/i.components*i.byteLength;case la:return a*e*2/i.components*i.byteLength;case xr:return a*e*2/i.components*i.byteLength;case xc:return a*e*3/i.components*i.byteLength;case Gt:return a*e*4/i.components*i.byteLength;case yr:return a*e*4/i.components*i.byteLength;case Xi:case qi:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Ji:case Ki:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case _r:case Sr:return Math.max(a,16)*Math.max(e,8)/4;case vr:case Mr:return Math.max(a,8)*Math.max(e,8)/2;case wr:case Ar:case Tr:case Rr:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Er:case Yi:case Cr:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Ir:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case kr:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case Pr:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case Fr:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case Nr:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case Dr:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case Ur:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case Lr:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case Or:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case Br:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case zr:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case jr:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case Hr:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case Vr:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case Gr:case Wr:case Xr:return Math.ceil(a/4)*Math.ceil(e/4)*16;case qr:case Jr:return Math.ceil(a/4)*Math.ceil(e/4)*8;case Zi:case Kr:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bf(a){switch(a){case Zt:case uc:return{byteLength:1,components:1};case ii:case pc:case Vt:return{byteLength:2,components:1};case pr:case br:return{byteLength:2,components:4};case Qt:case ur:case kt:return{byteLength:4,components:1};case bc:case mc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function td(){let a=null,e=!1,t=null,n=null;function i(s,r){n=a.requestAnimationFrame(i),t(s,r)}return{start:function(){e!==!0&&t!==null&&a!==null&&(n=a.requestAnimationFrame(i),e=!0)},stop:function(){a!==null&&a.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){a=s}}}function jf(a){let e=new WeakMap;function t(o,c){let l=o.array,f=o.usage,p=l.byteLength,h=a.createBuffer();a.bindBuffer(c,h),a.bufferData(c,l,f),o.onUploadCallback();let u;if(l instanceof Float32Array)u=a.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=a.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=a.HALF_FLOAT:u=a.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=a.SHORT;else if(l instanceof Uint32Array)u=a.UNSIGNED_INT;else if(l instanceof Int32Array)u=a.INT;else if(l instanceof Int8Array)u=a.BYTE;else if(l instanceof Uint8Array)u=a.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,c,l){let f=c.array,p=c.updateRanges;if(a.bindBuffer(l,o),p.length===0)a.bufferSubData(l,0,f);else{p.sort((u,g)=>u.start-g.start);let h=0;for(let u=1;u<p.length;u++){let g=p[h],x=p[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,p[h]=x)}p.length=h+1;for(let u=0,g=p.length;u<g;u++){let x=p[u];a.bufferSubData(l,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(a.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:s,update:r}}var Hf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vf=`#ifdef USE_ALPHAHASH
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
#endif`,Gf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yf=`#ifdef USE_BATCHING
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
#endif`,Zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tu=`#ifdef USE_IRIDESCENCE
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
#endif`,nu=`#ifdef USE_BUMPMAP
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
#endif`,au=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,su=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ru=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ou=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,du=`#define PI 3.141592653589793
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
} // validated`,fu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,uu=`vec3 transformedNormal = objectNormal;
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
#endif`,pu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xu="gl_FragColor = linearToOutputTexel( gl_FragColor );",yu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vu=`#ifdef USE_ENVMAP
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
#endif`,_u=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Mu=`#ifdef USE_ENVMAP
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
#endif`,Su=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wu=`#ifdef USE_ENVMAP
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
#endif`,Au=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Eu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ru=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cu=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Iu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ku=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Nu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Du=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ou=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,zu=`uniform sampler2D dfgLUT;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ju=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Vu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gu=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Wu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ju=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ku=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qu=`#if defined( USE_POINTS_UV )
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
#endif`,$u=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,np=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`#ifdef USE_MORPHTARGETS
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
#endif`,sp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dp=`#ifdef USE_NORMALMAP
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
#endif`,fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ep=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tp=`float getShadowMask() {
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
}`,Rp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,Ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kp=`#ifdef USE_SKINNING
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
#endif`,Pp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#ifdef USE_TRANSMISSION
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vp=`uniform sampler2D t2D;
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`#include <common>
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
}`,Kp=`#if DEPTH_PACKING == 3200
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
}`,Yp=`#define DISTANCE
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
}`,Zp=`#define DISTANCE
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eb=`uniform float scale;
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
}`,tb=`uniform vec3 diffuse;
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
}`,nb=`#include <common>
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
}`,ab=`uniform vec3 diffuse;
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
}`,ib=`#define LAMBERT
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
}`,sb=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,rb=`#define MATCAP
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
}`,ob=`#define MATCAP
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
}`,cb=`#define NORMAL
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
}`,lb=`#define NORMAL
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
}`,hb=`#define PHONG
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
}`,db=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,fb=`#define STANDARD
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
}`,ub=`#define STANDARD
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
#include <cube_uv_reflection_fragment>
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
}`,pb=`#define TOON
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
}`,bb=`#define TOON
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
}`,mb=`uniform float size;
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
}`,gb=`uniform vec3 diffuse;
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
}`,xb=`#include <common>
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
}`,yb=`uniform vec3 color;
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
}`,vb=`uniform float rotation;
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
}`,_b=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Hf,alphahash_pars_fragment:Vf,alphamap_fragment:Gf,alphamap_pars_fragment:Wf,alphatest_fragment:Xf,alphatest_pars_fragment:qf,aomap_fragment:Jf,aomap_pars_fragment:Kf,batching_pars_vertex:Yf,batching_vertex:Zf,begin_vertex:Qf,beginnormal_vertex:$f,bsdfs:eu,iridescence_fragment:tu,bumpmap_pars_fragment:nu,clipping_planes_fragment:au,clipping_planes_pars_fragment:iu,clipping_planes_pars_vertex:su,clipping_planes_vertex:ru,color_fragment:ou,color_pars_fragment:cu,color_pars_vertex:lu,color_vertex:hu,common:du,cube_uv_reflection_fragment:fu,defaultnormal_vertex:uu,displacementmap_pars_vertex:pu,displacementmap_vertex:bu,emissivemap_fragment:mu,emissivemap_pars_fragment:gu,colorspace_fragment:xu,colorspace_pars_fragment:yu,envmap_fragment:vu,envmap_common_pars_fragment:_u,envmap_pars_fragment:Mu,envmap_pars_vertex:Su,envmap_physical_pars_fragment:Nu,envmap_vertex:wu,fog_vertex:Au,fog_pars_vertex:Eu,fog_fragment:Tu,fog_pars_fragment:Ru,gradientmap_pars_fragment:Cu,lightmap_pars_fragment:Iu,lights_lambert_fragment:ku,lights_lambert_pars_fragment:Pu,lights_pars_begin:Fu,lights_toon_fragment:Du,lights_toon_pars_fragment:Uu,lights_phong_fragment:Lu,lights_phong_pars_fragment:Ou,lights_physical_fragment:Bu,lights_physical_pars_fragment:zu,lights_fragment_begin:ju,lights_fragment_maps:Hu,lights_fragment_end:Vu,lightprobes_pars_fragment:Gu,logdepthbuf_fragment:Wu,logdepthbuf_pars_fragment:Xu,logdepthbuf_pars_vertex:qu,logdepthbuf_vertex:Ju,map_fragment:Ku,map_pars_fragment:Yu,map_particle_fragment:Zu,map_particle_pars_fragment:Qu,metalnessmap_fragment:$u,metalnessmap_pars_fragment:ep,morphinstance_vertex:tp,morphcolor_vertex:np,morphnormal_vertex:ap,morphtarget_pars_vertex:ip,morphtarget_vertex:sp,normal_fragment_begin:rp,normal_fragment_maps:op,normal_pars_fragment:cp,normal_pars_vertex:lp,normal_vertex:hp,normalmap_pars_fragment:dp,clearcoat_normal_fragment_begin:fp,clearcoat_normal_fragment_maps:up,clearcoat_pars_fragment:pp,iridescence_pars_fragment:bp,opaque_fragment:mp,packing:gp,premultiplied_alpha_fragment:xp,project_vertex:yp,dithering_fragment:vp,dithering_pars_fragment:_p,roughnessmap_fragment:Mp,roughnessmap_pars_fragment:Sp,shadowmap_pars_fragment:wp,shadowmap_pars_vertex:Ap,shadowmap_vertex:Ep,shadowmask_pars_fragment:Tp,skinbase_vertex:Rp,skinning_pars_vertex:Cp,skinning_vertex:Ip,skinnormal_vertex:kp,specularmap_fragment:Pp,specularmap_pars_fragment:Fp,tonemapping_fragment:Np,tonemapping_pars_fragment:Dp,transmission_fragment:Up,transmission_pars_fragment:Lp,uv_pars_fragment:Op,uv_pars_vertex:Bp,uv_vertex:zp,worldpos_vertex:jp,background_vert:Hp,background_frag:Vp,backgroundCube_vert:Gp,backgroundCube_frag:Wp,cube_vert:Xp,cube_frag:qp,depth_vert:Jp,depth_frag:Kp,distance_vert:Yp,distance_frag:Zp,equirect_vert:Qp,equirect_frag:$p,linedashed_vert:eb,linedashed_frag:tb,meshbasic_vert:nb,meshbasic_frag:ab,meshlambert_vert:ib,meshlambert_frag:sb,meshmatcap_vert:rb,meshmatcap_frag:ob,meshnormal_vert:cb,meshnormal_frag:lb,meshphong_vert:hb,meshphong_frag:db,meshphysical_vert:fb,meshphysical_frag:ub,meshtoon_vert:pb,meshtoon_frag:bb,points_vert:mb,points_frag:gb,shadow_vert:xb,shadow_frag:yb,sprite_vert:vb,sprite_frag:_b},ue={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new G},probesMax:{value:new G},probesResolution:{value:new G}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Tn={basic:{uniforms:Ot([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Ot([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Ot([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Ot([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Ot([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Je(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Ot([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Ot([ue.points,ue.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Ot([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Ot([ue.common,ue.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Ot([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Ot([ue.sprite,ue.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:Ot([ue.common,ue.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:Ot([ue.lights,ue.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Tn.physical={uniforms:Ot([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var $r={r:0,b:0,g:0},Mb=new Ye,nd=new Ue;nd.set(-1,0,0,0,1,0,0,0,1);function Sb(a,e,t,n,i,s){let r=new Je(0),o=i===!0?0:1,c,l,f=null,p=0,h=null;function u(m){let M=m.isScene===!0?m.background:null;if(M&&M.isTexture){let v=m.backgroundBlurriness>0;M=e.get(M,v)}return M}function g(m){let M=!1,v=u(m);v===null?b(r,o):v&&v.isColor&&(b(v,1),M=!0);let S=a.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(a.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function x(m,M){let v=u(M);v&&(v.isCubeTexture||v.mapping===Gi)?(l===void 0&&(l=new Tt(new ei(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:Ma(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:It,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,_,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Mb.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(nd),l.material.toneMapped=We.getTransfer(v.colorSpace)!==et,(f!==v||p!==v.version||h!==a.toneMapping)&&(l.material.needsUpdate=!0,f=v,p=v.version,h=a.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Tt(new Li(2,2),new Ct({name:"BackgroundMaterial",uniforms:Ma(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:ra,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=We.getTransfer(v.colorSpace)!==et,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||p!==v.version||h!==a.toneMapping)&&(c.material.needsUpdate=!0,f=v,p=v.version,h=a.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function b(m,M){m.getRGB($r,wc(a)),t.buffers.color.setClear($r.r,$r.g,$r.b,M,s)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,M=1){r.set(m),o=M,b(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,b(r,o)},render:g,addToRenderList:x,dispose:d}}function wb(a,e){let t=a.getParameter(a.MAX_VERTEX_ATTRIBS),n={},i=h(null),s=i,r=!1;function o(k,F,P,C,I){let D=!1,U=p(k,C,P,F);s!==U&&(s=U,l(s.object)),D=u(k,C,P,I),D&&g(k,C,P,I),I!==null&&e.update(I,a.ELEMENT_ARRAY_BUFFER),(D||r)&&(r=!1,v(k,F,P,C),I!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return a.createVertexArray()}function l(k){return a.bindVertexArray(k)}function f(k){return a.deleteVertexArray(k)}function p(k,F,P,C){let I=C.wireframe===!0,D=n[F.id];D===void 0&&(D={},n[F.id]=D);let U=k.isInstancedMesh===!0?k.id:0,V=D[U];V===void 0&&(V={},D[U]=V);let O=V[P.id];O===void 0&&(O={},V[P.id]=O);let j=O[I];return j===void 0&&(j=h(c()),O[I]=j),j}function h(k){let F=[],P=[],C=[];for(let I=0;I<t;I++)F[I]=0,P[I]=0,C[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:P,attributeDivisors:C,object:k,attributes:{},index:null}}function u(k,F,P,C){let I=s.attributes,D=F.attributes,U=0,V=P.getAttributes();for(let O in V)if(V[O].location>=0){let q=I[O],ne=D[O];if(ne===void 0&&(O==="instanceMatrix"&&k.instanceMatrix&&(ne=k.instanceMatrix),O==="instanceColor"&&k.instanceColor&&(ne=k.instanceColor)),q===void 0||q.attribute!==ne||ne&&q.data!==ne.data)return!0;U++}return s.attributesNum!==U||s.index!==C}function g(k,F,P,C){let I={},D=F.attributes,U=0,V=P.getAttributes();for(let O in V)if(V[O].location>=0){let q=D[O];q===void 0&&(O==="instanceMatrix"&&k.instanceMatrix&&(q=k.instanceMatrix),O==="instanceColor"&&k.instanceColor&&(q=k.instanceColor));let ne={};ne.attribute=q,q&&q.data&&(ne.data=q.data),I[O]=ne,U++}s.attributes=I,s.attributesNum=U,s.index=C}function x(){let k=s.newAttributes;for(let F=0,P=k.length;F<P;F++)k[F]=0}function b(k){d(k,0)}function d(k,F){let P=s.newAttributes,C=s.enabledAttributes,I=s.attributeDivisors;P[k]=1,C[k]===0&&(a.enableVertexAttribArray(k),C[k]=1),I[k]!==F&&(a.vertexAttribDivisor(k,F),I[k]=F)}function m(){let k=s.newAttributes,F=s.enabledAttributes;for(let P=0,C=F.length;P<C;P++)F[P]!==k[P]&&(a.disableVertexAttribArray(P),F[P]=0)}function M(k,F,P,C,I,D,U){U===!0?a.vertexAttribIPointer(k,F,P,I,D):a.vertexAttribPointer(k,F,P,C,I,D)}function v(k,F,P,C){x();let I=C.attributes,D=P.getAttributes(),U=F.defaultAttributeValues;for(let V in D){let O=D[V];if(O.location>=0){let j=I[V];if(j===void 0&&(V==="instanceMatrix"&&k.instanceMatrix&&(j=k.instanceMatrix),V==="instanceColor"&&k.instanceColor&&(j=k.instanceColor)),j!==void 0){let q=j.normalized,ne=j.itemSize,ie=e.get(j);if(ie===void 0)continue;let xe=ie.buffer,ye=ie.type,Oe=ie.bytesPerElement,Y=ye===a.INT||ye===a.UNSIGNED_INT||j.gpuType===ur;if(j.isInterleavedBufferAttribute){let ee=j.data,se=ee.stride,Pe=j.offset;if(ee.isInstancedInterleavedBuffer){for(let ge=0;ge<O.locationSize;ge++)d(O.location+ge,ee.meshPerAttribute);k.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ge=0;ge<O.locationSize;ge++)b(O.location+ge);a.bindBuffer(a.ARRAY_BUFFER,xe);for(let ge=0;ge<O.locationSize;ge++)M(O.location+ge,ne/O.locationSize,ye,q,se*Oe,(Pe+ne/O.locationSize*ge)*Oe,Y)}else{if(j.isInstancedBufferAttribute){for(let ee=0;ee<O.locationSize;ee++)d(O.location+ee,j.meshPerAttribute);k.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ee=0;ee<O.locationSize;ee++)b(O.location+ee);a.bindBuffer(a.ARRAY_BUFFER,xe);for(let ee=0;ee<O.locationSize;ee++)M(O.location+ee,ne/O.locationSize,ye,q,ne*Oe,ne/O.locationSize*ee*Oe,Y)}}else if(U!==void 0){let q=U[V];if(q!==void 0)switch(q.length){case 2:a.vertexAttrib2fv(O.location,q);break;case 3:a.vertexAttrib3fv(O.location,q);break;case 4:a.vertexAttrib4fv(O.location,q);break;default:a.vertexAttrib1fv(O.location,q)}}}}m()}function S(){A();for(let k in n){let F=n[k];for(let P in F){let C=F[P];for(let I in C){let D=C[I];for(let U in D)f(D[U].object),delete D[U];delete C[I]}}delete n[k]}}function _(k){if(n[k.id]===void 0)return;let F=n[k.id];for(let P in F){let C=F[P];for(let I in C){let D=C[I];for(let U in D)f(D[U].object),delete D[U];delete C[I]}}delete n[k.id]}function E(k){for(let F in n){let P=n[F];for(let C in P){let I=P[C];if(I[k.id]===void 0)continue;let D=I[k.id];for(let U in D)f(D[U].object),delete D[U];delete I[k.id]}}}function y(k){for(let F in n){let P=n[F],C=k.isInstancedMesh===!0?k.id:0,I=P[C];if(I!==void 0){for(let D in I){let U=I[D];for(let V in U)f(U[V].object),delete U[V];delete I[D]}delete P[C],Object.keys(P).length===0&&delete n[F]}}}function A(){R(),r=!0,s!==i&&(s=i,l(s.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:_,releaseStatesOfObject:y,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:b,disableUnusedAttributes:m}}function Ab(a,e,t){let n;function i(c){n=c}function s(c,l){a.drawArrays(n,c,l),t.update(l,n,1)}function r(c,l,f){f!==0&&(a.drawArraysInstanced(n,c,l,f),t.update(l,n,f))}function o(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,f);let h=0;for(let u=0;u<f;u++)h+=l[u];t.update(h,n,1)}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function Eb(a,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=a.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(E){return!(E!==Gt&&n.convert(E)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let y=E===Vt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Zt&&E!==kt&&!y&&n.convert(E)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE))}function c(E){if(E==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(Ie("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let p=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let u=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=a.getParameter(a.MAX_TEXTURE_SIZE),b=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),d=a.getParameter(a.MAX_VERTEX_ATTRIBS),m=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),M=a.getParameter(a.MAX_VARYING_VECTORS),v=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),S=a.getParameter(a.MAX_SAMPLES),_=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:b,maxAttributes:d,maxVertexUniforms:m,maxVaryings:M,maxFragmentUniforms:v,maxSamples:S,samples:_}}function Tb(a){let e=this,t=null,n=0,i=!1,s=!1,r=new fn,o=new Ue,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let u=p.length!==0||h||n!==0||i;return i=h,n=p.length,u},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,h){t=f(p,h,0)},this.setState=function(p,h,u){let g=p.clippingPlanes,x=p.clipIntersection,b=p.clipShadows,d=a.get(p);if(!i||g===null||g.length===0||s&&!b)s?f(null):l();else{let m=s?0:n,M=m*4,v=d.clippingState||null;c.value=v,v=f(g,h,M,u);for(let S=0;S!==M;++S)v[S]=t[S];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=m}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(p,h,u,g){let x=p!==null?p.length:0,b=null;if(x!==0){if(b=c.value,g!==!0||b===null){let d=u+x*4,m=h.matrixWorldInverse;o.getNormalMatrix(m),(b===null||b.length<d)&&(b=new Float32Array(d));for(let M=0,v=u;M!==x;++M,v+=4)r.copy(p[M]).applyMatrix4(m,o),r.normal.toArray(b,v),b[v+3]=r.constant}c.value=b,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,b}}var ci=4,Rb=6,Cb=20,Ib=256,Qi=new ya,Nh=new Je,Fc=null,Nc=0,Dc=0,Uc=!1,kb=new G,Sa=new G,to=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:r=256,position:o=kb}=s;Fc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Fc,Nc,Dc),this._renderer.xr.enabled=Uc,e.scissorTest=!1,oi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===oa||e.mapping===_a?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ct,minFilter:ct,generateMipmaps:!1,type:Vt,format:Gt,colorSpace:ga,depthBuffer:!1},i=Dh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dh(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Pb(s)),this._blurMaterial=Nb(s,e,t),this._ggxMaterial=Fb(s,e,t)}return i}_compileMaterial(e){let t=new Tt(new Et,e);this._renderer.compile(t,Qi)}_sceneToCubeUV(e,t,n,i,s){let c=new Ut(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],p=this._renderer,h=p.autoClear,u=p.toneMapping;p.getClearColor(Nh),p.toneMapping=mn,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(i),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Tt(new ei,new ki({name:"PMREM.Background",side:It,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,b=x.material,d=!1,m=e.background;m?m.isColor&&(b.color.copy(m),e.background=null,d=!0):(b.color.copy(Nh),d=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+f[M],s.y,s.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+f[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+f[M]));let S=this._cubeSize;oi(i,v*S,M>2?S:0,S,S),p.setRenderTarget(i),d&&p.render(x,c),p.render(e,c)}p.toneMapping=u,p.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===oa||e.mapping===_a;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uh());let s=i?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=s;let o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;oi(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,Qi)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,s=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;let c=r.uniforms,l=n/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),p=Math.sqrt(l*l-f*f),h=l*1.25,u=p*h,{_lodMax:g}=this,x=this._sizeLods[n],b=3*x*(n>g-ci?n-g+ci:0),d=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=u,c.mipInt.value=g-t,oi(s,b,d,3*x,2*x),i.setRenderTarget(s),i.render(o,Qi),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=g-n,oi(e,b,d,3*x,2*x),i.setRenderTarget(e),i.render(o,Qi)}_blur(e,t,n,i){let s=this._pingPongRenderTarget,r=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,n,r),this._blurPass(s,e,n,n,r)}_blurPass(e,t,n,i,s){let r=this._renderer,o=this._blurMaterial,c=this._lodMeshes[i];c.material=o;let l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=s,l.mipInt.value=this._lodMax-n;let f=this._sizeLods[i],p=3*f*(i>this._lodMax-ci?i-this._lodMax+ci:0),h=4*(this._cubeSize-f);oi(t,p,h,3*f,2*f),r.setRenderTarget(t),r.render(c,Qi)}};function Pb(a){let e=[],t=[],n=a,i=a-ci+1+Rb;for(let s=0;s<i;s++){let r=Math.pow(2,n);e.push(r);let o=1/(r-2),c=-o,l=1+o,f=[c,c,l,c,l,l,c,c,l,l,c,l],p=6,h=6,u=3,g=new Float32Array(u*h*p),x=new Float32Array(u*h*p);for(let d=0;d<p;d++){let m=d%3*2/3-1,M=d>2?0:-1,v=[m,M,0,m+2/3,M,0,m+2/3,M+1,0,m,M,0,m+2/3,M+1,0,m,M+1,0];g.set(v,u*h*d);for(let S=0;S<h;S++){let _=f[S*2]*2-1,E=f[S*2+1]*2-1;d===0?Sa.set(1,E,_):d===1?Sa.set(-_,1,-E):d===2?Sa.set(-_,E,1):d===3?Sa.set(-1,E,-_):d===4?Sa.set(-_,-1,E):Sa.set(_,E,-1),Sa.toArray(x,(d*h+S)*u)}}let b=new Et;b.setAttribute("position",new ft(g,u)),b.setAttribute("outputDirection",new ft(x,u)),t.push(new Tt(b,null)),n>ci&&n--}return{lodMeshes:t,sizeLods:e}}function Dh(a,e,t){let n=new Lt(a,e,t);return n.texture.mapping=Gi,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function oi(a,e,t,n,i){a.viewport.set(e,t,n,i),a.scissor.set(e,t,n,i)}function Fb(a,e,t){return new Ct({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ib,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ao(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function Nb(a,e,t){return new Ct({name:"SphericalGaussianBlur",defines:{SAMPLES:Cb,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ao(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function Uh(){return new Ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ao(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function Lh(){return new Ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ao(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function ao(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var hi=class extends Lt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Di(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ei(5,5,5),s=new Ct({name:"CubemapFromEquirect",uniforms:Ma(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:It,blending:An});s.uniforms.tEquirect.value=t;let r=new Tt(i,s),o=t.minFilter;return t.minFilter===Ln&&(t.minFilter=ct),new ti(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}};function Db(a){let e=new WeakMap,t=new WeakMap,n=null;function i(h,u=!1){return h==null?null:u?r(h):s(h)}function s(h){if(h&&h.isTexture){let u=h.mapping;if(u===hr||u===dr)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new hi(g.height);return x.fromEquirectangularTexture(a,h),e.set(h,x),h.addEventListener("dispose",l),o(x.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture){let u=h.mapping,g=u===hr||u===dr,x=u===oa||u===_a;if(g||x){let b=t.get(h),d=b!==void 0?b.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new to(a)),b=g?n.fromEquirectangular(h,b):n.fromCubemap(h,b),b.texture.pmremVersion=h.pmremVersion,t.set(h,b),b.texture;if(b!==void 0)return b.texture;{let m=h.image;return g&&m&&m.height>0||x&&m&&c(m)?(n===null&&(n=new to(a)),b=g?n.fromEquirectangular(h):n.fromCubemap(h),b.texture.pmremVersion=h.pmremVersion,t.set(h,b),h.addEventListener("dispose",f),b.texture):null}}}return h}function o(h,u){return u===hr?h.mapping=oa:u===dr&&(h.mapping=_a),h}function c(h){let u=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&u++;return u===g}function l(h){let u=h.target;u.removeEventListener("dispose",l);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function f(h){let u=h.target;u.removeEventListener("dispose",f);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:p}}function Ub(a){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=a.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ma("WebGLRenderer: "+n+" extension not supported."),i}}}function Lb(a,e,t,n){let i={},s=new WeakMap;function r(p){let h=p.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",r),delete i[h.id];let u=s.get(h);u&&(e.remove(u),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(p,h){return i[h.id]===!0||(h.addEventListener("dispose",r),i[h.id]=!0,t.memory.geometries++),h}function c(p){let h=p.attributes;for(let u in h)e.update(h[u],a.ARRAY_BUFFER)}function l(p){let h=[],u=p.index,g=p.attributes.position,x=0;if(g===void 0)return;if(u!==null){let m=u.array;x=u.version;for(let M=0,v=m.length;M<v;M+=3){let S=m[M+0],_=m[M+1],E=m[M+2];h.push(S,_,_,E,E,S)}}else{let m=g.array;x=g.version;for(let M=0,v=m.length/3-1;M<v;M+=3){let S=M+0,_=M+1,E=M+2;h.push(S,_,_,E,E,S)}}let b=new(g.count>=65535?Ci:Ri)(h,1);b.version=x;let d=s.get(p);d&&e.remove(d),s.set(p,b)}function f(p){let h=s.get(p);if(h){let u=p.index;u!==null&&h.version<u.version&&l(p)}else l(p);return s.get(p)}return{get:o,update:c,getWireframeAttribute:f}}function Ob(a,e,t){let n;function i(p){n=p}let s,r;function o(p){s=p.type,r=p.bytesPerElement}function c(p,h){a.drawElements(n,h,s,p*r),t.update(h,n,1)}function l(p,h,u){u!==0&&(a.drawElementsInstanced(n,h,s,p*r,u),t.update(h,n,u))}function f(p,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,p,0,u);let x=0;for(let b=0;b<u;b++)x+=h[b];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function Bb(a){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(t.calls++,r){case a.TRIANGLES:t.triangles+=o*(s/3);break;case a.LINES:t.lines+=o*(s/2);break;case a.LINE_STRIP:t.lines+=o*(s-1);break;case a.LINE_LOOP:t.lines+=o*s;break;case a.POINTS:t.points+=o*s;break;default:Fe("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function zb(a,e,t){let n=new WeakMap,i=new pt;function s(r,o,c){let l=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==p){let A=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,b=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],M=0;u===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=o.attributes.position.count*M,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let _=new Float32Array(v*S*4*p),E=new Ai(_,v,S,p);E.type=kt,E.needsUpdate=!0;let y=M*4;for(let R=0;R<p;R++){let k=b[R],F=d[R],P=m[R],C=v*S*4*R;for(let I=0;I<k.count;I++){let D=I*y;u===!0&&(i.fromBufferAttribute(k,I),_[C+D+0]=i.x,_[C+D+1]=i.y,_[C+D+2]=i.z,_[C+D+3]=0),g===!0&&(i.fromBufferAttribute(F,I),_[C+D+4]=i.x,_[C+D+5]=i.y,_[C+D+6]=i.z,_[C+D+7]=0),x===!0&&(i.fromBufferAttribute(P,I),_[C+D+8]=i.x,_[C+D+9]=i.y,_[C+D+10]=i.z,_[C+D+11]=P.itemSize===4?i.w:1)}}h={count:p,texture:E,size:new Xe(v,S)},n.set(o,h),o.addEventListener("dispose",A)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(a,"morphTexture",r.morphTexture,t);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let g=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(a,"morphTargetBaseInfluence",g),c.getUniforms().setValue(a,"morphTargetInfluences",l)}c.getUniforms().setValue(a,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(a,"morphTargetsTextureSize",h.size)}return{update:s}}function jb(a,e,t,n,i){let s=new WeakMap;function r(l){let f=i.render.frame,p=l.geometry,h=e.get(l,p);if(s.get(h)!==f&&(e.update(h),s.set(h,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==f&&(t.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,a.ARRAY_BUFFER),s.set(l,f))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==f&&(u.update(),s.set(u,f))}return h}function o(){s=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:r,dispose:o}}var Hb={[ic]:"LINEAR_TONE_MAPPING",[sc]:"REINHARD_TONE_MAPPING",[rc]:"CINEON_TONE_MAPPING",[oc]:"ACES_FILMIC_TONE_MAPPING",[lc]:"AGX_TONE_MAPPING",[hc]:"NEUTRAL_TONE_MAPPING",[cc]:"CUSTOM_TONE_MAPPING"};function Vb(a,e,t,n,i,s){let r=new Lt(e,t,{type:a,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new Et;l.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Rt([0,2,0,0,2,0],2));let f=new Js({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Tt(l,f),h=new ya(-1,1,1,-1,0,1),u=null,g=null,x=!1,b,d=null,m=[],M=!1;this.setSize=function(v,S){r.setSize(v,S),o!==null&&o.setSize(v,S),c!==null&&c.setSize(v,S);for(let _=0;_<m.length;_++){let E=m[_];E.setSize&&E.setSize(v,S)}},this.setEffects=function(v){m=v,M=m.length>0&&m[0].isRenderPass===!0;let S=r.width,_=r.height;m.length>0&&o===null&&(o=new Lt(S,_,{type:Vt,depthBuffer:!1,stencilBuffer:!1}),c=new Lt(S,_,{type:Vt,depthBuffer:!1,stencilBuffer:!1}));for(let E=0;E<m.length;E++){let y=m[E];y.setSize&&y.setSize(S,_)}},this.begin=function(v,S){if(x||v.toneMapping===mn&&m.length===0)return!1;if(d=S,S!==null){let _=S.width,E=S.height;(r.width!==_||r.height!==E)&&this.setSize(_,E)}return M===!1&&v.setRenderTarget(r),b=v.toneMapping,v.toneMapping=mn,!0},this.hasRenderPass=function(){return M},this.end=function(v,S){v.toneMapping=b,x=!0;let _=r,E=o;for(let y=0;y<m.length;y++){let A=m[y];A.enabled!==!1&&(A.render(v,E,_,S),A.needsSwap!==!1&&(_=E,E=E===o?c:o))}if(u!==v.outputColorSpace||g!==v.toneMapping){u=v.outputColorSpace,g=v.toneMapping,f.defines={},We.getTransfer(u)===et&&(f.defines.SRGB_TRANSFER="");let y=Hb[g];y&&(f.defines[y]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,v.setRenderTarget(d),v.render(p,h),d=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),f.dispose()}}var ad=new Ht,Bc=new wn(1,1),id=new Ai,sd=new Xs,rd=new Di,Oh=[],Bh=[],zh=new Float32Array(16),jh=new Float32Array(9),Hh=new Float32Array(4);function di(a,e,t){let n=a[0];if(n<=0||n>0)return a;let i=e*t,s=Oh[i];if(s===void 0&&(s=new Float32Array(i),Oh[i]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,a[r].toArray(s,o)}return s}function _t(a,e){if(a.length!==e.length)return!1;for(let t=0,n=a.length;t<n;t++)if(a[t]!==e[t])return!1;return!0}function Mt(a,e){for(let t=0,n=e.length;t<n;t++)a[t]=e[t]}function io(a,e){let t=Bh[e];t===void 0&&(t=new Int32Array(e),Bh[e]=t);for(let n=0;n!==e;++n)t[n]=a.allocateTextureUnit();return t}function Gb(a,e){let t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function Wb(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;a.uniform2fv(this.addr,e),Mt(t,e)}}function Xb(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;a.uniform3fv(this.addr,e),Mt(t,e)}}function qb(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;a.uniform4fv(this.addr,e),Mt(t,e)}}function Jb(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(_t(t,n))return;Hh.set(n),a.uniformMatrix2fv(this.addr,!1,Hh),Mt(t,n)}}function Kb(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(_t(t,n))return;jh.set(n),a.uniformMatrix3fv(this.addr,!1,jh),Mt(t,n)}}function Yb(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(_t(t,n))return;zh.set(n),a.uniformMatrix4fv(this.addr,!1,zh),Mt(t,n)}}function Zb(a,e){let t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function Qb(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;a.uniform2iv(this.addr,e),Mt(t,e)}}function $b(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;a.uniform3iv(this.addr,e),Mt(t,e)}}function em(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;a.uniform4iv(this.addr,e),Mt(t,e)}}function tm(a,e){let t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function nm(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;a.uniform2uiv(this.addr,e),Mt(t,e)}}function am(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;a.uniform3uiv(this.addr,e),Mt(t,e)}}function im(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;a.uniform4uiv(this.addr,e),Mt(t,e)}}function sm(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i);let s;this.type===a.SAMPLER_2D_SHADOW?(Bc.compareFunction=t.isReversedDepthBuffer()?Zr:Yr,s=Bc):s=ad,t.setTexture2D(e||s,i)}function rm(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||sd,i)}function om(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||rd,i)}function cm(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||id,i)}function lm(a){switch(a){case 5126:return Gb;case 35664:return Wb;case 35665:return Xb;case 35666:return qb;case 35674:return Jb;case 35675:return Kb;case 35676:return Yb;case 5124:case 35670:return Zb;case 35667:case 35671:return Qb;case 35668:case 35672:return $b;case 35669:case 35673:return em;case 5125:return tm;case 36294:return nm;case 36295:return am;case 36296:return im;case 35678:case 36198:case 36298:case 36306:case 35682:return sm;case 35679:case 36299:case 36307:return rm;case 35680:case 36300:case 36308:case 36293:return om;case 36289:case 36303:case 36311:case 36292:return cm}}function hm(a,e){a.uniform1fv(this.addr,e)}function dm(a,e){let t=di(e,this.size,2);a.uniform2fv(this.addr,t)}function fm(a,e){let t=di(e,this.size,3);a.uniform3fv(this.addr,t)}function um(a,e){let t=di(e,this.size,4);a.uniform4fv(this.addr,t)}function pm(a,e){let t=di(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function bm(a,e){let t=di(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function mm(a,e){let t=di(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function gm(a,e){a.uniform1iv(this.addr,e)}function xm(a,e){a.uniform2iv(this.addr,e)}function ym(a,e){a.uniform3iv(this.addr,e)}function vm(a,e){a.uniform4iv(this.addr,e)}function _m(a,e){a.uniform1uiv(this.addr,e)}function Mm(a,e){a.uniform2uiv(this.addr,e)}function Sm(a,e){a.uniform3uiv(this.addr,e)}function wm(a,e){a.uniform4uiv(this.addr,e)}function Am(a,e,t){let n=this.cache,i=e.length,s=io(t,i);_t(n,s)||(a.uniform1iv(this.addr,s),Mt(n,s));let r;this.type===a.SAMPLER_2D_SHADOW?r=Bc:r=ad;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||r,s[o])}function Em(a,e,t){let n=this.cache,i=e.length,s=io(t,i);_t(n,s)||(a.uniform1iv(this.addr,s),Mt(n,s));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||sd,s[r])}function Tm(a,e,t){let n=this.cache,i=e.length,s=io(t,i);_t(n,s)||(a.uniform1iv(this.addr,s),Mt(n,s));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||rd,s[r])}function Rm(a,e,t){let n=this.cache,i=e.length,s=io(t,i);_t(n,s)||(a.uniform1iv(this.addr,s),Mt(n,s));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||id,s[r])}function Cm(a){switch(a){case 5126:return hm;case 35664:return dm;case 35665:return fm;case 35666:return um;case 35674:return pm;case 35675:return bm;case 35676:return mm;case 5124:case 35670:return gm;case 35667:case 35671:return xm;case 35668:case 35672:return ym;case 35669:case 35673:return vm;case 5125:return _m;case 36294:return Mm;case 36295:return Sm;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Am;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return Rm}}var zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lm(t.type)}},jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cm(t.type)}},Hc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Lc=/(\w+)(\])?(\[|\.)?/g;function Vh(a,e){a.seq.push(e),a.map[e.id]=e}function Im(a,e,t){let n=a.name,i=n.length;for(Lc.lastIndex=0;;){let s=Lc.exec(n),r=Lc.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===i){Vh(t,l===void 0?new zc(o,a,e):new jc(o,a,e));break}else{let p=t.map[o];p===void 0&&(p=new Hc(o),Vh(t,p)),t=p}}}var li=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),c=e.getUniformLocation(t,o.name);Im(o,c,this)}let i=[],s=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):s.push(r);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in t&&n.push(r)}return n}};function Gh(a,e,t){let n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),n}var km=37297,Pm=0;function Fm(a,e){let t=a.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=i;r<s;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}var Wh=new Ue;function Nm(a){We._getMatrix(Wh,We.workingColorSpace,a);let e=`mat3( ${Wh.elements.map(t=>t.toFixed(4))} )`;switch(We.getTransfer(a)){case Si:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function Xh(a,e,t){let n=a.getShaderParameter(e,a.COMPILE_STATUS),s=(a.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Fm(a.getShaderSource(e),o)}else return s}function Dm(a,e){let t=Nm(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Um={[ic]:"Linear",[sc]:"Reinhard",[rc]:"Cineon",[oc]:"ACESFilmic",[lc]:"AgX",[hc]:"Neutral",[cc]:"Custom"};function Lm(a,e){let t=Um[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var eo=new G;function Om(){We.getLuminanceCoefficients(eo);let a=eo.x.toFixed(4),e=eo.y.toFixed(4),t=eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bm(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(es).join(`
`)}function zm(a){let e=[];for(let t in a){let n=a[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jm(a,e){let t={},n=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=a.getActiveAttrib(e,i),r=s.name,o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:a.getAttribLocation(e,r),locationSize:o}}return t}function es(a){return a!==""}function qh(a,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jh(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vc(a){return a.replace(Hm,Gm)}var Vm=new Map;function Gm(a,e){let t=je[e];if(t===void 0){let n=Vm.get(e);if(n!==void 0)t=je[n],Ie('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Vc(t)}var Wm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kh(a){return a.replace(Wm,Xm)}function Xm(a,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Yh(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var qm={[Vi]:"SHADOWMAP_TYPE_PCF",[ni]:"SHADOWMAP_TYPE_VSM"};function Jm(a){return qm[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Km={[oa]:"ENVMAP_TYPE_CUBE",[_a]:"ENVMAP_TYPE_CUBE",[Gi]:"ENVMAP_TYPE_CUBE_UV"};function Ym(a){return a.envMap===!1?"ENVMAP_TYPE_CUBE":Km[a.envMapMode]||"ENVMAP_TYPE_CUBE"}var Zm={[_a]:"ENVMAP_MODE_REFRACTION"};function Qm(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":Zm[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $m={[ac]:"ENVMAP_BLENDING_MULTIPLY",[uh]:"ENVMAP_BLENDING_MIX",[ph]:"ENVMAP_BLENDING_ADD"};function eg(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":$m[a.combine]||"ENVMAP_BLENDING_NONE"}function tg(a){let e=a.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ng(a,e,t,n){let i=a.getContext(),s=t.defines,r=t.vertexShader,o=t.fragmentShader,c=Jm(t),l=Ym(t),f=Qm(t),p=eg(t),h=tg(t),u=Bm(t),g=zm(s),x=i.createProgram(),b,d,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(es).join(`
`),b.length>0&&(b+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(es).join(`
`),d.length>0&&(d+=`
`)):(b=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(es).join(`
`),d=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mn?"#define TONE_MAPPING":"",t.toneMapping!==mn?je.tonemapping_pars_fragment:"",t.toneMapping!==mn?Lm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Dm("linearToOutputTexel",t.outputColorSpace),Om(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(es).join(`
`)),r=Vc(r),r=qh(r,t),r=Jh(r,t),o=Vc(o),o=qh(o,t),o=Jh(o,t),r=Kh(r),o=Kh(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,d=["#define varying in",t.glslVersion===_c?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=m+b+r,v=m+d+o,S=Gh(i,i.VERTEX_SHADER,M),_=Gh(i,i.FRAGMENT_SHADER,v);i.attachShader(x,S),i.attachShader(x,_),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(k){if(a.debug.checkShaderErrors){let F=i.getProgramInfoLog(x)||"",P=i.getShaderInfoLog(S)||"",C=i.getShaderInfoLog(_)||"",I=F.trim(),D=P.trim(),U=C.trim(),V=!0,O=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(V=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(i,x,S,_);else{let j=Xh(i,S,"vertex"),q=Xh(i,_,"fragment");Fe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+I+`
`+j+`
`+q)}else I!==""?Ie("WebGLProgram: Program Info Log:",I):(D===""||U==="")&&(O=!1);O&&(k.diagnostics={runnable:V,programLog:I,vertexShader:{log:D,prefix:b},fragmentShader:{log:U,prefix:d}})}i.deleteShader(S),i.deleteShader(_),y=new li(i,x),A=jm(i,x)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(x,km)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Pm++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=_,this}var ag=0,Gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wc(e),t.set(e,n)),n}},Wc=class{constructor(e){this.id=ag++,this.code=e,this.usedTimes=0}};function ig(a){return a===la||a===Yi||a===Zi}function sg(a,e,t,n,i,s){let r=new Ei,o=new Gc,c=new Set,l=[],f=new Map,p=n.logarithmicDepthBuffer,h=n.precision,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function x(y,A,R,k,F,P){let C=k.fog,I=F.geometry,D=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?k.environment:null,U=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,V=e.get(y.envMap||D,U),O=V&&V.mapping===Gi?V.image.height:null,j=u[y.type];y.precision!==null&&(h=n.getMaxPrecision(y.precision),h!==y.precision&&Ie("WebGLProgram.getParameters:",y.precision,"not supported, using",h,"instead."));let q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ne=q!==void 0?q.length:0,ie=0;I.morphAttributes.position!==void 0&&(ie=1),I.morphAttributes.normal!==void 0&&(ie=2),I.morphAttributes.color!==void 0&&(ie=3);let xe,ye,Oe,Y;if(j){let rt=Tn[j];xe=rt.vertexShader,ye=rt.fragmentShader}else{xe=y.vertexShader,ye=y.fragmentShader;let rt=o.getVertexShaderStage(y),Qe=o.getFragmentShaderStage(y);o.update(y,rt,Qe),Oe=rt.id,Y=Qe.id}let ee=a.getRenderTarget(),se=a.state.buffers.depth.getReversed(),Pe=F.isInstancedMesh===!0,ge=F.isBatchedMesh===!0,Ne=!!y.map,bt=!!y.matcap,Be=!!V,qe=!!y.aoMap,at=!!y.lightMap,De=!!y.bumpMap&&y.wireframe===!1,Ce=!!y.normalMap,mt=!!y.displacementMap,St=!!y.emissiveMap,st=!!y.metalnessMap,dt=!!y.roughnessMap,z=y.anisotropy>0,Pt=y.clearcoat>0,tt=y.dispersion>0,N=y.retroreflectivity>0,w=y.iridescence>0,H=y.sheen>0,J=y.transmission>0,Z=z&&!!y.anisotropyMap,re=Pt&&!!y.clearcoatMap,oe=Pt&&!!y.clearcoatNormalMap,Q=Pt&&!!y.clearcoatRoughnessMap,te=w&&!!y.iridescenceMap,ce=w&&!!y.iridescenceThicknessMap,Ee=H&&!!y.sheenColorMap,fe=H&&!!y.sheenRoughnessMap,le=!!y.specularMap,Te=!!y.specularColorMap,ke=!!y.specularIntensityMap,Le=J&&!!y.transmissionMap,B=J&&!!y.thicknessMap,he=!!y.gradientMap,$=!!y.alphaMap,de=y.alphaTest>0,me=!!y.alphaHash,ae=!!y.extensions,Re=mn;y.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Re=a.toneMapping);let we={shaderID:j,shaderType:y.type,shaderName:y.name,vertexShader:xe,fragmentShader:ye,defines:y.defines,customVertexShaderID:Oe,customFragmentShaderID:Y,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:h,batching:ge,batchingColor:ge&&F._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&F.instanceColor!==null,instancingMorph:Pe&&F.morphTexture!==null,outputColorSpace:ee===null?a.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:We.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ne,matcap:bt,envMap:Be,envMapMode:Be&&V.mapping,envMapCubeUVHeight:O,aoMap:qe,lightMap:at,bumpMap:De,normalMap:Ce,displacementMap:mt,emissiveMap:St,normalMapObjectSpace:Ce&&y.normalMapType===gh,normalMapTangentSpace:Ce&&y.normalMapType===yc,packedNormalMap:Ce&&y.normalMapType===yc&&ig(y.normalMap.format),metalnessMap:st,roughnessMap:dt,anisotropy:z,anisotropyMap:Z,clearcoat:Pt,clearcoatMap:re,clearcoatNormalMap:oe,clearcoatRoughnessMap:Q,dispersion:tt,retroreflection:N,iridescence:w,iridescenceMap:te,iridescenceThicknessMap:ce,sheen:H,sheenColorMap:Ee,sheenRoughnessMap:fe,specularMap:le,specularColorMap:Te,specularIntensityMap:ke,transmission:J,transmissionMap:Le,thicknessMap:B,gradientMap:he,opaque:y.transparent===!1&&y.blending===ai&&y.alphaToCoverage===!1,alphaMap:$,alphaTest:de,alphaHash:me,combine:y.combine,mapUv:Ne&&g(y.map.channel),aoMapUv:qe&&g(y.aoMap.channel),lightMapUv:at&&g(y.lightMap.channel),bumpMapUv:De&&g(y.bumpMap.channel),normalMapUv:Ce&&g(y.normalMap.channel),displacementMapUv:mt&&g(y.displacementMap.channel),emissiveMapUv:St&&g(y.emissiveMap.channel),metalnessMapUv:st&&g(y.metalnessMap.channel),roughnessMapUv:dt&&g(y.roughnessMap.channel),anisotropyMapUv:Z&&g(y.anisotropyMap.channel),clearcoatMapUv:re&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:oe&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:fe&&g(y.sheenRoughnessMap.channel),specularMapUv:le&&g(y.specularMap.channel),specularColorMapUv:Te&&g(y.specularColorMap.channel),specularIntensityMapUv:ke&&g(y.specularIntensityMap.channel),transmissionMapUv:Le&&g(y.transmissionMap.channel),thicknessMapUv:B&&g(y.thicknessMap.channel),alphaMapUv:$&&g(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ce||z),vertexNormals:!!I.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!I.attributes.uv&&(Ne||$),fog:!!C,useFog:y.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||I.attributes.normal===void 0&&Ce===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:se,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ie,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:P.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:a.shadowMap.enabled&&R.length>0,shadowMapType:a.shadowMap.type,toneMapping:Re,decodeVideoTexture:Ne&&y.map.isVideoTexture===!0&&We.getTransfer(y.map.colorSpace)===et,decodeVideoTextureEmissive:St&&y.emissiveMap.isVideoTexture===!0&&We.getTransfer(y.emissiveMap.colorSpace)===et,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Yt,flipSided:y.side===It,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ae&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&y.extensions.multiDraw===!0||ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function b(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)A.push(R),A.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(d(A,y),m(A,y),A.push(a.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function d(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numSunLights),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numSunLightShadows),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function m(y,A){r.disableAll(),A.instancing&&r.enable(0),A.instancingColor&&r.enable(1),A.instancingMorph&&r.enable(2),A.matcap&&r.enable(3),A.envMap&&r.enable(4),A.normalMapObjectSpace&&r.enable(5),A.normalMapTangentSpace&&r.enable(6),A.clearcoat&&r.enable(7),A.iridescence&&r.enable(8),A.alphaTest&&r.enable(9),A.vertexColors&&r.enable(10),A.vertexAlphas&&r.enable(11),A.vertexUv1s&&r.enable(12),A.vertexUv2s&&r.enable(13),A.vertexUv3s&&r.enable(14),A.vertexTangents&&r.enable(15),A.anisotropy&&r.enable(16),A.alphaHash&&r.enable(17),A.batching&&r.enable(18),A.dispersion&&r.enable(19),A.retroreflection&&r.enable(24),A.batchingColor&&r.enable(20),A.gradientMap&&r.enable(21),A.packedNormalMap&&r.enable(22),A.vertexNormals&&r.enable(23),y.push(r.mask),r.disableAll(),A.fog&&r.enable(0),A.useFog&&r.enable(1),A.flatShading&&r.enable(2),A.logarithmicDepthBuffer&&r.enable(3),A.reversedDepthBuffer&&r.enable(4),A.skinning&&r.enable(5),A.morphTargets&&r.enable(6),A.morphNormals&&r.enable(7),A.morphColors&&r.enable(8),A.premultipliedAlpha&&r.enable(9),A.shadowMapEnabled&&r.enable(10),A.doubleSided&&r.enable(11),A.flipSided&&r.enable(12),A.useDepthPacking&&r.enable(13),A.dithering&&r.enable(14),A.transmission&&r.enable(15),A.sheen&&r.enable(16),A.opaque&&r.enable(17),A.pointsUvs&&r.enable(18),A.decodeVideoTexture&&r.enable(19),A.decodeVideoTextureEmissive&&r.enable(20),A.alphaToCoverage&&r.enable(21),A.numLightProbeGrids>0&&r.enable(22),A.hasPositionAttribute&&r.enable(23),y.push(r.mask)}function M(y){let A=u[y.type],R;if(A){let k=Tn[A];R=kh.clone(k.uniforms)}else R=y.uniforms;return R}function v(y,A){let R=f.get(A);return R!==void 0?++R.usedTimes:(R=new ng(a,A,y,i),l.push(R),f.set(A,R)),R}function S(y){if(--y.usedTimes===0){let A=l.indexOf(y);l[A]=l[l.length-1],l.pop(),f.delete(y.cacheKey),y.destroy()}}function _(y){o.remove(y)}function E(){o.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:M,acquireProgram:v,releaseProgram:S,releaseShaderCache:_,programs:l,dispose:E}}function rg(){let a=new WeakMap;function e(r){return a.has(r)}function t(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function n(r){a.delete(r)}function i(r,o,c){a.get(r)[o]=c}function s(){a=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function og(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.materialVariant!==e.materialVariant?a.materialVariant-e.materialVariant:a.z!==e.z?a.z-e.z:a.id-e.id}function Zh(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function Qh(){let a=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function r(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function o(h,u,g,x,b,d){let m=a[e];return m===void 0?(m={id:h.id,object:h,geometry:u,material:g,materialVariant:r(h),groupOrder:x,renderOrder:h.renderOrder,z:b,group:d},a[e]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=g,m.materialVariant=r(h),m.groupOrder=x,m.renderOrder=h.renderOrder,m.z=b,m.group=d),e++,m}function c(h,u,g,x,b,d,m){m.reversedDepth===!0&&(b=-b);let M=o(h,u,g,x,b,d);g.transmission>0?n.push(M):g.transparent===!0?i.push(M):t.push(M)}function l(h,u,g,x,b,d){let m=o(h,u,g,x,b,d);g.transmission>0?n.unshift(m):g.transparent===!0?i.unshift(m):t.unshift(m)}function f(h,u){t.length>1&&t.sort(h||og),n.length>1&&n.sort(u||Zh),i.length>1&&i.sort(u||Zh)}function p(){for(let h=e,u=a.length;h<u;h++){let g=a[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:c,unshift:l,finish:p,sort:f}}function cg(){let a=new WeakMap;function e(n,i){let s=a.get(n),r;return s===void 0?(r=new Qh,a.set(n,[r])):i>=s.length?(r=new Qh,s.push(r)):r=s[i],r}function t(){a=new WeakMap}return{get:e,dispose:t}}function lg(){let a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Je};break;case"SpotLight":t={position:new G,direction:new G,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new G,halfWidth:new G,halfHeight:new G};break}return a[e.id]=t,t}}}function hg(){let a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}var dg=0;function fg(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function ug(a){let e=new lg,t=hg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let i=new G,s=new Ye,r=new Ye;function o(l){let f=0,p=0,h=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let u=0,g=0,x=0,b=0,d=0,m=0,M=0,v=0,S=0,_=0,E=0,y=0,A=0,R=0;l.sort(fg);for(let F=0,P=l.length;F<P;F++){let C=l[F],I=C.color,D=C.intensity,U=C.distance,V=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===la?V=C.shadow.map.texture:V=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)f+=I.r*D,p+=I.g*D,h+=I.b*D;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],D);R++}else if(C.isSunLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,q=t.get(C);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[g]=q,n.sunShadowMap[g]=V;let ne=j.getViewportCount();for(let ie=0;ie<ne;ie++)n.sunShadowMatrix[x+ie]=j.getMatrix(ie),n.sunShadowCascade[x+ie]=j._cascadeData[ie];x+=ne,g++}n.sun[u]=O,u++}else if(C.isDirectionalLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,q=t.get(C);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.directionalShadow[b]=q,n.directionalShadowMap[b]=V,n.directionalShadowMatrix[b]=C.shadow.matrix,S++}n.directional[b]=O,b++}else if(C.isSpotLight){let O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(I).multiplyScalar(D),O.distance=U,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[m]=O;let j=C.shadow;if(C.map&&(n.spotLightMap[y]=C.map,y++,j.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[m]=j.matrix,C.castShadow){let q=t.get(C);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.spotShadow[m]=q,n.spotShadowMap[m]=V,E++}m++}else if(C.isRectAreaLight){let O=e.get(C);O.color.copy(I).multiplyScalar(D),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[M]=O,M++}else if(C.isPointLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let j=C.shadow,q=t.get(C);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,q.shadowCameraNear=j.camera.near,q.shadowCameraFar=j.camera.far,n.pointShadow[d]=q,n.pointShadowMap[d]=V,n.pointShadowMatrix[d]=C.shadow.matrix,_++}n.point[d]=O,d++}else if(C.isHemisphereLight){let O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(D),O.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[v]=O,v++}}M>0&&(a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=h;let k=n.hash;(k.sunLength!==u||k.directionalLength!==b||k.pointLength!==d||k.spotLength!==m||k.rectAreaLength!==M||k.hemiLength!==v||k.numSunShadows!==g||k.numDirectionalShadows!==S||k.numPointShadows!==_||k.numSpotShadows!==E||k.numSpotMaps!==y||k.numLightProbes!==R)&&(n.sun.length=u,n.directional.length=b,n.spot.length=m,n.rectArea.length=M,n.point.length=d,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=E,n.spotShadowMap.length=E,n.spotLightMatrix.length=E+y-A,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,k.sunLength=u,k.directionalLength=b,k.pointLength=d,k.spotLength=m,k.rectAreaLength=M,k.hemiLength=v,k.numSunShadows=g,k.numDirectionalShadows=S,k.numPointShadows=_,k.numSpotShadows=E,k.numSpotMaps=y,k.numLightProbes=R,n.version=dg++)}function c(l,f){let p=0,h=0,u=0,g=0,x=0,b=0,d=f.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){let v=l[m];if(v.isSunLight){let S=n.sun[p];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(d),p++}else if(v.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(d),h++}else if(v.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(d),g++}else if(v.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(d),r.identity(),s.copy(v.matrixWorld),s.premultiply(d),r.extractRotation(s),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),x++}else if(v.isPointLight){let S=n.point[u];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(d),u++}else if(v.isHemisphereLight){let S=n.hemi[b];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(d),b++}}}return{setup:o,setupView:c,state:n}}function $h(a){let e=new ug(a),t=[],n=[],i=[];function s(h){p.camera=h,t.length=0,n.length=0,i.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function c(h){i.push(h)}function l(){e.setup(t)}function f(h){e.setupView(t,h)}let p={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:p,setupLights:l,setupLightsView:f,pushLight:r,pushShadow:o,pushLightProbeGrid:c}}function pg(a){let e=new WeakMap;function t(i,s=0){let r=e.get(i),o;return r===void 0?(o=new $h(a),e.set(i,[o])):s>=r.length?(o=new $h(a),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,gg=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],xg=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],ed=new Ye,$i=new G,Oc=new G;function yg(a,e,t){let n=new xa,i=new Xe,s=new Xe,r=new pt,o=new Ks,c=new Ys,l={},f=t.maxTextureSize,p={[ra]:It,[It]:ra,[Yt]:Yt},h=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:bg,fragmentShader:mg}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let g=new Et;g.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Tt(g,h),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vi;let d=this.type;this.render=function(_,E,y){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||_.length===0)return;this.type===Jl&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vi);let A=a.getRenderTarget(),R=a.getActiveCubeFace(),k=a.getActiveMipmapLevel(),F=a.state;F.setBlending(An),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let P=d!==this.type;P&&E.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(I=>I.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,I=_.length;C<I;C++){let D=_[C],U=D.shadow;if(U===void 0){Ie("WebGLShadowMap:",D,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);let V=U.getFrameExtents();i.multiply(V),s.copy(U.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(s.x=Math.floor(f/V.x),i.x=s.x*V.x,U.mapSize.x=s.x),i.y>f&&(s.y=Math.floor(f/V.y),i.y=s.y*V.y,U.mapSize.y=s.y));let O=a.state.buffers.depth.getReversed();if(U.camera._reversedDepth=O,U.map===null||P===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ni){if(D.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Lt(i.x,i.y,{format:la,type:Vt,minFilter:ct,magFilter:ct,generateMipmaps:!1}),U.map.texture.name=D.name+".shadowMap",U.map.depthTexture=new wn(i.x,i.y,kt),U.map.depthTexture.name=D.name+".shadowMapDepth",U.map.depthTexture.format=_n,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ut,U.map.depthTexture.magFilter=ut}else D.isPointLight?(U.map=new hi(i.x),U.map.depthTexture=new qs(i.x,Qt)):(U.map=new Lt(i.x,i.y),U.map.depthTexture=new wn(i.x,i.y,Qt)),U.map.depthTexture.name=D.name+".shadowMap",U.map.depthTexture.format=_n,this.type===Vi?(U.map.depthTexture.compareFunction=O?Zr:Yr,U.map.depthTexture.minFilter=ct,U.map.depthTexture.magFilter=ct):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ut,U.map.depthTexture.magFilter=ut);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==i.x||U.map.height!==i.y)&&U.map.setSize(i.x,i.y);let j=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();D.isPointLight!==!0&&U.updateMatrices(D,y);for(let q=0;q<j;q++){let ne=U.getCamera(q);if(D.isPointLight){let ie=U.camera,xe=U.matrix,ye=D.distance||ie.far;ye!==ie.far&&(ie.far=ye,ie.updateProjectionMatrix()),$i.setFromMatrixPosition(D.matrixWorld),ie.position.copy($i),Oc.copy(ie.position),Oc.add(gg[q]),ie.up.copy(xg[q]),ie.lookAt(Oc),ie.updateMatrixWorld(),xe.makeTranslation(-$i.x,-$i.y,-$i.z),ed.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),U._frustum.setFromProjectionMatrix(ed,ie.coordinateSystem,ie.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)a.setRenderTarget(U.map,q),a.clear();else{q===0&&(a.setRenderTarget(U.map),a.clear());let ie=U.getViewport(q);r.set(s.x*ie.x,s.y*ie.y,s.x*ie.z,s.y*ie.w),F.viewport(r)}n=U.getFrustum(q),v(E,y,ne,D,this.type)}U.isPointLightShadow!==!0&&this.type===ni&&m(U,y),U.needsUpdate=!1}d=this.type,b.needsUpdate=!1,a.setRenderTarget(A,R,k)};function m(_,E){let y=e.update(x);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,u.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),_.mapPass===null?_.mapPass=new Lt(i.x,i.y,{format:la,type:Vt}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),h.uniforms.shadow_pass.value=_.map.depthTexture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,a.setRenderTarget(_.mapPass),a.clear(),a.renderBufferDirect(E,null,y,h,x,null),u.uniforms.shadow_pass.value=_.mapPass.texture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,a.setRenderTarget(_.map),a.clear(),a.renderBufferDirect(E,null,y,u,x,null)}function M(_,E,y,A){let R=null,k=y.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(k!==void 0)R=k;else if(R=y.isPointLight===!0?c:o,a.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let F=R.uuid,P=E.uuid,C=l[F];C===void 0&&(C={},l[F]=C);let I=C[P];I===void 0&&(I=R.clone(),C[P]=I,E.addEventListener("dispose",S)),R=I}if(R.visible=E.visible,R.wireframe=E.wireframe,A===ni?R.side=E.shadowSide!==null?E.shadowSide:E.side:R.side=E.shadowSide!==null?E.shadowSide:p[E.side],R.alphaMap=E.alphaMap,R.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,R.map=E.map,R.clipShadows=E.clipShadows,R.clippingPlanes=E.clippingPlanes,R.clipIntersection=E.clipIntersection,R.displacementMap=E.displacementMap,R.displacementScale=E.displacementScale,R.displacementBias=E.displacementBias,R.wireframeLinewidth=E.wireframeLinewidth,R.linewidth=E.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=a.properties.get(R);F.light=y}return R}function v(_,E,y,A,R){if(_.visible===!1)return;if(_.layers.test(E.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&R===ni)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,_.matrixWorld);let P=e.update(_),C=_.material;if(Array.isArray(C)){let I=P.groups;for(let D=0,U=I.length;D<U;D++){let V=I[D],O=C[V.materialIndex];if(O&&O.visible){let j=M(_,O,A,R);_.onBeforeShadow(a,_,E,y,P,j,V),a.renderBufferDirect(y,null,P,j,_,V),_.onAfterShadow(a,_,E,y,P,j,V)}}}else if(C.visible){let I=M(_,C,A,R);_.onBeforeShadow(a,_,E,y,P,I,null),a.renderBufferDirect(y,null,P,I,_,null),_.onAfterShadow(a,_,E,y,P,I,null)}}let F=_.children;for(let P=0,C=F.length;P<C;P++)v(F[P],E,y,A,R)}function S(_){_.target.removeEventListener("dispose",S);for(let y in l){let A=l[y],R=_.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function vg(a,e){function t(){let B=!1,he=new pt,$=null,de=new pt(0,0,0,0);return{setMask:function(me){$!==me&&!B&&(a.colorMask(me,me,me,me),$=me)},setLocked:function(me){B=me},setClear:function(me,ae,Re,we,rt){rt===!0&&(me*=we,ae*=we,Re*=we),he.set(me,ae,Re,we),de.equals(he)===!1&&(a.clearColor(me,ae,Re,we),de.copy(he))},reset:function(){B=!1,$=null,de.set(-1,0,0,0)}}}function n(){let B=!1,he=!1,$=null,de=null,me=null;return{setReversed:function(ae){if(he!==ae){let Re=e.get("EXT_clip_control");ae?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),he=ae;let we=me;me=null,this.setClear(we)}},getReversed:function(){return he},setTest:function(ae){ae?ee(a.DEPTH_TEST):se(a.DEPTH_TEST)},setMask:function(ae){$!==ae&&!B&&(a.depthMask(ae),$=ae)},setFunc:function(ae){if(he&&(ae=Ch[ae]),de!==ae){switch(ae){case Ds:a.depthFunc(a.NEVER);break;case Us:a.depthFunc(a.ALWAYS);break;case Ls:a.depthFunc(a.LESS);break;case qa:a.depthFunc(a.LEQUAL);break;case Os:a.depthFunc(a.EQUAL);break;case Bs:a.depthFunc(a.GEQUAL);break;case zs:a.depthFunc(a.GREATER);break;case js:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}de=ae}},setLocked:function(ae){B=ae},setClear:function(ae){me!==ae&&(me=ae,he&&(ae=1-ae),a.clearDepth(ae))},reset:function(){B=!1,$=null,de=null,me=null,he=!1}}}function i(){let B=!1,he=null,$=null,de=null,me=null,ae=null,Re=null,we=null,rt=null;return{setTest:function(Qe){B||(Qe?ee(a.STENCIL_TEST):se(a.STENCIL_TEST))},setMask:function(Qe){he!==Qe&&!B&&(a.stencilMask(Qe),he=Qe)},setFunc:function(Qe,cn,xn){($!==Qe||de!==cn||me!==xn)&&(a.stencilFunc(Qe,cn,xn),$=Qe,de=cn,me=xn)},setOp:function(Qe,cn,xn){(ae!==Qe||Re!==cn||we!==xn)&&(a.stencilOp(Qe,cn,xn),ae=Qe,Re=cn,we=xn)},setLocked:function(Qe){B=Qe},setClear:function(Qe){rt!==Qe&&(a.clearStencil(Qe),rt=Qe)},reset:function(){B=!1,he=null,$=null,de=null,me=null,ae=null,Re=null,we=null,rt=null}}}let s=new t,r=new n,o=new i,c=new WeakMap,l=new WeakMap,f={},p={},h={},u=new WeakMap,g=[],x=null,b=!1,d=null,m=null,M=null,v=null,S=null,_=null,E=null,y=new Je(0,0,0),A=0,R=!1,k=null,F=null,P=null,C=null,I=null,D=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,V=0,O=a.getParameter(a.VERSION);O.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=V>=1):O.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=V>=2);let j=null,q={},ne=a.getParameter(a.SCISSOR_BOX),ie=a.getParameter(a.VIEWPORT),xe=new pt().fromArray(ne),ye=new pt().fromArray(ie);function Oe(B,he,$,de){let me=new Uint8Array(4),ae=a.createTexture();a.bindTexture(B,ae),a.texParameteri(B,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(B,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Re=0;Re<$;Re++)B===a.TEXTURE_3D||B===a.TEXTURE_2D_ARRAY?a.texImage3D(he,0,a.RGBA,1,1,de,0,a.RGBA,a.UNSIGNED_BYTE,me):a.texImage2D(he+Re,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,me);return ae}let Y={};Y[a.TEXTURE_2D]=Oe(a.TEXTURE_2D,a.TEXTURE_2D,1),Y[a.TEXTURE_CUBE_MAP]=Oe(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[a.TEXTURE_2D_ARRAY]=Oe(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),Y[a.TEXTURE_3D]=Oe(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ee(a.DEPTH_TEST),r.setFunc(qa),De(!1),Ce(Zo),ee(a.CULL_FACE),qe(An);function ee(B){f[B]!==!0&&(a.enable(B),f[B]=!0)}function se(B){f[B]!==!1&&(a.disable(B),f[B]=!1)}function Pe(B,he){return h[B]!==he?(a.bindFramebuffer(B,he),h[B]=he,B===a.DRAW_FRAMEBUFFER&&(h[a.FRAMEBUFFER]=he),B===a.FRAMEBUFFER&&(h[a.DRAW_FRAMEBUFFER]=he),!0):!1}function ge(B,he){let $=g,de=!1;if(B){$=u.get(he),$===void 0&&($=[],u.set(he,$));let me=B.textures;if($.length!==me.length||$[0]!==a.COLOR_ATTACHMENT0){for(let ae=0,Re=me.length;ae<Re;ae++)$[ae]=a.COLOR_ATTACHMENT0+ae;$.length=me.length,de=!0}}else $[0]!==a.BACK&&($[0]=a.BACK,de=!0);de&&a.drawBuffers($)}function Ne(B){return x!==B?(a.useProgram(B),x=B,!0):!1}let bt={[va]:a.FUNC_ADD,[Yl]:a.FUNC_SUBTRACT,[Zl]:a.FUNC_REVERSE_SUBTRACT};bt[Ql]=a.MIN,bt[$l]=a.MAX;let Be={[eh]:a.ZERO,[th]:a.ONE,[nh]:a.SRC_COLOR,[tc]:a.SRC_ALPHA,[ch]:a.SRC_ALPHA_SATURATE,[rh]:a.DST_COLOR,[ih]:a.DST_ALPHA,[ah]:a.ONE_MINUS_SRC_COLOR,[nc]:a.ONE_MINUS_SRC_ALPHA,[oh]:a.ONE_MINUS_DST_COLOR,[sh]:a.ONE_MINUS_DST_ALPHA,[lh]:a.CONSTANT_COLOR,[hh]:a.ONE_MINUS_CONSTANT_COLOR,[dh]:a.CONSTANT_ALPHA,[fh]:a.ONE_MINUS_CONSTANT_ALPHA};function qe(B,he,$,de,me,ae,Re,we,rt,Qe){if(B===An){b===!0&&(se(a.BLEND),b=!1);return}if(b===!1&&(ee(a.BLEND),b=!0),B!==Kl){if(B!==d||Qe!==R){if((m!==va||S!==va)&&(a.blendEquation(a.FUNC_ADD),m=va,S=va),Qe)switch(B){case ai:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Qo:a.blendFunc(a.ONE,a.ONE);break;case $o:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case ec:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:Fe("WebGLState: Invalid blending: ",B);break}else switch(B){case ai:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Qo:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case $o:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ec:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",B);break}M=null,v=null,_=null,E=null,y.set(0,0,0),A=0,d=B,R=Qe}return}me=me||he,ae=ae||$,Re=Re||de,(he!==m||me!==S)&&(a.blendEquationSeparate(bt[he],bt[me]),m=he,S=me),($!==M||de!==v||ae!==_||Re!==E)&&(a.blendFuncSeparate(Be[$],Be[de],Be[ae],Be[Re]),M=$,v=de,_=ae,E=Re),(we.equals(y)===!1||rt!==A)&&(a.blendColor(we.r,we.g,we.b,rt),y.copy(we),A=rt),d=B,R=!1}function at(B,he){B.side===Yt?se(a.CULL_FACE):ee(a.CULL_FACE);let $=B.side===It;he&&($=!$),De($),B.blending===ai&&B.transparent===!1?qe(An):qe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),s.setMask(B.colorWrite);let de=B.stencilWrite;o.setTest(de),de&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),St(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ee(a.SAMPLE_ALPHA_TO_COVERAGE):se(a.SAMPLE_ALPHA_TO_COVERAGE)}function De(B){k!==B&&(B?a.frontFace(a.CW):a.frontFace(a.CCW),k=B)}function Ce(B){B!==Xl?(ee(a.CULL_FACE),B!==F&&(B===Zo?a.cullFace(a.BACK):B===ql?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):se(a.CULL_FACE),F=B}function mt(B){B!==P&&(U&&a.lineWidth(B),P=B)}function St(B,he,$){B?(ee(a.POLYGON_OFFSET_FILL),(C!==he||I!==$)&&(C=he,I=$,r.getReversed()&&(he=-he),a.polygonOffset(he,$))):se(a.POLYGON_OFFSET_FILL)}function st(B){B?ee(a.SCISSOR_TEST):se(a.SCISSOR_TEST)}function dt(B){B===void 0&&(B=a.TEXTURE0+D-1),j!==B&&(a.activeTexture(B),j=B)}function z(B,he,$){$===void 0&&(j===null?$=a.TEXTURE0+D-1:$=j);let de=q[$];de===void 0&&(de={type:void 0,texture:void 0},q[$]=de),(de.type!==B||de.texture!==he)&&(j!==$&&(a.activeTexture($),j=$),a.bindTexture(B,he||Y[B]),de.type=B,de.texture=he)}function Pt(){let B=q[j];B!==void 0&&B.type!==void 0&&(a.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function tt(){try{a.compressedTexImage2D(...arguments)}catch(B){Fe("WebGLState:",B)}}function N(){try{a.compressedTexImage3D(...arguments)}catch(B){Fe("WebGLState:",B)}}function w(){try{a.texSubImage2D(...arguments)}catch(B){Fe("WebGLState:",B)}}function H(){try{a.texSubImage3D(...arguments)}catch(B){Fe("WebGLState:",B)}}function J(){try{a.compressedTexSubImage2D(...arguments)}catch(B){Fe("WebGLState:",B)}}function Z(){try{a.compressedTexSubImage3D(...arguments)}catch(B){Fe("WebGLState:",B)}}function re(){try{a.texStorage2D(...arguments)}catch(B){Fe("WebGLState:",B)}}function oe(){try{a.texStorage3D(...arguments)}catch(B){Fe("WebGLState:",B)}}function Q(){try{a.texImage2D(...arguments)}catch(B){Fe("WebGLState:",B)}}function te(){try{a.texImage3D(...arguments)}catch(B){Fe("WebGLState:",B)}}function ce(B){return p[B]!==void 0?p[B]:a.getParameter(B)}function Ee(B,he){p[B]!==he&&(a.pixelStorei(B,he),p[B]=he)}function fe(B){xe.equals(B)===!1&&(a.scissor(B.x,B.y,B.z,B.w),xe.copy(B))}function le(B){ye.equals(B)===!1&&(a.viewport(B.x,B.y,B.z,B.w),ye.copy(B))}function Te(B,he){let $=l.get(he);$===void 0&&($=new WeakMap,l.set(he,$));let de=$.get(B);de===void 0&&(de=a.getUniformBlockIndex(he,B.name),$.set(B,de))}function ke(B,he){let de=l.get(he).get(B);c.get(he)!==de&&(a.uniformBlockBinding(he,de,B.__bindingPointIndex),c.set(he,de))}function Le(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),a.pixelStorei(a.PACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.BROWSER_DEFAULT_WEBGL),a.pixelStorei(a.PACK_ROW_LENGTH,0),a.pixelStorei(a.PACK_SKIP_PIXELS,0),a.pixelStorei(a.PACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_IMAGE_HEIGHT,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_IMAGES,0),f={},p={},j=null,q={},h={},u=new WeakMap,g=[],x=null,b=!1,d=null,m=null,M=null,v=null,S=null,_=null,E=null,y=new Je(0,0,0),A=0,R=!1,k=null,F=null,P=null,C=null,I=null,xe.set(0,0,a.canvas.width,a.canvas.height),ye.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ee,disable:se,bindFramebuffer:Pe,drawBuffers:ge,useProgram:Ne,setBlending:qe,setMaterial:at,setFlipSided:De,setCullFace:Ce,setLineWidth:mt,setPolygonOffset:St,setScissorTest:st,activeTexture:dt,bindTexture:z,unbindTexture:Pt,compressedTexImage2D:tt,compressedTexImage3D:N,texImage2D:Q,texImage3D:te,pixelStorei:Ee,getParameter:ce,updateUBOMapping:Te,uniformBlockBinding:ke,texStorage2D:re,texStorage3D:oe,texSubImage2D:w,texSubImage3D:H,compressedTexSubImage2D:J,compressedTexSubImage3D:Z,scissor:fe,viewport:le,reset:Le}}function _g(a,e,t,n,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xe,f=new WeakMap,p=new Set,h,u=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,w){return g?new OffscreenCanvas(N,w):Ja("canvas")}function b(N,w,H){let J=1,Z=tt(N);if((Z.width>H||Z.height>H)&&(J=H/Math.max(Z.width,Z.height)),J<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let re=Math.floor(J*Z.width),oe=Math.floor(J*Z.height);h===void 0&&(h=x(re,oe));let Q=w?x(re,oe):h;return Q.width=re,Q.height=oe,Q.getContext("2d").drawImage(N,0,0,re,oe),Ie("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+re+"x"+oe+")."),Q}else return"data"in N&&Ie("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),N;return N}function d(N){return N.generateMipmaps}function m(N){a.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?a.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function v(N,w,H,J,Z,re=!1){if(N!==null){if(a[N]!==void 0)return a[N];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let oe;J&&(oe=e.get("EXT_texture_norm16"),oe||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=w;if(w===a.RED&&(H===a.FLOAT&&(Q=a.R32F),H===a.HALF_FLOAT&&(Q=a.R16F),H===a.UNSIGNED_BYTE&&(Q=a.R8),H===a.UNSIGNED_SHORT&&oe&&(Q=oe.R16_EXT),H===a.SHORT&&oe&&(Q=oe.R16_SNORM_EXT)),w===a.RED_INTEGER&&(H===a.UNSIGNED_BYTE&&(Q=a.R8UI),H===a.UNSIGNED_SHORT&&(Q=a.R16UI),H===a.UNSIGNED_INT&&(Q=a.R32UI),H===a.BYTE&&(Q=a.R8I),H===a.SHORT&&(Q=a.R16I),H===a.INT&&(Q=a.R32I)),w===a.RG&&(H===a.FLOAT&&(Q=a.RG32F),H===a.HALF_FLOAT&&(Q=a.RG16F),H===a.UNSIGNED_BYTE&&(Q=a.RG8),H===a.UNSIGNED_SHORT&&oe&&(Q=oe.RG16_EXT),H===a.SHORT&&oe&&(Q=oe.RG16_SNORM_EXT)),w===a.RG_INTEGER&&(H===a.UNSIGNED_BYTE&&(Q=a.RG8UI),H===a.UNSIGNED_SHORT&&(Q=a.RG16UI),H===a.UNSIGNED_INT&&(Q=a.RG32UI),H===a.BYTE&&(Q=a.RG8I),H===a.SHORT&&(Q=a.RG16I),H===a.INT&&(Q=a.RG32I)),w===a.RGB_INTEGER&&(H===a.UNSIGNED_BYTE&&(Q=a.RGB8UI),H===a.UNSIGNED_SHORT&&(Q=a.RGB16UI),H===a.UNSIGNED_INT&&(Q=a.RGB32UI),H===a.BYTE&&(Q=a.RGB8I),H===a.SHORT&&(Q=a.RGB16I),H===a.INT&&(Q=a.RGB32I)),w===a.RGBA_INTEGER&&(H===a.UNSIGNED_BYTE&&(Q=a.RGBA8UI),H===a.UNSIGNED_SHORT&&(Q=a.RGBA16UI),H===a.UNSIGNED_INT&&(Q=a.RGBA32UI),H===a.BYTE&&(Q=a.RGBA8I),H===a.SHORT&&(Q=a.RGBA16I),H===a.INT&&(Q=a.RGBA32I)),w===a.RGB&&(H===a.UNSIGNED_SHORT&&oe&&(Q=oe.RGB16_EXT),H===a.SHORT&&oe&&(Q=oe.RGB16_SNORM_EXT),H===a.UNSIGNED_INT_5_9_9_9_REV&&(Q=a.RGB9_E5),H===a.UNSIGNED_INT_10F_11F_11F_REV&&(Q=a.R11F_G11F_B10F)),w===a.RGBA){let te=re?Si:We.getTransfer(Z);H===a.FLOAT&&(Q=a.RGBA32F),H===a.HALF_FLOAT&&(Q=a.RGBA16F),H===a.UNSIGNED_BYTE&&(Q=te===et?a.SRGB8_ALPHA8:a.RGBA8),H===a.UNSIGNED_SHORT&&oe&&(Q=oe.RGBA16_EXT),H===a.SHORT&&oe&&(Q=oe.RGBA16_SNORM_EXT),H===a.UNSIGNED_SHORT_4_4_4_4&&(Q=a.RGBA4),H===a.UNSIGNED_SHORT_5_5_5_1&&(Q=a.RGB5_A1)}return(Q===a.R16F||Q===a.R32F||Q===a.RG16F||Q===a.RG32F||Q===a.RGBA16F||Q===a.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function S(N,w){let H;return N?w===null||w===Qt||w===si?H=a.DEPTH24_STENCIL8:w===kt?H=a.DEPTH32F_STENCIL8:w===ii&&(H=a.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Qt||w===si?H=a.DEPTH_COMPONENT24:w===kt?H=a.DEPTH_COMPONENT32F:w===ii&&(H=a.DEPTH_COMPONENT16),H}function _(N,w){return d(N)===!0||N.isFramebufferTexture&&N.minFilter!==ut&&N.minFilter!==ct?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function E(N){let w=N.target;w.removeEventListener("dispose",E),A(w),w.isVideoTexture&&f.delete(w),w.isHTMLTexture&&p.delete(w)}function y(N){let w=N.target;w.removeEventListener("dispose",y),k(w)}function A(N){let w=n.get(N);if(w.__webglInit===void 0)return;let H=N.source,J=u.get(H);if(J){let Z=J[w.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&R(N),Object.keys(J).length===0&&u.delete(H)}n.remove(N)}function R(N){let w=n.get(N);a.deleteTexture(w.__webglTexture);let H=N.source,J=u.get(H);delete J[w.__cacheKey],r.memory.textures--}function k(N){let w=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let Z=0;Z<w.__webglFramebuffer[J].length;Z++)a.deleteFramebuffer(w.__webglFramebuffer[J][Z]);else a.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&a.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)a.deleteFramebuffer(w.__webglFramebuffer[J]);else a.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&a.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&a.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&a.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&a.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let H=N.textures;for(let J=0,Z=H.length;J<Z;J++){let re=n.get(H[J]);re.__webglTexture&&(a.deleteTexture(re.__webglTexture),r.memory.textures--),n.remove(H[J])}n.remove(N)}let F=0;function P(){F=0}function C(){return F}function I(N){F=N}function D(){let N=F;return N>=i.maxTextures&&Ie("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),F+=1,N}function U(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function V(N,w){let H=n.get(N);if(N.isVideoTexture&&z(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&H.__version!==N.version){let J=N.image;if(J===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{se(H,N,w);return}}else N.isExternalTexture&&(H.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(a.TEXTURE_2D,H.__webglTexture,a.TEXTURE0+w)}function O(N,w){let H=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&H.__version!==N.version){se(H,N,w);return}else N.isExternalTexture&&(H.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(a.TEXTURE_2D_ARRAY,H.__webglTexture,a.TEXTURE0+w)}function j(N,w){let H=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&H.__version!==N.version){se(H,N,w);return}t.bindTexture(a.TEXTURE_3D,H.__webglTexture,a.TEXTURE0+w)}function q(N,w){let H=n.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&H.__version!==N.version){Pe(H,N,w);return}t.bindTexture(a.TEXTURE_CUBE_MAP,H.__webglTexture,a.TEXTURE0+w)}let ne={[$n]:a.REPEAT,[an]:a.CLAMP_TO_EDGE,[Hs]:a.MIRRORED_REPEAT},ie={[ut]:a.NEAREST,[bh]:a.NEAREST_MIPMAP_NEAREST,[Wi]:a.NEAREST_MIPMAP_LINEAR,[ct]:a.LINEAR,[fr]:a.LINEAR_MIPMAP_NEAREST,[Ln]:a.LINEAR_MIPMAP_LINEAR},xe={[yh]:a.NEVER,[wh]:a.ALWAYS,[vh]:a.LESS,[Yr]:a.LEQUAL,[_h]:a.EQUAL,[Zr]:a.GEQUAL,[Mh]:a.GREATER,[Sh]:a.NOTEQUAL};function ye(N,w){if(w.type===kt&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===ct||w.magFilter===fr||w.magFilter===Wi||w.magFilter===Ln||w.minFilter===ct||w.minFilter===fr||w.minFilter===Wi||w.minFilter===Ln)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(N,a.TEXTURE_WRAP_S,ne[w.wrapS]),a.texParameteri(N,a.TEXTURE_WRAP_T,ne[w.wrapT]),(N===a.TEXTURE_3D||N===a.TEXTURE_2D_ARRAY)&&a.texParameteri(N,a.TEXTURE_WRAP_R,ne[w.wrapR]),a.texParameteri(N,a.TEXTURE_MAG_FILTER,ie[w.magFilter]),a.texParameteri(N,a.TEXTURE_MIN_FILTER,ie[w.minFilter]),w.compareFunction&&(a.texParameteri(N,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(N,a.TEXTURE_COMPARE_FUNC,xe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ut||w.minFilter!==Wi&&w.minFilter!==Ln||w.type===kt&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");a.texParameterf(N,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Oe(N,w){let H=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",E));let J=w.source,Z=u.get(J);Z===void 0&&(Z={},u.set(J,Z));let re=U(w);if(re!==N.__cacheKey){Z[re]===void 0&&(Z[re]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,H=!0),Z[re].usedTimes++;let oe=Z[N.__cacheKey];oe!==void 0&&(Z[N.__cacheKey].usedTimes--,oe.usedTimes===0&&R(w)),N.__cacheKey=re,N.__webglTexture=Z[re].texture}return H}function Y(N,w,H){return Math.floor(Math.floor(N/H)/w)}function ee(N,w,H,J){let re=N.updateRanges;if(re.length===0)t.texSubImage2D(a.TEXTURE_2D,0,0,0,w.width,w.height,H,J,w.data);else{re.sort((Ee,fe)=>Ee.start-fe.start);let oe=0;for(let Ee=1;Ee<re.length;Ee++){let fe=re[oe],le=re[Ee],Te=fe.start+fe.count,ke=Y(le.start,w.width,4),Le=Y(fe.start,w.width,4);le.start<=Te+1&&ke===Le&&Y(le.start+le.count-1,w.width,4)===ke?fe.count=Math.max(fe.count,le.start+le.count-fe.start):(++oe,re[oe]=le)}re.length=oe+1;let Q=t.getParameter(a.UNPACK_ROW_LENGTH),te=t.getParameter(a.UNPACK_SKIP_PIXELS),ce=t.getParameter(a.UNPACK_SKIP_ROWS);t.pixelStorei(a.UNPACK_ROW_LENGTH,w.width);for(let Ee=0,fe=re.length;Ee<fe;Ee++){let le=re[Ee],Te=Math.floor(le.start/4),ke=Math.ceil(le.count/4),Le=Te%w.width,B=Math.floor(Te/w.width),he=ke,$=1;t.pixelStorei(a.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(a.UNPACK_SKIP_ROWS,B),t.texSubImage2D(a.TEXTURE_2D,0,Le,B,he,$,H,J,w.data)}N.clearUpdateRanges(),t.pixelStorei(a.UNPACK_ROW_LENGTH,Q),t.pixelStorei(a.UNPACK_SKIP_PIXELS,te),t.pixelStorei(a.UNPACK_SKIP_ROWS,ce)}}function se(N,w,H){let J=a.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=a.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=a.TEXTURE_3D);let Z=Oe(N,w),re=w.source;t.bindTexture(J,N.__webglTexture,a.TEXTURE0+H);let oe=n.get(re);if(re.version!==oe.__version||Z===!0){if(t.activeTexture(a.TEXTURE0+H),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let $=We.getPrimaries(We.workingColorSpace),de=w.colorSpace===On?null:We.getPrimaries(w.colorSpace),me=w.colorSpace===On||$===de?a.NONE:a.BROWSER_DEFAULT_WEBGL;t.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,me)}t.pixelStorei(a.UNPACK_ALIGNMENT,w.unpackAlignment);let te=b(w.image,!1,i.maxTextureSize);te=Pt(w,te);let ce=s.convert(w.format,w.colorSpace),Ee=s.convert(w.type),fe=v(w.internalFormat,ce,Ee,w.normalized,w.colorSpace,w.isVideoTexture);ye(J,w);let le,Te=w.mipmaps,ke=w.isVideoTexture!==!0,Le=oe.__version===void 0||Z===!0,B=re.dataReady,he=_(w,te);if(w.isDepthTexture)fe=S(w.format===ca,w.type),Le&&(ke?t.texStorage2D(a.TEXTURE_2D,1,fe,te.width,te.height):t.texImage2D(a.TEXTURE_2D,0,fe,te.width,te.height,0,ce,Ee,null));else if(w.isDataTexture)if(Te.length>0){ke&&Le&&t.texStorage2D(a.TEXTURE_2D,he,fe,Te[0].width,Te[0].height);for(let $=0,de=Te.length;$<de;$++)le=Te[$],ke?B&&t.texSubImage2D(a.TEXTURE_2D,$,0,0,le.width,le.height,ce,Ee,le.data):t.texImage2D(a.TEXTURE_2D,$,fe,le.width,le.height,0,ce,Ee,le.data);w.generateMipmaps=!1}else ke?(Le&&t.texStorage2D(a.TEXTURE_2D,he,fe,te.width,te.height),B&&ee(w,te,ce,Ee)):t.texImage2D(a.TEXTURE_2D,0,fe,te.width,te.height,0,ce,Ee,te.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ke&&Le&&t.texStorage3D(a.TEXTURE_2D_ARRAY,he,fe,Te[0].width,Te[0].height,te.depth);for(let $=0,de=Te.length;$<de;$++)if(le=Te[$],w.format!==Gt)if(ce!==null)if(ke){if(B)if(w.layerUpdates.size>0){let me=Tc(le.width,le.height,w.format,w.type);for(let ae of w.layerUpdates){let Re=le.data.subarray(ae*me/le.data.BYTES_PER_ELEMENT,(ae+1)*me/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,$,0,0,ae,le.width,le.height,1,ce,Re)}}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,$,0,0,0,le.width,le.height,te.depth,ce,le.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,$,fe,le.width,le.height,te.depth,0,le.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?B&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,$,0,0,0,le.width,le.height,te.depth,ce,Ee,le.data):t.texImage3D(a.TEXTURE_2D_ARRAY,$,fe,le.width,le.height,te.depth,0,ce,Ee,le.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ke&&Le&&t.texStorage2D(a.TEXTURE_2D,he,fe,Te[0].width,Te[0].height);for(let $=0,de=Te.length;$<de;$++)le=Te[$],w.format!==Gt?ce!==null?ke?B&&t.compressedTexSubImage2D(a.TEXTURE_2D,$,0,0,le.width,le.height,ce,le.data):t.compressedTexImage2D(a.TEXTURE_2D,$,fe,le.width,le.height,0,le.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?B&&t.texSubImage2D(a.TEXTURE_2D,$,0,0,le.width,le.height,ce,Ee,le.data):t.texImage2D(a.TEXTURE_2D,$,fe,le.width,le.height,0,ce,Ee,le.data)}else if(w.isDataArrayTexture)if(ke){if(Le&&t.texStorage3D(a.TEXTURE_2D_ARRAY,he,fe,te.width,te.height,te.depth),B)if(w.layerUpdates.size>0){let $=Tc(te.width,te.height,w.format,w.type);for(let de of w.layerUpdates){let me=te.data.subarray(de*$/te.data.BYTES_PER_ELEMENT,(de+1)*$/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,de,te.width,te.height,1,ce,Ee,me)}w.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ce,Ee,te.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,fe,te.width,te.height,te.depth,0,ce,Ee,te.data);else if(w.isData3DTexture)ke?(Le&&t.texStorage3D(a.TEXTURE_3D,he,fe,te.width,te.height,te.depth),B&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ce,Ee,te.data)):t.texImage3D(a.TEXTURE_3D,0,fe,te.width,te.height,te.depth,0,ce,Ee,te.data);else if(w.isFramebufferTexture){if(Le)if(ke)t.texStorage2D(a.TEXTURE_2D,he,fe,te.width,te.height);else{let $=te.width,de=te.height;for(let me=0;me<he;me++)t.texImage2D(a.TEXTURE_2D,me,fe,$,de,0,ce,Ee,null),$>>=1,de>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in a){let $=a.canvas;if($.hasAttribute("layoutsubtree")||$.setAttribute("layoutsubtree","true"),te.parentNode!==$){$.appendChild(te),p.add(w),$.onpaint=de=>{let me=de.changedElements;for(let ae of p)me.includes(ae.image)&&(ae.needsUpdate=!0)},$.requestPaint();return}if(a.texElementImage2D.length===3)a.texElementImage2D(a.TEXTURE_2D,a.RGBA8,te);else{let me=a.RGBA,ae=a.RGBA,Re=a.UNSIGNED_BYTE;a.texElementImage2D(a.TEXTURE_2D,0,me,ae,Re,te)}a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}}else if(Te.length>0){if(ke&&Le){let $=tt(Te[0]);t.texStorage2D(a.TEXTURE_2D,he,fe,$.width,$.height)}for(let $=0,de=Te.length;$<de;$++)le=Te[$],ke?B&&t.texSubImage2D(a.TEXTURE_2D,$,0,0,ce,Ee,le):t.texImage2D(a.TEXTURE_2D,$,fe,ce,Ee,le);w.generateMipmaps=!1}else if(ke){if(Le){let $=tt(te);t.texStorage2D(a.TEXTURE_2D,he,fe,$.width,$.height)}B&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,ce,Ee,te)}else t.texImage2D(a.TEXTURE_2D,0,fe,ce,Ee,te);d(w)&&m(J),oe.__version=re.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Pe(N,w,H){if(w.image.length!==6)return;let J=Oe(N,w),Z=w.source;t.bindTexture(a.TEXTURE_CUBE_MAP,N.__webglTexture,a.TEXTURE0+H);let re=n.get(Z);if(Z.version!==re.__version||J===!0){t.activeTexture(a.TEXTURE0+H);let oe=We.getPrimaries(We.workingColorSpace),Q=w.colorSpace===On?null:We.getPrimaries(w.colorSpace),te=w.colorSpace===On||oe===Q?a.NONE:a.BROWSER_DEFAULT_WEBGL;t.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(a.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ce=w.isCompressedTexture||w.image[0].isCompressedTexture,Ee=w.image[0]&&w.image[0].isDataTexture,fe=[];for(let ae=0;ae<6;ae++)!ce&&!Ee?fe[ae]=b(w.image[ae],!0,i.maxCubemapSize):fe[ae]=Ee?w.image[ae].image:w.image[ae],fe[ae]=Pt(w,fe[ae]);let le=fe[0],Te=s.convert(w.format,w.colorSpace),ke=s.convert(w.type),Le=v(w.internalFormat,Te,ke,w.normalized,w.colorSpace),B=w.isVideoTexture!==!0,he=re.__version===void 0||J===!0,$=Z.dataReady,de=_(w,le);ye(a.TEXTURE_CUBE_MAP,w);let me;if(ce){B&&he&&t.texStorage2D(a.TEXTURE_CUBE_MAP,de,Le,le.width,le.height);for(let ae=0;ae<6;ae++){me=fe[ae].mipmaps;for(let Re=0;Re<me.length;Re++){let we=me[Re];w.format!==Gt?Te!==null?B?$&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re,0,0,we.width,we.height,Te,we.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re,Le,we.width,we.height,0,we.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?$&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re,0,0,we.width,we.height,Te,ke,we.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re,Le,we.width,we.height,0,Te,ke,we.data)}}}else{if(me=w.mipmaps,B&&he){me.length>0&&de++;let ae=tt(fe[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,de,Le,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(Ee){B?$&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,fe[ae].width,fe[ae].height,Te,ke,fe[ae].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Le,fe[ae].width,fe[ae].height,0,Te,ke,fe[ae].data);for(let Re=0;Re<me.length;Re++){let rt=me[Re].image[ae].image;B?$&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re+1,0,0,rt.width,rt.height,Te,ke,rt.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re+1,Le,rt.width,rt.height,0,Te,ke,rt.data)}}else{B?$&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Te,ke,fe[ae]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Le,Te,ke,fe[ae]);for(let Re=0;Re<me.length;Re++){let we=me[Re];B?$&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re+1,0,0,Te,ke,we.image[ae]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re+1,Le,Te,ke,we.image[ae])}}}d(w)&&m(a.TEXTURE_CUBE_MAP),re.__version=Z.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function ge(N,w,H,J,Z,re){let oe=s.convert(H.format,H.colorSpace),Q=s.convert(H.type),te=v(H.internalFormat,oe,Q,H.normalized,H.colorSpace),ce=n.get(w),Ee=n.get(H);if(Ee.__renderTarget=w,!ce.__hasExternalTextures){let fe=Math.max(1,w.width>>re),le=Math.max(1,w.height>>re);Z===a.TEXTURE_3D||Z===a.TEXTURE_2D_ARRAY?t.texImage3D(Z,re,te,fe,le,w.depth,0,oe,Q,null):t.texImage2D(Z,re,te,fe,le,0,oe,Q,null)}t.bindFramebuffer(a.FRAMEBUFFER,N),dt(w)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,J,Z,Ee.__webglTexture,0,st(w)):(Z===a.TEXTURE_2D||Z>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,J,Z,Ee.__webglTexture,re),t.bindFramebuffer(a.FRAMEBUFFER,null)}function Ne(N,w,H){if(a.bindRenderbuffer(a.RENDERBUFFER,N),w.depthBuffer){let J=w.depthTexture,Z=J&&J.isDepthTexture?J.type:null,re=S(w.stencilBuffer,Z),oe=w.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;dt(w)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,st(w),re,w.width,w.height):H?a.renderbufferStorageMultisample(a.RENDERBUFFER,st(w),re,w.width,w.height):a.renderbufferStorage(a.RENDERBUFFER,re,w.width,w.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,oe,a.RENDERBUFFER,N)}else{let J=w.textures;for(let Z=0;Z<J.length;Z++){let re=J[Z],oe=s.convert(re.format,re.colorSpace),Q=s.convert(re.type),te=v(re.internalFormat,oe,Q,re.normalized,re.colorSpace);dt(w)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,st(w),te,w.width,w.height):H?a.renderbufferStorageMultisample(a.RENDERBUFFER,st(w),te,w.width,w.height):a.renderbufferStorage(a.RENDERBUFFER,te,w.width,w.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function bt(N,w,H){let J=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(a.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(w.depthTexture);if(Z.__renderTarget=w,(!Z.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),J){if(Z.__webglInit===void 0&&(Z.__webglInit=!0,w.depthTexture.addEventListener("dispose",E)),Z.__webglTexture===void 0){Z.__webglTexture=a.createTexture(),t.bindTexture(a.TEXTURE_CUBE_MAP,Z.__webglTexture),ye(a.TEXTURE_CUBE_MAP,w.depthTexture);let ce=s.convert(w.depthTexture.format),Ee=s.convert(w.depthTexture.type),fe;w.depthTexture.format===_n?fe=a.DEPTH_COMPONENT24:w.depthTexture.format===ca&&(fe=a.DEPTH24_STENCIL8);for(let le=0;le<6;le++)a.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,fe,w.width,w.height,0,ce,Ee,null)}}else V(w.depthTexture,0);let re=Z.__webglTexture,oe=st(w),Q=J?a.TEXTURE_CUBE_MAP_POSITIVE_X+H:a.TEXTURE_2D,te=w.depthTexture.format===ca?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(w.depthTexture.format===_n)dt(w)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,te,Q,re,0,oe):a.framebufferTexture2D(a.FRAMEBUFFER,te,Q,re,0);else if(w.depthTexture.format===ca)dt(w)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,te,Q,re,0,oe):a.framebufferTexture2D(a.FRAMEBUFFER,te,Q,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Be(N){let w=n.get(N),H=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let J=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){let Z=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",Z)};J.addEventListener("dispose",Z),w.__depthDisposeCallback=Z}w.__boundDepthTexture=J}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let J=0;J<6;J++)bt(w.__webglFramebuffer[J],N,J);else{let J=N.texture.mipmaps;J&&J.length>0?bt(w.__webglFramebuffer[0],N,0):bt(w.__webglFramebuffer,N,0)}else if(H){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=a.createRenderbuffer(),Ne(w.__webglDepthbuffer[J],N,!1);else{let Z=N.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,re=w.__webglDepthbuffer[J];a.bindRenderbuffer(a.RENDERBUFFER,re),a.framebufferRenderbuffer(a.FRAMEBUFFER,Z,a.RENDERBUFFER,re)}}else{let J=N.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=a.createRenderbuffer(),Ne(w.__webglDepthbuffer,N,!1);else{let Z=N.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,re=w.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,re),a.framebufferRenderbuffer(a.FRAMEBUFFER,Z,a.RENDERBUFFER,re)}}t.bindFramebuffer(a.FRAMEBUFFER,null)}function qe(N,w,H){let J=n.get(N);w!==void 0&&ge(J.__webglFramebuffer,N,N.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),H!==void 0&&Be(N)}function at(N){let w=N.texture,H=n.get(N),J=n.get(w);N.addEventListener("dispose",y);let Z=N.textures,re=N.isWebGLCubeRenderTarget===!0,oe=Z.length>1;if(oe||(J.__webglTexture===void 0&&(J.__webglTexture=a.createTexture()),J.__version=w.version,r.memory.textures++),re){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let te=0;te<w.mipmaps.length;te++)H.__webglFramebuffer[Q][te]=a.createFramebuffer()}else H.__webglFramebuffer[Q]=a.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<w.mipmaps.length;Q++)H.__webglFramebuffer[Q]=a.createFramebuffer()}else H.__webglFramebuffer=a.createFramebuffer();if(oe)for(let Q=0,te=Z.length;Q<te;Q++){let ce=n.get(Z[Q]);ce.__webglTexture===void 0&&(ce.__webglTexture=a.createTexture(),r.memory.textures++)}if(N.samples>0&&dt(N)===!1){H.__webglMultisampledFramebuffer=a.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<Z.length;Q++){let te=Z[Q];H.__webglColorRenderbuffer[Q]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);let ce=s.convert(te.format,te.colorSpace),Ee=s.convert(te.type),fe=v(te.internalFormat,ce,Ee,te.normalized,te.colorSpace,N.isXRRenderTarget===!0),le=st(N);a.renderbufferStorageMultisample(a.RENDERBUFFER,le,fe,N.width,N.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Q,a.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}a.bindRenderbuffer(a.RENDERBUFFER,null),N.depthBuffer&&(H.__webglDepthRenderbuffer=a.createRenderbuffer(),Ne(H.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(re){t.bindTexture(a.TEXTURE_CUBE_MAP,J.__webglTexture),ye(a.TEXTURE_CUBE_MAP,w);for(let Q=0;Q<6;Q++)if(w.mipmaps&&w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)ge(H.__webglFramebuffer[Q][te],N,w,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,te);else ge(H.__webglFramebuffer[Q],N,w,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);d(w)&&m(a.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){for(let Q=0,te=Z.length;Q<te;Q++){let ce=Z[Q],Ee=n.get(ce),fe=a.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(fe=N.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(fe,Ee.__webglTexture),ye(fe,ce),ge(H.__webglFramebuffer,N,ce,a.COLOR_ATTACHMENT0+Q,fe,0),d(ce)&&m(fe)}t.unbindTexture()}else{let Q=a.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Q=N.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(Q,J.__webglTexture),ye(Q,w),w.mipmaps&&w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)ge(H.__webglFramebuffer[te],N,w,a.COLOR_ATTACHMENT0,Q,te);else ge(H.__webglFramebuffer,N,w,a.COLOR_ATTACHMENT0,Q,0);d(w)&&m(Q),t.unbindTexture()}N.depthBuffer&&Be(N)}function De(N){let w=N.textures;for(let H=0,J=w.length;H<J;H++){let Z=w[H];if(d(Z)){let re=M(N),oe=n.get(Z).__webglTexture;t.bindTexture(re,oe),m(re),t.unbindTexture()}}}let Ce=[],mt=[];function St(N){if(N.samples>0){if(dt(N)===!1){let w=N.textures,H=N.width,J=N.height,Z=a.COLOR_BUFFER_BIT,re=N.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,oe=n.get(N),Q=w.length>1;if(Q)for(let ce=0;ce<w.length;ce++)t.bindFramebuffer(a.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ce,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,oe.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ce,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer);let te=N.texture.mipmaps;te&&te.length>0?t.bindFramebuffer(a.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(a.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ce=0;ce<w.length;ce++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Z|=a.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Z|=a.STENCIL_BUFFER_BIT)),Q){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,oe.__webglColorRenderbuffer[ce]);let Ee=n.get(w[ce]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Ee,0)}a.blitFramebuffer(0,0,H,J,0,0,H,J,Z,a.NEAREST),c===!0&&(Ce.length=0,mt.length=0,Ce.push(a.COLOR_ATTACHMENT0+ce),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&(Ce.push(re),mt.push(re),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,mt)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),Q)for(let ce=0;ce<w.length;ce++){t.bindFramebuffer(a.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ce,a.RENDERBUFFER,oe.__webglColorRenderbuffer[ce]);let Ee=n.get(w[ce]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,oe.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ce,a.TEXTURE_2D,Ee,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let w=N.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[w])}}}function st(N){return Math.min(i.maxSamples,N.samples)}function dt(N){let w=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function z(N){let w=r.render.frame;f.get(N)!==w&&(f.set(N,w),N.update())}function Pt(N,w){let H=N.colorSpace,J=N.format,Z=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||H!==ga&&H!==On&&(We.getTransfer(H)===et?(J!==Gt||Z!==Zt)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",H)),w}function tt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.getTextureUnits=C,this.setTextureUnits=I,this.setTexture2D=V,this.setTexture2DArray=O,this.setTexture3D=j,this.setTextureCube=q,this.rebindTextures=qe,this.setupRenderTarget=at,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=dt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Mg(a,e){function t(n,i=On){let s,r=We.getTransfer(i);if(n===Zt)return a.UNSIGNED_BYTE;if(n===pr)return a.UNSIGNED_SHORT_4_4_4_4;if(n===br)return a.UNSIGNED_SHORT_5_5_5_1;if(n===bc)return a.UNSIGNED_INT_5_9_9_9_REV;if(n===mc)return a.UNSIGNED_INT_10F_11F_11F_REV;if(n===uc)return a.BYTE;if(n===pc)return a.SHORT;if(n===ii)return a.UNSIGNED_SHORT;if(n===ur)return a.INT;if(n===Qt)return a.UNSIGNED_INT;if(n===kt)return a.FLOAT;if(n===Vt)return a.HALF_FLOAT;if(n===gc)return a.ALPHA;if(n===xc)return a.RGB;if(n===Gt)return a.RGBA;if(n===_n)return a.DEPTH_COMPONENT;if(n===ca)return a.DEPTH_STENCIL;if(n===mr)return a.RED;if(n===gr)return a.RED_INTEGER;if(n===la)return a.RG;if(n===xr)return a.RG_INTEGER;if(n===yr)return a.RGBA_INTEGER;if(n===Xi||n===qi||n===Ji||n===Ki)if(r===et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Xi)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qi)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ji)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ki)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Xi)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qi)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ji)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ki)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vr||n===_r||n===Mr||n===Sr)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===vr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_r)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wr||n===Ar||n===Er||n===Tr||n===Rr||n===Yi||n===Cr)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===wr||n===Ar)return r===et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Er)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tr)return s.COMPRESSED_R11_EAC;if(n===Rr)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Yi)return s.COMPRESSED_RG11_EAC;if(n===Cr)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ir||n===kr||n===Pr||n===Fr||n===Nr||n===Dr||n===Ur||n===Lr||n===Or||n===Br||n===zr||n===jr||n===Hr||n===Vr)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ir)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kr)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pr)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fr)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nr)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dr)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ur)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lr)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Or)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Br)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zr)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jr)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hr)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vr)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gr||n===Wr||n===Xr)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Gr)return r===et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wr)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xr)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qr||n===Jr||n===Zi||n===Kr)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===qr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Jr)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zi)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kr)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===si?a.UNSIGNED_INT_24_8:a[n]!==void 0?a[n]:null}return{convert:t}}var Sg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wg=`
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

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ui(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ct({vertexShader:Sg,fragmentShader:wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new Li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends Mn{constructor(e,t){super();let n=this,i=null,s=1,r=null,o="local-floor",c=1,l=null,f=null,p=null,h=null,u=null,g=null,x=typeof XRWebGLBinding<"u",b=new Xc,d={},m=t.getContextAttributes(),M=null,v=null,S=[],_=[],E=new Xe,y=null,A=null,R=new Ut;R.viewport=new pt;let k=new Ut;k.viewport=new pt;let F=[R,k],P=new cr,C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ee=S[Y];return ee===void 0&&(ee=new Qa,S[Y]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Y){let ee=S[Y];return ee===void 0&&(ee=new Qa,S[Y]=ee),ee.getGripSpace()},this.getHand=function(Y){let ee=S[Y];return ee===void 0&&(ee=new Qa,S[Y]=ee),ee.getHandSpace()};function D(Y){let ee=_.indexOf(Y.inputSource);if(ee===-1)return;let se=S[ee];se!==void 0&&(se.update(Y.inputSource,Y.frame,l||r),se.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",V);for(let Y=0;Y<S.length;Y++){let ee=_[Y];ee!==null&&(_[Y]=null,S[Y].disconnect(ee))}C=null,I=null,b.reset();for(let Y in d)delete d[Y];if(e.setRenderTarget(M),u=null,h=null,p=null,i=null,v=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(E.width,E.height,!1),A!==null){let Y=A.camera;Y.fov=A.fov,Y.zoom=A.zoom,Y.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(i,t)),p},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",U),i.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,Pe=null,ge=null;m.depth&&(ge=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=m.stencil?ca:_n,Pe=m.stencil?si:Qt);let Ne={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};p=this.getBinding(),h=p.createProjectionLayer(Ne),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new Lt(h.textureWidth,h.textureHeight,{format:Gt,type:Zt,depthTexture:new wn(h.textureWidth,h.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let se={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,se),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new Lt(u.framebufferWidth,u.framebufferHeight,{format:Gt,type:Zt,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await i.requestReferenceSpace(o),Oe.setContext(i),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function V(Y){for(let ee=0;ee<Y.removed.length;ee++){let se=Y.removed[ee],Pe=_.indexOf(se);Pe>=0&&(_[Pe]=null,S[Pe].disconnect(se))}for(let ee=0;ee<Y.added.length;ee++){let se=Y.added[ee],Pe=_.indexOf(se);if(Pe===-1){for(let Ne=0;Ne<S.length;Ne++)if(Ne>=_.length){_.push(se),Pe=Ne;break}else if(_[Ne]===null){_[Ne]=se,Pe=Ne;break}if(Pe===-1)break}let ge=S[Pe];ge&&ge.connect(se)}}let O=new G,j=new G;function q(Y,ee,se){O.setFromMatrixPosition(ee.matrixWorld),j.setFromMatrixPosition(se.matrixWorld);let Pe=O.distanceTo(j),ge=ee.projectionMatrix.elements,Ne=se.projectionMatrix.elements,bt=ge[14]/(ge[10]-1),Be=ge[14]/(ge[10]+1),qe=(ge[9]+1)/ge[5],at=(ge[9]-1)/ge[5],De=(ge[8]-1)/ge[0],Ce=(Ne[8]+1)/Ne[0],mt=bt*De,St=bt*Ce,st=Pe/(-De+Ce),dt=st*-De;if(ee.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(dt),Y.translateZ(st),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ge[10]===-1)Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let z=bt+st,Pt=Be+st,tt=mt-dt,N=St+(Pe-dt),w=qe*Be/Pt*z,H=at*Be/Pt*z;Y.projectionMatrix.makePerspective(tt,N,w,H,z,Pt),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ne(Y,ee){ee===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ee.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ee=Y.near,se=Y.far;b.texture!==null&&(b.depthNear>0&&(ee=b.depthNear),b.depthFar>0&&(se=b.depthFar)),P.near=k.near=R.near=ee,P.far=k.far=R.far=se,(C!==P.near||I!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),C=P.near,I=P.far),P.layers.mask=Y.layers.mask|6,R.layers.mask=P.layers.mask&-5,k.layers.mask=P.layers.mask&-3;let Pe=Y.parent,ge=P.cameras;ne(P,Pe);for(let Ne=0;Ne<ge.length;Ne++)ne(ge[Ne],Pe);ge.length===2?q(P,R,k):P.projectionMatrix.copy(R.projectionMatrix),A===null&&Y.isPerspectiveCamera&&(A={camera:Y,fov:Y.fov,zoom:Y.zoom}),ie(Y,P,Pe)};function ie(Y,ee,se){se===null?Y.matrix.copy(ee.matrixWorld):(Y.matrix.copy(se.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ee.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ya*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(h===null&&u===null))return c},this.setFoveation=function(Y){c=Y,h!==null&&(h.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(P)},this.getCameraTexture=function(Y){return d[Y]};let xe=null;function ye(Y,ee){if(f=ee.getViewerPose(l||r),g=ee,f!==null){let se=f.views;u!==null&&(e.setRenderTargetFramebuffer(v,u.framebuffer),e.setRenderTarget(v));let Pe=!1;se.length!==P.cameras.length&&(P.cameras.length=0,Pe=!0);for(let Be=0;Be<se.length;Be++){let qe=se[Be],at=null;if(u!==null)at=u.getViewport(qe);else{let Ce=p.getViewSubImage(h,qe);at=Ce.viewport,Be===0&&(e.setRenderTargetTextures(v,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(v))}let De=F[Be];De===void 0&&(De=new Ut,De.layers.enable(Be),De.viewport=new pt,F[Be]=De),De.matrix.fromArray(qe.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(qe.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(at.x,at.y,at.width,at.height),Be===0&&(P.matrix.copy(De.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Pe===!0&&P.cameras.push(De)}let ge=i.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){p=n.getBinding();let Be=p.getDepthInformation(se[0]);Be&&Be.isValid&&Be.texture&&b.init(Be,i.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),p=n.getBinding();for(let Be=0;Be<se.length;Be++){let qe=se[Be].camera;if(qe){let at=d[qe];at||(at=new Ui,d[qe]=at);let De=p.getCameraImage(qe);at.sourceTexture=De}}}}for(let se=0;se<S.length;se++){let Pe=_[se],ge=S[se];Pe!==null&&ge!==void 0&&ge.update(Pe,ee,l||r)}xe&&xe(Y,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let Oe=new td;Oe.setAnimationLoop(ye),this.setAnimationLoop=function(Y){xe=Y},this.dispose=function(){}}},Ag=new Ye,od=new Ue;od.set(-1,0,0,0,1,0,0,0,1);function Eg(a,e){function t(b,d){b.matrixAutoUpdate===!0&&b.updateMatrix(),d.value.copy(b.matrix)}function n(b,d){d.color.getRGB(b.fogColor.value,wc(a)),d.isFog?(b.fogNear.value=d.near,b.fogFar.value=d.far):d.isFogExp2&&(b.fogDensity.value=d.density)}function i(b,d,m,M,v){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(b,d):d.isMeshLambertMaterial?(s(b,d),d.envMap&&(b.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(b,d),p(b,d)):d.isMeshPhongMaterial?(s(b,d),f(b,d),d.envMap&&(b.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(b,d),h(b,d),d.isMeshPhysicalMaterial&&u(b,d,v)):d.isMeshMatcapMaterial?(s(b,d),g(b,d)):d.isMeshDepthMaterial?s(b,d):d.isMeshDistanceMaterial?(s(b,d),x(b,d)):d.isMeshNormalMaterial?s(b,d):d.isLineBasicMaterial?(r(b,d),d.isLineDashedMaterial&&o(b,d)):d.isPointsMaterial?c(b,d,m,M):d.isSpriteMaterial?l(b,d):d.isShadowMaterial?(b.color.value.copy(d.color),b.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(b,d){b.opacity.value=d.opacity,d.color&&b.diffuse.value.copy(d.color),d.emissive&&b.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(b.map.value=d.map,t(d.map,b.mapTransform)),d.alphaMap&&(b.alphaMap.value=d.alphaMap,t(d.alphaMap,b.alphaMapTransform)),d.bumpMap&&(b.bumpMap.value=d.bumpMap,t(d.bumpMap,b.bumpMapTransform),b.bumpScale.value=d.bumpScale,d.side===It&&(b.bumpScale.value*=-1)),d.normalMap&&(b.normalMap.value=d.normalMap,t(d.normalMap,b.normalMapTransform),b.normalScale.value.copy(d.normalScale),d.side===It&&b.normalScale.value.negate()),d.displacementMap&&(b.displacementMap.value=d.displacementMap,t(d.displacementMap,b.displacementMapTransform),b.displacementScale.value=d.displacementScale,b.displacementBias.value=d.displacementBias),d.emissiveMap&&(b.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,b.emissiveMapTransform)),d.specularMap&&(b.specularMap.value=d.specularMap,t(d.specularMap,b.specularMapTransform)),d.alphaTest>0&&(b.alphaTest.value=d.alphaTest);let m=e.get(d),M=m.envMap,v=m.envMapRotation;M&&(b.envMap.value=M,b.envMapRotation.value.setFromMatrix4(Ag.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(od),b.reflectivity.value=d.reflectivity,b.ior.value=d.ior,b.refractionRatio.value=d.refractionRatio),d.lightMap&&(b.lightMap.value=d.lightMap,b.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,b.lightMapTransform)),d.aoMap&&(b.aoMap.value=d.aoMap,b.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,b.aoMapTransform))}function r(b,d){b.diffuse.value.copy(d.color),b.opacity.value=d.opacity,d.map&&(b.map.value=d.map,t(d.map,b.mapTransform))}function o(b,d){b.dashSize.value=d.dashSize,b.totalSize.value=d.dashSize+d.gapSize,b.scale.value=d.scale}function c(b,d,m,M){b.diffuse.value.copy(d.color),b.opacity.value=d.opacity,b.size.value=d.size*m,b.scale.value=M*.5,d.map&&(b.map.value=d.map,t(d.map,b.uvTransform)),d.alphaMap&&(b.alphaMap.value=d.alphaMap,t(d.alphaMap,b.alphaMapTransform)),d.alphaTest>0&&(b.alphaTest.value=d.alphaTest)}function l(b,d){b.diffuse.value.copy(d.color),b.opacity.value=d.opacity,b.rotation.value=d.rotation,d.map&&(b.map.value=d.map,t(d.map,b.mapTransform)),d.alphaMap&&(b.alphaMap.value=d.alphaMap,t(d.alphaMap,b.alphaMapTransform)),d.alphaTest>0&&(b.alphaTest.value=d.alphaTest)}function f(b,d){b.specular.value.copy(d.specular),b.shininess.value=Math.max(d.shininess,1e-4)}function p(b,d){d.gradientMap&&(b.gradientMap.value=d.gradientMap)}function h(b,d){b.metalness.value=d.metalness,d.metalnessMap&&(b.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,b.metalnessMapTransform)),b.roughness.value=d.roughness,d.roughnessMap&&(b.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,b.roughnessMapTransform)),d.envMap&&(b.envMapIntensity.value=d.envMapIntensity)}function u(b,d,m){b.ior.value=d.ior,d.sheen>0&&(b.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),b.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(b.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,b.sheenColorMapTransform)),d.sheenRoughnessMap&&(b.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,b.sheenRoughnessMapTransform))),d.clearcoat>0&&(b.clearcoat.value=d.clearcoat,b.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(b.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,b.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(b.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===It&&b.clearcoatNormalScale.value.negate())),d.dispersion>0&&(b.dispersion.value=d.dispersion),d.retroreflectivity>0&&(b.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(b.iridescence.value=d.iridescence,b.iridescenceIOR.value=d.iridescenceIOR,b.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],b.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(b.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,b.iridescenceMapTransform)),d.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),d.transmission>0&&(b.transmission.value=d.transmission,b.transmissionSamplerMap.value=m.texture,b.transmissionSamplerSize.value.set(m.width,m.height),d.transmissionMap&&(b.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,b.transmissionMapTransform)),b.thickness.value=d.thickness,d.thicknessMap&&(b.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=d.attenuationDistance,b.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(b.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(b.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=d.specularIntensity,b.specularColor.value.copy(d.specularColor),d.specularColorMap&&(b.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,b.specularColorMapTransform)),d.specularIntensityMap&&(b.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,b.specularIntensityMapTransform))}function g(b,d){d.matcap&&(b.matcap.value=d.matcap)}function x(b,d){let m=e.get(d).light;b.referencePosition.value.setFromMatrixPosition(m.matrixWorld),b.nearDistance.value=m.shadow.camera.near,b.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Tg(a,e,t,n){let i={},s={},r=[],o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,S){let _=S.program;n.uniformBlockBinding(v,_)}function l(v,S){let _=i[v.id];_===void 0&&(b(v),_=f(v),i[v.id]=_,v.addEventListener("dispose",m));let E=S.program;n.updateUBOMapping(v,E);let y=e.render.frame;s[v.id]!==y&&(h(v),s[v.id]=y)}function f(v){let S=p();v.__bindingPointIndex=S;let _=a.createBuffer(),E=v.__size,y=v.usage;return a.bindBuffer(a.UNIFORM_BUFFER,_),a.bufferData(a.UNIFORM_BUFFER,E,y),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,S,_),_}function p(){for(let v=0;v<o;v++)if(r.indexOf(v)===-1)return r.push(v),v;return Fe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let S=i[v.id],_=v.uniforms,E=v.__cache;a.bindBuffer(a.UNIFORM_BUFFER,S);for(let y=0,A=_.length;y<A;y++){let R=_[y];if(Array.isArray(R))for(let k=0,F=R.length;k<F;k++)u(R[k],y,k,E);else u(R,y,0,E)}a.bindBuffer(a.UNIFORM_BUFFER,null)}function u(v,S,_,E){if(x(v,S,_,E)===!0){let y=v.__offset,A=v.value;if(Array.isArray(A)){let R=0;for(let k=0;k<A.length;k++){let F=A[k],P=d(F);g(F,v.__data,R),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(R+=P.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(A,v.__data,0);a.bufferSubData(a.UNIFORM_BUFFER,y,v.__data)}}function g(v,S,_){typeof v=="number"||typeof v=="boolean"?S[0]=v:v.isMatrix3?(S[0]=v.elements[0],S[1]=v.elements[1],S[2]=v.elements[2],S[3]=0,S[4]=v.elements[3],S[5]=v.elements[4],S[6]=v.elements[5],S[7]=0,S[8]=v.elements[6],S[9]=v.elements[7],S[10]=v.elements[8],S[11]=0):ArrayBuffer.isView(v)?S.set(new v.constructor(v.buffer,v.byteOffset,S.length)):v.toArray(S,_)}function x(v,S,_,E){let y=v.value,A=S+"_"+_;if(E[A]===void 0)return typeof y=="number"||typeof y=="boolean"?E[A]=y:ArrayBuffer.isView(y)?E[A]=y.slice():E[A]=y.clone(),!0;{let R=E[A];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return E[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function b(v){let S=v.uniforms,_=0,E=16;for(let A=0,R=S.length;A<R;A++){let k=Array.isArray(S[A])?S[A]:[S[A]];for(let F=0,P=k.length;F<P;F++){let C=k[F],I=Array.isArray(C.value)?C.value:[C.value];for(let D=0,U=I.length;D<U;D++){let V=I[D],O=d(V),j=_%E,q=j%O.boundary,ne=j+q;_+=q,ne!==0&&E-ne<O.storage&&(_+=E-ne),C.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=O.storage}}}let y=_%E;return y>0&&(_+=E-y),v.__size=_,v.__cache={},this}function d(v){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",v),S}function m(v){let S=v.target;S.removeEventListener("dispose",m);let _=r.indexOf(S.__bindingPointIndex);r.splice(_,1),a.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function M(){for(let v in i)a.deleteBuffer(i[v]);r=[],i={},s={}}return{bind:c,update:l,dispose:M}}var Rg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),En=null;function Cg(){return En===null&&(En=new bn(Rg,16,16,la,Vt),En.name="DFG_LUT",En.minFilter=ct,En.magFilter=ct,En.wrapS=an,En.wrapT=an,En.generateMipmaps=!1,En.needsUpdate=!0),En}var no=class{constructor(e={}){let{canvas:t=Eh(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:u=Zt}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;let x=u,b=new Set([yr,xr,gr]),d=new Set([Zt,Qt,ii,si,pr,br]),m=new Uint32Array(4),M=new Int32Array(4),v=new G,S=null,_=null,E=[],y=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,k=!1,F=null,P=null,C=null,I=null;this._outputColorSpace=At;let D=0,U=0,V=null,O=-1,j=null,q=new pt,ne=new pt,ie=null,xe=new Je(0),ye=0,Oe=t.width,Y=t.height,ee=1,se=null,Pe=null,ge=new pt(0,0,Oe,Y),Ne=new pt(0,0,Oe,Y),bt=!1,Be=new xa,qe=!1,at=!1,De=new Ye,Ce=new G,mt=new pt,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function dt(){return V===null?ee:1}let z=n;function Pt(T,L){return t.getContext(T,L)}let tt,N,w,H,J,Z,re,oe,Q,te,ce,Ee,fe,le,Te,ke,Le,B,he,$,de,me,ae;try{let T={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",cn,!1),z===null){let L="webgl2";if(z=Pt(L,T),z===null)throw Pt(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(T){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",cn,!1),Fe("WebGLRenderer: "+T.message),T}function Re(){tt=new Ub(z),tt.init(),de=new Mg(z,tt),N=new Eb(z,tt,e,de),w=new vg(z,tt),N.reversedDepthBuffer&&h&&w.buffers.depth.setReversed(!0),P=z.createFramebuffer(),C=z.createFramebuffer(),I=z.createFramebuffer(),H=new Bb(z),J=new rg,Z=new _g(z,tt,w,J,N,de,H),re=new Db(R),oe=new jf(z),me=new wb(z,oe),Q=new Lb(z,oe,H,me),te=new jb(z,Q,oe,me,H),B=new zb(z,N,Z),Te=new Tb(J),ce=new sg(R,re,tt,N,me,Te),Ee=new Eg(R,J),fe=new cg,le=new pg(tt),Le=new Sb(R,re,w,te,g,c),ke=new yg(R,te,N),ae=new Tg(z,H,N,w),he=new Ab(z,tt,H),$=new Ob(z,tt,H),H.programs=ce.programs,R.capabilities=N,R.extensions=tt,R.properties=J,R.renderLists=fe,R.shadowMap=ke,R.state=w,R.info=H}x!==Zt&&(A=new Vb(x,t.width,t.height,o,i,s));let we=new qc(R,z);this.xr=we,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=tt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=tt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(T){T!==void 0&&(ee=T,this.setSize(Oe,Y,!1))},this.getSize=function(T){return T.set(Oe,Y)},this.setSize=function(T,L,K=!0){if(we.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}Oe=T,Y=L,t.width=Math.floor(T*ee),t.height=Math.floor(L*ee),K===!0&&(t.style.width=T+"px",t.style.height=L+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,T,L)},this.getDrawingBufferSize=function(T){return T.set(Oe*ee,Y*ee).floor()},this.setDrawingBufferSize=function(T,L,K){Oe=T,Y=L,ee=K,t.width=Math.floor(T*K),t.height=Math.floor(L*K),this.setViewport(0,0,T,L)},this.setEffects=function(T){if(x===Zt){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let L=0;L<T.length;L++)if(T[L].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(q)},this.getViewport=function(T){return T.copy(ge)},this.setViewport=function(T,L,K,W){T.isVector4?ge.set(T.x,T.y,T.z,T.w):ge.set(T,L,K,W),w.viewport(q.copy(ge).multiplyScalar(ee).round())},this.getScissor=function(T){return T.copy(Ne)},this.setScissor=function(T,L,K,W){T.isVector4?Ne.set(T.x,T.y,T.z,T.w):Ne.set(T,L,K,W),w.scissor(ne.copy(Ne).multiplyScalar(ee).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(T){w.setScissorTest(bt=T)},this.setOpaqueSort=function(T){se=T},this.setTransparentSort=function(T){Pe=T},this.getClearColor=function(T){return T.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(T=!0,L=!0,K=!0){let W=0;if(T){let X=!1;if(V!==null){let be=V.texture.format;X=b.has(be)}if(X){let be=V.texture.type,_e=d.has(be),pe=Le.getClearColor(),Me=Le.getClearAlpha(),Ae=pe.r,ze=pe.g,He=pe.b;_e?(m[0]=Ae,m[1]=ze,m[2]=He,m[3]=Me,z.clearBufferuiv(z.COLOR,0,m)):(M[0]=Ae,M[1]=ze,M[2]=He,M[3]=Me,z.clearBufferiv(z.COLOR,0,M))}else W|=z.COLOR_BUFFER_BIT}L&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",cn,!1),Le.dispose(),fe.dispose(),le.dispose(),J.dispose(),re.dispose(),te.dispose(),me.dispose(),ae.dispose(),ce.dispose(),we.dispose(),we.removeEventListener("sessionstart",fl),we.removeEventListener("sessionend",ul),ha.stop()};function rt(T){T.preventDefault(),Mc("WebGLRenderer: Context Lost."),k=!0}function Qe(){Mc("WebGLRenderer: Context Restored."),k=!1;let T=H.autoReset,L=ke.enabled,K=ke.autoUpdate,W=ke.needsUpdate,X=ke.type;Re(),H.autoReset=T,ke.enabled=L,ke.autoUpdate=K,ke.needsUpdate=W,ke.type=X}function cn(T){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function xn(T){let L=T.target;L.removeEventListener("dispose",xn),Pd(L)}function Pd(T){Fd(T),J.remove(T)}function Fd(T){let L=J.get(T).programs;L!==void 0&&(L.forEach(function(K){ce.releaseProgram(K)}),T.isShaderMaterial&&ce.releaseShaderCache(T))}this.renderBufferDirect=function(T,L,K,W,X,be){L===null&&(L=St);let _e=X.isMesh&&X.matrixWorld.determinantAffine()<0,pe=Ud(T,L,K,W,X);w.setMaterial(W,_e);let Me=K.index,Ae=1;if(W.wireframe===!0){if(Me=Q.getWireframeAttribute(K),Me===void 0)return;Ae=2}let ze=K.drawRange,He=K.attributes.position,Se=ze.start*Ae,$e=(ze.start+ze.count)*Ae;be!==null&&(Se=Math.max(Se,be.start*Ae),$e=Math.min($e,(be.start+be.count)*Ae)),Me!==null?(Se=Math.max(Se,0),$e=Math.min($e,Me.count)):He!=null&&(Se=Math.max(Se,0),$e=Math.min($e,He.count));let yt=$e-Se;if(yt<0||yt===1/0)return;me.setup(X,W,pe,K,Me);let lt,it=he;if(Me!==null&&(lt=oe.get(Me),it=$,it.setIndex(lt)),X.isMesh)W.wireframe===!0?(w.setLineWidth(W.wireframeLinewidth*dt()),it.setMode(z.LINES)):it.setMode(z.TRIANGLES);else if(X.isLine){let Ft=W.linewidth;Ft===void 0&&(Ft=1),w.setLineWidth(Ft*dt()),X.isLineSegments?it.setMode(z.LINES):X.isLineLoop?it.setMode(z.LINE_LOOP):it.setMode(z.LINE_STRIP)}else X.isPoints?it.setMode(z.POINTS):X.isSprite&&it.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))it.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ft=X._multiDrawStarts,ve=X._multiDrawCounts,zt=X._multiDrawCount,Ke=Me?oe.get(Me).bytesPerElement:1,tn=J.get(W).currentProgram.getUniforms();for(let yn=0;yn<zt;yn++)tn.setValue(z,"_gl_DrawID",yn),it.render(Ft[yn]/Ke,ve[yn])}else if(X.isInstancedMesh)it.renderInstances(Se,yt,X.count);else if(K.isInstancedBufferGeometry){let Ft=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ve=Math.min(K.instanceCount,Ft);it.renderInstances(Se,yt,ve)}else it.render(Se,yt)};function dl(T,L,K,W){F!==null&&T.isNodeMaterial&&F.setObject(W,T),qe===!0&&Te.setState(T,K,!1),T.transparent===!0&&T.side===Yt&&T.forceSinglePass===!1?(T.side=It,T.needsUpdate=!0,hs(T,L,W),T.side=ra,T.needsUpdate=!0,hs(T,L,W),T.side=Yt):hs(T,L,W)}this.compile=function(T,L,K=null){K===null&&(K=T),F!==null&&F.renderStart(T,L,K),_=le.get(K),_.init(L),y.push(_),K.traverseVisible(function(X){X.isLight&&X.layers.test(L.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),T!==K&&T.traverseVisible(function(X){X.isLight&&X.layers.test(L.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),_.setupLights(),F!==null&&F.updateLights(_.state.lightsArray),at=this.localClippingEnabled,qe=Te.init(this.clippingPlanes,at),qe===!0&&Te.setGlobalState(this.clippingPlanes,L),F!==null&&ke.render(_.state.shadowsArray,K,L);let W=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let be=X.material;if(be)if(Array.isArray(be))for(let _e=0;_e<be.length;_e++){let pe=be[_e];dl(pe,K,L,X),W.add(pe)}else dl(be,K,L,X),W.add(be)}),_=y.pop(),F!==null&&F.renderEnd(),W},this.compileAsync=function(T,L,K=null){let W=this.compile(T,L,K);return new Promise(X=>{function be(){if(W.forEach(function(_e){let Me=J.get(_e).currentProgram;(Me===void 0||Me.isReady())&&W.delete(_e)}),W.size===0){X(T);return}setTimeout(be,10)}tt.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let _o=null;function Nd(T){_o&&_o(T)}function fl(){ha.stop()}function ul(){ha.start()}let ha=new td;ha.setAnimationLoop(Nd),typeof self<"u"&&ha.setContext(self),this.setAnimationLoop=function(T){_o=T,we.setAnimationLoop(T),T===null?ha.stop():ha.start()},we.addEventListener("sessionstart",fl),we.addEventListener("sessionend",ul),this.render=function(T,L){if(L!==void 0&&L.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;F!==null&&F.renderStart(T,L);let K=we.enabled===!0&&we.isPresenting===!0,W=A!==null&&(V===null||K)&&A.begin(R,V);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(L),L=we.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,L,V),_=le.get(T,y.length),_.init(L),_.state.textureUnits=Z.getTextureUnits(),y.push(_),De.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Be.setFromProjectionMatrix(De,un,L.reversedDepth),at=this.localClippingEnabled,qe=Te.init(this.clippingPlanes,at),S=fe.get(T,E.length),S.init(),E.push(S),we.enabled===!0&&we.isPresenting===!0){let _e=R.xr.getDepthSensingMesh();_e!==null&&Mo(_e,L,-1/0,R.sortObjects)}Mo(T,L,0,R.sortObjects),S.finish(),F!==null&&F.updateLights(_.state.lightsArray),R.sortObjects===!0&&S.sort(se,Pe),st=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,st&&Le.addToRenderList(S,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),qe===!0&&Te.beginShadows();let X=_.state.shadowsArray;if(ke.render(X,T,L),qe===!0&&Te.endShadows(),(W&&A.hasRenderPass())===!1){let _e=S.opaque,pe=S.transmissive;if(_.setupLights(),L.isArrayCamera){let Me=L.cameras;if(pe.length>0)for(let Ae=0,ze=Me.length;Ae<ze;Ae++){let He=Me[Ae];bl(_e,pe,T,He)}st&&Le.render(T);for(let Ae=0,ze=Me.length;Ae<ze;Ae++){let He=Me[Ae];pl(S,T,He,He.viewport)}}else pe.length>0&&bl(_e,pe,T,L),st&&Le.render(T),pl(S,T,L)}V!==null&&U===0&&(Z.updateMultisampleRenderTarget(V),Z.updateRenderTargetMipmap(V)),W&&A.end(R),T.isScene===!0&&T.onAfterRender(R,T,L),me.resetDefaultState(),O=-1,j=null,y.pop(),y.length>0?(_=y[y.length-1],Z.setTextureUnits(_.state.textureUnits),qe===!0&&Te.setGlobalState(R.clippingPlanes,_.state.camera)):_=null,E.pop(),E.length>0?S=E[E.length-1]:S=null,F!==null&&F.renderEnd()};function Mo(T,L,K,W){if(T.visible===!1)return;if(T.layers.test(L.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(L);else if(T.isLightProbeGrid)_.pushLightProbeGrid(T);else if(T.isLight)_.pushLight(T),T.castShadow&&_.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(Be)){W&&mt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(De);let _e=te.update(T),pe=T.material;pe.visible&&S.push(T,_e,pe,K,mt.z,null,L)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(Be))){let _e=te.update(T),pe=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),mt.copy(T.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),mt.copy(_e.boundingSphere.center)),mt.applyMatrix4(T.matrixWorld).applyMatrix4(De)),Array.isArray(pe)){let Me=_e.groups;for(let Ae=0,ze=Me.length;Ae<ze;Ae++){let He=Me[Ae],Se=pe[He.materialIndex];Se&&Se.visible&&S.push(T,_e,Se,K,mt.z,He,L)}}else pe.visible&&S.push(T,_e,pe,K,mt.z,null,L)}}let be=T.children;for(let _e=0,pe=be.length;_e<pe;_e++)Mo(be[_e],L,K,W)}function pl(T,L,K,W){let{opaque:X,transmissive:be,transparent:_e}=T;_.setupLightsView(K),qe===!0&&Te.setGlobalState(R.clippingPlanes,K),W&&w.viewport(q.copy(W)),X.length>0&&ls(X,L,K),be.length>0&&ls(be,L,K),_e.length>0&&ls(_e,L,K),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function bl(T,L,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[W.id]===void 0){let Se=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[W.id]=new Lt(1,1,{generateMipmaps:!0,type:Se?Vt:Zt,minFilter:Ln,samples:Math.max(4,N.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:We.workingColorSpace})}let be=_.state.transmissionRenderTarget[W.id],_e=W.viewport||q;be.setSize(_e.z*R.transmissionResolutionScale,_e.w*R.transmissionResolutionScale);let pe=R.getRenderTarget(),Me=R.getActiveCubeFace(),Ae=R.getActiveMipmapLevel();R.setRenderTarget(be),R.getClearColor(xe),ye=R.getClearAlpha(),ye<1&&R.setClearColor(16777215,.5),R.clear(),st&&Le.render(K);let ze=R.toneMapping;R.toneMapping=mn;let He=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),_.setupLightsView(W),qe===!0&&Te.setGlobalState(R.clippingPlanes,W),ls(T,K,W),Z.updateMultisampleRenderTarget(be),Z.updateRenderTargetMipmap(be),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let $e=0,yt=L.length;$e<yt;$e++){let lt=L[$e],{object:it,geometry:Ft,material:ve,group:zt}=lt;if(ve.side===Yt&&it.layers.test(W.layers)){let Ke=ve.side;ve.side=It,ve.needsUpdate=!0,ml(it,K,W,Ft,ve,zt),ve.side=Ke,ve.needsUpdate=!0,Se=!0}}Se===!0&&(Z.updateMultisampleRenderTarget(be),Z.updateRenderTargetMipmap(be))}R.setRenderTarget(pe,Me,Ae),R.setClearColor(xe,ye),He!==void 0&&(W.viewport=He),R.toneMapping=ze}function ls(T,L,K){let W=L.isScene===!0?L.overrideMaterial:null;for(let X=0,be=T.length;X<be;X++){let _e=T[X],{object:pe,geometry:Me,group:Ae}=_e,ze=_e.material;ze.allowOverride===!0&&W!==null&&(ze=W),pe.layers.test(K.layers)&&ml(pe,L,K,Me,ze,Ae)}}function ml(T,L,K,W,X,be){F!==null&&X.isNodeMaterial&&F.setObject(T,X),T.onBeforeRender(R,L,K,W,X,be),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(R,L,K,W,T,be),X.transparent===!0&&X.side===Yt&&X.forceSinglePass===!1?(X.side=It,X.needsUpdate=!0,R.renderBufferDirect(K,L,W,X,T,be),X.side=ra,X.needsUpdate=!0,R.renderBufferDirect(K,L,W,X,T,be),X.side=Yt):R.renderBufferDirect(K,L,W,X,T,be),T.onAfterRender(R,L,K,W,X,be)}function hs(T,L,K){L.isScene!==!0&&(L=St);let W=J.get(T),X=_.state.lights,be=_.state.shadowsArray,_e=X.state.version,pe=ce.getParameters(T,X.state,be,L,K,_.state.lightProbeGridArray),Me=ce.getProgramCacheKey(pe),Ae=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?L.environment:null,W.fog=L.fog;let ze=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=re.get(T.envMap||W.environment,ze),W.envMapRotation=W.environment!==null&&T.envMap===null?L.environmentRotation:T.envMapRotation,Ae===void 0&&(T.addEventListener("dispose",xn),Ae=new Map,W.programs=Ae);let He=Ae.get(Me);if(He!==void 0){if(W.currentProgram===He&&W.lightsStateVersion===_e)return xl(T,pe),He}else pe.uniforms=ce.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,K,pe),T.onBeforeCompile(pe,R),He=ce.acquireProgram(pe,Me),Ae.set(Me,He),W.uniforms=pe.uniforms;let Se=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Se.clippingPlanes=Te.uniform),xl(T,pe),W.needsLights=Od(T),W.lightsStateVersion=_e,W.needsLights&&(Se.ambientLightColor.value=X.state.ambient,Se.lightProbe.value=X.state.probe,Se.sunLights.value=X.state.sun,Se.sunLightShadows.value=X.state.sunShadow,Se.directionalLights.value=X.state.directional,Se.directionalLightShadows.value=X.state.directionalShadow,Se.spotLights.value=X.state.spot,Se.spotLightShadows.value=X.state.spotShadow,Se.rectAreaLights.value=X.state.rectArea,Se.ltc_1.value=X.state.rectAreaLTC1,Se.ltc_2.value=X.state.rectAreaLTC2,Se.pointLights.value=X.state.point,Se.pointLightShadows.value=X.state.pointShadow,Se.hemisphereLights.value=X.state.hemi,Se.sunShadowMatrix.value=X.state.sunShadowMatrix,Se.sunShadowCascade.value=X.state.sunShadowCascade,Se.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Se.spotLightMatrix.value=X.state.spotLightMatrix,Se.spotLightMap.value=X.state.spotLightMap,Se.pointShadowMatrix.value=X.state.pointShadowMatrix),W.lightProbeGrid=_.state.lightProbeGridArray.length>0,W.currentProgram=He,W.uniformsList=null,He}function gl(T){if(T.uniformsList===null){let L=T.currentProgram.getUniforms();T.uniformsList=li.seqWithValue(L.seq,T.uniforms)}return T.uniformsList}function xl(T,L){let K=J.get(T);K.outputColorSpace=L.outputColorSpace,K.batching=L.batching,K.batchingColor=L.batchingColor,K.instancing=L.instancing,K.instancingColor=L.instancingColor,K.instancingMorph=L.instancingMorph,K.skinning=L.skinning,K.morphTargets=L.morphTargets,K.morphNormals=L.morphNormals,K.morphColors=L.morphColors,K.morphTargetsCount=L.morphTargetsCount,K.numClippingPlanes=L.numClippingPlanes,K.numIntersection=L.numClipIntersection,K.vertexAlphas=L.vertexAlphas,K.vertexTangents=L.vertexTangents,K.toneMapping=L.toneMapping}function Dd(T,L){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;v.setFromMatrixPosition(L.matrixWorld);for(let K=0,W=T.length;K<W;K++){let X=T[K];if(X.texture!==null&&X.boundingBox.containsPoint(v))return X}return null}function Ud(T,L,K,W,X){L.isScene!==!0&&(L=St),Z.resetTextureUnits();let be=L.fog,_e=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?L.environment:null,pe=V===null?R.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:We.workingColorSpace,Me=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ae=re.get(W.envMap||_e,Me),ze=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,He=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Se=!!K.morphAttributes.position,$e=!!K.morphAttributes.normal,yt=!!K.morphAttributes.color,lt=mn;W.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(lt=R.toneMapping);let it=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ft=it!==void 0?it.length:0,ve=J.get(W),zt=_.state.lights;if(qe===!0&&(at===!0||T!==j)){let ot=T===j&&W.id===O;Te.setState(W,T,ot)}let Ke=!1;W.version===ve.__version?(ve.needsLights&&ve.lightsStateVersion!==zt.state.version||ve.outputColorSpace!==pe||X.isBatchedMesh&&ve.batching===!1||!X.isBatchedMesh&&ve.batching===!0||X.isBatchedMesh&&ve.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&ve.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&ve.instancing===!1||!X.isInstancedMesh&&ve.instancing===!0||X.isSkinnedMesh&&ve.skinning===!1||!X.isSkinnedMesh&&ve.skinning===!0||X.isInstancedMesh&&ve.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ve.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ve.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ve.instancingMorph===!1&&X.morphTexture!==null||ve.envMap!==Ae||W.fog===!0&&ve.fog!==be||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==Te.numPlanes||ve.numIntersection!==Te.numIntersection)||ve.vertexAlphas!==ze||ve.vertexTangents!==He||ve.morphTargets!==Se||ve.morphNormals!==$e||ve.morphColors!==yt||ve.toneMapping!==lt||ve.morphTargetsCount!==Ft||!!ve.lightProbeGrid!=_.state.lightProbeGridArray.length>0)&&(Ke=!0):(Ke=!0,ve.__version=W.version);let tn=ve.currentProgram;Ke===!0&&(tn=hs(W,L,X),F&&W.isNodeMaterial&&F.onUpdateProgram(W,tn,ve));let yn=!1,Gn=!1,Ta=!1,nt=tn.getUniforms(),gt=ve.uniforms;if(w.useProgram(tn.program)&&(yn=!0,Gn=!0,Ta=!0),W.id!==O&&(O=W.id,Gn=!0),ve.needsLights){let ot=Dd(_.state.lightProbeGridArray,X);ve.lightProbeGrid!==ot&&(ve.lightProbeGrid=ot,Gn=!0)}if(yn||j!==T){w.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),nt.setValue(z,"projectionMatrix",T.projectionMatrix),nt.setValue(z,"viewMatrix",T.matrixWorldInverse);let Xn=nt.map.cameraPosition;Xn!==void 0&&Xn.setValue(z,Ce.setFromMatrixPosition(T.matrixWorld)),N.logarithmicDepthBuffer&&nt.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&nt.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,Gn=!0,Ta=!0)}if(ve.needsLights&&(zt.state.sunShadowMap.length>0&&nt.setValue(z,"sunShadowMap",zt.state.sunShadowMap,Z),zt.state.directionalShadowMap.length>0&&nt.setValue(z,"directionalShadowMap",zt.state.directionalShadowMap,Z),zt.state.spotShadowMap.length>0&&nt.setValue(z,"spotShadowMap",zt.state.spotShadowMap,Z),zt.state.pointShadowMap.length>0&&nt.setValue(z,"pointShadowMap",zt.state.pointShadowMap,Z)),X.isSkinnedMesh){nt.setOptional(z,X,"bindMatrix"),nt.setOptional(z,X,"bindMatrixInverse");let ot=X.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),nt.setValue(z,"boneTexture",ot.boneTexture,Z))}X.isBatchedMesh&&(nt.setOptional(z,X,"batchingTexture"),nt.setValue(z,"batchingTexture",X._matricesTexture,Z),nt.setOptional(z,X,"batchingIdTexture"),nt.setValue(z,"batchingIdTexture",X._indirectTexture,Z),nt.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&nt.setValue(z,"batchingColorTexture",X._colorsTexture,Z));let Wn=K.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&B.update(X,K,tn),(Gn||ve.receiveShadow!==X.receiveShadow)&&(ve.receiveShadow=X.receiveShadow,nt.setValue(z,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&L.environment!==null&&(gt.envMapIntensity.value=L.environmentIntensity),gt.dfgLUT!==void 0&&(gt.dfgLUT.value=Cg()),Gn){if(nt.setValue(z,"toneMappingExposure",R.toneMappingExposure),ve.needsLights&&Ld(gt,Ta),be&&W.fog===!0&&Ee.refreshFogUniforms(gt,be),Ee.refreshMaterialUniforms(gt,W,ee,Y,_.state.transmissionRenderTarget[T.id]),ve.needsLights&&ve.lightProbeGrid){let ot=ve.lightProbeGrid;gt.probesSH.value=ot.texture,gt.probesMin.value.copy(ot.boundingBox.min),gt.probesMax.value.copy(ot.boundingBox.max),gt.probesResolution.value.copy(ot.resolution)}li.upload(z,gl(ve),gt,Z)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(li.upload(z,gl(ve),gt,Z),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&nt.setValue(z,"center",X.center),nt.setValue(z,"modelViewMatrix",X.modelViewMatrix),nt.setValue(z,"normalMatrix",X.normalMatrix),nt.setValue(z,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let ot=W.uniformsGroups;for(let Xn=0,Ra=ot.length;Xn<Ra;Xn++){let vl=ot[Xn];ae.update(vl,tn),ae.bind(vl,tn)}}return tn}function Ld(T,L){T.ambientLightColor.needsUpdate=L,T.lightProbe.needsUpdate=L,T.sunLights.needsUpdate=L,T.sunLightShadows.needsUpdate=L,T.directionalLights.needsUpdate=L,T.directionalLightShadows.needsUpdate=L,T.pointLights.needsUpdate=L,T.pointLightShadows.needsUpdate=L,T.spotLights.needsUpdate=L,T.spotLightShadows.needsUpdate=L,T.rectAreaLights.needsUpdate=L,T.hemisphereLights.needsUpdate=L}function Od(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(T,L,K){let W=J.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),J.get(T.texture).__webglTexture=L,J.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,L){let K=J.get(T);K.__webglFramebuffer=L,K.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(T,L=0,K=0){V=T,D=L,U=K;let W=null,X=!1,be=!1;if(T){let pe=J.get(T);if(pe.__useDefaultFramebuffer!==void 0){w.bindFramebuffer(z.FRAMEBUFFER,pe.__webglFramebuffer),q.copy(T.viewport),ne.copy(T.scissor),ie=T.scissorTest,w.viewport(q),w.scissor(ne),w.setScissorTest(ie),O=-1;return}else if(pe.__webglFramebuffer===void 0)Z.setupRenderTarget(T);else if(pe.__hasExternalTextures)Z.rebindTextures(T,J.get(T.texture).__webglTexture,J.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ze=T.depthTexture;if(pe.__boundDepthTexture!==ze){if(ze!==null&&J.has(ze)&&(T.width!==ze.image.width||T.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(T)}}let Me=T.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(be=!0);let Ae=J.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ae[L])?W=Ae[L][K]:W=Ae[L],X=!0):T.samples>0&&Z.useMultisampledRTT(T)===!1?W=J.get(T).__webglMultisampledFramebuffer:Array.isArray(Ae)?W=Ae[K]:W=Ae,q.copy(T.viewport),ne.copy(T.scissor),ie=T.scissorTest}else q.copy(ge).multiplyScalar(ee).floor(),ne.copy(Ne).multiplyScalar(ee).floor(),ie=bt;if(K!==0&&(W=P),w.bindFramebuffer(z.FRAMEBUFFER,W)&&w.drawBuffers(T,W),w.viewport(q),w.scissor(ne),w.setScissorTest(ie),X){let pe=J.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+L,pe.__webglTexture,K)}else if(be){let pe=L;for(let Me=0;Me<T.textures.length;Me++){let Ae=J.get(T.textures[Me]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Me,Ae.__webglTexture,K,pe)}}else if(T!==null&&K!==0){let pe=J.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pe.__webglTexture,K)}O=-1};function yl(T){let L=J.get(T);return(L.__readFormat!==T.format||L.__readType!==T.type)&&(L.__readFormat=T.format,L.__readType=T.type,L.__formatReadable=N.textureFormatReadable(T.format),L.__typeReadable=N.textureTypeReadable(T.type)),L}this.readRenderTargetPixels=function(T,L,K,W,X,be,_e,pe=0){if(!(T&&T.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=J.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_e!==void 0&&(Me=Me[_e]),Me){w.bindFramebuffer(z.FRAMEBUFFER,Me);try{let Ae=T.textures[pe],ze=Ae.format,He=Ae.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pe);let Se=yl(Ae);if(Se.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=T.width-W&&K>=0&&K<=T.height-X&&z.readPixels(L,K,W,X,de.convert(ze),de.convert(He),be)}finally{let Ae=V!==null?J.get(V).__webglFramebuffer:null;w.bindFramebuffer(z.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(T,L,K,W,X,be,_e,pe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=J.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_e!==void 0&&(Me=Me[_e]),Me)if(L>=0&&L<=T.width-W&&K>=0&&K<=T.height-X){w.bindFramebuffer(z.FRAMEBUFFER,Me);let Ae=T.textures[pe],ze=Ae.format,He=Ae.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pe);let Se=yl(Ae);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,$e),z.bufferData(z.PIXEL_PACK_BUFFER,be.byteLength,z.STREAM_READ),z.readPixels(L,K,W,X,de.convert(ze),de.convert(He),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let yt=V!==null?J.get(V).__webglFramebuffer:null;w.bindFramebuffer(z.FRAMEBUFFER,yt);let lt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Rh(z,lt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,$e),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,be),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer($e),z.deleteSync(lt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,L=null,K=0){let W=Math.pow(2,-K),X=Math.floor(T.image.width*W),be=Math.floor(T.image.height*W),_e=L!==null?L.x:0,pe=L!==null?L.y:0;Z.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,K,0,0,_e,pe,X,be),w.unbindTexture()},this.copyTextureToTexture=function(T,L,K=null,W=null,X=0,be=0){let _e,pe,Me,Ae,ze,He,Se,$e,yt,lt=T.isCompressedTexture?T.mipmaps[be]:T.image;if(K!==null)_e=K.max.x-K.min.x,pe=K.max.y-K.min.y,Me=K.isBox3?K.max.z-K.min.z:1,Ae=K.min.x,ze=K.min.y,He=K.isBox3?K.min.z:0;else{let gt=Math.pow(2,-X);_e=Math.floor(lt.width*gt),pe=Math.floor(lt.height*gt),T.isDataArrayTexture?Me=lt.depth:T.isData3DTexture?Me=Math.floor(lt.depth*gt):Me=1,Ae=0,ze=0,He=0}W!==null?(Se=W.x,$e=W.y,yt=W.z):(Se=0,$e=0,yt=0);let it=de.convert(L.format),Ft=de.convert(L.type),ve;L.isData3DTexture?(Z.setTexture3D(L,0),ve=z.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Z.setTexture2DArray(L,0),ve=z.TEXTURE_2D_ARRAY):(Z.setTexture2D(L,0),ve=z.TEXTURE_2D),w.activeTexture(z.TEXTURE0),w.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,L.flipY),w.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),w.pixelStorei(z.UNPACK_ALIGNMENT,L.unpackAlignment);let zt=w.getParameter(z.UNPACK_ROW_LENGTH),Ke=w.getParameter(z.UNPACK_IMAGE_HEIGHT),tn=w.getParameter(z.UNPACK_SKIP_PIXELS),yn=w.getParameter(z.UNPACK_SKIP_ROWS),Gn=w.getParameter(z.UNPACK_SKIP_IMAGES);w.pixelStorei(z.UNPACK_ROW_LENGTH,lt.width),w.pixelStorei(z.UNPACK_IMAGE_HEIGHT,lt.height),w.pixelStorei(z.UNPACK_SKIP_PIXELS,Ae),w.pixelStorei(z.UNPACK_SKIP_ROWS,ze),w.pixelStorei(z.UNPACK_SKIP_IMAGES,He);let Ta=T.isDataArrayTexture||T.isData3DTexture,nt=L.isDataArrayTexture||L.isData3DTexture;if(T.isDepthTexture){let gt=J.get(T),Wn=J.get(L),ot=J.get(gt.__renderTarget),Xn=J.get(Wn.__renderTarget);w.bindFramebuffer(z.READ_FRAMEBUFFER,ot.__webglFramebuffer),w.bindFramebuffer(z.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let Ra=0;Ra<Me;Ra++)Ta&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,J.get(T).__webglTexture,X,He+Ra),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,J.get(L).__webglTexture,be,yt+Ra)),z.blitFramebuffer(Ae,ze,_e,pe,Se,$e,_e,pe,z.DEPTH_BUFFER_BIT,z.NEAREST);w.bindFramebuffer(z.READ_FRAMEBUFFER,null),w.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||J.has(T)){let gt=J.get(T),Wn=J.get(L);w.bindFramebuffer(z.READ_FRAMEBUFFER,C),w.bindFramebuffer(z.DRAW_FRAMEBUFFER,I);for(let ot=0;ot<Me;ot++)Ta?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,gt.__webglTexture,X,He+ot):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,gt.__webglTexture,X),nt?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wn.__webglTexture,be,yt+ot):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Wn.__webglTexture,be),X!==0?z.blitFramebuffer(Ae,ze,_e,pe,Se,$e,_e,pe,z.COLOR_BUFFER_BIT,z.NEAREST):nt?z.copyTexSubImage3D(ve,be,Se,$e,yt+ot,Ae,ze,_e,pe):z.copyTexSubImage2D(ve,be,Se,$e,Ae,ze,_e,pe);w.bindFramebuffer(z.READ_FRAMEBUFFER,null),w.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else nt?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(ve,be,Se,$e,yt,_e,pe,Me,it,Ft,lt.data):L.isCompressedArrayTexture?z.compressedTexSubImage3D(ve,be,Se,$e,yt,_e,pe,Me,it,lt.data):z.texSubImage3D(ve,be,Se,$e,yt,_e,pe,Me,it,Ft,lt):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,be,Se,$e,_e,pe,it,Ft,lt.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,be,Se,$e,lt.width,lt.height,it,lt.data):z.texSubImage2D(z.TEXTURE_2D,be,Se,$e,_e,pe,it,Ft,lt);w.pixelStorei(z.UNPACK_ROW_LENGTH,zt),w.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ke),w.pixelStorei(z.UNPACK_SKIP_PIXELS,tn),w.pixelStorei(z.UNPACK_SKIP_ROWS,yn),w.pixelStorei(z.UNPACK_SKIP_IMAGES,Gn),be===0&&L.generateMipmaps&&z.generateMipmap(ve),w.unbindTexture()},this.initRenderTarget=function(T){J.get(T).__webglFramebuffer===void 0&&Z.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Z.setTextureCube(T,0):T.isData3DTexture?Z.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Z.setTexture2DArray(T,0):Z.setTexture2D(T,0),w.unbindTexture()},this.resetState=function(){D=0,U=0,V=null,w.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}};var Lv=(function(){var a="b9H79Tebbbe9ok9Geueu9Geub9Gbb9Gruuuuuuueu9Gvuuuuueu9Gduueu9Gluuuueu9Gvuuuuub9Gouuuuuub9Gluuuub9GiuuueuiE8AdilveoveovrrwrrrDDoDrbqqbelve9Weiiviebeoweuecj:Gdkr:PlCo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9mW4W2be8A9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWVbd8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9c9V919U9KbiE9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949wWV79P9V9UblY9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWVbv8E9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWV9c9V919U9Kbo8A9TW79O9V9Wt9FW9U9J9V9KW69U9KW949wWV79P9V9UbrE9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JWbwa9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JW9c9V919U9KbDL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9p9JtbqK9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9r919HtbkL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVT949WbxY9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVJ9V29VVbmE9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OWbza9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OW9ttV9P9WbHa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbOK9TW79O9V9Wt9F79W9Ht9P9H29t9VVt9sW9T9H9WbAl79IV9RbXDwebcekdKYq:8f8Adbk;wadhud9:8Jjjjjbc;qw9Rgr8KjjjjbcbhwdnaeTmbabcbyd;i:I:cjbaoaocb9iEgDc:GeV86bbarc;adfcbcjdz:xjjjb8AdnaiTmbarc;adfadalz:wjjjb8Akarc;abfalfcbcbcjdal9RalcFe0Ez:xjjjb8Aarc;abfarc;adfalz:wjjjb8Aar9cb83iUar9cb83i8War9cb83iyar9cb83iaar9cb83iKar9cb83izar9cb83iwar9cb83ibcj;abal9Uc;WFbGcjdalca0Ehqdnaicd6mbavcd9imbaDTmbadcefhkaqci2gxal2hmarc;alfclfhParc;qlfceVhsarc;qofclVhzcbhHincdhOcbhAdnavci6mbar9cb83i;Ooar9cb83i;Goar9cb83i;yoar9cb83i;qoadaHfgoybbhCcbhXincbhwcbhQdninaoalfhLaoybbgKaC7aQVhQawcP0meaLhoaKhCawcefgwaXfai6mbkkcbhCarc;qofhwincwhYcwh8AdnaQaC93gocFeGgEcs0mbclh8AaEci0mbcdcbaEEh8Akdnaocw4cFeGgEcs0mbclhYaEci0mbcdcbaEEhYkaYa8AfhEawydbh3cwhYcwh8Adnaocz4cFeGg5cs0mbclh8Aa5ci0mbcdcba5Eh8AkaEa3fhEdnaocFFFFb0mbclhYaocFFF8F0mbcbcdaocjjjw6EhYkawaEa8AfaYfBdbawclfhwaCcefgCcw9hmbkaLhoaKhCaXczfgXai6mbkcbhocehwazhQinawaoaQydbarc;qofaocdtfydb6EhoaQclfhQawcefgwcw9hmbkaoclthAcihOkcbhEarc;qlfcbcjdz:xjjjb8AarcbBd;ilar9cb83i;aladh8Eaqh8Fakh3inarc;qlfadaEaEcb9h9Ral2falz:wjjjb8Aaia8Faia8F6EhadnaqaiaE9RaEaqfai6EgKcsfc9WGgoaK9nmbarc;qofaKfcbaoaK9Rz:xjjjb8AkadaEal2fhhcbhginagaAVcl4hXarc;alfagcdtfh8JaHh8Kcbh8Lina8LaHfhwdndndndndndndnagPlbedibkaKTmvahawfhoarc;qlfawfRbbhQarc;qofhwaahCinawaoRbbgYaQ9RgQcetaQcKtc8F91786bbawcefhwaoalfhoaYhQaEaCcufgC9hmbxvkkaKTmla8Kc9:Ghoa8LcitcwGh8Aarc;qlfawceVfRbbcwtarc;qlfawc9:GfRbbVhQarc;qofhwaahCinawa3aofRbbcwta8EaofRbbVgYaQ9RgQcetaQcztc8F917cFFiGa8A486bbaoalfhoawcefhwaYhQaEaCcufgC9hmbxlkkasa8Kc98GgQfhoa3aQfhYarc;qlfawc98GgQfRbbhCcwhwinaoRbbawtaCVhCaocefhoawcwfgwca9hmbxdkkaKTmdxekaKTmea8Lcith5ahaQfh8AcbhLina8ARbbhQcwhoaYhwinawRbbaotaQVhQawcefhwaocwfgoca9hmbkarc;qofaLfaQaC7aX93a5486bbaYalfhYa8Aalfh8AaQhCaLcefgLaK9hmbkka8Jydbh8AcbhLarc;qofhoincdhQcbhwinaQaoawfRbbcb9hfhQawcefgwcz9hmbkclhCcbhwinaCaoawfRbbcd0fhCawcefgwcz9hmbkcwhYcbhwinaYaoawfRbbcP0fhYawcefgwcz9hmbkaQaCaQaC6EgwaYawaY6Egwczawcz6Ea8Afh8AaoczfhoaLczfgLaK6mbka8Ja8ABdbka8Kcefh8Ka8Lcefg8Lcl9hmbkagcefggaO9hmbka8Eamfh8Ea8Faxfh8Fa3amfh3aEaxfgEai6mbkcbhocehwaPhQinawaoaQydbarc;alfaocdtfydb6EhoaQclfhQaOawcefgw9hmbkaraHcd4faAcdVaoaocdSE86bbaHclfgHal6mbkkabaefhgabcefhoalcd4g8McbaDEhkadcefh8Narc;abfceVhecbhmdndninaiam9nmearc;qofcbcjdz:xjjjb8Aagao9Rak6mdadamal2gwfhxcbhHa8Nawfhzaocbakz:xjjjbg8Fakfh3aqaiam9Ramaqfai6Egscsfgocl4cifcd4hOaoc9WGg8JThPindndndndndndndndndndnaDTmbaraHcd4fRbbgQciGPlbedlbkasTmdaxaHfhoarc;abfaHfRbbhQarc;qofhwashCinawaoRbbgYaQ9RgQcetaQcKtc8F91786bbawcefhwaoalfhoaYhQaCcufgCmbxikkasTmiaHcitcwGh8Aarc;abfaHceVfRbbcwtarc;abfaHc9:GgofRbbVhQaxaofhoarc;qofhwashCinawao8VbbgYaQ9RgQcetaQcztc8F917cFFiGa8A486bbawcefhwaoalfhoaYhQaCcufgCmbxikkaeaHc98Gg8Afhoaza8AfhYarc;abfa8AfRbbhCcwhwinaoRbbawtaCVhCaocefhoawcwfgwca9hmbkasTmdaQcl4hKaHcitcKGhEaxa8Afh8AcbhLina8ARbbhQcwhoaYhwinawRbbaotaQVhQawcefhwaocwfgoca9hmbkarc;qofaLfaQaC7aK93aE486bbaYalfhYa8Aalfh8AaQhCaLcefgLas9hmbkkaDmbcbhoxlka8JTmbcbhodninarc;qofaofgwcwf8Pibaw8Pib:e9qTmeaoczfgoa8J9pmdxbkkdnavmbcehoxikcbh8AaOhLaOhKinarc;qofa8Afgocwf8Pibhyao8Pibh8PcdhQcbhwinaQaoawfRbbcb9hfhQawcefgwcz9hmbkclhCcbhwinaCaoawfRbbcd0fhCawcefgwcz9hmbkcwhYcbhwinaYaoawfRbbcP0fhYawcefgwcz9hmbkaQaCaQaC6EgoaYaoaY6Egoczaocz6EaKfhKaocucbaya8P:e9cb9sEgwaoaw6EaLfhLa8Aczfg8Aa8J9pmdxbkka8FaHcd4fgoaoRbbcdaHcetcoGtV86bbxikdnaLas6mbaKas6mba8FaHcd4fgoaoRbbciaHcetcoGtV86bbaga39Ras6mra3arc;qofasz:wjjjbasfh3xikaLaK9phoka8FaHcd4fgwawRbbaoaHcetcoGtV86bbkaga39RaO6mla3cbaOz:xjjjbgaaOfhKdndna8JmbaPhoxekdnagaK9RcK9pmbaPhoxekaocdtc:q:G:cjbfcj:G:cjbaDEg3ydxghcetc;:FFFeGhAcuhEcuahtcu7cFeGh8Ecbh8Karc;qofhQinarc;qofa8KfhXczh8AdndndnahPDbeeeeeeedekcucbaXcwf8PibaX8Pib:e9cb9sEh8AxekcbhoaAh8Aina8Aa8EaQaofRbb9nfh8Aaocefgocz9hmbkkcih5cbhYinczhwdndndna3aYcdtfydbgLPDbeeeeeeedekcucbaXcwf8PibaX8Pib:e9cb9sEhwxekaLcetc;:FFFeGhwcuaLtcu7cFeGhCcbhoinawaCaQaofRbb9nfhwaocefgocz9hmbkkdndnawa8A6mbaLaE9hmeawa8A9hmea3a5cdtfydbcwSmekaYh5awh8AkaYcefgYci9hmbkaaa8Kco4fgoaoRbba5a8Kci4coGtV86bbdndndna3a5cdtfydbgEPDdbbbbbbbebkdncwaE9Tg5TmbcuaEtcu7hwdndnaEceSmbcbh8LaQhXinaXhoa5hYcbhCinaoRbbg8AawcFeGgLa8AaL6EaCaEtVhCaocefhoaYcufgYmbkaKaC86bbaXa5fhXaKcefhKa8La5fg8Lcz6mbxdkkcbh8LaQhXinaXhoa5hYcbhCinaoRbbg8AawcFeGgLa8AaL6EaCcetVhCaocefhoaYcufgYmbkaKaC:T9cFe:d9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:9ca188bbaXa5fhXaKcefhKa8La5fg8Lcz6mbkkcbhoinaKaQaofRbbgC86bbaKaCawcFeG9pfhKaocefgocz9hmbxikkdnaEceSmbinaKcb86bbaKcefhKxbkkinaKcb86bbaKcefhKxbkkaKaX8Pbw83bwaKaX8Pbb83bbaKczfhKka8Kczfg8Ka8J9pgomeaQczfhQagaK9RcK9pmbkkaoTmlaKh3aKTmlkaHcefgHal9hmbkarc;abfaxascufal2falz:wjjjb8Aasamfhma3hoa3mbkcbhwxdkdnagao9RakalfgwcKcaaDEgQawaQ0EgC9pmbcbhwxdkdnawaQ9pmbaocbaCaw9Rgwz:xjjjbawfhokaoarc;adfalz:wjjjbalfhodnaDTmbaoara8Mz:wjjjba8Mfhokaoab9Rhwxekcbhwkarc;qwf8Kjjjjbawk5babaeadaialcdcbyd;i:I:cjbz:bjjjbk9reduaecd4gdaefgicaaica0Eabcj;abae9Uc;WFbGcjdaeca0Egifcufai9Uae2aiadfaicl4cifcd4f2fcefkmbcbabBd;i:I:cjbk;HPeLu8Jjjjjbc;ae9Rgl8Kjjjjbcbhvdnaeaici9UgocHf6mbabcbyd;m:I:cjbgrc;GeV86bbalc;abfcFecjez:xjjjb8Aal9cu83iUal9cu83i8Wal9cu83iyal9cu83iaal9cu83iKal9cu83izal9cu83iwal9cu83ibabaefc9WfhwabcefgDaofhednaiTmbcmcsarcb9kgqEhkcbhxcbhmcbhPcbhscbhzindnaeaw9nmbcbhvxikazcufhvadaPcdtfgHydbhOaHcwfydbhAaHclfydbhCcbhXdndndninalc;abfavcsGcitfgoydlhQdndndnaoydbgoaO9hmbaQaCSmekdnaoaC9hmbaQaA9hmbaXcefhXxekaoaA9hmeaQaO9hmeaXcdfhXkaXc870mdascufhvaHaXcdtgAcxGgoyd:4:G:cjbcdtfydbhQaHaoyd:0:G:cjbcdtfydbhCaHaoyd:W:G:cjbcdtfydbhOcbhodnindnalavcsGcdtfydbaQ9hmbaohXxdkcuhXavcufhvaocefgocz9hmbkkaxaQaxSgvaXce9iaXak9oVgoGfhxdndndncbcsavEaXaoEgvcs9hmbarce9imbaQaQamaQcefamSgvEgmcefSmecmcsavEhvkaDavaAc;WeGV86bbavcs9hmeaQam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaQhmxvkcPhvaDaAcPV86bbaQhmkavTmiavak9omicdhocehXazhAxlkavcufhvaXclfgXc;ab9hmbkkdnaHcecdcbaAaxSEaCaxSEcdtgvyd:W:G:cjbcdtfydbgOTaHavyd:0:G:cjbcdtfydbgCceSGaHavyd:4:G:cjbcdtfydbgQcdSGaxcb9hGaqGgLce9hmbal9cu83iUal9cu83i8Wal9cu83iyal9cu83iaal9cu83iKal9cu83izal9cu83iwal9cu83ibcbhxkcbhXascufgvhodnindnalaocsGcdtfydbaC9hmbaXhAxdkcuhAaocufhoaXcefgXcz9hmbkkcbhodnindnalavcsGcdtfydbaQ9hmbaohXxdkcuhXavcufhvaocefgocz9hmbkkaxaOaxSgKfhHdndnaAcm0mbaAcefhAxekcbcsaCaHSgvEhAaHavfhHkdndnaXcm0mbaXcefhXxekcbcsaQaHSgvEhXaHavfhHkc9:cuaKEhYcbhvaXaAcltVg8AcFeGhodndndninavc;q:G:cjbfRbbaoSmeavcefgvcz9hmbxdkkaLaOax9havcm0VVmbaDavc;WeV86bbxekaDaY86bbaea8A86bbaecefhekdnaKmbaOam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaOhmkdnaAcs9hmbaCam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaChmkdnaXcs9hmbaQam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaQhmkalascdtfaOBdbascefcsGhvdndnaAPzbeeeeeeeeeeeeeebekalavcdtfaCBdbascdfcsGhvkdndnaXPzbeeeeeeeeeeeeeebekalavcdtfaQBdbavcefcsGhvkcihoalc;abfazcitfgXaOBdlaXaCBdbazcefcsGhAcdhXavhsaHhxxekcdhoalascdtfaQBdbcehXascefcsGhsazhAkalc;abfaAcitfgvaCBdlavaQBdbalc;abfazaXfcsGcitfgvaQBdlavaOBdbaDcefhDazaofcsGhzaPcifgPai6mbkkdnaeaw9nmbcbhvxekcbhvinaeavfavc;q:G:cjbfRbb86bbavcefgvcz9hmbkaeab9Ravfhvkalc;aef8KjjjjbavkZeeucbhddninadcefgdc8F0meaeceadt0mbkkadcrfcFeGcr9Uci2cdfabci9U2cHfkmbcbabBd;m:I:cjbk:zderu8Jjjjjbcz9Rhlcbhvdnaeaicvf6mbabcbRb;m:I:cjbc;qeV86bbal9cb83iwabcefhvabaefc98fhodnaiTmbcbhecbhrcbhwindnavao6mbcbskadawcdtfydbgDalcwfaraDae9Rgeaec8F91ge7ae9Rc507grcdtfgqydb9Rgec8E91c9:Gaecdt7arVheinavcbcjeaecje6EaecFbGV86bbavcefhvaecr4gembkaqaDBdbaDheawcefgwai9hmbkkdnavao9nmbcbskavcbBbbavab9RclfhvkavkBeeucbhddninadcefgdc8F0meaeceadt0mbkkabadcwfcFeGcr9U2cvfk:dvli99dui99ludnaeTmbcuadcetcuftcu7:Zhvdndncuaicuftcu7:ZgoJbbbZMgr:lJbbb9p9DTmbar:Ohwxekcjjjj94hwkcbhicbhDinalclfIdbgrJbbbbJbbjZalIdbgq:lar:lMalcwfIdbgk:lMgr:varJbbbb9BEgrNhxaqarNhralcxfIdbhqdndnakJbbbb9GTmbaxhkxekJbbjZar:l:tgkak:maxJbbbb9GEhkJbbjZax:l:tgxax:marJbbbb9GEhrkdndnaqJbbj:;aqJbbj:;9GEgxJbbjZaxJbbjZ9FEavNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohmxekcjjjj94hmkdndnakJbbj:;akJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;akJbbbb9GEMgq:lJbbb9p9DTmbaq:OhPxekcjjjj94hPkdndnarJbbj:;arJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;arJbbbb9GEMgr:lJbbb9p9DTmbar:Ohsxekcjjjj94hskdndnadcl9hmbabaDfgzas86bbazcifam86bbazcdfaw86bbazcefaP86bbxekabaifgzas87ebazcofam87ebazclfaw87ebazcdfaP87ebkaicwfhiaDclfhDalczfhlaecufgembkkk;hlld99eud99eudnaeTmbdndncuaicuftcu7:ZgvJbbbZMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikaic;8FiGhrinabcofcicdalclfIdb:lalIdb:l9EgialcwfIdb:lalaicdtfIdb:l9EEgialcxfIdb:lalaicdtfIdb:l9EEgiarV87ebdndnJbbj:;JbbjZalaicdtfIdbJbbbb9DEgoalaicd7cdtfIdbJ;Zl:1ZNNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabcdfaq87ebdndnalaicefciGcdtfIdbJ;Zl:1ZNaoNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabaq87ebdndnaoalaicufciGcdtfIdbJ;Zl:1ZNNgoJbbj:;aoJbbj:;9GEgwJbbjZawJbbjZ9FEavNJbbbZJbbb:;aoJbbbb9GEMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikabclfai87ebabcwfhbalczfhlaecufgembkkk;Pviwue99eu8Jjjjjbcjd9Rgo8Kjjjjbadcd4hrdndndnavcd9hmbarTmbaohdarhwinadc:CuBdbadclfhdawcufgwmbkaeTmdarcdthDalhqcbhkinaohdaqhwarhxinadadydbgmcbawIdbgP:8cL4cFeGc:cufaPJbbbb9BEgsamas9kEBdbawclfhwadclfhdaxcufgxmbkaqaDfhqakcefgkae9hmbxdkkaeTmekarcdthqavce9hhDcbhkindndndnaDmbarTmdc:CuhwalhdarhxinawcbadIdbgP:8cL4cFeGc:cufaPJbbbb9BEgmawam9kEhwadclfhdaxcufgxmbxdkkdndndndnavPleddbdkarTmlaohdalhwarhxinadcbcbawIdbgP:8cL4cFeGgmc:cufgsasam0EaPJbbbb9BEBdbadclfhdawclfhwaxcufgxmbxikkarTmicbhdarhwinaoadfcbaladfIdbgP:8cL4cFeGgxc8Aaxc8A0Ec:cufaPJbbbb9BEBdbadclfhdawcufgwmbxdkkarTmdkc:CuhwkcbhdarhminawhxdnavceSmbaoadfydbhxkdndnaladfIdbgPcjjj;8iaxai9RcefgxcLt9R::NJbbbZJbbb:;aPJbbbb9GEMgP:lJbbb9p9DTmbaP:Ohsxekcjjjj94hskabadfascFFFrGaxcKtVBdbadclfhdamcufgmmbkkabaqfhbalaqfhlakcefgkae9hmbkkaocjdf8Kjjjjbk:Olveue99iue99iudnaeTmbceaicufthvcuaitcu7:Zhocbhradcl9hhwcbhDindndnalcwfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohixekcjjjj94hikdndnalIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkadai9Rcd9TgkaifhidndnalclfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkadai9Rcd9ThddndnalcxfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohxxekcjjjj94hxkadaifhiaxce91avVhxdndnawmbabaDfgmai86bbamcifax86bbamcdfad86bbamcefak86bbxekabarfgmai87ebamcofax87ebamclfad87ebamcdfak87ebkarcwfhraDclfhDalczfhlaecufgembkkk;mqdQui998Jjjjjbc:qd9Rgv8Kjjjjbavc:Sefcbc;Kbz:xjjjb8AdnadTmbaiTmbdndnabaeSmbaehoxekavcuadcdtgradcFFFFi0Ecbyd;q:I:cjbHjjjjbbgoBd:SeavceBd:mdaoaearz:wjjjb8AkavcbBd:Oeav9cb83i:Geavc:Gefaoadaiavc:Sefz:pjjjbavyd:Gehwadci9UgDcbyd;q:I:cjbHjjjjbbheavc:Sefavyd:mdgqcdtfaeBdbavaqcefgrBd:mdaecbaDz:xjjjbhkavc:SefarcdtfcuaicdtaicFFFFi0Ecbyd;q:I:cjbHjjjjbbgxBdbavaqcdfgmBd:mdalc;ebfhPawheaxhrinaralIdbaPaeydbgscwascw6EcdtfIdbMUdbaeclfhearclfhraicufgimbkavc:SefamcdtfcuaDcdtadcFFFF970Ecbyd;q:I:cjbHjjjjbbgmBdbdnadci6mbaoheamhraDhiinaraxaeydbcdtfIdbaxaeclfydbcdtfIdbMaxaecwfydbcdtfIdbMUdbaecxfhearclfhraicufgimbkkaqcifhzalc;ebfhHavc;qbfhOavheavyd:KehAavyd:OehCcbhscbhrcbhXcehQinaehLaoarcx2fgKydbhPaKclfydbhdabaXcx2fgecwfaKcwfydbgYBdbaeclfadBdbaeaPBdbakarfce86bbaOaYBdwaOadBdlaOaPBdbamarcdtfcbBdbcih8AdnasTmbaLhiinaOa8AcdtfaiydbgeBdba8AaeaY9haeaP9haead9hGGfh8AaiclfhiascufgsmbkkaXcefhXcbhsinaCaAaKascdtfydbcdtgifydbcdtfgYheawaifgdydbgPhidnaPTmbdninaeydbarSmeaeclfheaicufgiTmdxbkkaeaYaPcdtfc98fydbBdbadadydbcufBdbkascefgsci9hmbkdndndna8ATmbcuhrJbbbbhEcbhdavyd:KehYavyd:OehKindnawaOadcdtfydbcdtgsfydbgeTmbaxasfgiIdbh3aialcuadadcs0EcdtfclfIdbaHaecwaecw6EcdtfIdbMg5Udba5a3:th5aecdthiaKaYasfydbcdtfheinamaeydbgscdtfgPa5aPIdbMg3Udba3aEaEa39DgPEhEasaraPEhraeclfheaic98fgimbkkadcefgda8A9hmbkarcu9hmekaQaD9pmeindnakaQfRbbmbaQhrxdkaDaQcefgQ9hmbxdkka8Acza8Acz6EhsaOheaLhOarcu9hmekkazTmbaqcdtavc:Seffcwfheinaeydbcbyd;u:I:cjbH:bjjjbbaec98fheazcufgzmbkkavc:qdf8Kjjjjbk:0leoucuaicdtgvaicFFFFi0Egocbyd;q:I:cjbHjjjjbbhralalyd9GgwcdtfarBdbalawcefBd9GabarBdbaocbyd;q:I:cjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdlcuadcdtadcFFFFi0Ecbyd;q:I:cjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdwabydbcbavz:xjjjb8AabydbhraehladhvinaralydbcdtfgoaoydbcefBdbalclfhlavcufgvmbkcbhvabydlglhoarhwaihDinaoavBdbaoclfhoawydbavfhvawclfhwaDcufgDmbkadci9Uhqdnadcd9nmbabydwhocbhvinaecwfydbhwaeclfydbhDalaeydbcdtfgbabydbgbcefBdbaoabcdtfavBdbalaDcdtfgDaDydbgDcefBdbaoaDcdtfavBdbalawcdtfgwawydbgwcefBdbaoawcdtfavBdbaecxfheaqavcefgv9hmbkkinalalydbarydb9RBdbarclfhralclfhlaicufgimbkkQbabaeadaic;G:G:cjbz:ojjjbkQbabaeadaic;i:H:cjbz:ojjjbk9DeeuabcFeaicdtz:xjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk:3vioud9:du8Jjjjjbc;Wa9Rgl8Kjjjjbcbhvalcxfcbc;Kbz:xjjjb8AalcuadcitgoadcFFFFe0Ecbyd;q:I:cjbHjjjjbbgrBdxalceBd2araeadaicezNjjjbalcuaoadcjjjjoGEcbyd;q:I:cjbHjjjjbbgwBdzadcdthednadTmbabhiinaiavBdbaiclfhiadavcefgv9hmbkkawaefhDalabBdwalawBdl9cbhqindnadTmbaq9cq9:hkarhvaDhiadheinaiav8Pibak1:NcFrG87ebavcwfhvaicdfhiaecufgembkkalclfaq:NceGcdtfydbhxalclfaq9ce98gq:NceGcdtfydbhmalc;Wbfcbcjaz:xjjjb8AaDhvadhidnadTmbinalc;Wbfav8VebcdtfgeaeydbcefBdbavcdfhvaicufgimbkkcbhvcbhiinalc;WbfavfgeydbhoaeaiBdbaoaifhiavclfgvcja9hmbkadhvdndnadTmbinalc;WbfaDamydbgicetf8VebcdtfgeaeydbgecefBdbaxaecdtfaiBdbamclfhmavcufgvmbkaq9cv9smdcbhvinabawydbcdtfavBdbawclfhwadavcefgv9hmbxdkkaq9cv9smekkcwhvcbhiinalcxfavfc98fydbcbyd;u:I:cjbH:bjjjbbaiceGheclhvcehiaeTmbkalc;Waf8Kjjjjbk:Awliuo99iud9:cbhv8Jjjjjbca9Rgocbyd:4:I:cjbBdKaocb8Pd:W:I:cjb83izaocbyd;e:I:cjbBdwaocb8Pd:8:I:cjb83ibaicd4hrdndnadmbJFFuFhwJFFuuhDJFFuuhqJFFuFhkJFFuuhxJFFuFhmxekarcdthPaehsincbhiinaoczfaifgzasaifIdbgwazIdbgDaDaw9EEUdbaoaifgzawazIdbgDaDaw9DEUdbaiclfgicx9hmbkasaPfhsavcefgvad9hmbkaoIdKhDaoIdwhwaoIdChqaoIdlhkaoIdzhxaoIdbhmkdnadTmbJbbbbJbFu9hJbbbbamax:tgmamJbbbb9DEgmakaq:tgkakam9DEgkawaD:tgwawak9DEgw:vawJbbbb9BEhwdnalmbarcdthoindndnaeclfIdbaq:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:S9cC:ghHdndnaeIdbax:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikaHai:S:ehHdndnaecwfIdbaD:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabaHai:T9cy:g:e83ibaeaofheabcwfhbadcufgdmbxdkkarcdthoindndnaeIdbax:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cv9:9c;j:KM;j:KM;j:Kd:dhOdndnaeclfIdbaq:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cq9:9cM;j:KM;j:KM;jl:daO:ehOdndnaecwfIdbaD:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabaOai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cC9:9c:KM;j:KM;j:KMD:d:e83ibaeaofheabcwfhbadcufgdmbkkk9teiucbcbyd;y:I:cjbgeabcifc98GfgbBd;y:I:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;y:I:cjbgeabcrfc94GfgbBd;y:I:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;y:I:cjbge9Rcifc98GaefgbBd;y:I:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk;Sddbcj:Gdk;idbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbbbbbbbbbbbbbbbbebbbdbbbbbbbebbbbbbbbbbbbbbbb4:h9w9N94:P:gW:j9O:ye9Pbbbbbb:l29hZ;69:9kZ;N;76Z;rg97Z;z;o9xZ8J;B85Z;:;u9yZ;b;k9HZ:2;Z9DZ9e:l9mZ59A8KZ:r;T3Z:A:zYZ79OHZ;j4::8::Y:D9V8:bbbb9s:49:Z8R:hBZ9M9M;M8:L;z;o8:;8:PG89q;x:J878R:hQ8::M:B;e87bbbbbbjZbbjZbbjZ:E;V;N8::Y:DsZ9i;H;68:xd;R8:;h0838:;W:NoZbbbb:WV9O8:uf888:9i;H;68:9c9G;L89;n;m9m89;D8Ko8:bbbbf:8tZ9m836ZS:2AZL;zPZZ818EZ9e:lxZ;U98F8:819E;68:FFuuFFuuFFuuFFuFFFuFFFuFbc;i:IdkCebbbebbbebbbdbbb9G:rbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(i(a),{}).then(function(u){t=u.instance,t.exports.__wasm_call_ctors(),t.exports.meshopt_encodeVertexVersion(1),t.exports.meshopt_encodeIndexVersion(1)});function i(u){for(var g=new Uint8Array(u.length),x=0;x<u.length;++x){var b=u.charCodeAt(x);g[x]=b>96?b-97:b>64?b-39:b+4}for(var d=0,x=0;x<u.length;++x)g[d++]=g[x]<60?e[g[x]]:(g[x]-60)*64+g[++x];return g.buffer.slice(0,d)}function s(u){if(!u)throw new Error("Assertion failed")}function r(u){return new Uint8Array(u.buffer,u.byteOffset,u.byteLength)}function o(u,g,x,b){var d=t.exports.sbrk,m=d(g.length*4),M=d(x*4),v=new Uint8Array(t.exports.memory.buffer),S=r(g);v.set(S,m),b&&b(m,m,g.length,x);var _=u(M,m,g.length,x);v=new Uint8Array(t.exports.memory.buffer);var E=new Uint32Array(x);new Uint8Array(E.buffer).set(v.subarray(M,M+x*4)),S.set(v.subarray(m,m+g.length*4)),d(m-d(0));for(var y=0;y<g.length;++y)g[y]=E[g[y]];return[E,_]}function c(u,g,x,b){var d=t.exports.sbrk,m=d(x*4),M=d(x*b),v=new Uint8Array(t.exports.memory.buffer);v.set(r(g),M),u(m,M,x,b),v=new Uint8Array(t.exports.memory.buffer);var S=new Uint32Array(x);return new Uint8Array(S.buffer).set(v.subarray(m,m+x*4)),d(m-d(0)),S}function l(u,g,x,b,d,m,M){var v=t.exports.sbrk,S=v(g),_=v(b*d),E=new Uint8Array(t.exports.memory.buffer);E.set(r(x),_);var y=u(S,g,_,b,d,m,M),A=new Uint8Array(y);return A.set(E.subarray(S,S+y)),v(S-v(0)),A}function f(u){for(var g=0,x=0;x<u.length;++x){var b=u[x];g=g<b?b:g}return g}function p(u,g){if(s(g==2||g==4),g==4)return new Uint32Array(u.buffer,u.byteOffset,u.byteLength/4);var x=new Uint16Array(u.buffer,u.byteOffset,u.byteLength/2);return new Uint32Array(x)}function h(u,g,x,b,d,m,M){var v=t.exports.sbrk,S=v(x*b),_=v(x*m),E=new Uint8Array(t.exports.memory.buffer);E.set(r(g),_),u(S,x,b,d,_,M);var y=new Uint8Array(x*b);return y.set(E.subarray(S,S+x*b)),v(S-v(0)),y}return{ready:n,supported:!0,reorderMesh:function(u,g,x){s(u instanceof Uint32Array||u instanceof Int32Array),s(!g||u.length%3==0);var b=g?x?t.exports.meshopt_optimizeVertexCacheStrip:t.exports.meshopt_optimizeVertexCache:void 0;return o(t.exports.meshopt_optimizeVertexFetchRemap,u,f(u)+1,b)},reorderPoints:function(u,g){return s(u instanceof Float32Array),s(u.length%g==0),s(g>=3),c(t.exports.meshopt_spatialSortRemap,u,u.length/g,g*4)},encodeVertexBuffer:function(u,g,x){s(x>0&&x<=256),s(x%4==0);var b=t.exports.meshopt_encodeVertexBufferBound(g,x);return l(t.exports.meshopt_encodeVertexBuffer,b,u,g,x)},encodeVertexBufferLevel:function(u,g,x,b,d){s(x>0&&x<=256),s(x%4==0),s(b>=0&&b<=3),s(d===void 0||d==0||d==1);var m=t.exports.meshopt_encodeVertexBufferBound(g,x);return l(t.exports.meshopt_encodeVertexBufferLevel,m,u,g,x,b,d===void 0?-1:d)},encodeIndexBuffer:function(u,g,x){s(x==2||x==4),s(g%3==0);var b=p(u,x),d=t.exports.meshopt_encodeIndexBufferBound(g,f(b)+1);return l(t.exports.meshopt_encodeIndexBuffer,d,b,g,4)},encodeIndexSequence:function(u,g,x){s(x==2||x==4);var b=p(u,x),d=t.exports.meshopt_encodeIndexSequenceBound(g,f(b)+1);return l(t.exports.meshopt_encodeIndexSequence,d,b,g,4)},encodeGltfBuffer:function(u,g,x,b,d){var m={ATTRIBUTES:this.encodeVertexBufferLevel,TRIANGLES:this.encodeIndexBuffer,INDICES:this.encodeIndexSequence};return s(m[b]),m[b](u,g,x,2,d===void 0?0:d)},encodeFilterOct:function(u,g,x,b){return s(x==4||x==8),s(b>=2&&b<=16),h(t.exports.meshopt_encodeFilterOct,u,g,x,b,16)},encodeFilterQuat:function(u,g,x,b){return s(x==8),s(b>=4&&b<=16),h(t.exports.meshopt_encodeFilterQuat,u,g,x,b,16)},encodeFilterExp:function(u,g,x,b,d){s(x>0&&x%4==0),s(b>=1&&b<=24);var m={Separate:0,SharedVector:1,SharedComponent:2,Clamped:3};return s(!d||d in m),h(t.exports.meshopt_encodeFilterExp,u,g,x,b,x,d?m[d]:1)},encodeFilterColor:function(u,g,x,b){return s(x==4||x==8),s(b>=2&&b<=16),h(t.exports.meshopt_encodeFilterColor,u,g,x,b,16)}}})();var so=(function(){var a="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(a),s,r=WebAssembly.instantiate(i,{}).then(function(d){s=d.instance,s.exports.__wasm_call_ctors()});function o(d){for(var m=new Uint8Array(d.length),M=0;M<d.length;++M){var v=d.charCodeAt(M);m[M]=v>96?v-97:v>64?v-39:v+4}for(var S=0,M=0;M<d.length;++M)m[S++]=m[M]<60?n[m[M]]:(m[M]-60)*64+m[++M];return m.buffer.slice(0,S)}function c(d,m,M,v,S,_,E){var y=d.exports.sbrk,A=v+3&-4,R=y(A*S),k=y(_.length),F=new Uint8Array(d.exports.memory.buffer);F.set(_,k);var P=m(R,v,S,k,_.length);if(P==0&&E&&E(R,A,S),M.set(F.subarray(R,R+v*S)),y(R-y(0)),P!=0)throw new Error("Malformed buffer data: "+P)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},f={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},p=[],h=0;function u(d){var m={object:new Worker(d),pending:0,requests:{}};return m.object.onmessage=function(M){var v=M.data;m.pending-=v.count,m.requests[v.id][v.action](v.value),delete m.requests[v.id]},m}function g(d){for(var m="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+b.name+";"+c.toString()+b.toString(),M=new Blob([m],{type:"text/javascript"}),v=URL.createObjectURL(M),S=p.length;S<d;++S)p[S]=u(v);for(var S=d;S<p.length;++S)p[S].object.postMessage({});p.length=d,URL.revokeObjectURL(v)}function x(d,m,M,v,S){for(var _=p[0],E=1;E<p.length;++E)p[E].pending<_.pending&&(_=p[E]);return new Promise(function(y,A){var R=new Uint8Array(M),k=++h;_.pending+=d,_.requests[k]={resolve:y,reject:A},_.object.postMessage({id:k,count:d,size:m,source:R,mode:v,filter:S},[R.buffer])})}function b(d){var m=d.data;self.ready.then(function(M){if(!m.id)return self.close();try{var v=new Uint8Array(m.count*m.size);c(M,M.exports[m.mode],v,m.count,m.size,m.source,M.exports[m.filter]),self.postMessage({id:m.id,count:m.count,action:"resolve",value:v},[v.buffer])}catch(S){self.postMessage({id:m.id,count:m.count,action:"reject",value:S})}})}return{ready:r,supported:!0,useWorkers:function(d){g(d)},decodeVertexBuffer:function(d,m,M,v,S){c(s,s.exports.meshopt_decodeVertexBuffer,d,m,M,v,s.exports[l[S]])},decodeIndexBuffer:function(d,m,M,v){c(s,s.exports.meshopt_decodeIndexBuffer,d,m,M,v)},decodeIndexSequence:function(d,m,M,v){c(s,s.exports.meshopt_decodeIndexSequence,d,m,M,v)},decodeGltfBuffer:function(d,m,M,v,S,_){c(s,s.exports[f[S]],d,m,M,v,s.exports[l[_]])},decodeGltfBufferAsync:function(d,m,M,v,S){return p.length>0?x(d,m,M,f[v],l[S]):r.then(function(){var _=new Uint8Array(d*m);return c(s,s.exports[f[v]],_,d,m,M,s.exports[l[S]]),_})}}})();var zv=(function(){var a="b9H79Tebbbe:6eO9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999Gluuuueu9Gluuuub9GiuuueuiLQdilvorlwDiqkxmPszbHHbelve9Weiiviebeoweuecj:Gdkr:Bdxo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbxQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bmX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbPa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9Wbs59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9Wbzl79IV9RbHDwebcekdCXq;y;WeQdbk;r:herYue99iuY99Xue9:D998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkdnamcdGTmbalcrfci4cbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd1:H:cjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:tjjjbhQdnadTmbaecufhLcbhKindndnaQabaKcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaXcdtfaABdbaCaXBdbaXhHaXcefhXkaYaHBdbaKcefgKad9hmbkkaQcbyd:m:H:cjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd1:H:cjbHjjjjbbhLasc:Cefasyd;8egecdtfaLBdbasaLBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd1:H:cjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd1:H:cjbHjjjjbbhOasc:Cefasyd;8egHcdtfaOBdbasaHcefBd;8ea3cbyd1:H:cjbHjjjjbbhQasc:Cefasyd;8egHcdtfaQBdbasaHcefBd;8eaOaQaialavazasc:Cefz:djjjbalcbyd1:H:cjbHjjjjbbhYasc:Cefasyd;8egHcdtfaYBdbasaHcefBd;8ea3cbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8ea3cbyd1:H:cjbHjjjjbbhAasc:Cefasyd;8egCcdtfaABdbasaCcefBd;8eaHcFeaez:tjjjbh5aAcFeaez:tjjjbh8EdnalTmbindnaLa8AgAcefg8AcdtfydbgCaLaAcdtgefydbgHSmbaCaH9Rh8FaEaHcitfhaa8Eaefhha5aefhKcbhCindndnaaaCcitfydbgXaA9hmbaKaABdbahaABdbxekdnaLaXcdtggfgeclfydbgHaeydbgeSmbaHae9RhHaEaecitfheinaeydbaASmdaecwfheaHcufgHmbkka8EagfgeaAaXaeydbcuSEBdbaKaXaAaKydbcuSEBdbkaCcefgCa8F9hmbkka8Aal9hmbkaOhHaQhAa5hXa8EhCcbheindndnaeaHydbgK9hmbdnaeaAydbgK9hmbaXydbhKdnaCydbg8Fcu9hmbaKcu9hmbaYaefcb86bbxikdna8FcuSmbaKcuSmbaea8FSmbaOa8FcdtfydbaOaKcdtfydb9hmbaYaefcd86bbxikaYaefhadnaea8FSmbaeaKSmbaace86bbxikaacl86bbxdkdnaeaQaKcdtg8Ffydb9hmbdnaCydbgacuSmbaeaaSmbaXydbggcuSmbaeagSmba8Ea8FfydbghcuSmbahaKSmba5a8Ffydbg8FcuSmba8FaKSmbdnaOaacdtfydbgKaOa8Fcdtfydb9hmbaKaOagcdtfydbg8FSmba8FaOahcdtfydb9hmbaYaefcd86bbxlkaYaefcl86bbxikaYaefcl86bbxdkaYaefcl86bbxekaYaefaYaKfRbb86bbkaHclfhHaAclfhAaXclfhXaCclfhCalaecefge9hmbkdnamcaGTmbcbh8JindndnaYa8Jfg8KRbbg8Lc9:fPibebekdndndnaOa8Jcdtfydbgea8J9hmbdnaqmbcbh8FxdkdnazTmbcbh8Fa8JheinaqazaecdtgefydbfRbbce4a8FVceGh8FaQaefydbgea8J9hmbxikkcbh8Fa8JheinaqaefRbbce4a8FVceGh8FaQaecdtfydbgea8J9hmbxdkkaYaefRbbhexeka8JheindnaLaecdtg8AfgeclfydbgHaeydbgeSmbaHae9RhgaEaecitfhhaOa8AfhacbhKinahaKcitfydbgXhednindnaLaecdtgCfgeclfydbgHaeydbgeSmbaHae9RhHaEaecitfheaaydbhAdninaOaeydbcdtfydbaASmeaecwfheaHcufgHTmdxbkkcbhexdkaQaCfydbgeaX9hmbkceheka8FaeVh8FaKcefgKag9hmbkkaQa8Afydbgea8J9hmbka8Lcia8FceGEheka8Kae86bbka8Jcefg8Jal9hmbkkdnaqTmbdndnazTmbazheaOhHalhAindnaqaeydbfRbbceGTmbaYaHydbfcl86bbkaeclfheaHclfhHaAcufgAmbxdkkaqheaOhHalhAindnaeRbbceGTmbaYaHydbfcl86bbkaecefheaHclfhHaAcufgAmbkkaOhealhAaYhHindnaYaeydbfRbbcl9hmbaHcl86bbkaeclfheaHcefhHaAcufgAmbkkamceGTmbaYhealhHindnaeRbbce9hmbaecl86bbkaecefheaHcufgHmbkkcbh8Mcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbh8Nasc:Cefasyd;8egecdtfa8NBdbasaecefBd;8eascbBd:qeas9cb83i1ea8Naialavazasc1efz:ejjjbhydndnaDmbcbh8PcbhCxekcbhCawhecbhHindnaeIdbJbbbb9ETmbasaCcdtfaHBdbaCcefhCkaeclfheaDaHcefgH9hmbkcuaCal2gecdtaecFFFFi0Ecbyd1:H:cjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealTmbdnaCmbcbhCxekarcd4hgdnazTmbaCcdthhcbh8Fa8Phainaoaza8Fcdtfydbag2cdtfhKasheaahHaChAinaHaKaeydbcdtgXfIdbawaXfIdbNUdbaeclfheaHclfhHaAcufgAmbkaaahfhaa8Fcefg8Fal9hmbxdkkaCcdthhcbh8Fa8Phainaoa8Fag2cdtfhKasheaahHaChAinaHaKaeydbcdtgXfIdbawaXfIdbNUdbaeclfheaHclfhHaAcufgAmbkaaahfhaa8Fcefg8Fal9hmbkkcualc8S2gHalc;D;O;f8U0EgXcbyd1:H:cjbHjjjjbbheasc:Cefasyd;8egAcdtfaeBdbasaAcefBd;8eaecbaHz:tjjjbhIcbh8RcbhgdnaCTmbcbh8MaXcbyd1:H:cjbHjjjjbbhgasc:Cefasyd;8egecdtfagBdbasaecefBd;8eagcbaHz:tjjjb8AcuaCal2gecltgHaecFFFFb0Ecbyd1:H:cjbHjjjjbbh8Rasc:Cefasyd;8egecdtfa8RBdbasaecefBd;8ea8RcbaHz:tjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd1:H:cjbHjjjjbbh8Masc:Cefasyd;8egHcdtfa8MBdbasaHcefBd;8ea8Mcbaez:tjjjb8AkdnadTmbcbhKabhHina8NaHclfydbg8Fcx2fgeIdba8NaHydbgacx2fgAIdbg8S:tgRa8NaHcwfydbghcx2fgXIdlaAIdlg8U:tg8VNaeIdla8U:tg8WaXIdba8S:tg8XN:tg8Ya8YNa8WaXIdwaAIdwg8Z:tg80NaeIdwa8Z:tg8Wa8VN:tg81a81Na8Wa8XNaRa80N:tg80a80NMMg8V:rhBa8Yh8Xa80h8Wa81hRdna8VJbbbb9EgATmba8YaB:vh8Xa80aB:vh8Wa81aB:vhRkaIaOaacdtfydbgXc8S2fgeaRaB:rg8VaRNNg83aeIdbMUdbaea8Wa8Va8WNgUNg85aeIdlMUdlaea8Xa8Va8XNg86Ng87aeIdwMUdwaeaRaUNgUaeIdxMUdxaea86aRNg88aeIdzMUdzaea8Wa86Ng89aeIdCMUdCaeaRa8Va8Xa8ZNaRa8SNa8Ua8WNMM:mg8:Ng86NgRaeIdKMUdKaea8Wa86Ng8WaeId3MUd3aea8Xa86Ng8XaeIdaMUdaaea86a8:Ng86aeId8KMUd8Kaea8VaeIdyMUdyaIaOa8Fcdtfydbg8Fc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdyaIaOahcdtfydbgac8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdydna8MTmbdnaATmba8YaB:vh8Ya80aB:vh80a81aB:vh81ka8MaXcltfgeaBJbbbZNgRa80Ng8VaeIdlMUdlaeaRa8YNg8WaeIdwMUdwaeaRa81Ng8XaeIdbMUdbaeaRa8S:ma81Na8Ua80N:ta8Za8YN:tNgRaeIdxMUdxa8Ma8Fcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxa8Maacltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxkaHcxfhHaKcifgKad6mbkkdnalTmbJq;x8J88J;n;m;m89J:v:;;w8ZamczGEamc;abGEh80cbhHaOhXazhKaIhea8NhAindnaHaXydb9hmbaHh8FdnazTmbaKydbh8Fka80hRdnaqTmbJbbjZa80aqa8FfRbbclGEhRkaecxfg8Fa8FIdbJbbbbMUdbaeczfg8Fa8FIdbJbbbbMUdbaecCfg8Fa8FIdbJbbbbMUdbaeaRaecyfg8FIdbg8YNgRaeIdbMUdbaeclfgaaRaaIdbMUdbaecwfgaaRaaIdbMUdbaecKfgaaaIdbaAIdbg8WaRN:tUdbaAcwfIdbh8Vaec3fgaaaIdbaRaAclfIdbg8XN:tUdbaecafgaaaIdbaRa8VN:tUdbaec8KfgaIdbh81a8Fa8YaRMUdbaaa81aRa8Va8VNa8Wa8WNa8Xa8XNMMNMUdbkaXclfhXaKclfhKaec8SfheaAcxfhAalaHcefgH9hmbkkdnadTmbcbh8Aabhainaba8Acdtfh8FcbhHinaYa8FaHc:G:G:cjbfydbcdtfydbgAfRbbhedndnaYaaaHfydbgXfRbbgKc99fcFeGcpe0mbaec99fcFeGc;:e6mekdnaKcufcFeGce0mba5aXcdtfydbaA9hmekdnaecufcFeGce0mba8EaAcdtfydbaX9hmekJbbacJbbacJbbbZaecFeGceSEaKcFeGceSEhUdna8Na8FaHc:K:G:cjbfydbcdtfydbcx2fgeIdwa8NaXcx2fgKIdwg86:tg8Sa8NaAcx2fghIdwa86:tg8Xa8XNahIdbaKIdbg8U:tg80a80NahIdlaKIdlg8Z:tg8Va8VNMMg81Na8Xa8Sa8XNaeIdba8U:tg83a80Na8VaeIdla8Z:tg85NMMg8WN:tg8Ya8YNa83a81Na80a8WN:tgRaRNa85a81Na8Va8WN:tg8Wa8WNMMgBJbbbb9ETmba8YaB:rgB:vh8Ya8WaB:vh8WaRaB:vhRkaUa81:rNgBa8Ya86NaRa8UNa8Za8WNMM:mg81Ng87a81Nh88a80a85Na8Va83N:tg81a81Na8Va8SNa8Xa85N:tg8Va8VNa8Xa83Na80a8SN:tg8Xa8XNMMg83:rh80a8Ya87Nh85a8Wa87Nh89aRa87Nh87a8WaBa8YNg8SNh8:a8SaRNhZaRaBa8WNgnNhca8Ya8SNh8Ya8WanNh8WaRaBaRNNh8Sdna83Jbbbb9ETmba81a80:vh81a8Xa80:vh8Xa8Va80:vh8VkaIaOaXcdtfydbc8S2fgeaeIdba8Sa8VaUa80:rNgRa8VNNMg80MUdbaea8Wa8XaRa8XNg8SNMg83aeIdlMUdlaea8Ya81aRa81Ng8WNMg8YaeIdwMUdwaeaca8Va8SNMg8SaeIdxMUdxaeaZa8Wa8VNMgUaeIdzMUdzaea8:a8Xa8WNMg8WaeIdCMUdCaea87a8VaRa81a86Na8Va8UNa8Za8XNMMg86:mNgRNMg8VaeIdKMUdKaea89a8XaRNMg8XaeId3MUd3aea85a81aRNMg81aeIdaMUdaaea88a86aRN:tgRaeId8KMUd8KaeaBaeIdyMUdyaIaOaAcdtfydbc8S2fgea80aeIdbMUdbaea83aeIdlMUdlaea8YaeIdwMUdwaea8SaeIdxMUdxaeaUaeIdzMUdzaea8WaeIdCMUdCaea8VaeIdKMUdKaea8XaeId3MUd3aea81aeIdaMUdaaeaRaeId8KMUd8KaeaBaeIdyMUdykaHclfgHcx9hmbkaacxfhaa8Acifg8Aad6mbkaCTmbcbhainJbbbbh80a8Nabaacdtfgeclfydbg8Fcx2fgHIdwa8Naeydbghcx2fgAIdwg8Z:tg8Va8VNaHIdbaAIdbg83:tg8Wa8WNaHIdlaAIdlg85:tg8Xa8XNMMg8Sa8Naecwfydbg8Acx2fgeIdwa8Z:tg8YNa8Va8YNa8WaeIdba83:tg81Na8XaeIdla85:tgBNMMgRa8VN:tJbbbbJbbjZa8Sa8Ya8YNa81a81NaBaBNMMg8UNaRaRN:tg86:va86Jbbbb9BEg86Nh88a8Ua8VNaRa8YN:ta86Nh89a8SaBNaRa8XN:ta86Nh8:a8Ua8XNaRaBN:ta86NhZa8Sa81NaRa8WN:ta86Nhna8Ua8WNaRa81N:ta86Nhca8WaBNa8Xa81N:tgRaRNa8Xa8YNa8VaBN:tgRaRNa8Va81Na8Wa8YN:tgRaRNMM:rJbbbZNhRa8PahaC2g8JcdtfhHa8Pa8AaC2gDcdtfhAa8Pa8FaC2g8KcdtfhXa8Z:mh9ca85:mhJa83:mh9eascjdfheaChKJbbbbhBJbbbbh86Jbbbbh8SJbbbbh8UJbbbbh8ZJbbbbh83Jbbbbh85Jbbbbh87JbbbbhUinaecwfaRa89aXIdbaHIdbg8Y:tg8XNa88aAIdba8Y:tg81NMg8VNUdbaeclfaRaZa8XNa8:a81NMg8WNUdbaeaRaca8XNana81NMg8XNUdbaecxfaRa9ca8VNaJa8WNa8Ya9ea8XNMMMg8YNUdbaRa8Va8WNNa8ZMh8ZaRa8Va8XNNa8UMh8UaRa8Wa8XNNa8SMh8SaRa8Ya8YNNaUMhUaRa8Va8YNNa87Mh87aRa8Wa8YNNa85Mh85aRa8Xa8YNNa83Mh83aRa8Va8VNNa86Mh86aRa8Wa8WNNaBMhBaRa8Xa8XNNa80Mh80aHclfhHaXclfhXaAclfhAaeczfheaKcufgKmbkagahc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Fc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Ac8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdya8Ra8Jcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8Ra8Kcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8RaDcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbkaacifgaad6mbkkcbhAdndnamcwGgTmbJbbbbh8ScbhScbh9hcbh9ixekcbhSa3cbyd1:H:cjbHjjjjbbh9iasc:Cefasyd;8egecdtfa9iBdbasaecefBd;8ecua9ialabadaOz:fjjjbgXcltaXcjjjjiGEcbyd1:H:cjbHjjjjbbh9hasc:Cefasyd;8egecdtfa9hBdbasaecefBd;8ea9haXa9ia8Nalz:gjjjbJFFuuh8SaXTmba9hheaXhHinaeIdbgRa8Sa8SaR9EEh8SaeclfheaHcufgHmbkaXhSkdnalTmbaLclfheaLydbhXaYhHalhKcbhAincbaeydbg8FaX9RaHRbbcpeGEaAfhAaHcefhHaeclfhea8FhXaKcufgKmbkaAce4hAkcuadaA9Rcifg6cx2a6c;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbh9kasc:Cefasyd;8egecdtfa9kBdbasaecefBd;8ecua6cdta6cFFFFi0Ecbyd1:H:cjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ea3cbyd1:H:cjbHjjjjbbh9masc:Cefasyd;8egecdtfa9mBdbasaecefBd;8ealcbyd1:H:cjbHjjjjbbh9nasc:Cefasyd;8egecdtfa9nBdbasaecefBd;8eaxaxNayJbbjZamclGEgZaZN:vh87JbbbbhUdnadak9nmbdna6ci6mbaCclth9oa9kcwfh9pJbbbbh85JbbbbhUinascNefabadalaOz:cjjjbabh8Acbh9qcbh9rinaba9rcdtfhDcbheindnaOa8AaefydbgAcdtghfydbgXaOaDaec:W:G:cjbfydbcdtfydbgHcdtg8JfydbgKSmbaYaHfRbbgacv2aYaAfRbbg8FfRb;a:G:cjbg8La8Fcv2aafg8KRb;a:G:cjbg3VcFeGTmbdnaKaX9nmba8KRb;G:G:cjbcFeGmekdna8FcufcFeGce0mbaaTmba5ahfydbaH9hmekdna8FTmbaacufcFeGce0mba8Ea8JfydbaA9hmeka9ka9qcx2fgXaHaAa3cFeGgKEBdlaXaAaHaKEBdbaXaKa8LGcb9hBdwa9qcefh9qkaeclfgecx9hmbkdna9rcifg9rad9pmba8Acxfh8Aa9qcifa69nmekka9qTmdcbh8KinaIaOa9ka8Kcx2fghydbgKcdtgXfydbg8Ac8S2fgeIdwa8Nahydlg8Fcx2fgHIdwg8WNaeIdzaHIdbg8XNaeIdaMgRaRMMa8WNaeIdlaHIdlg8YNaeIdCa8WNaeId3MgRaRMMa8YNaeIdba8XNaeIdxa8YNaeIdKMgRaRMMa8XNaeId8KMMM:lhRJbbbbJbbjZaeIdyg8V:va8VJbbbb9BEh8VdndnahydwgDmbJFFuuh86xekJbbbbJbbjZaIaOa8Fcdtfydbc8S2fgeIdyg81:va81Jbbbb9BEaeIdwa8NaKcx2fgHIdwg81NaeIdzaHIdbg80NaeIdaMgBaBMMa81NaeIdlaHIdlgBNaeIdCa81NaeId3Mg81a81MMaBNaeIdba80NaeIdxaBNaeIdKMg81a81MMa80NaeId8KMMM:lNh86ka8VaRNhBdnaCTmbagaKc8S2fgAIdwa8WNaAIdza8XNaAIdaMgRaRMMa8WNaAIdla8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8FaC2gacdtfhHa8RaKaC2g8JcltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkdndnaDmbJbbbbh8Vxekaga8Fc8S2fgAIdwa8NaKcx2fgeIdwg8XNaAIdzaeIdbg8YNaAIdaMg8Va8VMMa8XNaAIdlaeIdlg81NaAIdCa8XNaAId3Mg8Va8VMMa81NaAIdba8YNaAIdxa81NaAIdKMg8Va8VMMa8YNaAId8KMMMh8Va8Pa8JcdtfhHa8RaacltfheaAIdyh80aChAinaHIdbg8Wa8Wa80NaecxfIdba8XaecwfIdbNa8YaeIdbNa81aeclfIdbNMMMg8Wa8WM:tNa8VMh8VaHclfhHaeczfheaAcufgAmbka8V:lh8VkaBaR:lMhBa86a8VMh86dndndnaYaKfRbbc9:fPddbekaQaXfydbgXaKSmbaOa8Fcdtfydbh8Jindndna5aXcdtgafydbgecuSmbaOaecdtfydba8JSmekdna8EaafydbgecuSmbaOaecdtfydba8JSmeka8FhekagaXc8S2fgAIdwa8Naecx2fgHIdwg8WNaAIdzaHIdbg8XNaAIdaMgRaRMMa8WNaAIdlaHIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaeaC2cdtfhHa8RaXaC2cltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkaBaR:lMhBaQaafydbgXaK9hmbkkaYa8FfRbbci9hmeaDTmeaQa8FcdtfydbgXa8FSmeindndna5aXcdtgafydbgecuSmbaOaecdtfydba8ASmekdna8EaafydbgecuSmbaOaecdtfydba8ASmekaKhekagaXc8S2fgAIdwa8Naecx2fgHIdwg8WNaAIdzaHIdbg8XNaAIdaMgRaRMMa8WNaAIdlaHIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaeaC2cdtfhHa8RaXaC2cltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbka86aR:lMh86aQaafydbgXa8F9hmbxdkkdna8Ea5a5aXfydba8FSEaQaXfydbgacdtfydbgXcu9hmbaQa8FcdtfydbhXkagaac8S2fgAIdwa8NaXcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaXaC2g8AcdtfhHa8RaaaC2g8JcltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkdndnaDmbJbbbbh8VxekagaXc8S2fgAIdwa8Naacx2fgeIdwg8XNaAIdzaeIdbg8YNaAIdaMg8Va8VMMa8XNaAIdlaeIdlg81NaAIdCa8XNaAId3Mg8Va8VMMa81NaAIdba8YNaAIdxa81NaAIdKMg8Va8VMMa8YNaAId8KMMMh8Va8Pa8JcdtfhHa8Ra8AcltfheaAIdyh80aChAinaHIdbg8Wa8Wa80NaecxfIdba8XaecwfIdbNa8YaeIdbNa81aeclfIdbNMMMg8Wa8WM:tNa8VMh8VaHclfhHaeczfheaAcufgAmbka8V:lh8VkaBaR:lMhBa86a8VMh86kaha86aBa86aB9DgeEUdwahaKa8FaeaDcb9hGgeEBdlaha8FaKaeEBdba8Kcefg8Ka9q9hmbkascjdfcbcj;qbz:tjjjb8Aa9phea9qhHinascjdfaeydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbcefBdbaecxfheaHcufgHmbkcbhecbhHinascjdfaefgAydbhXaAaHBdbaXaHfhHaeclfgecj;qb9hmbkcbhea9phHinascjdfaHydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbgAcefBdba0aAcdtfaeBdbaHcxfhHa9qaecefge9hmbkadak9RgAci9Uh9sdnalTmbcbhea9mhHinaHaeBdbaHclfhHalaecefge9hmbkkcbh9ta9ncbalz:tjjjbh3aAcO9Uh9ua9sce4h9rcbh8Lcbh8Kdnina9ka0a8Kcdtfydbcx2fg8JIdwgRa879Emea8La9s9pmeJFFuuh8Vdna9ra9q9pmba9ka0a9rcdtfydbcx2fIdwJbb;aZNh8VkdnaRa8V9ETmbaRaU9ETmba8La9u0mdkdna3aOa8JydlgDcdtg9vfg8AydbgAfg9wRbba3aOa8Jydbghcdtg9xfydbgefg9yRbbVmbaYahfRbbh9zdndnaLaecdtfgHclfydbgXaHydbgHSmbaXaH9RhXa8NaAcx2fh8Fa8Naecx2fhaaEaHcitfheindna9maeydbcdtfydbgHaASmba9maeclfydbcdtfydbgKaASmbaHaKSmba8NaKcx2fgKIdba8NaHcx2fgHIdbg8W:tgRaaIdlaHIdlg8X:tg80NaKIdla8X:tg8VaaIdba8W:tgBN:tg8YaRa8FIdla8X:tg86Na8Va8FIdba8W:tg8UN:tg8XNa8VaaIdwaHIdwg81:tg8ZNaKIdwa81:tg8Wa80N:tg80a8Va8FIdwa81:tg83Na8Wa86N:tg8VNa8WaBNaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmikaecwfheaXcufgXmbkkdndndndna9zc9:fPdebdkahheina8AydbhAdndna5aecdtgHfydbgecuSmbaOaecdtfydbaASmekdna8EaHfydbgecuSmbaOaecdtfydbaASmekaDheka9maHfaeBdbaQaHfydbgeah9hmbxikkdna8Ea5a5a9xfydbaDSEaQa9xfydbghcdtfydbgecu9hmbaQa9vfydbheka9ma9xfaDBdbaehDka9mahcdtfaDBdbka9yce86bba9wce86bba8JIdwgRaUaUaR9DEhUa9tcefh9tcecda9zceSEa8Lfh8Lxeka9rcefh9rka8Kcefg8Ka9q9hmbkka9tTmddnalTmbcbh8Fcbhhindna9mahcdtgefydbgAahSmbaOaAcdtfydbh8AdnahaOaefydb9hg8JmbaIa8Ac8S2fgeaIahc8S2fgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya8MTmba8Ma8Acltfgea8MahcltfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxkaCTmbagaAc8S2fgeagahc8S2gDfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya9oaA2haa8RhHaChXinaHaafgeaHa8FfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8JmbJbbbbJbbjZaIaDfgeIdygR:vaRJbbbb9BEaeIdwa8Na8Acx2fgHIdwgRNaeIdzaHIdbg8VNaeIdaMg8Wa8WMMaRNaeIdlaHIdlg8WNaeIdCaRNaeId3MgRaRMMa8WNaeIdba8VNaeIdxa8WNaeIdKMgRaRMMa8VNaeId8KMMM:lNgRa85a85aR9DEh85ka8Fa9ofh8Fahcefghal9hmbkcbhHa5heindnaeydbgAcuSmbdnaHa9maAcdtgXfydbgA9hmbcuhAa5aXfydbgXcuSmba9maXcdtfydbhAkaeaABdbkaeclfhealaHcefgH9hmbkcbhHa8EheindnaeydbgAcuSmbdnaHa9maAcdtgXfydbgA9hmbcuhAa8EaXfydbgXcuSmba9maXcdtfydbhAkaeaABdbkaeclfhealaHcefgH9hmbkka85aUaCEh85cbhHabhecbhAindnaOa9maeydbcdtfydbg8FcdtfydbgXaOa9maeclfydbcdtfydbgacdtfydbgKSmbaXaOa9maecwfydbcdtfydbg8AcdtfydbghSmbaKahSmbabaHcdtfgXa8FBdbaXcwfa8ABdbaXclfaaBdbaHcifhHkaecxfheaAcifgAad6mbkdndnaTmbaHhdxekdnaHak0mbaHhdxekdna8Sa859FmbaHhdxekJFFuuh8ScbhdabhecbhAindna9ha9iaeydbgXcdtfydbcdtfIdbgRa859ETmbaeclf8Pdbh9AabadcdtfgKaXBdbaKclfa9A83dbaRa8Sa8SaR9EEh8SadcifhdkaecxfheaAcifgAaH6mbkkadak0mbxdkkascNefabadalaOz:cjjjbkdndnadak0mbadhaxekdnaTmbadhaxekdna8Sa879FmbadhaxekcehKina8SJbb;aZNgRa87aRa879DEh8WJbbbbhRdnaSTmba9hheaShHinaeIdbg8VaRa8Va8W9FEaRa8VaR9EEhRaeclfheaHcufgHmbkkJFFuuh8ScbhaabhecbhHindna9ha9iaeydbgAcdtfydbcdtfIdbg8Va8W9ETmbaeclf8Pdbh9AabaacdtfgXaABdbaXclfa9A83dba8Va8Sa8Sa8V9EEh8SaacifhakaecxfheaHcifgHad6mbkdnaKaaad9hVceGmbadhaxdkaRaUaUaR9DEhUaaak9nmecbhKaahda8Sa879FmbkkdnamcjjjjdGTmba9ncbalz:tjjjbh8AdnaaTmbabheaahHina8AaeydbgAfce86bba8AaOaAcdtfydbfce86bbaeclfheaHcufgHmbkkascNefabaaalaOz:cjjjbdndnalTmbcbhXindna8AaXfRbbTmbdnaYaXfRbbgecl0mbceaetcQGmekdnaOaXcdtg8FfydbgeaXSmba8NaXcx2fgHa8Naecx2fgeydwBdwaHae8Pdb83dbxekaIaXc8S2fgKIdygcacJL:3;rUNgRMh87aKIdwg9BaRMh8SaKIdlg9CaRMh8UaKIdbg9DaRMh81aKIdag9EaRa8NaXcx2fg8JIdwg88N:th8ZaKId3g9FaRa8JIdlg89N:th83aKIdKg9Ga8JIdbg8:aRN:th80JbbbbhnaKIdCg9HJbbbbMh85aKIdzg9IJbbbbMhBaKIdxg9JJbbbbMh86dndnaCTmbaXhAinJbbbba87agaAc8S2fgHIdygR:vaRJbbbb9BEhRa8RaAaC2cltfheaHIdaa87Na8ZMh8ZaHId3a87Na83Mh83aHIdKa87Na80Mh80aHIdCa87Na85Mh85aHIdza87NaBMhBaHIdxa87Na86Mh86aHIdwa87Na8SMh8SaHIdla87Na8UMh8UaHIdba87Na81Mh81aChHina8ZaecwfIdbg8VaecxfIdbg8YNaRN:th8Za83aeclfIdbg8Wa8YNaRN:th83a85a8Wa8VNaRN:th85a81aeIdbg8Xa8XNaRN:th81a80a8Xa8YNaRN:th80aBa8Xa8VNaRN:thBa86a8Xa8WNaRN:th86a8Sa8Va8VNaRN:th8Sa8Ua8Wa8WNaRN:th8UaeczfheaHcufgHmbkaQaAcdtfydbgAaX9hmbka8MTmba8MaXcltfgeIdxhxaeIdwh9caeIdlhJaeIdbhRxekJbbbbhxJbbbbh9cJbbbbhJJbbbbhRkaBa81:vg8Wa80Na8Z:ta85aBa86a81:vg8VN:tg8Za8Ua86a8VN:tg8Y:vg8Xa8Va80Na83:tg8UN:th83a9caRa8WN:taJaRa8VN:tg86a8XN:tg85a8SaBa8WN:ta8Za8XN:tgB:vg8S:mh8Za86a8Y:vg9c:mhJdnJbbbbaRaRa81:vg9eN:ta86a9cN:ta85a8SN:tg86:la87J:983:g81NgR9ETmba8Za83NaJa8UNa9ea80Nax:tMMa86:vhnka81:laR9ETmba8Y:laR9ETmbaB:laR9ETmba9e:manNa8W:ma8ZanNa83aB:vMgBNa8V:maJanNa8X:maBNa8Ua8Y:vMMg85Na80:ma81:vMMMh87aLa8FfgeclfydbgHaeydbge9RhhaEaecitfh8FJbbbbhRdnaHaeSgDmbJbbbbhRa8FheahhAina8Naeclfydbcx2fgHIdwa88:tg8Va8VNaHIdba8::tg8Va8VNaHIdla89:tg8Va8VNMMg8Va8Naeydbcx2fgHIdwa88:tg8Wa8WNaHIdba8::tg8Wa8WNaHIdla89:tg8Wa8WNMMg8WaRaRa8W9DEgRaRa8V9DEhRaecwfheaAcufgAmbkaR:rgRaRNhRkaBa88:tg8Va8VNa87a8::tg8Va8VNa85a89:tg8Va8VNMMaR9EmbaKId8KhndnaDmbina8Na8Fclfydbcx2fgeIdba8Na8Fydbcx2fgHIdbg8W:tgRa89aHIdlg8X:tg80NaeIdla8X:tg8Va8:a8W:tg86N:tg8YaRa85a8X:tg8SNa8Va87a8W:tg8UN:tg8XNa8Va88aHIdwg81:tg8ZNaeIdwa81:tg8Wa80N:tg80a8VaBa81:tg83Na8Wa8SN:tg8VNa8Wa86NaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9Fmda8Fcwfh8FahcufghmbkkJbbbbJbbjZac:vacJbbbb9BEgRa9BaBNa9Ia87Na9EMg8Va8VMMaBNa9Ca85Na9HaBNa9FMg8Va8VMMa85Na9Da87Na9Ja85Na9GMg8Va8VMMa87NanMMM:lNaRa9Ba88Na9Ia8:Na9EMg8Va8VMMa88Na9Ca89Na9Ha88Na9FMg8Va8VMMa89Na9Da8:Na9Ja89Na9GMg8Va8VMMa8:NanMMM:lNJbb;aZNJ:983:g81M9Emba8JaBUdwa8Ja85Udla8Ja87UdbkaXcefgXal9hmbkdnaCmbcbhCxdkcbhXindna8AaXfRbbTmbaOaXcdtgefydbaX9hmbaYaXfhhaQaefh8Ja8NaXcx2fhAa8PaXaC2cdtfhDcbhEincuhLdnahRbbci9hmbaXhLa8JydbgeaXSmba8PaEcdtgHfhKaDaHfIdbhRaXhLinaLhHcuhLdnaKaeaC2cdtfIdbaR9CmbaHcuSmbaHhLagaec8S2fIdyagaHc8S2fIdy9ETmbaehLkaQaecdtfydbgeaX9hmbkka8PaEcdtfhKa8RaEcltfh8FaXheinaKaeaC2cdtfJbbbbJbbjZagaeaLaLcuSEgHc8S2fIdygR:vaRJbbbb9BEa8FaHaC2cltfgHIdwaAIdwNaHIdbaAIdbNaHIdlaAIdlNMMaHIdxMNUdbaQaecdtfydbgeaX9hmbkaEcefgEaC9hmbkkaXcefgXal9hmbxdkkaCmbcbhCkaiavaoarawaCala8Na8Pazasayasc1efaYa8Aaqz:hjjjbkdnamcjjjjlGTmbazmbaaTmbabhecbhLinaYaeydbgAfRbbc3thQaecwfgXydbhHcjjjj94hCdna5aAcdtgEfydbaeclfgKydbgOSmbcjjjj94cba8EaOcdtfydbaASEhCkaeaQaCVaAVBdbaYaOfRbbc3th8Fcjjjj94hCcjjjj94hQdna5aOcdtfydbaHSmbcjjjj94cba8EaHcdtfydbaOSEhQkaKa8FaQVaOVBdbaYaHfRbbc3thOdna5aHcdtfydbaASmbcjjjj94cba8EaEfydbaHSEhCkaXaOaCVaHVBdbaecxfheaLcifgLaa6mbkkdnazTmbaaTmbaaheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPaZaU:rNUdbkdnasyd;8egHTmbaHcdtasc:Ceffc98fheinaeydbcbyd:m:H:cjbH:bjjjbbaec98fheaHcufgHmbkkascj;sbf8Kjjjjbaak;Yieouabydlhvabydbclfcbaicdtz:tjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd1:H:cjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:tjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd:m:H:cjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkabclfhbawclfhwaiaDcefgD9hmbkkk;:odvuv998Jjjjjbca9Rgocbyd1:G:cjbBdKaocb8Pdj:G:cjb83izaocbydN:G:cjbBdwaocb8Pd:m:G:cjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:WlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvyd:G:G:cjbcdtfydbcdtfydbhodnalawavfydbcdtfydbgqabaqcdtfgkydbgvSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnaoabaocdtfgkydbgvSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnaxabavfgDydbgvSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhkabhvcbhoindndnaoalydbgq9hmbdnaoavydbgq9hmbavakBdbakcefhkxdkavabaqcdtfydbBdbxekavabaqcdtfydbBdbkalclfhlavclfhvaeaocefgo9hmbkakk;jiilud99euabcbaecltz:tjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakaqakIdlMUdlakaDakIdwMUdwakakIdxJbbjZMUdxaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhkaehrinakcxfgoIdbhDaocbBdbakakIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbakclfgoaDaoIdbNUdbakcwfgoaDaoIdbNUdbakczfhkarcufgrmbkkdnalTmbinavadydbcltfgkaicwfIdbakIdw:tgDaDNaiIdbakIdb:tgDaDNaiclfIdbakIdl:tgDaDNMMgDakIdxgqaqaD9DEUdxadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhkinabakIdbUdbakczfhkabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbclSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbclSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbclSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbclSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:g8Koque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:tjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd1:H:cjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufgOavaO9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkdnas:ZgCaL:taY:Ygwaz:Y:tg8ANak:ZgEaO:Zg3:tNaEaL:tawaP:Y:tg5Na3aC:tNMg8EJbbbb9BmbaCaE:ta5a8Aa3aL:tNNNa8E:vawMhwkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdnawJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhOcdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkcbhOaqcuavcdtgYavcFFFFi0Ecbyd1:H:cjbHjjjjbbgKBdCaqciBd2aqamcbyd1:H:cjbHjjjjbbgzBdKaqclBd2dndndndnalTmbaPcuf:YhwaoTmecbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxikkaKcFeaYz:tjjjb8AcbhPcbhvxdkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaKcFeaYz:tjjjbhravcufhocbhPcbhYindndndnaraiaYcdtgKfydbgAcm4aA7c:v;t;h;Ev2gvcs4av7aoGgHcdtfgXydbgOcuSmbcehvinaiaOcdtgOfydbaASmdaHavfhOavcefhvaraOaoGgHcdtfgXydbgOcu9hmbkkaXaYBdbaPhvaPcefhPxekazaOfydbhvkazaKfavBdbaYcefgYal9hmbkcuaPc8S2gOaPc;D;O;f8U0EhvkcbhXaqavcbyd1:H:cjbHjjjjbbgvBd3aqcvBd2avcbaOz:tjjjbhOdnadTmbaehiinaxaiclfydbgrcx2fgvIdbaxaiydbgocx2fgHIdbg3:tgCaxaicwfydbgYcx2fgAIdlaHIdlg8A:tgwNavIdla8A:tgEaAIdba3:tg8EN:tgLaLNaEaAIdwaHIdwg5:tg8FNavIdwa5:tgEawN:tgwawNaEa8ENaCa8FN:tgCaCNMMg8E:rhEJbbnnJbbjZazaocdtfydbgvazarcdtfydbgASavazaYcdtfydbgrSGgHEh8Fdna8EJbbbb9ETmbaLaE:vhLaCaE:vhCawaE:vhwkaOavc8S2fgvavIdbawa8FaE:rNgEawNNg8FMUdbavaCaEaCNgaNghavIdlMUdlavaLaEaLNg8ENggavIdwMUdwavawaaNgaavIdxMUdxava8EawNg8JavIdzMUdzavaCa8ENg8EavIdCMUdCavawaEaLa5Nawa3Na8AaCNMM:mg8ANg3NgwavIdKMUdKavaCa3NgCavId3MUd3avaLa3NgLavIdaMUdaava3a8ANg3avId8KMUd8KavaEavIdyMUdydnaHmbaOaAc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdyaOarc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdykaicxfhiaXcifgXad6mbkkcbhAaqcuaPcdtgvaPcFFFFi0Egicbyd1:H:cjbHjjjjbbgHBdaaqcoBd2aqaicbyd1:H:cjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:tjjjbhYdnalTmbazhHinJbbbbJbbjZaOaHydbgXc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaYaXcdtgvfgXydbcuSmbaiavfIdbaw9ETmekaXaABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkdndnaPmbJbbbbhwxekJbbbbhwinaiIdbgCawawaC9DEhwaiclfhiaPcufgPmbkaw:rhwkakcd4akfhOcehiinaigvcethiavaO6mbkcbhOaqcuavcdtgiavcFFFFi0Ecbyd1:H:cjbHjjjjbbgHBdyaHcFeaiz:tjjjbhXdnadTmbavcufhrcbhPcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaYavcdtfydbhAdndnaYaOcdtfydbgvaYaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabaPcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavaPBdbaPcefhPkaxcifgxad6mbkaPci2hOkcwhvaDTmekaDawUdbkavcdthvaqcxfc98fhiinaiavfydbcbyd:m:H:cjbH:bjjjbbavc98fgvmbkaqc;Wbf8KjjjjbaOk:3ldrue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkarcualcdtalcFFFFi0EgDcbyd1:H:cjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbhkarcxfaryd2gxcdtfakBdbaraxcefgmBd2akaialavcbcbz:ejjjb8AarcxfamcdtfaDcbyd1:H:cjbHjjjjbbgiBdbaraxcdfgvBd2arcxfavcdtfcuaialaeadaqz:fjjjbgecltaecjjjjiGEcbyd1:H:cjbHjjjjbbgqBdbaqaeaiakalz:gjjjbaxcifhkdnadTmbaoaoNhocbhwabhlcbheindnaqaialydbgvcdtfydbcdtfIdbao9ETmbalclf8PdbhPabawcdtfgDavBdbaDclfaP83dbawcifhwkalcxfhlaecifgead6mbkkdnakTmbaxcdtarcxffcwfhlinalydbcbyd:m:H:cjbH:bjjjbbalc98fhlakcufgkmbkkarc;Wbf8Kjjjjbawk:WCoDud99vue99vuv998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:tjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd1:H:cjbHjjjjbbgxBdzawcdBd2adcd4adfhmceheinaegicetheaiam6mbkcbhPawcuaicdtgsaicFFFFi0Ecbyd1:H:cjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohexekcjjjj94hekaicufhAc:bwhCcbhXadhQcbhLinaeaCcufgiaeai9iEaPcefaeaP9kEhDdndnadTmbaDcuf:YhOaqhiaxheadhmindndnaiIdbaONJbbbZMgK:lJbbb9p9DTmbaK:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbh3cbh5indnaEaxa5cdtfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbaeaYSmbcehiinaEamaifaAGgmcdtfg8AydbgecuSmeaicefhiaeaY9hmbkka8AaYBdba3aecuSfh3a5cefg5ad9hmbxdkkazcFeasz:tjjjb8Acbh3kdnaQ:ZgKaH:taD:YgOaC:Y:tg8ENaX:Zg8Fa3:Zga:tNa8FaH:taOaP:Y:tghNaaaK:tNMggJbbbb9BmbaKa8F:taha8EaaaH:tNNNag:vaOMhOkaPaDa3ar0giEhPaXa3aiEhXdna3arSmbaDaCaiEgCaP9Rcd9imbdndnaLcl0mbdnaOJbbbZMgO:lJbbb9p9DTmbaO:Ohexdkcjjjj94hexekaPaCfcd9Theka3aQaiEhQaLcefgLcs9hmekkdndnaXmbcihicbhDxekcbhiawakcbyd1:H:cjbHjjjjbbg5BdKawclBd2aPcuf:YhKdndnadTmbaqhiaxheadhmindndnaiIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbhDcbh3indndndnaEaxa3cdtgCfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbcehiinaxaecdtgefydbaYSmdamaifheaicefhiaEaeaAGgmcdtfg8Aydbgecu9hmbkka8Aa3BdbaDhiaDcefhDxeka5aefydbhika5aCfaiBdba3cefg3ad9hmbkcuaDc32giaDc;j:KM;jb0EhexekazcFeasz:tjjjb8AcbhDcbhekawaecbyd1:H:cjbHjjjjbbgeBd3awcvBd2aecbaiz:tjjjbh8Aavcd4hxdnadTmbdnalTmbaxcdthEa5hYaqhealhmadhAina8AaYydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiamIdbaiIdxMUdxaiamclfIdbaiIdzMUdzaiamcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaYclfhYaecxfheamaEfhmaAcufgAmbxdkka5hmaqheadhYina8Aamydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKamclfhmaecxfheaYcufgYmbkkdnaDTmba8AhiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgmaOamIdbNUdbaicwfgmaOamIdbNUdbaicxfgmaOamIdbNUdbaiczfgmaOamIdbNUdbaicCfgmaOamIdbNUdbaic3fhiaecufgembkkcbhYawcuaDcdtgCaDcFFFFi0Egicbyd1:H:cjbHjjjjbbgeBdaawcoBd2awaicbyd1:H:cjbHjjjjbbgEBd8KaecFeaCz:tjjjbh3dnadTmbaoJbbjZJbbjZaK:vaPceSENgOaONhKaxcdthxalheinaKaec;8:G:cjbalEgmIdwa8Aa5ydbgAc32fgiIdC:tgOaONamIdbaiIdx:tgOaONamIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna3aAcdtgifgmydbcuSmbaEaifIdbaO9ETmekamaYBdbaEaifaOUdbka5clfh5aqcxfhqaeaxfheadaYcefgY9hmbkkaba3aCzMjjjb8Acrhikaicdthiawcxfc98fheinaeaifydbcbyd:m:H:cjbH:bjjjbbaic98fgimbkkawc;Wbf8KjjjjbaDk:Pdidui99ducbhi8Jjjjjbca9Rglcbyd1:G:cjbBdKalcb8Pdj:G:cjb83izalcbydN:G:cjbBdwalcb8Pd:m:G:cjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk9DeeuabcFeaicdtz:tjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Bidqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:tjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd1:H:cjbHjjjjbbgvBdxavcFeaoz:tjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkalydxcbyd:m:H:cjbH:bjjjbbalc;Wbf8Kjjjjbk9teiucbcbyd:q:H:cjbgeabcifc98GfgbBd:q:H:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:q:H:cjbgeabcrfc94GfgbBd:q:H:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd:q:H:cjbge9Rcifc98GaefgbBd:q:H:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk:Kedbcj:Gdk1eFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeebebbebbebebbbeebbbbbbbbbbbbeeeeeebebbeeebeebbbbebebbbbbbbbbbbbbbbbbbc1:Hdkxebbbdbbb:G:qbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(i(a),{}).then(function(m){t=m.instance,t.exports.__wasm_call_ctors()});function i(m){for(var M=new Uint8Array(m.length),v=0;v<m.length;++v){var S=m.charCodeAt(v);M[v]=S>96?S-97:S>64?S-39:S+4}for(var _=0,v=0;v<m.length;++v)M[_++]=M[v]<60?e[M[v]]:(M[v]-60)*64+M[++v];return M.buffer.slice(0,_)}function s(m){if(!m)throw new Error("Assertion failed")}function r(m){return new Uint8Array(m.buffer,m.byteOffset,m.byteLength)}function o(m,M,v,S){var _=t.exports.sbrk,E=_(v*4),y=_(v*S*4),A=new Uint8Array(t.exports.memory.buffer);A.set(r(M),y),m(E,y,v,S*4),A=new Uint8Array(t.exports.memory.buffer);var R=new Uint32Array(v);return new Uint8Array(R.buffer).set(A.subarray(E,E+v*4)),_(E-_(0)),R}function c(m,M,v){var S=t.exports.sbrk,_=S(M.length*4),E=S(v*4),y=new Uint8Array(t.exports.memory.buffer),A=r(M);y.set(A,_);var R=m(E,_,M.length,v);y=new Uint8Array(t.exports.memory.buffer);var k=new Uint32Array(v);new Uint8Array(k.buffer).set(y.subarray(E,E+v*4)),S(_-S(0));for(var F=0;F<M.length;++F)M[F]=k[M[F]];return[k,R]}function l(m){for(var M=0,v=0;v<m.length;++v){var S=m[v];M=M<S?S:M}return M}function f(m,M,v,S,_,E,y,A,R){var k=t.exports.sbrk,F=k(4),P=k(v*4),C=k(_*E),I=k(v*4),D=new Uint8Array(t.exports.memory.buffer);D.set(r(S),C),D.set(r(M),I);var U=m(P,I,v,C,_,E,y,A,R,F);D=new Uint8Array(t.exports.memory.buffer);var V=new Uint32Array(U);r(V).set(D.subarray(P,P+U*4));var O=new Float32Array(1);return r(O).set(D.subarray(F,F+4)),k(F-k(0)),[V,O[0]]}function p(m,M,v,S,_,E,y,A,R,k,F,P,C){var I=t.exports.sbrk,D=I(4),U=I(v*4),V=I(_*E),O=I(_*A),j=I(R.length*4),q=I(v*4),ne=k?I(_):0,ie=new Uint8Array(t.exports.memory.buffer);ie.set(r(S),V),ie.set(r(y),O),ie.set(r(R),j),ie.set(r(M),q),k&&ie.set(r(k),ne);var xe=m(U,q,v,V,_,E,O,A,j,R.length,ne,F,P,C,D);ie=new Uint8Array(t.exports.memory.buffer);var ye=new Uint32Array(xe);r(ye).set(ie.subarray(U,U+xe*4));var Oe=new Float32Array(1);return r(Oe).set(ie.subarray(D,D+4)),I(D-I(0)),[ye,Oe[0]]}function h(m,M,v,S,_,E,y,A,R,k,F,P,C){var I=t.exports.sbrk,D=I(4),U=I(_*E),V=I(_*A),O=I(R.length*4),j=I(v*4),q=k?I(_):0,ne=new Uint8Array(t.exports.memory.buffer);ne.set(r(S),U),ne.set(r(y),V),ne.set(r(R),O),ne.set(r(M),j),k&&ne.set(r(k),q);var ie=m(j,v,U,_,E,V,A,O,R.length,q,F,P,C,D);ne=new Uint8Array(t.exports.memory.buffer),r(M).set(ne.subarray(j,j+ie*4)),r(S).set(ne.subarray(U,U+_*E)),r(y).set(ne.subarray(V,V+_*A));var xe=new Float32Array(1);return r(xe).set(ne.subarray(D,D+4)),I(D-I(0)),[ie,xe[0]]}function u(m,M,v,S){var _=t.exports.sbrk,E=_(v*S),y=new Uint8Array(t.exports.memory.buffer);y.set(r(M),E);var A=m(E,v,S);return _(E-_(0)),A}function g(m,M,v,S,_,E,y,A){var R=t.exports.sbrk,k=R(A*4),F=R(v*S),P=_?R(v*E):0,C=new Uint8Array(t.exports.memory.buffer);C.set(r(M),F),_&&C.set(r(_),P);var I=m(k,F,v,S,P,E,y,A);C=new Uint8Array(t.exports.memory.buffer);var D=new Uint32Array(I);return r(D).set(C.subarray(k,k+I*4)),R(k-R(0)),D}function x(m,M,v,S,_,E,y,A,R){var k=t.exports.sbrk,F=k(4),P=k(v*4),C=k(_*E),I=k(v*4),D=y?k(_):0,U=new Uint8Array(t.exports.memory.buffer);U.set(r(S),C),U.set(r(M),I),y&&U.set(r(y),D);var V=m(P,I,v,C,_,E,D,A,R,F);U=new Uint8Array(t.exports.memory.buffer);var O=new Uint32Array(V);r(O).set(U.subarray(P,P+V*4));var j=new Float32Array(1);return r(j).set(U.subarray(F,F+4)),k(F-k(0)),[O,j[0]]}function b(m,M,v,S,_,E,y){var A=t.exports.sbrk,R=A(v*4),k=A(_*E),F=A(v*4),P=new Uint8Array(t.exports.memory.buffer);P.set(r(S),k),P.set(r(M),F);var C=m(R,F,v,k,_,E,y);P=new Uint8Array(t.exports.memory.buffer);var I=new Uint32Array(C);return r(I).set(P.subarray(R,R+C*4)),A(R-A(0)),I}var d={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,_InternalDebug:1<<30};return{ready:n,supported:!0,compactMesh:function(m){s(m instanceof Uint32Array||m instanceof Int32Array||m instanceof Uint16Array||m instanceof Int16Array),s(m.length%3==0);var M=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m),v=c(t.exports.meshopt_optimizeVertexFetchRemap,M,l(m)+1);if(m!==M)for(var S=0;S<M.length;++S)m[S]=M[S];return v},generatePositionRemap:function(m,M){return s(m instanceof Float32Array),s(m.length%M==0),s(M>=3),o(t.exports.meshopt_generatePositionRemap,m,m.length/M,M)},simplify:function(m,M,v,S,_,E){s(m instanceof Uint32Array||m instanceof Int32Array||m instanceof Uint16Array||m instanceof Int16Array),s(m.length%3==0),s(M instanceof Float32Array),s(M.length%v==0),s(v>=3),s(S>=0&&S<=m.length),s(S%3==0),s(_>=0);for(var y=0,A=0;A<(E?E.length:0);++A)s(E[A]in d),y|=d[E[A]];var R=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m),k=f(t.exports.meshopt_simplify,R,m.length,M,M.length/v,v*4,S,_,y);return k[0]=m instanceof Uint32Array?k[0]:new m.constructor(k[0]),k},simplifyWithAttributes:function(m,M,v,S,_,E,y,A,R,k){s(m instanceof Uint32Array||m instanceof Int32Array||m instanceof Uint16Array||m instanceof Int16Array),s(m.length%3==0),s(M instanceof Float32Array),s(M.length%v==0),s(v>=3),s(S instanceof Float32Array),s(S.length==_*(M.length/v)),s(_>=0),s(y==null||y instanceof Uint8Array),s(y==null||y.length==M.length/v),s(A>=0&&A<=m.length),s(A%3==0),s(R>=0),s(Array.isArray(E)),s(_>=E.length),s(E.length<=32);for(var F=0;F<E.length;++F)s(E[F]>=0);for(var P=0,F=0;F<(k?k.length:0);++F)s(k[F]in d),P|=d[k[F]];var C=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m),I=p(t.exports.meshopt_simplifyWithAttributes,C,m.length,M,M.length/v,v*4,S,_*4,new Float32Array(E),y,A,R,P);return I[0]=m instanceof Uint32Array?I[0]:new m.constructor(I[0]),I},simplifyWithUpdate:function(m,M,v,S,_,E,y,A,R,k){s(m instanceof Uint32Array||m instanceof Int32Array||m instanceof Uint16Array||m instanceof Int16Array),s(m.length%3==0),s(M instanceof Float32Array),s(M.length%v==0),s(v>=3),s(S instanceof Float32Array),s(S.length==_*(M.length/v)),s(_>=0),s(y==null||y instanceof Uint8Array),s(y==null||y.length==M.length/v),s(A>=0&&A<=m.length),s(A%3==0),s(R>=0),s(Array.isArray(E)),s(_>=E.length),s(E.length<=32);for(var F=0;F<E.length;++F)s(E[F]>=0);for(var P=0,F=0;F<(k?k.length:0);++F)s(k[F]in d),P|=d[k[F]];var C=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m),I=h(t.exports.meshopt_simplifyWithUpdate,C,m.length,M,M.length/v,v*4,S,_*4,new Float32Array(E),y,A,R,P);if(m!==C)for(var F=0;F<I[0];++F)m[F]=C[F];return I},getScale:function(m,M){return s(m instanceof Float32Array),s(m.length%M==0),s(M>=3),u(t.exports.meshopt_simplifyScale,m,m.length/M,M*4)},simplifyPoints:function(m,M,v,S,_,E){return s(m instanceof Float32Array),s(m.length%M==0),s(M>=3),s(v>=0&&v<=m.length/M),S?(s(S instanceof Float32Array),s(S.length%_==0),s(_>=3),s(m.length/M==S.length/_),g(t.exports.meshopt_simplifyPoints,m,m.length/M,M*4,S,_*4,E||0,v)):g(t.exports.meshopt_simplifyPoints,m,m.length/M,M*4,void 0,0,0,v)},simplifySloppy:function(m,M,v,S,_,E){s(m instanceof Uint32Array||m instanceof Int32Array||m instanceof Uint16Array||m instanceof Int16Array),s(m.length%3==0),s(M instanceof Float32Array),s(M.length%v==0),s(v>=3),s(S==null||S instanceof Uint8Array),s(S==null||S.length==M.length/v),s(_>=0&&_<=m.length),s(_%3==0),s(E>=0);var y=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m),A=x(t.exports.meshopt_simplifySloppy,y,m.length,M,M.length/v,v*4,S,_,E);return A[0]=m instanceof Uint32Array?A[0]:new m.constructor(A[0]),A},simplifyPrune:function(m,M,v,S){s(m instanceof Uint32Array||m instanceof Int32Array||m instanceof Uint16Array||m instanceof Int16Array),s(m.length%3==0),s(M instanceof Float32Array),s(M.length%v==0),s(v>=3),s(S>=0);var _=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m),E=b(t.exports.meshopt_simplifyPrune,_,m.length,M,M.length/v,v*4,S);return E=m instanceof Uint32Array?E:new m.constructor(E),E}}})();var Hv=(function(){var a="b9H79Tebbbe:neP9Geueu9Geub9Gbb9Giuuueu9Gmuuuuuuuuuuu9999eu9Gouuuuuueu9Gruuuuuuub9Gxuuuuuuuuuuuueu9Gxuuuuuuuuuuu99eu9GPuuuuuuuuuuuuu99b9Gouuuuuub9Gwuuuuuuuub9Gvuuuuub9GluuuubiQXdilvorwDqokoqxmbiibeilve9Weiiviebeoweuecj:Gdkr;Zeqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9I919P29K9nW79O2Wt79c9V919U9KbeY9TW79O9V9Wt9F9I919P29K9nW79O2Wt7S2W94bd39TW79O9V9Wt9F9I919P29K9nW79O2Wt79t9W9Ht9P9H2bo39TW79O9V9Wt9F9J9V9T9W91tWJ2917tWV9c9V919U9K7bw39TW79O9V9Wt9F9J9V9T9W91tW9nW79O2Wt9c9V919U9K7bkE9TW79O9V9Wt9F9J9V9T9W91tW9t9W9OWVW9c9V919U9K7bxL9TW79O9V9Wt9F9V9Wt9P9T9P96W9nW79O2WtbPl79IV9RbsDwebcekdOAq;W:leXdbkIbabaec9:fgefcufae9Ugeabci9Uadfcufad9Ugbaeab0Ek:88JDPue99eux99due99euo99iu8Jjjjjbc:WD9Rgm8KjjjjbdndnalmbcbhPxekamc:Cwfcbc;Kbz:rjjjb8AcuaocdtgsaocFFFFi0Ehzcbyd;0:G:cjbhHdndnalcb9imbaoal9nmbamazaHHjjjjbbgHBd:CwamceBd;8wamazcbyd;0:G:cjbHjjjjbbgOBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;0:G:cjbHjjjjbbgABd:KwamciBd;8waihzalhsinaHazydbcdtfcbBdbazclfhzascufgsmbkaihzalhsinaHazydbcdtfgCaCydbcefBdbazclfhzascufgsmbkaihzalhCcbhXindnaHazydbcdtgQfgsydbcb9imbaOaQfaXBdbasasydbgQcjjjj94VBdbaQaXfhXkazclfhzaCcufgCmbkalci9UhLdnalci6mbcbhzaihsinascwfydbhCasclfydbhXaOasydbcdtfgQaQydbgQcefBdbaAaQcdtfazBdbaOaXcdtfgXaXydbgXcefBdbaAaXcdtfazBdbaOaCcdtfgCaCydbgCcefBdbaAaCcdtfazBdbascxfhsaLazcefgz9hmbkkaihzalhsindnaHazydbcdtgCfgXydbgQcu9kmbaXaQcFFFFrGgQBdbaOaCfgCaCydbaQ9RBdbkazclfhzascufgsmbxdkkamazaHHjjjjbbgHBd:CwamceBd;8wamazcbyd;0:G:cjbHjjjjbbgOBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;0:G:cjbHjjjjbbgABd:KwamciBd;8waHcbasz:rjjjbhXaihzalhsinaXazydbcdtfgCaCydbcefBdbazclfhzascufgsmbkalci9UhLdnaoTmbcbhzaOhsaXhCaohQinasazBdbasclfhsaCydbazfhzaCclfhCaQcufgQmbkkdnalci6mbcbhzaihsinascwfydbhCasclfydbhQaOasydbcdtfgKaKydbgKcefBdbaAaKcdtfazBdbaOaQcdtfgQaQydbgQcefBdbaAaQcdtfazBdbaOaCcdtfgCaCydbgCcefBdbaAaCcdtfazBdbascxfhsaLazcefgz9hmbkkaoTmbcbhzaohsinaOazfgCaCydbaXazfydb9RBdbazclfhzascufgsmbkkamaLcbyd;0:G:cjbHjjjjbbgzBd:OwamclBd;8wazcbaLz:rjjjbhYamcuaLcK2alcjjjjd0Ecbyd;0:G:cjbHjjjjbbg8ABd:SwamcvBd;8wJbbbbhEdnalci6g3mbarcd4hKaihsa8AhzaLhrJbbbbh5inavasclfydbaK2cdtfgCIdlh8EavasydbaK2cdtfgXIdlhEavascwfydbaK2cdtfgQIdlh8FaCIdwhaaXIdwhhaQIdwhgazaCIdbg8JaXIdbg8KMaQIdbg8LMJbbnn:vUdbazclfaXIdlaCIdlMaQIdlMJbbnn:vUdbaQIdwh8MaCIdwh8NaXIdwhyazcxfa8EaE:tg8Eagah:tggNaaah:tgaa8FaE:tghN:tgEJbbbbJbbjZa8Ja8K:tg8FahNa8Ea8La8K:tg8KN:tghahNaEaENaaa8KNa8FagN:tgEaENMMg8K:rg8E:va8KJbbbb9BEg8KNUdbazczfaEa8KNUdbazcCfaha8KNUdbazcwfa8Maya8NMMJbbnn:vUdba5a8EMh5ascxfhsazcKfhzarcufgrmbka5aL:Z:vJbbbZNhEkamcuaLcdtalcFFFF970Ecbyd;0:G:cjbHjjjjbbgCBd:WwamcoBd;8waq:Zhhdna3mbcbhzaChsinasazBdbasclfhsaLazcefgz9hmbkkaEahNhhamcuaLcltalcFFFFd0Ecbyd;0:G:cjbHjjjjbbg8PBd:0wamcrBd;8wcba8Pa8AaCaLcbz:djjjb8AJFFuuh8MJFFuuh8NJFFuuhydnalci6mbJFFuuhya8AhzaLhsJFFuuh8NJFFuuh8MinazcwfIdbgEa8Ma8MaE9EEh8MazclfIdbgEa8Na8NaE9EEh8NazIdbgEayayaE9EEhyazcKfhzascufgsmbkkah:rhEamaocetgzcuaocu9kEcbyd;0:G:cjbHjjjjbbgCBd:4wdndnaoal9nmbaihzalhsinaCazydbcetfcFFi87ebazclfhzascufgsmbxdkkaCcFeazz:rjjjb8AkaEJbbbZNh8JcuhIdnalci6mbcbhsJFFuuhEa8AhzcuhIinazcwfIdba8M:tghahNazIdbay:tghahNazclfIdba8N:tghahNMM:rghaEaIcuSahaE9DVgXEhEasaIaXEhIazcKfhzaLascefgs9hmbkkamczfcbcjwz:rjjjb8Aam9cb83iwam9cb83ibaxa8JNh8RJbbjZak:th8Lcbh8SJbbbbhRJbbbbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8Ycbh8ZcbhPinJbbbbhEdna8STmbJbbjZa8S:Z:vhEkJbbbbhhdna8Ya8YNa8Wa8WNa8Xa8XNMMg8KJbbbb9BmbJbbjZa8K:r:vhhka8VaENh8Ka8UaENh5aRaENh8EaIhLdndndndndna8SaPVTmbamydwg80Tmea8YahNh8Fa8XahNhaa8WahNhgaeamydbcdtfh81cbh3JFFuuhEcvhQcuhLindnaHa81a3cdtfydbcdtgzfydbgvTmbaAaOazfydbcdtfhsindndnaCaiasydbgKcx2fgzclfydbgrcetf8Vebcs4aCazydbgXcetf8Vebcs4faCazcwfydbglcetf8Vebcs4fgombcbhzxekcehzaHaXcdtfydbgXceSmbcehzaHarcdtfydbgrceSmbcehzaHalcdtfydbglceSmbdnarcdSaXcdSfalcdSfcd6mbaocefhzxekaocdfhzkdnazaQ9kmba8AaKcK2fgXIdwa8K:tghahNaXIdba8E:tghahNaXIdla5:tghahNMM:ra8J:va8LNJbbjZMJ9VO:d86JbbjZaXIdCa8FNaXIdxagNaaaXIdzNMMakN:tghahJ9VO:d869DENghaEazaQ6ahaE9DVgXEhEaKaLaXEhLazaQaXEhQkasclfhsavcufgvmbkka3cefg3a809hmbkkaLcu9hmekama8KUd:ODama5Ud:KDama8EUd:GDamcuBd:qDamcFFF;7rBdjDa8Pcba8AaYamc:GDfamc:qDfamcjDfz:ejjjbamyd:qDhLdndnaxJbbbb9ETmba8SaD6mbaLcuSmeceh3amIdjDa8R9EmixdkaLcu9hmekdna8STmbabaPcltfgHam8Piw83dwaHam8Pib83dbaPcefhPkc3hHinamc:CwfaHfydbcbyd;4:G:cjbH:bjjjbbaHc98fgHc989hmbxvkkcbh3a8Saq9pmbamydwaCaiaLcx2fgzydbcetf8Vebcs4aCazcwfydbcetf8Vebcs4faCazclfydbcetf8Vebcs4ffaw9nmekcbhzcbhsdna8ZTmbcbhsamczfhXinamczfascdtfaXydbgQBdbaXclfhXasaYaQfRbbTfhsa8Zcufg8ZmbkkamydwhlamydbhXam9cu83i:GDam9cu83i:ODam9cu83i:qDam9cu83i:yDinamcjDfazfcFFF;7rBdbazclfgzcz9hmbkasc;8easclfc:bd6Eg8Zcdth80dnalTmbaeaXcdtfhocbhrindnaHaoarcdtfydbcdtgzfydbgvTmbaAaOazfydbcdtfhscuhQcuhzinaHaiasydbgKcx2fgXclfydbcdtfydbaHaXydbcdtfydbfaHaXcwfydbcdtfydbfgXazaXaz6gXEhzaKaQaXEhQasclfhsavcufgvmbkaQcuSmba8AaQcK2fgsIdwa8M:tgEaENasIdbay:tgEaENasIdla8N:tgEaENMM:rhEcbhsindndnazamc:qDfasfgvydbgX6mbazaX9hmeaEamcjDfasfIdb9FTmekavazBdbamc:GDfasfaQBdbamcjDfasfaEUdbxdkasclfgscz9hmbkkarcefgral9hmbkkamczfa80fhQcbhzcbhsindnamc:GDfazfydbgXcuSmbaQascdtfaXBdbascefhskazclfgzcz9hmbkasa8Zfg8ZTmbJFFuuhhcuhKamczfhza8ZhvcuhQina8AazydbgXcK2fgsIdwa8M:tgEaENasIdbay:tgEaENasIdla8N:tgEaENMM:rhEdndnaHaiaXcx2fgsclfydbcdtfydbaHasydbcdtfydbfaHascwfydbcdtfydbfgsaQ6mbasaQ9hmeaEah9DTmekaEhhashQaXhKkazclfhzavcufgvmbkaKcuSmbaKhLkdnamaiaLcx2fgrydbarclfydbarcwfydbaCabaeadaPawaqa3z:fjjjbTmbaPcefhPJbbbbhRJbbbbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8YkcbhXinaAaOaraXcdtfydbcdtgsfydbcdtfgKhzaHasfgvydbgQhsdnaQTmbdninazydbaLSmeazclfhzascufgsTmdxbkkazaKaQcdtfc98fydbBdbavavydbcufBdbkaXcefgXci9hmbka8AaLcK2fgzIdbhEazIdlhhazIdwh8KazIdxh5azIdzh8EazIdCh8FaYaLfce86bba8Ya8FMh8Ya8Xa8EMh8Xa8Wa5Mh8Wa8Va8KMh8Va8UahMh8UaRaEMhRamydxh8Sxbkkamc:WDf8KjjjjbaPkjoivuv99lu8Jjjjjbca9Rgo8Kjjjjbdndnalcw0mbaiydbhraeabcitfgwalcdtciVBdlawarBdbdnalcd6mbaiclfhralcufhDawcxfhwinarydbhqawcuBdbawc98faqBdbawcwfhwarclfhraDcufgDmbkkalabfhwxekcbhqaocbBdKao9cb83izaocbBdwao9cb83ibJbbjZhkJbbjZhxinadaiaqcdtfydbcK2fhDcbhwinaoczfawfgraDawfIdbgmarIdbgP:tgsaxNaPMgPUdbaoawfgrasamaP:tNarIdbMUdbawclfgwcx9hmbkJbbjZakJbbjZMgk:vhxaqcefgqal9hmbkcbhradcbcecdaoIdlgmaoIdwgP9GEgwaoIdbgsaP9GEawasam9GEgzcdtgwfhHaoczfawfIdbhmaihwalhDinaiarcdtfgqydbhOaqawydbgABdbawaOBdbawclfhwaraHaAcK2fIdbam9DfhraDcufgDmbkdndnarcv6mbavc8X9kmbaralc98f6mekaiydbhraeabcitfgwalcdtciVBdlawarBdbaiclfhralcufhDawcxfhwinarydbhqawcuBdbawc98faqBdbawcwfhwarclfhraDcufgDmbkalabfhwxekaeabcitfgwamUdbawawydlc98GazVBdlabcefaeadaiaravcefgqz:djjjbhDawawydlciGaDabcu7fcdtVBdlaDaeadaiarcdtfalar9Raqz:djjjbhwkaocaf8Kjjjjbawk;Oddvue99dninabaecitfgrydlgwcd4gDTmednawciGgqci9hmbcihqdnawcl6mbabaecitfhbcbheawhqcehkindnaiabydbgDfRbbmbcbhkadaDcK2fgwIdwalIdw:tgxaxNawIdbalIdb:tgxaxNawIdlalIdl:tgxaxNMM:rgxaoIdb9DTmbaoaxUdbavaDBdbarydlhqkabcwfhbaecefgeaqcd46mbkakceGTmikaraqciGBdlskdnabcbaDalaqcdtfIdbarIdb:tgxJbbbb9FEgwaD7aecefgDfgecitfydlabawaDfgDcitfydlVci0mbaraqBdlkabaDadaialavaoz:ejjjbax:laoIdb9Fmbkkkjlevudndnabydwgxaladcetfgm8Vebcs4alaecetfgP8Vebgscs4falaicetfgz8Vebcs4ffaD0mbakmbcbhDabydxaq6mekavawcltfgxab8Pdw83dwaxab8Pdb83dbabydbhDdnabydwgwTmbaoaDcdtfhxawhsinalaxydbcetfcFFi87ebaxclfhxascufgsmbkkabaDawfBdbabydxhxab9cb83dwababydlaxci2fBdlaP8VebhscehDcbhxkdnascztcz91cu9kmbabaxcefBdwaPax87ebaoabydbcdtfaxcdtfaeBdbkdnam8Uebcu9kmbababydwgxcefBdwamax87ebaoabydbcdtfaxcdtfadBdbkdnaz8Uebcu9kmbababydwgxcefBdwazax87ebaoabydbcdtfaxcdtfaiBdbkarabydlfabydxci2faPRbb86bbarabydlfabydxci2fcefamRbb86bbarabydlfabydxci2fcdfazRbb86bbababydxcefBdxaDk:mPrHue99eue99eue99iu8Jjjjjbc;W;Gb9Rgx8KjjjjbdndnalmbcbhmxekcbhPaxc:m;Gbfcbc;Kbz:rjjjb8Aaxcualci9UgscltascjjjjiGEcbyd;0:G:cjbHjjjjbbgzBd:m9GaxceBd;S9GaxcuascK2gHcKfalcpFFFe0Ecbyd;0:G:cjbHjjjjbbgOBd:q9GaxcdBd;S9Gdnalci6gAmbarcd4hCascdthXaOhQazhLinavaiaPcx2fgrydwaC2cdtfhKavarydlaC2cdtfhYavarydbaC2cdtfh8AcbhraLhEinaQarfgma8Aarfg3Idbg5aYarfg8EIdbg8Fa5a8F9DEg5UdbamaKarfgaIdbg8Fa5a8Fa59DEg8FUdbamcxfgma3Idbg5a8EIdbgha5ah9EEg5UdbamaaIdbgha5aha59EEg5UdbaEa8Fa5MJbbbZNUdbaEaXfhEarclfgrcx9hmbkaQcKfhQaLclfhLaPcefgPas9hmbkkaOaHfgr9cb83dbar9cb83dzar9cb83dwaxcuascx2gralc:bjjjl0Ecbyd;0:G:cjbHjjjjbbgHBdN9GaxciBd;S9GascdthgazarfhvaxcwVhPaxclVhCaHh8Jazh8KcbhLinaxcbcj;Gbz:rjjjbhEaLas2cdthadnaAmba8Khrash3inaEarydbgmc8F91cjjjj94Vam7gmcQ4cx2fg8Ea8EydwcefBdwaEamcd4cFrGcx2fg8Ea8EydbcefBdbaEamcx4cFrGcx2fgmamydlcefBdlarclfhra3cufg3mbkkazaafh8AaHaafhXcbhmcbh3cbh8EcbhainaEamfgrydbhQara3BdbarcwfgKydbhYaKaaBdbarclfgrydbhKara8EBdbaQa3fh3aYaafhaaKa8Efh8Eamcxfgmcj;Gb9hmbkdnaAmbcbhravhminamarBdbamclfhmasarcefgr9hmbkavhrashminaEa8Aarydbg3cdtfydbg8Ec8F91a8E7cd4cFrGcx2fg8Ea8Eydbg8EcefBdbaXa8Ecdtfa3Bdbarclfhramcufgmmbka8JhrashminaCa8Aarydbg3cdtfydbg8Ec8F91a8E7cx4cFrGcx2fg8Ea8Eydbg8EcefBdbava8Ecdtfa3BdbarclfhramcufgmmbkavhrashminaPa8Aarydbg3cdtfydbg8Ec8F91cjjjj94Va8E7cQ4cx2fg8Ea8Eydbg8EcefBdbaXa8Ecdtfa3Bdbarclfhramcufgmmbkka8Jagfh8Ja8Kagfh8KaLcefgLci9hmbkaEaocetgrcuaocu9kEcbyd;0:G:cjbHjjjjbbgKBd:y9GaEclBd;S9Gdndnaoal9nmbaihralhminaKarydbcetfcFFi87ebarclfhramcufgmmbxdkkaKcFearz:rjjjb8Akcbh8EaEascbyd;0:G:cjbHjjjjbbg8ABd:C9GaOaHaHascdtfaHascitfa8AascbazaKaiawaDaqakz:hjjjbdndnalci6mba8Ahrashmina8EarRbbfh8EarcefhramcufgmmbkaE9cb83iwaE9cb83ibalawc9:fgrfcufar9UgrasaDfcufaD9Ugmaram0EhYcbhmcbhra8Ehaincbh3dnarTmba8AarfRbbceSh3kamaEaiaHydbcx2fgQydbaQclfydbaQcwfydbaKabaeadamawaqa3a3ce7a8EaY9nVaaamfaY6VGz:fjjjbfhmaHclfhHaaa8AarfRbb9Rhaasarcefgr9hmbkaEydxTmeabamcltfgraE8Piw83dwaraE8Pib83dbamcefhmxekaE9cb83iwaE9cb83ibcbhmkczhrinaEc:m;Gbfarfydbcbyd;4:G:cjbH:bjjjbbarc98fgrc989hmbkkaxc;W;Gbf8Kjjjjbamk:wKDQue99iue99iul9:euw99iu8Jjjjjbc;qb9RgP8Kjjjjbaxhsaxhzdndnavax0gHmbdnavTmbcbhOaehzavhAinawaDazydbcx2fgCcwfydbcetfgX8VebhQawaCclfydbcetfgL8VebhKawaCydbcetfgC8VebhYaXce87ebaLce87ebaCce87ebaOaKcs4aYcs4faQcs4ffhOazclfhzaAcufgAmbkaehzavhAinawaDazydbcx2fgCcwfydbcetfcFFi87ebawaCclfydbcetfcFFi87ebawaCydbcetfcFFi87ebazclfhzaAcufgAmbkcehzaqhsaOaq0mekalce86bbalcefcbavcufz:rjjjb8AxekaPaiBdxaPadBdwaPaeBdlavakaqci9Ug8Aaka8Aak6EaHEgK9RhEaxaK9Rh3aKcufh5aKceth8EaKcdtgCc98fh8FavcitgOaC9Rarfc98fhaascufhhavcufhgaraOfh8JJbbjZas:Y:vh8KcbazceakaxSEg8Lcdtg8M9Rh8NJFFuuhycuh8PcbhIcbh8RinaPclfa8RcdtfydbhQaPcb8Pd:y:G:cjbg8S83i9iaPcb8Pd:q:G:cjbgR83inaPcb8Pd1:G:cjbg8U83iUaPcb8Pdj:G:cjbg8V83i8WaPa8S83iyaPaR83iaaPa8U83iKaPa8V83izaQavcdtgYfh8WcbhXinabaQaXcdtgLfydbcK2fhAcbhzinaPc8WfazfgCaAazfgOIdbg8XaCIdbg8Ya8Xa8Y9DEUdbaCczfgCaOcxfIdbg8XaCIdbg8Ya8Xa8Y9EEUdbazclfgzcx9hmbkaba8WaXcu7cdtfydbcK2fhAcbhzaPIdUh8ZaPId9ih80aPId80h81aPId9ehBaPId8Wh83aPIdnhUinaPczfazfgCaAazfgOIdbg8XaCIdbg8Ya8Xa8Y9DEUdbaCczfgCaOcxfIdbg8XaCIdbg8Ya8Xa8Y9EEUdbazclfgzcx9hmbkaraLfgzaBa81:tg8Xa80a8Z:tg8YNaUa83:tg8Za8XNa8Za8YNMMUdbazaYfaPId8KaPIdC:tg8XaPIdyaPIdK:tg8YNaPIdaaPIdz:tg8Za8XNa8Za8YNMMUdbaXcefgXav9hmbkcbh85dnaHmbcbhAaQhza8JhCavhXinawaDazydbcx2fgOcwfydbcetfgL8Vebh8WawaOclfydbcetfg858Vebh86awaOydbcetfgO8Vebh87aLce87eba85ce87ebaOce87ebaCaAa86cs4a87cs4fa8Wcs4ffgABdbazclfhzaCclfhCaXcufgXmbkavhCinawaDaQydbcx2fgzcwfydbcetfcFFi87ebawazclfydbcetfcFFi87ebawazydbcetfcFFi87ebaQclfhQaCcufgCmbka8Jh85kdndndndndndndndndndndnava8E6mba8Eax9nmeavavaK9UgzaK29Raza320mda5aE9pmqa85Th87ceh8WaEhQxwka5ag9pmDa8Eax9nmixokavaK6mea5aE9pmwcehQaEhXa85Tmixlka5ag6mlxrka5ag9pmokcbhQaghXa85mekJFFuuh8XcbhLa5hzindnazcefgCaK6mbaQavaC9RgOaK6GmbarazcdtfIdbg8YaC:YNaravaz9RcdtfaYfc94fIdbg8ZaO:YNMg80a8X9Embdndna8KaOahf:YNg81:lJbbb9p9DTmba81:OhAxekcjjjj94hAka8ZasaA2aO9R:YNh8Zdndna8Kazasf:YNg81:lJbbb9p9DTmba81:OhOxekcjjjj94hOkamasaO2aC9R:Ya8YNa8ZMNa80Mg8Ya8Xa8Ya8X9DgOEh8XaCaLaOEhLkaza8LfgzaX6mbxlkkJFFuuh8XcbhLaEhCaahAa8FhOaKhzindnazaK6mbaQaCaK6GmbaraOfIdbg8Yaz:YNaAIdbg8ZaC:YNMg80a8X9Embdndna8Ka85aOfydbgYahf:YNg81:lJbbb9p9DTmba81:Oh8Wxekcjjjj94h8Wkamasa8W2aY9R:Yg81a8YNa8Za81NMNa80Mg8Ya8Xa8Ya8X9DgYEh8XazaLaYEhLkaCa8L9RhCaAa8NfhAaOa8MfhOaza8LfgzcufaX6mbxikka85Th87cbh8WaghQkJFFuuh8XcbhLaEhCaahAa8FhOaKhzindnazazaK9UgXaK29RaXa320mbdna8WTmbaCaCaK9UgXaK29RaXa320mekaraOfIdbg8Yaz:YNaAIdbg8ZaC:YNMg80a8X9EmbazhXaChYdna87mba85aOfydbgXhYkdndna8KaYahf:YNg81:lJbbb9p9DTmba81:Oh86xekcjjjj94h86ka8Zasa862aY9R:YNh8Zdndna8KaXahf:YNg81:lJbbb9p9DTmba81:OhYxekcjjjj94hYkamasaY2aX9R:Ya8YNa8ZMNa80Mg8Ya8Xa8Ya8X9DgXEh8XazaLaXEhLkaCa8L9RhCaAa8NfhAaOa8MfhOaza8LfgzcufaQ6mbkkaLTmba8Xay9DTmba8XhyaLhIa8Rh8Pka8Rcefg8Rci9hmbkdndnaoc8X9kmba8Pcb9omeka8Acufh85cbhYindndndnavaY9RaxaYaxfav0Eg8WTmbcbhAaeaYcdtfgzhCa8WhXinawaDaCydbcx2fgOcwfydbcetfgQ8VebhbawaOclfydbcetfgL8VebhrawaOydbcetfgO8VebhKaQce87ebaLce87ebaOce87ebaAarcs4aKcs4fabcs4ffhAaCclfhCaXcufgXmbka8WhOinawaDazydbcx2fgCcwfydbcetfcFFi87ebawaCclfydbcetfcFFi87ebawaCydbcetfcFFi87ebazclfhzaOcufgOmbkaAaq0mekalaYfgzce86bbazcefcba8Wcufz:rjjjb8AxekalaYfgzce86bbazcefcba85z:rjjjb8Aa8Ah8Wka8WaYfgYav9pmdxbkkaravcdtg8WfhLdnaITmbaPclfa8PcdtfydbhzaIhCinaLazydbfcb86bbazclfhzaCcufgCmbkkdnavaI9nmbaPclfa8PcdtfydbaIcdtfhzavaI9RhCinaLazydbfce86bbazclfhzaCcufgCmbkkcbhYindnaYa8PSmbcbhzaraPclfaYcdtfydbgKa8Wz:qjjjbhCavhXaIhOinaKaOazaLaCydbgQfRbbgAEcdtfaQBdbaCclfhCaOaAfhOazaA9RcefhzaXcufgXmbkkaYcefgYci9hmbkabaeadaialaIaocefgCarawaDaqakaxamz:hjjjbabaeaIcdtgzfadazfaiazfalaIfavaI9RaCarawaDaqakaxamz:hjjjbkaPc;qbf8Kjjjjbk:Seeru8Jjjjjbc:q;ab9Rgo8Kjjjjbaoc:q8WfcFecjzz:rjjjb8AcbhrdnadTmbaehwadhDinaoarcdtfawydbgqBdbaoc:q8WfaqcFiGcdtfgkydbhxakaqBdbawclfhwaraxaq9hfhraDcufgDmbkkabaeadaoaraiavz:jjjjbaoc:q;abf8Kjjjjbk;Sqloud99euD998Jjjjjbc:W;ab9Rgr8KjjjjbdndnadTmbaocd4hwcbhDcbhqindnavaeclfydbaw2cdtfgkIdbavaeydbaw2cdtfgxIdbgm:tgPavaecwfydbaw2cdtfgsIdlaxIdlgz:tgHNakIdlaz:tgOasIdbam:tgAN:tgCaCNaOasIdwaxIdwgX:tgQNakIdwaX:tgOaHN:tgHaHNaOaANaPaQN:tgPaPNMMgOJbbbb9Bmbarc8WfaDcltfgkaCaO:rgO:vgCUdwakaPaO:vgPUdlakaHaO:vgHUdbakaCaXNaHamNazaPNMM:mUdxaDcefhDkaecxfheaqcifgqad6mbkab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbaDTmearcbBd8Sar9cb83iKar9cb83izarczfavalaoarc8Sfcbcraiz:kjjjbarIdKhQarIdChLarIdzhKar9cb83iwar9cb83ibararc8WfaDczarc8Sfcbcicbz:kjjjbJbbbbhmdnarIdwgzazNarIdbgHaHNarIdlgXaXNMMgCJbbbb9BmbJbbjZaC:r:vhmkazamNhCaXamNhXaHamNhHJbbjZhmarc8WfheaDhvinaecwfIdbaCNaeIdbaHNaXaeclfIdbNMMgzamazam9DEhmaeczfheavcufgvmbkabaQUdwabaLUdlabaKUdbabarId3UdxdndnamJ;n;m;m899FmbJbbbbhzarc8WfheinaecxfIdbaQaecwfIdbgPNaKaeIdbgONaLaeclfIdbgANMMMaCaPNaHaONaXaANMM:vgPazaPaz9EEhzaeczfheaDcufgDmbkabaCUd8KabaXUdaabaHUd3abaQaCazN:tUdKabaLaXazN:tUdCabaKaHazN:tUdzabJbbjZamamN:t:rgmUdydndnaCJbbj:;aCJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aCJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohexekcjjjj94hekabae86b8UdndnaXJbbj:;aXJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aXJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohvxekcjjjj94hvkabav86bRdndnaHJbbj:;aHJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aHJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohwxekcjjjj94hwkabaw86b8SdndnaecKtcK91:YJbb;:9c:vaC:t:lavcKtcK91:YJbb;:9c:vaX:t:lawcKtcK91:YJbb;:9c:vaH:t:lamMMMJbb;:9cNJbbjZMgm:lJbbb9p9DTmbam:Ohexekcjjjj94hekaecFbaecFb9iEhexekabcjjj;8iBdycFbhekabae86b8Vxekab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbkarc:W;abf8Kjjjjbk;7woDuo99eue99euv998Jjjjjbcje9Rgw8Kjjjjbawc;abfcbaocdtgDz:rjjjb8Aawc;GbfcbaDz:rjjjb8AawcafhDawhqaohkinaqcFFF97BdbaDcFFF;7rBdbaqclfhqaDclfhDakcufgkmbkavcd4hxaicd4hmdnadTmbaocx2hPcbhsinashzdnarTmbarascdtfydbhzkaeazam2cdtfgDIdwhHaDIdlhOaDIdbhAalazax2cdtfIdbhCcbhDawcafhqawc;Gbfhvawhkawc;abfhiinaCaDc:O:G:cjbfIdbaHNaDc:G:G:cjbfIdbaANaDc:K:G:cjbfIdbaONMMgXMhQazhLdnaXaC:tgXaqIdbgK9DgYmbavydbhLkavaLBdbazhLdnaQakIdbg8A9EmbaiydbhLa8AhQkaiaLBdbakaQUdbaqaXaKaYEUdbaiclfhiakclfhkavclfhvaqclfhqaPaDcxfgD9hmbkascefgsad9hmbkkJbbbbhQcbhLawc;GbfhDawc;abfhqcbhkinalaqydbgvax2cdtfIdbalaDydbgiax2cdtfIdbaeavam2cdtfgvIdwaeaiam2cdtfgiIdw:tgCaCNavIdbaiIdb:tgCaCNavIdlaiIdl:tgCaCNMM:rMMgCaQaCaQ9EgvEhQakaLavEhLaqclfhqaDclfhDaoakcefgk9hmbkJbbbbhCdnaeawc;abfaLcdtgqfydbgkam2cdtfgDIdwaeawc;Gbfaqfydbgvam2cdtfgqIdwgH:tgXaXNaDIdbaqIdbgA:tg8Aa8ANaDIdlaqIdlgE:tgOaONMMgKJbbbb9ETmbaK:rgCalakax2cdtfIdbMalavax2cdtfIdb:taCaCM:vhCkaQJbbbZNhKaXaCNaHMhHaOaCNaEMhOa8AaCNaAMhAdnadTmbcbhqarhkinaqhDdnarTmbakydbhDkdnalaDax2cdtfIdbg3aeaDam2cdtfgDIdwaH:tgQaQNaDIdbaA:tgCaCNaDIdlaO:tgXaXNMMg5:rgEMg8EaK9ETmbJbbbbh8Adna5Jbbbb9ETmba8EaK:taEaEM:vh8Aka8AaQNaHMhHa8AaXNaOMhOa8AaCNaAMhAa3aKaEMMJbbbZNhKkakclfhkadaqcefgq9hmbkkabaKUdxabaHUdwabaOUdlabaAUdbawcjef8Kjjjjbk:reevu8Jjjjjbcj8W9Rgr8Kjjjjbaici2hwcbhDdnaiTmbarhiawhqinaiaeadRbbgkcdtfydbBdbaDakcefgkaDak0EhDaiclfhiadcefhdaqcufgqmbkkabarawaeaDalaoz:jjjjbarcj8Wf8Kjjjjbk:Eeeeu8Jjjjjbca9Rgo8Kjjjjbab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbdnadTmbaocbBd3ao9cb83iwao9cb83ibaoaeadaialaoc3falEavcbalEcrcbz:kjjjbabao8Pib83dbabao8Piw83dwkaocaf8Kjjjjbk::meQu8Jjjjjbcjz9Rgv8KjjjjbcbhoavcjPfcbaez:rjjjb8Aavcjxfcbaez:rjjjb8AdnaiTmbadhoaihrinavcjxfaoRbbfgwawRbbcef86bbavcjxfaocefRbbfgwawRbbcef86bbavcjxfaocdfRbbfgwawRbbcef86bbaocifhoarcufgrmbkcbhDcjehoadhqcehkindndnalTmbcbhxcuhmaqhrakhwcuhPinawcufamaoavcjPfarcefRbbgsfRbb9RcFeGgzci6aoavcjPfarRbbgHfRbb9RcFeGgOci6faoavcjPfarcdfRbbgAfRbb9RcFeGgCci6fgXcOtaOcFr7azaCf9RcwtVavcjxfaAfRbbgzavcjxfaHfRbbgHavcjxfasfRbbgsaHas6Egsazas6EcFe7VgsaP9kgzEhmaXcd6gHaxcefgOal9iVce9hmdasaPazEhPaxaOaHEhxarcifhrawai6hsawcefhwasmbxdkkcuhmaqhrakhwcuhxinawcufamaoavcjPfarcefRbbfRbb9RcFeGci6aoavcjPfarRbbfRbb9RcFeGci6faoavcjPfarcdfRbbfRbb9RcFeGci6fgPax9kgsEhmaPce0meaPaxasEhxarcifhrawai6hPawcefhwaPmbkkadamci2fgrcdfRbbhwarcefRbbhxarRbbhPadaDci2fgrcifaramaD9Rci2zNjjjb8AaPavcjPffaocefgo86bbaPavcjxffgmamRbbcuf86bbaxavcjPffao86bbaxavcjxffgmamRbbcuf86bbarcdfaw86bbarcefax86bbaraP86bbawavcjPffao86bbawavcjxffgrarRbbcuf86bbaqcifhqakcefhkaDcefgDai9hmbkcbhzdnalcb9mmbcbhsavcjPfcbaez:rjjjb8Aadcvfhlinadasci2fgxcefgDRbbhoaxcdfgqRbbhrdndnavcjPfaxRbbgmfRbbmbavcjPfarfRbbhwdndndnavcjPfaofRbbTmbawcFeGTmexikawcFeGmdascefgAai9pmdasc980mdascifhQcbhLarcFeGhCamcFeGhXalhwcbhKcbhYinawcufRbbhPawRbbhOcehkdndnawc9:fRbbgHao9hmbaPcFeGamSmekdnaPcFeGao9hmbaOcFeGamSmekaHamSaOcFeGaoSGhkkceh8AaYceGhYdndnaHar9hmbaPcFeGaoSmekdnaPcFeGar9hmbaOcFeGaoSmekaHaoSaOcFeGarSGh8AkakaYVhYaLaHcFeGgHaXSaPcFeGgPaCSGaPaXSaOcFeGgPaCSGVaHaCSaPaXSGVVhLa8AaKceGVhKdnaAcefgPai9pmbawcifhwaAaQ6hHaPhAaHmekkaYTmeaKmekarhwaohPaohHarhOamhrxdkdnaYTaLVceGTmbaYaKTVaLVceGmekamhwarhParhHamhOaohrxekaohwamhPamhHaohOkavcjPfarfce86bbavcjPfawfce86bbaxaH86bbaqar86bbaDaO86bbavcjPfaPfce86bbalcifhlascefgsai9hmbkkavcFeaecetz:rjjjbhwaici2hrindnawadRbbgmcetfgx8Uebgocu9kmbaxaz87ebawcjlfazcdtfabamcdtfydbBdbazhoazcefhzkadao86bbadcefhdarcufgrmbkazcdthokabavcjlfaoz:qjjjb8Aavcjzf8KjjjjbkObabaiaeadcbz:njjjbk9teiucbcbyd;8:G:cjbgeabcifc98GfgbBd;8:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;8:G:cjbgeabcrfc94GfgbBd;8:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;8:G:cjbge9Rcifc98GaefgbBd;8:G:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk:3qeludndnadch6mbadTmeabaead;8qbbabskabaeSmbdnaeadabfgi9Rcbadcet9R0mbadTmeabaead;8qbbabskaeab7ciGhldndndnabae9pmbdnalTmbadhvabhixikdnabciGmbadhvabhixdkadTmiabaeRbb86bbadcufhvdnabcefgiciGmbaecefhexdkavTmiabaeRbe86beadc9:fhvdnabcdfgiciGmbaecdfhexdkavTmiabaeRbd86bdadc99fhvdnabcifgiciGmbaecifhexdkavTmiabaeRbi86biabclfhiaeclfheadc98fhvxekdnalmbdnaiciGTmbadTmlabadcufgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc9:fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc99fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc98fgdfaeadfRbb86bbkadcl6mbdnadc98fgocxGcxSmbaocd4cefciGhiaec98fhlabc98fhvinavadfaladfydbBdbadc98fhdaicufgimbkkaocx6mbaec9Wfhvabc9WfhoinaoadfgicxfavadfglcxfydbBdbaicwfalcwfydbBdbaiclfalclfydbBdbaialydbBdbadc9Wfgdci0mbkkadTmdadhidnadciGglTmbaecufhvabcufhoadhiinaoaifavaifRbb86bbaicufhialcufglmbkkadcl6mdaec98fhlabc98fhvinavaifgecifalaifgdcifRbb86bbaecdfadcdfRbb86bbaecefadcefRbb86bbaeadRbb86bbaic98fgimbxikkavcl6mbdnavc98fglc3Gc3Smbavalcd4cefcrGgdcdt9RhvinaiaeydbBdbaeclfheaiclfhiadcufgdmbkkalc36mbinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfaeczfydbBdbaicCfaecCfydbBdbaicKfaecKfydbBdbaic3faec3fydbBdbaecafheaicafhiavc9Gfgvci0mbkkavTmbdndnavcrGgdmbavhlxekavc94GhlinaiaeRbb86bbaicefhiaecefheadcufgdmbkkavcw6mbinaiaeRbb86bbaicefaecefRbb86bbaicdfaecdfRbb86bbaicifaecifRbb86bbaiclfaeclfRbb86bbaicvfaecvfRbb86bbaicofaecofRbb86bbaicrfaecrfRbb86bbaicwfhiaecwfhealc94fglmbkkabkk:pedbcj:GdktFFuuFFuuFFuubbbbFFuFFFuFFFuFbbbbbbjZbbbbbbbbbbbbbbjZbbbbbbbbbbbbbbjZ86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;bc;0:Gdkxebbbdbbbj:qbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(i(a),{}).then(function(x){t=x.instance,t.exports.__wasm_call_ctors()});function i(x){for(var b=new Uint8Array(x.length),d=0;d<x.length;++d){var m=x.charCodeAt(d);b[d]=m>96?m-97:m>64?m-39:m+4}for(var M=0,d=0;d<x.length;++d)b[M++]=b[d]<60?e[b[d]]:(b[d]-60)*64+b[++d];return b.buffer.slice(0,M)}function s(x){if(!x)throw new Error("Assertion failed")}function r(x){return new Uint8Array(x.buffer,x.byteOffset,x.byteLength)}var o=48,c=16;function l(x,b){var d=x.meshlets[b*4+0],m=x.meshlets[b*4+1],M=x.meshlets[b*4+2],v=x.meshlets[b*4+3];return{vertices:x.vertices.subarray(d,d+M),triangles:x.triangles.subarray(m,m+v*3)}}function f(x,b,d,m,M,v,S,_,E,y){var A=t.exports.sbrk,R=t.exports.meshopt_buildMeshletsBound(b.length,v,S),k=A(R*c),F=A(b.length*4),P=A(b.length),C=A(b.byteLength),I=A(d.byteLength),D=new Uint8Array(t.exports.memory.buffer);D.set(r(b),C),D.set(r(d),I);var U=x(k,F,P,C,b.length,I,m,M,v,S,_,E,y);D=new Uint8Array(t.exports.memory.buffer);for(var V=D.subarray(k,k+U*c),O=new Uint32Array(V.buffer,V.byteOffset,V.byteLength/4).slice(),j=0;j<U;++j){var q=O[j*4+0],ne=O[j*4+1],m=O[j*4+2],ie=O[j*4+3];t.exports.meshopt_optimizeMeshlet(F+q*4,P+ne,ie,m)}var xe=U?O[(U-1)*4+0]+O[(U-1)*4+2]:0,ye=U?O[(U-1)*4+1]+O[(U-1)*4+3]*3:0,Oe={meshlets:O,vertices:new Uint32Array(D.buffer,F,xe).slice(),triangles:new Uint8Array(D.buffer,P,ye).slice(),meshletCount:U};return A(k-A(0)),Oe}function p(x){var b=new Float32Array(t.exports.memory.buffer,x,o/4);return{centerX:b[0],centerY:b[1],centerZ:b[2],radius:b[3],coneApexX:b[4],coneApexY:b[5],coneApexZ:b[6],coneAxisX:b[7],coneAxisY:b[8],coneAxisZ:b[9],coneCutoff:b[10]}}function h(x,b,d,m){var M=t.exports.sbrk,v=[],S=M(b.byteLength),_=M(x.vertices.byteLength),E=M(x.triangles.byteLength),y=M(o),A=new Uint8Array(t.exports.memory.buffer);A.set(r(b),S),A.set(r(x.vertices),_),A.set(r(x.triangles),E);for(var R=0;R<x.meshletCount;++R){var k=x.meshlets[R*4+0],F=x.meshlets[R*4+1],P=x.meshlets[R*4+3];t.exports.meshopt_computeMeshletBounds(y,_+k*4,E+F,P,S,d,m),v.push(p(y))}return M(S-M(0)),v}function u(x,b,d,m){var M=t.exports.sbrk,v=M(o),S=M(x.byteLength),_=M(b.byteLength),E=new Uint8Array(t.exports.memory.buffer);E.set(r(x),S),E.set(r(b),_),t.exports.meshopt_computeClusterBounds(v,S,x.length,_,d,m);var y=p(v);return M(v-M(0)),y}function g(x,b,d,m,M){var v=t.exports.sbrk,S=v(o),_=v(x.byteLength),E=m?v(m.byteLength):0,y=new Uint8Array(t.exports.memory.buffer);y.set(r(x),_),m&&y.set(r(m),E),t.exports.meshopt_computeSphereBounds(S,_,b,d,E,m?M:0);var A=p(S);return v(S-v(0)),A}return{ready:n,supported:!0,buildMeshlets:function(x,b,d,m,M,v){s(x.length%3==0),s(b instanceof Float32Array),s(b.length%d==0),s(d>=3),s(m>=3&&m<=256),s(M>=1&&M<=512),v=v||0;var S=x.BYTES_PER_ELEMENT==4?x:new Uint32Array(x);return f(t.exports.meshopt_buildMeshletsFlex,S,b,b.length/d,d*4,m,M,M,v,0)},buildMeshletsFlex:function(x,b,d,m,M,v,S,_){s(x.length%3==0),s(b instanceof Float32Array),s(b.length%d==0),s(d>=3),s(m>=3&&m<=256),s(M>=1&&v<=512),s(M<=v),S=S||0,_=_||0;var E=x.BYTES_PER_ELEMENT==4?x:new Uint32Array(x);return f(t.exports.meshopt_buildMeshletsFlex,E,b,b.length/d,d*4,m,M,v,S,_)},buildMeshletsSpatial:function(x,b,d,m,M,v,S){s(x.length%3==0),s(b instanceof Float32Array),s(b.length%d==0),s(d>=3),s(m>=3&&m<=256),s(M>=1&&v<=512),s(M<=v),S=S||0;var _=x.BYTES_PER_ELEMENT==4?x:new Uint32Array(x);return f(t.exports.meshopt_buildMeshletsSpatial,_,b,b.length/d,d*4,m,M,v,S)},extractMeshlet:function(x,b){return s(b>=0&&b<x.meshletCount),l(x,b)},computeClusterBounds:function(x,b,d){s(x.length%3==0),s(x.length/3<=512),s(b instanceof Float32Array),s(b.length%d==0),s(d>=3);var m=x.BYTES_PER_ELEMENT==4?x:new Uint32Array(x);return u(m,b,b.length/d,d*4)},computeMeshletBounds:function(x,b,d){return s(b instanceof Float32Array),s(b.length%d==0),s(d>=3),h(x,b,b.length/d,d*4)},computeSphereBounds:function(x,b,d,m){return s(x instanceof Float32Array),s(x.length%b==0),s(b>=3),s(!d||d instanceof Float32Array),s(!d||d.length%m==0),s(!d||m>=1),s(!d||x.length/b==d.length/m),m=m||0,g(x,x.length/b,b*4,d,m*4)}}})();var Ig=[[.975,.95],[.975,.917],[.975,.936],[.676,.975],[.975,.951],[.975,.878],[.451,.975],[.923,.975],[.975,.561],[.975,.466],[.975,.369],[.975,.095],[.975,.78],[.975,.574],[.975,.576],[.975,.665]];function kg(a){let e=a.name,t=a.id;return/日轮 · 叶簇|摇金 · 叶梢/.test(e)?12+t%4:/Forest_pine/.test(e)?6:/柳条|垂柳/.test(e)?7:/林带 · 远树|街心 · 落叶乔木群|环路 · 遮荫|成片林|林组|远林组/.test(e)?10:/乔木 · 远林/.test(e)?2+t%2:/西城? · 乔木|Forest_(canopy|far|shade)|林缘 · (榉树|老樟|多枝|晚樱|黄栌|山枫)|行道 · (悬铃木|黄尖朴|国槐|秋日栾树)/.test(e)?/秋日|山枫|黄栌/.test(e)||e.endsWith("186")||e.endsWith("82")?4:/shade/.test(e)?t%2:[0,1,1,2,3,5][t%6]:/Forest_shrub|林下 · 分枝灌|低枝 · 女贞组|乔木 · 低灌/.test(e)?8+t%2:/花涧 · 混色宿根|林缘近景 · 软叶|长风 · 穗草带|花境 · 四时草木/.test(e)?11:-1}function cd(a){let e=kg(a);if(e<0)return;a.card=e,a.plant=!0,a.flags|=1,a.small=!1,a.bias=e>=12?1.63:1.34;let t=[],n=[],i=[],s=[],r=[],o=[],c=a.hi[0]-a.lo[0],l=a.hi[1]-a.lo[1],f=a.hi[2]-a.lo[2],p=[(a.hi[0]+a.lo[0])/2,(a.hi[1]+a.lo[1])/2,a.lo[2]],[h,u]=Ig[e],g=(e%4+.5)*.25,x=(Math.floor(e/4)+.5)*.25,b=(h+.012)*.125,d=(u+.012)*.125,m=e===10||e===11?0:a.id%6*.817;function M(y,A,R,k,F,P){t.push(y+p[0],A+p[1],R+p[2]),n.push(0,0,1),i.push(-e-1),s.push(g+k*b,x+F*d),r.push(Math.max(.36,Math.min(1,P)))}let v=e===11?2:e>=12||e===10?3:4,S=e>=12||e===10,_=e>=12?2:3;for(let y=0;y<v;y++){let A=m+Math.PI*y/v,R=Math.cos(A),k=Math.sin(A),F=t.length/3,P=f*(1-.034*(y%3)),C=e<8?1.097:1.03;for(let I=0;I<=_;I++){let D=2*I/_-1,U=Math.cos(D*1.57)*.177*(y%2?1:-1),V=c*((R*D+k*U)*.5*C),O=l*((k*D-R*U)*.5*C);if(M(V,O,-f*.014,D,-1,.51),M(V+Math.sin(A)*c*.041,O-Math.cos(A)*l*.041,P,y%2?-D:D,1,.99),y%2&&(s[s.length-4]=g-D*b),I){let j=F+(I-1)*2;o.push(j,j+2,j+3,j,j+3,j+1)}}}if(e!==11){let y=t.length/3,A=e<8?.789:.572;for(let[R,k]of[[-1,-1],[1,-1],[1,1],[-1,1]])M(c*R*.49,l*k*.49,(A-.127)*f,R,k,.81);M(0,0,Math.min(.996,A+.174)*f,0,0,1);for(let R=0;R<4;R++)o.push(y+R,y+(R+1)%4,y+4)}let E=new Et;for(let[y,A,R]of[["position",t,3],["normal",n,3],["uv",s,2],["materialId",i,1],["tone",r,1]])E.setAttribute(y,new Rt(A,R));E.setIndex(o),E.computeBoundingSphere(),a.impostor=E,a.cardCount=o.length/3,e!==11&&(a.top=E.clone(),a.top.setDrawRange(o.length-12,12))}var ro=(a,e,t)=>Math.max(e,Math.min(t,a));var ns=(a,e)=>a*1048576+e;var Pg=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],oo=(a,e,t,n)=>a.clone().set(e,t,n),wa=a=>a&&Number.isFinite(a.x)&&Number.isFinite(a.y)&&Number.isFinite(a.z);function ld(a,e){if(a-=4250,e-=1500,Math.abs(a)>2484||Math.abs(e)>1937)return!1;let t=Math.atan2(e/1750,a/2250)+Math.PI/2,n=1+.038*Math.sin(4*t)+.026*Math.sin(6*t)+.01*Math.sin(13*t)+.006*Math.sin(23*t);if(Math.hypot(a/2250,e/1750)>n*1.001)return!1;let i=Math.atan2(e/400,a/500),s=i+Math.PI/2,r=1+.069*Math.sin(5*s)+.037*Math.sin(8*i)+.015*Math.sin(12*i)+.008*Math.sin(21*s);return Math.hypot(a/500,e/400)>r*.941}var Jc=class{constructor(e,t){this.lines=new Map,this.blocks=new Map,this.wide=[];for(let n of e){let i=Math.max(.09,Number(n.width)/2),s=n.line;if(!(!Array.isArray(s)||!(i>0)||!Number.isFinite(i)))for(let r=1;r<s.length;r++){let o=s[r-1],c=s[r],l=c[0]-o[0],f=c[1]-o[1],p=c[2]-o[2],h=Math.hypot(l,f);if(!(h>1e-7)||!Number.isFinite(h+p+o[2]))continue;let u=Math.ceil(h/24),g=l/u,x=f/u,b=Math.abs(p)/h;if(b>1.65&&Math.abs(p)>.297)continue;let d=i-Math.min(.156,i*.224);for(let m=0;m<u;m++){let M=o[0]+g*m,v=o[1]+x*m,S=o[2]+p*m/u,_={x:M,y:v,z:S,dx:g,dy:x,dz:p/u,half:d,dd:1/(g*g+x*x),slope:b,first:r===1&&!m,last:r===s.length-1&&m===u-1},E=i+.39;this.put(this.lines,Math.min(M,M+g)-E,Math.min(v,v+x)-E,Math.max(M,M+g)+E,Math.max(v,v+x)+E,_)}}}for(let n of t){if(!n||n.length<6||!n.every(Number.isFinite))continue;let i={x0:Math.min(n[0],n[2]),y0:Math.min(n[1],n[3]),x1:Math.max(n[0],n[2]),y1:Math.max(n[1],n[3]),z0:Math.min(n[4],n[5]),z1:Math.max(n[4],n[5])};(i.x1-i.x0+8)*(i.y1-i.y0+8)>128e3?this.wide.push(i):this.put(this.blocks,i.x0-.29,i.y0-.29,i.x1+.29,i.y1+.29,i)}}put(e,t,n,i,s,r){for(let o=Math.floor(t/8);o<=Math.floor(i/8);o++)for(let c=Math.floor(n/8);c<=Math.floor(s/8);c++){let l=ns(o,c),f=e.get(l);f||e.set(l,f=[]),f.push(r)}}},hd=(a,e)=>ns(Math.floor(a/8),Math.floor(e/8)),Kc=class{constructor(){this.byId=new Map,this.fine=new Map,this.coarse=new Map,this.any=new Set,this.buffers=[],this.offsets=[],this.stamp=0}remove(e){let t=this.byId.get(e);if(!t)return!1;for(let n of t)n.set.delete(n),n.map&&!n.set.size&&n.map.delete(n.key);return this.byId.delete(e),this.buffers.length=this.offsets.length=0,!0}attach(e,t,n,i){let s=i?.elements||i||Pg;if(!t||t.length%3||n&&n.length%3||s.length!==16)throw new TypeError("Expected xyz positions, triangle indices, and a Matrix4");let r=t.length/3,o=new Float64Array(t.length);for(let d=0;d<t.length;d+=3){let m=t[d],M=t[d+1],v=t[d+2];o[d]=s[0]*m+s[4]*M+s[8]*v+s[12],o[d+1]=s[1]*m+s[5]*M+s[9]*v+s[13],o[d+2]=s[2]*m+s[6]*M+s[10]*v+s[14]}let c=Math.floor((n?n.length:r)/3),l=new Float64Array(c*18),f=new Uint32Array(c),p=new Map,h=new Map,u=[],g=0;for(let d=0;d<c;d++){let m=d*3,M=n?n[m]:m,v=n?n[m+1]:m+1,S=n?n[m+2]:m+2;if(M>=r||v>=r||S>=r)continue;let _=g*18;for(let q=0;q<3;q++)l[_+q]=o[M*3+q],l[_+q+3]=o[v*3+q],l[_+q+6]=o[S*3+q];let E=l[_+3]-l[_],y=l[_+4]-l[_+1],A=l[_+5]-l[_+2],R=l[_+6]-l[_],k=l[_+7]-l[_+1],F=l[_+8]-l[_+2],P=y*F-A*k,C=A*R-E*F,I=E*k-y*R,D=Math.sqrt(P*P+C*C+I*I);if(!(D>1e-11)||!Number.isFinite(D))continue;l[_+9]=P/D,l[_+10]=C/D,l[_+11]=I/D;for(let q=0;q<3;q++)l[_+12+q]=Math.min(l[_+q],l[_+3+q],l[_+6+q]),l[_+15+q]=Math.max(l[_+q],l[_+3+q],l[_+6+q]);g++;let U=l[_+15]-l[_+12],V=l[_+16]-l[_+13],O=Math.max(U,V)>13?16:2;if(Math.max(U,V)>440||(U+16)*(V+16)>32768){u.push(_);continue}let j=O===2?p:h;for(let q=Math.floor((l[_+12]-1e-7)/O);q<=Math.floor((l[_+15]+1e-7)/O);q++)for(let ne=Math.floor((l[_+13]-1e-7)/O);ne<=Math.floor((l[_+16]+1e-7)/O);ne++){let ie=ns(q,ne),xe=j.get(ie);xe||j.set(ie,xe=[]),xe.push(_)}}this.remove(e);let x=[],b=(d,m,M)=>{let v=M?M.get(d):this.any;v||M.set(d,v=new Set);let S={set:v,key:d,map:M,data:l,seen:f,list:Uint32Array.from(m)};v.add(S),x.push(S)};for(let[d,m]of p)b(d,m,this.fine);for(let[d,m]of h)b(d,m,this.coarse);return u.length&&b(null,u,null),g&&this.byId.set(e,x),g}collect(e){if(e)for(let t of e){let{data:n,seen:i,list:s}=t;for(let r=0;r<s.length;r++){let o=s[r],c=o/18;i[c]!==this.stamp&&(i[c]=this.stamp,!(n[o+12]>this.x1||n[o+15]<this.x0||n[o+13]>this.y1||n[o+16]<this.y0||n[o+14]>this.z1||n[o+17]<this.z0)&&(this.buffers.push(n),this.offsets.push(o)))}}}scan(e,t){let n=Math.floor(this.x0/t),i=Math.floor(this.x1/t),s=Math.floor(this.y0/t),r=Math.floor(this.y1/t);if((i-n+1)*(r-s+1)>e.size+250)for(let o of e.values())this.collect(o);else for(let o=n;o<=i;o++)for(let c=s;c<=r;c++)this.collect(e.get(ns(o,c)))}query(e,t,n,i,s,r){if(this.buffers.length=this.offsets.length=0,!!this.byId.size){if(++this.stamp===4294967295){for(let o of this.byId.values())o[0].seen.fill(0);this.stamp=1}this.x0=e,this.x1=i,this.y0=t,this.y1=s,this.z0=n,this.z1=r,this.collect(this.any),this.scan(this.fine,2),this.scan(this.coarse,16)}}};function fd(a,e,t,n,i){let s=Math.abs(a[e+9]),r=Math.abs(a[e+10]),o=Math.abs(a[e+11]),c=e,l=e+1,f=t,p=n;o<Math.max(s,r)&&(s>r?(c=e+2,f=i):(l=e+2,p=i));let h=(a[c+3]-a[c])*(p-a[l])-(a[l+3]-a[l])*(f-a[c]),u=(a[c+6]-a[c+3])*(p-a[l+3])-(a[l+6]-a[l+3])*(f-a[c+3]),g=(a[c]-a[c+6])*(p-a[l+6])-(a[l]-a[l+6])*(f-a[c+6]);return h>-1e-7&&u>-1e-7&&g>-1e-7||h<1e-7&&u<1e-7&&g<1e-7}function dd(a,e,t,n,i,s){let r=0;for(let o=0,c=t-1;o<t;c=o++){let l=e+3*c,f=e+3*o,p=a[l+2],h=a[f+2],u=i*(p-n)>=0,g=i*(h-n)>=0;if(u!==g){let x=(n-p)/(h-p);s[r++]=a[l]+x*(a[f]-a[l]),s[r++]=a[l+1]+x*(a[f+1]-a[l+1]),s[r++]=n}g&&(s[r++]=a[f],s[r++]=a[f+1],s[r++]=h)}return r/3}function Fg(a,e,t,n,i,s,r,o,c){let l=0,f=o;for(let p=0;p<3;p++){let h=(p===0?a.x0:p===1?a.y0:a.z0)-c,u=(p===0?a.x1:p===1?a.y1:a.z1)+c,g=p===0?e:p===1?t:n,x=p===0?i:p===1?s:r;if(Math.abs(x)<1e-7){if(g<h||g>u)return o}else{let b=(h-g)/x,d=(u-g)/x;if(l=Math.max(l,Math.min(b,d)),f=Math.min(f,Math.max(b,d)),f<l)return o}}return l}function Ng(a,e,t,n,i,s,r,o,c,l){let f=a[e+9],p=a[e+10],h=a[e+11],u=f*(t-a[e])+p*(n-a[e+1])+h*(i-a[e+2]),g=f*s+p*r+h*o;if(Math.abs(u)>l&&(u*g>=0||Math.abs(u)-l>Math.abs(g)*c))return c;if(u*g<0){let x=Math.max(0,(Math.abs(u)-l)/Math.abs(g)),b=u+g*x;if(x<=c&&fd(a,e,t+s*x-f*b,n+r*x-p*b,i+o*x-h*b))return x}for(let x=0;x<3;x++){let b=e+3*x,d=e+3*((x+1)%3),m=a[d]-a[b],M=a[d+1]-a[b+1],v=a[d+2]-a[b+2],S=t-a[b],_=n-a[b+1],E=i-a[b+2],y=m*m+M*M+v*v;if(y<1e-7*1e-7)continue;let A=m*S+M*_+v*E,R=m*s+M*r+v*o,k=S*s+_*r+E*o,F=S*S+_*_+E*E-l*l,P=1-R*R/y,C=k-A*R/y,I=F-A*A/y,D=C*C-P*I;if(P>1e-7&&C<0&&D>=0){let U=Math.max(0,(-C-Math.sqrt(D))/P),V=A+R*U;U<c&&V>=0&&V<=y&&(c=U)}D=k*k-F,k<0&&D>=0&&(c=Math.min(c,Math.max(0,-k-Math.sqrt(D))))}return c}var co=class{constructor({paths:e=[],blockers:t=[]}={}){this.plan=new Jc(e,t),this.tris=new Kc,this._low=new Float64Array(18),this._high=new Float64Array(18),this._nx=this._ny=0,this._depth=0,this._ground=0,this._onPath=!1,this._nearWater=!1,this._narrow=!1,this._wallSet=new Set}attach(e,t,n,i){return this.tris.attach(e,t,n,i)}detach(e){return this.tris.remove(e)}_path(e,t,n,i,s,r){let o=this.plan.lines.get(hd(e,t)),c=!1,l=1/0,f=1/0;if(this._nx=this._ny=0,this._narrow=!1,o)for(let p of o){let h=((e-p.x)*p.dx+(t-p.y)*p.dy)*p.dd,u=ro(h,0,1),g=p.z+p.dz*u,x=g-n;if(x>i||x<-s||r&&g<6.185)continue;let b=e-(p.x+u*p.dx),d=t-(p.y+u*p.dy),m=b*b+d*d,M=p.half;if((r||p.slope>.14)&&(p.first&&h<0||p.last&&h>1)&&Math.abs(h-u)/Math.sqrt(p.dd)>.143&&(M=.143),m>M*M+1e-7){if(!c&&m<(M+.292)**2){let S=Math.sqrt(m);S-M<f&&(f=S-M,this._nx=-b/S,this._ny=-d/S)}continue}let v=m+.085*x*x;v<l&&(c=!0,l=v,this._ground=g,this._narrow=p.half<.76)}return c}_surface(e,t,n,i=.297,s=.35){let r=ld(e,t);this._nearWater=r;let o=this._path(e,t,n,i,s,r);if(this._onPath=o,o)return!0;if(r)return!1;let{offsets:c,buffers:l}=this.tris,f=1/0;for(let p=0;p<c.length;p++){let h=l[p],u=c[p],g=h[u+11];if(Math.abs(g)<.681||e<h[u+12]-1e-7||e>h[u+15]+1e-7||t<h[u+13]-1e-7||t>h[u+16]+1e-7)continue;let x=h[u+2]-(h[u+9]*(e-h[u])+h[u+10]*(t-h[u+1]))/g,b=x-n;if(b>i||b<-s||!fd(h,u,e,t,x)||x>0&&r&&x<6.2)continue;let d=-x;d<f&&(f=d,this._ground=x)}return f!==1/0}_contact(e,t,n){n>this._depth&&(this._nx=e,this._ny=t,this._depth=n)}_block(e,t,n,i,s,r){if(e.z0>=s||e.z1<=i)return;let o=t-ro(t,e.x0,e.x1),c=n-ro(n,e.y0,e.y1),l=o*o+c*c;if(!(l>=r*r))if(l>1e-7*1e-7){let f=Math.sqrt(l);this._contact(o/f,c/f,r-f)}else{let f=t-e.x0,p=e.x1-t,h=n-e.y0,u=e.y1-n,g=Math.min(f,p,h,u);this._contact(g===f?-1:g===p?1:0,g===h&&g!==f&&g!==p?-1:g===u&&g!==f&&g!==p?1:0,r+g)}}_obstacle(e,t,n,i,s,r,o){if(e[t+17]<=s||e[t+14]>=r||n+o<=e[t+12]||n-o>=e[t+15]||i+o<=e[t+13]||i-o>=e[t+16])return;let c=dd(e,t,3,s,1,this._low);if(c<2||(c=dd(this._low,0,c,r,-1,this._high),c<2))return;let l=this._high,f=0,p=0,h=1/0,u=!1,g=!1,x=0,b=0;for(let m=0,M=c-1;m<c;M=m++){let v=l[3*M],S=l[3*M+1],_=l[3*m]-v,E=l[3*m+1]-S,y=n-v,A=i-S,R=_*A-E*y;R>1e-7?u=!0:R<-1e-7&&(g=!0);let k=_*_+E*E;if(k<1e-14)continue;let F=ro((y*_+A*E)/k,0,1),P=y-_*F,C=A-E*F,I=P*P+C*C;I<h&&(h=I,f=P,p=C,x=-E,b=_)}let d=Math.abs(e[t+11])>1e-7&&!(u&&g);if(!(!d&&h>=o*o))if(h>1e-7*1e-7&&Number.isFinite(h)){let m=Math.sqrt(h),M=d?-1/m:1/m;this._contact(f*M,p*M,d?o+m:o-m)}else{let m=Math.hypot(x,b)||1;this._contact(x/m,b/m,o)}}_clear(e,t,n){let i=n+.297,s=n+1.775,r=this._narrow?.171:.205;this._depth=0,this._nx=this._ny=0;let o=this.plan.blocks.get(hd(e,t));if(o)for(let f of o)this._block(f,e,t,i,s,r);for(let f of this.plan.wide)this._block(f,e,t,i,s,r);let{offsets:c,buffers:l}=this.tris;for(let f=0;f<c.length;f++)this._obstacle(l[f],c[f],e,t,i,s,r);return this._depth<1e-5}_probe(e){let{x:t,y:n,z:i}=e;return this.tris.query(t-.205,n-.205,i-.35,t+.205,n+.205,i+1.775+.297),this._surface(t,n,i)}floor(e){return wa(e)?this._probe(e)?this._ground:e.z:0}safe(e){return!!(wa(e)&&this._probe(e)&&this._clear(e.x,e.y,this._ground))}recover(e,t){if(!wa(e))return null;let{x:n,y:i,z:s}=e,r=p=>wa(p)&&Math.abs(p.z-s)<.29&&this.safe(p)&&Math.abs(this._ground-s)<.29;if(r(t)&&Math.hypot(t.x-n,t.y-i)<.39)return oo(e,t.x,t.y,this._ground);if(!this._probe(e)||this._clear(n,i,this._ground))return null;let o=this._nx,c=this._ny,l=Math.hypot(o,c);if(!(l>1e-6))return null;let f=e.clone();for(let p of[.044,.091,.145,.219,.274])if(f.set(n+o*p/l,i+c*p/l,s),r(f))return f.z=this._ground,f;return null}_landing(e,t,n){return this._depth=0,this._surface(e,t,n)?this._clear(e,t,this._ground)?this._ground:NaN:NaN}step(e,t,n){if(!wa(e))return e.clone();let{x:i,y:s,z:r}=e,o=Number(t?.x??0),c=Number(t?.y??0),l=Math.hypot(o,c);if(!Number.isFinite(l))return e.clone();if(this._probe(e)&&(r=this._ground),l<1e-7)return oo(e,i,s,r);let f=Math.max(1,Math.ceil(l/.107),Math.min(10,Math.ceil((Number.isFinite(n)?n:0)/.041))),p=o/f,h=c/f,u=.205+.112;for(let g=0;g<f;g++){this.tris.query(i-u,s-u,r-.35,i+u,s+u,r+1.775+.297);let x=p,b=h,d=this._landing(i+x,s+b,r);if(!Number.isFinite(d)){let m=this._nx,M=this._ny,v=this._depth,S=m*x+M*b;if(S<-1e-7){let _=v>0?Math.min(-S,v+34e-6):-S;x+=_*m,b+=_*M,d=this._landing(i+x,s+b,r),!Number.isFinite(d)&&v>0&&(x=p-S*m,b=h-S*M,d=this._landing(i+x,s+b,r))}if(!Number.isFinite(d))for(let _=0;_<2;_++){let E=_?Math.abs(p)<Math.abs(h):Math.abs(p)>=Math.abs(h);if(x=E?p:0,b=E?0:h,!(x*x+b*b<1e-7*1e-7)&&(d=this._landing(i+x,s+b,r),Number.isFinite(d)))break}if(!Number.isFinite(d)){let _=0,E=1,y=r;for(let A=0;A<5;A++){let R=(_+E)*.5,k=this._landing(i+p*R,s+h*R,r);Number.isFinite(k)?(_=R,y=k):E=R}i+=p*_,s+=h*_,r=y;break}}if(Math.abs(x)+Math.abs(b)<1e-7)break;i+=x,s+=b,r=d}return oo(e,i,s,r)}camera(e,t){if(!wa(e)||!wa(t))return e.clone();let{x:n,y:i,z:s}=e,r=t.x-n,o=t.y-i,c=t.z-s,l=Math.hypot(r,o,c);if(l<1e-7)return t.clone();let f=r/l,p=o/l,h=c/l,u=Math.min(n,t.x)-.153,g=Math.max(n,t.x)+.153,x=Math.min(i,t.y)-.153,b=Math.max(i,t.y)+.153,d=l,m=this._wallSet;m.clear();for(let P of this.plan.wide)m.add(P);let M=Math.floor(u/8),v=Math.floor(g/8),S=Math.floor(x/8),_=Math.floor(b/8);if((v-M+1)*(_-S+1)<this.plan.blocks.size+128)for(let P=M;P<=v;P++)for(let C=S;C<=_;C++){let I=this.plan.blocks.get(ns(P,C));if(I)for(let D of I)m.add(D)}else for(let P of this.plan.blocks.values())for(let C of P)m.add(C);for(let P of m)d=Fg(P,n,i,s,f,p,h,d,.153);this.tris.query(u,x,Math.min(s,t.z)-.153,g,b,Math.max(s,t.z)+.153);let{offsets:E,buffers:y}=this.tris;for(let P=0;P<E.length&&d>0;P++)d=Ng(y[P],E[P],n,i,s,f,p,h,d,.153);let A=s-1.57,R=!1,k=Math.max(1,Math.ceil(d/.18));for(let P=0;P<=k&&d>0;P++){let C=d*P/k,I=n+f*C,D=i+p*C,U=s+h*C,V=ld(I,D);if(V&&U<6+.153){d=Math.max(0,C-d/k);break}if(this._path(I,D,A,R?.317:.574,R?.375:.492,V)&&(R=!0,A=this._ground,U<A+.153)){d=Math.max(0,C-d/k);break}}if(d>=l)return t.clone();let F=Math.max(0,d-.018);return oo(e,n+f*F,i+p*F,s+h*F)}};var ud=Math.sqrt,$t=Math.max,Bn=Math.min,Yc=a=>new Promise(e=>setTimeout(e,a));async function Qc(a,e=null){let t=!e,n=t?3:2,i=a.startsWith("layout-");if(!/^(scene|(layout|g)-[0-9a-f]{14})\.bin$/.test(a))throw Error("城市资源编号无效");for(let s=0;s<n;s++){let r=new AbortController,o=r.signal,c=()=>r.abort(),l=setTimeout(c,(i?23500:t?12300:19400)+s*3e3);e&&e.addEventListener("abort",c,{once:!0});try{if(e?.aborted)throw new DOMException("Cancelled","AbortError");let f="./city/"+a+(s?"?retry="+s:""),p=await fetch(f,{signal:o,cache:s?"reload":a==="scene.bin"?"no-cache":"default",priority:t?"high":"auto"});if(!p.ok)throw Error("资源 "+p.status+" · "+a);let h=await p.arrayBuffer();if(!h.byteLength)throw Error("未收到城市数据");if(new Uint8Array(h)[0]!==31)return h;let u=new Blob([h]).stream().pipeThrough(new DecompressionStream("gzip"));return await new Response(u).arrayBuffer()}catch(f){if(e?.aborted||s+1===n)throw f;await Yc(390*2**s)}finally{clearTimeout(l),e&&e.removeEventListener("abort",c)}}}async function vd(){return await so.ready,JSON.parse(new TextDecoder().decode(await Qc("scene.bin")))}function Dg(a,e,t,n){let i=new DataView(a.buffer,a.byteOffset+e,24),s=i.getUint8(5),r=i.getUint32(8,!0),o=i.getUint32(12,!0),c=i.getUint32(16,!0),l=i.getUint32(20,!0),f=e+24,p=new Uint8Array(r*s),h=new Uint32Array(o);so.decodeVertexBuffer(p,r,s,a.subarray(f,f+c)),so.decodeIndexBuffer(new Uint8Array(h.buffer),o,4,a.subarray(f+c,f+c+l));let u=s===16,g=s===20,x=t.lo,b=t.hi.map((P,C)=>(P-x[C])/(u?16777215:65535)),d=new Uint16Array(p.buffer),m=new Int8Array(p.buffer),M=new Float32Array(r*3),v=new Int8Array(r*3),S=new Uint8Array(r),_=new Uint16Array(r),E=new Uint8Array(r),y=g?new Uint8Array(r*4):null,A=g?new Uint8Array(r*4):null,R=!1;for(let P=0,C=0;P<r;P++,C+=s){let I=C>>1;for(let U=0;U<3;U++)M[3*P+U]=x[U]+b[U]*(u?d[I+U]*256+p[C+12+U]:d[I+U]),v[3*P+U]=m[C+8+U];let D=_[P]=d[I+3];if(S[P]=p[C+11],n[D]===2&&t.kind!=="plant"&&t.kind!=="traffic"&&t.kind!=="person"&&!g&&!(t.flags&32)&&(E[P]=1,R=!0),g)for(let U=0;U<4;U++)y[P*4+U]=p[C+12+U],A[P*4+U]=p[C+16+U]}let k=new Et;k.setAttribute("position",new ft(M,3)),k.setAttribute("normal",new ft(v,3,!0)),k.setAttribute("materialId",new ft(_,1)),k.setAttribute("tone",new ft(S,1,!0)),g&&(k.setAttribute("joint",new ft(y,4)),k.setAttribute("weight",new ft(A,4,!0)));let F=h;if(R){let P=0;for(let U=0;U<o;U+=3)E[h[U]]&&(P+=3);let C=new Uint32Array(o),I=0,D=o-P;for(let U=0;U<o;U+=3){let V=E[h[U]],O=V?D:I;C[O]=h[U],C[O+1]=h[U+1],C[O+2]=h[U+2],V?D+=3:I+=3}o>P&&k.addGroup(0,o-P,0),P&&k.addGroup(o-P,P,1),F=C}return k.setIndex(new ft(r<65535?new Uint16Array(F):F,1)),k.userData={hasGlass:R,bytes:r*(18+(g?8:0))+o*(r<65535?2:4)},k.boundingBox=new rn(new G(...t.lo),new G(...t.hi)),k.boundingSphere=k.boundingBox.getBoundingSphere(new pn),[k,f+c+l]}var Zc=class{constructor(e,t){this.db=e,this.onload=t,this.types=e.palette.map(n=>n[12]),this.state=e.blocks.map(([n,i],s)=>({name:n,len:i,n:s,state:0,score:0,next:0,tries:0,loadedAt:0,keys:[],size:0})),this.epoch=1,this.active=new Set,this.ready=new Map,this.running=0,this.queue=new Set,this.bytes=0,this.received=0,this.failure=0,this.maxMemory=matchMedia("(pointer:coarse)").matches?175*1024*1024:500*1024*1024}get(e,t){let n=this.ready.get(e*8+t);return n&&(this.state[n.block].last=performance.now()),n?.geometry}request(e,t,n){let i=this.state[this.db.archive[e].lods[t][1]];if(i.epoch=this.epoch,i.state===2){i.last=performance.now();return}i.state===1||i.next>performance.now()||(i.score=$t(i.score,n),this.queue.add(i))}pump(){if(this.running>=6||!this.queue.size)return;let e=Array.from(this.queue).sort((t,n)=>n.score-t.score);for(let t of e){if(this.running>=6)break;this.queue.delete(t),t.state===0&&(this.running++,t.state=1,t.score=0,t.controller=new AbortController,this.active.add(t),this.load(t).catch(n=>{if(t.controller.signal.aborted){t.state=0,t.next=0,this.onload();return}t.tries<2&&console.warn("重试",t.n,n.message),t.state=0,t.tries++,t.next=performance.now()+Bn(3e4,650*2**t.tries),t.tries===3&&this.failure++,this.onload()}).finally(()=>{this.running--,this.active.delete(t),t.controller=null,this.pump()}))}}async load(e){let t=await Qc(e.name,e.controller.signal),n=new Uint8Array(t),i=new DataView(t),s=0,r=performance.now(),o=[];if(!t.byteLength)throw Error("无几何数据");for(;this.inDecode;)await Yc(1);this.inDecode=!0;try{for(;s<n.length;){let c=i.getUint32(s,!0),l=i.getUint8(s+4),f=this.db.archive[c];if(!f||f.lods[l]?.[1]!==e.n||i.getUint32(s+12,!0)!==f.lods[l][0]*3)throw Error("街区数据不一致");if(e.controller.signal.aborted)throw new DOMException("Cancelled","AbortError");let[p,h]=Dg(n,s,f,this.types),u=c*8+l;o.push([u,p]),s=h,performance.now()-r>5&&s<n.length&&(await Yc(0),r=performance.now())}if(s!==n.length)throw Error("街区数据不完整");for(let[c,l]of o)this.ready.set(c,{geometry:l,block:e.n}),e.keys.push(c),e.size+=l.userData.bytes}finally{this.inDecode=!1}e.last=performance.now(),e.state=2,this.bytes+=e.size,this.received+=e.len,e.tries>=3&&(this.failure=$t(0,this.failure-1)),e.tries=0,e.next=0,this.onload()}release(){if(this.bytes<this.maxMemory)return;let e=performance.now(),t=this.state.filter(n=>n.state===2&&e-n.last>7500).sort((n,i)=>n.last-i.last);for(let n of t){if(this.bytes<this.maxMemory*.85)break;for(let i of n.keys)this.ready.get(i)?.geometry.dispose(),this.ready.delete(i);this.bytes-=n.size,n.state=0,n.keys=[],n.size=0}}};function pd(a,e,t){let n=e*13+1;return t.set(a[n],a[n+1],a[n+2],a[n+3],a[n+4],a[n+5],a[n+6],a[n+7],a[n+8],a[n+9],a[n+10],a[n+11],0,0,0,1)}var bd=new Ye,md=new G,gd=new xa,xd=new Ye,yd=[{cut:4.1,lod:.58,budget:835e3,calls:438,ratio:.85},{cut:1.86,lod:1,budget:2e6,calls:1e3,ratio:1.2},{cut:1.19,lod:1.487,budget:48e5,calls:1650,ratio:1.7}],lo=class{constructor(e,t,n,i=1){this.db=e,this.scene=t,this.materials=n,this.quality=i,this.blocker=new co(e.nav),this.blocks=new Zc(e,()=>{this.dirty=!0}),this.motion=[],this.dynamic=new Map,this.groups=new Map,this.objects=[],this.stamp=0,this.dirty=!0,this.frameId=0,this.collision=new Map,this.collisionVersion=0,this.nextPosition=new G(1e6,1e6,1e6),this.faces=0,this.triangleLimit=0,this.changes=0,this.loaded=0,this.lastQuery=0,this.lastEye=new G(1e7,1e7,1e7),this.lastDir=new G}async init(){let e=this.db,t=await Qc(e.index[0]);this.inst=new Float32Array(t),this.keys=new Uint32Array(t);let n=this.inst,i=e.count;if(t.byteLength!==i*52)throw Error("城市坐标未完整载入");let s=this.boxes=new Float32Array(i*8),r=this.objects;for(let[o,c]of Object.entries(e.archive)){let l=c.lo.map((h,u)=>(h+c.hi[u])*.5),f=c.lo.map((h,u)=>(c.hi[u]-h)*.5);c.id=+o,c.plant=c.kind==="plant"||c.kind==="tree",c.small=["person","herb","traffic"].includes(c.kind);let p=c.kind==="tree"?.48:c.kind==="plant"?.53:c.kind==="herb"?.59:c.kind==="person"?.78:c.kind==="ink"?3.77:c.flags&4?1.726:1;c.bias=p,c.guide=c.flags&8,c.maxLod=c.lods.length-1,c.world=c.flags&2,cd(c),r[o]=c;for(let h=c.rs;h<c.rs+c.refTotal;h++){let u=h*8,g=h*13+1;for(let x=0;x<3;x++,g+=4)s[u+x]=n[g]*l[0]+n[g+1]*l[1]+n[g+2]*l[2]+n[g+3],s[u+3+x]=Math.abs(n[g])*f[0]+Math.abs(n[g+1])*f[1]+Math.abs(n[g+2])*f[2];s[u+6]=Math.hypot(s[u+3],s[u+4],s[u+5])}}for(let[o,c,l,f]of e.motion){let p=r[this.keys[13*o]],h=pd(this.inst,o,new Ye);this.motion.push({id:o,name:c,owner:l,data:p.name,meta:f,matrix:h})}if(globalThis.__academyTraffic){this.traffic=new globalThis.__academyTraffic(e.traffic,this.motion);for(let o of this.motion)o.moving&&this.dynamic.set(o.id,o)}return this.choices=new Int8Array(i),this.choices.fill(-1),this.scores=new Float32Array(i),this.dist=new Float32Array(i),this.query=[],this}at(e,t){let n=this.dynamic.get(e);return n?t.copy(n.matrix):pd(this.inst,e,t)}available(e,t){return this.blocks.get(e,t)}prime(e){this.blocks.request(e,0,1e12),this.blocks.pump()}updateTraffic(e,t,n){if(this.traffic){this.traffic.update(e,t,n);for(let[i,s]of this.dynamic){let r=s.matrix.elements,o=i*8;this.boxes[o]=r[12],this.boxes[o+1]=r[13],this.boxes[o+2]=r[14]+.688}for(let i of this.groups.values())if(i.moving?.length){for(let[s,r]of i.moving)i.o.setMatrixAt(s,r.matrix);i.o.instanceMatrix.needsUpdate=!0}}}clearQueue(){this.blocks.epoch++,this.blocks.queue.clear(),this.dirty=!0,this.lastEye.x=1e7,this.stamp=0}choose(e,t,n=null,i=!1){let s=performance.now(),r=s-this.stamp,o=e.position,c=e.getWorldDirection(md);if(!i&&r<(this.quality===0?124:79)||!i&&!this.dirty&&this.lastEye.distanceToSquared(o)<.07&&this.lastDir.dot(c)>.99994&&r<1070)return;this.stamp=s,this.lastEye.copy(o),this.lastDir.copy(c),this.dirty=!1;let l=yd[this.quality],f=this.quality===0?.77:1,p=gd.setFromProjectionMatrix(xd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)).planes,h=this.boxes,u=this.keys,g=this.objects,x=$t(560,Bn(t,1100))*l.lod/(2*Math.tan(e.fov*Math.PI/360)),b=this.scores,d=this.dist,m=this.choices,M=this.query;M.length=0;let v=[],S=o.x,_=o.y,E=o.z,y=this.db.count;this.blocks.queue.clear();let A=n||o,R=A.x,k=A.y,F=A.z;for(let P=0;P<y;P++){let C=u[P*13],I=g[C];if(!I)continue;let D=P*8,U=h[D],V=h[D+1],O=h[D+2],j=h[D+6],q=U-S,ne=V-_,ie=O-E,xe=q*q+ne*ne+ie*ie,ye=E>870&&I.impostor&&(I.card>=12||I.card<8||I.card===10)&&j>4.87;if(!ye&&I.plant&&xe>211e5*f&&!(I.flags&16)&&I.kind!=="tree"||I.small&&xe>(I.kind==="traffic"?49e5:77e4)*f&&j<56)continue;let Oe=h[D+3],Y=h[D+4],ee=h[D+5],se=$t(Math.abs(q)-Oe,Math.abs(ne)-Y,Math.abs(ie)-ee,0),Pe=!1;if(n&&!(I.flags&1)&&Math.abs(U-R)<Oe+10.5&&Math.abs(V-k)<Y+10.5&&Math.abs(O-F)<ee+10.5&&(Pe=!0,v.push(P)),!Pe){if(xe>100&&j*x<(ye?.15:l.cut*.56)*ud(xe)&&!I.guide)continue;if(xe>(j+26)**2){let mt=!1;for(let St=0;St<6;St++){let st=p[St],dt=st.normal;if(dt.x*U+dt.y*V+dt.z*O+st.constant<-(j*1.18+9)){mt=!0;break}}if(mt)continue}}let ge=ud(xe),Ne=j*x/(ge+.41);if(!Pe&&!ye&&I.plant&&se>58&&Ne<l.cut*2.3&&!(I.flags&16))continue;let bt=I.kind==="ink",Be=(q*c.x+ne*c.y+ie*c.z)/(ge+.01),qe=I.bias*(Be<0&&se>12?.25:Be<.32&&se>12?.69:1),De=Bn(Ne,5e3)*qe/(1+Bn(19e3,se)*.00108);I.guide&&(De+=768),se<24&&(De+=$t(9,(25-se)*2)*qe),se<9&&(De+=121),Pe&&(De+=138),bt&&(De+=34),I.small&&se>53&&(De*=.71),I.plant&&!I.guide&&(De*=I.kind==="tree"?.855:.819),I.flags&4&&(De*=1.35),I.flags&2&&se<68&&(De+=40);let Ce=I.maxLod;Ce&&(I.plant?(Ce=se<9&&Ne>201?Ce:se<38&&Ne>82?$t(1,Ce-1):se<147&&Ne>24?1:0,I.kind==="tree"&&(Ce=se<36?Bn(Ce,2):se<146?1:0)):I.kind==="ink"?Ce=se<158?Ce:0:I.guide?Ce=se<3&&j<1250?Ce:0:I.small?Ce=se<(I.kind==="traffic"?32:11)?Ce:se<133?1:0:I.world?Ce=se<149?Ce:se<580?1:0:I.kind==="water"?Ce=se<50?Ce:se<380?1:0:I.kind==="tower"||I.flags&32?Ce=se<218*l.lod?Ce:se<670*l.lod?Bn(1,Ce):0:Ce=se<89*l.lod&&Ne>37||se<24?Ce:se<310*l.lod&&Ne>18?1:0,I.plant&&I.maxLod>0&&se<125&&Ne>18&&(Ce=I.maxLod),I.flags&32&&se<1340&&I.maxLod>1&&(Ce=$t(1,Ce)),I.flags&4&&!I.plant&&se<190*l.lod&&(Ce=I.maxLod),Pe&&(Ce=I.maxLod)),m[P]=Bn(I.maxLod,Ce),b[P]=De,d[P]=se,M.push(P)}M.sort((P,C)=>b[C]-b[P]),this.build(M,v,n,s,E>870)}build(e,t,n,i,s){let r=yd[this.quality],o=r.calls,c=this.triangleLimit||r.budget,l=this.scores,f=this.dist,p=this.objects,h=this.keys,u=this.choices,g=new Map,x=0,b=0,d=0,m=0,M=0,v=0,S=[119e3,284e3,498e3][this.quality]*(s?1.15:1),_=this.quality===2?2.3:1.85;for(let y of e){let A=h[y*13],R=p[A],k=l[y],F=f[y],P=(R.guide||F<9||R.flags&4&&F<141)&&!R.plant;if(R.impostor){if(!s&&this.quality===0&&R.card<12&&F>(R.card===10?1200:579)&&k<5.1||!s&&F>1780&&R.card<12&&R.card!==10&&l[y]<1.45||F>390&&(R.card===8||R.card===9||R.card===11))continue;let ne=s&&F>1850&&R.top;if(v>=S&&F>120&&R.card<12)continue;let ie=A*8+(ne?6:7),xe=g.get(ie);xe||g.set(ie,xe={id:A,geo:ne||R.impostor,ids:[]}),xe.ids.push(y),M++;let ye=ne?4:R.cardCount;m+=ye,v+=ye,x+=ye*.51;continue}if((g.size>o||x>c*1.12)&&!P)continue;let C=u[y],I=$t(1500,c-x);if(R.plant&&F>34&&x>c*.52&&(C=0),R.plant&&F>171&&x>c*.76&&R.kind!=="tree")continue;R.kind==="person"&&F>38&&(C=Bn(1,C));let D=R.lods[C][0];for(;C>0&&(D>I||D>c*.129&&F>17&&!(R.flags&4))&&!P;)D=R.lods[--C][0];if(x>c*_&&P&&!R.guide&&F>4.7&&(C=0),F>1300&&!R.guide&&x>c*.835&&k<5)continue;let U=C,V=null;for(;U>=0&&!(V=this.blocks.get(A,U));U--);if(!V){for(let ne=C+1;ne<=R.maxLod&&!(R.lods[ne][0]>$t(175,2.2*D));ne++)if(V=this.blocks.get(A,ne)){U=ne;break}}V?U<C&&this.blocks.request(A,C,8+Math.min(340,k)+(F<35?168:0)):(this.blocks.request(A,0,100+Math.min(k,5e3)+(P?1600:0)),C>0&&P&&this.blocks.request(A,C,300+Math.min(k,1e3)));let O=Bn(220,k+1);if(d+=O,!V){x+=R.lods[C][0];continue}b+=O*(C<=U?1:.813);let j=A*8+U,q=g.get(j);q||g.set(j,q={id:A,geo:V,ids:[]}),q.ids.push(y),x+=R.lods[U][0],m+=R.lods[U][0],M++}for(let y of this.blocks.active)y.epoch!==this.blocks.epoch&&y.controller.abort();this.blocks.pump();let E=!1;for(let[y,A]of this.groups)g.has(y)||(this.scene.remove(A.o),A.o.dispose(),this.groups.delete(y),E=!0);this.renderNames=[];for(let[y,A]of g){let R=A.ids.length,k=p[A.id],F=this.groups.get(y);if(!F||F.capacity<R||F.o.geometry!==A.geo){F&&(this.scene.remove(F.o),F.o.dispose());let C=R<3?R:2**Math.ceil(Math.log2(R)),I=new Fi(A.geo,A.geo.userData.hasGlass?this.materials.gloss:this.materials.solid,C);I.name=k.name,I.frustumCulled=!1,I.matrixAutoUpdate=!1,I.instanceMatrix.setUsage(vc),I.renderOrder=k.kind==="earth"?-2:0,this.scene.add(I),F={o:I,capacity:C,moving:[]},this.groups.set(y,F)}let P=F.sites;if(P&&P.length===R){let C=!0;for(let I=0;I<R;I++)if(A.ids[I]!==P[I]){C=!1;break}if(C)continue}E=!0,F.sites=A.ids,F.o.count=R,F.moving.length=0;for(let C=0;C<R;C++){let I=A.ids[C];F.o.setMatrixAt(C,this.at(I,bd));let D=this.dynamic.get(I);D&&F.moving.push([C,D])}F.o.instanceMatrix.needsUpdate=!0}this.faces=m,this.submitted=M,E&&this.changes++,this.loaded=b/$t(1,d),n&&this.collisionStep(n,t,i),this.blocks.release()}hideOutside(e,t=!1){let n=gd.setFromProjectionMatrix(xd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)).planes,i=this.boxes,s=[];for(let r of this.groups.values()){let o=r.o;if(!o.visible)continue;let c=!1;if(!(t&&o.name.startsWith("大地 · ")))e:for(let l of r.sites){let f=l*8;for(let p=0;p<6;p++){let h=n[p],u=h.normal;if(u.x*i[f]+u.y*i[f+1]+u.z*i[f+2]+h.constant<-(Math.abs(u.x)*i[f+3]+Math.abs(u.y)*i[f+4]+Math.abs(u.z)*i[f+5]+1.7))continue e}c=!0;break}c||(o.visible=!1,s.push(o))}return s}leaveGround(){for(let e of this.collision.keys())this.blocker.detach("m"+e);this.collision.clear(),this.collisionVersion++}collisionStep(e,t,n){let i=new Set(t);for(let[r,o]of this.collision)i.has(r)||(this.blocker.detach("m"+r),this.collision.delete(r));let s=performance.now();for(let r of t){let o=this.keys[13*r],l=this.objects[o].maxLod,f;for(;l>=0&&!(f=this.blocks.get(o,l));l--);if(!f)continue;let p=this.collision.get(r);if(p&&p.lod>=l&&p.origin.distanceToSquared(e)<14.9)continue;if(performance.now()-s>18){this.dirty=!0;break}let h=this.at(r,bd),u=h.elements,g=md.copy(e).applyMatrix4(h.clone().invert()),x=11.8/$t(1e-4,Math.hypot(...u.slice(0,3))),b=11.8/$t(1e-4,Math.hypot(...u.slice(4,7))),d=9.3/$t(1e-4,Math.hypot(...u.slice(8,11))),m=f.attributes.position.array,M=f.index.array,v=0,S=[],_=[],E=g.x-x,y=g.x+x,A=g.y-b,R=g.y+b,k=g.z-d,F=g.z+d;for(let P=0;P<M.length;P+=3){let C=M[P]*3,I=M[P+1]*3,D=M[P+2]*3;if(m[C]<E&&m[I]<E&&m[D]<E||m[C]>y&&m[I]>y&&m[D]>y||m[C+1]<A&&m[I+1]<A&&m[D+1]<A||m[C+1]>R&&m[I+1]>R&&m[D+1]>R||m[C+2]<k&&m[I+2]<k&&m[D+2]<k||m[C+2]>F&&m[I+2]>F&&m[D+2]>F)continue;let U=m[I]-m[C],V=m[I+1]-m[C+1],O=m[I+2]-m[C+2],j=m[D]-m[C],q=m[D+1]-m[C+1],ne=m[D+2]-m[C+2];Math.abs(U*q-V*j)+Math.abs(V*ne-O*q)+Math.abs(O*j-U*ne)<.004||(S.push(m[C],m[C+1],m[C+2],m[I],m[I+1],m[I+2],m[D],m[D+1],m[D+2]),_.push(v++,v++,v++))}p&&this.blocker.detach("m"+r),v&&this.blocker.attach("m"+r,new Float32Array(S),new Uint32Array(_),h),this.collisionVersion++,this.collision.set(r,{lod:l,origin:e.clone(),n:v/3})}}};var ho=class extends zi{constructor(e){super(e),this.type=Vt}parse(e){let r=function(y,A){switch(y){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(A||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(A||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(A||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(A||""))}},p=function(y,A,R){A=A||1024;let F=y.pos,P=-1,C=0,I="",D=String.fromCharCode.apply(null,new Uint16Array(y.subarray(F,F+128)));for(;0>(P=D.indexOf(`
`))&&C<A&&F<y.byteLength;)I+=D,C+=D.length,F+=128,D=String.fromCharCode.apply(null,new Uint16Array(y.subarray(F,F+128)));return-1<P?(R!==!1&&(y.pos+=C+P+1),I+D.slice(0,P)):!1},h=function(y){let A=/^#\?(\S+)/,R=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,k=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,F=/^\s*FORMAT=(\S+)\s*$/,P=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,C={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},I,D;for((y.pos>=y.byteLength||!(I=p(y)))&&r(1,"no header found"),(D=I.match(A))||r(3,"bad initial token"),C.valid|=1,C.programtype=D[1],C.string+=I+`
`;I=p(y),I!==!1;){if(C.string+=I+`
`,I.charAt(0)==="#"){C.comments+=I+`
`;continue}if((D=I.match(R))&&(C.gamma=parseFloat(D[1])),(D=I.match(k))&&(C.exposure=parseFloat(D[1])),(D=I.match(F))&&(C.valid|=2,C.format=D[1]),(D=I.match(P))&&(C.valid|=4,C.height=parseInt(D[1],10),C.width=parseInt(D[2],10)),C.valid&2&&C.valid&4)break}return C.valid&2||r(3,"missing format specifier"),C.valid&4||r(3,"missing image size specifier"),C},u=function(y,A,R){let k=A;if(k<8||k>32767||y[0]!==2||y[1]!==2||y[2]&128)return new Uint8Array(y);k!==(y[2]<<8|y[3])&&r(3,"wrong scanline width");let F=new Uint8Array(4*A*R);F.length||r(4,"unable to allocate buffer space");let P=0,C=0,I=4*k,D=new Uint8Array(4),U=new Uint8Array(I),V=R;for(;V>0&&C<y.byteLength;){C+4>y.byteLength&&r(1),D[0]=y[C++],D[1]=y[C++],D[2]=y[C++],D[3]=y[C++],(D[0]!=2||D[1]!=2||(D[2]<<8|D[3])!=k)&&r(3,"bad rgbe scanline format");let O=0,j;for(;O<I&&C<y.byteLength;){j=y[C++];let ne=j>128;if(ne&&(j-=128),(j===0||O+j>I)&&r(3,"bad scanline data"),ne){let ie=y[C++];for(let xe=0;xe<j;xe++)U[O++]=ie}else U.set(y.subarray(C,C+j),O),O+=j,C+=j}let q=k;for(let ne=0;ne<q;ne++){let ie=0;F[P]=U[ne+ie],ie+=k,F[P+1]=U[ne+ie],ie+=k,F[P+2]=U[ne+ie],ie+=k,F[P+3]=U[ne+ie],P+=4}V--}return F},g=function(y,A,R,k){let F=y[A+3],P=Math.pow(2,F-128)/255;R[k+0]=y[A+0]*P,R[k+1]=y[A+1]*P,R[k+2]=y[A+2]*P,R[k+3]=1},x=function(y,A,R,k){let F=y[A+3],P=Math.pow(2,F-128)/255;R[k+0]=ea.toHalfFloat(Math.min(y[A+0]*P,65504)),R[k+1]=ea.toHalfFloat(Math.min(y[A+1]*P,65504)),R[k+2]=ea.toHalfFloat(Math.min(y[A+2]*P,65504)),R[k+3]=ea.toHalfFloat(1)},b=new Uint8Array(e);b.pos=0;let d=h(b),m=d.width,M=d.height,v=u(b.subarray(b.pos),m,M),S,_,E;switch(this.type){case kt:E=v.length/4;let y=new Float32Array(E*4);for(let R=0;R<E;R++)g(v,R*4,y,R*4);S=y,_=kt;break;case Vt:E=v.length/4;let A=new Uint16Array(E*4);for(let R=0;R<E;R++)x(v,R*4,A,R*4);S=A,_=Vt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:m,height:M,data:S,header:d.string,gamma:d.gamma,exposure:d.exposure,type:_,colorSpace:ga,minFilter:ct,magFilter:ct,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};var _d=`
uniform float day,clockTime,cloud,season,dew,snow,haze,probeReady,skyReady,moonReady,baking;
uniform sampler2D skyTex,moonTex;
uniform vec3 sun;
const float PI_C=3.14159265;
vec3 atmosphere(vec3 d){
  float alt=smoothstep(-.19,.82,d.z);
  vec3 high=mix(vec3(.051,.158,.314),vec3(.08,.26,.58),day);
  vec3 horizon=mix(vec3(.013,.035,.083),vec3(.612,.747,.855),day);
  vec3 c=mix(horizon,high,alt);
  float dusk=1.-min(1.,abs(day-.52)*2.);
  c=mix(c,mix(vec3(.89,.415,.185),vec3(.111,.158,.384),alt),dusk*.68);
  float align=max(0.,dot(d,sun));
  vec2 uv=vec2(.5+atan(d.y,d.x)/(2.*PI_C)+.267,.5+asin(clamp(d.z,-1.,1.))/PI_C);
  if(skyReady>.1){
    vec3 sky=texture2D(skyTex,uv).rgb;
    sky=min(vec3(7.),sky*vec3(.917,.98,1.09));
    c=mix(c,mix(c,sky,day),.772*skyReady);
  }
  if(moonReady>.1)c=mix(c,texture2D(moonTex,uv).rgb*vec3(.062,.092,.139),moonReady*(1.-day)*.872);
  if(day<.15)c*=mix(.19,1.,day/.15);
  c=mix(c,vec3(.57,.635,.702)*(.075+.925*day),cloud*.66);
  c+=vec3(1.,.816,.625)*(.333*pow(align,17.)+3.2*pow(align,525.)+8.*pow(align,3200.))*day*(1.-cloud);
  return c;
}
vec3 displayCurve(vec3 c){
  c=max(c,vec3(0.))*1.043;
  return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
}
`,Ug=`
#include <common>
#include <logdepthbuf_pars_vertex>
attribute float materialId;
attribute float tone;
uniform vec3 anchor;
uniform float hideHead;
varying vec3 posW;
varying vec3 nrmW;
varying vec2 leafUV;
varying float mat,vTone,hide;
#ifdef RIG
uniform mat4 bones[17];
attribute vec4 joint;
attribute vec4 weight;
#endif
void main(){
 vec4 pos=vec4(position,1.);
 vec3 norm=normal;
 hide=0.;
 #ifdef RIG
 mat4 pose=bones[int(joint.x)]*weight.x+bones[int(joint.y)]*weight.y+bones[int(joint.z)]*weight.z+bones[int(joint.w)]*weight.w;
 pose/=max(.001,dot(weight,vec4(1.)));
 pos=pose*pos;
 norm=mat3(pose)*norm;
 hide=(joint.x==4.||joint.x==3.||position.z>1.49)?hideHead:0.;
 #endif
 #ifdef USE_INSTANCING
 mat3 inst=mat3(instanceMatrix);
 norm/=max(vec3(.00001),vec3(dot(inst[0],inst[0]),dot(inst[1],inst[1]),dot(inst[2],inst[2])));
 norm=inst*norm;
 pos=instanceMatrix*pos;
 #endif
 posW=(modelMatrix*pos).xyz;
 nrmW=normalize(mat3(modelMatrix)*norm+vec3(.000002));
 mat=materialId;vTone=tone;leafUV=uv;
 gl_Position=projectionMatrix*modelViewMatrix*pos;
 #include <logdepthbuf_vertex>
}
`,Lg=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D nursery,colors,grassTex,stoneTex,woodTex,barkTex,wallsTex,tarTex,pavingTex,shadow;
uniform samplerCube env;
uniform mat4 shVP;
uniform float shadowOn,skyMix,detail,flags,expo;
uniform vec2 shadowStep;
varying vec3 posW;
varying vec3 nrmW;
varying float mat,vTone,hide;
varying vec2 leafUV;
float hash2(vec2 p){
 vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
}
float randn(vec2 p){
 vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
 return mix(mix(hash2(a),hash2(a+vec2(1.,0.)),b.x),mix(hash2(a+vec2(0.,1.)),hash2(a+1.),b.x),b.y);
}
float visibility(vec3 n,float l){
  if(shadowOn<.4||baking>.5)return 1.;
  vec3 p=(shVP*vec4(posW+n*.074,1.)).xyz*.5+.5;
  vec2 ed=min(p.xy,1.-p.xy);
  if(min(ed.x,ed.y)<0.||p.z<0.||p.z>1.)return 1.;
  float z=p.z-(.00012+.000189*(1.-l));
  float s=0.;
  for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
     float k=textureLod(shadow,p.xy+vec2(float(x),float(y))*shadowStep,0.).x;
     s+=smoothstep(z-.000088,z+.000055,k);
  }
  return mix(1.,s/9.,smoothstep(.005,.061,min(ed.x,ed.y)));
}
void main(){
 if(hide>.19 && baking<.5)discard;
 #include <logdepthbuf_fragment>
 if(mat<-.5){
    vec4 leafColor=texture2D(nursery,leafUV);
    if(leafColor.a<.39)discard;
    vec3 tint=vec3(1.);
    float distanceToEye=length(posW-cameraPosition);
    bool gold=mat< -12.5;
    if(season==2. && !gold)tint=vec3(1.47,.855,.549);
    if(season==0. && !gold)tint=vec3(1.03,1.24,.846);
    vec3 hue=leafColor.rgb * tint * (.247+vTone*.747);
    float sunAmount=visibility(vec3(.0,.0,1.),.94);
    hue*=mix(vec3(.045,.089,.173),mix(vec3(1.07,1.07,.973),vec3(1.28,.741,.464),1.-min(1.,abs(day-.51)*2.)),day)*(.62+.38*sunAmount);
    hue*=.69+.387*randn(posW.xy*.167);
    if(gold)hue+=vec3(.043,.018,.001)*(1.33-day);
    if(snow>.1)hue=mix(hue,vec3(.641,.741,.84)*(.22+.78*day),snow*.66*smoothstep(.54,.82,vTone));
    float fogAmount=1.-exp(-max(distanceToEye-38.,0.)*(.0000533+.000503*haze)/(1.+max(0.,cameraPosition.z)*.000471));
    hue=mix(hue,mix(vec3(.016,.031,.06),vec3(.295,.428,.59),day),min(fogAmount,.94));
    gl_FragColor=vec4(baking<.5?displayCurve(hue*expo):hue,1.);
    #include <colorspace_fragment>
    return;
 }
 int mid=int(mat+.5);
 vec4 a=texelFetch(colors,ivec2(mid,0),0),b=texelFetch(colors,ivec2(mid,1),0),e=texelFetch(colors,ivec2(mid,2),0);
 int kind=int(b.y+.1);
 vec3 base=a.rgb;
 float rough=a.w,metal=b.x;
 vec3 cameraRay=cameraPosition-posW;
 float dist=length(cameraRay);
 vec3 v=cameraRay/max(.00001,dist);
 vec3 n=normalize(nrmW);
 vec3 fn=normalize(cross(dFdx(posW),dFdy(posW))+vec3(0.,0.,.000000001));
 if(dot(n,v)<0.)n=-n;
 if(abs(dot(n,fn))<.27)n=normalize(mix(n,fn,.746));
 float up=clamp(n.z,0.,1.);
 float pane=(kind==2||kind==16)?1.:0.;
 bool leaf=(kind==1 || kind==11 || kind==17);
 vec2 co=(abs(n.z)>.62)?posW.xy:(abs(n.x)>.67?posW.yz:posW.xz);
 if(kind==3){
    vec2 u=posW.xy;float t=clockTime;
    vec2 rip=vec2(sin(u.x*4.7+u.y*1.416+t*2.97)+cos(dot(u,vec2(-2.1,8.44))+t*2.34),cos(dot(u,vec2(.8,5.5))+t*1.26)+sin(dot(u,vec2(4.84,-1.4))+t*1.75));
    float l=randn(u*.13+t*.17);
    n=normalize(n+vec3(rip*.023*(.412+l)+.021*(vec2(randn(u*.503),l)-.5),.01));
    rough=.112;metal=.21;
    base=mix(vec3(.009,.077,.078),vec3(.044,.234,.181),l*.45);
 }else if(leaf){
    float ven=randn(posW.xy*.29)*.32+.838;
    if(kind==1){
      if(season==0.)base=mix(base,base*vec3(1.08,1.39,.84),.67);
      if(season==2.)base=mix(base,vec3(.574,.202,.027),smoothstep(.299,.74,randn(posW.xy*.041))*.86);
      if(season==3.)base=mix(base,vec3(.139,.116,.081),.644);
    }
    base*=ven;rough=.62;
    if(kind==11)base=mix(base,vec3(.863,.48,.045),.27);
    if(kind==17)base*=.69+.673*vTone;
 }else if(detail>.01&&dist<2600.){
    vec2 uv=co;float f=1.-smoothstep(410.,2350.,dist);
    vec3 grain=vec3(1.);
    if(kind==8){
      grain=texture2D(grassTex,uv*.121).rgb*2.97+.291;
      grain*=.692+randn(uv*.053)*.555;
    }else if(kind==5){
      grain=.29+texture2D(tarTex,uv*.352).rgb*6.05;
      rough-=.117*grain.r;
    }else if(kind==6){
      grain=.444+texture2D(stoneTex,uv*.298).rgb*1.98;
    }else if(kind==12){
      grain=.357+(up>.48?texture2D(pavingTex,uv*.239):texture2D(wallsTex,uv*.227)).rgb*2.15;
    }else if(kind==7){
      grain=(b.z==5.?texture2D(barkTex,uv*vec2(.314,.178)).rgb*3.43+.335:texture2D(woodTex,uv*vec2(.567,.227)).rgb*2.67+.697);
    }else if(kind==13)grain*=.83+.22*randn(co*5.9);
    else if(kind!=2&&kind!=16)grain*=.937+randn(co*3.17)*.099;
    base*=mix(vec3(1.),clamp(grain,vec3(.44),vec3(1.51)),f*detail);
 }
 if(kind==15){base=vec3(.99,.546,.168);metal=.642;rough=.338;}
 float occlusion=.88+.12*up;
 if(kind==0||kind==6||kind==12||kind==7||kind==4){
   occlusion*=.756+.244*smoothstep(.0,.95,fract(max(posW.z-.058,0.)*.251)*4.17);
 }
 if(snow>0.&&kind!=3&&pane<.5)base=mix(base,vec3(.841,.898,.96),snow*smoothstep(.413,.83,n.z+randn(posW.xy*.212)*.124));
 if(dew>0.&&kind!=3&&!leaf){rough=mix(rough,.163,dew*up*.72);base*=1.-.16*dew*up;}
 float noV=max(.002,dot(n,v));float noL=max(0.,dot(n,sun));
 float shadowV=visibility(n,noL);
 float lit=max(0.,noL)*shadowV;
 if(leaf)lit=max(lit,.21+.23*abs(dot(n,sun))*shadowV);
 float sunset=(1.-min(1.,abs(day-.51)*2.))*.94;
 vec3 primary=mix(vec3(.12,.213,.39),mix(vec3(1.247,1.038,.828),vec3(1.76,.75,.264),sunset),day);
 vec3 amb=mix(vec3(.055,.093,.179),vec3(.304,.376,.499),day);
 amb*=.683+.352*n.z;
 amb+=max(-n.z,0.)*vec3(.112,.096,.081)*day;
 vec3 L=primary*(1.-cloud*.714);
 vec3 indirect=base*(amb*occlusion+lit*L);
 vec3 halfV=normalize(sun+v);
 vec3 ray=reflect(-v,n);
 float f5=pow(1.-noV,5.);
 vec3 envColor=atmosphere(normalize(ray+vec3(0,0,rough*.066)));
 if(ray.z<0.)envColor=mix(envColor,vec3(.103,.146,.151)*(.118+.88*day),smoothstep(-.05,.38,-ray.z));
 if(probeReady>.4 && baking<.5 && (pane>.5||kind==3||metal>.38||dew>.1)){
   vec3 realEnv=textureCube(env,vec3(-ray.x,ray.yz)).rgb;
   envColor=mix(envColor,realEnv,probeReady*(.86-.43*rough));
 }
 float shine=mix(199.,8.,rough);
 float spec=pow(max(0.,dot(n,halfV)),shine)*shadowV*smoothstep(.0,.213,noL);
 vec3 fres=mix(vec3(.034),base,metal);
 fres+=f5*(1.-fres);
 vec3 color=indirect*(1.-metal*.69)+envColor*fres*(1.-.853*rough)+spec*L*(.354+.724*metal)*(1.14-rough);
 float alpha=1.;
 if(pane>.5){
    float bands=fract((posW.z-12.2)*.239808);
    float seam=1.-smoothstep(.127,.19,bands);
    vec3 coat=vec3(.646,.785,.861);
    if(kind==16)coat=mix(coat,base*1.89,.181);
    float reflectAmt=.228+.653*pow(1.-noV,2.64);
    vec3 behind=base*.171*amb+vec3(.011,.024,.029)*day;
    if(kind==16)behind*=1.-seam*.543;
    color=mix(behind,envColor*coat,reflectAmt)+spec*L*.53;
    color+=vec3(.026,.048,.058)*lit;
    if(kind==16){
      float window=hash2(floor(vec2((co.x+.72)*.081,(posW.z-.22)*.2398)));
      color+=mix(vec3(.349,.208,.116),vec3(.179,.241,.285),window)*(1.-day)*(1.-seam)*step(.654,window);
    }
    #ifdef WINDOW
      alpha=clamp(.32+.154*noL+.48*f5+.112*rough,.29,.89);
    #endif
 }else if(kind==3){
    color=mix(base*(amb+.29*L),envColor*vec3(.72,.917,.956),.274+.676*f5)+spec*L*1.213;
 }else if(kind==11)color+=base*.165;
 float power=mix(e.w,b.w,day);
 color+=e.rgb*min(power,5.)*(kind==15?.72:.83);
 if(kind==15)color+=vec3(.491,.277,.076);
 float force=mix(.000568,.0000533,1.-haze);
 float fog=1.-exp(-max(dist-38.,0.)*force/(1.+max(0.,cameraPosition.z)*.000471));
 vec3 faded=mix(vec3(.017,.033,.069),vec3(.297,.416,.584),day);
 faded=mix(faded,vec3(.642,.397,.247),sunset*.39);
 color=mix(color,faded,min(.942,fog));
 color*=expo;
 if(baking<.5)color=displayCurve(color);
 gl_FragColor=vec4(color,alpha);
 #include <colorspace_fragment>
}
`,Og=`
varying vec3 ray;
void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position.z=gl_Position.w*.999999;}`,Bg=`
varying vec3 ray;
void main(){
 vec3 p=atmosphere(normalize(ray));p=mix(p,vec3(.61,.655,.716)*(.05+day*.95),haze*.65);
 gl_FragColor=vec4(baking>.5?p:displayCurve(p),1.);
 #include <colorspace_fragment>
}`,Ze=a=>({value:a}),zg=`attribute float materialId;varying vec2 uvCard;varying float typ;void main(){typ=materialId;uvCard=uv;vec4 v=vec4(position,1.);
#ifdef USE_INSTANCING
v=instanceMatrix*v;
#endif
gl_Position=projectionMatrix*modelViewMatrix*v;}`,jg="uniform sampler2D nursery;varying vec2 uvCard;varying float typ;void main(){if(typ<-.5&&texture2D(nursery,uvCard).a<.43)discard;gl_FragColor=vec4(1.);}",fo=class{constructor(e,t,n){this.renderer=e,this.scene=t;let i=n.palette.length,s=new Float32Array(12*i);for(let h=0;h<i;h++){let u=n.palette[h];s.set([u[1],u[2],u[3],u[4]],h*4),s.set([u[5],u[12],u[13],u[10]],(h+i)*4),s.set([u[7],u[8],u[9],u[11]],(h+2*i)*4)}let r=new bn(s,i,3,Gt,kt);r.needsUpdate=!0,r.minFilter=ut,r.magFilter=ut;let o=new bn(new Uint8Array([168,168,168,255]),1,1);o.needsUpdate=!0;let c=new bn(new Uint8Array([0,0,0,0]),1,1);c.needsUpdate=!0;let l=this.u={nursery:Ze(c),colors:Ze(r),day:Ze(1),cloud:Ze(.051),season:Ze(1),dew:Ze(0),snow:Ze(0),haze:Ze(.021),skyMix:Ze(.26),detail:Ze(0),expo:Ze(.831),sun:Ze(new G(-.67,-.74,.54).normalize()),probeReady:Ze(0),skyReady:Ze(0),moonReady:Ze(0),baking:Ze(0),clockTime:Ze(0),skyTex:Ze(o),moonTex:Ze(o),env:Ze(null),grassTex:Ze(o),tarTex:Ze(o),woodTex:Ze(o),barkTex:Ze(o),wallsTex:Ze(o),pavingTex:Ze(o),stoneTex:Ze(o),hideHead:Ze(0),shadow:Ze(null),shVP:Ze(new Ye),shadowOn:Ze(0),shadowStep:Ze(new Xe(1/2048,1/2048))},f=(h={})=>new Ct({uniforms:l,vertexShader:Ug,fragmentShader:_d+Lg,side:Yt,...h});this.solid=f(),this.transparent=f({transparent:!0,depthWrite:!1,defines:{WINDOW:1},forceSinglePass:!0}),this.gloss=[this.solid,this.transparent],this.body=f({uniforms:{...l,bones:Ze(new Float32Array(272))},defines:{RIG:1}}),this.dome=new Tt(new Oi(43e3,42,25),new Ct({vertexShader:Og,fragmentShader:_d+Bg,uniforms:l,side:It,depthWrite:!1,depthTest:!1})),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1,t.add(this.dome),this.cast=new Ct({uniforms:{nursery:l.nursery},vertexShader:zg,fragmentShader:jg,side:Yt,colorWrite:!1});let p=matchMedia("(pointer:coarse)").matches;this.sz=p?1024:2048,l.shadowStep.value.set(1/this.sz,1/this.sz),this.rt=new Lt(this.sz,this.sz,{minFilter:ut,magFilter:ut,depthTexture:new wn(this.sz,this.sz,Qt)}),this.ortho=new ya(-63,63,63,-63,1,1260),this.ortho.up.set(0,0,1),this.target=new hi(p?128:256,{generateMipmaps:!0,minFilter:fc}),this.probe=new ti(.31,9800,this.target),this.probe.coordinateSystem=e.coordinateSystem,this.probe.updateCoordinateSystem(),this.face=-1,this.front=this.target.clone(),this.lastShadow=-1e5,this.lastProbe=-1e5,this.anchor=new G(1e5,0,0),this.probePos=this.anchor.clone(),this.shCnt=-1,this.cnt=-1,this.rainV=null,this.sunMode=0,this.weather=0,this.season=1,this.assets()}assets(){let e=new ho,t=new ji,n=(s,r,o)=>t.load("./lite/"+s+".webp",o,void 0,()=>t.load("./surface/"+r,o,void 0,()=>{this.missing=!0}));n("foliage","foliage.png",s=>{s.colorSpace=At,s.anisotropy=2,this.u.nursery.value=s,this.trees=!0,this.invalidate()}),this.loadSky=s=>{s&&this.requestedHi||(s&&(this.requestedHi=!0),e.load(s?"./surface/day.hdr":"./surface/sky.hdr",r=>{if(this.hi&&!s){r.dispose();return}let o=this.u.skyTex.value;this.u.skyReady.value&&o.dispose(),this.hi=s,r.minFilter=ct,r.wrapS=$n,this.u.skyTex.value=r,this.u.skyReady.value=1,this.invalidate()},void 0,()=>{!s&&!this.requestedHi&&this.loadSky(!0)}))},this.loadSky(!1),this.nightLoad=()=>{this.nightRequested||(this.nightRequested=!0,e.load("./surface/blue.hdr",s=>{s.minFilter=ct,s.wrapS=$n,this.u.moonTex.value=s,this.u.moonReady.value=1,this.invalidate()}))};let i=7;for(let[s,r]of Object.entries({stoneTex:"concrete_floor_03",tarTex:"clean_asphalt",grassTex:"leafy_grass",barkTex:"jolcham_oak_bark_01",woodTex:"rosewood_veneer_02",pavingTex:"cobblestone_floor_05",wallsTex:"stone_wall_03"}))n(r,r+".jpg",o=>{o.wrapS=o.wrapT=$n,o.colorSpace=At,o.anisotropy=2,this.u[s].value=o,this.u.detail.value=1- --i/7})}invalidate(){this.face=-1,this.u.probeReady.value=0,this.shCnt=-1,this.cnt=-1,this.lastShadow=-1e5,this.lastProbe=-1e5}set(e,t,n){this.sunMode=e,this.weather=t,this.season=n;let i=this.u;if(i.day.value=[1,.51,0][e],i.season.value=n,i.haze.value=[.02,.7,.26,.135][t],i.dew.value=[.083,.286,1,.276][t],i.cloud.value=[0,.74,.938,.822][t],i.snow.value=t===3?.85:n===3?.36:0,i.sun.value.copy([new G(-.67,-.74,.54),new G(-.711,.56,.204),new G(-.23,-.77,.625)][e]).normalize(),e>0&&this.nightLoad(),this.invalidate(),this.rainV&&(this.scene.remove(this.rainV),this.rainV.geometry.dispose(),this.rainV.material.dispose(),this.rainV=null),t>=2){let s=t===3,r=s?1913:2732,o=new Float32Array(r*3);for(let l=0;l<o.length;l++)o[l]=(Math.random()-.5)*(l%3===2?29:42);let c=new Et;c.setAttribute("position",new ft(o,3)),this.rainV=new Ni(c,new $a({size:s?.067:.031,color:s?15922687:12639469,depthWrite:!1,transparent:!0,opacity:s?.83:.57})),this.rainV.frustumCulled=!1,this.scene.add(this.rainV)}}rain(e,t){if(!this.rainV)return;this.rainV.position.copy(t);let n=this.rainV.geometry.attributes.position,i=n.array,s=this.weather===3;for(let r=0;r<i.length;r+=3)i[r+2]-=e*(s?1.36:17),i[r]+=e*(s?.68+Math.cos(this.u.clockTime.value*1.5+r)*.612:2.41),i[r+2]<-14.51&&(i[r+2]+=29),i[r]>21&&(i[r]-=42);n.needsUpdate=!0}refresh(e,t,n,i,s){let r=this.renderer,o=this.u,c=this.scene;if(o.clockTime.value=e*.001,this.rain(t,n),s.quality===2&&!this.requestedHi&&s.loaded>.85&&this.loadSky(!0),s.quality===0||n.z>2600){this.face=-1,o.shadowOn.value=0,o.probeReady.value=0;return}let l=n.z>358?463:n.z>100?236:n.z>38?172:94,f=n.clone().addScaledVector(i,l*.27),p=this.shCnt!==s.changes;if(e-this.lastShadow>260&&(this.anchor.distanceTo(f)>l*.15||p&&e-this.lastShadow>910||!o.shadowOn.value)){let h=this.ortho;Object.assign(h,{left:-l,right:l,top:l,bottom:-l,near:1,far:l>300?4500:1990}),h.position.copy(f).addScaledVector(o.sun.value,h.far*.506),h.lookAt(f),h.updateProjectionMatrix(),h.updateMatrixWorld(!0),o.shVP.value.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),this.dome.visible=!1,this.rainV&&(this.rainV.visible=!1),r.setRenderTarget(this.rt),r.clear(),c.overrideMaterial=this.cast;let u=s.hideOutside(h,!0);try{r.render(c,h)}finally{for(let g of u)g.visible=!0;c.overrideMaterial=null,r.setRenderTarget(null)}this.dome.visible=!0,this.rainV&&(this.rainV.visible=!0),o.shadow.value=this.rt.depthTexture,o.shadowOn.value=1,this.anchor.copy(f),this.lastShadow=e,this.shCnt=s.changes}if(s.quality<2||n.z>510||!o.skyReady.value||s.loaded<.79||s.faces>395e4){o.probeReady.value=0,this.face=-1,this.cnt=-1;return}if(e!==this.lastShadow&&(this.face<0&&e-this.lastProbe>3961&&(this.probePos.distanceTo(n)>46||this.cnt!==s.changes)&&(this.probe.position.copy(n),this.probe.position.z+=.61,this.probe.updateMatrixWorld(!0),this.face=0,this.probePos.copy(n)),this.face>=0)){let h=this.face,u=this.probe.children[h],g=s.hideOutside(u);this.target.texture.generateMipmaps=h===5,o.baking.value=1;try{r.setRenderTarget(this.target,h),r.render(c,u)}finally{r.setRenderTarget(null),o.baking.value=0;for(let x of g)x.visible=!0}if(this.face++,this.face===6){let x=this.front;this.front=this.target,this.target=x,this.face=-1,this.cnt=s.changes,this.lastProbe=e,o.env.value=this.front.texture,o.probeReady.value=1}}}};var{sin:jn,cos:$c,tan:Md,hypot:fi,PI:Sd,floor:tl,round:po,abs:Aa,min:Ed,max:as}=Math,ss=(a,e)=>a-e*tl(a/e),nl=a=>a<=0?0:a>=1?1:a*a*(3-2*a),zn=a=>a[a.length-1][0],Hg=/西城 · (?:远街魂导车|魂导轿车|小型接驳车|环城线巴士)/,Vg=/精装 · 载具(?:00|01|10)/,Gg=/西城 · 星轨列车/,Td=a=>po(a[12]*100)+","+po(a[13]*100)+","+po(a[14]*1e3);function uo(a){let e=a.matrix.clone(),t=e.elements;return{site:a,base:e,p:t,e:a.matrix.elements,sx:fi(t[0],t[1],t[2]),sy:fi(t[4],t[5],t[6]),sz:fi(t[8],t[9],t[10]),lift:0}}function rs(a){return a.site.moving=!0,a}function is(a,e,t){let n=0,i=e.length-1;for(;i-n>1;){let q=n+i>>>1;e[q][0]<=t?n=q:i=q}let s=e[n],r=e[i],o=r[0]-s[0],c=Ed(1,as(0,(t-s[0])/o)),l=1-c,f=c*c*(3-2*c),p=c*l*o,h=6*c*l/o,u=l*(1-3*c),g=c*(3*c-2),x=$c(s[4]),b=jn(s[4]),d=Md(s[5]),m=$c(r[4]),M=jn(r[4]),v=Md(r[5]),S=r[1]-s[1],_=r[2]-s[2],E=r[3]-s[3],y=a.e;y[12]=s[1]+S*f+p*(l*x-c*m),y[13]=s[2]+_*f+p*(l*b-c*M),y[14]=s[3]+E*f+p*(l*d-c*v)+a.lift;let A=S*h+u*x+g*m,R=_*h+u*b+g*M,k=E*h+u*d+g*v,F=fi(A,R),P=fi(F,k),C=A/F,I=R/F,D=F/P,U=k/P,V=s[6]+c*(r[6]-s[6]),O=$c(V),j=jn(V);y[0]=C*D*a.sx,y[1]=I*D*a.sx,y[2]=U*a.sx,y[4]=(-I*O-C*U*j)*a.sy,y[5]=(C*O-I*U*j)*a.sy,y[6]=D*j*a.sy,y[8]=(I*j-C*U*O)*a.sz,y[9]=(-C*j-I*U*O)*a.sz,y[10]=D*O*a.sz}function bo(a,e,t,n,i=0){let s=zn(a),r=e.length;for(let o=0;o<r;o++){let c=rs(e[o]);c.start=i?(tl(o*i/r)+n+.038*jn(o*7.39+n*17))*s/i:c.station}return{line:a,cars:e,speed:t,length:s}}function el(a,e){let{cars:t,line:n,length:i,speed:s}=a,r=s*e;for(let o of t)is(o,n,ss(o.start+r,i))}function Wg(a,e,t,n){let[i,s,r,o,c,l=0,f=0]=t,p=a[i],h=a[s],u=a[r],g=e[i],x=e[s],b=e[r],d=as(1,g.length,l),m=as(1,b.length,f),M=zn(p)/(d*n),v=zn(u)/(m*n);if(M<8||M>16||v<10||v>22)return null;let S=bo(p,g,M,0,d),_=bo(u,b,v,0,m),E=o/M,y=(zn(u)-c)/v,A=as(2*x.length,po((E+y+zn(h)/11.7)/n)),R=A*n,k=R-E-y,F=107/M,P=107/v,C=8.4,I=(zn(h)-M*(F+.5*C)-v*(P+.5*C))/(k-F-P-C),D=k-P-C,U=zn(h)-v*P-(I+v)*C*.5;for(let V=0;V<x.length;V++){let O=rs(x[V]);O.start=(tl(V*A/x.length)+.5+.021*jn(V*1.417))*n}return{inlet:S,outlet:_,bend:h,middle:x,va:M,vb:v,vc:I,enter:E,exit:y,period:R,duration:k,joinOut:c,rise:C,aHold:F,bHold:P,startChange:D,changePos:U}}function wd(a,e,t,n){let i=a/e;return a*(t+(n-t)*i*i*(1-.5*i))}function Xg(a,e){el(a.inlet,e),el(a.outlet,e);let{middle:t,period:n,enter:i,va:s,vb:r,vc:o,bend:c,duration:l,joinOut:f,aHold:p,bHold:h,rise:u,startChange:g,changePos:x}=a;for(let b of t){let d=ss(e+b.start,n)-i;if(d<0){is(b,a.inlet.line,(d+i)*s);continue}if(d>=l){is(b,a.outlet.line,f+(d-l)*r);continue}let m;d<=p?m=d*s:d<p+u?m=p*s+wd(d-p,u,s,o):d<g?m=x+(d-g)*o:d<l-h?m=x+wd(d-g,u,o,r):m=zn(c)+(d-l)*r,is(b,c,m)}}function qg(a,e,t){let n=new Map,i=[],s=0,r=0;for(let o of e){let{site:c,p:l}=o,f=l[12],p=a.y-l[13],h=p>0?1:-1;if(f<a.west||f>a.terminus||Aa(l[0]/o.sx-h)>.003||Aa(l[14]-12)>.17)continue;let u=f>a.border,x=(u?a.station:f>a.widthChange?a.extension:a.lanes).findIndex(d=>Aa(Aa(p)-d)<.169);if(x<0)continue;o.addon=t.get(Td(l)),u&&(/远街魂导车/.test(c.name+" "+c.data)||r++,o.addon&&s++);let b=h+"-"+x+"-"+u;n.has(b)||n.set(b,{k:x,dir:h,west:u,list:[]}),n.get(b).list.push(o)}for(let{k:o,dir:c,west:l,list:f}of n.values()){if(l&&s<r)continue;let p=f.some(M=>M.p[12]>a.widthChange+170),h=l?a.border+9:a.west,u=l?a.terminus:p?a.border-9:a.widthChange-7,g=u-h,x=l?10.98-o*1.02:15.37-o*1.14,b=f.length,d=l?14.8:11.52;f.sort((M,v)=>M.p[12]-v.p[12]);let m=h-.5*d;for(let M=0;M<b;M++){let v=rs(f[M]);v.addon&&rs(v.addon);let S=as(m+d,Ed(v.p[12],u-(b-M-.5)*d));v.start=S-h,m=S;let _=nl((v.p[12]-a.widthChange+14)/28);v.dz=v.p[14]-.012*_,v.dy=v.p[13]+c*(a.extension[o]-a.lanes[o])*_}i.push({list:f,start:h,length:g,dir:c,rate:x,west:l,k:o})}return i}function Jg(a,e,t){for(let{list:n,start:i,length:s,dir:r,rate:o,west:c,k:l}of e){let f=r*o*(t+.286*jn(t*.169+l*.424+r));for(let p of n){let{e:h,p:u,addon:g}=p,x=i+ss(p.start+f,s);if(h[12]=x,c)h[13]=u[13]+(l===2?.32*r:0),h[14]=u[14];else{let b=nl((x-a.widthChange+14)/28);h[13]=p.dy-r*(a.extension[l]-a.lanes[l])*b,h[14]=p.dz+.012*b}g&&(g.e[12]=g.p[12]+x-u[12],g.e[13]=g.p[13]+h[13]-u[13],g.e[14]=g.p[14]+h[14]-u[14])}}}function Kg(a,e,t){let n=e.filter(l=>Aa(l.p[13]-a.tracks[t])<.025).sort((l,f)=>l.p[12]-f.p[12]);if(n.length!==6||n.some((l,f)=>f&&Aa(l.p[12]-n[f-1].p[12]-a.spacing)>.005))return null;let i=(n[0].p[12]+n[5].p[12])*.5;for(let l of n)rs(l),l.offset=l.p[12]-i;let[s,r]=a.stations,o=(r-s)/a.speed+a.accelTime,c=o+a.dwell;return{cars:n,travel:o,half:c,delay:t?8.25:c,start:s,end:r}}function Ad(a,e){let t=a/e.accelTime;return .5*e.speed*(a-e.accelTime*jn(Sd*t)/Sd)}function Yg(a,e,t){let{travel:n,half:i,cars:s,start:r,end:o}=e,c=ss(t+e.delay,2*i),l=ss(c,i)-a.dwell,f;l<0?f=0:l<a.accelTime?f=Ad(l,a):l<n-a.accelTime?f=a.speed*(l-.5*a.accelTime):f=o-r-Ad(n-l,a);let p=c<i?r+f:o-f;for(let h of s){let u=p+h.offset;h.e[12]=u,h.e[14]=h.p[14]+a.rise*(1-nl((u-a.join+12)/24))}}var mo=class{constructor(e,t){if(this.trains=[],this.merges=[],this.flows=[],this.streets=[],!e||e.version!==1||!Array.isArray(t))return;this.db=e;let n=[],i=[],s=new Map,r={};for(let o of Object.keys(e.lanes))r[o]=[];for(let o of t){if(!o?.matrix?.elements||!o.matrix.clone)continue;let c=o.name+" "+o.data,l=o.meta?.线路;if(typeof l=="string"&&l.startsWith("outer")){let f=o.meta.车道,p=+o.meta.沿路里程,h=e.lanes[f];if(!Array.isArray(h)||!Number.isFinite(p)||p<0||p>zn(h))continue;let u=uo(o);u.station=p;let g={...u,e:new Array(16)};if(is(g,h,p),u.lift=u.p[14]-g.e[14],fi(u.p[12]-g.e[12],u.p[13]-g.e[13])>.21||Aa(u.lift)>.42)continue;r[f].push(u)}else if(l==="central"||!l&&Hg.test(c))i.push(uo(o));else if(!l&&Gg.test(c))n.push(uo(o));else if(!l&&Vg.test(c)){let f=uo(o);s.set(Td(f.p),f)}}for(let o of Object.keys(r))r[o].sort((c,l)=>c.station-l.station);for(let[o,c]of e.trips.entries()){let[l,f,p]=c,h=Wg(e.lanes,r,c,o?1.883:1.979);if(h)this.merges.push(h);else for(let g of[l,p])r[g].length&&this.flows.push(bo(e.lanes[g],r[g],g===l?11.21:15.96,0));let u=p.slice(0,-1)+"0";this.flows.push(bo(e.lanes[u],r[u],o?18.69:19.58,0))}this.streets=qg(e.avenue,i,s);for(let o=0;o<e.rail.tracks.length;o++){let c=Kg(e.rail,n,o);c&&this.trains.push(c)}}update(e,t,n){if(!this.db||!Number.isFinite(e))return;let i=e+.394*jn(e*.145)+.284*jn(e*.076);for(let s of this.merges)Xg(s,i);for(let s of this.flows)el(s,i);Jg(this.db.avenue,this.streets,e);for(let s of this.trains)Yg(this.db.rail,s,e)}};var Rd=Math.PI*2,Vn=(a,e,t)=>Math.max(e,Math.min(t,a)),os=(a,e=0)=>Number.isFinite(a)?a:e,on=(a,e,t)=>a+t*(e-a),Rn=(a,e,t,n)=>on(a,e,-Math.expm1(-t*n));function Wt(a,e=0,t=1){let n=Vn((a-e)/(t-e),0,1);return n*n*(3-2*n)}var Hn=G,Zg=sn,al=["pelvis","spine","chest","neck","head"];for(let a of["L","R"])for(let e of["upper_arm","forearm","hand","thigh","shin","foot"])al.push(e+"."+a);var go=class{constructor(e){if(!Array.isArray(e)||e.length!==17)throw new TypeError("Walker expects one T01/T02 bones array from skin.json");this.rest=e.map((t,n)=>{if(t.name!==al[n]||t.head?.length!==3||t.tail?.length!==3)throw new TypeError("Unexpected student bone at "+n+" (expected "+al[n]+")");let i=new Hn().fromArray(t.head),s=new Hn().fromArray(t.tail).sub(i),r=s.length();if(!(r>.001)||!Number.isFinite(r))throw new TypeError("Invalid length for "+t.name);return{head:i,axis:s.normalize(),len:r,parent:t.parent}}),this.p=this.rest.map(t=>t.head.clone()),this.q=this.rest.map(()=>new Zg),this.out={bones:new Float32Array(272),eye:[0,0,0],step:!1},this.M=new Ye,this.E=new Sn(0,0,0,"ZXY"),this.a=new Hn,this.b=new Hn,this.delta=new Hn,this.scale=this.rest[0].head.z/.909,this.eyeRest=new Hn(0,-.092,1.649).multiplyScalar(this.scale),this.shoes=this.rest[10].head.x/this.scale<.089?.897:1,this.legs=[8,14].map((t,n)=>({thigh:t,side:n===0?1:-1,ankle:new Hn,hip:new Hn,pole:new Hn,length:this.rest[t].len+this.rest[t+1].len,pitch:0,yaw:0})),this.phase=.183,this.time=this.v=this.spin=this.stair=this.air=this.airTime=0,this.seat=this.duck=this.first=this.impact=this.walk=0,this.fwd=1,this.lateral=0,this.wasGrounded=!0,this.tick(0,{})}_rot(e,t,n,i){this.q[e].setFromEuler(this.E.set(t,n,i,"ZXY"))}_child(e){let t=this.rest[e];return this.p[e].copy(t.head).sub(this.rest[t.parent].head).applyQuaternion(this.q[t.parent]).add(this.p[t.parent])}_foot(e,t,n,i,s,r,o,c){let l=this.scale,f=e.side,p=this.rest[e.thigh+2].head,h=t<n,u=h?t/n:(t-n)/(1-n),g=h?0:Math.sin(Math.PI*u),x=this.walk*(1-this.seat),b=this.fwd,d=this.lateral,m=this.air,M=u*(1-u),v=h?.5-u:Wt(u)-.5-(1-n)/n*M*(1-2*u)*Math.exp(-14*M),S=Wt(Math.abs(this.spin),.14,2.5),_=Math.sign(this.spin),E=i*v,y=.437*d*E,A=.214*Math.abs(d)*i,R=b*E-c*f*_*v,k=(-.224*Math.max(0,b)+.229*Math.max(0,-b))*(1-o*.73)*(1-r*.39),F=(.433+.314*r)*Math.max(0,b)-.204*Math.max(0,-b),P=h?k*(1-Wt(u,0,.197))+F*Wt(u,.58,1):on(F,k,Wt(u,.093,.792))+.066*r*g;P*=x*(1-.46*this.duck),P=on(P,.24+.11*f,m);let C=this.shoes*.205*l,I=this.shoes*.067*l,D=P>0?-C:I,U=Math.sin(P),V=Math.cos(P),O=p.z*V-D*U,j=D*(1-V)-p.z*U,q=this.stair>=0,ne=o*l*.088*g*Wt(q?v:-v,-.37,.44),ie=s*g**1.44*(1+r*.49*(1-2*u)),xe=e.ankle;xe.x=p.x+f*(.021*x+.046*this.duck)*l+f*A+y+.016*Math.abs(d)*f*g*l,xe.y=p.y-R+j+this.duck*.026*l,xe.z=O+ne+ie,xe.y=on(xe.y,p.y+(.028-f*.125)*l,m),xe.z=on(xe.z,p.z+(.118-f*.049)*l,m),xe.x=on(xe.x,p.x+f*.053*l,this.seat),xe.y=on(xe.y,-.329*l,this.seat),xe.z=on(xe.z,p.z,this.seat),e.pitch=P*(1-this.seat),e.yaw=((.14*d+.312*_*S)*v+f*.054*this.duck)*x}_leg(e){let t=e.thigh,n=this.rest[t],i=this.rest[t+1],s=this.p[t].copy(e.hip),r=this.a.copy(e.ankle).sub(s),o=Vn(r.length(),Math.abs(n.len-i.len)+3e-4,e.length-45e-6);r.normalize();let c=this.p[t+2].copy(s).addScaledVector(r,o),l=(n.len**2-i.len**2+o**2)/(2*o),f=Math.sqrt(Math.max(0,n.len**2-l*l)),p=e.pole.set(e.side*(.055+.25*this.duck+.081*this.seat)+this.lateral*.122,-1,0);p.addScaledVector(r,-r.dot(p)).normalize();let h=this.p[t+1].copy(s).addScaledVector(r,l).addScaledVector(p,f);this.q[t].setFromUnitVectors(n.axis,this.b.copy(h).sub(s).normalize()),this.q[t+1].setFromUnitVectors(i.axis,this.b.copy(c).sub(h).normalize()),this._rot(t+2,e.pitch,0,e.yaw)}_arm(e,t,n,i,s,r){let o=this.walk*(1-this.seat),c=n*o,l=i*this.fwd,f=this.lateral*o,p=t*o*(.291+.324*n)*l,h=.092+o*(.126+.731*n)-.079*p,u=.057+.298*c+p+.037*this.duck-r*.44,g=t*(.112-.133*this.duck-.037*c)+.171*f*i;this._child(e),this._rot(e,on(u,-.129,this.seat),on(g,t*.232,this.seat),-.042*t*o),this.q[e].premultiply(this.q[2]),this._child(e+1),this._rot(e+1,on(-h,-1.266,this.seat),t*(.059+.049*c+.109*this.seat),-t*.122*c),this.q[e+1].premultiply(this.q[e]),this._child(e+2),this._rot(e+2,on(.041+t*s*o*.112,.036,this.seat),t*.033,0),this.q[e+2].premultiply(this.q[e+1])}tick(e,t={}){e=Vn(os(e),0,.25),this.time=(this.time+e)%(Rd/1.651);let n=!!t.seat,i=t.grounded!==!1||n,s=n?0:Vn(os(t.speed),0,6.2),r=n?0:Vn(os(t.turn),-7,7),o=n||!i?0:Vn(os(t.stairs),-4,4),c=Vn(os(t.strafe),-1,1);this.seat=Rn(this.seat,+n,10,e),this.duck=Rn(this.duck,t.crouch&&!n?1:0,12,e),this.first=Rn(this.first,+!!t.first,13,e),this.air=Rn(this.air,+!i,i?24:11,e),this.v=Rn(this.v,s,s>this.v?13:16,e),this.spin=Rn(this.spin,r,15,e),this.stair=Rn(this.stair,o,14,e),this.lateral=Rn(this.lateral,-c,13,e),this.fwd=Rn(this.fwd,(t.back?-1:1)*Math.sqrt(Math.max(0,1-c*c)),13,e);let l=i&&!this.wasGrounded&&this.airTime>.081&&!n;this.airTime=i?0:this.airTime+e,this.wasGrounded=i,this.impact=l?1:this.impact*Math.exp(-14*e);let f=this.scale,p=this.v/f,h=Wt(Math.abs(this.spin),.32,1.94),u=Math.max(Wt(p,.024,.41),.62*h,.77*Wt(Math.abs(this.stair),.09,.91));this.walk=Rn(this.walk,i&&!n?u:0,16,e);let g=this.walk*(1-this.seat),x=Wt(Math.abs(this.stair),.055,.824)*g,b=Wt(p,1.812,3.75)*(1-this.duck*.791)*(1-.419*x),d=Math.min(3.87,1.284+.586*Math.min(2.282,p)+.243*Math.max(0,p-2.282)+.337*x+.173*h),m=e*.5*d*Wt(g,.002,.64),M=Math.floor(2*(this.phase+m))>Math.floor(2*this.phase);this.phase=(this.phase+m)%1,this.out.step=l||M&&i&&!n&&g>.238&&(s>.07||Math.abs(r)>.524||Math.abs(o)>.15);let v=.61-.067*Wt(p,.812,2.01)-.267*b,S=(.762+b*.068-.107*this.duck-.162*x)*f,_=Vn(Math.min(v,S*d/(2*Math.max(.09,this.v))),.202,.613),E=Math.min(S,2*this.v*_/d)*g,y=.12*f*h*(1-Wt(p,.041,.996))*g,A=f*g*(.083+.251*b+.093*x+.013*this.duck);this._foot(this.legs[0],this.phase,_,E,A,b,x,y),this._foot(this.legs[1],(this.phase+.5)%1,_,E,A,b,x,y);let R=this.phase*Rd,k=Math.cos(R+.034),F=Math.cos(R-.411),P=Math.cos(R-_*Math.PI),C=Math.cos(2*(R-_*Math.PI)),I=Math.sin(this.time*1.651)+.19*Math.sin(this.time*3.302-.52),D=1-.56*this.first,U=g*this.fwd*k,V=Vn(this.spin*.182,-1,1),O=g*(.044+.176*b)*this.fwd+.301*this.duck+.123*x+.047*this.seat+.044*this.impact,j=this.lateral*g*(.059+b*.079)+V*.118*g,q=-.112*U+V*.038,ne=this.p[0].copy(this.rest[0].head);ne.x+=f*(g*(.033-.013*b)*P+.0027*I*(1-g))*(1-this.seat),ne.y+=f*(.098*this.duck+.122*this.seat-.013*g*this.fwd),ne.z-=f*(.267*this.duck+.429*this.seat+.057*this.impact+g*(.049+.047*b-(.024-.074*b)*C)),ne.z+=f*(.0014*I*(1-g)+.084*this.air)*(1-this.seat),this._rot(0,O*.29,j*.33+g*.029*P,q);let ie=1/0;for(let ye of this.legs){let Oe=this.rest[ye.thigh].head;ye.hip.copy(Oe).sub(this.rest[0].head).applyQuaternion(this.q[0]);let Y=ye.ankle.x-ye.hip.x-ne.x,ee=ye.ankle.y-ye.hip.y-ne.y,se=Math.sqrt(Math.max(0,(ye.length-21e-5)**2-Y*Y-ee*ee));ie=Math.min(ie,ye.ankle.z+se-ye.hip.z)}let xe=ne.z-ie;ne.z=.5*(ne.z+ie-Math.hypot(xe,(.0081+.022*b)*f));for(let ye of this.legs)ye.hip.add(ne),this._leg(ye);this._child(1),this._rot(1,.597*O+.0061*I,.639*j,.015*U+.077*V),this._child(2),this._rot(2,O+.0091*I,j-.028*P*g,U*(.111+.046*b)+.113*V),this._child(3),this._rot(3,O*.634+.008*I,.417*j,.032*U+.172*V),this._child(4),this._rot(4,O*.173+.009*C*g*D+.003*I,.171*j,.012*U+.217*V*D),this._arm(5,1,b,k,F,O),this._arm(11,-1,b,k,F,O);for(let ye=0;ye<17;ye++)this.delta.copy(this.rest[ye].head).applyQuaternion(this.q[ye]).negate().add(this.p[ye]),this.M.makeRotationFromQuaternion(this.q[ye]).setPosition(this.delta).toArray(this.out.bones,16*ye);return this.a.copy(this.eyeRest).sub(this.rest[4].head).applyQuaternion(this.q[4]).add(this.p[4]).toArray(this.out.eye),this.out}};var Ge=a=>document.getElementById(a),Qg=a=>'<svg><use href="#i-'+a+'"/></svg>';function xt(a,e,t){let n=document.createElement(a);return e&&(n.className=e),t&&(n.textContent=t),n}function cs(a,e,t){let n=xt("button",t,a);return n.onclick=e,n}var $g=[["W03","传灵塔天际线"],["W01","全城鸟瞰"],["U01","塔前广场"],["U11","凌空港"],["A15","西线列车"],["A01","门楼下"],["W06","西门东望"],["A03","外院主楼"],["B01","内院山门"],["W05","内院和湖"],["C07","水面望岛"],["C27","海神阁"]],xo=class{constructor(e){this.c=e,this.sequence=["spirit","courtyard","spirit_hall","spirit_cloud","guild_old","air","west_station","west_skyline","west_gate","west_arch","west_street","west_bar","academy_court","academy_gallery","workers","gate","founders","pond","pine_walk","dock","island_dock","trail","sanctum","council","balcony"];for(let t of document.querySelectorAll("[data-mode]"))t.onclick=()=>e.setMode(t.dataset.mode);for(let t of["places","lighting","guide","setup"])Ge(t).onclick=()=>this.open(t);Ge("shade").onclick=Ge("close").onclick=()=>this.close(),Ge("back").onclick=()=>e.next(-1),Ge("next").onclick=()=>e.next(1),Ge("full").onclick=()=>this.fullscreen(),Ge("reset").onclick=()=>this.reset(),Ge("action").onclick=()=>e.useAction(),Ge("recover").onclick=()=>this.clean()}get closed(){return Ge("panel").hidden}sync(){let e=this.c;for(let t of document.querySelectorAll("[data-mode]"))t.setAttribute("aria-current",String(e.mode===t.dataset.mode));Ge("vertical").hidden=Ge("lift").hidden=e.mode!=="drone",Ge("zone").textContent=e.mode==="film"?"电影巡游　"+String(e.activeCut+1).padStart(2,"0")+" / 16":e.focus?.zone||"史莱克城",Ge("place").textContent=e.mode==="film"?e.cameras[e.activeCamera].title:e.focus?.title||"学院西门",Ge("caption").textContent=e.mode==="film"?"拖动接管镜头，或用左右按钮切换机位。":e.focus?.caption||""}tick(){let e=this.c,t=e.camera.position;if(e.statsOn&&(Ge("gpu").textContent=e.adapter.replace("NVIDIA GeForce ","").replace(" Laptop GPU","").replace("(R)","")+"　·　"+(e.fps?Math.round(e.fps)+" FPS":"载入中")+(this.closed?"":"　菜单节能")),Ge("perf")&&(Ge("perf").textContent=e.canvas.width+" × "+e.canvas.height+"　/　"+(e.autoadapt?"自动 · ":"")+["流畅","均衡","精细"][e.quality]+"　/　菜单内节能"),Ge("needle").style.transform="rotate("+(90-e.yaw*180/Math.PI)+"deg)",Ge("metaA").textContent=(e.walking?"步速 ":"速度 ")+Math.round(e.actSpeed*3.6)+" km/h",Ge("metaB").textContent="标高 "+t.z.toFixed(1)+" m",Ge("status").textContent=e.atlas.blocks.failure&&e.atlas.loaded<.99?"部分细节正在重试":e.atlas.loaded<.69?"正在载入街区　"+Math.floor(e.atlas.loaded*100)+"%":"",Ge("action").hidden=!e.action,e.action&&(Ge("action").textContent="X　"+e.action.label),e.mode!=="film"&&t.z<515&&!e.fixedShot){let n=e.nearest(t);if(n&&n.id!==e.selected&&e.focus){let i=Math.hypot(t.x-n.pos[0],t.y-n.pos[1],t.z-n.pos[2]),s=Math.hypot(t.x-e.focus.pos[0],t.y-e.focus.pos[1],t.z-e.focus.pos[2]);i+18<s&&i<(e.walking?42:94)&&Math.abs(t.z-n.pos[2])<30&&(e.focus=n,e.selected=n.id,this.sync())}}}toast(e){let t=Ge("toast");clearTimeout(this.to),t.textContent=e,t.classList.add("show"),this.to=setTimeout(()=>t.classList.remove("show"),2320)}close(){this.closed||(Ge("panel").hidden=Ge("shade").hidden=!0,this.c.lastAdapt=performance.now()+1150,this.c.fpsTime=performance.now(),this.c.st=this.c.frameno,this.c.deadline=0,this.c.canvas.focus({preventScroll:!0}))}clean(){document.body.classList.toggle("clean"),Ge("hud").hidden=document.body.classList.contains("clean"),Ge("recover").hidden=!Ge("hud").hidden}reset(){let e=this.c;this.close(),e.setMode("drone",!1),e.shot("A01","west_gate"),e.activeCut=0,e.flight=29,history.replaceState(null,"",location.pathname),this.sync(),this.toast("回到学院西门")}async fullscreen(){try{document.fullscreenElement?await document.exitFullscreen():await Ge("stage").requestFullscreen()}catch{this.toast("可使用浏览器的全屏功能")}}open(e){if(!this.closed&&this.last===e){this.close();return}this.last=e,document.exitPointerLock?.();let t=this.c,n=Ge("body");t.keys.clear(),t.intent.set(0,0),n.replaceChildren(),n.scrollTop=0,Ge("panel").hidden=Ge("shade").hidden=!1,Ge("panel").classList.toggle("short",e!=="places"),Ge("panelTitle").textContent={places:"地标导航",lighting:"光线与天气",guide:"操作说明",setup:"画质与人物"}[e];let i=o=>n.append(xt("h3","",o)),s=o=>n.append(xt("p","",o)),r=(o,c,l)=>{let f=xt("div","row");o.forEach((p,h)=>f.append(cs(p,()=>{l(h),[...f.children].forEach((u,g)=>u.classList.toggle("on",g===h))},c===h?"on":""))),n.appendChild(f)};if(e==="places"){this.places(n);return}if(e==="guide"){s("从西门站出发，沿青砖街走到外院，穿过林荫后渡湖登岛。可以随时在地标导航中换一处落脚。");let o=[["1 2 3 4","飞行、第一人称、第三人称、电影"],["W A S D","前后与左右移动"],["Q E","无人机下降与上升"],["Shift","加速飞行或跑步"],["拖动 / 方向键","抬头、低头、转身"],["右键 / Esc","锁定鼠标与退出"],["滚轮","飞行调速，步行调整视角"],["X","乘电梯或在渡口过湖"],["V / Z","切换人称与左右肩"],["M / R","地标导航与返回起点"],["F / H","全屏与隐藏控制栏"],["G","显示显卡与帧率"]];for(let[l,f]of o){let p=xt("div","how"),h=xt("span");l.split(" ").forEach(u=>h.append(xt("kbd","",u))),p.append(h,xt("span","",f)),n.appendChild(p)}i("触屏"),s("左手推动摇杆，右手拖动画面。飞行时点按升降键。若帧率较低，可切换为流畅画质。"),i("关于"),s("《龙王传说》时期的史莱克城，非官方三维建筑习作。场景、空间尺度与室内布置包含原创设计。");let c=xt("a","small","素材来源和第三方许可 ↗");c.href="./credits.txt",c.target="_blank",c.rel="noopener",n.append(c)}if(e==="lighting"){let o=t.atmos;i("时刻"),r(["日间","傍晚","夜间"],o.sunMode,c=>o.set(c,o.weather,o.season)),i("天气"),r(["晴朗","薄雾","细雨","飘雪"],o.weather,c=>o.set(o.sunMode,c,o.season)),i("季节"),r(["春","夏","秋","冬"],o.season,c=>o.set(o.sunMode,o.weather,c)),i("曝光"),this.range(n,.46,1.87,.01,o.u.expo.value,c=>{o.u.expo.value=c})}if(e==="setup"){i("当前设备"),s(t.adapter||"浏览器未提供显卡名称");let o=xt("p");o.id="perf",n.append(o),i("画质"),r(["自动","流畅","均衡","精细"],t.autoadapt?0:t.quality+1,l=>{t.autoadapt=l===0,t.useScale=1,t.quality=t.atlas.quality=l===0?t.integrated||matchMedia("(pointer:coarse)").matches?0:1:l-1,t.preference("quality",l?l-1:"auto"),t.slow=t.stable=0,t.atlas.triangleLimit=0,t.atlas.clearQueue(),t.resize(),t.atmos.invalidate()}),s("流畅模式减少远景和动态阴影。精细模式增加局部反射。");let c=[0,30,60,90,120];i("帧率上限"),r(["不限","30","60","90","120"],c.indexOf(t.fpsCap),l=>{t.fpsCap=c[l],t.preference("cap",t.fpsCap),t.deadline=t.slow=t.stable=0,t.lastAdapt=performance.now()+1111}),s(t.integrated?"当前窗口使用核显或低功耗图形设备。若电脑有独显，请用系统中选了高性能显卡的浏览器打开。":"希望降低功耗和风扇声时，可以把帧率限制在 60。"),i("显示显卡和帧率"),r(["关闭","显示"],+t.statsOn,l=>{t.statsOn=!!l,t.preference("stats",l),Ge("gpu").hidden=!t.statsOn}),i("随行学员"),r(["短发 · 帆布包","束发 · 皮书包"],t.style==="T01"?0:1,l=>{t.style=["T01","T02"][l],t.preference("style",t.style),t.setMode("third",!1),t.ensureAvatar()}),i("飞行速度"),this.range(n,2,310,1,t.flight,l=>{t.flight=l}," 米/秒"),i("视野"),this.range(n,31,93,1,t.fov,l=>{t.fov=l},"°")}}range(e,t,n,i,s,r,o=""){let c=xt("input");Object.assign(c,{type:"range",min:t,max:n,step:i,value:s});let l=xt("p","",c.value+o);c.oninput=()=>{r(+c.value),l.textContent=c.value+o},e.append(c,l)}places(e){let t=this.c,n=xt("div","map");for(let[p,h,u,g,x]of[["spirit","传灵塔",10,58,0],["west_gate","西门",35,63,1],["academy_court","外院主楼",52,48,0],["gate","内院",71,52,1],["island_dock","海神岛",65,38,0]]){let b=cs("",()=>t.jump(p),x?"bottom":"");b.style.left=u+"%",b.style.top=g+"%",b.append(xt("span","",h)),n.append(b)}e.append(n);let i=xt("div","chapter");for(let[p,h]of[["W01","全城鸟瞰"],["W03","天际线"],["C07","湖面远望"],["C27","登岛见阁"]])i.append(cs(h,()=>t.aerial(p)));e.append(i);let s=xt("input","search");s.type="search",s.placeholder="搜索 "+t.points.length+" 处可达地点",s.setAttribute("aria-label","搜索地标");let r=xt("div","chapter"),o=xt("div"),c="精选",l=["精选","全部","航拍",...new Set(t.points.map(p=>p.zone))];function f(){o.replaceChildren();for(let u of r.children)u.classList.toggle("on",u.textContent===c);let p=s.value.trim().toLocaleLowerCase(),h=p?t.points.filter(u=>(u.title+u.zone+u.id).toLowerCase().includes(p)):c==="精选"?t.ui.sequence.map(u=>t.point[u]):c==="航拍"?$g.map(([u,g])=>({title:g,id:u,zone:"航拍",aerial:!0})):t.points.filter(u=>c==="全部"||u.zone===c);for(let u of h.filter(Boolean)){let g=cs("",()=>u.aerial?t.aerial(u.id):t.jump(u.id),"place"+(u.id===t.selected?" chosen":""));g.append(xt("small","",u.zone),xt("b","",u.title)),g.insertAdjacentHTML("beforeend",Qg("arrow")),o.append(g)}h.length||o.append(xt("p","","未找到这个地标。试试「西门」或「海神阁」。"))}for(let p of l)r.append(cs(p,()=>{c=p,s.value="",f()}));s.oninput=f,e.append(s,r,o),f()}};globalThis.__academyTraffic=mo;var Bt=a=>document.getElementById(a),en=G,il=new en(0,0,1),e0=Qr.lerp,gn=Qr.clamp,ol=Math.PI,u_=ol*2,Ea=matchMedia("(pointer:coarse)").matches,sl=["A01","W03","U01","T04","T07","U11","A15","A02","A03","A10","B01","B07","C11","C07","C27","C09"],t0=["west_gate","spirit","spirit","spirit_hall","spirit_sky","air","west_station","west_street","academy_court","workers","gate","pond","dock","dock","sanctum","sanctum"];var ui=new URLSearchParams(location.search),yo=(a,e="")=>{try{return localStorage.getItem("academy.web."+a)??e}catch{return e}};function Id(a){let e=a.getExtension("WEBGL_debug_renderer_info");return e&&a.getParameter(e.UNMASKED_RENDERER_WEBGL)||a.getParameter(a.RENDERER)||"WebGL 2"}var kd=a=>/Intel|Iris|Vega|Radeon\(TM\) Graphics|UHD Graphics|SwiftShader|llvmpipe|Basic Render|Adreno|Mali|Apple GPU/i.test(a)&&!/GeForce|Arc\(TM\) [AB][5-9]/i.test(a);function n0(a){if(Ea||a===0)return!1;if(a>=1)return!0;let e=document.createElement("canvas");e.width=e.height=1;let t=e.getContext("webgl2",{powerPreference:"high-performance",antialias:!1});if(!t)return!1;let n=!kd(Id(t));return t.getExtension("WEBGL_lose_context")?.loseContext(),n}var Cd=null,cl=!1;function vo(a){cl||(cl=!0,console.error(a),Bt("intro").classList.remove("done"),Bt("intro").hidden=!1,Bt("loading").textContent=/webgl|context|renderer/i.test(String(a))?"请启用浏览器硬件加速和 WebGL 2 后重新打开。":"城市场景没有完整载入，请检查网络再试。",Bt("bar").style.width="100%",Bt("retry").hidden=!1,Bt("retry").onclick=()=>location.reload())}function ll(a,e){Bt("bar").style.width=(a*100).toFixed(1)+"%",Bt("loading").textContent=e}var rl=(a,e)=>Math.hypot(a.x-e[0],a.y-e[1]),a0=a=>[Math.atan2(a.y,a.x),Math.atan2(a.z,Math.hypot(a.x,a.y))],i0=(a,e)=>Math.atan2(Math.sin(e-a),Math.cos(e-a)),hl=class{constructor(e){this.db=e,this.mode="drone",this.flight=29,this.turnKey=0,this.keys=new Set,this.intent=new Xe,this.ready=!1,this.pending=!1,this.idle=!1,this.quality=Ea?0:1,this.autoadapt=!0;let t=ui.get("quality")??yo("quality"),n=/^[012]$/.test(t);n&&(this.quality=Number(t)),this.canvas=Bt("world"),this.stage=Bt("stage"),this.renderer=new no({canvas:this.canvas,alpha:!1,antialias:n0(n?+t:-1),logarithmicDepthBuffer:!0,powerPreference:"high-performance"});let i=this.renderer.getContext(),s=Id(i);this.adapter=s.replace(/^ANGLE\s*\([^,]*,\s*/,"").replace(/\s*(\(0x[0-9a-f]+\).*|Direct3D.*|, D3D.*| Vulkan.*| OpenGL.*)$/i,"").slice(0,81),this.integrated=kd(s),this.soft=/SwiftShader|llvmpipe|Basic Render/i.test(s),this.integrated&&!n&&(this.quality=0),this.autoadapt=!n,this.useScale=1,this.lastAdapt=0,this.slow=0,this.stable=0,this.statsOn=ui.has("stats")?ui.get("stats")!=="0":yo("stats",this.integrated?"1":"0")==="1",this.fpsCap=Number(yo("cap","0")),[0,30,60,90,120].includes(this.fpsCap)||(this.fpsCap=0),this.deadline=0,Bt("gpu").hidden=!this.statsOn,this.renderer.outputColorSpace=At,this.renderer.debug.onShaderError=(r,o,c,l)=>{console.error("Shader failed",r.getProgramInfoLog(o),r.getShaderInfoLog(c),r.getShaderInfoLog(l)),vo(new Error("WebGL shader"))},this.renderer.autoClear=!0,this.camera=new Ut(57,innerWidth/innerHeight,.073,68e3),this.camera.up.copy(il),this.scene=new Ti,this.atmos=new fo(this.renderer,this.scene,e);for(let[r,o,c]of[[4251.528,1445.136,89.0812],[4248.876,1491.755,94.4845],[6749.497,1014.092,12.7885],[6762.651,987.474,12.828],[-1078,40.3,12.045],[-6838,-1618,11.95]])e.nav.paths.push({width:1.15,line:[[r-.383,o,c],[r+.383,o,c]]});this.atlas=new lo(e,this.scene,this.atmos,this.quality),this.now=0,this.t0=performance.now(),this.frameno=0,this.fps=0,this.st=0,this.foot=new en,this.fly=new en,this.viewZ=1.62,this.actSpeed=0,this.runSpeed=0,this.dir=new en,this.yaw=0,this.pitch=0,this.yawBody=0,this.fov=60,this.smoothDir=!1,this.selected="west_gate",this.camEye=new en,this.lastTick=0,this.flySpeed=0,this.prevZ=12,this.style=yo("style")==="T02"?"T02":"T01",this.lensSign=1,this.persons={},this.av=null,this.actors=[],this.points=e.nav.points,this.points.push({id:"workers",title:"工读生宿舍",zone:"外院",pos:[-1078,40.3,12.01],aim:[-1037,45.86,14.07],caption:"沿着青石小径走到木窗前。"},{id:"air",title:"凌空港",zone:"外城",pos:[-6838,-1618,12.071],aim:[-6838,-1771,43.11],caption:"双塔之间是玻璃天桥。"},{id:"courtyard",title:"镜水前庭",zone:"外城",pos:[-10346.28,-1146.27,12.152],aim:[-10358,-755,73.63],caption:"从新建的转乘廊沿着水庭走向塔门。"}),this.point=Object.fromEntries(this.points.map(r=>[r.id,r])),this.links=[...e.nav.links,{from:this.point.boat.pos,point:"island_dock",label:"渡湖去海神岛",radius:36},{from:this.point.island_dock.pos,point:"boat",label:"返回南渡口",radius:15}],this.ui=new xo(this),this.resize(),this.bind()}preference(e,t){try{localStorage.setItem("academy.web."+e,String(t))}catch{}}resize(){let e=this.stage.clientWidth||innerWidth,t=this.stage.clientHeight||innerHeight,n=this.soft&&this.quality===0?268e3:[this.integrated?832e3:1116e3,234e4,467e4][this.quality],i=Math.min(Math.max(1,devicePixelRatio),[1,1.27,1.66][this.quality],Math.sqrt(n/(e*t)))*this.useScale;this.renderer.setPixelRatio(i),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.atlas&&(this.atlas.dirty=!0)}async start(){await this.atlas.init(),this.cameras=this.db.camera,this.activeCut=0,this.focus=this.point.west_gate,this.shot("A01","west_gate");let e=location.hash.slice(1)||ui.get("go"),t=ui.get("mode"),n=ui.get("view");Object.prototype.hasOwnProperty.call(this.cameras,n)?this.aerial(n):e&&Object.prototype.hasOwnProperty.call(this.point,e)&&this.jump(e),["third","first","film","drone"].includes(t)&&(this.setMode(t,!1),this.walking&&this.keepLink(this.selected)),this.ui.sync(),this.time=performance.now(),this.atlas.updateTraffic(0,this.camera.position,0),this.frame(this.time)}setMode(e,t=!0){if(!this.cameras||!["drone","film","first","third"].includes(e))return;if(this.mode===e){e==="film"&&this.next(1);return}let n=this.walking;if(e==="film"&&(this.keys.clear(),this.intent.set(0,0)),e==="film")this.returnFoot=null,this.mode="film",this.enterFilm(this.activeCut);else if(e==="drone")this.returnFoot=n?this.foot.clone():null,this.fly.copy(this.camera.position),this.mode=e,this.fov=60,this.atmos.u.hideHead.value=0;else{if(!n){let i=this.camera.position,s=this.focus;(!s||rl(i,s.pos)>460||Math.abs(i.z-s.pos[2])>165)&&(s=this.nearest(i,!0));let r=!1;if(this.returnFoot)this.foot.copy(this.returnFoot),r=!0,this.returnFoot=null;else{let o=new en(i.x,i.y,i.z-1.66);this.atlas.blocker.safe(o)&&(this.foot.copy(o),this.foot.z=this.atlas.blocker.floor(o),r=!0)}r||(this.foot.set(...s.pos),this.focus=s,this.selected=s.id,(rl(i,s.pos)>12||Math.abs(i.z-s.pos[2])>9)&&this.lookTo(new en(...s.aim).sub(this.foot).addScaledVector(il,-1.61))),this.lastSafe=null,this.yawBody=this.yaw,this.prevZ=this.foot.z,this.viewZ=this.foot.z+1.63,this.hasStep=!0}this.mode=e,this.fixedShot=!1,this.fov=e==="first"?69:60,this.ensureAvatar()}this.av&&(this.av.visible=this.walking),this.atlas.clearQueue(),this.atmos.invalidate(),this.ui.sync(),this.walking||this.atlas.leaveGround(),t&&(this.keepLink(e==="film"?"":this.selected),e==="film"?this.ui.toast("电影巡游 · 拖动画面接管相机"):e==="drone"?this.ui.toast(Ea?"拖动环视 · 左摇杆移动 · 右侧升降":"自由飞行 · Q 下降，E 上升，滚轮调速"):this.ui.toast((e==="first"?"第一人称":"第三人称")+" · "+(Ea?"左侧摇杆行走":"W A S D 行走，Shift 快跑")))}get walking(){return this.mode==="first"||this.mode==="third"}lookTo(e){[this.yaw,this.pitch]=a0(e)}shot(e,t){let n=this.cameras[e];n&&(this.returnFoot=null,this.activeCamera=e,this.fly.set(...n.pos),this.lookTo(new en(...n.dir)),this.fov=gn(2*Math.atan(18/(Math.max(1.2,this.camera.aspect)*n.lens))*180/ol,17,83),this.focus=this.point[t]||this.nearest(this.fly,!0),this.selected=this.focus.id,this.camera.position.copy(this.fly),this.foot.set(...this.focus.pos),this.hasStep=!1,this.fixedShot=!0,this.atlas.clearQueue(),this.atmos.invalidate())}enterFilm(e){this.activeCut=(e+sl.length)%sl.length,this.shot(sl[this.activeCut],t0[this.activeCut]),this.startFly=this.fly.clone(),this.filmT=0,this.filmFov=this.fov,this.filmYaw=this.yaw,this.ui.sync()}next(e){if(this.mode==="film"){this.enterFilm(this.activeCut+e);return}let t=this.ui.sequence;this.jump(t[(Math.max(0,t.indexOf(this.selected))+e+t.length)%t.length])}nearest(e,t=!1){let n=null,i=1e9;for(let s of this.points){let r=rl(e,s.pos)+Math.abs(e.z-s.pos[2])*(t?.4:2.4);r<i&&(i=r,n=s)}return n}jump(e,t=""){let n=this.point[e];n&&(this.ui.close(),t?this.setMode(t,!1):this.mode==="film"&&(this.mode="drone"),this.selected=e,this.focus=n,this.foot.set(...n.pos),this.returnFoot=null,this.hasStep=!0,this.lastSafe=null,this.fixedShot=!1,this.fly.copy(this.foot).addScaledVector(il,1.68),this.camera.position.copy(this.fly),this.lookTo(new en(...n.aim).sub(this.fly)),this.yawBody=this.yaw,this.viewZ=this.foot.z+1.63,this.prevZ=this.foot.z,this.fov=this.mode==="first"?68:58,this.keys.clear(),this.intent.set(0,0),this.actSpeed=0,this.atlas.clearQueue(),this.atmos.invalidate(),this.ui.sync(),this.ready&&this.ui.toast(n.title),this.keepLink(e))}keepLink(e,t){try{let n=new URL(location.href);n.searchParams.delete("go"),n.searchParams.delete("view"),t&&n.searchParams.set("view",t),n.hash=e||"",this.mode==="drone"?n.searchParams.delete("mode"):n.searchParams.set("mode",this.mode),history.replaceState(null,"",n)}catch{}}aerial(e){this.ui.close(),this.setMode("drone",!1),this.shot(e,{A01:"west_gate",A15:"west_station",W03:"spirit",W01:"academy_court",W05:"island_dock",C07:"dock",C27:"sanctum",U01:"courtyard",A03:"academy_court",W06:"west_gate",B01:"gate",U11:"air"}[e]),this.focus={...this.focus,title:this.cameras[e].title,zone:"无人机航拍"},this.keepLink("",e),this.ui.sync()}ensureAvatar(){if(this.av&&this.av.userData.key===this.style)return;let e=this.db.skins[this.style];if(!e)return;let t=this.atlas.available(e.id,0);if(!t){this.atlas.prime(e.id);return}this.av&&this.scene.remove(this.av),this.walker=new go(e.bones),this.av=new Tt(t,this.atmos.body),this.av.userData.key=this.style,this.av.frustumCulled=!1,this.av.name="学员",this.scene.add(this.av)}useAction(){this.action?.point&&this.jump(this.action.point,this.walking?this.mode:"first")}updateInput(e){let t=x=>this.keys.has(x)?1:0,n=t("KeyW")-t("KeyS")-this.intent.y,i=t("KeyD")-t("KeyA")+this.intent.x,s=Math.sqrt(n**2+i**2);s>1&&(n/=s,i/=s);let r=t("KeyE")-t("KeyQ")+t("Space")-t("KeyC"),o=t("ShiftLeft")||t("ShiftRight"),c=t("ArrowRight")-t("ArrowLeft"),l=t("ArrowUp")-t("ArrowDown");this.mode==="film"&&(c||l||s>.04||r)&&this.setMode("drone",!1),this.yaw-=c*e*1.32,this.pitch=gn(this.pitch+l*e*1.27,-1.544,1.544);let f=Math.sin(this.yaw),p=Math.cos(this.yaw),h=Math.sin(this.pitch),u=Math.cos(this.pitch);this.dir.set(p*u,f*u,h);let g=new en(f,-p,0);if(this.walking){let x=o||s>.98&&Ea?4.97:1.985,b=(p*n+f*i)*x*e,d=(f*n-p*i)*x*e,m=this.atlas.blocker;if(this.collisionVersion!==this.atlas.collisionVersion&&(this.collisionVersion=this.atlas.collisionVersion,!m.safe(this.foot))){let A=m.recover(this.foot,this.lastSafe);A&&this.foot.copy(A)}let M=m.step(this.foot,new en(b,d,0),e);(b||d)&&m.safe(M)&&(this.lastSafe?this.lastSafe.copy(M):this.lastSafe=M.clone()),this.actSpeed=Math.hypot(this.foot.x-M.x,this.foot.y-M.y)/Math.max(3e-4,e);let v=M.z-this.foot.z;this.foot.copy(M);let S=i0(this.yawBody,this.yaw);this.yawBody+=S*(1-Math.exp(-e*15)),this.ensureAvatar();let _=this.foot.z+1.646,E=this.yawBody+ol/2;if(this.av){this.av.visible=!0,this.av.position.copy(this.foot),this.av.rotation.z=E;let A=this.walker.tick(e,{speed:this.actSpeed,turn:gn(S*10,-4,4),back:n<-.15,strafe:i,stairs:gn(v/Math.max(.001,e),-1.5,1.5),grounded:!0,crouch:!1,seat:!1,first:this.mode==="first"});this.av.material.uniforms.bones.value=A.bones,this.atmos.u.hideHead.value=this.mode==="first"?1:0,_=this.foot.z+A.eye[2]}this.viewZ=e0(this.viewZ,_,1-Math.exp(-e*15));let y=this.camEye.copy(this.foot);if(y.z=this.viewZ,this.mode==="first")this.camera.position.copy(this.atlas.blocker.camera(y,y.clone().addScaledVector(new en(p,f,0),.167)));else{y.z-=.232;let A=y.clone().addScaledVector(this.dir,-(this.camera.aspect<.8?3.97:3.48)).addScaledVector(g,(this.camera.aspect<.8?.193:.441)*this.lensSign);A.z=gn(A.z+.581,this.foot.z+.57,this.foot.z+4.92),this.camera.position.copy(this.atlas.blocker.camera(y,A)),this.av&&this.camera.position.distanceTo(y)<.38&&(this.av.visible=!1)}}else if(this.mode==="drone"){let x=this.flight*(o?6.3:1),b=this.fly.clone();(n||i||r)&&(this.fixedShot=!1,this.returnFoot=null),n&&this.fly.addScaledVector(this.dir,n*x*e),i&&this.fly.addScaledVector(g,i*x*e),r&&(this.fly.z+=r*x*e*.82),this.fly.x=gn(this.fly.x,-17200,16800),this.fly.y=gn(this.fly.y,-15280,13e3);let d=(this.fly.x-4250)**2/2250**2+(this.fly.y-1500)**2/1750**2<1.11;this.fly.z=gn(this.fly.z,d?6.68:12.583,14910),this.camera.position.copy(this.fly),this.actSpeed=b.distanceTo(this.fly)/Math.max(.001,e)}else{this.filmT+=e,this.filmT>8.7&&this.enterFilm(this.activeCut+1);let x=this.filmT/8.7,b=this.fly.z>180?31:this.fly.z>50?7:.77;this.camera.position.copy(this.startFly).addScaledVector(g,(x-.5)*b),this.fov=this.filmFov*(1-.069*x)}this.camera.fov=this.fov,this.camera.updateProjectionMatrix(),this.camera.lookAt(this.camera.position.clone().add(this.dir)),this.camera.updateMatrixWorld(!0)}frame(e){if(cl)return;if(document.hidden&&this.frameBound){this.time=e,requestAnimationFrame(this.frameBound);return}let t=this.ready?this.ui.closed?this.fpsCap:Math.min(this.fpsCap||30,30):0;if(t){let i=1e3/t;if(e<this.deadline-.75){requestAnimationFrame(this.frameBound);return}this.deadline=this.deadline<e-i||!this.deadline?e+i:this.deadline+i}else this.deadline=0;let n=Math.min(.102,Math.max(.001,(e-this.time)*.001));if(this.time=e,this.now+=n,this.updateInput(n),this.atlas.updateTraffic(this.now,this.camera.position,1-this.atmos.u.day.value),this.atlas.choose(this.camera,this.stage.clientHeight,this.walking?this.foot:null),this.walking)for(let i of Object.values(this.db.skins))i===this.db.skins[this.style]&&this.atlas.available(i.id,0);if(!this.ready){let i=this.atlas.loaded;if(ll(.24+.76*i,"正在展开城市  ·  "+Math.round(i*100)+"%"),(i>.705&&this.atlas.faces>3e3||e-this.t0>12e3&&this.atlas.faces>2e3)&&(this.atmos.u.detail.value>.05||e-this.t0>9700)&&(this.atmos.trees||e-this.t0>12e3))this.ready=!0,this.fpsTime=e,this.st=this.frameno,this.fps=0,this.lastAdapt=e+1650,Bt("intro").classList.add("done"),Bt("hud").hidden=!1,setTimeout(()=>{Bt("intro").hidden=!0},651),this.canvas.focus({preventScroll:!0});else if(e-this.t0>56e3&&this.atlas.faces<=2e3){vo(new Error("city data timeout"));return}}if(this.atmos.refresh(e,n,this.camera.position,this.dir,this.atlas),this.renderer.render(this.scene,this.camera),this.frameno++,this.fpsTime||(this.fpsTime=e),e-this.fpsTime>1e3&&(this.fps=1e3*(this.frameno-this.st)/(e-this.fpsTime),this.fpsTime=e,this.st=this.frameno),this.autoadapt&&this.ready&&e-this.lastAdapt>1100&&this.fps>0&&!document.hidden&&this.ui.closed&&(this.lastAdapt=e,this.slow=this.fps<(this.fpsCap===30?24:32)?this.slow+1:0,this.stable=this.fps>(this.fpsCap===30?28:54)&&this.atlas.loaded>.86?this.stable+1:0,this.slow>1&&(this.quality>0||this.useScale>.626)&&(this.quality>0&&this.useScale<=.818?(this.quality--,this.atlas.quality=this.quality,this.useScale=.95,this.atlas.clearQueue(),this.atmos.invalidate()):this.useScale=Math.max(.625,this.useScale*.841),this.atlas.triangleLimit=this.quality===0?Math.round(812e3*this.useScale):0,this.slow=0,this.resize()),this.stable>4&&this.useScale<.998&&(this.useScale=Math.min(1,this.useScale+.062),this.stable=0,this.atlas.triangleLimit=this.quality===0?Math.round(812e3*this.useScale):0,this.resize())),e-this.lastTick>180){if(this.action=null,this.walking)for(let i of this.links){let s=this.foot.distanceTo(new en(...i.from));s<i.radius&&(!this.action||s<this.action.d)&&(this.action={...i,d:s})}this.ui.tick(),this.lastTick=e}this.frameBound||(this.frameBound=i=>this.frame(i)),requestAnimationFrame(this.frameBound)}bind(){let e=this.canvas,t=(o,c)=>{this.mode==="film"&&this.setMode("drone",!1),this.yaw-=o*(Ea?.0044:.00348),this.pitch=gn(this.pitch-c*(Ea?.0044:.00348),-1.53,1.53)},n=null;e.addEventListener("pointerdown",o=>{if(document.pointerLockElement!==e){if(o.button===2){e.requestPointerLock?.();return}n=[o.clientX,o.clientY,o.pointerId],e.setPointerCapture(o.pointerId),e.focus()}}),e.addEventListener("pointermove",o=>{if(document.pointerLockElement===e){t(o.movementX,o.movementY);return}!n||n[2]!==o.pointerId||(t(o.clientX-n[0],o.clientY-n[1]),n[0]=o.clientX,n[1]=o.clientY)});for(let o of["lostpointercapture","pointerup","pointercancel"])e.addEventListener(o,()=>{n=null});e.addEventListener("contextmenu",o=>o.preventDefault()),e.addEventListener("wheel",o=>{o.preventDefault(),this.mode==="drone"?(this.flight=gn(this.flight*Math.exp(-o.deltaY*.00161),2,418),this.ui.toast("飞行速度 "+this.flight.toFixed(0)+" 米/秒")):this.fov=gn(this.fov+o.deltaY*.052,29,93)},{passive:!1}),document.addEventListener("visibilitychange",()=>{this.st=this.frameno,this.fpsTime=this.time=performance.now(),this.fps=0,this.slow=this.stable=this.deadline=0,this.keys.clear(),this.intent.set(0,0)}),addEventListener("resize",()=>this.resize()),addEventListener("blur",()=>{this.keys.clear(),n=null,this.intent.set(0,0)}),addEventListener("keydown",o=>{if(o.key==="Escape"){this.ui.close();return}if(o.target.tagName==="INPUT"||o.ctrlKey||o.metaKey||o.altKey)return;let c=o.code;if(["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(c)&&o.preventDefault(),!o.repeat){if(c==="KeyM"){this.ui.open("places");return}if(c==="KeyG"){this.statsOn=!this.statsOn,Bt("gpu").hidden=!this.statsOn,this.preference("stats",+this.statsOn);return}if(c==="KeyH"){this.ui.clean();return}if(c==="KeyF"){this.ui.fullscreen();return}if(c==="Slash"){this.ui.open("guide");return}if(this.ui.closed){if(/^Digit[1234]$/.test(c)){this.setMode(["drone","first","third","film"][+o.key-1]);return}c==="KeyR"&&this.ui.reset(),(c==="KeyX"||c==="Enter"&&this.action)&&this.useAction(),c==="KeyV"&&this.setMode(this.mode==="first"?"third":"first"),c==="KeyZ"&&(this.lensSign*=-1),c==="BracketLeft"&&this.next(-1),c==="BracketRight"&&this.next(1),this.keys.add(c)}}}),addEventListener("keyup",o=>this.keys.delete(o.code));let i=Bt("stick"),s=i.firstElementChild,r=o=>{if(!i.hasPointerCapture(o.pointerId))return;let c=i.getBoundingClientRect(),l=(o.clientX-c.x-c.width*.5)/31,f=(o.clientY-c.y-c.height*.5)/31,p=Math.max(1,Math.hypot(l,f));this.intent.set(l/p,f/p),s.style.transform="translate("+l*29/p+"px,"+f*29/p+"px)"};i.onpointerdown=o=>{i.setPointerCapture(o.pointerId),r(o)},i.onpointermove=r,i.onlostpointercapture=()=>{s.style.transform="none",this.intent.set(0,0)},document.querySelectorAll("[data-press]").forEach(o=>{o.onpointerdown=c=>{o.setPointerCapture(c.pointerId),this.keys.add(o.dataset.press)},o.onlostpointercapture=()=>this.keys.delete(o.dataset.press)}),e.addEventListener("webglcontextlost",o=>{o.preventDefault(),vo("WebGL context lost")})}};async function s0(){ll(.071,"正在载入全城地标");let a=await vd();ll(.191,"正在连接西门站和学院"),Cd=new hl(a),await Cd.start()}s0().catch(vo);})();
