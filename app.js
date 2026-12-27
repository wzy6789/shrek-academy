(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Xl=0,Qo=1,Jl=2;var Vi=1,Kl=2,ni=3,ra=0,Pt=1,Zt=2,En=0,ai=1,$o=2,ec=3,tc=4,Yl=5;var va=100,Zl=101,Ql=102,$l=103,eh=104,th=200,nh=201,ah=202,ih=203,nc=204,ac=205,sh=206,rh=207,oh=208,ch=209,lh=210,hh=211,dh=212,fh=213,uh=214,Ds=0,Us=1,Ls=2,Xa=3,Os=4,Bs=5,zs=6,js=7,ic=0,ph=1,bh=2,mn=0,sc=1,rc=2,oc=3,cc=4,lc=5,hc=6,dc=7;var fc=300,oa=301,_a=302,hr=303,dr=304,Gi=306,$n=1e3,an=1001,Hs=1002,pt=1003,mh=1004;var Wi=1005;var it=1006,fr=1007;var On=1008,uc=1008,Qt=1009,pc=1010,bc=1011,ii=1012,ur=1013,$t=1014,Ft=1015,Gt=1016,pr=1017,br=1018,si=1020,mc=35902,gc=35899,xc=1021,yc=1022,Wt=1023,Mn=1026,ca=1027,mr=1028,gr=1029,la=1030,xr=1031;var yr=1033,qi=33776,Xi=33777,Ji=33778,Ki=33779,vr=35840,_r=35841,Mr=35842,wr=35843,Sr=36196,Ar=37492,Er=37496,Tr=37488,Rr=37489,Yi=37490,Cr=37491,Ir=37808,kr=37809,Pr=37810,Fr=37811,Nr=37812,Dr=37813,Ur=37814,Lr=37815,Or=37816,Br=37817,zr=37818,jr=37819,Hr=37820,Vr=37821,Gr=36492,Wr=36494,qr=36495,Xr=36283,Jr=36284,Zi=36285,Kr=36286;var Mi=2300,Vs=2301,Fs=2302,Go=2303,Wo=2400,qo=2401,Xo=2402;var gh=3200;var vc=0,xh=1,Bn="",At="srgb",ga="srgb-linear",wi="linear",tt="srgb";var Ns=7680;var yh=519,vh=512,_h=513,Mh=514,Yr=515,wh=516,Sh=517,Zr=518,Ah=519,Eh=35044,_c=35048;var Mc="300 es",un=2e3,Si=2001;function zd(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function jd(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}function Ja(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Th(){let a=Ja("canvas");return a.style.display="block",a}var Ml={},Ka=null;function wc(...a){let e="THREE."+a.shift();Ka?Ka("log",e,...a):console.log(e,...a)}function Rh(a){let e=a[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=a[1];t&&t.isStackTrace?a[0]+=" "+t.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function ke(...a){a=Rh(a);let e="THREE."+a.shift();if(Ka)Ka("warn",e,...a);else{let t=a[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...a)}}function Ne(...a){a=Rh(a);let e="THREE."+a.shift();if(Ka)Ka("error",e,...a);else{let t=a[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...a)}}function ma(...a){let e=a.join(" ");e in Ml||(Ml[e]=!0,ke(...a))}function Ch(a,e,t){return new Promise(function(n,i){function s(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:i();break;case a.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Ih={[Ds]:Us,[Ls]:zs,[Os]:js,[Xa]:Bs,[Us]:Ds,[zs]:Ls,[js]:Os,[Bs]:Xa},wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wl=1234567,vi=Math.PI/180,Ya=180/Math.PI;function ri(){let a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[a&255]+Ut[a>>8&255]+Ut[a>>16&255]+Ut[a>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function We(a,e,t){return Math.max(e,Math.min(t,a))}function Sc(a,e){return(a%e+e)%e}function Hd(a,e,t,n,i){return n+(a-e)*(i-n)/(t-e)}function Vd(a,e,t){return a!==e?(t-a)/(e-a):0}function _i(a,e,t){return(1-t)*a+t*e}function Gd(a,e,t,n){return _i(a,e,1-Math.exp(-t*n))}function Wd(a,e=1){return e-Math.abs(Sc(a,e*2)-e)}function qd(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*(3-2*a))}function Xd(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*a*(a*(a*6-15)+10))}function Jd(a,e){return a+Math.floor(Math.random()*(e-a+1))}function Kd(a,e){return a+Math.random()*(e-a)}function Yd(a){return a*(.5-Math.random())}function Zd(a){a!==void 0&&(wl=a);let e=wl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qd(a){return a*vi}function $d(a){return a*Ya}function ef(a){return a>0&&Number.isInteger(a)&&2**Math.round(Math.log2(a))===a}function tf(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function nf(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function af(a,e,t,n,i){let s=Math.cos,r=Math.sin,o=s(t/2),c=r(t/2),l=s((e+n)/2),d=r((e+n)/2),b=s((e-n)/2),f=r((e-n)/2),u=s((n-e)/2),m=r((n-e)/2);switch(i){case"XYX":a.set(o*d,c*b,c*f,o*l);break;case"YZY":a.set(c*f,o*d,c*b,o*l);break;case"ZXZ":a.set(c*b,c*f,o*d,o*l);break;case"XZX":a.set(o*d,c*m,c*u,o*l);break;case"YXY":a.set(c*u,o*d,c*m,o*l);break;case"ZYZ":a.set(c*m,c*u,o*d,o*l);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ga(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:case Uint8ClampedArray:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ht(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Qr={DEG2RAD:vi,RAD2DEG:Ya,generateUUID:ri,clamp:We,euclideanModulo:Sc,mapLinear:Hd,inverseLerp:Vd,lerp:_i,damp:Gd,pingpong:Wd,smoothstep:qd,smootherstep:Xd,randInt:Jd,randFloat:Kd,randFloatSpread:Yd,seededRandom:Zd,degToRad:Qd,radToDeg:$d,isPowerOfTwo:ef,ceilPowerOfTwo:tf,floorPowerOfTwo:nf,setQuaternionFromProperEuler:af,normalize:Ht,denormalize:Ga},Cc=class Cc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cc.prototype.isVector2=!0;var Je=Cc,sn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let c=n[i+0],l=n[i+1],d=n[i+2],b=n[i+3],f=s[r+0],u=s[r+1],m=s[r+2],x=s[r+3];if(b!==x||c!==f||l!==u||d!==m){let p=c*f+l*u+d*m+b*x;p<0&&(f=-f,u=-u,m=-m,x=-x,p=-p);let h=1-o;if(p<.9995){let g=Math.acos(p),M=Math.sin(g);h=Math.sin(h*g)/M,o=Math.sin(o*g)/M,c=c*h+f*o,l=l*h+u*o,d=d*h+m*o,b=b*h+x*o}else{c=c*h+f*o,l=l*h+u*o,d=d*h+m*o,b=b*h+x*o;let g=1/Math.sqrt(c*c+l*l+d*d+b*b);c*=g,l*=g,d*=g,b*=g}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=b}static multiplyQuaternionsFlat(e,t,n,i,s,r){let o=n[i],c=n[i+1],l=n[i+2],d=n[i+3],b=s[r],f=s[r+1],u=s[r+2],m=s[r+3];return e[t]=o*m+d*b+c*u-l*f,e[t+1]=c*m+d*f+l*b-o*u,e[t+2]=l*m+d*u+o*f-c*b,e[t+3]=d*m-o*b-c*f-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(i/2),b=o(s/2),f=c(n/2),u=c(i/2),m=c(s/2);switch(r){case"XYZ":this._x=f*d*b+l*u*m,this._y=l*u*b-f*d*m,this._z=l*d*m+f*u*b,this._w=l*d*b-f*u*m;break;case"YXZ":this._x=f*d*b+l*u*m,this._y=l*u*b-f*d*m,this._z=l*d*m-f*u*b,this._w=l*d*b+f*u*m;break;case"ZXY":this._x=f*d*b-l*u*m,this._y=l*u*b+f*d*m,this._z=l*d*m+f*u*b,this._w=l*d*b-f*u*m;break;case"ZYX":this._x=f*d*b-l*u*m,this._y=l*u*b+f*d*m,this._z=l*d*m-f*u*b,this._w=l*d*b+f*u*m;break;case"YZX":this._x=f*d*b+l*u*m,this._y=l*u*b+f*d*m,this._z=l*d*m-f*u*b,this._w=l*d*b-f*u*m;break;case"XZY":this._x=f*d*b-l*u*m,this._y=l*u*b-f*d*m,this._z=l*d*m+f*u*b,this._w=l*d*b+f*u*m;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],c=t[9],l=t[2],d=t[6],b=t[10],f=n+o+b;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(d-c)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>o&&n>b){let u=2*Math.sqrt(1+n-o-b);this._w=(d-c)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(o>b){let u=2*Math.sqrt(1+o-n-b);this._w=(s-l)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(c+d)/u}else{let u=2*Math.sqrt(1+b-n-o);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(c+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,r=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+r*o+i*l-s*c,this._y=i*d+r*c+s*o-n*l,this._z=s*d+r*l+n*c-i*o,this._w=r*d-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,r=-r,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+r*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ic=class Ic{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*i-o*n),d=2*(o*t-s*i),b=2*(s*n-r*t);return this.x=t+c*l+r*b-o*d,this.y=n+c*d+o*l-s*b,this.z=i+c*b+s*d-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,r=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*r-n*c,this.z=n*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return So.copy(this).projectOnVector(e),this.sub(So)}reflect(e){return this.sub(So.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ic.prototype.isVector3=!0;var V=Ic,So=new V,Sl=new sn,kc=class kc{constructor(e,t,n,i,s,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,o,c,l)}set(e,t,n,i,s,r,o,c,l){let d=this.elements;return d[0]=e,d[1]=i,d[2]=o,d[3]=t,d[4]=s,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],d=n[4],b=n[7],f=n[2],u=n[5],m=n[8],x=i[0],p=i[3],h=i[6],g=i[1],M=i[4],y=i[7],w=i[2],_=i[5],T=i[8];return s[0]=r*x+o*g+c*w,s[3]=r*p+o*M+c*_,s[6]=r*h+o*y+c*T,s[1]=l*x+d*g+b*w,s[4]=l*p+d*M+b*_,s[7]=l*h+d*y+b*T,s[2]=f*x+u*g+m*w,s[5]=f*p+u*M+m*_,s[8]=f*h+u*y+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*r*d-t*o*l-n*s*d+n*o*c+i*s*l-i*r*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8],b=d*r-o*l,f=o*c-d*s,u=l*s-r*c,m=t*b+n*f+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=b*x,e[1]=(i*l-d*n)*x,e[2]=(o*n-i*r)*x,e[3]=f*x,e[4]=(d*t-i*c)*x,e[5]=(i*s-o*t)*x,e[6]=u*x,e[7]=(n*c-l*t)*x,e[8]=(r*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*r+l*o)+r+e,-i*l,i*c,-i*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return ma("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ao.makeScale(e,t)),this}rotate(e){return ma("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ao.makeRotation(-e)),this}translate(e,t){return ma("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ao.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};kc.prototype.isMatrix3=!0;var Ue=kc,Ao=new Ue,Al=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),El=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sf(){let a={enabled:!0,workingColorSpace:ga,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===tt&&(i.r=Ln(i.r),i.g=Ln(i.g),i.b=Ln(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===tt&&(i.r=Wa(i.r),i.g=Wa(i.g),i.b=Wa(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Bn?wi:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ma("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ma("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[ga]:{primaries:e,whitePoint:n,transfer:wi,toXYZ:Al,fromXYZ:El,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:n,transfer:tt,toXYZ:Al,fromXYZ:El,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),a}var Xe=sf();function Ln(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Wa(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var Ca,Gs=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ca===void 0&&(Ca=Ja("canvas")),Ca.width=e.width,Ca.height=e.height;let i=Ca.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ca}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ja("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ln(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ln(t[n]/255)*255):t[n]=Ln(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rf=0,Za=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(Eo(i[r].image)):s.push(Eo(i[r]))}else s=Eo(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Eo(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Gs.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var of=0,To=new V,Vt=class a extends wn{constructor(e=a.DEFAULT_IMAGE,t=a.DEFAULT_MAPPING,n=an,i=an,s=it,r=On,o=Wt,c=Qt,l=a.DEFAULT_ANISOTROPY,d=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=ri(),this.name="",this.source=new Za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(To).x}get height(){return this.source.getSize(To).y}get depth(){return this.source.getSize(To).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $n:e.x=e.x-Math.floor(e.x);break;case an:e.x=e.x<0?0:1;break;case Hs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $n:e.y=e.y-Math.floor(e.y);break;case an:e.y=e.y<0?0:1;break;case Hs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=fc;Vt.DEFAULT_ANISOTROPY=1;var Pc=class Pc{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],d=c[4],b=c[8],f=c[1],u=c[5],m=c[9],x=c[2],p=c[6],h=c[10];if(Math.abs(d-f)<.01&&Math.abs(b-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(d+f)<.1&&Math.abs(b+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+u+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,y=(u+1)/2,w=(h+1)/2,_=(d+f)/4,T=(b+x)/4,v=(m+p)/4;return M>y&&M>w?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=_/n,s=T/n):y>w?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=_/i,s=v/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=T/s,i=v/s),this.set(n,i,s,t),this}let g=Math.sqrt((p-m)*(p-m)+(b-x)*(b-x)+(f-d)*(f-d));return Math.abs(g)<.001&&(g=1),this.x=(p-m)/g,this.y=(b-x)/g,this.z=(f-d)/g,this.w=Math.acos((l+u+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pc.prototype.isVector4=!0;var bt=Pc,Ws=class extends wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:it,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let i={width:e,height:t,depth:n.depth},s=new Vt(i),r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:it,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Za(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},It=class extends Ws{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ai=class extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=pt,this.minFilter=pt,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qs=class extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=pt,this.minFilter=pt,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lr=class lr{constructor(e,t,n,i,s,r,o,c,l,d,b,f,u,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,o,c,l,d,b,f,u,m,x,p)}set(e,t,n,i,s,r,o,c,l,d,b,f,u,m,x,p){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=i,h[1]=s,h[5]=r,h[9]=o,h[13]=c,h[2]=l,h[6]=d,h[10]=b,h[14]=f,h[3]=u,h[7]=m,h[11]=x,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lr().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ia.setFromMatrixColumn(e,0).length(),s=1/Ia.setFromMatrixColumn(e,1).length(),r=1/Ia.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),d=Math.cos(s),b=Math.sin(s);if(e.order==="XYZ"){let f=r*d,u=r*b,m=o*d,x=o*b;t[0]=c*d,t[4]=-c*b,t[8]=l,t[1]=u+m*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=m+u*l,t[10]=r*c}else if(e.order==="YXZ"){let f=c*d,u=c*b,m=l*d,x=l*b;t[0]=f+x*o,t[4]=m*o-u,t[8]=r*l,t[1]=r*b,t[5]=r*d,t[9]=-o,t[2]=u*o-m,t[6]=x+f*o,t[10]=r*c}else if(e.order==="ZXY"){let f=c*d,u=c*b,m=l*d,x=l*b;t[0]=f-x*o,t[4]=-r*b,t[8]=m+u*o,t[1]=u+m*o,t[5]=r*d,t[9]=x-f*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){let f=r*d,u=r*b,m=o*d,x=o*b;t[0]=c*d,t[4]=m*l-u,t[8]=f*l+x,t[1]=c*b,t[5]=x*l+f,t[9]=u*l-m,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){let f=r*c,u=r*l,m=o*c,x=o*l;t[0]=c*d,t[4]=x-f*b,t[8]=m*b+u,t[1]=b,t[5]=r*d,t[9]=-o*d,t[2]=-l*d,t[6]=u*b+m,t[10]=f-x*b}else if(e.order==="XZY"){let f=r*c,u=r*l,m=o*c,x=o*l;t[0]=c*d,t[4]=-b,t[8]=l*d,t[1]=f*b+x,t[5]=r*d,t[9]=u*b-m,t[2]=m*b-u,t[6]=o*d,t[10]=x*b+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cf,e,lf)}lookAt(e,t,n){let i=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),Xn.crossVectors(n,Xt),Xn.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),Xn.crossVectors(n,Xt)),Xn.normalize(),ds.crossVectors(Xt,Xn),i[0]=Xn.x,i[4]=ds.x,i[8]=Xt.x,i[1]=Xn.y,i[5]=ds.y,i[9]=Xt.y,i[2]=Xn.z,i[6]=ds.z,i[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],d=n[1],b=n[5],f=n[9],u=n[13],m=n[2],x=n[6],p=n[10],h=n[14],g=n[3],M=n[7],y=n[11],w=n[15],_=i[0],T=i[4],v=i[8],A=i[12],I=i[1],k=i[5],F=i[9],P=i[13],E=i[2],C=i[6],N=i[10],U=i[14],H=i[3],L=i[7],j=i[11],X=i[15];return s[0]=r*_+o*I+c*E+l*H,s[4]=r*T+o*k+c*C+l*L,s[8]=r*v+o*F+c*N+l*j,s[12]=r*A+o*P+c*U+l*X,s[1]=d*_+b*I+f*E+u*H,s[5]=d*T+b*k+f*C+u*L,s[9]=d*v+b*F+f*N+u*j,s[13]=d*A+b*P+f*U+u*X,s[2]=m*_+x*I+p*E+h*H,s[6]=m*T+x*k+p*C+h*L,s[10]=m*v+x*F+p*N+h*j,s[14]=m*A+x*P+p*U+h*X,s[3]=g*_+M*I+y*E+w*H,s[7]=g*T+M*k+y*C+w*L,s[11]=g*v+M*F+y*N+w*j,s[15]=g*A+M*P+y*U+w*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],c=e[9],l=e[13],d=e[2],b=e[6],f=e[10],u=e[14],m=e[3],x=e[7],p=e[11],h=e[15],g=c*u-l*f,M=o*u-l*b,y=o*f-c*b,w=r*u-l*d,_=r*f-c*d,T=r*b-o*d;return t*(x*g-p*M+h*y)-n*(m*g-p*w+h*_)+i*(m*M-x*w+h*T)-s*(m*y-x*_+p*T)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(r*d-o*l)-n*(s*d-o*c)+i*(s*l-r*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8],b=e[9],f=e[10],u=e[11],m=e[12],x=e[13],p=e[14],h=e[15],g=t*o-n*r,M=t*c-i*r,y=t*l-s*r,w=n*c-i*o,_=n*l-s*o,T=i*l-s*c,v=d*x-b*m,A=d*p-f*m,I=d*h-u*m,k=b*p-f*x,F=b*h-u*x,P=f*h-u*p,E=g*P-M*F+y*k+w*I-_*A+T*v;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return e[0]=(o*P-c*F+l*k)*C,e[1]=(i*F-n*P-s*k)*C,e[2]=(x*T-p*_+h*w)*C,e[3]=(f*_-b*T-u*w)*C,e[4]=(c*I-r*P-l*A)*C,e[5]=(t*P-i*I+s*A)*C,e[6]=(p*y-m*T-h*M)*C,e[7]=(d*T-f*y+u*M)*C,e[8]=(r*F-o*I+l*v)*C,e[9]=(n*I-t*F-s*v)*C,e[10]=(m*_-x*y+h*g)*C,e[11]=(b*y-d*_-u*g)*C,e[12]=(o*A-r*k-c*v)*C,e[13]=(t*k-n*A+i*v)*C,e[14]=(x*M-m*w-p*g)*C,e[15]=(d*w-b*M+f*g)*C,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,r=e.x,o=e.y,c=e.z,l=s*r,d=s*o;return this.set(l*r+n,l*o-i*c,l*c+i*o,0,l*o+i*c,d*o+n,d*c-i*r,0,l*c-i*o,d*c+i*r,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,r=t._y,o=t._z,c=t._w,l=s+s,d=r+r,b=o+o,f=s*l,u=s*d,m=s*b,x=r*d,p=r*b,h=o*b,g=c*l,M=c*d,y=c*b,w=n.x,_=n.y,T=n.z;return i[0]=(1-(x+h))*w,i[1]=(u+y)*w,i[2]=(m-M)*w,i[3]=0,i[4]=(u-y)*_,i[5]=(1-(f+h))*_,i[6]=(p+g)*_,i[7]=0,i[8]=(m+M)*T,i[9]=(p-g)*T,i[10]=(1-(f+x))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Ia.set(i[0],i[1],i[2]).length(),o=Ia.set(i[4],i[5],i[6]).length(),c=Ia.set(i[8],i[9],i[10]).length();s<0&&(r=-r),ln.copy(this);let l=1/r,d=1/o,b=1/c;return ln.elements[0]*=l,ln.elements[1]*=l,ln.elements[2]*=l,ln.elements[4]*=d,ln.elements[5]*=d,ln.elements[6]*=d,ln.elements[8]*=b,ln.elements[9]*=b,ln.elements[10]*=b,t.setFromRotationMatrix(ln),n.x=r,n.y=o,n.z=c,this}makePerspective(e,t,n,i,s,r,o=un,c=!1){let l=this.elements,d=2*s/(t-e),b=2*s/(n-i),f=(t+e)/(t-e),u=(n+i)/(n-i),m,x;if(c)m=s/(r-s),x=r*s/(r-s);else if(o===un)m=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(o===Si)m=-r/(r-s),x=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=b,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=un,c=!1){let l=this.elements,d=2/(t-e),b=2/(n-i),f=-(t+e)/(t-e),u=-(n+i)/(n-i),m,x;if(c)m=1/(r-s),x=r/(r-s);else if(o===un)m=-2/(r-s),x=-(r+s)/(r-s);else if(o===Si)m=-1/(r-s),x=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=b,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};lr.prototype.isMatrix4=!0;var Ke=lr,Ia=new V,ln=new Ke,cf=new V(0,0,0),lf=new V(1,1,1),Xn=new V,ds=new V,Xt=new V,Tl=new Ke,Rl=new sn,Sn=class a{constructor(e=0,t=0,n=0,i=a.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],c=i[1],l=i[5],d=i[9],b=i[2],f=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-b,s),this._z=0);break;case"ZXY":this._x=Math.asin(We(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-b,u),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-We(b,-1,1)),Math.abs(b)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-b,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-We(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,u),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rl.setFromEuler(this),this.setFromQuaternion(Rl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Ei=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hf=0,Cl=new V,ka=new sn,In=new Ke,fs=new V,pi=new V,df=new V,ff=new sn,Il=new V(1,0,0),kl=new V(0,1,0),Pl=new V(0,0,1),Fl={type:"added"},uf={type:"removed"},Pa={type:"childadded",child:null},Ro={type:"childremoved",child:null},Kt=class a extends wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let e=new V,t=new Sn,n=new sn,i=new V(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Ue}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ei,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ka.setFromAxisAngle(e,t),this.quaternion.multiply(ka),this}rotateOnWorldAxis(e,t){return ka.setFromAxisAngle(e,t),this.quaternion.premultiply(ka),this}rotateX(e){return this.rotateOnAxis(Il,e)}rotateY(e){return this.rotateOnAxis(kl,e)}rotateZ(e){return this.rotateOnAxis(Pl,e)}translateOnAxis(e,t){return Cl.copy(e).applyQuaternion(this.quaternion),this.position.add(Cl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Il,e)}translateY(e){return this.translateOnAxis(kl,e)}translateZ(e){return this.translateOnAxis(Pl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fs.copy(e):fs.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),pi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(pi,fs,this.up):In.lookAt(fs,pi,this.up),this.quaternion.setFromRotationMatrix(In),i&&(In.extractRotation(i.matrixWorld),ka.setFromRotationMatrix(In),this.quaternion.premultiply(ka.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fl),Pa.child=e,this.dispatchEvent(Pa),Pa.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uf),Ro.child=e,this.dispatchEvent(Ro),Ro.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fl),Pa.child=e,this.dispatchEvent(Pa),Pa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pi,e,df),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pi,ff,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let b=c[l];s(e.shapes,b)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=r(e.geometries),c=r(e.materials),l=r(e.textures),d=r(e.images),b=r(e.shapes),f=r(e.skeletons),u=r(e.animations),m=r(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),b.length>0&&(n.shapes=b),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=i,n;function r(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Kt.DEFAULT_UP=new V(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ba=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},pf={type:"move"},Qa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ba,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ba,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ba,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,r=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),h=this._getHandJoint(l,x);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}let d=l.joints["index-finger-tip"],b=l.joints["thumb-tip"],f=d.position.distanceTo(b.position),u=.02,m=.005;l.inputState.pinching&&f>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pf)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ba;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},us={h:0,s:0,l:0};function Co(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Xe.workingColorSpace){if(e=Sc(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Co(r,s,e+1/3),this.g=Co(r,s,e),this.b=Co(r,s,e-1/3)}return Xe.colorSpaceToWorking(this,i),this}setStyle(e,t=At){function n(s){s!==void 0&&parseFloat(s)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let n=kh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ln(e.r),this.g=Ln(e.g),this.b=Ln(e.b),this}copyLinearToSRGB(e){return this.r=Wa(e.r),this.g=Wa(e.g),this.b=Wa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return Xe.workingToColorSpace(Lt.copy(this),e),Math.round(We(Lt.r*255,0,255))*65536+Math.round(We(Lt.g*255,0,255))*256+Math.round(We(Lt.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(Lt.copy(this),t);let n=Lt.r,i=Lt.g,s=Lt.b,r=Math.max(n,i,s),o=Math.min(n,i,s),c,l,d=(o+r)/2;if(o===r)c=0,l=0;else{let b=r-o;switch(l=d<=.5?b/(r+o):b/(2-r-o),r){case n:c=(i-s)/b+(i<s?6:0);break;case i:c=(s-n)/b+2;break;case s:c=(n-i)/b+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=At){Xe.workingToColorSpace(Lt.copy(this),e);let t=Lt.r,n=Lt.g,i=Lt.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(us);let n=_i(Jn.h,us.h,t),i=_i(Jn.s,us.s,t),s=_i(Jn.l,us.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Lt=new Ye;Ye.NAMES=kh;var Ti=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hn=new V,kn=new V,Io=new V,Pn=new V,Fa=new V,Na=new V,Nl=new V,ko=new V,Po=new V,Fo=new V,No=new bt,Do=new bt,Uo=new bt,Qn=class a{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),hn.subVectors(e,t),i.cross(hn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){hn.subVectors(i,t),kn.subVectors(n,t),Io.subVectors(e,t);let r=hn.dot(hn),o=hn.dot(kn),c=hn.dot(Io),l=kn.dot(kn),d=kn.dot(Io),b=r*l-o*o;if(b===0)return s.set(0,0,0),null;let f=1/b,u=(l*c-o*d)*f,m=(r*d-o*c)*f;return s.set(1-u-m,m,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(e,t,n,i,s,r,o,c){return this.getBarycoord(e,t,n,i,Pn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Pn.x),c.addScaledVector(r,Pn.y),c.addScaledVector(o,Pn.z),c)}static getInterpolatedAttribute(e,t,n,i,s,r){return No.setScalar(0),Do.setScalar(0),Uo.setScalar(0),No.fromBufferAttribute(e,t),Do.fromBufferAttribute(e,n),Uo.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(No,s.x),r.addScaledVector(Do,s.y),r.addScaledVector(Uo,s.z),r}static isFrontFacing(e,t,n,i){return hn.subVectors(n,t),kn.subVectors(e,t),hn.cross(kn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),hn.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return a.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return a.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return a.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return a.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return a.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,o;Fa.subVectors(i,n),Na.subVectors(s,n),ko.subVectors(e,n);let c=Fa.dot(ko),l=Na.dot(ko);if(c<=0&&l<=0)return t.copy(n);Po.subVectors(e,i);let d=Fa.dot(Po),b=Na.dot(Po);if(d>=0&&b<=d)return t.copy(i);let f=c*b-d*l;if(f<=0&&c>=0&&d<=0)return r=c/(c-d),t.copy(n).addScaledVector(Fa,r);Fo.subVectors(e,s);let u=Fa.dot(Fo),m=Na.dot(Fo);if(m>=0&&u<=m)return t.copy(s);let x=u*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Na,o);let p=d*m-u*b;if(p<=0&&b-d>=0&&u-m>=0)return Nl.subVectors(s,i),o=(b-d)/(b-d+(u-m)),t.copy(i).addScaledVector(Nl,o);let h=1/(p+x+f);return r=x*h,o=f*h,t.copy(n).addScaledVector(Fa,r).addScaledVector(Na,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,dn):dn.fromBufferAttribute(s,r),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ps.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ps.copy(n.boundingBox)),ps.applyMatrix4(e.matrixWorld),this.union(ps)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bi),bs.subVectors(this.max,bi),Da.subVectors(e.a,bi),Ua.subVectors(e.b,bi),La.subVectors(e.c,bi),Kn.subVectors(Ua,Da),Yn.subVectors(La,Ua),da.subVectors(Da,La);let t=[0,-Kn.z,Kn.y,0,-Yn.z,Yn.y,0,-da.z,da.y,Kn.z,0,-Kn.x,Yn.z,0,-Yn.x,da.z,0,-da.x,-Kn.y,Kn.x,0,-Yn.y,Yn.x,0,-da.y,da.x,0];return!Lo(t,Da,Ua,La,bs)||(t=[1,0,0,0,1,0,0,0,1],!Lo(t,Da,Ua,La,bs))?!1:(ms.crossVectors(Kn,Yn),t=[ms.x,ms.y,ms.z],Lo(t,Da,Ua,La,bs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fn=[new V,new V,new V,new V,new V,new V,new V,new V],dn=new V,ps=new rn,Da=new V,Ua=new V,La=new V,Kn=new V,Yn=new V,da=new V,bi=new V,bs=new V,ms=new V,fa=new V;function Lo(a,e,t,n,i){for(let s=0,r=a.length-3;s<=r;s+=3){fa.fromArray(a,s);let o=i.x*Math.abs(fa.x)+i.y*Math.abs(fa.y)+i.z*Math.abs(fa.z),c=e.dot(fa),l=t.dot(fa),d=n.dot(fa);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var Un=bf();function bf(){let a=new ArrayBuffer(4),e=new Float32Array(a),t=new Uint32Array(a),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let s=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,d=0;for(;(l&8388608)===0;)l<<=1,d-=8388608;l&=-8388609,d+=947912704,s[c]=l|d}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:r,offsetTable:o}}function mf(a){Math.abs(a)>65504&&ke("DataUtils.toHalfFloat(): Value out of range."),a=We(a,-65504,65504),Un.floatView[0]=a;let e=Un.uint32View[0],t=e>>23&511;return Un.baseTable[t]+((e&8388607)>>Un.shiftTable[t])}function gf(a){let e=a>>10;return Un.uint32View[0]=Un.mantissaTable[Un.offsetTable[e]+(a&1023)]+Un.exponentTable[e],Un.floatView[0]}var ea=class{static toHalfFloat(e){return mf(e)}static fromHalfFloat(e){return gf(e)}},vt=new V,gs=new Je,xf=0,ut=class extends wn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Eh,this.updateRanges=[],this.gpuType=Ft,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gs.fromBufferAttribute(this,t),gs.applyMatrix3(e),this.setXY(t,gs.x,gs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ga(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ga(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ga(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ga(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ga(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),i=Ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),i=Ht(i,this.array),s=Ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Ri=class extends ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ci=class extends ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ct=class extends ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},yf=new rn,mi=new V,Oo=new V,pn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yf.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mi.subVectors(e,this.center);let t=mi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(mi,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mi.copy(e.center).add(Oo)),this.expandByPoint(mi.copy(e.center).sub(Oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vf=0,nn=new Ke,Bo=new Kt,Oa=new V,Jt=new rn,gi=new rn,St=new V,Tt=class a extends wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zd(e)?Ci:Ri)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ue().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return Bo.lookAt(e),Bo.updateMatrix(),this.applyMatrix4(Bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oa).negate(),this.translate(Oa.x,Oa.y,Oa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ct(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Jt.setFromBufferAttribute(s),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];gi.setFromBufferAttribute(o),this.morphTargetsRelative?(St.addVectors(Jt.min,gi.min),Jt.expandByPoint(St),St.addVectors(Jt.max,gi.max),Jt.expandByPoint(St)):(Jt.expandByPoint(gi.min),Jt.expandByPoint(gi.max))}Jt.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)St.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(St));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)St.fromBufferAttribute(o,l),c&&(Oa.fromBufferAttribute(e,l),St.add(Oa)),i=Math.max(i,n.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new ut(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],c=[];for(let v=0;v<n.count;v++)o[v]=new V,c[v]=new V;let l=new V,d=new V,b=new V,f=new Je,u=new Je,m=new Je,x=new V,p=new V;function h(v,A,I){l.fromBufferAttribute(n,v),d.fromBufferAttribute(n,A),b.fromBufferAttribute(n,I),f.fromBufferAttribute(s,v),u.fromBufferAttribute(s,A),m.fromBufferAttribute(s,I),d.sub(l),b.sub(l),u.sub(f),m.sub(f);let k=1/(u.x*m.y-m.x*u.y);isFinite(k)&&(x.copy(d).multiplyScalar(m.y).addScaledVector(b,-u.y).multiplyScalar(k),p.copy(b).multiplyScalar(u.x).addScaledVector(d,-m.x).multiplyScalar(k),o[v].add(x),o[A].add(x),o[I].add(x),c[v].add(p),c[A].add(p),c[I].add(p))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let v=0,A=g.length;v<A;++v){let I=g[v],k=I.start,F=I.count;for(let P=k,E=k+F;P<E;P+=3)h(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new V,y=new V,w=new V,_=new V;function T(v){w.fromBufferAttribute(i,v),_.copy(w);let A=o[v];M.copy(A),M.sub(w.multiplyScalar(w.dot(A))).normalize(),y.crossVectors(_,A);let k=y.dot(c[v])<0?-1:1;r.setXYZW(v,M.x,M.y,M.z,k)}for(let v=0,A=g.length;v<A;++v){let I=g[v],k=I.start,F=I.count;for(let P=k,E=k+F;P<E;P+=3)T(e.getX(P+0)),T(e.getX(P+1)),T(e.getX(P+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new V,s=new V,r=new V,o=new V,c=new V,l=new V,d=new V,b=new V;if(e)for(let f=0,u=e.count;f<u;f+=3){let m=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,p),d.subVectors(r,s),b.subVectors(i,s),d.cross(b),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),o.add(d),c.add(d),l.add(d),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,u=t.count;f<u;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),d.subVectors(r,s),b.subVectors(i,s),d.cross(b),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(o,c){let l=o.array,d=o.itemSize,b=o.normalized,f=new l.constructor(c.length*d),u=0,m=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?u=c[x]*o.data.stride+o.offset:u=c[x]*d;for(let h=0;h<d;h++)f[m++]=l[u++]}return new ut(f,d,b)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new a,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let d=0,b=l.length;d<b;d++){let f=l[d],u=e(f,n);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,c=r.length;o<c;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let b=0,f=l.length;b<f;b++){let u=l[b];d.push(u.toJSON(e.data))}d.length>0&&(i[c]=d,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let d=i[l];this.setAttribute(l,d.clone(t))}let s=e.morphAttributes;for(let l in s){let d=[],b=s[l];for(let f=0,u=b.length;f<u;f++)d.push(b[f].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,d=r.length;l<d;l++){let b=r[l];this.addGroup(b.start,b.count,b.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var zo=new V,_f=new V,Mf=new Ue,fn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=zo.subVectors(n,t).cross(_f.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(zo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Mf.getNormalMatrix(e),i=this.coplanarPoint(zo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wf=0,ta=class extends wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=ai,this.side=ra,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ac,this.blendEquation=va,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let o in s){let c=s[o];delete c.metadata,r.push(c)}return r}if(t){let s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Nn=new V,jo=new V,xs=new V,ys=new V,Ii=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Nn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nn.copy(this.origin).addScaledVector(this.direction,t),Nn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){jo.copy(e).add(t).multiplyScalar(.5),xs.copy(t).sub(e).normalize(),ys.copy(this.origin).sub(jo);let s=e.distanceTo(t)*.5,r=-this.direction.dot(xs),o=ys.dot(this.direction),c=-ys.dot(xs),l=ys.lengthSq(),d=Math.abs(1-r*r),b,f,u,m;if(d>0)if(b=r*c-o,f=r*o-c,m=s*d,b>=0)if(f>=-m)if(f<=m){let x=1/d;b*=x,f*=x,u=b*(b+r*f+2*o)+f*(r*b+f+2*c)+l}else f=s,b=Math.max(0,-(r*f+o)),u=-b*b+f*(f+2*c)+l;else f=-s,b=Math.max(0,-(r*f+o)),u=-b*b+f*(f+2*c)+l;else f<=-m?(b=Math.max(0,-(-r*s+o)),f=b>0?-s:Math.min(Math.max(-s,-c),s),u=-b*b+f*(f+2*c)+l):f<=m?(b=0,f=Math.min(Math.max(-s,-c),s),u=f*(f+2*c)+l):(b=Math.max(0,-(r*s+o)),f=b>0?s:Math.min(Math.max(-s,-c),s),u=-b*b+f*(f+2*c)+l);else f=r>0?-s:s,b=Math.max(0,-(r*f+o)),u=-b*b+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,b),i&&i.copy(jo).addScaledVector(xs,f),u}intersectSphere(e,t){if(e.radius<0)return null;Nn.subVectors(e.center,this.origin);let n=Nn.dot(this.direction),i=Nn.dot(Nn)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,r,o,c,l=1/this.direction.x,d=1/this.direction.y,b=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),d>=0?(s=(e.min.y-f.y)*d,r=(e.max.y-f.y)*d):(s=(e.max.y-f.y)*d,r=(e.min.y-f.y)*d),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),b>=0?(o=(e.min.z-f.z)*b,c=(e.max.z-f.z)*b):(o=(e.max.z-f.z)*b,c=(e.min.z-f.z)*b),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Nn)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,b=e.x-r.x,f=e.y-r.y,u=e.z-r.z,m=t.x-r.x,x=t.y-r.y,p=t.z-r.z,h=n.x-r.x,g=n.y-r.y,M=n.z-r.z,y=Math.abs(c),w=Math.abs(l),_=Math.abs(d),T,v,A,I,k,F,P,E,C,N,U,H;if(y>=w&&y>=_?(A=c,F=b,C=m,H=h,c>=0?(T=l,v=d,I=f,k=u,P=x,E=p,N=g,U=M):(T=d,v=l,I=u,k=f,P=p,E=x,N=M,U=g)):w>=_?(A=l,F=f,C=x,H=g,l>=0?(T=d,v=c,I=u,k=b,P=p,E=m,N=M,U=h):(T=c,v=d,I=b,k=u,P=m,E=p,N=h,U=M)):(A=d,F=u,C=p,H=M,d>=0?(T=c,v=l,I=b,k=f,P=m,E=x,N=h,U=g):(T=l,v=c,I=f,k=b,P=x,E=m,N=g,U=h)),A===0)return null;let L=T/A,j=v/A,X=1/A,ae=I-L*F,se=k-j*F,pe=P-L*C,xe=E-j*C,Le=N-L*H,Y=U-j*H,$=Le*xe-Y*pe,ne=ae*Y-se*Le,Ie=pe*se-xe*ae;if(i){if($<0||ne<0||Ie<0)return null}else if(($<0||ne<0||Ie<0)&&($>0||ne>0||Ie>0))return null;let me=$+ne+Ie;if(me===0)return null;let Pe=X*($*F+ne*C+Ie*H);return(me>0?Pe<0:Pe>0)?null:this.at(Pe/me,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ki=class extends ta{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dl=new Ke,ua=new Ii,vs=new pn,Ul=new V,_s=new V,Ms=new V,ws=new V,Ho=new V,Ss=new V,Ll=new V,As=new V,Rt=class extends Kt{constructor(e=new Tt,t=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Ss.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let d=o[c],b=s[c];d!==0&&(Ho.fromBufferAttribute(b,e),r?Ss.addScaledVector(Ho,d):Ss.addScaledVector(Ho.sub(t),d))}t.add(Ss)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vs.copy(n.boundingSphere),vs.applyMatrix4(s),ua.copy(e.ray).recast(e.near),!(vs.containsPoint(ua.origin)===!1&&(ua.intersectSphere(vs,Ul)===null||ua.origin.distanceToSquared(Ul)>(e.far-e.near)**2))&&(Dl.copy(s).invert(),ua.copy(e.ray).applyMatrix4(Dl),!(n.boundingBox!==null&&ua.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ua)))}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,d=s.attributes.uv1,b=s.attributes.normal,f=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,x=f.length;m<x;m++){let p=f[m],h=r[p.materialIndex],g=Math.max(p.start,u.start),M=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let y=g,w=M;y<w;y+=3){let _=o.getX(y),T=o.getX(y+1),v=o.getX(y+2);i=Es(this,h,e,n,l,d,b,_,T,v),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let p=m,h=x;p<h;p+=3){let g=o.getX(p),M=o.getX(p+1),y=o.getX(p+2);i=Es(this,r,e,n,l,d,b,g,M,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let m=0,x=f.length;m<x;m++){let p=f[m],h=r[p.materialIndex],g=Math.max(p.start,u.start),M=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let y=g,w=M;y<w;y+=3){let _=y,T=y+1,v=y+2;i=Es(this,h,e,n,l,d,b,_,T,v),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let p=m,h=x;p<h;p+=3){let g=p,M=p+1,y=p+2;i=Es(this,r,e,n,l,d,b,g,M,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function Sf(a,e,t,n,i,s,r,o){let c;if(e.side===Pt?c=n.intersectTriangle(r,s,i,!0,o):c=n.intersectTriangle(i,s,r,e.side===ra,o),c===null)return null;As.copy(o),As.applyMatrix4(a.matrixWorld);let l=t.ray.origin.distanceTo(As);return l<t.near||l>t.far?null:{distance:l,point:As.clone(),object:a}}function Es(a,e,t,n,i,s,r,o,c,l){a.getVertexPosition(o,_s),a.getVertexPosition(c,Ms),a.getVertexPosition(l,ws);let d=Sf(a,e,t,n,_s,Ms,ws,Ll);if(d){let b=new V;Qn.getBarycoord(Ll,_s,Ms,ws,b),i&&(d.uv=Qn.getInterpolatedAttribute(i,o,c,l,b,new Je)),s&&(d.uv1=Qn.getInterpolatedAttribute(s,o,c,l,b,new Je)),r&&(d.normal=Qn.getInterpolatedAttribute(r,o,c,l,b,new V),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new V,materialIndex:0};Qn.getNormal(_s,Ms,ws,f.normal),d.face=f,d.barycoord=b}return d}var bn=class extends Vt{constructor(e=null,t=1,n=1,i,s,r,o,c,l=pt,d=pt,b,f){super(null,r,o,c,l,d,i,s,b,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pi=class extends ut{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ba=new Ke,Ol=new Ke,Ts=[],Bl=new rn,Af=new Ke,xi=new Rt,yi=new pn,Fi=class extends Rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Af)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ba),Bl.copy(e.boundingBox).applyMatrix4(Ba),this.boundingBox.union(Bl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ba),yi.copy(e.boundingSphere).applyMatrix4(Ba),this.boundingSphere.union(yi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(xi.geometry=this.geometry,xi.material=this.material,xi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yi.copy(this.boundingSphere),yi.applyMatrix4(n),e.ray.intersectsSphere(yi)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ba),Ol.multiplyMatrices(n,Ba),xi.matrixWorld=Ol,xi.raycast(e,Ts);for(let r=0,o=Ts.length;r<o;r++){let c=Ts[r];c.instanceId=s,c.object=this,t.push(c)}Ts.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new bn(new Float32Array(i*this.count),i,this.count,mr,Ft));let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,c=i*e;return s[c]=o,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pa=new pn,Ef=new Je(.5,.5),Rs=new V,xa=class{constructor(e=new fn,t=new fn,n=new fn,i=new fn,s=new fn,r=new fn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=un,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],c=s[2],l=s[3],d=s[4],b=s[5],f=s[6],u=s[7],m=s[8],x=s[9],p=s[10],h=s[11],g=s[12],M=s[13],y=s[14],w=s[15];if(i[0].setComponents(l-r,u-d,h-m,w-g).normalize(),i[1].setComponents(l+r,u+d,h+m,w+g).normalize(),i[2].setComponents(l+o,u+b,h+x,w+M).normalize(),i[3].setComponents(l-o,u-b,h-x,w-M).normalize(),n)i[4].setComponents(c,f,p,y).normalize(),i[5].setComponents(l-c,u-f,h-p,w-y).normalize();else if(i[4].setComponents(l-c,u-f,h-p,w-y).normalize(),t===un)i[5].setComponents(l+c,u+f,h+p,w+y).normalize();else if(t===Si)i[5].setComponents(c,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pa)}intersectsSprite(e){pa.center.set(0,0,0);let t=Ef.distanceTo(e.center);return pa.radius=.7071067811865476+t,pa.applyMatrix4(e.matrixWorld),this.intersectsSphere(pa)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Rs.x=i.normal.x>0?e.max.x:e.min.x,Rs.y=i.normal.y>0?e.max.y:e.min.y,Rs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Rs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $a=class extends ta{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zl=new Ke,Jo=new Ii,Cs=new pn,Is=new V,Ni=class extends Kt{constructor(e=new Tt,t=new $a){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(i),Cs.radius+=s,e.ray.intersectsSphere(Cs)===!1)return;zl.copy(i).invert(),Jo.copy(e.ray).applyMatrix4(zl);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,b=n.attributes.position;if(l!==null){let f=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let m=f,x=u;m<x;m++){let p=l.getX(m);Is.fromBufferAttribute(b,p),jl(Is,p,c,i,e,t,this)}}else{let f=Math.max(0,r.start),u=Math.min(b.count,r.start+r.count);for(let m=f,x=u;m<x;m++)Is.fromBufferAttribute(b,m),jl(Is,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function jl(a,e,t,n,i,s,r){let o=Jo.distanceSqToPoint(a);if(o<t){let c=new V;Jo.closestPointToPoint(a,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Di=class extends Vt{constructor(e=[],t=oa,n,i,s,r,o,c,l,d){super(e,t,n,i,s,r,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var An=class extends Vt{constructor(e,t,n=$t,i,s,r,o=pt,c=pt,l,d=Mn,b=1){if(d!==Mn&&d!==ca)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:b};super(f,i,s,r,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Za(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xs=class extends An{constructor(e,t=$t,n=oa,i,s,r=pt,o=pt,c,l=Mn){let d={width:e,height:e,depth:1},b=[d,d,d,d,d,d];super(e,e,t,n,i,s,r,o,c,l),this.image=b,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ui=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ei=class a extends Tt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let c=[],l=[],d=[],b=[],f=0,u=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(b,2));function m(x,p,h,g,M,y,w,_,T,v,A){let I=y/T,k=w/v,F=y/2,P=w/2,E=_/2,C=T+1,N=v+1,U=0,H=0,L=new V;for(let j=0;j<N;j++){let X=j*k-P;for(let ae=0;ae<C;ae++){let se=ae*I-F;L[x]=se*g,L[p]=X*M,L[h]=E,l.push(L.x,L.y,L.z),L[x]=0,L[p]=0,L[h]=_>0?1:-1,d.push(L.x,L.y,L.z),b.push(ae/T),b.push(1-j/v),U+=1}}for(let j=0;j<v;j++)for(let X=0;X<T;X++){let ae=f+X+C*j,se=f+X+C*(j+1),pe=f+(X+1)+C*(j+1),xe=f+(X+1)+C*j;c.push(ae,se,xe),c.push(se,pe,xe),H+=6}o.addGroup(u,H,A),u+=H,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Li=class a extends Tt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,d=c+1,b=e/o,f=t/c,u=[],m=[],x=[],p=[];for(let h=0;h<d;h++){let g=h*f-r;for(let M=0;M<l;M++){let y=M*b-s;m.push(y,-g,0),x.push(0,0,1),p.push(M/o),p.push(1-h/c)}}for(let h=0;h<c;h++)for(let g=0;g<o;g++){let M=g+l*h,y=g+l*(h+1),w=g+1+l*(h+1),_=g+1+l*h;u.push(M,y,_),u.push(y,w,_)}this.setIndex(u),this.setAttribute("position",new Ct(m,3)),this.setAttribute("normal",new Ct(x,3)),this.setAttribute("uv",new Ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.widthSegments,e.heightSegments)}};var Oi=class a extends Tt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(r+o,Math.PI),l=0,d=[],b=new V,f=new V,u=[],m=[],x=[],p=[];for(let h=0;h<=n;h++){let g=[],M=h/n,y=r+M*o,w=e*Math.cos(y),_=Math.sqrt(e*e-w*w),T=0;h===0&&r===0?T=.5/t:h===n&&c===Math.PI&&(T=-.5/t);for(let v=0;v<=t;v++){let A=v/t,I=i+A*s;b.x=-_*Math.cos(I),b.y=w,b.z=_*Math.sin(I),m.push(b.x,b.y,b.z),f.copy(b).normalize(),x.push(f.x,f.y,f.z),p.push(A+T,1-M),g.push(l++)}d.push(g)}for(let h=0;h<n;h++)for(let g=0;g<t;g++){let M=d[h][g+1],y=d[h][g],w=d[h+1][g],_=d[h+1][g+1];(h!==0||r>0)&&u.push(M,y,_),(h!==n-1||c<Math.PI)&&u.push(y,w,_)}this.setIndex(u),this.setAttribute("position",new Ct(m,3)),this.setAttribute("normal",new Ct(x,3)),this.setAttribute("uv",new Ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ma(a){let e={};for(let t in a){e[t]={};for(let n in a[t]){let i=a[t][n];if(Hl(i))i.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Hl(i[0])){let s=[];for(let r=0,o=i.length;r<o;r++)s[r]=i[r].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Ot(a){let e={};for(let t=0;t<a.length;t++){let n=Ma(a[t]);for(let i in n)e[i]=n[i]}return e}function Hl(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function Tf(a){let e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function Ac(a){let e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var Ph={clone:Ma,merge:Ot},Rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kt=class extends ta{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rf,this.fragmentShader=Cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ma(e.uniforms),this.uniformsGroups=Tf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(i.value);break;case"v2":this.uniforms[n].value=new Je().fromArray(i.value);break;case"v3":this.uniforms[n].value=new V().fromArray(i.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ue().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ke().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Js=class extends kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ks=class extends ta{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ys=class extends ta{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function za(a,e){return!a||a.constructor===e?a:typeof e.BYTES_PER_ELEMENT=="number"?new e(a):Array.prototype.slice.call(a)}function Vo(a){return a!==void 0&&a.inTangents!==void 0&&a.outTangents!==void 0}var na=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let r;n:{a:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break a;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break t}r=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break t}r=n,n=0;break n}break e}for(;n<r;){let o=n+r>>>1;e<t[o]?r=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zs=class extends na{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wo,endingEnd:Wo}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],c=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case qo:s=e,o=2*t-n;break;case Xo:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case qo:r=e,c=2*n-t;break;case Xo:r=1,c=n+i[1]-i[0];break;default:r=e-1,c=t}let l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*d,this._offsetNext=r*d}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,b=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(n-t)/(i-t),x=m*m,p=x*m,h=-f*p+2*f*x-f*m,g=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,M=(-1-u)*p+(1.5+u)*x+.5*m,y=u*p-u*x;for(let w=0;w!==o;++w)s[w]=h*r[d+w]+g*r[l+w]+M*r[c+w]+y*r[b+w];return s}},Qs=class extends na{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(n-t)/(i-t),b=1-d;for(let f=0;f!==o;++f)s[f]=r[l+f]*b+r[c+f]*d;return s}},$s=class extends na{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},er=class extends na{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this.inTangents,b=this.outTangents;if(!d||!b){let m=(n-t)/(i-t),x=1-m;for(let p=0;p!==o;++p)s[p]=r[l+p]*x+r[c+p]*m;return s}let f=o*2,u=e-1;for(let m=0;m!==o;++m){let x=r[l+m],p=r[c+m],h=u*f+m*2,g=b[h],M=b[h+1],y=e*f+m*2,w=d[y],_=d[y+1],T=kf(n,t,g,w,i);s[m]=Fh(T,x,M,_,p)}return s}};function Fh(a,e,t,n,i){let s=1-a;return s*s*s*e+3*s*s*a*t+3*s*a*a*n+a*a*a*i}function If(a,e,t,n,i){let s=1-a;return 3*s*s*(t-e)+6*s*a*(n-t)+3*a*a*(i-n)}function kf(a,e,t,n,i){let s=(a-e)/(i-e);for(let r=0;r<8;r++){let o=Fh(s,e,t,n,i)-a;if(Math.abs(o)<1e-10)break;let c=If(s,e,t,n,i);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var Yt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=za(t,this.TimeBufferType),this.values=za(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:za(e.times,Array),values:za(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Vo(e.settings)&&(n.settings={inTangents:za(e.settings.inTangents,Array),outTangents:za(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $s(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new er(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Mi:t=this.InterpolantFactoryMethodDiscrete;break;case Vs:t=this.InterpolantFactoryMethodLinear;break;case Fs:t=this.InterpolantFactoryMethodSmooth;break;case Go:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mi;case this.InterpolantFactoryMethodLinear:return Vs;case this.InterpolantFactoryMethodSmooth:return Fs;case this.InterpolantFactoryMethodBezier:return Go}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Vo(this.settings)&&(Vl(this.settings.inTangents,e),Vl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ne("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(r!==null&&r>c){Ne("KeyframeTrack: Out of order keys.",this,o,c,r),e=!1;break}r=c}if(i!==void 0&&jd(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){Ne("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Fs,s=e.length-1,r=1;for(let o=1;o<s;++o){let c=!1,l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(i)c=!0;else{let b=o*n,f=b-n,u=b+n;for(let m=0;m!==n;++m){let x=t[b+m];if(x!==t[f+m]||x!==t[u+m]){c=!0;break}}}if(c){if(o!==r){e[r]=e[o];let b=o*n,f=r*n;for(let u=0;u!==n;++u)t[f+u]=t[b+u]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Vo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Vl(a,e){for(let t=0,n=a.length;t!==n;t+=2)a[t]*=e}Yt.prototype.ValueTypeName="";Yt.prototype.TimeBufferType=Float32Array;Yt.prototype.ValueBufferType=Float32Array;Yt.prototype.DefaultInterpolation=Vs;var aa=class extends Yt{constructor(e,t,n){super(e,t,n)}};aa.prototype.ValueTypeName="bool";aa.prototype.ValueBufferType=Array;aa.prototype.DefaultInterpolation=Mi;aa.prototype.InterpolantFactoryMethodLinear=void 0;aa.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends Yt{constructor(e,t,n,i){super(e,t,n,i)}};tr.prototype.ValueTypeName="color";var nr=class extends Yt{constructor(e,t,n,i){super(e,t,n,i)}};nr.prototype.ValueTypeName="number";var ar=class extends na{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let d=l+o;l!==d;l+=4)sn.slerpFlat(s,0,r,l-o,r,l,c);return s}},Bi=class extends Yt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ar(this.times,this.values,this.getValueSize(),e)}};Bi.prototype.ValueTypeName="quaternion";Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends Yt{constructor(e,t,n){super(e,t,n)}};ia.prototype.ValueTypeName="string";ia.prototype.ValueBufferType=Array;ia.prototype.DefaultInterpolation=Mi;ia.prototype.InterpolantFactoryMethodLinear=void 0;ia.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends Yt{constructor(e,t,n,i){super(e,t,n,i)}};ir.prototype.ValueTypeName="vector";var qa={enabled:!1,files:{},add:function(a,e){this.enabled!==!1&&(Gl(a)||(this.files[a]=e))},get:function(a){if(this.enabled!==!1&&!Gl(a))return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}};function Gl(a){try{let e=a.slice(a.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var sr=class{constructor(e,t,n){let i=this,s=!1,r=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,s===!1&&i.onStart!==void 0&&i.onStart(d,r,o),s=!0},this.itemEnd=function(d){r++,i.onProgress!==void 0&&i.onProgress(d,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,b){return l.push(d,b),this},this.removeHandler=function(d){let b=l.indexOf(d);return b!==-1&&l.splice(b,2),this},this.getHandler=function(d){for(let b=0,f=l.length;b<f;b+=2){let u=l[b],m=l[b+1];if(u.global&&(u.lastIndex=0),u.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nh=new sr,sa=class{constructor(e){this.manager=e!==void 0?e:Nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dn={},Ko=class extends Error{constructor(e,t){super(e),this.response=t}},rr=class extends sa{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=qa.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Dn[e]!==void 0){Dn[e].push({onLoad:t,onProgress:n,onError:i});return}Dn[e]=[],Dn[e].push({onLoad:t,onProgress:n,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let d=Dn[e],b=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),u=f?parseInt(f):0,m=u!==0,x=0,p=new ReadableStream({start(h){g();function g(){b.read().then(({done:M,value:y})=>{if(M)h.close();else{x+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:u});for(let _=0,T=d.length;_<T;_++){let v=d[_];v.onProgress&&v.onProgress(w)}h.enqueue(y),g()}},M=>{h.error(M)})}}});return new Response(p)}else throw new Ko(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return l.json();default:if(o==="")return l.text();{let b=/charset="?([^;"\s]*)"?/i.exec(o),f=b&&b[1]?b[1].toLowerCase():void 0,u=new TextDecoder(f);return l.arrayBuffer().then(m=>u.decode(m))}}}).then(l=>{qa.add(`file:${e}`,l);let d=Dn[e];delete Dn[e];for(let b=0,f=d.length;b<f;b++){let u=d[b];u.onLoad&&u.onLoad(l)}}).catch(l=>{let d=Dn[e];if(d===void 0)throw this.manager.itemError(e),l;delete Dn[e];for(let b=0,f=d.length;b<f;b++){let u=d[b];u.onError&&u.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ja=new WeakMap,or=class extends sa{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=qa.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);else{let b=ja.get(r);b===void 0&&(b=[],ja.set(r,b)),b.push({onLoad:t,onError:i})}return r}let o=Ja("img");function c(){d(),t&&t(this);let b=ja.get(this)||[];for(let f=0;f<b.length;f++){let u=b[f];u.onLoad&&u.onLoad(this)}ja.delete(this),s.manager.itemEnd(e)}function l(b){d(),i&&i(b),qa.remove(`image:${e}`);let f=ja.get(this)||[];for(let u=0;u<f.length;u++){let m=f[u];m.onError&&m.onError(b)}ja.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),qa.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var zi=class extends sa{constructor(e){super(e)}load(e,t,n,i){let s=this,r=new bn,o=new rr(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(c){let l;try{l=s.parse(c)}catch(d){i!==void 0?i(d):Ne(d);return}s._applyTexData(r,l),t&&t(r,l)},n,i),r}createDataTexture(e){let t=new bn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:an,e.wrapT=t.wrapT!==void 0?t.wrapT:an,e.magFilter=t.magFilter!==void 0?t.magFilter:it,e.minFilter=t.minFilter!==void 0?t.minFilter:it,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=On),t.mipmapCount===1&&(e.minFilter=it),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},ji=class extends sa{constructor(e){super(e)}load(e,t,n,i){let s=new Vt,r=new or(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}};var ks=new V,Ps=new sn,_n=new V,Hi=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ks,Ps,_n),_n.x===1&&_n.y===1&&_n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ks,Ps,_n.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ks,Ps,_n),_n.x===1&&_n.y===1&&_n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ks,Ps,_n.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zn=new V,Wl=new Je,ql=new Je,Et=class extends Hi{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ya*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ya*2*Math.atan(Math.tan(vi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z)}getViewSize(e,t){return this.getViewBounds(e,Wl,ql),t.subVectors(ql,Wl)}setViewOffset(e,t,n,i,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vi*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*i/c,t-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ya=class extends Hi{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ha=-90,Va=1,ti=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Et(Ha,Va,e,t);i.layers=this.layers,this.add(i);let s=new Et(Ha,Va,e,t);s.layers=this.layers,this.add(s);let r=new Et(Ha,Va,e,t);r.layers=this.layers,this.add(r);let o=new Et(Ha,Va,e,t);o.layers=this.layers,this.add(o);let c=new Et(Ha,Va,e,t);c.layers=this.layers,this.add(c);let l=new Et(Ha,Va,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,o,c]=t;for(let l of t)this.remove(l);if(e===un)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Si)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,c,l,d]=this.children,b=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(b,f,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},cr=class extends Et{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ec="\\[\\]\\.:\\/",Pf=new RegExp("["+Ec+"]","g"),Tc="[^"+Ec+"]",Ff="[^"+Ec.replace("\\.","")+"]",Nf=/((?:WC+[\/:])*)/.source.replace("WC",Tc),Df=/(WCOD+)?/.source.replace("WCOD",Ff),Uf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tc),Lf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tc),Of=new RegExp("^"+Nf+Df+Uf+Lf+"$"),Bf=["material","materials","bones","map"],Yo=class{constructor(e,t,n){let i=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dt=class a{constructor(e,t,n){this.path=t,this.parsedPath=n||a.parseTrackName(t),this.node=a.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new a.Composite(e,t,n):new a(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pf,"")}static parseTrackName(e){let t=Of.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Bf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=a.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=Yo;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l0=new Float32Array(1);var Fc=class Fc{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};Fc.prototype.isMatrix2=!0;var Zo=Fc;function Rc(a,e,t,n){let i=zf(n);switch(t){case xc:return a*e;case mr:return a*e/i.components*i.byteLength;case gr:return a*e/i.components*i.byteLength;case la:return a*e*2/i.components*i.byteLength;case xr:return a*e*2/i.components*i.byteLength;case yc:return a*e*3/i.components*i.byteLength;case Wt:return a*e*4/i.components*i.byteLength;case yr:return a*e*4/i.components*i.byteLength;case qi:case Xi:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Ji:case Ki:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case _r:case wr:return Math.max(a,16)*Math.max(e,8)/4;case vr:case Mr:return Math.max(a,8)*Math.max(e,8)/2;case Sr:case Ar:case Tr:case Rr:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Er:case Yi:case Cr:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Ir:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case kr:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case Pr:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case Fr:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case Nr:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case Dr:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case Ur:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case Lr:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case Or:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case Br:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case zr:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case jr:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case Hr:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case Vr:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case Gr:case Wr:case qr:return Math.ceil(a/4)*Math.ceil(e/4)*16;case Xr:case Jr:return Math.ceil(a/4)*Math.ceil(e/4)*8;case Zi:case Kr:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zf(a){switch(a){case Qt:case pc:return{byteLength:1,components:1};case ii:case bc:case Gt:return{byteLength:2,components:1};case pr:case br:return{byteLength:2,components:4};case $t:case ur:case Ft:return{byteLength:4,components:1};case mc:case gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function nd(){let a=null,e=!1,t=null,n=null;function i(s,r){n=a.requestAnimationFrame(i),t(s,r)}return{start:function(){e!==!0&&t!==null&&a!==null&&(n=a.requestAnimationFrame(i),e=!0)},stop:function(){a!==null&&a.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){a=s}}}function Hf(a){let e=new WeakMap;function t(o,c){let l=o.array,d=o.usage,b=l.byteLength,f=a.createBuffer();a.bindBuffer(c,f),a.bufferData(c,l,d),o.onUploadCallback();let u;if(l instanceof Float32Array)u=a.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=a.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=a.HALF_FLOAT:u=a.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=a.SHORT;else if(l instanceof Uint32Array)u=a.UNSIGNED_INT;else if(l instanceof Int32Array)u=a.INT;else if(l instanceof Int8Array)u=a.BYTE;else if(l instanceof Uint8Array)u=a.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:b}}function n(o,c,l){let d=c.array,b=c.updateRanges;if(a.bindBuffer(l,o),b.length===0)a.bufferSubData(l,0,d);else{b.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<b.length;u++){let m=b[f],x=b[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,b[f]=x)}b.length=f+1;for(let u=0,m=b.length;u<m;u++){let x=b[u];a.bufferSubData(l,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(a.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:s,update:r}}var Vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gf=`#ifdef USE_ALPHAHASH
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
#endif`,Wf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kf=`#ifdef USE_AOMAP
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
#endif`,Yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,Qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nu=`#ifdef USE_IRIDESCENCE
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
#endif`,au=`#ifdef USE_BUMPMAP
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
#endif`,iu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,su=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ru=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ou=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,du=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fu=`#define PI 3.141592653589793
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
} // validated`,uu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pu=`vec3 transformedNormal = objectNormal;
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
#endif`,bu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yu="gl_FragColor = linearToOutputTexel( gl_FragColor );",vu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_u=`#ifdef USE_ENVMAP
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
#endif`,Mu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,wu=`#ifdef USE_ENVMAP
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
#endif`,Au=`#ifdef USE_ENVMAP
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
#endif`,Eu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ru=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Iu=`#ifdef USE_GRADIENTMAP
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
}`,ku=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Du=`#ifdef USE_ENVMAP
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
#endif`,Uu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ou=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zu=`PhysicalMaterial material;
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
#endif`,ju=`uniform sampler2D dfgLUT;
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
}`,Hu=`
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
#endif`,Vu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wu=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,qu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ju=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ku=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$u=`#if defined( USE_POINTS_UV )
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
#endif`,ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ap=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`#ifdef USE_MORPHTARGETS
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
#endif`,rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fp=`#ifdef USE_NORMALMAP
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
#endif`,up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rp=`float getShadowMask() {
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
}`,Cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ip=`#ifdef USE_SKINNING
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
#endif`,kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Up=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lp=`#ifdef USE_TRANSMISSION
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
#endif`,Op=`#ifdef USE_TRANSMISSION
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gp=`uniform sampler2D t2D;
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`#include <common>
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
}`,Yp=`#if DEPTH_PACKING == 3200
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
}`,Zp=`#define DISTANCE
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
}`,Qp=`#define DISTANCE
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tb=`uniform float scale;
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
}`,nb=`uniform vec3 diffuse;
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
}`,ab=`#include <common>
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
}`,ib=`uniform vec3 diffuse;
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
}`,sb=`#define LAMBERT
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
}`,rb=`#define LAMBERT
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
}`,ob=`#define MATCAP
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
}`,cb=`#define MATCAP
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
}`,lb=`#define NORMAL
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
}`,hb=`#define NORMAL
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
}`,db=`#define PHONG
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
}`,fb=`#define PHONG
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
}`,ub=`#define STANDARD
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
}`,pb=`#define STANDARD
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
}`,bb=`#define TOON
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
}`,mb=`#define TOON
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
}`,gb=`uniform float size;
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
}`,xb=`uniform vec3 diffuse;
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
}`,yb=`#include <common>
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
}`,vb=`uniform vec3 color;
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
}`,_b=`uniform float rotation;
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
}`,Mb=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Vf,alphahash_pars_fragment:Gf,alphamap_fragment:Wf,alphamap_pars_fragment:qf,alphatest_fragment:Xf,alphatest_pars_fragment:Jf,aomap_fragment:Kf,aomap_pars_fragment:Yf,batching_pars_vertex:Zf,batching_vertex:Qf,begin_vertex:$f,beginnormal_vertex:eu,bsdfs:tu,iridescence_fragment:nu,bumpmap_pars_fragment:au,clipping_planes_fragment:iu,clipping_planes_pars_fragment:su,clipping_planes_pars_vertex:ru,clipping_planes_vertex:ou,color_fragment:cu,color_pars_fragment:lu,color_pars_vertex:hu,color_vertex:du,common:fu,cube_uv_reflection_fragment:uu,defaultnormal_vertex:pu,displacementmap_pars_vertex:bu,displacementmap_vertex:mu,emissivemap_fragment:gu,emissivemap_pars_fragment:xu,colorspace_fragment:yu,colorspace_pars_fragment:vu,envmap_fragment:_u,envmap_common_pars_fragment:Mu,envmap_pars_fragment:wu,envmap_pars_vertex:Su,envmap_physical_pars_fragment:Du,envmap_vertex:Au,fog_vertex:Eu,fog_pars_vertex:Tu,fog_fragment:Ru,fog_pars_fragment:Cu,gradientmap_pars_fragment:Iu,lightmap_pars_fragment:ku,lights_lambert_fragment:Pu,lights_lambert_pars_fragment:Fu,lights_pars_begin:Nu,lights_toon_fragment:Uu,lights_toon_pars_fragment:Lu,lights_phong_fragment:Ou,lights_phong_pars_fragment:Bu,lights_physical_fragment:zu,lights_physical_pars_fragment:ju,lights_fragment_begin:Hu,lights_fragment_maps:Vu,lights_fragment_end:Gu,lightprobes_pars_fragment:Wu,logdepthbuf_fragment:qu,logdepthbuf_pars_fragment:Xu,logdepthbuf_pars_vertex:Ju,logdepthbuf_vertex:Ku,map_fragment:Yu,map_pars_fragment:Zu,map_particle_fragment:Qu,map_particle_pars_fragment:$u,metalnessmap_fragment:ep,metalnessmap_pars_fragment:tp,morphinstance_vertex:np,morphcolor_vertex:ap,morphnormal_vertex:ip,morphtarget_pars_vertex:sp,morphtarget_vertex:rp,normal_fragment_begin:op,normal_fragment_maps:cp,normal_pars_fragment:lp,normal_pars_vertex:hp,normal_vertex:dp,normalmap_pars_fragment:fp,clearcoat_normal_fragment_begin:up,clearcoat_normal_fragment_maps:pp,clearcoat_pars_fragment:bp,iridescence_pars_fragment:mp,opaque_fragment:gp,packing:xp,premultiplied_alpha_fragment:yp,project_vertex:vp,dithering_fragment:_p,dithering_pars_fragment:Mp,roughnessmap_fragment:wp,roughnessmap_pars_fragment:Sp,shadowmap_pars_fragment:Ap,shadowmap_pars_vertex:Ep,shadowmap_vertex:Tp,shadowmask_pars_fragment:Rp,skinbase_vertex:Cp,skinning_pars_vertex:Ip,skinning_vertex:kp,skinnormal_vertex:Pp,specularmap_fragment:Fp,specularmap_pars_fragment:Np,tonemapping_fragment:Dp,tonemapping_pars_fragment:Up,transmission_fragment:Lp,transmission_pars_fragment:Op,uv_pars_fragment:Bp,uv_pars_vertex:zp,uv_vertex:jp,worldpos_vertex:Hp,background_vert:Vp,background_frag:Gp,backgroundCube_vert:Wp,backgroundCube_frag:qp,cube_vert:Xp,cube_frag:Jp,depth_vert:Kp,depth_frag:Yp,distance_vert:Zp,distance_frag:Qp,equirect_vert:$p,equirect_frag:eb,linedashed_vert:tb,linedashed_frag:nb,meshbasic_vert:ab,meshbasic_frag:ib,meshlambert_vert:sb,meshlambert_frag:rb,meshmatcap_vert:ob,meshmatcap_frag:cb,meshnormal_vert:lb,meshnormal_frag:hb,meshphong_vert:db,meshphong_frag:fb,meshphysical_vert:ub,meshphysical_frag:pb,meshtoon_vert:bb,meshtoon_frag:mb,points_vert:gb,points_frag:xb,shadow_vert:yb,shadow_frag:vb,sprite_vert:_b,sprite_frag:Mb},ue={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new V},probesMax:{value:new V},probesResolution:{value:new V}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Rn={basic:{uniforms:Ot([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Ot([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Ot([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Ot([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Ot([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ye(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Ot([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Ot([ue.points,ue.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Ot([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Ot([ue.common,ue.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Ot([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Ot([ue.sprite,ue.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:Ot([ue.common,ue.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:Ot([ue.lights,ue.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Rn.physical={uniforms:Ot([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var $r={r:0,b:0,g:0},wb=new Ke,ad=new Ue;ad.set(-1,0,0,0,1,0,0,0,1);function Sb(a,e,t,n,i,s){let r=new Ye(0),o=i===!0?0:1,c,l,d=null,b=0,f=null;function u(g){let M=g.isScene===!0?g.background:null;if(M&&M.isTexture){let y=g.backgroundBlurriness>0;M=e.get(M,y)}return M}function m(g){let M=!1,y=u(g);y===null?p(r,o):y&&y.isColor&&(p(y,1),M=!0);let w=a.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(a.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function x(g,M){let y=u(M);y&&(y.isCubeTexture||y.mapping===Gi)?(l===void 0&&(l=new Rt(new ei(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:Ma(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Pt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,_,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wb.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ad),l.material.toneMapped=Xe.getTransfer(y.colorSpace)!==tt,(d!==y||b!==y.version||f!==a.toneMapping)&&(l.material.needsUpdate=!0,d=y,b=y.version,f=a.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Rt(new Li(2,2),new kt({name:"BackgroundMaterial",uniforms:Ma(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:ra,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Xe.getTransfer(y.colorSpace)!==tt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||b!==y.version||f!==a.toneMapping)&&(c.material.needsUpdate=!0,d=y,b=y.version,f=a.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function p(g,M){g.getRGB($r,Ac(a)),t.buffers.color.setClear($r.r,$r.g,$r.b,M,s)}function h(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(g,M=1){r.set(g),o=M,p(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(g){o=g,p(r,o)},render:m,addToRenderList:x,dispose:h}}function Ab(a,e){let t=a.getParameter(a.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,r=!1;function o(k,F,P,E,C){let N=!1,U=b(k,E,P,F);s!==U&&(s=U,l(s.object)),N=u(k,E,P,C),N&&m(k,E,P,C),C!==null&&e.update(C,a.ELEMENT_ARRAY_BUFFER),(N||r)&&(r=!1,y(k,F,P,E),C!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function c(){return a.createVertexArray()}function l(k){return a.bindVertexArray(k)}function d(k){return a.deleteVertexArray(k)}function b(k,F,P,E){let C=E.wireframe===!0,N=n[F.id];N===void 0&&(N={},n[F.id]=N);let U=k.isInstancedMesh===!0?k.id:0,H=N[U];H===void 0&&(H={},N[U]=H);let L=H[P.id];L===void 0&&(L={},H[P.id]=L);let j=L[C];return j===void 0&&(j=f(c()),L[C]=j),j}function f(k){let F=[],P=[],E=[];for(let C=0;C<t;C++)F[C]=0,P[C]=0,E[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:P,attributeDivisors:E,object:k,attributes:{},index:null}}function u(k,F,P,E){let C=s.attributes,N=F.attributes,U=0,H=P.getAttributes();for(let L in H)if(H[L].location>=0){let X=C[L],ae=N[L];if(ae===void 0&&(L==="instanceMatrix"&&k.instanceMatrix&&(ae=k.instanceMatrix),L==="instanceColor"&&k.instanceColor&&(ae=k.instanceColor)),X===void 0||X.attribute!==ae||ae&&X.data!==ae.data)return!0;U++}return s.attributesNum!==U||s.index!==E}function m(k,F,P,E){let C={},N=F.attributes,U=0,H=P.getAttributes();for(let L in H)if(H[L].location>=0){let X=N[L];X===void 0&&(L==="instanceMatrix"&&k.instanceMatrix&&(X=k.instanceMatrix),L==="instanceColor"&&k.instanceColor&&(X=k.instanceColor));let ae={};ae.attribute=X,X&&X.data&&(ae.data=X.data),C[L]=ae,U++}s.attributes=C,s.attributesNum=U,s.index=E}function x(){let k=s.newAttributes;for(let F=0,P=k.length;F<P;F++)k[F]=0}function p(k){h(k,0)}function h(k,F){let P=s.newAttributes,E=s.enabledAttributes,C=s.attributeDivisors;P[k]=1,E[k]===0&&(a.enableVertexAttribArray(k),E[k]=1),C[k]!==F&&(a.vertexAttribDivisor(k,F),C[k]=F)}function g(){let k=s.newAttributes,F=s.enabledAttributes;for(let P=0,E=F.length;P<E;P++)F[P]!==k[P]&&(a.disableVertexAttribArray(P),F[P]=0)}function M(k,F,P,E,C,N,U){U===!0?a.vertexAttribIPointer(k,F,P,C,N):a.vertexAttribPointer(k,F,P,E,C,N)}function y(k,F,P,E){x();let C=E.attributes,N=P.getAttributes(),U=F.defaultAttributeValues;for(let H in N){let L=N[H];if(L.location>=0){let j=C[H];if(j===void 0&&(H==="instanceMatrix"&&k.instanceMatrix&&(j=k.instanceMatrix),H==="instanceColor"&&k.instanceColor&&(j=k.instanceColor)),j!==void 0){let X=j.normalized,ae=j.itemSize,se=e.get(j);if(se===void 0)continue;let pe=se.buffer,xe=se.type,Le=se.bytesPerElement,Y=xe===a.INT||xe===a.UNSIGNED_INT||j.gpuType===ur;if(j.isInterleavedBufferAttribute){let $=j.data,ne=$.stride,Ie=j.offset;if($.isInstancedInterleavedBuffer){for(let me=0;me<L.locationSize;me++)h(L.location+me,$.meshPerAttribute);k.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let me=0;me<L.locationSize;me++)p(L.location+me);a.bindBuffer(a.ARRAY_BUFFER,pe);for(let me=0;me<L.locationSize;me++)M(L.location+me,ae/L.locationSize,xe,X,ne*Le,(Ie+ae/L.locationSize*me)*Le,Y)}else{if(j.isInstancedBufferAttribute){for(let $=0;$<L.locationSize;$++)h(L.location+$,j.meshPerAttribute);k.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let $=0;$<L.locationSize;$++)p(L.location+$);a.bindBuffer(a.ARRAY_BUFFER,pe);for(let $=0;$<L.locationSize;$++)M(L.location+$,ae/L.locationSize,xe,X,ae*Le,ae/L.locationSize*$*Le,Y)}}else if(U!==void 0){let X=U[H];if(X!==void 0)switch(X.length){case 2:a.vertexAttrib2fv(L.location,X);break;case 3:a.vertexAttrib3fv(L.location,X);break;case 4:a.vertexAttrib4fv(L.location,X);break;default:a.vertexAttrib1fv(L.location,X)}}}}g()}function w(){A();for(let k in n){let F=n[k];for(let P in F){let E=F[P];for(let C in E){let N=E[C];for(let U in N)d(N[U].object),delete N[U];delete E[C]}}delete n[k]}}function _(k){if(n[k.id]===void 0)return;let F=n[k.id];for(let P in F){let E=F[P];for(let C in E){let N=E[C];for(let U in N)d(N[U].object),delete N[U];delete E[C]}}delete n[k.id]}function T(k){for(let F in n){let P=n[F];for(let E in P){let C=P[E];if(C[k.id]===void 0)continue;let N=C[k.id];for(let U in N)d(N[U].object),delete N[U];delete C[k.id]}}}function v(k){for(let F in n){let P=n[F],E=k.isInstancedMesh===!0?k.id:0,C=P[E];if(C!==void 0){for(let N in C){let U=C[N];for(let H in U)d(U[H].object),delete U[H];delete C[N]}delete P[E],Object.keys(P).length===0&&delete n[F]}}}function A(){I(),r=!0,s!==i&&(s=i,l(s.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:_,releaseStatesOfObject:v,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:p,disableUnusedAttributes:g}}function Eb(a,e,t){let n;function i(c){n=c}function s(c,l){a.drawArrays(n,c,l),t.update(l,n,1)}function r(c,l,d){d!==0&&(a.drawArraysInstanced(n,c,l,d),t.update(l,n,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,d);let f=0;for(let u=0;u<d;u++)f+=l[u];t.update(f,n,1)}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function Tb(a,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=a.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){return!(T!==Wt&&n.convert(T)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let v=T===Gt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Qt&&T!==Ft&&!v&&n.convert(T)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE))}function c(T){if(T==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=c(l);d!==l&&(ke("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let b=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&f===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let u=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),m=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=a.getParameter(a.MAX_TEXTURE_SIZE),p=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),h=a.getParameter(a.MAX_VERTEX_ATTRIBS),g=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),M=a.getParameter(a.MAX_VARYING_VECTORS),y=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),w=a.getParameter(a.MAX_SAMPLES),_=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:b,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:g,maxVaryings:M,maxFragmentUniforms:y,maxSamples:w,samples:_}}function Rb(a){let e=this,t=null,n=0,i=!1,s=!1,r=new fn,o=new Ue,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(b,f){let u=b.length!==0||f||n!==0||i;return i=f,n=b.length,u},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(b,f){t=d(b,f,0)},this.setState=function(b,f,u){let m=b.clippingPlanes,x=b.clipIntersection,p=b.clipShadows,h=a.get(b);if(!i||m===null||m.length===0||s&&!p)s?d(null):l();else{let g=s?0:n,M=g*4,y=h.clippingState||null;c.value=y,y=d(m,f,M,u);for(let w=0;w!==M;++w)y[w]=t[w];h.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=g}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(b,f,u,m){let x=b!==null?b.length:0,p=null;if(x!==0){if(p=c.value,m!==!0||p===null){let h=u+x*4,g=f.matrixWorldInverse;o.getNormalMatrix(g),(p===null||p.length<h)&&(p=new Float32Array(h));for(let M=0,y=u;M!==x;++M,y+=4)r.copy(b[M]).applyMatrix4(g,o),r.normal.toArray(p,y),p[y+3]=r.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var ci=4,Cb=6,Ib=20,kb=256,Qi=new ya,Dh=new Ye,Nc=null,Dc=0,Uc=0,Lc=!1,Pb=new V,wa=new V,to=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:r=256,position:o=Pb}=s;Nc=this._renderer.getRenderTarget(),Dc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Nc,Dc,Uc),this._renderer.xr.enabled=Lc,e.scissorTest=!1,oi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===oa||e.mapping===_a?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nc=this._renderer.getRenderTarget(),Dc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:it,minFilter:it,generateMipmaps:!1,type:Gt,format:Wt,colorSpace:ga,depthBuffer:!1},i=Uh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uh(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Fb(s)),this._blurMaterial=Db(s,e,t),this._ggxMaterial=Nb(s,e,t)}return i}_compileMaterial(e){let t=new Rt(new Tt,e);this._renderer.compile(t,Qi)}_sceneToCubeUV(e,t,n,i,s){let c=new Et(90,1,t,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],b=this._renderer,f=b.autoClear,u=b.toneMapping;b.getClearColor(Dh),b.toneMapping=mn,b.autoClear=!1,b.state.buffers.depth.getReversed()&&(b.setRenderTarget(i),b.clearDepth(),b.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Rt(new ei,new ki({name:"PMREM.Background",side:Pt,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,p=x.material,h=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,h=!0):(p.color.copy(Dh),h=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+d[M],s.y,s.z)):y===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+d[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+d[M]));let w=this._cubeSize;oi(i,y*w,M>2?w:0,w,w),b.setRenderTarget(i),h&&b.render(x,c),b.render(e,c)}b.toneMapping=u,b.autoClear=f,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===oa||e.mapping===_a;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lh());let s=i?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=s;let o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;oi(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,Qi)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,s=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;let c=r.uniforms,l=n/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),b=Math.sqrt(l*l-d*d),f=l*1.25,u=b*f,{_lodMax:m}=this,x=this._sizeLods[n],p=3*x*(n>m-ci?n-m+ci:0),h=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=u,c.mipInt.value=m-t,oi(s,p,h,3*x,2*x),i.setRenderTarget(s),i.render(o,Qi),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=m-n,oi(e,p,h,3*x,2*x),i.setRenderTarget(e),i.render(o,Qi)}_blur(e,t,n,i){let s=this._pingPongRenderTarget,r=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,n,r),this._blurPass(s,e,n,n,r)}_blurPass(e,t,n,i,s){let r=this._renderer,o=this._blurMaterial,c=this._lodMeshes[i];c.material=o;let l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=s,l.mipInt.value=this._lodMax-n;let d=this._sizeLods[i],b=3*d*(i>this._lodMax-ci?i-this._lodMax+ci:0),f=4*(this._cubeSize-d);oi(t,b,f,3*d,2*d),r.setRenderTarget(t),r.render(c,Qi)}};function Fb(a){let e=[],t=[],n=a,i=a-ci+1+Cb;for(let s=0;s<i;s++){let r=Math.pow(2,n);e.push(r);let o=1/(r-2),c=-o,l=1+o,d=[c,c,l,c,l,l,c,c,l,l,c,l],b=6,f=6,u=3,m=new Float32Array(u*f*b),x=new Float32Array(u*f*b);for(let h=0;h<b;h++){let g=h%3*2/3-1,M=h>2?0:-1,y=[g,M,0,g+2/3,M,0,g+2/3,M+1,0,g,M,0,g+2/3,M+1,0,g,M+1,0];m.set(y,u*f*h);for(let w=0;w<f;w++){let _=d[w*2]*2-1,T=d[w*2+1]*2-1;h===0?wa.set(1,T,_):h===1?wa.set(-_,1,-T):h===2?wa.set(-_,T,1):h===3?wa.set(-1,T,-_):h===4?wa.set(-_,-1,T):wa.set(_,T,-1),wa.toArray(x,(h*f+w)*u)}}let p=new Tt;p.setAttribute("position",new ut(m,u)),p.setAttribute("outputDirection",new ut(x,u)),t.push(new Rt(p,null)),n>ci&&n--}return{lodMeshes:t,sizeLods:e}}function Uh(a,e,t){let n=new It(a,e,t);return n.texture.mapping=Gi,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function oi(a,e,t,n,i){a.viewport.set(e,t,n,i),a.scissor.set(e,t,n,i)}function Nb(a,e,t){return new kt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:kb,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ao(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function Db(a,e,t){return new kt({name:"SphericalGaussianBlur",defines:{SAMPLES:Ib,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ao(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function Lh(){return new kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ao(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function Oh(){return new kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ao(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function ao(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var hi=class extends It{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Di(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ei(5,5,5),s=new kt({name:"CubemapFromEquirect",uniforms:Ma(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pt,blending:En});s.uniforms.tEquirect.value=t;let r=new Rt(i,s),o=t.minFilter;return t.minFilter===On&&(t.minFilter=it),new ti(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}};function Ub(a){let e=new WeakMap,t=new WeakMap,n=null;function i(f,u=!1){return f==null?null:u?r(f):s(f)}function s(f){if(f&&f.isTexture){let u=f.mapping;if(u===hr||u===dr)if(e.has(f)){let m=e.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new hi(m.height);return x.fromEquirectangularTexture(a,f),e.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture){let u=f.mapping,m=u===hr||u===dr,x=u===oa||u===_a;if(m||x){let p=t.get(f),h=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==h)return n===null&&(n=new to(a)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let g=f.image;return m&&g&&g.height>0||x&&g&&c(g)?(n===null&&(n=new to(a)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",d),p.texture):null}}}return f}function o(f,u){return u===hr?f.mapping=oa:u===dr&&(f.mapping=_a),f}function c(f){let u=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&u++;return u===m}function l(f){let u=f.target;u.removeEventListener("dispose",l);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function d(f){let u=f.target;u.removeEventListener("dispose",d);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function b(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:b}}function Lb(a){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=a.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ma("WebGLRenderer: "+n+" extension not supported."),i}}}function Ob(a,e,t,n){let i={},s=new WeakMap;function r(b){let f=b.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",r),delete i[f.id];let u=s.get(f);u&&(e.remove(u),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(b,f){return i[f.id]===!0||(f.addEventListener("dispose",r),i[f.id]=!0,t.memory.geometries++),f}function c(b){let f=b.attributes;for(let u in f)e.update(f[u],a.ARRAY_BUFFER)}function l(b){let f=[],u=b.index,m=b.attributes.position,x=0;if(m===void 0)return;if(u!==null){let g=u.array;x=u.version;for(let M=0,y=g.length;M<y;M+=3){let w=g[M+0],_=g[M+1],T=g[M+2];f.push(w,_,_,T,T,w)}}else{let g=m.array;x=m.version;for(let M=0,y=g.length/3-1;M<y;M+=3){let w=M+0,_=M+1,T=M+2;f.push(w,_,_,T,T,w)}}let p=new(m.count>=65535?Ci:Ri)(f,1);p.version=x;let h=s.get(b);h&&e.remove(h),s.set(b,p)}function d(b){let f=s.get(b);if(f){let u=b.index;u!==null&&f.version<u.version&&l(b)}else l(b);return s.get(b)}return{get:o,update:c,getWireframeAttribute:d}}function Bb(a,e,t){let n;function i(b){n=b}let s,r;function o(b){s=b.type,r=b.bytesPerElement}function c(b,f){a.drawElements(n,f,s,b*r),t.update(f,n,1)}function l(b,f,u){u!==0&&(a.drawElementsInstanced(n,f,s,b*r,u),t.update(f,n,u))}function d(b,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,b,0,u);let x=0;for(let p=0;p<u;p++)x+=f[p];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function zb(a){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(t.calls++,r){case a.TRIANGLES:t.triangles+=o*(s/3);break;case a.LINES:t.lines+=o*(s/2);break;case a.LINE_STRIP:t.lines+=o*(s-1);break;case a.LINE_LOOP:t.lines+=o*s;break;case a.POINTS:t.points+=o*s;break;default:Ne("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function jb(a,e,t){let n=new WeakMap,i=new bt;function s(r,o,c){let l=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,b=d!==void 0?d.length:0,f=n.get(o);if(f===void 0||f.count!==b){let A=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],M=0;u===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let _=new Float32Array(y*w*4*b),T=new Ai(_,y,w,b);T.type=Ft,T.needsUpdate=!0;let v=M*4;for(let I=0;I<b;I++){let k=p[I],F=h[I],P=g[I],E=y*w*4*I;for(let C=0;C<k.count;C++){let N=C*v;u===!0&&(i.fromBufferAttribute(k,C),_[E+N+0]=i.x,_[E+N+1]=i.y,_[E+N+2]=i.z,_[E+N+3]=0),m===!0&&(i.fromBufferAttribute(F,C),_[E+N+4]=i.x,_[E+N+5]=i.y,_[E+N+6]=i.z,_[E+N+7]=0),x===!0&&(i.fromBufferAttribute(P,C),_[E+N+8]=i.x,_[E+N+9]=i.y,_[E+N+10]=i.z,_[E+N+11]=P.itemSize===4?i.w:1)}}f={count:b,texture:T,size:new Je(y,w)},n.set(o,f),o.addEventListener("dispose",A)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(a,"morphTexture",r.morphTexture,t);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let m=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(a,"morphTargetBaseInfluence",m),c.getUniforms().setValue(a,"morphTargetInfluences",l)}c.getUniforms().setValue(a,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(a,"morphTargetsTextureSize",f.size)}return{update:s}}function Hb(a,e,t,n,i){let s=new WeakMap;function r(l){let d=i.render.frame,b=l.geometry,f=e.get(l,b);if(s.get(f)!==d&&(e.update(f),s.set(f,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==d&&(t.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,a.ARRAY_BUFFER),s.set(l,d))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==d&&(u.update(),s.set(u,d))}return f}function o(){s=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:o}}var Vb={[sc]:"LINEAR_TONE_MAPPING",[rc]:"REINHARD_TONE_MAPPING",[oc]:"CINEON_TONE_MAPPING",[cc]:"ACES_FILMIC_TONE_MAPPING",[hc]:"AGX_TONE_MAPPING",[dc]:"NEUTRAL_TONE_MAPPING",[lc]:"CUSTOM_TONE_MAPPING"};function Gb(a,e,t,n,i,s){let r=new It(e,t,{type:a,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new Tt;l.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Ct([0,2,0,0,2,0],2));let d=new Js({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),b=new Rt(l,d),f=new ya(-1,1,1,-1,0,1),u=null,m=null,x=!1,p,h=null,g=[],M=!1;this.setSize=function(y,w){r.setSize(y,w),o!==null&&o.setSize(y,w),c!==null&&c.setSize(y,w);for(let _=0;_<g.length;_++){let T=g[_];T.setSize&&T.setSize(y,w)}},this.setEffects=function(y){g=y,M=g.length>0&&g[0].isRenderPass===!0;let w=r.width,_=r.height;g.length>0&&o===null&&(o=new It(w,_,{type:Gt,depthBuffer:!1,stencilBuffer:!1}),c=new It(w,_,{type:Gt,depthBuffer:!1,stencilBuffer:!1}));for(let T=0;T<g.length;T++){let v=g[T];v.setSize&&v.setSize(w,_)}},this.begin=function(y,w){if(x||y.toneMapping===mn&&g.length===0)return!1;if(h=w,w!==null){let _=w.width,T=w.height;(r.width!==_||r.height!==T)&&this.setSize(_,T)}return M===!1&&y.setRenderTarget(r),p=y.toneMapping,y.toneMapping=mn,!0},this.hasRenderPass=function(){return M},this.end=function(y,w){y.toneMapping=p,x=!0;let _=r,T=o;for(let v=0;v<g.length;v++){let A=g[v];A.enabled!==!1&&(A.render(y,T,_,w),A.needsSwap!==!1&&(_=T,T=T===o?c:o))}if(u!==y.outputColorSpace||m!==y.toneMapping){u=y.outputColorSpace,m=y.toneMapping,d.defines={},Xe.getTransfer(u)===tt&&(d.defines.SRGB_TRANSFER="");let v=Vb[m];v&&(d.defines[v]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,y.setRenderTarget(h),y.render(b,f),h=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),d.dispose()}}var id=new Vt,zc=new An(1,1),sd=new Ai,rd=new qs,od=new Di,Bh=[],zh=[],jh=new Float32Array(16),Hh=new Float32Array(9),Vh=new Float32Array(4);function di(a,e,t){let n=a[0];if(n<=0||n>0)return a;let i=e*t,s=Bh[i];if(s===void 0&&(s=new Float32Array(i),Bh[i]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,a[r].toArray(s,o)}return s}function _t(a,e){if(a.length!==e.length)return!1;for(let t=0,n=a.length;t<n;t++)if(a[t]!==e[t])return!1;return!0}function Mt(a,e){for(let t=0,n=e.length;t<n;t++)a[t]=e[t]}function io(a,e){let t=zh[e];t===void 0&&(t=new Int32Array(e),zh[e]=t);for(let n=0;n!==e;++n)t[n]=a.allocateTextureUnit();return t}function Wb(a,e){let t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function qb(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;a.uniform2fv(this.addr,e),Mt(t,e)}}function Xb(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;a.uniform3fv(this.addr,e),Mt(t,e)}}function Jb(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;a.uniform4fv(this.addr,e),Mt(t,e)}}function Kb(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(_t(t,n))return;Vh.set(n),a.uniformMatrix2fv(this.addr,!1,Vh),Mt(t,n)}}function Yb(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(_t(t,n))return;Hh.set(n),a.uniformMatrix3fv(this.addr,!1,Hh),Mt(t,n)}}function Zb(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(_t(t,n))return;jh.set(n),a.uniformMatrix4fv(this.addr,!1,jh),Mt(t,n)}}function Qb(a,e){let t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function $b(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;a.uniform2iv(this.addr,e),Mt(t,e)}}function em(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;a.uniform3iv(this.addr,e),Mt(t,e)}}function tm(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;a.uniform4iv(this.addr,e),Mt(t,e)}}function nm(a,e){let t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function am(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;a.uniform2uiv(this.addr,e),Mt(t,e)}}function im(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;a.uniform3uiv(this.addr,e),Mt(t,e)}}function sm(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;a.uniform4uiv(this.addr,e),Mt(t,e)}}function rm(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i);let s;this.type===a.SAMPLER_2D_SHADOW?(zc.compareFunction=t.isReversedDepthBuffer()?Zr:Yr,s=zc):s=id,t.setTexture2D(e||s,i)}function om(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||rd,i)}function cm(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||od,i)}function lm(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||sd,i)}function hm(a){switch(a){case 5126:return Wb;case 35664:return qb;case 35665:return Xb;case 35666:return Jb;case 35674:return Kb;case 35675:return Yb;case 35676:return Zb;case 5124:case 35670:return Qb;case 35667:case 35671:return $b;case 35668:case 35672:return em;case 35669:case 35673:return tm;case 5125:return nm;case 36294:return am;case 36295:return im;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return rm;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return lm}}function dm(a,e){a.uniform1fv(this.addr,e)}function fm(a,e){let t=di(e,this.size,2);a.uniform2fv(this.addr,t)}function um(a,e){let t=di(e,this.size,3);a.uniform3fv(this.addr,t)}function pm(a,e){let t=di(e,this.size,4);a.uniform4fv(this.addr,t)}function bm(a,e){let t=di(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function mm(a,e){let t=di(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function gm(a,e){let t=di(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function xm(a,e){a.uniform1iv(this.addr,e)}function ym(a,e){a.uniform2iv(this.addr,e)}function vm(a,e){a.uniform3iv(this.addr,e)}function _m(a,e){a.uniform4iv(this.addr,e)}function Mm(a,e){a.uniform1uiv(this.addr,e)}function wm(a,e){a.uniform2uiv(this.addr,e)}function Sm(a,e){a.uniform3uiv(this.addr,e)}function Am(a,e){a.uniform4uiv(this.addr,e)}function Em(a,e,t){let n=this.cache,i=e.length,s=io(t,i);_t(n,s)||(a.uniform1iv(this.addr,s),Mt(n,s));let r;this.type===a.SAMPLER_2D_SHADOW?r=zc:r=id;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||r,s[o])}function Tm(a,e,t){let n=this.cache,i=e.length,s=io(t,i);_t(n,s)||(a.uniform1iv(this.addr,s),Mt(n,s));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||rd,s[r])}function Rm(a,e,t){let n=this.cache,i=e.length,s=io(t,i);_t(n,s)||(a.uniform1iv(this.addr,s),Mt(n,s));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||od,s[r])}function Cm(a,e,t){let n=this.cache,i=e.length,s=io(t,i);_t(n,s)||(a.uniform1iv(this.addr,s),Mt(n,s));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||sd,s[r])}function Im(a){switch(a){case 5126:return dm;case 35664:return fm;case 35665:return um;case 35666:return pm;case 35674:return bm;case 35675:return mm;case 35676:return gm;case 5124:case 35670:return xm;case 35667:case 35671:return ym;case 35668:case 35672:return vm;case 35669:case 35673:return _m;case 5125:return Mm;case 36294:return wm;case 36295:return Sm;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return Em;case 35679:case 36299:case 36307:return Tm;case 35680:case 36300:case 36308:case 36293:return Rm;case 36289:case 36303:case 36311:case 36292:return Cm}}var jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hm(t.type)}},Hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Im(t.type)}},Vc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function Gh(a,e){a.seq.push(e),a.map[e.id]=e}function km(a,e,t){let n=a.name,i=n.length;for(Oc.lastIndex=0;;){let s=Oc.exec(n),r=Oc.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===i){Gh(t,l===void 0?new jc(o,a,e):new Hc(o,a,e));break}else{let b=t.map[o];b===void 0&&(b=new Vc(o),Gh(t,b)),t=b}}}var li=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),c=e.getUniformLocation(t,o.name);km(o,c,this)}let i=[],s=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):s.push(r);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in t&&n.push(r)}return n}};function Wh(a,e,t){let n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),n}var Pm=37297,Fm=0;function Nm(a,e){let t=a.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=i;r<s;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}var qh=new Ue;function Dm(a){Xe._getMatrix(qh,Xe.workingColorSpace,a);let e=`mat3( ${qh.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(a)){case wi:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function Xh(a,e,t){let n=a.getShaderParameter(e,a.COMPILE_STATUS),s=(a.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Nm(a.getShaderSource(e),o)}else return s}function Um(a,e){let t=Dm(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Lm={[sc]:"Linear",[rc]:"Reinhard",[oc]:"Cineon",[cc]:"ACESFilmic",[hc]:"AgX",[dc]:"Neutral",[lc]:"Custom"};function Om(a,e){let t=Lm[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var eo=new V;function Bm(){Xe.getLuminanceCoefficients(eo);let a=eo.x.toFixed(4),e=eo.y.toFixed(4),t=eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zm(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(es).join(`
`)}function jm(a){let e=[];for(let t in a){let n=a[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hm(a,e){let t={},n=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=a.getActiveAttrib(e,i),r=s.name,o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:a.getAttribLocation(e,r),locationSize:o}}return t}function es(a){return a!==""}function Jh(a,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kh(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(a){return a.replace(Vm,Wm)}var Gm=new Map;function Wm(a,e){let t=je[e];if(t===void 0){let n=Gm.get(e);if(n!==void 0)t=je[n],ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Gc(t)}var qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yh(a){return a.replace(qm,Xm)}function Xm(a,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Zh(a){let e=`precision ${a.precision} float;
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
#define LOW_PRECISION`),e}var Jm={[Vi]:"SHADOWMAP_TYPE_PCF",[ni]:"SHADOWMAP_TYPE_VSM"};function Km(a){return Jm[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ym={[oa]:"ENVMAP_TYPE_CUBE",[_a]:"ENVMAP_TYPE_CUBE",[Gi]:"ENVMAP_TYPE_CUBE_UV"};function Zm(a){return a.envMap===!1?"ENVMAP_TYPE_CUBE":Ym[a.envMapMode]||"ENVMAP_TYPE_CUBE"}var Qm={[_a]:"ENVMAP_MODE_REFRACTION"};function $m(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":Qm[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}var eg={[ic]:"ENVMAP_BLENDING_MULTIPLY",[ph]:"ENVMAP_BLENDING_MIX",[bh]:"ENVMAP_BLENDING_ADD"};function tg(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":eg[a.combine]||"ENVMAP_BLENDING_NONE"}function ng(a){let e=a.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ag(a,e,t,n){let i=a.getContext(),s=t.defines,r=t.vertexShader,o=t.fragmentShader,c=Km(t),l=Zm(t),d=$m(t),b=tg(t),f=ng(t),u=zm(t),m=jm(s),x=i.createProgram(),p,h,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(es).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(es).join(`
`),h.length>0&&(h+=`
`)):(p=[Zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(es).join(`
`),h=[Zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+b:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mn?"#define TONE_MAPPING":"",t.toneMapping!==mn?je.tonemapping_pars_fragment:"",t.toneMapping!==mn?Om("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Um("linearToOutputTexel",t.outputColorSpace),Bm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(es).join(`
`)),r=Gc(r),r=Jh(r,t),r=Kh(r,t),o=Gc(o),o=Jh(o,t),o=Kh(o,t),r=Yh(r),o=Yh(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===Mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let M=g+p+r,y=g+h+o,w=Wh(i,i.VERTEX_SHADER,M),_=Wh(i,i.FRAGMENT_SHADER,y);i.attachShader(x,w),i.attachShader(x,_),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(k){if(a.debug.checkShaderErrors){let F=i.getProgramInfoLog(x)||"",P=i.getShaderInfoLog(w)||"",E=i.getShaderInfoLog(_)||"",C=F.trim(),N=P.trim(),U=E.trim(),H=!0,L=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(H=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(i,x,w,_);else{let j=Xh(i,w,"vertex"),X=Xh(i,_,"fragment");Ne("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+C+`
`+j+`
`+X)}else C!==""?ke("WebGLProgram: Program Info Log:",C):(N===""||U==="")&&(L=!1);L&&(k.diagnostics={runnable:H,programLog:C,vertexShader:{log:N,prefix:p},fragmentShader:{log:U,prefix:h}})}i.deleteShader(w),i.deleteShader(_),v=new li(i,x),A=Hm(i,x)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(x,Pm)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fm++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=_,this}var ig=0,Wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qc(e),t.set(e,n)),n}},qc=class{constructor(e){this.id=ig++,this.code=e,this.usedTimes=0}};function sg(a){return a===la||a===Yi||a===Zi}function rg(a,e,t,n,i,s){let r=new Ei,o=new Wc,c=new Set,l=[],d=new Map,b=n.logarithmicDepthBuffer,f=n.precision,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return c.add(v),v===0?"uv":`uv${v}`}function x(v,A,I,k,F,P){let E=k.fog,C=F.geometry,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?k.environment:null,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=e.get(v.envMap||N,U),L=H&&H.mapping===Gi?H.image.height:null,j=u[v.type];v.precision!==null&&(f=n.getMaxPrecision(v.precision),f!==v.precision&&ke("WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let X=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ae=X!==void 0?X.length:0,se=0;C.morphAttributes.position!==void 0&&(se=1),C.morphAttributes.normal!==void 0&&(se=2),C.morphAttributes.color!==void 0&&(se=3);let pe,xe,Le,Y;if(j){let ct=Rn[j];pe=ct.vertexShader,xe=ct.fragmentShader}else{pe=v.vertexShader,xe=v.fragmentShader;let ct=o.getVertexShaderStage(v),$e=o.getFragmentShaderStage(v);o.update(v,ct,$e),Le=ct.id,Y=$e.id}let $=a.getRenderTarget(),ne=a.state.buffers.depth.getReversed(),Ie=F.isInstancedMesh===!0,me=F.isBatchedMesh===!0,Pe=!!v.map,rt=!!v.matcap,Oe=!!H,Ve=!!v.aoMap,Qe=!!v.lightMap,De=!!v.bumpMap&&v.wireframe===!1,Ee=!!v.normalMap,mt=!!v.displacementMap,wt=!!v.emissiveMap,ot=!!v.metalnessMap,ft=!!v.roughnessMap,z=v.anisotropy>0,Nt=v.clearcoat>0,nt=v.dispersion>0,D=v.retroreflectivity>0,S=v.iridescence>0,G=v.sheen>0,J=v.transmission>0,Z=z&&!!v.anisotropyMap,re=Nt&&!!v.clearcoatMap,oe=Nt&&!!v.clearcoatNormalMap,Q=Nt&&!!v.clearcoatRoughnessMap,te=S&&!!v.iridescenceMap,ce=S&&!!v.iridescenceThicknessMap,Te=G&&!!v.sheenColorMap,fe=G&&!!v.sheenRoughnessMap,le=!!v.specularMap,Re=!!v.specularColorMap,Fe=!!v.specularIntensityMap,Be=J&&!!v.transmissionMap,B=J&&!!v.thicknessMap,he=!!v.gradientMap,ee=!!v.alphaMap,de=v.alphaTest>0,ye=!!v.alphaHash,ie=!!v.extensions,Ce=mn;v.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ce=a.toneMapping);let Se={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:pe,fragmentShader:xe,defines:v.defines,customVertexShaderID:Le,customFragmentShaderID:Y,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:me,batchingColor:me&&F._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&F.instanceColor!==null,instancingMorph:Ie&&F.morphTexture!==null,outputColorSpace:$===null?a.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Pe,matcap:rt,envMap:Oe,envMapMode:Oe&&H.mapping,envMapCubeUVHeight:L,aoMap:Ve,lightMap:Qe,bumpMap:De,normalMap:Ee,displacementMap:mt,emissiveMap:wt,normalMapObjectSpace:Ee&&v.normalMapType===xh,normalMapTangentSpace:Ee&&v.normalMapType===vc,packedNormalMap:Ee&&v.normalMapType===vc&&sg(v.normalMap.format),metalnessMap:ot,roughnessMap:ft,anisotropy:z,anisotropyMap:Z,clearcoat:Nt,clearcoatMap:re,clearcoatNormalMap:oe,clearcoatRoughnessMap:Q,dispersion:nt,retroreflection:D,iridescence:S,iridescenceMap:te,iridescenceThicknessMap:ce,sheen:G,sheenColorMap:Te,sheenRoughnessMap:fe,specularMap:le,specularColorMap:Re,specularIntensityMap:Fe,transmission:J,transmissionMap:Be,thicknessMap:B,gradientMap:he,opaque:v.transparent===!1&&v.blending===ai&&v.alphaToCoverage===!1,alphaMap:ee,alphaTest:de,alphaHash:ye,combine:v.combine,mapUv:Pe&&m(v.map.channel),aoMapUv:Ve&&m(v.aoMap.channel),lightMapUv:Qe&&m(v.lightMap.channel),bumpMapUv:De&&m(v.bumpMap.channel),normalMapUv:Ee&&m(v.normalMap.channel),displacementMapUv:mt&&m(v.displacementMap.channel),emissiveMapUv:wt&&m(v.emissiveMap.channel),metalnessMapUv:ot&&m(v.metalnessMap.channel),roughnessMapUv:ft&&m(v.roughnessMap.channel),anisotropyMapUv:Z&&m(v.anisotropyMap.channel),clearcoatMapUv:re&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:oe&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:fe&&m(v.sheenRoughnessMap.channel),specularMapUv:le&&m(v.specularMap.channel),specularColorMapUv:Re&&m(v.specularColorMap.channel),specularIntensityMapUv:Fe&&m(v.specularIntensityMap.channel),transmissionMapUv:Be&&m(v.transmissionMap.channel),thicknessMapUv:B&&m(v.thicknessMap.channel),alphaMapUv:ee&&m(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Ee||z),vertexNormals:!!C.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!C.attributes.uv&&(Pe||ee),fog:!!E,useFog:v.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||C.attributes.normal===void 0&&Ee===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:b,reversedDepthBuffer:ne,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:se,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:P.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:a.shadowMap.enabled&&I.length>0,shadowMapType:a.shadowMap.type,toneMapping:Ce,decodeVideoTexture:Pe&&v.map.isVideoTexture===!0&&Xe.getTransfer(v.map.colorSpace)===tt,decodeVideoTextureEmissive:wt&&v.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(v.emissiveMap.colorSpace)===tt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Zt,flipSided:v.side===Pt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ie&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&v.extensions.multiDraw===!0||me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function p(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)A.push(I),A.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(h(A,v),g(A,v),A.push(a.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function h(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapCubeUVHeight),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.morphAttributeCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function g(v,A){r.disableAll(),A.instancing&&r.enable(0),A.instancingColor&&r.enable(1),A.instancingMorph&&r.enable(2),A.matcap&&r.enable(3),A.envMap&&r.enable(4),A.normalMapObjectSpace&&r.enable(5),A.normalMapTangentSpace&&r.enable(6),A.clearcoat&&r.enable(7),A.iridescence&&r.enable(8),A.alphaTest&&r.enable(9),A.vertexColors&&r.enable(10),A.vertexAlphas&&r.enable(11),A.vertexUv1s&&r.enable(12),A.vertexUv2s&&r.enable(13),A.vertexUv3s&&r.enable(14),A.vertexTangents&&r.enable(15),A.anisotropy&&r.enable(16),A.alphaHash&&r.enable(17),A.batching&&r.enable(18),A.dispersion&&r.enable(19),A.retroreflection&&r.enable(24),A.batchingColor&&r.enable(20),A.gradientMap&&r.enable(21),A.packedNormalMap&&r.enable(22),A.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),A.fog&&r.enable(0),A.useFog&&r.enable(1),A.flatShading&&r.enable(2),A.logarithmicDepthBuffer&&r.enable(3),A.reversedDepthBuffer&&r.enable(4),A.skinning&&r.enable(5),A.morphTargets&&r.enable(6),A.morphNormals&&r.enable(7),A.morphColors&&r.enable(8),A.premultipliedAlpha&&r.enable(9),A.shadowMapEnabled&&r.enable(10),A.doubleSided&&r.enable(11),A.flipSided&&r.enable(12),A.useDepthPacking&&r.enable(13),A.dithering&&r.enable(14),A.transmission&&r.enable(15),A.sheen&&r.enable(16),A.opaque&&r.enable(17),A.pointsUvs&&r.enable(18),A.decodeVideoTexture&&r.enable(19),A.decodeVideoTextureEmissive&&r.enable(20),A.alphaToCoverage&&r.enable(21),A.numLightProbeGrids>0&&r.enable(22),A.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function M(v){let A=u[v.type],I;if(A){let k=Rn[A];I=Ph.clone(k.uniforms)}else I=v.uniforms;return I}function y(v,A){let I=d.get(A);return I!==void 0?++I.usedTimes:(I=new ag(a,A,v,i),l.push(I),d.set(A,I)),I}function w(v){if(--v.usedTimes===0){let A=l.indexOf(v);l[A]=l[l.length-1],l.pop(),d.delete(v.cacheKey),v.destroy()}}function _(v){o.remove(v)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:M,acquireProgram:y,releaseProgram:w,releaseShaderCache:_,programs:l,dispose:T}}function og(){let a=new WeakMap;function e(r){return a.has(r)}function t(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function n(r){a.delete(r)}function i(r,o,c){a.get(r)[o]=c}function s(){a=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function cg(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.materialVariant!==e.materialVariant?a.materialVariant-e.materialVariant:a.z!==e.z?a.z-e.z:a.id-e.id}function Qh(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function $h(){let a=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function r(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,m,x,p,h){let g=a[e];return g===void 0?(g={id:f.id,object:f,geometry:u,material:m,materialVariant:r(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:h},a[e]=g):(g.id=f.id,g.object=f,g.geometry=u,g.material=m,g.materialVariant=r(f),g.groupOrder=x,g.renderOrder=f.renderOrder,g.z=p,g.group=h),e++,g}function c(f,u,m,x,p,h,g){g.reversedDepth===!0&&(p=-p);let M=o(f,u,m,x,p,h);m.transmission>0?n.push(M):m.transparent===!0?i.push(M):t.push(M)}function l(f,u,m,x,p,h){let g=o(f,u,m,x,p,h);m.transmission>0?n.unshift(g):m.transparent===!0?i.unshift(g):t.unshift(g)}function d(f,u){t.length>1&&t.sort(f||cg),n.length>1&&n.sort(u||Qh),i.length>1&&i.sort(u||Qh)}function b(){for(let f=e,u=a.length;f<u;f++){let m=a[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:c,unshift:l,finish:b,sort:d}}function lg(){let a=new WeakMap;function e(n,i){let s=a.get(n),r;return s===void 0?(r=new $h,a.set(n,[r])):i>=s.length?(r=new $h,s.push(r)):r=s[i],r}function t(){a=new WeakMap}return{get:e,dispose:t}}function hg(){let a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Ye};break;case"SpotLight":t={position:new V,direction:new V,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new V,halfWidth:new V,halfHeight:new V};break}return a[e.id]=t,t}}}function dg(){let a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}var fg=0;function ug(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function pg(a){let e=new hg,t=dg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let i=new V,s=new Ke,r=new Ke;function o(l){let d=0,b=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let u=0,m=0,x=0,p=0,h=0,g=0,M=0,y=0,w=0,_=0,T=0,v=0,A=0,I=0;l.sort(ug);for(let F=0,P=l.length;F<P;F++){let E=l[F],C=E.color,N=E.intensity,U=E.distance,H=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===la?H=E.shadow.map.texture:H=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)d+=C.r*N,b+=C.g*N,f+=C.b*N;else if(E.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(E.sh.coefficients[L],N);I++}else if(E.isSunLight){let L=e.get(E);if(L.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let j=E.shadow,X=t.get(E);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[m]=X,n.sunShadowMap[m]=H;let ae=j.getViewportCount();for(let se=0;se<ae;se++)n.sunShadowMatrix[x+se]=j.getMatrix(se),n.sunShadowCascade[x+se]=j._cascadeData[se];x+=ae,m++}n.sun[u]=L,u++}else if(E.isDirectionalLight){let L=e.get(E);if(L.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let j=E.shadow,X=t.get(E);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=E.shadow.matrix,w++}n.directional[p]=L,p++}else if(E.isSpotLight){let L=e.get(E);L.position.setFromMatrixPosition(E.matrixWorld),L.color.copy(C).multiplyScalar(N),L.distance=U,L.coneCos=Math.cos(E.angle),L.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),L.decay=E.decay,n.spot[g]=L;let j=E.shadow;if(E.map&&(n.spotLightMap[v]=E.map,v++,j.updateMatrices(E),E.castShadow&&A++),n.spotLightMatrix[g]=j.matrix,E.castShadow){let X=t.get(E);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,n.spotShadow[g]=X,n.spotShadowMap[g]=H,T++}g++}else if(E.isRectAreaLight){let L=e.get(E);L.color.copy(C).multiplyScalar(N),L.halfWidth.set(E.width*.5,0,0),L.halfHeight.set(0,E.height*.5,0),n.rectArea[M]=L,M++}else if(E.isPointLight){let L=e.get(E);if(L.color.copy(E.color).multiplyScalar(E.intensity),L.distance=E.distance,L.decay=E.decay,E.castShadow){let j=E.shadow,X=t.get(E);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,X.shadowCameraNear=j.camera.near,X.shadowCameraFar=j.camera.far,n.pointShadow[h]=X,n.pointShadowMap[h]=H,n.pointShadowMatrix[h]=E.shadow.matrix,_++}n.point[h]=L,h++}else if(E.isHemisphereLight){let L=e.get(E);L.skyColor.copy(E.color).multiplyScalar(N),L.groundColor.copy(E.groundColor).multiplyScalar(N),n.hemi[y]=L,y++}}M>0&&(a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=b,n.ambient[2]=f;let k=n.hash;(k.sunLength!==u||k.directionalLength!==p||k.pointLength!==h||k.spotLength!==g||k.rectAreaLength!==M||k.hemiLength!==y||k.numSunShadows!==m||k.numDirectionalShadows!==w||k.numPointShadows!==_||k.numSpotShadows!==T||k.numSpotMaps!==v||k.numLightProbes!==I)&&(n.sun.length=u,n.directional.length=p,n.spot.length=g,n.rectArea.length=M,n.point.length=h,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=T,n.spotShadowMap.length=T,n.spotLightMatrix.length=T+v-A,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=I,k.sunLength=u,k.directionalLength=p,k.pointLength=h,k.spotLength=g,k.rectAreaLength=M,k.hemiLength=y,k.numSunShadows=m,k.numDirectionalShadows=w,k.numPointShadows=_,k.numSpotShadows=T,k.numSpotMaps=v,k.numLightProbes=I,n.version=fg++)}function c(l,d){let b=0,f=0,u=0,m=0,x=0,p=0,h=d.matrixWorldInverse;for(let g=0,M=l.length;g<M;g++){let y=l[g];if(y.isSunLight){let w=n.sun[b];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(h),b++}else if(y.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(h),f++}else if(y.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(h),w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(h),m++}else if(y.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(h),r.identity(),s.copy(y.matrixWorld),s.premultiply(h),r.extractRotation(s),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),x++}else if(y.isPointLight){let w=n.point[u];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(h),u++}else if(y.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(h),p++}}}return{setup:o,setupView:c,state:n}}function ed(a){let e=new pg(a),t=[],n=[],i=[];function s(f){b.camera=f,t.length=0,n.length=0,i.length=0}function r(f){t.push(f)}function o(f){n.push(f)}function c(f){i.push(f)}function l(){e.setup(t)}function d(f){e.setupView(t,f)}let b={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:b,setupLights:l,setupLightsView:d,pushLight:r,pushShadow:o,pushLightProbeGrid:c}}function bg(a){let e=new WeakMap;function t(i,s=0){let r=e.get(i),o;return r===void 0?(o=new ed(a),e.set(i,[o])):s>=r.length?(o=new ed(a),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gg=`uniform sampler2D shadow_pass;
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
}`,xg=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],yg=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],td=new Ke,$i=new V,Bc=new V;function vg(a,e,t){let n=new xa,i=new Je,s=new Je,r=new bt,o=new Ks,c=new Ys,l={},d=t.maxTextureSize,b={[ra]:Pt,[Pt]:ra,[Zt]:Zt},f=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:mg,fragmentShader:gg}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let m=new Tt;m.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Rt(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vi;let h=this.type;this.render=function(_,T,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||_.length===0)return;this.type===Kl&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vi);let A=a.getRenderTarget(),I=a.getActiveCubeFace(),k=a.getActiveMipmapLevel(),F=a.state;F.setBlending(En),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let P=h!==this.type;P&&T.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(C=>C.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,C=_.length;E<C;E++){let N=_[E],U=N.shadow;if(U===void 0){ke("WebGLShadowMap:",N,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);let H=U.getFrameExtents();i.multiply(H),s.copy(U.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(s.x=Math.floor(d/H.x),i.x=s.x*H.x,U.mapSize.x=s.x),i.y>d&&(s.y=Math.floor(d/H.y),i.y=s.y*H.y,U.mapSize.y=s.y));let L=a.state.buffers.depth.getReversed();if(U.camera._reversedDepth=L,U.map===null||P===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ni){if(N.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new It(i.x,i.y,{format:la,type:Gt,minFilter:it,magFilter:it,generateMipmaps:!1}),U.map.texture.name=N.name+".shadowMap",U.map.depthTexture=new An(i.x,i.y,Ft),U.map.depthTexture.name=N.name+".shadowMapDepth",U.map.depthTexture.format=Mn,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=pt,U.map.depthTexture.magFilter=pt}else N.isPointLight?(U.map=new hi(i.x),U.map.depthTexture=new Xs(i.x,$t)):(U.map=new It(i.x,i.y),U.map.depthTexture=new An(i.x,i.y,$t)),U.map.depthTexture.name=N.name+".shadowMap",U.map.depthTexture.format=Mn,this.type===Vi?(U.map.depthTexture.compareFunction=L?Zr:Yr,U.map.depthTexture.minFilter=it,U.map.depthTexture.magFilter=it):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=pt,U.map.depthTexture.magFilter=pt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==i.x||U.map.height!==i.y)&&U.map.setSize(i.x,i.y);let j=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();N.isPointLight!==!0&&U.updateMatrices(N,v);for(let X=0;X<j;X++){let ae=U.getCamera(X);if(N.isPointLight){let se=U.camera,pe=U.matrix,xe=N.distance||se.far;xe!==se.far&&(se.far=xe,se.updateProjectionMatrix()),$i.setFromMatrixPosition(N.matrixWorld),se.position.copy($i),Bc.copy(se.position),Bc.add(xg[X]),se.up.copy(yg[X]),se.lookAt(Bc),se.updateMatrixWorld(),pe.makeTranslation(-$i.x,-$i.y,-$i.z),td.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),U._frustum.setFromProjectionMatrix(td,se.coordinateSystem,se.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)a.setRenderTarget(U.map,X),a.clear();else{X===0&&(a.setRenderTarget(U.map),a.clear());let se=U.getViewport(X);r.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),F.viewport(r)}n=U.getFrustum(X),y(T,v,ae,N,this.type)}U.isPointLightShadow!==!0&&this.type===ni&&g(U,v),U.needsUpdate=!1}h=this.type,p.needsUpdate=!1,a.setRenderTarget(A,I,k)};function g(_,T){let v=e.update(x);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,u.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),_.mapPass===null?_.mapPass=new It(i.x,i.y,{format:la,type:Gt}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),f.uniforms.shadow_pass.value=_.map.depthTexture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,a.setRenderTarget(_.mapPass),a.clear(),a.renderBufferDirect(T,null,v,f,x,null),u.uniforms.shadow_pass.value=_.mapPass.texture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,a.setRenderTarget(_.map),a.clear(),a.renderBufferDirect(T,null,v,u,x,null)}function M(_,T,v,A){let I=null,k=v.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(k!==void 0)I=k;else if(I=v.isPointLight===!0?c:o,a.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let F=I.uuid,P=T.uuid,E=l[F];E===void 0&&(E={},l[F]=E);let C=E[P];C===void 0&&(C=I.clone(),E[P]=C,T.addEventListener("dispose",w)),I=C}if(I.visible=T.visible,I.wireframe=T.wireframe,A===ni?I.side=T.shadowSide!==null?T.shadowSide:T.side:I.side=T.shadowSide!==null?T.shadowSide:b[T.side],I.alphaMap=T.alphaMap,I.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,I.map=T.map,I.clipShadows=T.clipShadows,I.clippingPlanes=T.clippingPlanes,I.clipIntersection=T.clipIntersection,I.displacementMap=T.displacementMap,I.displacementScale=T.displacementScale,I.displacementBias=T.displacementBias,I.wireframeLinewidth=T.wireframeLinewidth,I.linewidth=T.linewidth,v.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let F=a.properties.get(I);F.light=v}return I}function y(_,T,v,A,I){if(_.visible===!1)return;if(_.layers.test(T.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&I===ni)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,_.matrixWorld);let P=e.update(_),E=_.material;if(Array.isArray(E)){let C=P.groups;for(let N=0,U=C.length;N<U;N++){let H=C[N],L=E[H.materialIndex];if(L&&L.visible){let j=M(_,L,A,I);_.onBeforeShadow(a,_,T,v,P,j,H),a.renderBufferDirect(v,null,P,j,_,H),_.onAfterShadow(a,_,T,v,P,j,H)}}}else if(E.visible){let C=M(_,E,A,I);_.onBeforeShadow(a,_,T,v,P,C,null),a.renderBufferDirect(v,null,P,C,_,null),_.onAfterShadow(a,_,T,v,P,C,null)}}let F=_.children;for(let P=0,E=F.length;P<E;P++)y(F[P],T,v,A,I)}function w(_){_.target.removeEventListener("dispose",w);for(let v in l){let A=l[v],I=_.target.uuid;I in A&&(A[I].dispose(),delete A[I])}}}function _g(a,e){function t(){let B=!1,he=new bt,ee=null,de=new bt(0,0,0,0);return{setMask:function(ye){ee!==ye&&!B&&(a.colorMask(ye,ye,ye,ye),ee=ye)},setLocked:function(ye){B=ye},setClear:function(ye,ie,Ce,Se,ct){ct===!0&&(ye*=Se,ie*=Se,Ce*=Se),he.set(ye,ie,Ce,Se),de.equals(he)===!1&&(a.clearColor(ye,ie,Ce,Se),de.copy(he))},reset:function(){B=!1,ee=null,de.set(-1,0,0,0)}}}function n(){let B=!1,he=!1,ee=null,de=null,ye=null;return{setReversed:function(ie){if(he!==ie){let Ce=e.get("EXT_clip_control");ie?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),he=ie;let Se=ye;ye=null,this.setClear(Se)}},getReversed:function(){return he},setTest:function(ie){ie?$(a.DEPTH_TEST):ne(a.DEPTH_TEST)},setMask:function(ie){ee!==ie&&!B&&(a.depthMask(ie),ee=ie)},setFunc:function(ie){if(he&&(ie=Ih[ie]),de!==ie){switch(ie){case Ds:a.depthFunc(a.NEVER);break;case Us:a.depthFunc(a.ALWAYS);break;case Ls:a.depthFunc(a.LESS);break;case Xa:a.depthFunc(a.LEQUAL);break;case Os:a.depthFunc(a.EQUAL);break;case Bs:a.depthFunc(a.GEQUAL);break;case zs:a.depthFunc(a.GREATER);break;case js:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}de=ie}},setLocked:function(ie){B=ie},setClear:function(ie){ye!==ie&&(ye=ie,he&&(ie=1-ie),a.clearDepth(ie))},reset:function(){B=!1,ee=null,de=null,ye=null,he=!1}}}function i(){let B=!1,he=null,ee=null,de=null,ye=null,ie=null,Ce=null,Se=null,ct=null;return{setTest:function($e){B||($e?$(a.STENCIL_TEST):ne(a.STENCIL_TEST))},setMask:function($e){he!==$e&&!B&&(a.stencilMask($e),he=$e)},setFunc:function($e,cn,yn){(ee!==$e||de!==cn||ye!==yn)&&(a.stencilFunc($e,cn,yn),ee=$e,de=cn,ye=yn)},setOp:function($e,cn,yn){(ie!==$e||Ce!==cn||Se!==yn)&&(a.stencilOp($e,cn,yn),ie=$e,Ce=cn,Se=yn)},setLocked:function($e){B=$e},setClear:function($e){ct!==$e&&(a.clearStencil($e),ct=$e)},reset:function(){B=!1,he=null,ee=null,de=null,ye=null,ie=null,Ce=null,Se=null,ct=null}}}let s=new t,r=new n,o=new i,c=new WeakMap,l=new WeakMap,d={},b={},f={},u=new WeakMap,m=[],x=null,p=!1,h=null,g=null,M=null,y=null,w=null,_=null,T=null,v=new Ye(0,0,0),A=0,I=!1,k=null,F=null,P=null,E=null,C=null,N=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,H=0,L=a.getParameter(a.VERSION);L.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(L)[1]),U=H>=1):L.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),U=H>=2);let j=null,X={},ae=a.getParameter(a.SCISSOR_BOX),se=a.getParameter(a.VIEWPORT),pe=new bt().fromArray(ae),xe=new bt().fromArray(se);function Le(B,he,ee,de){let ye=new Uint8Array(4),ie=a.createTexture();a.bindTexture(B,ie),a.texParameteri(B,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(B,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Ce=0;Ce<ee;Ce++)B===a.TEXTURE_3D||B===a.TEXTURE_2D_ARRAY?a.texImage3D(he,0,a.RGBA,1,1,de,0,a.RGBA,a.UNSIGNED_BYTE,ye):a.texImage2D(he+Ce,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,ye);return ie}let Y={};Y[a.TEXTURE_2D]=Le(a.TEXTURE_2D,a.TEXTURE_2D,1),Y[a.TEXTURE_CUBE_MAP]=Le(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[a.TEXTURE_2D_ARRAY]=Le(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),Y[a.TEXTURE_3D]=Le(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),$(a.DEPTH_TEST),r.setFunc(Xa),De(!1),Ee(Qo),$(a.CULL_FACE),Ve(En);function $(B){d[B]!==!0&&(a.enable(B),d[B]=!0)}function ne(B){d[B]!==!1&&(a.disable(B),d[B]=!1)}function Ie(B,he){return f[B]!==he?(a.bindFramebuffer(B,he),f[B]=he,B===a.DRAW_FRAMEBUFFER&&(f[a.FRAMEBUFFER]=he),B===a.FRAMEBUFFER&&(f[a.DRAW_FRAMEBUFFER]=he),!0):!1}function me(B,he){let ee=m,de=!1;if(B){ee=u.get(he),ee===void 0&&(ee=[],u.set(he,ee));let ye=B.textures;if(ee.length!==ye.length||ee[0]!==a.COLOR_ATTACHMENT0){for(let ie=0,Ce=ye.length;ie<Ce;ie++)ee[ie]=a.COLOR_ATTACHMENT0+ie;ee.length=ye.length,de=!0}}else ee[0]!==a.BACK&&(ee[0]=a.BACK,de=!0);de&&a.drawBuffers(ee)}function Pe(B){return x!==B?(a.useProgram(B),x=B,!0):!1}let rt={[va]:a.FUNC_ADD,[Zl]:a.FUNC_SUBTRACT,[Ql]:a.FUNC_REVERSE_SUBTRACT};rt[$l]=a.MIN,rt[eh]=a.MAX;let Oe={[th]:a.ZERO,[nh]:a.ONE,[ah]:a.SRC_COLOR,[nc]:a.SRC_ALPHA,[lh]:a.SRC_ALPHA_SATURATE,[oh]:a.DST_COLOR,[sh]:a.DST_ALPHA,[ih]:a.ONE_MINUS_SRC_COLOR,[ac]:a.ONE_MINUS_SRC_ALPHA,[ch]:a.ONE_MINUS_DST_COLOR,[rh]:a.ONE_MINUS_DST_ALPHA,[hh]:a.CONSTANT_COLOR,[dh]:a.ONE_MINUS_CONSTANT_COLOR,[fh]:a.CONSTANT_ALPHA,[uh]:a.ONE_MINUS_CONSTANT_ALPHA};function Ve(B,he,ee,de,ye,ie,Ce,Se,ct,$e){if(B===En){p===!0&&(ne(a.BLEND),p=!1);return}if(p===!1&&($(a.BLEND),p=!0),B!==Yl){if(B!==h||$e!==I){if((g!==va||w!==va)&&(a.blendEquation(a.FUNC_ADD),g=va,w=va),$e)switch(B){case ai:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case $o:a.blendFunc(a.ONE,a.ONE);break;case ec:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case tc:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:Ne("WebGLState: Invalid blending: ",B);break}else switch(B){case ai:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case $o:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case ec:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tc:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",B);break}M=null,y=null,_=null,T=null,v.set(0,0,0),A=0,h=B,I=$e}return}ye=ye||he,ie=ie||ee,Ce=Ce||de,(he!==g||ye!==w)&&(a.blendEquationSeparate(rt[he],rt[ye]),g=he,w=ye),(ee!==M||de!==y||ie!==_||Ce!==T)&&(a.blendFuncSeparate(Oe[ee],Oe[de],Oe[ie],Oe[Ce]),M=ee,y=de,_=ie,T=Ce),(Se.equals(v)===!1||ct!==A)&&(a.blendColor(Se.r,Se.g,Se.b,ct),v.copy(Se),A=ct),h=B,I=!1}function Qe(B,he){B.side===Zt?ne(a.CULL_FACE):$(a.CULL_FACE);let ee=B.side===Pt;he&&(ee=!ee),De(ee),B.blending===ai&&B.transparent===!1?Ve(En):Ve(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),s.setMask(B.colorWrite);let de=B.stencilWrite;o.setTest(de),de&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),wt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?$(a.SAMPLE_ALPHA_TO_COVERAGE):ne(a.SAMPLE_ALPHA_TO_COVERAGE)}function De(B){k!==B&&(B?a.frontFace(a.CW):a.frontFace(a.CCW),k=B)}function Ee(B){B!==Xl?($(a.CULL_FACE),B!==F&&(B===Qo?a.cullFace(a.BACK):B===Jl?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):ne(a.CULL_FACE),F=B}function mt(B){B!==P&&(U&&a.lineWidth(B),P=B)}function wt(B,he,ee){B?($(a.POLYGON_OFFSET_FILL),(E!==he||C!==ee)&&(E=he,C=ee,r.getReversed()&&(he=-he),a.polygonOffset(he,ee))):ne(a.POLYGON_OFFSET_FILL)}function ot(B){B?$(a.SCISSOR_TEST):ne(a.SCISSOR_TEST)}function ft(B){B===void 0&&(B=a.TEXTURE0+N-1),j!==B&&(a.activeTexture(B),j=B)}function z(B,he,ee){ee===void 0&&(j===null?ee=a.TEXTURE0+N-1:ee=j);let de=X[ee];de===void 0&&(de={type:void 0,texture:void 0},X[ee]=de),(de.type!==B||de.texture!==he)&&(j!==ee&&(a.activeTexture(ee),j=ee),a.bindTexture(B,he||Y[B]),de.type=B,de.texture=he)}function Nt(){let B=X[j];B!==void 0&&B.type!==void 0&&(a.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function nt(){try{a.compressedTexImage2D(...arguments)}catch(B){Ne("WebGLState:",B)}}function D(){try{a.compressedTexImage3D(...arguments)}catch(B){Ne("WebGLState:",B)}}function S(){try{a.texSubImage2D(...arguments)}catch(B){Ne("WebGLState:",B)}}function G(){try{a.texSubImage3D(...arguments)}catch(B){Ne("WebGLState:",B)}}function J(){try{a.compressedTexSubImage2D(...arguments)}catch(B){Ne("WebGLState:",B)}}function Z(){try{a.compressedTexSubImage3D(...arguments)}catch(B){Ne("WebGLState:",B)}}function re(){try{a.texStorage2D(...arguments)}catch(B){Ne("WebGLState:",B)}}function oe(){try{a.texStorage3D(...arguments)}catch(B){Ne("WebGLState:",B)}}function Q(){try{a.texImage2D(...arguments)}catch(B){Ne("WebGLState:",B)}}function te(){try{a.texImage3D(...arguments)}catch(B){Ne("WebGLState:",B)}}function ce(B){return b[B]!==void 0?b[B]:a.getParameter(B)}function Te(B,he){b[B]!==he&&(a.pixelStorei(B,he),b[B]=he)}function fe(B){pe.equals(B)===!1&&(a.scissor(B.x,B.y,B.z,B.w),pe.copy(B))}function le(B){xe.equals(B)===!1&&(a.viewport(B.x,B.y,B.z,B.w),xe.copy(B))}function Re(B,he){let ee=l.get(he);ee===void 0&&(ee=new WeakMap,l.set(he,ee));let de=ee.get(B);de===void 0&&(de=a.getUniformBlockIndex(he,B.name),ee.set(B,de))}function Fe(B,he){let de=l.get(he).get(B);c.get(he)!==de&&(a.uniformBlockBinding(he,de,B.__bindingPointIndex),c.set(he,de))}function Be(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),a.pixelStorei(a.PACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.BROWSER_DEFAULT_WEBGL),a.pixelStorei(a.PACK_ROW_LENGTH,0),a.pixelStorei(a.PACK_SKIP_PIXELS,0),a.pixelStorei(a.PACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_IMAGE_HEIGHT,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_IMAGES,0),d={},b={},j=null,X={},f={},u=new WeakMap,m=[],x=null,p=!1,h=null,g=null,M=null,y=null,w=null,_=null,T=null,v=new Ye(0,0,0),A=0,I=!1,k=null,F=null,P=null,E=null,C=null,pe.set(0,0,a.canvas.width,a.canvas.height),xe.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:$,disable:ne,bindFramebuffer:Ie,drawBuffers:me,useProgram:Pe,setBlending:Ve,setMaterial:Qe,setFlipSided:De,setCullFace:Ee,setLineWidth:mt,setPolygonOffset:wt,setScissorTest:ot,activeTexture:ft,bindTexture:z,unbindTexture:Nt,compressedTexImage2D:nt,compressedTexImage3D:D,texImage2D:Q,texImage3D:te,pixelStorei:Te,getParameter:ce,updateUBOMapping:Re,uniformBlockBinding:Fe,texStorage2D:re,texStorage3D:oe,texSubImage2D:S,texSubImage3D:G,compressedTexSubImage2D:J,compressedTexSubImage3D:Z,scissor:fe,viewport:le,reset:Be}}function Mg(a,e,t,n,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Je,d=new WeakMap,b=new Set,f,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,S){return m?new OffscreenCanvas(D,S):Ja("canvas")}function p(D,S,G){let J=1,Z=nt(D);if((Z.width>G||Z.height>G)&&(J=G/Math.max(Z.width,Z.height)),J<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let re=Math.floor(J*Z.width),oe=Math.floor(J*Z.height);f===void 0&&(f=x(re,oe));let Q=S?x(re,oe):f;return Q.width=re,Q.height=oe,Q.getContext("2d").drawImage(D,0,0,re,oe),ke("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+re+"x"+oe+")."),Q}else return"data"in D&&ke("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),D;return D}function h(D){return D.generateMipmaps}function g(D){a.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?a.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function y(D,S,G,J,Z,re=!1){if(D!==null){if(a[D]!==void 0)return a[D];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let oe;J&&(oe=e.get("EXT_texture_norm16"),oe||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=S;if(S===a.RED&&(G===a.FLOAT&&(Q=a.R32F),G===a.HALF_FLOAT&&(Q=a.R16F),G===a.UNSIGNED_BYTE&&(Q=a.R8),G===a.UNSIGNED_SHORT&&oe&&(Q=oe.R16_EXT),G===a.SHORT&&oe&&(Q=oe.R16_SNORM_EXT)),S===a.RED_INTEGER&&(G===a.UNSIGNED_BYTE&&(Q=a.R8UI),G===a.UNSIGNED_SHORT&&(Q=a.R16UI),G===a.UNSIGNED_INT&&(Q=a.R32UI),G===a.BYTE&&(Q=a.R8I),G===a.SHORT&&(Q=a.R16I),G===a.INT&&(Q=a.R32I)),S===a.RG&&(G===a.FLOAT&&(Q=a.RG32F),G===a.HALF_FLOAT&&(Q=a.RG16F),G===a.UNSIGNED_BYTE&&(Q=a.RG8),G===a.UNSIGNED_SHORT&&oe&&(Q=oe.RG16_EXT),G===a.SHORT&&oe&&(Q=oe.RG16_SNORM_EXT)),S===a.RG_INTEGER&&(G===a.UNSIGNED_BYTE&&(Q=a.RG8UI),G===a.UNSIGNED_SHORT&&(Q=a.RG16UI),G===a.UNSIGNED_INT&&(Q=a.RG32UI),G===a.BYTE&&(Q=a.RG8I),G===a.SHORT&&(Q=a.RG16I),G===a.INT&&(Q=a.RG32I)),S===a.RGB_INTEGER&&(G===a.UNSIGNED_BYTE&&(Q=a.RGB8UI),G===a.UNSIGNED_SHORT&&(Q=a.RGB16UI),G===a.UNSIGNED_INT&&(Q=a.RGB32UI),G===a.BYTE&&(Q=a.RGB8I),G===a.SHORT&&(Q=a.RGB16I),G===a.INT&&(Q=a.RGB32I)),S===a.RGBA_INTEGER&&(G===a.UNSIGNED_BYTE&&(Q=a.RGBA8UI),G===a.UNSIGNED_SHORT&&(Q=a.RGBA16UI),G===a.UNSIGNED_INT&&(Q=a.RGBA32UI),G===a.BYTE&&(Q=a.RGBA8I),G===a.SHORT&&(Q=a.RGBA16I),G===a.INT&&(Q=a.RGBA32I)),S===a.RGB&&(G===a.UNSIGNED_SHORT&&oe&&(Q=oe.RGB16_EXT),G===a.SHORT&&oe&&(Q=oe.RGB16_SNORM_EXT),G===a.UNSIGNED_INT_5_9_9_9_REV&&(Q=a.RGB9_E5),G===a.UNSIGNED_INT_10F_11F_11F_REV&&(Q=a.R11F_G11F_B10F)),S===a.RGBA){let te=re?wi:Xe.getTransfer(Z);G===a.FLOAT&&(Q=a.RGBA32F),G===a.HALF_FLOAT&&(Q=a.RGBA16F),G===a.UNSIGNED_BYTE&&(Q=te===tt?a.SRGB8_ALPHA8:a.RGBA8),G===a.UNSIGNED_SHORT&&oe&&(Q=oe.RGBA16_EXT),G===a.SHORT&&oe&&(Q=oe.RGBA16_SNORM_EXT),G===a.UNSIGNED_SHORT_4_4_4_4&&(Q=a.RGBA4),G===a.UNSIGNED_SHORT_5_5_5_1&&(Q=a.RGB5_A1)}return(Q===a.R16F||Q===a.R32F||Q===a.RG16F||Q===a.RG32F||Q===a.RGBA16F||Q===a.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function w(D,S){let G;return D?S===null||S===$t||S===si?G=a.DEPTH24_STENCIL8:S===Ft?G=a.DEPTH32F_STENCIL8:S===ii&&(G=a.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===$t||S===si?G=a.DEPTH_COMPONENT24:S===Ft?G=a.DEPTH_COMPONENT32F:S===ii&&(G=a.DEPTH_COMPONENT16),G}function _(D,S){return h(D)===!0||D.isFramebufferTexture&&D.minFilter!==pt&&D.minFilter!==it?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function T(D){let S=D.target;S.removeEventListener("dispose",T),A(S),S.isVideoTexture&&d.delete(S),S.isHTMLTexture&&b.delete(S)}function v(D){let S=D.target;S.removeEventListener("dispose",v),k(S)}function A(D){let S=n.get(D);if(S.__webglInit===void 0)return;let G=D.source,J=u.get(G);if(J){let Z=J[S.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&I(D),Object.keys(J).length===0&&u.delete(G)}n.remove(D)}function I(D){let S=n.get(D);a.deleteTexture(S.__webglTexture);let G=D.source,J=u.get(G);delete J[S.__cacheKey],r.memory.textures--}function k(D){let S=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let Z=0;Z<S.__webglFramebuffer[J].length;Z++)a.deleteFramebuffer(S.__webglFramebuffer[J][Z]);else a.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&a.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)a.deleteFramebuffer(S.__webglFramebuffer[J]);else a.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&a.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&a.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&a.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&a.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=D.textures;for(let J=0,Z=G.length;J<Z;J++){let re=n.get(G[J]);re.__webglTexture&&(a.deleteTexture(re.__webglTexture),r.memory.textures--),n.remove(G[J])}n.remove(D)}let F=0;function P(){F=0}function E(){return F}function C(D){F=D}function N(){let D=F;return D>=i.maxTextures&&ke("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),F+=1,D}function U(D){let S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function H(D,S){let G=n.get(D);if(D.isVideoTexture&&z(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){let J=D.image;if(J===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ne(G,D,S);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(a.TEXTURE_2D,G.__webglTexture,a.TEXTURE0+S)}function L(D,S){let G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){ne(G,D,S);return}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(a.TEXTURE_2D_ARRAY,G.__webglTexture,a.TEXTURE0+S)}function j(D,S){let G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){ne(G,D,S);return}t.bindTexture(a.TEXTURE_3D,G.__webglTexture,a.TEXTURE0+S)}function X(D,S){let G=n.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&G.__version!==D.version){Ie(G,D,S);return}t.bindTexture(a.TEXTURE_CUBE_MAP,G.__webglTexture,a.TEXTURE0+S)}let ae={[$n]:a.REPEAT,[an]:a.CLAMP_TO_EDGE,[Hs]:a.MIRRORED_REPEAT},se={[pt]:a.NEAREST,[mh]:a.NEAREST_MIPMAP_NEAREST,[Wi]:a.NEAREST_MIPMAP_LINEAR,[it]:a.LINEAR,[fr]:a.LINEAR_MIPMAP_NEAREST,[On]:a.LINEAR_MIPMAP_LINEAR},pe={[vh]:a.NEVER,[Ah]:a.ALWAYS,[_h]:a.LESS,[Yr]:a.LEQUAL,[Mh]:a.EQUAL,[Zr]:a.GEQUAL,[wh]:a.GREATER,[Sh]:a.NOTEQUAL};function xe(D,S){if(S.type===Ft&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===it||S.magFilter===fr||S.magFilter===Wi||S.magFilter===On||S.minFilter===it||S.minFilter===fr||S.minFilter===Wi||S.minFilter===On)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(D,a.TEXTURE_WRAP_S,ae[S.wrapS]),a.texParameteri(D,a.TEXTURE_WRAP_T,ae[S.wrapT]),(D===a.TEXTURE_3D||D===a.TEXTURE_2D_ARRAY)&&a.texParameteri(D,a.TEXTURE_WRAP_R,ae[S.wrapR]),a.texParameteri(D,a.TEXTURE_MAG_FILTER,se[S.magFilter]),a.texParameteri(D,a.TEXTURE_MIN_FILTER,se[S.minFilter]),S.compareFunction&&(a.texParameteri(D,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(D,a.TEXTURE_COMPARE_FUNC,pe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===pt||S.minFilter!==Wi&&S.minFilter!==On||S.type===Ft&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");a.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Le(D,S){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",T));let J=S.source,Z=u.get(J);Z===void 0&&(Z={},u.set(J,Z));let re=U(S);if(re!==D.__cacheKey){Z[re]===void 0&&(Z[re]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,G=!0),Z[re].usedTimes++;let oe=Z[D.__cacheKey];oe!==void 0&&(Z[D.__cacheKey].usedTimes--,oe.usedTimes===0&&I(S)),D.__cacheKey=re,D.__webglTexture=Z[re].texture}return G}function Y(D,S,G){return Math.floor(Math.floor(D/G)/S)}function $(D,S,G,J){let re=D.updateRanges;if(re.length===0)t.texSubImage2D(a.TEXTURE_2D,0,0,0,S.width,S.height,G,J,S.data);else{re.sort((Te,fe)=>Te.start-fe.start);let oe=0;for(let Te=1;Te<re.length;Te++){let fe=re[oe],le=re[Te],Re=fe.start+fe.count,Fe=Y(le.start,S.width,4),Be=Y(fe.start,S.width,4);le.start<=Re+1&&Fe===Be&&Y(le.start+le.count-1,S.width,4)===Fe?fe.count=Math.max(fe.count,le.start+le.count-fe.start):(++oe,re[oe]=le)}re.length=oe+1;let Q=t.getParameter(a.UNPACK_ROW_LENGTH),te=t.getParameter(a.UNPACK_SKIP_PIXELS),ce=t.getParameter(a.UNPACK_SKIP_ROWS);t.pixelStorei(a.UNPACK_ROW_LENGTH,S.width);for(let Te=0,fe=re.length;Te<fe;Te++){let le=re[Te],Re=Math.floor(le.start/4),Fe=Math.ceil(le.count/4),Be=Re%S.width,B=Math.floor(Re/S.width),he=Fe,ee=1;t.pixelStorei(a.UNPACK_SKIP_PIXELS,Be),t.pixelStorei(a.UNPACK_SKIP_ROWS,B),t.texSubImage2D(a.TEXTURE_2D,0,Be,B,he,ee,G,J,S.data)}D.clearUpdateRanges(),t.pixelStorei(a.UNPACK_ROW_LENGTH,Q),t.pixelStorei(a.UNPACK_SKIP_PIXELS,te),t.pixelStorei(a.UNPACK_SKIP_ROWS,ce)}}function ne(D,S,G){let J=a.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=a.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=a.TEXTURE_3D);let Z=Le(D,S),re=S.source;t.bindTexture(J,D.__webglTexture,a.TEXTURE0+G);let oe=n.get(re);if(re.version!==oe.__version||Z===!0){if(t.activeTexture(a.TEXTURE0+G),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ee=Xe.getPrimaries(Xe.workingColorSpace),de=S.colorSpace===Bn?null:Xe.getPrimaries(S.colorSpace),ye=S.colorSpace===Bn||ee===de?a.NONE:a.BROWSER_DEFAULT_WEBGL;t.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}t.pixelStorei(a.UNPACK_ALIGNMENT,S.unpackAlignment);let te=p(S.image,!1,i.maxTextureSize);te=Nt(S,te);let ce=s.convert(S.format,S.colorSpace),Te=s.convert(S.type),fe=y(S.internalFormat,ce,Te,S.normalized,S.colorSpace,S.isVideoTexture);xe(J,S);let le,Re=S.mipmaps,Fe=S.isVideoTexture!==!0,Be=oe.__version===void 0||Z===!0,B=re.dataReady,he=_(S,te);if(S.isDepthTexture)fe=w(S.format===ca,S.type),Be&&(Fe?t.texStorage2D(a.TEXTURE_2D,1,fe,te.width,te.height):t.texImage2D(a.TEXTURE_2D,0,fe,te.width,te.height,0,ce,Te,null));else if(S.isDataTexture)if(Re.length>0){Fe&&Be&&t.texStorage2D(a.TEXTURE_2D,he,fe,Re[0].width,Re[0].height);for(let ee=0,de=Re.length;ee<de;ee++)le=Re[ee],Fe?B&&t.texSubImage2D(a.TEXTURE_2D,ee,0,0,le.width,le.height,ce,Te,le.data):t.texImage2D(a.TEXTURE_2D,ee,fe,le.width,le.height,0,ce,Te,le.data);S.generateMipmaps=!1}else Fe?(Be&&t.texStorage2D(a.TEXTURE_2D,he,fe,te.width,te.height),B&&$(S,te,ce,Te)):t.texImage2D(a.TEXTURE_2D,0,fe,te.width,te.height,0,ce,Te,te.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Fe&&Be&&t.texStorage3D(a.TEXTURE_2D_ARRAY,he,fe,Re[0].width,Re[0].height,te.depth);for(let ee=0,de=Re.length;ee<de;ee++)if(le=Re[ee],S.format!==Wt)if(ce!==null)if(Fe){if(B)if(S.layerUpdates.size>0){let ye=Rc(le.width,le.height,S.format,S.type);for(let ie of S.layerUpdates){let Ce=le.data.subarray(ie*ye/le.data.BYTES_PER_ELEMENT,(ie+1)*ye/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,ee,0,0,ie,le.width,le.height,1,ce,Ce)}}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,ee,0,0,0,le.width,le.height,te.depth,ce,le.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,ee,fe,le.width,le.height,te.depth,0,le.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?B&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,ee,0,0,0,le.width,le.height,te.depth,ce,Te,le.data):t.texImage3D(a.TEXTURE_2D_ARRAY,ee,fe,le.width,le.height,te.depth,0,ce,Te,le.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Fe&&Be&&t.texStorage2D(a.TEXTURE_2D,he,fe,Re[0].width,Re[0].height);for(let ee=0,de=Re.length;ee<de;ee++)le=Re[ee],S.format!==Wt?ce!==null?Fe?B&&t.compressedTexSubImage2D(a.TEXTURE_2D,ee,0,0,le.width,le.height,ce,le.data):t.compressedTexImage2D(a.TEXTURE_2D,ee,fe,le.width,le.height,0,le.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?B&&t.texSubImage2D(a.TEXTURE_2D,ee,0,0,le.width,le.height,ce,Te,le.data):t.texImage2D(a.TEXTURE_2D,ee,fe,le.width,le.height,0,ce,Te,le.data)}else if(S.isDataArrayTexture)if(Fe){if(Be&&t.texStorage3D(a.TEXTURE_2D_ARRAY,he,fe,te.width,te.height,te.depth),B)if(S.layerUpdates.size>0){let ee=Rc(te.width,te.height,S.format,S.type);for(let de of S.layerUpdates){let ye=te.data.subarray(de*ee/te.data.BYTES_PER_ELEMENT,(de+1)*ee/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,de,te.width,te.height,1,ce,Te,ye)}S.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ce,Te,te.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,fe,te.width,te.height,te.depth,0,ce,Te,te.data);else if(S.isData3DTexture)Fe?(Be&&t.texStorage3D(a.TEXTURE_3D,he,fe,te.width,te.height,te.depth),B&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ce,Te,te.data)):t.texImage3D(a.TEXTURE_3D,0,fe,te.width,te.height,te.depth,0,ce,Te,te.data);else if(S.isFramebufferTexture){if(Be)if(Fe)t.texStorage2D(a.TEXTURE_2D,he,fe,te.width,te.height);else{let ee=te.width,de=te.height;for(let ye=0;ye<he;ye++)t.texImage2D(a.TEXTURE_2D,ye,fe,ee,de,0,ce,Te,null),ee>>=1,de>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in a){let ee=a.canvas;if(ee.hasAttribute("layoutsubtree")||ee.setAttribute("layoutsubtree","true"),te.parentNode!==ee){ee.appendChild(te),b.add(S),ee.onpaint=de=>{let ye=de.changedElements;for(let ie of b)ye.includes(ie.image)&&(ie.needsUpdate=!0)},ee.requestPaint();return}if(a.texElementImage2D.length===3)a.texElementImage2D(a.TEXTURE_2D,a.RGBA8,te);else{let ye=a.RGBA,ie=a.RGBA,Ce=a.UNSIGNED_BYTE;a.texElementImage2D(a.TEXTURE_2D,0,ye,ie,Ce,te)}a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Fe&&Be){let ee=nt(Re[0]);t.texStorage2D(a.TEXTURE_2D,he,fe,ee.width,ee.height)}for(let ee=0,de=Re.length;ee<de;ee++)le=Re[ee],Fe?B&&t.texSubImage2D(a.TEXTURE_2D,ee,0,0,ce,Te,le):t.texImage2D(a.TEXTURE_2D,ee,fe,ce,Te,le);S.generateMipmaps=!1}else if(Fe){if(Be){let ee=nt(te);t.texStorage2D(a.TEXTURE_2D,he,fe,ee.width,ee.height)}B&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,ce,Te,te)}else t.texImage2D(a.TEXTURE_2D,0,fe,ce,Te,te);h(S)&&g(J),oe.__version=re.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function Ie(D,S,G){if(S.image.length!==6)return;let J=Le(D,S),Z=S.source;t.bindTexture(a.TEXTURE_CUBE_MAP,D.__webglTexture,a.TEXTURE0+G);let re=n.get(Z);if(Z.version!==re.__version||J===!0){t.activeTexture(a.TEXTURE0+G);let oe=Xe.getPrimaries(Xe.workingColorSpace),Q=S.colorSpace===Bn?null:Xe.getPrimaries(S.colorSpace),te=S.colorSpace===Bn||oe===Q?a.NONE:a.BROWSER_DEFAULT_WEBGL;t.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(a.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ce=S.isCompressedTexture||S.image[0].isCompressedTexture,Te=S.image[0]&&S.image[0].isDataTexture,fe=[];for(let ie=0;ie<6;ie++)!ce&&!Te?fe[ie]=p(S.image[ie],!0,i.maxCubemapSize):fe[ie]=Te?S.image[ie].image:S.image[ie],fe[ie]=Nt(S,fe[ie]);let le=fe[0],Re=s.convert(S.format,S.colorSpace),Fe=s.convert(S.type),Be=y(S.internalFormat,Re,Fe,S.normalized,S.colorSpace),B=S.isVideoTexture!==!0,he=re.__version===void 0||J===!0,ee=Z.dataReady,de=_(S,le);xe(a.TEXTURE_CUBE_MAP,S);let ye;if(ce){B&&he&&t.texStorage2D(a.TEXTURE_CUBE_MAP,de,Be,le.width,le.height);for(let ie=0;ie<6;ie++){ye=fe[ie].mipmaps;for(let Ce=0;Ce<ye.length;Ce++){let Se=ye[Ce];S.format!==Wt?Re!==null?B?ee&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,0,0,Se.width,Se.height,Re,Se.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,Be,Se.width,Se.height,0,Se.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ee&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,0,0,Se.width,Se.height,Re,Fe,Se.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,Be,Se.width,Se.height,0,Re,Fe,Se.data)}}}else{if(ye=S.mipmaps,B&&he){ye.length>0&&de++;let ie=nt(fe[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,de,Be,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(Te){B?ee&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,fe[ie].width,fe[ie].height,Re,Fe,fe[ie].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Be,fe[ie].width,fe[ie].height,0,Re,Fe,fe[ie].data);for(let Ce=0;Ce<ye.length;Ce++){let ct=ye[Ce].image[ie].image;B?ee&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,0,0,ct.width,ct.height,Re,Fe,ct.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,Be,ct.width,ct.height,0,Re,Fe,ct.data)}}else{B?ee&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Re,Fe,fe[ie]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Be,Re,Fe,fe[ie]);for(let Ce=0;Ce<ye.length;Ce++){let Se=ye[Ce];B?ee&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,0,0,Re,Fe,Se.image[ie]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,Be,Re,Fe,Se.image[ie])}}}h(S)&&g(a.TEXTURE_CUBE_MAP),re.__version=Z.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function me(D,S,G,J,Z,re){let oe=s.convert(G.format,G.colorSpace),Q=s.convert(G.type),te=y(G.internalFormat,oe,Q,G.normalized,G.colorSpace),ce=n.get(S),Te=n.get(G);if(Te.__renderTarget=S,!ce.__hasExternalTextures){let fe=Math.max(1,S.width>>re),le=Math.max(1,S.height>>re);Z===a.TEXTURE_3D||Z===a.TEXTURE_2D_ARRAY?t.texImage3D(Z,re,te,fe,le,S.depth,0,oe,Q,null):t.texImage2D(Z,re,te,fe,le,0,oe,Q,null)}t.bindFramebuffer(a.FRAMEBUFFER,D),ft(S)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,J,Z,Te.__webglTexture,0,ot(S)):(Z===a.TEXTURE_2D||Z>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,J,Z,Te.__webglTexture,re),t.bindFramebuffer(a.FRAMEBUFFER,null)}function Pe(D,S,G){if(a.bindRenderbuffer(a.RENDERBUFFER,D),S.depthBuffer){let J=S.depthTexture,Z=J&&J.isDepthTexture?J.type:null,re=w(S.stencilBuffer,Z),oe=S.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;ft(S)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,ot(S),re,S.width,S.height):G?a.renderbufferStorageMultisample(a.RENDERBUFFER,ot(S),re,S.width,S.height):a.renderbufferStorage(a.RENDERBUFFER,re,S.width,S.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,oe,a.RENDERBUFFER,D)}else{let J=S.textures;for(let Z=0;Z<J.length;Z++){let re=J[Z],oe=s.convert(re.format,re.colorSpace),Q=s.convert(re.type),te=y(re.internalFormat,oe,Q,re.normalized,re.colorSpace);ft(S)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,ot(S),te,S.width,S.height):G?a.renderbufferStorageMultisample(a.RENDERBUFFER,ot(S),te,S.width,S.height):a.renderbufferStorage(a.RENDERBUFFER,te,S.width,S.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function rt(D,S,G){let J=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(a.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(S.depthTexture);if(Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),J){if(Z.__webglInit===void 0&&(Z.__webglInit=!0,S.depthTexture.addEventListener("dispose",T)),Z.__webglTexture===void 0){Z.__webglTexture=a.createTexture(),t.bindTexture(a.TEXTURE_CUBE_MAP,Z.__webglTexture),xe(a.TEXTURE_CUBE_MAP,S.depthTexture);let ce=s.convert(S.depthTexture.format),Te=s.convert(S.depthTexture.type),fe;S.depthTexture.format===Mn?fe=a.DEPTH_COMPONENT24:S.depthTexture.format===ca&&(fe=a.DEPTH24_STENCIL8);for(let le=0;le<6;le++)a.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,fe,S.width,S.height,0,ce,Te,null)}}else H(S.depthTexture,0);let re=Z.__webglTexture,oe=ot(S),Q=J?a.TEXTURE_CUBE_MAP_POSITIVE_X+G:a.TEXTURE_2D,te=S.depthTexture.format===ca?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(S.depthTexture.format===Mn)ft(S)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,te,Q,re,0,oe):a.framebufferTexture2D(a.FRAMEBUFFER,te,Q,re,0);else if(S.depthTexture.format===ca)ft(S)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,te,Q,re,0,oe):a.framebufferTexture2D(a.FRAMEBUFFER,te,Q,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Oe(D){let S=n.get(D),G=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){let J=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){let Z=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",Z)};J.addEventListener("dispose",Z),S.__depthDisposeCallback=Z}S.__boundDepthTexture=J}if(D.depthTexture&&!S.__autoAllocateDepthBuffer)if(G)for(let J=0;J<6;J++)rt(S.__webglFramebuffer[J],D,J);else{let J=D.texture.mipmaps;J&&J.length>0?rt(S.__webglFramebuffer[0],D,0):rt(S.__webglFramebuffer,D,0)}else if(G){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(a.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=a.createRenderbuffer(),Pe(S.__webglDepthbuffer[J],D,!1);else{let Z=D.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer[J];a.bindRenderbuffer(a.RENDERBUFFER,re),a.framebufferRenderbuffer(a.FRAMEBUFFER,Z,a.RENDERBUFFER,re)}}else{let J=D.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(a.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(a.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=a.createRenderbuffer(),Pe(S.__webglDepthbuffer,D,!1);else{let Z=D.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,re),a.framebufferRenderbuffer(a.FRAMEBUFFER,Z,a.RENDERBUFFER,re)}}t.bindFramebuffer(a.FRAMEBUFFER,null)}function Ve(D,S,G){let J=n.get(D);S!==void 0&&me(J.__webglFramebuffer,D,D.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),G!==void 0&&Oe(D)}function Qe(D){let S=D.texture,G=n.get(D),J=n.get(S);D.addEventListener("dispose",v);let Z=D.textures,re=D.isWebGLCubeRenderTarget===!0,oe=Z.length>1;if(oe||(J.__webglTexture===void 0&&(J.__webglTexture=a.createTexture()),J.__version=S.version,r.memory.textures++),re){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let te=0;te<S.mipmaps.length;te++)G.__webglFramebuffer[Q][te]=a.createFramebuffer()}else G.__webglFramebuffer[Q]=a.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)G.__webglFramebuffer[Q]=a.createFramebuffer()}else G.__webglFramebuffer=a.createFramebuffer();if(oe)for(let Q=0,te=Z.length;Q<te;Q++){let ce=n.get(Z[Q]);ce.__webglTexture===void 0&&(ce.__webglTexture=a.createTexture(),r.memory.textures++)}if(D.samples>0&&ft(D)===!1){G.__webglMultisampledFramebuffer=a.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<Z.length;Q++){let te=Z[Q];G.__webglColorRenderbuffer[Q]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);let ce=s.convert(te.format,te.colorSpace),Te=s.convert(te.type),fe=y(te.internalFormat,ce,Te,te.normalized,te.colorSpace,D.isXRRenderTarget===!0),le=ot(D);a.renderbufferStorageMultisample(a.RENDERBUFFER,le,fe,D.width,D.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Q,a.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}a.bindRenderbuffer(a.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=a.createRenderbuffer(),Pe(G.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(re){t.bindTexture(a.TEXTURE_CUBE_MAP,J.__webglTexture),xe(a.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps&&S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)me(G.__webglFramebuffer[Q][te],D,S,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,te);else me(G.__webglFramebuffer[Q],D,S,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);h(S)&&g(a.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){for(let Q=0,te=Z.length;Q<te;Q++){let ce=Z[Q],Te=n.get(ce),fe=a.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(fe=D.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(fe,Te.__webglTexture),xe(fe,ce),me(G.__webglFramebuffer,D,ce,a.COLOR_ATTACHMENT0+Q,fe,0),h(ce)&&g(fe)}t.unbindTexture()}else{let Q=a.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Q=D.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(Q,J.__webglTexture),xe(Q,S),S.mipmaps&&S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)me(G.__webglFramebuffer[te],D,S,a.COLOR_ATTACHMENT0,Q,te);else me(G.__webglFramebuffer,D,S,a.COLOR_ATTACHMENT0,Q,0);h(S)&&g(Q),t.unbindTexture()}D.depthBuffer&&Oe(D)}function De(D){let S=D.textures;for(let G=0,J=S.length;G<J;G++){let Z=S[G];if(h(Z)){let re=M(D),oe=n.get(Z).__webglTexture;t.bindTexture(re,oe),g(re),t.unbindTexture()}}}let Ee=[],mt=[];function wt(D){if(D.samples>0){if(ft(D)===!1){let S=D.textures,G=D.width,J=D.height,Z=a.COLOR_BUFFER_BIT,re=D.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,oe=n.get(D),Q=S.length>1;if(Q)for(let ce=0;ce<S.length;ce++)t.bindFramebuffer(a.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ce,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,oe.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ce,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer);let te=D.texture.mipmaps;te&&te.length>0?t.bindFramebuffer(a.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(a.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ce=0;ce<S.length;ce++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Z|=a.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Z|=a.STENCIL_BUFFER_BIT)),Q){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,oe.__webglColorRenderbuffer[ce]);let Te=n.get(S[ce]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Te,0)}a.blitFramebuffer(0,0,G,J,0,0,G,J,Z,a.NEAREST),c===!0&&(Ee.length=0,mt.length=0,Ee.push(a.COLOR_ATTACHMENT0+ce),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&(Ee.push(re),mt.push(re),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,mt)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),Q)for(let ce=0;ce<S.length;ce++){t.bindFramebuffer(a.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ce,a.RENDERBUFFER,oe.__webglColorRenderbuffer[ce]);let Te=n.get(S[ce]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,oe.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ce,a.TEXTURE_2D,Te,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let S=D.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[S])}}}function ot(D){return Math.min(i.maxSamples,D.samples)}function ft(D){let S=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function z(D){let S=r.render.frame;d.get(D)!==S&&(d.set(D,S),D.update())}function Nt(D,S){let G=D.colorSpace,J=D.format,Z=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==ga&&G!==Bn&&(Xe.getTransfer(G)===tt?(J!==Wt||Z!==Qt)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",G)),S}function nt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=P,this.getTextureUnits=E,this.setTextureUnits=C,this.setTexture2D=H,this.setTexture2DArray=L,this.setTexture3D=j,this.setTextureCube=X,this.rebindTextures=Ve,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ft,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function wg(a,e){function t(n,i=Bn){let s,r=Xe.getTransfer(i);if(n===Qt)return a.UNSIGNED_BYTE;if(n===pr)return a.UNSIGNED_SHORT_4_4_4_4;if(n===br)return a.UNSIGNED_SHORT_5_5_5_1;if(n===mc)return a.UNSIGNED_INT_5_9_9_9_REV;if(n===gc)return a.UNSIGNED_INT_10F_11F_11F_REV;if(n===pc)return a.BYTE;if(n===bc)return a.SHORT;if(n===ii)return a.UNSIGNED_SHORT;if(n===ur)return a.INT;if(n===$t)return a.UNSIGNED_INT;if(n===Ft)return a.FLOAT;if(n===Gt)return a.HALF_FLOAT;if(n===xc)return a.ALPHA;if(n===yc)return a.RGB;if(n===Wt)return a.RGBA;if(n===Mn)return a.DEPTH_COMPONENT;if(n===ca)return a.DEPTH_STENCIL;if(n===mr)return a.RED;if(n===gr)return a.RED_INTEGER;if(n===la)return a.RG;if(n===xr)return a.RG_INTEGER;if(n===yr)return a.RGBA_INTEGER;if(n===qi||n===Xi||n===Ji||n===Ki)if(r===tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===qi)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xi)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ji)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ki)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===qi)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xi)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ji)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ki)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vr||n===_r||n===Mr||n===wr)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===vr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_r)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sr||n===Ar||n===Er||n===Tr||n===Rr||n===Yi||n===Cr)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Sr||n===Ar)return r===tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Er)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tr)return s.COMPRESSED_R11_EAC;if(n===Rr)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Yi)return s.COMPRESSED_RG11_EAC;if(n===Cr)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ir||n===kr||n===Pr||n===Fr||n===Nr||n===Dr||n===Ur||n===Lr||n===Or||n===Br||n===zr||n===jr||n===Hr||n===Vr)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ir)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ur)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Or)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Br)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gr||n===Wr||n===qr)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Gr)return r===tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wr)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qr)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xr||n===Jr||n===Zi||n===Kr)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Xr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Jr)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zi)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kr)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===si?a.UNSIGNED_INT_24_8:a[n]!==void 0?a[n]:null}return{convert:t}}var Sg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ag=`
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

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ui(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kt({vertexShader:Sg,fragmentShader:Ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new Li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends wn{constructor(e,t){super();let n=this,i=null,s=1,r=null,o="local-floor",c=1,l=null,d=null,b=null,f=null,u=null,m=null,x=typeof XRWebGLBinding<"u",p=new Xc,h={},g=t.getContextAttributes(),M=null,y=null,w=[],_=[],T=new Je,v=null,A=null,I=new Et;I.viewport=new bt;let k=new Et;k.viewport=new bt;let F=[I,k],P=new cr,E=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let $=w[Y];return $===void 0&&($=new Qa,w[Y]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Y){let $=w[Y];return $===void 0&&($=new Qa,w[Y]=$),$.getGripSpace()},this.getHand=function(Y){let $=w[Y];return $===void 0&&($=new Qa,w[Y]=$),$.getHandSpace()};function N(Y){let $=_.indexOf(Y.inputSource);if($===-1)return;let ne=w[$];ne!==void 0&&(ne.update(Y.inputSource,Y.frame,l||r),ne.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",H);for(let Y=0;Y<w.length;Y++){let $=_[Y];$!==null&&(_[Y]=null,w[Y].disconnect($))}E=null,C=null,p.reset();for(let Y in h)delete h[Y];if(e.setRenderTarget(M),u=null,f=null,b=null,i=null,y=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(T.width,T.height,!1),A!==null){let Y=A.camera;Y.fov=A.fov,Y.zoom=A.zoom,Y.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return b===null&&x&&(b=new XRWebGLBinding(i,t)),b},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",U),i.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,Ie=null,me=null;g.depth&&(me=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=g.stencil?ca:Mn,Ie=g.stencil?si:$t);let Pe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};b=this.getBinding(),f=b.createProjectionLayer(Pe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new It(f.textureWidth,f.textureHeight,{format:Wt,type:Qt,depthTexture:new An(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ne={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new It(u.framebufferWidth,u.framebufferHeight,{format:Wt,type:Qt,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await i.requestReferenceSpace(o),Le.setContext(i),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(Y){for(let $=0;$<Y.removed.length;$++){let ne=Y.removed[$],Ie=_.indexOf(ne);Ie>=0&&(_[Ie]=null,w[Ie].disconnect(ne))}for(let $=0;$<Y.added.length;$++){let ne=Y.added[$],Ie=_.indexOf(ne);if(Ie===-1){for(let Pe=0;Pe<w.length;Pe++)if(Pe>=_.length){_.push(ne),Ie=Pe;break}else if(_[Pe]===null){_[Pe]=ne,Ie=Pe;break}if(Ie===-1)break}let me=w[Ie];me&&me.connect(ne)}}let L=new V,j=new V;function X(Y,$,ne){L.setFromMatrixPosition($.matrixWorld),j.setFromMatrixPosition(ne.matrixWorld);let Ie=L.distanceTo(j),me=$.projectionMatrix.elements,Pe=ne.projectionMatrix.elements,rt=me[14]/(me[10]-1),Oe=me[14]/(me[10]+1),Ve=(me[9]+1)/me[5],Qe=(me[9]-1)/me[5],De=(me[8]-1)/me[0],Ee=(Pe[8]+1)/Pe[0],mt=rt*De,wt=rt*Ee,ot=Ie/(-De+Ee),ft=ot*-De;if($.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ft),Y.translateZ(ot),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),me[10]===-1)Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let z=rt+ot,Nt=Oe+ot,nt=mt-ft,D=wt+(Ie-ft),S=Ve*Oe/Nt*z,G=Qe*Oe/Nt*z;Y.projectionMatrix.makePerspective(nt,D,S,G,z,Nt),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ae(Y,$){$===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices($.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let $=Y.near,ne=Y.far;p.texture!==null&&(p.depthNear>0&&($=p.depthNear),p.depthFar>0&&(ne=p.depthFar)),P.near=k.near=I.near=$,P.far=k.far=I.far=ne,(E!==P.near||C!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),E=P.near,C=P.far),P.layers.mask=Y.layers.mask|6,I.layers.mask=P.layers.mask&-5,k.layers.mask=P.layers.mask&-3;let Ie=Y.parent,me=P.cameras;ae(P,Ie);for(let Pe=0;Pe<me.length;Pe++)ae(me[Pe],Ie);me.length===2?X(P,I,k):P.projectionMatrix.copy(I.projectionMatrix),A===null&&Y.isPerspectiveCamera&&(A={camera:Y,fov:Y.fov,zoom:Y.zoom}),se(Y,P,Ie)};function se(Y,$,ne){ne===null?Y.matrix.copy($.matrixWorld):(Y.matrix.copy(ne.matrixWorld),Y.matrix.invert(),Y.matrix.multiply($.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ya*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(Y){return h[Y]};let pe=null;function xe(Y,$){if(d=$.getViewerPose(l||r),m=$,d!==null){let ne=d.views;u!==null&&(e.setRenderTargetFramebuffer(y,u.framebuffer),e.setRenderTarget(y));let Ie=!1;ne.length!==P.cameras.length&&(P.cameras.length=0,Ie=!0);for(let Oe=0;Oe<ne.length;Oe++){let Ve=ne[Oe],Qe=null;if(u!==null)Qe=u.getViewport(Ve);else{let Ee=b.getViewSubImage(f,Ve);Qe=Ee.viewport,Oe===0&&(e.setRenderTargetTextures(y,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(y))}let De=F[Oe];De===void 0&&(De=new Et,De.layers.enable(Oe),De.viewport=new bt,F[Oe]=De),De.matrix.fromArray(Ve.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Ve.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),Oe===0&&(P.matrix.copy(De.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ie===!0&&P.cameras.push(De)}let me=i.enabledFeatures;if(me&&me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){b=n.getBinding();let Oe=b.getDepthInformation(ne[0]);Oe&&Oe.isValid&&Oe.texture&&p.init(Oe,i.renderState)}if(me&&me.includes("camera-access")&&x){e.state.unbindTexture(),b=n.getBinding();for(let Oe=0;Oe<ne.length;Oe++){let Ve=ne[Oe].camera;if(Ve){let Qe=h[Ve];Qe||(Qe=new Ui,h[Ve]=Qe);let De=b.getCameraImage(Ve);Qe.sourceTexture=De}}}}for(let ne=0;ne<w.length;ne++){let Ie=_[ne],me=w[ne];Ie!==null&&me!==void 0&&me.update(Ie,$,l||r)}pe&&pe(Y,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),m=null}let Le=new nd;Le.setAnimationLoop(xe),this.setAnimationLoop=function(Y){pe=Y},this.dispose=function(){}}},Eg=new Ke,cd=new Ue;cd.set(-1,0,0,0,1,0,0,0,1);function Tg(a,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,Ac(a)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function i(p,h,g,M,y){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(p,h):h.isMeshLambertMaterial?(s(p,h),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(p,h),b(p,h)):h.isMeshPhongMaterial?(s(p,h),d(p,h),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(p,h),f(p,h),h.isMeshPhysicalMaterial&&u(p,h,y)):h.isMeshMatcapMaterial?(s(p,h),m(p,h)):h.isMeshDepthMaterial?s(p,h):h.isMeshDistanceMaterial?(s(p,h),x(p,h)):h.isMeshNormalMaterial?s(p,h):h.isLineBasicMaterial?(r(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?c(p,h,g,M):h.isSpriteMaterial?l(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Pt&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Pt&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let g=e.get(h),M=g.envMap,y=g.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(cd),p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function r(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,g,M){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*g,p.scale.value=M*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function l(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function d(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function b(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function f(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function u(p,h,g){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Pt&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.retroreflectivity>0&&(p.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=g.texture,p.transmissionSamplerSize.value.set(g.width,g.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,h){h.matcap&&(p.matcap.value=h.matcap)}function x(p,h){let g=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(g.matrixWorld),p.nearDistance.value=g.shadow.camera.near,p.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Rg(a,e,t,n){let i={},s={},r=[],o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,w){let _=w.program;n.uniformBlockBinding(y,_)}function l(y,w){let _=i[y.id];_===void 0&&(p(y),_=d(y),i[y.id]=_,y.addEventListener("dispose",g));let T=w.program;n.updateUBOMapping(y,T);let v=e.render.frame;s[y.id]!==v&&(f(y),s[y.id]=v)}function d(y){let w=b();y.__bindingPointIndex=w;let _=a.createBuffer(),T=y.__size,v=y.usage;return a.bindBuffer(a.UNIFORM_BUFFER,_),a.bufferData(a.UNIFORM_BUFFER,T,v),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,w,_),_}function b(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return Ne("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let w=i[y.id],_=y.uniforms,T=y.__cache;a.bindBuffer(a.UNIFORM_BUFFER,w);for(let v=0,A=_.length;v<A;v++){let I=_[v];if(Array.isArray(I))for(let k=0,F=I.length;k<F;k++)u(I[k],v,k,T);else u(I,v,0,T)}a.bindBuffer(a.UNIFORM_BUFFER,null)}function u(y,w,_,T){if(x(y,w,_,T)===!0){let v=y.__offset,A=y.value;if(Array.isArray(A)){let I=0;for(let k=0;k<A.length;k++){let F=A[k],P=h(F);m(F,y.__data,I),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(I+=P.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(A,y.__data,0);a.bufferSubData(a.UNIFORM_BUFFER,v,y.__data)}}function m(y,w,_){typeof y=="number"||typeof y=="boolean"?w[0]=y:y.isMatrix3?(w[0]=y.elements[0],w[1]=y.elements[1],w[2]=y.elements[2],w[3]=0,w[4]=y.elements[3],w[5]=y.elements[4],w[6]=y.elements[5],w[7]=0,w[8]=y.elements[6],w[9]=y.elements[7],w[10]=y.elements[8],w[11]=0):ArrayBuffer.isView(y)?w.set(new y.constructor(y.buffer,y.byteOffset,w.length)):y.toArray(w,_)}function x(y,w,_,T){let v=y.value,A=w+"_"+_;if(T[A]===void 0)return typeof v=="number"||typeof v=="boolean"?T[A]=v:ArrayBuffer.isView(v)?T[A]=v.slice():T[A]=v.clone(),!0;{let I=T[A];if(typeof v=="number"||typeof v=="boolean"){if(I!==v)return T[A]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(I.equals(v)===!1)return I.copy(v),!0}}return!1}function p(y){let w=y.uniforms,_=0,T=16;for(let A=0,I=w.length;A<I;A++){let k=Array.isArray(w[A])?w[A]:[w[A]];for(let F=0,P=k.length;F<P;F++){let E=k[F],C=Array.isArray(E.value)?E.value:[E.value];for(let N=0,U=C.length;N<U;N++){let H=C[N],L=h(H),j=_%T,X=j%L.boundary,ae=j+X;_+=X,ae!==0&&T-ae<L.storage&&(_+=T-ae),E.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=_,_+=L.storage}}}let v=_%T;return v>0&&(_+=T-v),y.__size=_,y.__cache={},this}function h(y){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",y),w}function g(y){let w=y.target;w.removeEventListener("dispose",g);let _=r.indexOf(w.__bindingPointIndex);r.splice(_,1),a.deleteBuffer(i[w.id]),delete i[w.id],delete s[w.id]}function M(){for(let y in i)a.deleteBuffer(i[y]);r=[],i={},s={}}return{bind:c,update:l,dispose:M}}var Cg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tn=null;function Ig(){return Tn===null&&(Tn=new bn(Cg,16,16,la,Gt),Tn.name="DFG_LUT",Tn.minFilter=it,Tn.magFilter=it,Tn.wrapS=an,Tn.wrapT=an,Tn.generateMipmaps=!1,Tn.needsUpdate=!0),Tn}var no=class{constructor(e={}){let{canvas:t=Th(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:b=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Qt}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;let x=u,p=new Set([yr,xr,gr]),h=new Set([Qt,$t,ii,si,pr,br]),g=new Uint32Array(4),M=new Int32Array(4),y=new V,w=null,_=null,T=[],v=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,k=!1,F=null,P=null,E=null,C=null;this._outputColorSpace=At;let N=0,U=0,H=null,L=-1,j=null,X=new bt,ae=new bt,se=null,pe=new Ye(0),xe=0,Le=t.width,Y=t.height,$=1,ne=null,Ie=null,me=new bt(0,0,Le,Y),Pe=new bt(0,0,Le,Y),rt=!1,Oe=new xa,Ve=!1,Qe=!1,De=new Ke,Ee=new V,mt=new bt,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function ft(){return H===null?$:1}let z=n;function Nt(R,O){return t.getContext(R,O)}let nt,D,S,G,J,Z,re,oe,Q,te,ce,Te,fe,le,Re,Fe,Be,B,he,ee,de,ye,ie;try{let R={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:b};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",cn,!1),z===null){let O="webgl2";if(z=Nt(O,R),z===null)throw Nt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ce()}catch(R){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",cn,!1),Ne("WebGLRenderer: "+R.message),R}function Ce(){nt=new Lb(z),nt.init(),de=new wg(z,nt),D=new Tb(z,nt,e,de),S=new _g(z,nt),D.reversedDepthBuffer&&f&&S.buffers.depth.setReversed(!0),P=z.createFramebuffer(),E=z.createFramebuffer(),C=z.createFramebuffer(),G=new zb(z),J=new og,Z=new Mg(z,nt,S,J,D,de,G),re=new Ub(I),oe=new Hf(z),ye=new Ab(z,oe),Q=new Ob(z,oe,G,ye),te=new Hb(z,Q,oe,ye,G),B=new jb(z,D,Z),Re=new Rb(J),ce=new rg(I,re,nt,D,ye,Re),Te=new Tg(I,J),fe=new lg,le=new bg(nt),Be=new Sb(I,re,S,te,m,c),Fe=new vg(I,te,D),ie=new Rg(z,G,D,S),he=new Eb(z,nt,G),ee=new Bb(z,nt,G),G.programs=ce.programs,I.capabilities=D,I.extensions=nt,I.properties=J,I.renderLists=fe,I.shadowMap=Fe,I.state=S,I.info=G}x!==Qt&&(A=new Gb(x,t.width,t.height,o,i,s));let Se=new Jc(I,z);this.xr=Se,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=nt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=nt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(R){R!==void 0&&($=R,this.setSize(Le,Y,!1))},this.getSize=function(R){return R.set(Le,Y)},this.setSize=function(R,O,K=!0){if(Se.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=R,Y=O,t.width=Math.floor(R*$),t.height=Math.floor(O*$),K===!0&&(t.style.width=R+"px",t.style.height=O+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(Le*$,Y*$).floor()},this.setDrawingBufferSize=function(R,O,K){Le=R,Y=O,$=K,t.width=Math.floor(R*K),t.height=Math.floor(O*K),this.setViewport(0,0,R,O)},this.setEffects=function(R){if(x===Qt){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let O=0;O<R.length;O++)if(R[O].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(X)},this.getViewport=function(R){return R.copy(me)},this.setViewport=function(R,O,K,W){R.isVector4?me.set(R.x,R.y,R.z,R.w):me.set(R,O,K,W),S.viewport(X.copy(me).multiplyScalar($).round())},this.getScissor=function(R){return R.copy(Pe)},this.setScissor=function(R,O,K,W){R.isVector4?Pe.set(R.x,R.y,R.z,R.w):Pe.set(R,O,K,W),S.scissor(ae.copy(Pe).multiplyScalar($).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(R){S.setScissorTest(rt=R)},this.setOpaqueSort=function(R){ne=R},this.setTransparentSort=function(R){Ie=R},this.getClearColor=function(R){return R.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,K=!0){let W=0;if(R){let q=!1;if(H!==null){let ge=H.texture.format;q=p.has(ge)}if(q){let ge=H.texture.type,_e=h.has(ge),be=Be.getClearColor(),Me=Be.getClearAlpha(),Ae=be.r,ze=be.g,Ge=be.b;_e?(g[0]=Ae,g[1]=ze,g[2]=Ge,g[3]=Me,z.clearBufferuiv(z.COLOR,0,g)):(M[0]=Ae,M[1]=ze,M[2]=Ge,M[3]=Me,z.clearBufferiv(z.COLOR,0,M))}else W|=z.COLOR_BUFFER_BIT}O&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),F=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",cn,!1),Be.dispose(),fe.dispose(),le.dispose(),J.dispose(),re.dispose(),te.dispose(),ye.dispose(),ie.dispose(),ce.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",ul),Se.removeEventListener("sessionend",pl),ha.stop()};function ct(R){R.preventDefault(),wc("WebGLRenderer: Context Lost."),k=!0}function $e(){wc("WebGLRenderer: Context Restored."),k=!1;let R=G.autoReset,O=Fe.enabled,K=Fe.autoUpdate,W=Fe.needsUpdate,q=Fe.type;Ce(),G.autoReset=R,Fe.enabled=O,Fe.autoUpdate=K,Fe.needsUpdate=W,Fe.type=q}function cn(R){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function yn(R){let O=R.target;O.removeEventListener("dispose",yn),Fd(O)}function Fd(R){Nd(R),J.remove(R)}function Nd(R){let O=J.get(R).programs;O!==void 0&&(O.forEach(function(K){ce.releaseProgram(K)}),R.isShaderMaterial&&ce.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,K,W,q,ge){O===null&&(O=wt);let _e=q.isMesh&&q.matrixWorld.determinantAffine()<0,be=Ld(R,O,K,W,q);S.setMaterial(W,_e);let Me=K.index,Ae=1;if(W.wireframe===!0){if(Me=Q.getWireframeAttribute(K),Me===void 0)return;Ae=2}let ze=K.drawRange,Ge=K.attributes.position,we=ze.start*Ae,et=(ze.start+ze.count)*Ae;ge!==null&&(we=Math.max(we,ge.start*Ae),et=Math.min(et,(ge.start+ge.count)*Ae)),Me!==null?(we=Math.max(we,0),et=Math.min(et,Me.count)):Ge!=null&&(we=Math.max(we,0),et=Math.min(et,Ge.count));let yt=et-we;if(yt<0||yt===1/0)return;ye.setup(q,W,be,K,Me);let ht,st=he;if(Me!==null&&(ht=oe.get(Me),st=ee,st.setIndex(ht)),q.isMesh)W.wireframe===!0?(S.setLineWidth(W.wireframeLinewidth*ft()),st.setMode(z.LINES)):st.setMode(z.TRIANGLES);else if(q.isLine){let Dt=W.linewidth;Dt===void 0&&(Dt=1),S.setLineWidth(Dt*ft()),q.isLineSegments?st.setMode(z.LINES):q.isLineLoop?st.setMode(z.LINE_LOOP):st.setMode(z.LINE_STRIP)}else q.isPoints?st.setMode(z.POINTS):q.isSprite&&st.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))st.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Dt=q._multiDrawStarts,ve=q._multiDrawCounts,jt=q._multiDrawCount,Ze=Me?oe.get(Me).bytesPerElement:1,tn=J.get(W).currentProgram.getUniforms();for(let vn=0;vn<jt;vn++)tn.setValue(z,"_gl_DrawID",vn),st.render(Dt[vn]/Ze,ve[vn])}else if(q.isInstancedMesh)st.renderInstances(we,yt,q.count);else if(K.isInstancedBufferGeometry){let Dt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ve=Math.min(K.instanceCount,Dt);st.renderInstances(we,yt,ve)}else st.render(we,yt)};function fl(R,O,K,W){F!==null&&R.isNodeMaterial&&F.setObject(W,R),Ve===!0&&Re.setState(R,K,!1),R.transparent===!0&&R.side===Zt&&R.forceSinglePass===!1?(R.side=Pt,R.needsUpdate=!0,hs(R,O,W),R.side=ra,R.needsUpdate=!0,hs(R,O,W),R.side=Zt):hs(R,O,W)}this.compile=function(R,O,K=null){K===null&&(K=R),F!==null&&F.renderStart(R,O,K),_=le.get(K),_.init(O),v.push(_),K.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),R!==K&&R.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),_.setupLights(),F!==null&&F.updateLights(_.state.lightsArray),Qe=this.localClippingEnabled,Ve=Re.init(this.clippingPlanes,Qe),Ve===!0&&Re.setGlobalState(this.clippingPlanes,O),F!==null&&Fe.render(_.state.shadowsArray,K,O);let W=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ge=q.material;if(ge)if(Array.isArray(ge))for(let _e=0;_e<ge.length;_e++){let be=ge[_e];fl(be,K,O,q),W.add(be)}else fl(ge,K,O,q),W.add(ge)}),_=v.pop(),F!==null&&F.renderEnd(),W},this.compileAsync=function(R,O,K=null){let W=this.compile(R,O,K);return new Promise(q=>{function ge(){if(W.forEach(function(_e){let Me=J.get(_e).currentProgram;(Me===void 0||Me.isReady())&&W.delete(_e)}),W.size===0){q(R);return}setTimeout(ge,10)}nt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Mo=null;function Dd(R){Mo&&Mo(R)}function ul(){ha.stop()}function pl(){ha.start()}let ha=new nd;ha.setAnimationLoop(Dd),typeof self<"u"&&ha.setContext(self),this.setAnimationLoop=function(R){Mo=R,Se.setAnimationLoop(R),R===null?ha.stop():ha.start()},Se.addEventListener("sessionstart",ul),Se.addEventListener("sessionend",pl),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;F!==null&&F.renderStart(R,O);let K=Se.enabled===!0&&Se.isPresenting===!0,W=A!==null&&(H===null||K)&&A.begin(I,H);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(O),O=Se.getCamera()),R.isScene===!0&&R.onBeforeRender(I,R,O,H),_=le.get(R,v.length),_.init(O),_.state.textureUnits=Z.getTextureUnits(),v.push(_),De.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Oe.setFromProjectionMatrix(De,un,O.reversedDepth),Qe=this.localClippingEnabled,Ve=Re.init(this.clippingPlanes,Qe),w=fe.get(R,T.length),w.init(),T.push(w),Se.enabled===!0&&Se.isPresenting===!0){let _e=I.xr.getDepthSensingMesh();_e!==null&&wo(_e,O,-1/0,I.sortObjects)}wo(R,O,0,I.sortObjects),w.finish(),F!==null&&F.updateLights(_.state.lightsArray),I.sortObjects===!0&&w.sort(ne,Ie),ot=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,ot&&Be.addToRenderList(w,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ve===!0&&Re.beginShadows();let q=_.state.shadowsArray;if(Fe.render(q,R,O),Ve===!0&&Re.endShadows(),(W&&A.hasRenderPass())===!1){let _e=w.opaque,be=w.transmissive;if(_.setupLights(),O.isArrayCamera){let Me=O.cameras;if(be.length>0)for(let Ae=0,ze=Me.length;Ae<ze;Ae++){let Ge=Me[Ae];ml(_e,be,R,Ge)}ot&&Be.render(R);for(let Ae=0,ze=Me.length;Ae<ze;Ae++){let Ge=Me[Ae];bl(w,R,Ge,Ge.viewport)}}else be.length>0&&ml(_e,be,R,O),ot&&Be.render(R),bl(w,R,O)}H!==null&&U===0&&(Z.updateMultisampleRenderTarget(H),Z.updateRenderTargetMipmap(H)),W&&A.end(I),R.isScene===!0&&R.onAfterRender(I,R,O),ye.resetDefaultState(),L=-1,j=null,v.pop(),v.length>0?(_=v[v.length-1],Z.setTextureUnits(_.state.textureUnits),Ve===!0&&Re.setGlobalState(I.clippingPlanes,_.state.camera)):_=null,T.pop(),T.length>0?w=T[T.length-1]:w=null,F!==null&&F.renderEnd()};function wo(R,O,K,W){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLightProbeGrid)_.pushLightProbeGrid(R);else if(R.isLight)_.pushLight(R),R.castShadow&&_.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(Oe)){W&&mt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(De);let _e=te.update(R),be=R.material;be.visible&&w.push(R,_e,be,K,mt.z,null,O)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(Oe))){let _e=te.update(R),be=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),mt.copy(R.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),mt.copy(_e.boundingSphere.center)),mt.applyMatrix4(R.matrixWorld).applyMatrix4(De)),Array.isArray(be)){let Me=_e.groups;for(let Ae=0,ze=Me.length;Ae<ze;Ae++){let Ge=Me[Ae],we=be[Ge.materialIndex];we&&we.visible&&w.push(R,_e,we,K,mt.z,Ge,O)}}else be.visible&&w.push(R,_e,be,K,mt.z,null,O)}}let ge=R.children;for(let _e=0,be=ge.length;_e<be;_e++)wo(ge[_e],O,K,W)}function bl(R,O,K,W){let{opaque:q,transmissive:ge,transparent:_e}=R;_.setupLightsView(K),Ve===!0&&Re.setGlobalState(I.clippingPlanes,K),W&&S.viewport(X.copy(W)),q.length>0&&ls(q,O,K),ge.length>0&&ls(ge,O,K),_e.length>0&&ls(_e,O,K),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function ml(R,O,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[W.id]===void 0){let we=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[W.id]=new It(1,1,{generateMipmaps:!0,type:we?Gt:Qt,minFilter:On,samples:Math.max(4,D.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}let ge=_.state.transmissionRenderTarget[W.id],_e=W.viewport||X;ge.setSize(_e.z*I.transmissionResolutionScale,_e.w*I.transmissionResolutionScale);let be=I.getRenderTarget(),Me=I.getActiveCubeFace(),Ae=I.getActiveMipmapLevel();I.setRenderTarget(ge),I.getClearColor(pe),xe=I.getClearAlpha(),xe<1&&I.setClearColor(16777215,.5),I.clear(),ot&&Be.render(K);let ze=I.toneMapping;I.toneMapping=mn;let Ge=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),_.setupLightsView(W),Ve===!0&&Re.setGlobalState(I.clippingPlanes,W),ls(R,K,W),Z.updateMultisampleRenderTarget(ge),Z.updateRenderTargetMipmap(ge),nt.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let et=0,yt=O.length;et<yt;et++){let ht=O[et],{object:st,geometry:Dt,material:ve,group:jt}=ht;if(ve.side===Zt&&st.layers.test(W.layers)){let Ze=ve.side;ve.side=Pt,ve.needsUpdate=!0,gl(st,K,W,Dt,ve,jt),ve.side=Ze,ve.needsUpdate=!0,we=!0}}we===!0&&(Z.updateMultisampleRenderTarget(ge),Z.updateRenderTargetMipmap(ge))}I.setRenderTarget(be,Me,Ae),I.setClearColor(pe,xe),Ge!==void 0&&(W.viewport=Ge),I.toneMapping=ze}function ls(R,O,K){let W=O.isScene===!0?O.overrideMaterial:null;for(let q=0,ge=R.length;q<ge;q++){let _e=R[q],{object:be,geometry:Me,group:Ae}=_e,ze=_e.material;ze.allowOverride===!0&&W!==null&&(ze=W),be.layers.test(K.layers)&&gl(be,O,K,Me,ze,Ae)}}function gl(R,O,K,W,q,ge){F!==null&&q.isNodeMaterial&&F.setObject(R,q),R.onBeforeRender(I,O,K,W,q,ge),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(I,O,K,W,R,ge),q.transparent===!0&&q.side===Zt&&q.forceSinglePass===!1?(q.side=Pt,q.needsUpdate=!0,I.renderBufferDirect(K,O,W,q,R,ge),q.side=ra,q.needsUpdate=!0,I.renderBufferDirect(K,O,W,q,R,ge),q.side=Zt):I.renderBufferDirect(K,O,W,q,R,ge),R.onAfterRender(I,O,K,W,q,ge)}function hs(R,O,K){O.isScene!==!0&&(O=wt);let W=J.get(R),q=_.state.lights,ge=_.state.shadowsArray,_e=q.state.version,be=ce.getParameters(R,q.state,ge,O,K,_.state.lightProbeGridArray),Me=ce.getProgramCacheKey(be),Ae=W.programs;W.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let ze=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;W.envMap=re.get(R.envMap||W.environment,ze),W.envMapRotation=W.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,Ae===void 0&&(R.addEventListener("dispose",yn),Ae=new Map,W.programs=Ae);let Ge=Ae.get(Me);if(Ge!==void 0){if(W.currentProgram===Ge&&W.lightsStateVersion===_e)return yl(R,be),Ge}else be.uniforms=ce.getUniforms(R),F!==null&&R.isNodeMaterial&&F.build(R,K,be),R.onBeforeCompile(be,I),Ge=ce.acquireProgram(be,Me),Ae.set(Me,Ge),W.uniforms=be.uniforms;let we=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(we.clippingPlanes=Re.uniform),yl(R,be),W.needsLights=Bd(R),W.lightsStateVersion=_e,W.needsLights&&(we.ambientLightColor.value=q.state.ambient,we.lightProbe.value=q.state.probe,we.sunLights.value=q.state.sun,we.sunLightShadows.value=q.state.sunShadow,we.directionalLights.value=q.state.directional,we.directionalLightShadows.value=q.state.directionalShadow,we.spotLights.value=q.state.spot,we.spotLightShadows.value=q.state.spotShadow,we.rectAreaLights.value=q.state.rectArea,we.ltc_1.value=q.state.rectAreaLTC1,we.ltc_2.value=q.state.rectAreaLTC2,we.pointLights.value=q.state.point,we.pointLightShadows.value=q.state.pointShadow,we.hemisphereLights.value=q.state.hemi,we.sunShadowMatrix.value=q.state.sunShadowMatrix,we.sunShadowCascade.value=q.state.sunShadowCascade,we.directionalShadowMatrix.value=q.state.directionalShadowMatrix,we.spotLightMatrix.value=q.state.spotLightMatrix,we.spotLightMap.value=q.state.spotLightMap,we.pointShadowMatrix.value=q.state.pointShadowMatrix),W.lightProbeGrid=_.state.lightProbeGridArray.length>0,W.currentProgram=Ge,W.uniformsList=null,Ge}function xl(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=li.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function yl(R,O){let K=J.get(R);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function Ud(R,O){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;y.setFromMatrixPosition(O.matrixWorld);for(let K=0,W=R.length;K<W;K++){let q=R[K];if(q.texture!==null&&q.boundingBox.containsPoint(y))return q}return null}function Ld(R,O,K,W,q){O.isScene!==!0&&(O=wt),Z.resetTextureUnits();let ge=O.fog,_e=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,be=H===null?I.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Xe.workingColorSpace,Me=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ae=re.get(W.envMap||_e,Me),ze=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ge=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),we=!!K.morphAttributes.position,et=!!K.morphAttributes.normal,yt=!!K.morphAttributes.color,ht=mn;W.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(ht=I.toneMapping);let st=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Dt=st!==void 0?st.length:0,ve=J.get(W),jt=_.state.lights;if(Ve===!0&&(Qe===!0||R!==j)){let lt=R===j&&W.id===L;Re.setState(W,R,lt)}let Ze=!1;W.version===ve.__version?(ve.needsLights&&ve.lightsStateVersion!==jt.state.version||ve.outputColorSpace!==be||q.isBatchedMesh&&ve.batching===!1||!q.isBatchedMesh&&ve.batching===!0||q.isBatchedMesh&&ve.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&ve.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&ve.instancing===!1||!q.isInstancedMesh&&ve.instancing===!0||q.isSkinnedMesh&&ve.skinning===!1||!q.isSkinnedMesh&&ve.skinning===!0||q.isInstancedMesh&&ve.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ve.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ve.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ve.instancingMorph===!1&&q.morphTexture!==null||ve.envMap!==Ae||W.fog===!0&&ve.fog!==ge||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==Re.numPlanes||ve.numIntersection!==Re.numIntersection)||ve.vertexAlphas!==ze||ve.vertexTangents!==Ge||ve.morphTargets!==we||ve.morphNormals!==et||ve.morphColors!==yt||ve.toneMapping!==ht||ve.morphTargetsCount!==Dt||!!ve.lightProbeGrid!=_.state.lightProbeGridArray.length>0)&&(Ze=!0):(Ze=!0,ve.__version=W.version);let tn=ve.currentProgram;Ze===!0&&(tn=hs(W,O,q),F&&W.isNodeMaterial&&F.onUpdateProgram(W,tn,ve));let vn=!1,Gn=!1,Ta=!1,at=tn.getUniforms(),gt=ve.uniforms;if(S.useProgram(tn.program)&&(vn=!0,Gn=!0,Ta=!0),W.id!==L&&(L=W.id,Gn=!0),ve.needsLights){let lt=Ud(_.state.lightProbeGridArray,q);ve.lightProbeGrid!==lt&&(ve.lightProbeGrid=lt,Gn=!0)}if(vn||j!==R){S.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),at.setValue(z,"projectionMatrix",R.projectionMatrix),at.setValue(z,"viewMatrix",R.matrixWorldInverse);let qn=at.map.cameraPosition;qn!==void 0&&qn.setValue(z,Ee.setFromMatrixPosition(R.matrixWorld)),D.logarithmicDepthBuffer&&at.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&at.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),j!==R&&(j=R,Gn=!0,Ta=!0)}if(ve.needsLights&&(jt.state.sunShadowMap.length>0&&at.setValue(z,"sunShadowMap",jt.state.sunShadowMap,Z),jt.state.directionalShadowMap.length>0&&at.setValue(z,"directionalShadowMap",jt.state.directionalShadowMap,Z),jt.state.spotShadowMap.length>0&&at.setValue(z,"spotShadowMap",jt.state.spotShadowMap,Z),jt.state.pointShadowMap.length>0&&at.setValue(z,"pointShadowMap",jt.state.pointShadowMap,Z)),q.isSkinnedMesh){at.setOptional(z,q,"bindMatrix"),at.setOptional(z,q,"bindMatrixInverse");let lt=q.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),at.setValue(z,"boneTexture",lt.boneTexture,Z))}q.isBatchedMesh&&(at.setOptional(z,q,"batchingTexture"),at.setValue(z,"batchingTexture",q._matricesTexture,Z),at.setOptional(z,q,"batchingIdTexture"),at.setValue(z,"batchingIdTexture",q._indirectTexture,Z),at.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&at.setValue(z,"batchingColorTexture",q._colorsTexture,Z));let Wn=K.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&B.update(q,K,tn),(Gn||ve.receiveShadow!==q.receiveShadow)&&(ve.receiveShadow=q.receiveShadow,at.setValue(z,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(gt.envMapIntensity.value=O.environmentIntensity),gt.dfgLUT!==void 0&&(gt.dfgLUT.value=Ig()),Gn){if(at.setValue(z,"toneMappingExposure",I.toneMappingExposure),ve.needsLights&&Od(gt,Ta),ge&&W.fog===!0&&Te.refreshFogUniforms(gt,ge),Te.refreshMaterialUniforms(gt,W,$,Y,_.state.transmissionRenderTarget[R.id]),ve.needsLights&&ve.lightProbeGrid){let lt=ve.lightProbeGrid;gt.probesSH.value=lt.texture,gt.probesMin.value.copy(lt.boundingBox.min),gt.probesMax.value.copy(lt.boundingBox.max),gt.probesResolution.value.copy(lt.resolution)}li.upload(z,xl(ve),gt,Z)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(li.upload(z,xl(ve),gt,Z),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&at.setValue(z,"center",q.center),at.setValue(z,"modelViewMatrix",q.modelViewMatrix),at.setValue(z,"normalMatrix",q.normalMatrix),at.setValue(z,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let lt=W.uniformsGroups;for(let qn=0,Ra=lt.length;qn<Ra;qn++){let _l=lt[qn];ie.update(_l,tn),ie.bind(_l,tn)}}return tn}function Od(R,O){R.ambientLightColor.needsUpdate=O,R.lightProbe.needsUpdate=O,R.sunLights.needsUpdate=O,R.sunLightShadows.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function Bd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(R,O,K){let W=J.get(R);W.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),J.get(R.texture).__webglTexture=O,J.get(R.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){let K=J.get(R);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,K=0){H=R,N=O,U=K;let W=null,q=!1,ge=!1;if(R){let be=J.get(R);if(be.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(z.FRAMEBUFFER,be.__webglFramebuffer),X.copy(R.viewport),ae.copy(R.scissor),se=R.scissorTest,S.viewport(X),S.scissor(ae),S.setScissorTest(se),L=-1;return}else if(be.__webglFramebuffer===void 0)Z.setupRenderTarget(R);else if(be.__hasExternalTextures)Z.rebindTextures(R,J.get(R.texture).__webglTexture,J.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ze=R.depthTexture;if(be.__boundDepthTexture!==ze){if(ze!==null&&J.has(ze)&&(R.width!==ze.image.width||R.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(R)}}let Me=R.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ge=!0);let Ae=J.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ae[O])?W=Ae[O][K]:W=Ae[O],q=!0):R.samples>0&&Z.useMultisampledRTT(R)===!1?W=J.get(R).__webglMultisampledFramebuffer:Array.isArray(Ae)?W=Ae[K]:W=Ae,X.copy(R.viewport),ae.copy(R.scissor),se=R.scissorTest}else X.copy(me).multiplyScalar($).floor(),ae.copy(Pe).multiplyScalar($).floor(),se=rt;if(K!==0&&(W=P),S.bindFramebuffer(z.FRAMEBUFFER,W)&&S.drawBuffers(R,W),S.viewport(X),S.scissor(ae),S.setScissorTest(se),q){let be=J.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,be.__webglTexture,K)}else if(ge){let be=O;for(let Me=0;Me<R.textures.length;Me++){let Ae=J.get(R.textures[Me]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Me,Ae.__webglTexture,K,be)}}else if(R!==null&&K!==0){let be=J.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,be.__webglTexture,K)}L=-1};function vl(R){let O=J.get(R);return(O.__readFormat!==R.format||O.__readType!==R.type)&&(O.__readFormat=R.format,O.__readType=R.type,O.__formatReadable=D.textureFormatReadable(R.format),O.__typeReadable=D.textureTypeReadable(R.type)),O}this.readRenderTargetPixels=function(R,O,K,W,q,ge,_e,be=0){if(!(R&&R.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=J.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(Me=Me[_e]),Me){S.bindFramebuffer(z.FRAMEBUFFER,Me);try{let Ae=R.textures[be],ze=Ae.format,Ge=Ae.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be);let we=vl(Ae);if(we.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-W&&K>=0&&K<=R.height-q&&z.readPixels(O,K,W,q,de.convert(ze),de.convert(Ge),ge)}finally{let Ae=H!==null?J.get(H).__webglFramebuffer:null;S.bindFramebuffer(z.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(R,O,K,W,q,ge,_e,be=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=J.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(Me=Me[_e]),Me)if(O>=0&&O<=R.width-W&&K>=0&&K<=R.height-q){S.bindFramebuffer(z.FRAMEBUFFER,Me);let Ae=R.textures[be],ze=Ae.format,Ge=Ae.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be);let we=vl(Ae);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,et),z.bufferData(z.PIXEL_PACK_BUFFER,ge.byteLength,z.STREAM_READ),z.readPixels(O,K,W,q,de.convert(ze),de.convert(Ge),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let yt=H!==null?J.get(H).__webglFramebuffer:null;S.bindFramebuffer(z.FRAMEBUFFER,yt);let ht=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Ch(z,ht,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,et),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ge),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(et),z.deleteSync(ht),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,K=0){let W=Math.pow(2,-K),q=Math.floor(R.image.width*W),ge=Math.floor(R.image.height*W),_e=O!==null?O.x:0,be=O!==null?O.y:0;Z.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,K,0,0,_e,be,q,ge),S.unbindTexture()},this.copyTextureToTexture=function(R,O,K=null,W=null,q=0,ge=0){let _e,be,Me,Ae,ze,Ge,we,et,yt,ht=R.isCompressedTexture?R.mipmaps[ge]:R.image;if(K!==null)_e=K.max.x-K.min.x,be=K.max.y-K.min.y,Me=K.isBox3?K.max.z-K.min.z:1,Ae=K.min.x,ze=K.min.y,Ge=K.isBox3?K.min.z:0;else{let gt=Math.pow(2,-q);_e=Math.floor(ht.width*gt),be=Math.floor(ht.height*gt),R.isDataArrayTexture?Me=ht.depth:R.isData3DTexture?Me=Math.floor(ht.depth*gt):Me=1,Ae=0,ze=0,Ge=0}W!==null?(we=W.x,et=W.y,yt=W.z):(we=0,et=0,yt=0);let st=de.convert(O.format),Dt=de.convert(O.type),ve;O.isData3DTexture?(Z.setTexture3D(O,0),ve=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Z.setTexture2DArray(O,0),ve=z.TEXTURE_2D_ARRAY):(Z.setTexture2D(O,0),ve=z.TEXTURE_2D),S.activeTexture(z.TEXTURE0),S.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),S.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),S.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let jt=S.getParameter(z.UNPACK_ROW_LENGTH),Ze=S.getParameter(z.UNPACK_IMAGE_HEIGHT),tn=S.getParameter(z.UNPACK_SKIP_PIXELS),vn=S.getParameter(z.UNPACK_SKIP_ROWS),Gn=S.getParameter(z.UNPACK_SKIP_IMAGES);S.pixelStorei(z.UNPACK_ROW_LENGTH,ht.width),S.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ht.height),S.pixelStorei(z.UNPACK_SKIP_PIXELS,Ae),S.pixelStorei(z.UNPACK_SKIP_ROWS,ze),S.pixelStorei(z.UNPACK_SKIP_IMAGES,Ge);let Ta=R.isDataArrayTexture||R.isData3DTexture,at=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){let gt=J.get(R),Wn=J.get(O),lt=J.get(gt.__renderTarget),qn=J.get(Wn.__renderTarget);S.bindFramebuffer(z.READ_FRAMEBUFFER,lt.__webglFramebuffer),S.bindFramebuffer(z.DRAW_FRAMEBUFFER,qn.__webglFramebuffer);for(let Ra=0;Ra<Me;Ra++)Ta&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,J.get(R).__webglTexture,q,Ge+Ra),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,J.get(O).__webglTexture,ge,yt+Ra)),z.blitFramebuffer(Ae,ze,_e,be,we,et,_e,be,z.DEPTH_BUFFER_BIT,z.NEAREST);S.bindFramebuffer(z.READ_FRAMEBUFFER,null),S.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||J.has(R)){let gt=J.get(R),Wn=J.get(O);S.bindFramebuffer(z.READ_FRAMEBUFFER,E),S.bindFramebuffer(z.DRAW_FRAMEBUFFER,C);for(let lt=0;lt<Me;lt++)Ta?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,gt.__webglTexture,q,Ge+lt):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,gt.__webglTexture,q),at?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wn.__webglTexture,ge,yt+lt):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Wn.__webglTexture,ge),q!==0?z.blitFramebuffer(Ae,ze,_e,be,we,et,_e,be,z.COLOR_BUFFER_BIT,z.NEAREST):at?z.copyTexSubImage3D(ve,ge,we,et,yt+lt,Ae,ze,_e,be):z.copyTexSubImage2D(ve,ge,we,et,Ae,ze,_e,be);S.bindFramebuffer(z.READ_FRAMEBUFFER,null),S.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else at?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(ve,ge,we,et,yt,_e,be,Me,st,Dt,ht.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(ve,ge,we,et,yt,_e,be,Me,st,ht.data):z.texSubImage3D(ve,ge,we,et,yt,_e,be,Me,st,Dt,ht):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ge,we,et,_e,be,st,Dt,ht.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ge,we,et,ht.width,ht.height,st,ht.data):z.texSubImage2D(z.TEXTURE_2D,ge,we,et,_e,be,st,Dt,ht);S.pixelStorei(z.UNPACK_ROW_LENGTH,jt),S.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ze),S.pixelStorei(z.UNPACK_SKIP_PIXELS,tn),S.pixelStorei(z.UNPACK_SKIP_ROWS,vn),S.pixelStorei(z.UNPACK_SKIP_IMAGES,Gn),ge===0&&O.generateMipmaps&&z.generateMipmap(ve),S.unbindTexture()},this.initRenderTarget=function(R){J.get(R).__webglFramebuffer===void 0&&Z.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Z.setTextureCube(R,0):R.isData3DTexture?Z.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Z.setTexture2DArray(R,0):Z.setTexture2D(R,0),S.unbindTexture()},this.resetState=function(){N=0,U=0,H=null,S.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};var zv=(function(){var a="b9H79Tebbbe9ok9Geueu9Geub9Gbb9Gruuuuuuueu9Gvuuuuueu9Gduueu9Gluuuueu9Gvuuuuub9Gouuuuuub9Gluuuub9GiuuueuiE8AdilveoveovrrwrrrDDoDrbqqbelve9Weiiviebeoweuecj:Gdkr:PlCo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9mW4W2be8A9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWVbd8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9c9V919U9KbiE9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949wWV79P9V9UblY9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWVbv8E9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWV9c9V919U9Kbo8A9TW79O9V9Wt9FW9U9J9V9KW69U9KW949wWV79P9V9UbrE9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JWbwa9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JW9c9V919U9KbDL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9p9JtbqK9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9r919HtbkL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVT949WbxY9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVJ9V29VVbmE9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OWbza9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OW9ttV9P9WbHa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbOK9TW79O9V9Wt9F79W9Ht9P9H29t9VVt9sW9T9H9WbAl79IV9RbXDwebcekdKYq:8f8Adbk;wadhud9:8Jjjjjbc;qw9Rgr8KjjjjbcbhwdnaeTmbabcbyd;i:I:cjbaoaocb9iEgDc:GeV86bbarc;adfcbcjdz:xjjjb8AdnaiTmbarc;adfadalz:wjjjb8Akarc;abfalfcbcbcjdal9RalcFe0Ez:xjjjb8Aarc;abfarc;adfalz:wjjjb8Aar9cb83iUar9cb83i8War9cb83iyar9cb83iaar9cb83iKar9cb83izar9cb83iwar9cb83ibcj;abal9Uc;WFbGcjdalca0Ehqdnaicd6mbavcd9imbaDTmbadcefhkaqci2gxal2hmarc;alfclfhParc;qlfceVhsarc;qofclVhzcbhHincdhOcbhAdnavci6mbar9cb83i;Ooar9cb83i;Goar9cb83i;yoar9cb83i;qoadaHfgoybbhCcbhXincbhwcbhQdninaoalfhLaoybbgKaC7aQVhQawcP0meaLhoaKhCawcefgwaXfai6mbkkcbhCarc;qofhwincwhYcwh8AdnaQaC93gocFeGgEcs0mbclh8AaEci0mbcdcbaEEh8Akdnaocw4cFeGgEcs0mbclhYaEci0mbcdcbaEEhYkaYa8AfhEawydbh3cwhYcwh8Adnaocz4cFeGg5cs0mbclh8Aa5ci0mbcdcba5Eh8AkaEa3fhEdnaocFFFFb0mbclhYaocFFF8F0mbcbcdaocjjjw6EhYkawaEa8AfaYfBdbawclfhwaCcefgCcw9hmbkaLhoaKhCaXczfgXai6mbkcbhocehwazhQinawaoaQydbarc;qofaocdtfydb6EhoaQclfhQawcefgwcw9hmbkaoclthAcihOkcbhEarc;qlfcbcjdz:xjjjb8AarcbBd;ilar9cb83i;aladh8Eaqh8Fakh3inarc;qlfadaEaEcb9h9Ral2falz:wjjjb8Aaia8Faia8F6EhadnaqaiaE9RaEaqfai6EgKcsfc9WGgoaK9nmbarc;qofaKfcbaoaK9Rz:xjjjb8AkadaEal2fhhcbhginagaAVcl4hXarc;alfagcdtfh8JaHh8Kcbh8Lina8LaHfhwdndndndndndndnagPlbedibkaKTmvahawfhoarc;qlfawfRbbhQarc;qofhwaahCinawaoRbbgYaQ9RgQcetaQcKtc8F91786bbawcefhwaoalfhoaYhQaEaCcufgC9hmbxvkkaKTmla8Kc9:Ghoa8LcitcwGh8Aarc;qlfawceVfRbbcwtarc;qlfawc9:GfRbbVhQarc;qofhwaahCinawa3aofRbbcwta8EaofRbbVgYaQ9RgQcetaQcztc8F917cFFiGa8A486bbaoalfhoawcefhwaYhQaEaCcufgC9hmbxlkkasa8Kc98GgQfhoa3aQfhYarc;qlfawc98GgQfRbbhCcwhwinaoRbbawtaCVhCaocefhoawcwfgwca9hmbxdkkaKTmdxekaKTmea8Lcith5ahaQfh8AcbhLina8ARbbhQcwhoaYhwinawRbbaotaQVhQawcefhwaocwfgoca9hmbkarc;qofaLfaQaC7aX93a5486bbaYalfhYa8Aalfh8AaQhCaLcefgLaK9hmbkka8Jydbh8AcbhLarc;qofhoincdhQcbhwinaQaoawfRbbcb9hfhQawcefgwcz9hmbkclhCcbhwinaCaoawfRbbcd0fhCawcefgwcz9hmbkcwhYcbhwinaYaoawfRbbcP0fhYawcefgwcz9hmbkaQaCaQaC6EgwaYawaY6Egwczawcz6Ea8Afh8AaoczfhoaLczfgLaK6mbka8Ja8ABdbka8Kcefh8Ka8Lcefg8Lcl9hmbkagcefggaO9hmbka8Eamfh8Ea8Faxfh8Fa3amfh3aEaxfgEai6mbkcbhocehwaPhQinawaoaQydbarc;alfaocdtfydb6EhoaQclfhQaOawcefgw9hmbkaraHcd4faAcdVaoaocdSE86bbaHclfgHal6mbkkabaefhgabcefhoalcd4g8McbaDEhkadcefh8Narc;abfceVhecbhmdndninaiam9nmearc;qofcbcjdz:xjjjb8Aagao9Rak6mdadamal2gwfhxcbhHa8Nawfhzaocbakz:xjjjbg8Fakfh3aqaiam9Ramaqfai6Egscsfgocl4cifcd4hOaoc9WGg8JThPindndndndndndndndndndnaDTmbaraHcd4fRbbgQciGPlbedlbkasTmdaxaHfhoarc;abfaHfRbbhQarc;qofhwashCinawaoRbbgYaQ9RgQcetaQcKtc8F91786bbawcefhwaoalfhoaYhQaCcufgCmbxikkasTmiaHcitcwGh8Aarc;abfaHceVfRbbcwtarc;abfaHc9:GgofRbbVhQaxaofhoarc;qofhwashCinawao8VbbgYaQ9RgQcetaQcztc8F917cFFiGa8A486bbawcefhwaoalfhoaYhQaCcufgCmbxikkaeaHc98Gg8Afhoaza8AfhYarc;abfa8AfRbbhCcwhwinaoRbbawtaCVhCaocefhoawcwfgwca9hmbkasTmdaQcl4hKaHcitcKGhEaxa8Afh8AcbhLina8ARbbhQcwhoaYhwinawRbbaotaQVhQawcefhwaocwfgoca9hmbkarc;qofaLfaQaC7aK93aE486bbaYalfhYa8Aalfh8AaQhCaLcefgLas9hmbkkaDmbcbhoxlka8JTmbcbhodninarc;qofaofgwcwf8Pibaw8Pib:e9qTmeaoczfgoa8J9pmdxbkkdnavmbcehoxikcbh8AaOhLaOhKinarc;qofa8Afgocwf8Pibhyao8Pibh8PcdhQcbhwinaQaoawfRbbcb9hfhQawcefgwcz9hmbkclhCcbhwinaCaoawfRbbcd0fhCawcefgwcz9hmbkcwhYcbhwinaYaoawfRbbcP0fhYawcefgwcz9hmbkaQaCaQaC6EgoaYaoaY6Egoczaocz6EaKfhKaocucbaya8P:e9cb9sEgwaoaw6EaLfhLa8Aczfg8Aa8J9pmdxbkka8FaHcd4fgoaoRbbcdaHcetcoGtV86bbxikdnaLas6mbaKas6mba8FaHcd4fgoaoRbbciaHcetcoGtV86bbaga39Ras6mra3arc;qofasz:wjjjbasfh3xikaLaK9phoka8FaHcd4fgwawRbbaoaHcetcoGtV86bbkaga39RaO6mla3cbaOz:xjjjbgaaOfhKdndna8JmbaPhoxekdnagaK9RcK9pmbaPhoxekaocdtc:q:G:cjbfcj:G:cjbaDEg3ydxghcetc;:FFFeGhAcuhEcuahtcu7cFeGh8Ecbh8Karc;qofhQinarc;qofa8KfhXczh8AdndndnahPDbeeeeeeedekcucbaXcwf8PibaX8Pib:e9cb9sEh8AxekcbhoaAh8Aina8Aa8EaQaofRbb9nfh8Aaocefgocz9hmbkkcih5cbhYinczhwdndndna3aYcdtfydbgLPDbeeeeeeedekcucbaXcwf8PibaX8Pib:e9cb9sEhwxekaLcetc;:FFFeGhwcuaLtcu7cFeGhCcbhoinawaCaQaofRbb9nfhwaocefgocz9hmbkkdndnawa8A6mbaLaE9hmeawa8A9hmea3a5cdtfydbcwSmekaYh5awh8AkaYcefgYci9hmbkaaa8Kco4fgoaoRbba5a8Kci4coGtV86bbdndndna3a5cdtfydbgEPDdbbbbbbbebkdncwaE9Tg5TmbcuaEtcu7hwdndnaEceSmbcbh8LaQhXinaXhoa5hYcbhCinaoRbbg8AawcFeGgLa8AaL6EaCaEtVhCaocefhoaYcufgYmbkaKaC86bbaXa5fhXaKcefhKa8La5fg8Lcz6mbxdkkcbh8LaQhXinaXhoa5hYcbhCinaoRbbg8AawcFeGgLa8AaL6EaCcetVhCaocefhoaYcufgYmbkaKaC:T9cFe:d9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:9ca188bbaXa5fhXaKcefhKa8La5fg8Lcz6mbkkcbhoinaKaQaofRbbgC86bbaKaCawcFeG9pfhKaocefgocz9hmbxikkdnaEceSmbinaKcb86bbaKcefhKxbkkinaKcb86bbaKcefhKxbkkaKaX8Pbw83bwaKaX8Pbb83bbaKczfhKka8Kczfg8Ka8J9pgomeaQczfhQagaK9RcK9pmbkkaoTmlaKh3aKTmlkaHcefgHal9hmbkarc;abfaxascufal2falz:wjjjb8Aasamfhma3hoa3mbkcbhwxdkdnagao9RakalfgwcKcaaDEgQawaQ0EgC9pmbcbhwxdkdnawaQ9pmbaocbaCaw9Rgwz:xjjjbawfhokaoarc;adfalz:wjjjbalfhodnaDTmbaoara8Mz:wjjjba8Mfhokaoab9Rhwxekcbhwkarc;qwf8Kjjjjbawk5babaeadaialcdcbyd;i:I:cjbz:bjjjbk9reduaecd4gdaefgicaaica0Eabcj;abae9Uc;WFbGcjdaeca0Egifcufai9Uae2aiadfaicl4cifcd4f2fcefkmbcbabBd;i:I:cjbk;HPeLu8Jjjjjbc;ae9Rgl8Kjjjjbcbhvdnaeaici9UgocHf6mbabcbyd;m:I:cjbgrc;GeV86bbalc;abfcFecjez:xjjjb8Aal9cu83iUal9cu83i8Wal9cu83iyal9cu83iaal9cu83iKal9cu83izal9cu83iwal9cu83ibabaefc9WfhwabcefgDaofhednaiTmbcmcsarcb9kgqEhkcbhxcbhmcbhPcbhscbhzindnaeaw9nmbcbhvxikazcufhvadaPcdtfgHydbhOaHcwfydbhAaHclfydbhCcbhXdndndninalc;abfavcsGcitfgoydlhQdndndnaoydbgoaO9hmbaQaCSmekdnaoaC9hmbaQaA9hmbaXcefhXxekaoaA9hmeaQaO9hmeaXcdfhXkaXc870mdascufhvaHaXcdtgAcxGgoyd:4:G:cjbcdtfydbhQaHaoyd:0:G:cjbcdtfydbhCaHaoyd:W:G:cjbcdtfydbhOcbhodnindnalavcsGcdtfydbaQ9hmbaohXxdkcuhXavcufhvaocefgocz9hmbkkaxaQaxSgvaXce9iaXak9oVgoGfhxdndndncbcsavEaXaoEgvcs9hmbarce9imbaQaQamaQcefamSgvEgmcefSmecmcsavEhvkaDavaAc;WeGV86bbavcs9hmeaQam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaQhmxvkcPhvaDaAcPV86bbaQhmkavTmiavak9omicdhocehXazhAxlkavcufhvaXclfgXc;ab9hmbkkdnaHcecdcbaAaxSEaCaxSEcdtgvyd:W:G:cjbcdtfydbgOTaHavyd:0:G:cjbcdtfydbgCceSGaHavyd:4:G:cjbcdtfydbgQcdSGaxcb9hGaqGgLce9hmbal9cu83iUal9cu83i8Wal9cu83iyal9cu83iaal9cu83iKal9cu83izal9cu83iwal9cu83ibcbhxkcbhXascufgvhodnindnalaocsGcdtfydbaC9hmbaXhAxdkcuhAaocufhoaXcefgXcz9hmbkkcbhodnindnalavcsGcdtfydbaQ9hmbaohXxdkcuhXavcufhvaocefgocz9hmbkkaxaOaxSgKfhHdndnaAcm0mbaAcefhAxekcbcsaCaHSgvEhAaHavfhHkdndnaXcm0mbaXcefhXxekcbcsaQaHSgvEhXaHavfhHkc9:cuaKEhYcbhvaXaAcltVg8AcFeGhodndndninavc;q:G:cjbfRbbaoSmeavcefgvcz9hmbxdkkaLaOax9havcm0VVmbaDavc;WeV86bbxekaDaY86bbaea8A86bbaecefhekdnaKmbaOam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaOhmkdnaAcs9hmbaCam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaChmkdnaXcs9hmbaQam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaQhmkalascdtfaOBdbascefcsGhvdndnaAPzbeeeeeeeeeeeeeebekalavcdtfaCBdbascdfcsGhvkdndnaXPzbeeeeeeeeeeeeeebekalavcdtfaQBdbavcefcsGhvkcihoalc;abfazcitfgXaOBdlaXaCBdbazcefcsGhAcdhXavhsaHhxxekcdhoalascdtfaQBdbcehXascefcsGhsazhAkalc;abfaAcitfgvaCBdlavaQBdbalc;abfazaXfcsGcitfgvaQBdlavaOBdbaDcefhDazaofcsGhzaPcifgPai6mbkkdnaeaw9nmbcbhvxekcbhvinaeavfavc;q:G:cjbfRbb86bbavcefgvcz9hmbkaeab9Ravfhvkalc;aef8KjjjjbavkZeeucbhddninadcefgdc8F0meaeceadt0mbkkadcrfcFeGcr9Uci2cdfabci9U2cHfkmbcbabBd;m:I:cjbk:zderu8Jjjjjbcz9Rhlcbhvdnaeaicvf6mbabcbRb;m:I:cjbc;qeV86bbal9cb83iwabcefhvabaefc98fhodnaiTmbcbhecbhrcbhwindnavao6mbcbskadawcdtfydbgDalcwfaraDae9Rgeaec8F91ge7ae9Rc507grcdtfgqydb9Rgec8E91c9:Gaecdt7arVheinavcbcjeaecje6EaecFbGV86bbavcefhvaecr4gembkaqaDBdbaDheawcefgwai9hmbkkdnavao9nmbcbskavcbBbbavab9RclfhvkavkBeeucbhddninadcefgdc8F0meaeceadt0mbkkabadcwfcFeGcr9U2cvfk:dvli99dui99ludnaeTmbcuadcetcuftcu7:Zhvdndncuaicuftcu7:ZgoJbbbZMgr:lJbbb9p9DTmbar:Ohwxekcjjjj94hwkcbhicbhDinalclfIdbgrJbbbbJbbjZalIdbgq:lar:lMalcwfIdbgk:lMgr:varJbbbb9BEgrNhxaqarNhralcxfIdbhqdndnakJbbbb9GTmbaxhkxekJbbjZar:l:tgkak:maxJbbbb9GEhkJbbjZax:l:tgxax:marJbbbb9GEhrkdndnaqJbbj:;aqJbbj:;9GEgxJbbjZaxJbbjZ9FEavNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohmxekcjjjj94hmkdndnakJbbj:;akJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;akJbbbb9GEMgq:lJbbb9p9DTmbaq:OhPxekcjjjj94hPkdndnarJbbj:;arJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;arJbbbb9GEMgr:lJbbb9p9DTmbar:Ohsxekcjjjj94hskdndnadcl9hmbabaDfgzas86bbazcifam86bbazcdfaw86bbazcefaP86bbxekabaifgzas87ebazcofam87ebazclfaw87ebazcdfaP87ebkaicwfhiaDclfhDalczfhlaecufgembkkk;hlld99eud99eudnaeTmbdndncuaicuftcu7:ZgvJbbbZMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikaic;8FiGhrinabcofcicdalclfIdb:lalIdb:l9EgialcwfIdb:lalaicdtfIdb:l9EEgialcxfIdb:lalaicdtfIdb:l9EEgiarV87ebdndnJbbj:;JbbjZalaicdtfIdbJbbbb9DEgoalaicd7cdtfIdbJ;Zl:1ZNNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabcdfaq87ebdndnalaicefciGcdtfIdbJ;Zl:1ZNaoNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabaq87ebdndnaoalaicufciGcdtfIdbJ;Zl:1ZNNgoJbbj:;aoJbbj:;9GEgwJbbjZawJbbjZ9FEavNJbbbZJbbb:;aoJbbbb9GEMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikabclfai87ebabcwfhbalczfhlaecufgembkkk;Pviwue99eu8Jjjjjbcjd9Rgo8Kjjjjbadcd4hrdndndnavcd9hmbarTmbaohdarhwinadc:CuBdbadclfhdawcufgwmbkaeTmdarcdthDalhqcbhkinaohdaqhwarhxinadadydbgmcbawIdbgP:8cL4cFeGc:cufaPJbbbb9BEgsamas9kEBdbawclfhwadclfhdaxcufgxmbkaqaDfhqakcefgkae9hmbxdkkaeTmekarcdthqavce9hhDcbhkindndndnaDmbarTmdc:CuhwalhdarhxinawcbadIdbgP:8cL4cFeGc:cufaPJbbbb9BEgmawam9kEhwadclfhdaxcufgxmbxdkkdndndndnavPleddbdkarTmlaohdalhwarhxinadcbcbawIdbgP:8cL4cFeGgmc:cufgsasam0EaPJbbbb9BEBdbadclfhdawclfhwaxcufgxmbxikkarTmicbhdarhwinaoadfcbaladfIdbgP:8cL4cFeGgxc8Aaxc8A0Ec:cufaPJbbbb9BEBdbadclfhdawcufgwmbxdkkarTmdkc:CuhwkcbhdarhminawhxdnavceSmbaoadfydbhxkdndnaladfIdbgPcjjj;8iaxai9RcefgxcLt9R::NJbbbZJbbb:;aPJbbbb9GEMgP:lJbbb9p9DTmbaP:Ohsxekcjjjj94hskabadfascFFFrGaxcKtVBdbadclfhdamcufgmmbkkabaqfhbalaqfhlakcefgkae9hmbkkaocjdf8Kjjjjbk:Olveue99iue99iudnaeTmbceaicufthvcuaitcu7:Zhocbhradcl9hhwcbhDindndnalcwfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohixekcjjjj94hikdndnalIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkadai9Rcd9TgkaifhidndnalclfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkadai9Rcd9ThddndnalcxfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohxxekcjjjj94hxkadaifhiaxce91avVhxdndnawmbabaDfgmai86bbamcifax86bbamcdfad86bbamcefak86bbxekabarfgmai87ebamcofax87ebamclfad87ebamcdfak87ebkarcwfhraDclfhDalczfhlaecufgembkkk;mqdQui998Jjjjjbc:qd9Rgv8Kjjjjbavc:Sefcbc;Kbz:xjjjb8AdnadTmbaiTmbdndnabaeSmbaehoxekavcuadcdtgradcFFFFi0Ecbyd;q:I:cjbHjjjjbbgoBd:SeavceBd:mdaoaearz:wjjjb8AkavcbBd:Oeav9cb83i:Geavc:Gefaoadaiavc:Sefz:pjjjbavyd:Gehwadci9UgDcbyd;q:I:cjbHjjjjbbheavc:Sefavyd:mdgqcdtfaeBdbavaqcefgrBd:mdaecbaDz:xjjjbhkavc:SefarcdtfcuaicdtaicFFFFi0Ecbyd;q:I:cjbHjjjjbbgxBdbavaqcdfgmBd:mdalc;ebfhPawheaxhrinaralIdbaPaeydbgscwascw6EcdtfIdbMUdbaeclfhearclfhraicufgimbkavc:SefamcdtfcuaDcdtadcFFFF970Ecbyd;q:I:cjbHjjjjbbgmBdbdnadci6mbaoheamhraDhiinaraxaeydbcdtfIdbaxaeclfydbcdtfIdbMaxaecwfydbcdtfIdbMUdbaecxfhearclfhraicufgimbkkaqcifhzalc;ebfhHavc;qbfhOavheavyd:KehAavyd:OehCcbhscbhrcbhXcehQinaehLaoarcx2fgKydbhPaKclfydbhdabaXcx2fgecwfaKcwfydbgYBdbaeclfadBdbaeaPBdbakarfce86bbaOaYBdwaOadBdlaOaPBdbamarcdtfcbBdbcih8AdnasTmbaLhiinaOa8AcdtfaiydbgeBdba8AaeaY9haeaP9haead9hGGfh8AaiclfhiascufgsmbkkaXcefhXcbhsinaCaAaKascdtfydbcdtgifydbcdtfgYheawaifgdydbgPhidnaPTmbdninaeydbarSmeaeclfheaicufgiTmdxbkkaeaYaPcdtfc98fydbBdbadadydbcufBdbkascefgsci9hmbkdndndna8ATmbcuhrJbbbbhEcbhdavyd:KehYavyd:OehKindnawaOadcdtfydbcdtgsfydbgeTmbaxasfgiIdbh3aialcuadadcs0EcdtfclfIdbaHaecwaecw6EcdtfIdbMg5Udba5a3:th5aecdthiaKaYasfydbcdtfheinamaeydbgscdtfgPa5aPIdbMg3Udba3aEaEa39DgPEhEasaraPEhraeclfheaic98fgimbkkadcefgda8A9hmbkarcu9hmekaQaD9pmeindnakaQfRbbmbaQhrxdkaDaQcefgQ9hmbxdkka8Acza8Acz6EhsaOheaLhOarcu9hmekkazTmbaqcdtavc:Seffcwfheinaeydbcbyd;u:I:cjbH:bjjjbbaec98fheazcufgzmbkkavc:qdf8Kjjjjbk:0leoucuaicdtgvaicFFFFi0Egocbyd;q:I:cjbHjjjjbbhralalyd9GgwcdtfarBdbalawcefBd9GabarBdbaocbyd;q:I:cjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdlcuadcdtadcFFFFi0Ecbyd;q:I:cjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdwabydbcbavz:xjjjb8AabydbhraehladhvinaralydbcdtfgoaoydbcefBdbalclfhlavcufgvmbkcbhvabydlglhoarhwaihDinaoavBdbaoclfhoawydbavfhvawclfhwaDcufgDmbkadci9Uhqdnadcd9nmbabydwhocbhvinaecwfydbhwaeclfydbhDalaeydbcdtfgbabydbgbcefBdbaoabcdtfavBdbalaDcdtfgDaDydbgDcefBdbaoaDcdtfavBdbalawcdtfgwawydbgwcefBdbaoawcdtfavBdbaecxfheaqavcefgv9hmbkkinalalydbarydb9RBdbarclfhralclfhlaicufgimbkkQbabaeadaic;G:G:cjbz:ojjjbkQbabaeadaic;i:H:cjbz:ojjjbk9DeeuabcFeaicdtz:xjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk:3vioud9:du8Jjjjjbc;Wa9Rgl8Kjjjjbcbhvalcxfcbc;Kbz:xjjjb8AalcuadcitgoadcFFFFe0Ecbyd;q:I:cjbHjjjjbbgrBdxalceBd2araeadaicezNjjjbalcuaoadcjjjjoGEcbyd;q:I:cjbHjjjjbbgwBdzadcdthednadTmbabhiinaiavBdbaiclfhiadavcefgv9hmbkkawaefhDalabBdwalawBdl9cbhqindnadTmbaq9cq9:hkarhvaDhiadheinaiav8Pibak1:NcFrG87ebavcwfhvaicdfhiaecufgembkkalclfaq:NceGcdtfydbhxalclfaq9ce98gq:NceGcdtfydbhmalc;Wbfcbcjaz:xjjjb8AaDhvadhidnadTmbinalc;Wbfav8VebcdtfgeaeydbcefBdbavcdfhvaicufgimbkkcbhvcbhiinalc;WbfavfgeydbhoaeaiBdbaoaifhiavclfgvcja9hmbkadhvdndnadTmbinalc;WbfaDamydbgicetf8VebcdtfgeaeydbgecefBdbaxaecdtfaiBdbamclfhmavcufgvmbkaq9cv9smdcbhvinabawydbcdtfavBdbawclfhwadavcefgv9hmbxdkkaq9cv9smekkcwhvcbhiinalcxfavfc98fydbcbyd;u:I:cjbH:bjjjbbaiceGheclhvcehiaeTmbkalc;Waf8Kjjjjbk:Awliuo99iud9:cbhv8Jjjjjbca9Rgocbyd:4:I:cjbBdKaocb8Pd:W:I:cjb83izaocbyd;e:I:cjbBdwaocb8Pd:8:I:cjb83ibaicd4hrdndnadmbJFFuFhwJFFuuhDJFFuuhqJFFuFhkJFFuuhxJFFuFhmxekarcdthPaehsincbhiinaoczfaifgzasaifIdbgwazIdbgDaDaw9EEUdbaoaifgzawazIdbgDaDaw9DEUdbaiclfgicx9hmbkasaPfhsavcefgvad9hmbkaoIdKhDaoIdwhwaoIdChqaoIdlhkaoIdzhxaoIdbhmkdnadTmbJbbbbJbFu9hJbbbbamax:tgmamJbbbb9DEgmakaq:tgkakam9DEgkawaD:tgwawak9DEgw:vawJbbbb9BEhwdnalmbarcdthoindndnaeclfIdbaq:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:S9cC:ghHdndnaeIdbax:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikaHai:S:ehHdndnaecwfIdbaD:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabaHai:T9cy:g:e83ibaeaofheabcwfhbadcufgdmbxdkkarcdthoindndnaeIdbax:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cv9:9c;j:KM;j:KM;j:Kd:dhOdndnaeclfIdbaq:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cq9:9cM;j:KM;j:KM;jl:daO:ehOdndnaecwfIdbaD:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabaOai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cC9:9c:KM;j:KM;j:KMD:d:e83ibaeaofheabcwfhbadcufgdmbkkk9teiucbcbyd;y:I:cjbgeabcifc98GfgbBd;y:I:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;y:I:cjbgeabcrfc94GfgbBd;y:I:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;y:I:cjbge9Rcifc98GaefgbBd;y:I:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk;Sddbcj:Gdk;idbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbbbbbbbbbbbbbbbbebbbdbbbbbbbebbbbbbbbbbbbbbbb4:h9w9N94:P:gW:j9O:ye9Pbbbbbb:l29hZ;69:9kZ;N;76Z;rg97Z;z;o9xZ8J;B85Z;:;u9yZ;b;k9HZ:2;Z9DZ9e:l9mZ59A8KZ:r;T3Z:A:zYZ79OHZ;j4::8::Y:D9V8:bbbb9s:49:Z8R:hBZ9M9M;M8:L;z;o8:;8:PG89q;x:J878R:hQ8::M:B;e87bbbbbbjZbbjZbbjZ:E;V;N8::Y:DsZ9i;H;68:xd;R8:;h0838:;W:NoZbbbb:WV9O8:uf888:9i;H;68:9c9G;L89;n;m9m89;D8Ko8:bbbbf:8tZ9m836ZS:2AZL;zPZZ818EZ9e:lxZ;U98F8:819E;68:FFuuFFuuFFuuFFuFFFuFFFuFbc;i:IdkCebbbebbbebbbdbbb9G:rbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(i(a),{}).then(function(u){t=u.instance,t.exports.__wasm_call_ctors(),t.exports.meshopt_encodeVertexVersion(1),t.exports.meshopt_encodeIndexVersion(1)});function i(u){for(var m=new Uint8Array(u.length),x=0;x<u.length;++x){var p=u.charCodeAt(x);m[x]=p>96?p-97:p>64?p-39:p+4}for(var h=0,x=0;x<u.length;++x)m[h++]=m[x]<60?e[m[x]]:(m[x]-60)*64+m[++x];return m.buffer.slice(0,h)}function s(u){if(!u)throw new Error("Assertion failed")}function r(u){return new Uint8Array(u.buffer,u.byteOffset,u.byteLength)}function o(u,m,x,p){var h=t.exports.sbrk,g=h(m.length*4),M=h(x*4),y=new Uint8Array(t.exports.memory.buffer),w=r(m);y.set(w,g),p&&p(g,g,m.length,x);var _=u(M,g,m.length,x);y=new Uint8Array(t.exports.memory.buffer);var T=new Uint32Array(x);new Uint8Array(T.buffer).set(y.subarray(M,M+x*4)),w.set(y.subarray(g,g+m.length*4)),h(g-h(0));for(var v=0;v<m.length;++v)m[v]=T[m[v]];return[T,_]}function c(u,m,x,p){var h=t.exports.sbrk,g=h(x*4),M=h(x*p),y=new Uint8Array(t.exports.memory.buffer);y.set(r(m),M),u(g,M,x,p),y=new Uint8Array(t.exports.memory.buffer);var w=new Uint32Array(x);return new Uint8Array(w.buffer).set(y.subarray(g,g+x*4)),h(g-h(0)),w}function l(u,m,x,p,h,g,M){var y=t.exports.sbrk,w=y(m),_=y(p*h),T=new Uint8Array(t.exports.memory.buffer);T.set(r(x),_);var v=u(w,m,_,p,h,g,M),A=new Uint8Array(v);return A.set(T.subarray(w,w+v)),y(w-y(0)),A}function d(u){for(var m=0,x=0;x<u.length;++x){var p=u[x];m=m<p?p:m}return m}function b(u,m){if(s(m==2||m==4),m==4)return new Uint32Array(u.buffer,u.byteOffset,u.byteLength/4);var x=new Uint16Array(u.buffer,u.byteOffset,u.byteLength/2);return new Uint32Array(x)}function f(u,m,x,p,h,g,M){var y=t.exports.sbrk,w=y(x*p),_=y(x*g),T=new Uint8Array(t.exports.memory.buffer);T.set(r(m),_),u(w,x,p,h,_,M);var v=new Uint8Array(x*p);return v.set(T.subarray(w,w+x*p)),y(w-y(0)),v}return{ready:n,supported:!0,reorderMesh:function(u,m,x){s(u instanceof Uint32Array||u instanceof Int32Array),s(!m||u.length%3==0);var p=m?x?t.exports.meshopt_optimizeVertexCacheStrip:t.exports.meshopt_optimizeVertexCache:void 0;return o(t.exports.meshopt_optimizeVertexFetchRemap,u,d(u)+1,p)},reorderPoints:function(u,m){return s(u instanceof Float32Array),s(u.length%m==0),s(m>=3),c(t.exports.meshopt_spatialSortRemap,u,u.length/m,m*4)},encodeVertexBuffer:function(u,m,x){s(x>0&&x<=256),s(x%4==0);var p=t.exports.meshopt_encodeVertexBufferBound(m,x);return l(t.exports.meshopt_encodeVertexBuffer,p,u,m,x)},encodeVertexBufferLevel:function(u,m,x,p,h){s(x>0&&x<=256),s(x%4==0),s(p>=0&&p<=3),s(h===void 0||h==0||h==1);var g=t.exports.meshopt_encodeVertexBufferBound(m,x);return l(t.exports.meshopt_encodeVertexBufferLevel,g,u,m,x,p,h===void 0?-1:h)},encodeIndexBuffer:function(u,m,x){s(x==2||x==4),s(m%3==0);var p=b(u,x),h=t.exports.meshopt_encodeIndexBufferBound(m,d(p)+1);return l(t.exports.meshopt_encodeIndexBuffer,h,p,m,4)},encodeIndexSequence:function(u,m,x){s(x==2||x==4);var p=b(u,x),h=t.exports.meshopt_encodeIndexSequenceBound(m,d(p)+1);return l(t.exports.meshopt_encodeIndexSequence,h,p,m,4)},encodeGltfBuffer:function(u,m,x,p,h){var g={ATTRIBUTES:this.encodeVertexBufferLevel,TRIANGLES:this.encodeIndexBuffer,INDICES:this.encodeIndexSequence};return s(g[p]),g[p](u,m,x,2,h===void 0?0:h)},encodeFilterOct:function(u,m,x,p){return s(x==4||x==8),s(p>=2&&p<=16),f(t.exports.meshopt_encodeFilterOct,u,m,x,p,16)},encodeFilterQuat:function(u,m,x,p){return s(x==8),s(p>=4&&p<=16),f(t.exports.meshopt_encodeFilterQuat,u,m,x,p,16)},encodeFilterExp:function(u,m,x,p,h){s(x>0&&x%4==0),s(p>=1&&p<=24);var g={Separate:0,SharedVector:1,SharedComponent:2,Clamped:3};return s(!h||h in g),f(t.exports.meshopt_encodeFilterExp,u,m,x,p,x,h?g[h]:1)},encodeFilterColor:function(u,m,x,p){return s(x==4||x==8),s(p>=2&&p<=16),f(t.exports.meshopt_encodeFilterColor,u,m,x,p,16)}}})();var so=(function(){var a="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(a),s,r=WebAssembly.instantiate(i,{}).then(function(h){s=h.instance,s.exports.__wasm_call_ctors()});function o(h){for(var g=new Uint8Array(h.length),M=0;M<h.length;++M){var y=h.charCodeAt(M);g[M]=y>96?y-97:y>64?y-39:y+4}for(var w=0,M=0;M<h.length;++M)g[w++]=g[M]<60?n[g[M]]:(g[M]-60)*64+g[++M];return g.buffer.slice(0,w)}function c(h,g,M,y,w,_,T){var v=h.exports.sbrk,A=y+3&-4,I=v(A*w),k=v(_.length),F=new Uint8Array(h.exports.memory.buffer);F.set(_,k);var P=g(I,y,w,k,_.length);if(P==0&&T&&T(I,A,w),M.set(F.subarray(I,I+y*w)),v(I-v(0)),P!=0)throw new Error("Malformed buffer data: "+P)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},d={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},b=[],f=0;function u(h){var g={object:new Worker(h),pending:0,requests:{}};return g.object.onmessage=function(M){var y=M.data;g.pending-=y.count,g.requests[y.id][y.action](y.value),delete g.requests[y.id]},g}function m(h){for(var g="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+c.toString()+p.toString(),M=new Blob([g],{type:"text/javascript"}),y=URL.createObjectURL(M),w=b.length;w<h;++w)b[w]=u(y);for(var w=h;w<b.length;++w)b[w].object.postMessage({});b.length=h,URL.revokeObjectURL(y)}function x(h,g,M,y,w){for(var _=b[0],T=1;T<b.length;++T)b[T].pending<_.pending&&(_=b[T]);return new Promise(function(v,A){var I=new Uint8Array(M),k=++f;_.pending+=h,_.requests[k]={resolve:v,reject:A},_.object.postMessage({id:k,count:h,size:g,source:I,mode:y,filter:w},[I.buffer])})}function p(h){var g=h.data;self.ready.then(function(M){if(!g.id)return self.close();try{var y=new Uint8Array(g.count*g.size);c(M,M.exports[g.mode],y,g.count,g.size,g.source,M.exports[g.filter]),self.postMessage({id:g.id,count:g.count,action:"resolve",value:y},[y.buffer])}catch(w){self.postMessage({id:g.id,count:g.count,action:"reject",value:w})}})}return{ready:r,supported:!0,useWorkers:function(h){m(h)},decodeVertexBuffer:function(h,g,M,y,w){c(s,s.exports.meshopt_decodeVertexBuffer,h,g,M,y,s.exports[l[w]])},decodeIndexBuffer:function(h,g,M,y){c(s,s.exports.meshopt_decodeIndexBuffer,h,g,M,y)},decodeIndexSequence:function(h,g,M,y){c(s,s.exports.meshopt_decodeIndexSequence,h,g,M,y)},decodeGltfBuffer:function(h,g,M,y,w,_){c(s,s.exports[d[w]],h,g,M,y,s.exports[l[_]])},decodeGltfBufferAsync:function(h,g,M,y,w){return b.length>0?x(h,g,M,d[y],l[w]):r.then(function(){var _=new Uint8Array(h*g);return c(s,s.exports[d[y]],_,h,g,M,s.exports[l[w]]),_})}}})();var Vv=(function(){var a="b9H79Tebbbe:6eO9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999Gluuuueu9Gluuuub9GiuuueuiLQdilvorlwDiqkxmPszbHHbelve9Weiiviebeoweuecj:Gdkr:Bdxo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbxQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bmX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbPa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9Wbs59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9Wbzl79IV9RbHDwebcekdCXq;y;WeQdbk;r:herYue99iuY99Xue9:D998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkdnamcdGTmbalcrfci4cbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd1:H:cjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:tjjjbhQdnadTmbaecufhLcbhKindndnaQabaKcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaXcdtfaABdbaCaXBdbaXhHaXcefhXkaYaHBdbaKcefgKad9hmbkkaQcbyd:m:H:cjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd1:H:cjbHjjjjbbhLasc:Cefasyd;8egecdtfaLBdbasaLBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd1:H:cjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd1:H:cjbHjjjjbbhOasc:Cefasyd;8egHcdtfaOBdbasaHcefBd;8ea3cbyd1:H:cjbHjjjjbbhQasc:Cefasyd;8egHcdtfaQBdbasaHcefBd;8eaOaQaialavazasc:Cefz:djjjbalcbyd1:H:cjbHjjjjbbhYasc:Cefasyd;8egHcdtfaYBdbasaHcefBd;8ea3cbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8ea3cbyd1:H:cjbHjjjjbbhAasc:Cefasyd;8egCcdtfaABdbasaCcefBd;8eaHcFeaez:tjjjbh5aAcFeaez:tjjjbh8EdnalTmbindnaLa8AgAcefg8AcdtfydbgCaLaAcdtgefydbgHSmbaCaH9Rh8FaEaHcitfhaa8Eaefhha5aefhKcbhCindndnaaaCcitfydbgXaA9hmbaKaABdbahaABdbxekdnaLaXcdtggfgeclfydbgHaeydbgeSmbaHae9RhHaEaecitfheinaeydbaASmdaecwfheaHcufgHmbkka8EagfgeaAaXaeydbcuSEBdbaKaXaAaKydbcuSEBdbkaCcefgCa8F9hmbkka8Aal9hmbkaOhHaQhAa5hXa8EhCcbheindndnaeaHydbgK9hmbdnaeaAydbgK9hmbaXydbhKdnaCydbg8Fcu9hmbaKcu9hmbaYaefcb86bbxikdna8FcuSmbaKcuSmbaea8FSmbaOa8FcdtfydbaOaKcdtfydb9hmbaYaefcd86bbxikaYaefhadnaea8FSmbaeaKSmbaace86bbxikaacl86bbxdkdnaeaQaKcdtg8Ffydb9hmbdnaCydbgacuSmbaeaaSmbaXydbggcuSmbaeagSmba8Ea8FfydbghcuSmbahaKSmba5a8Ffydbg8FcuSmba8FaKSmbdnaOaacdtfydbgKaOa8Fcdtfydb9hmbaKaOagcdtfydbg8FSmba8FaOahcdtfydb9hmbaYaefcd86bbxlkaYaefcl86bbxikaYaefcl86bbxdkaYaefcl86bbxekaYaefaYaKfRbb86bbkaHclfhHaAclfhAaXclfhXaCclfhCalaecefge9hmbkdnamcaGTmbcbh8JindndnaYa8Jfg8KRbbg8Lc9:fPibebekdndndnaOa8Jcdtfydbgea8J9hmbdnaqmbcbh8FxdkdnazTmbcbh8Fa8JheinaqazaecdtgefydbfRbbce4a8FVceGh8FaQaefydbgea8J9hmbxikkcbh8Fa8JheinaqaefRbbce4a8FVceGh8FaQaecdtfydbgea8J9hmbxdkkaYaefRbbhexeka8JheindnaLaecdtg8AfgeclfydbgHaeydbgeSmbaHae9RhgaEaecitfhhaOa8AfhacbhKinahaKcitfydbgXhednindnaLaecdtgCfgeclfydbgHaeydbgeSmbaHae9RhHaEaecitfheaaydbhAdninaOaeydbcdtfydbaASmeaecwfheaHcufgHTmdxbkkcbhexdkaQaCfydbgeaX9hmbkceheka8FaeVh8FaKcefgKag9hmbkkaQa8Afydbgea8J9hmbka8Lcia8FceGEheka8Kae86bbka8Jcefg8Jal9hmbkkdnaqTmbdndnazTmbazheaOhHalhAindnaqaeydbfRbbceGTmbaYaHydbfcl86bbkaeclfheaHclfhHaAcufgAmbxdkkaqheaOhHalhAindnaeRbbceGTmbaYaHydbfcl86bbkaecefheaHclfhHaAcufgAmbkkaOhealhAaYhHindnaYaeydbfRbbcl9hmbaHcl86bbkaeclfheaHcefhHaAcufgAmbkkamceGTmbaYhealhHindnaeRbbce9hmbaecl86bbkaecefheaHcufgHmbkkcbh8Mcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbh8Nasc:Cefasyd;8egecdtfa8NBdbasaecefBd;8eascbBd:qeas9cb83i1ea8Naialavazasc1efz:ejjjbhydndnaDmbcbh8PcbhCxekcbhCawhecbhHindnaeIdbJbbbb9ETmbasaCcdtfaHBdbaCcefhCkaeclfheaDaHcefgH9hmbkcuaCal2gecdtaecFFFFi0Ecbyd1:H:cjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealTmbdnaCmbcbhCxekarcd4hgdnazTmbaCcdthhcbh8Fa8Phainaoaza8Fcdtfydbag2cdtfhKasheaahHaChAinaHaKaeydbcdtgXfIdbawaXfIdbNUdbaeclfheaHclfhHaAcufgAmbkaaahfhaa8Fcefg8Fal9hmbxdkkaCcdthhcbh8Fa8Phainaoa8Fag2cdtfhKasheaahHaChAinaHaKaeydbcdtgXfIdbawaXfIdbNUdbaeclfheaHclfhHaAcufgAmbkaaahfhaa8Fcefg8Fal9hmbkkcualc8S2gHalc;D;O;f8U0EgXcbyd1:H:cjbHjjjjbbheasc:Cefasyd;8egAcdtfaeBdbasaAcefBd;8eaecbaHz:tjjjbhIcbh8RcbhgdnaCTmbcbh8MaXcbyd1:H:cjbHjjjjbbhgasc:Cefasyd;8egecdtfagBdbasaecefBd;8eagcbaHz:tjjjb8AcuaCal2gecltgHaecFFFFb0Ecbyd1:H:cjbHjjjjbbh8Rasc:Cefasyd;8egecdtfa8RBdbasaecefBd;8ea8RcbaHz:tjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd1:H:cjbHjjjjbbh8Masc:Cefasyd;8egHcdtfa8MBdbasaHcefBd;8ea8Mcbaez:tjjjb8AkdnadTmbcbhKabhHina8NaHclfydbg8Fcx2fgeIdba8NaHydbgacx2fgAIdbg8S:tgRa8NaHcwfydbghcx2fgXIdlaAIdlg8U:tg8VNaeIdla8U:tg8WaXIdba8S:tg8XN:tg8Ya8YNa8WaXIdwaAIdwg8Z:tg80NaeIdwa8Z:tg8Wa8VN:tg81a81Na8Wa8XNaRa80N:tg80a80NMMg8V:rhBa8Yh8Xa80h8Wa81hRdna8VJbbbb9EgATmba8YaB:vh8Xa80aB:vh8Wa81aB:vhRkaIaOaacdtfydbgXc8S2fgeaRaB:rg8VaRNNg83aeIdbMUdbaea8Wa8Va8WNgUNg85aeIdlMUdlaea8Xa8Va8XNg86Ng87aeIdwMUdwaeaRaUNgUaeIdxMUdxaea86aRNg88aeIdzMUdzaea8Wa86Ng89aeIdCMUdCaeaRa8Va8Xa8ZNaRa8SNa8Ua8WNMM:mg8:Ng86NgRaeIdKMUdKaea8Wa86Ng8WaeId3MUd3aea8Xa86Ng8XaeIdaMUdaaea86a8:Ng86aeId8KMUd8Kaea8VaeIdyMUdyaIaOa8Fcdtfydbg8Fc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdyaIaOahcdtfydbgac8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdydna8MTmbdnaATmba8YaB:vh8Ya80aB:vh80a81aB:vh81ka8MaXcltfgeaBJbbbZNgRa80Ng8VaeIdlMUdlaeaRa8YNg8WaeIdwMUdwaeaRa81Ng8XaeIdbMUdbaeaRa8S:ma81Na8Ua80N:ta8Za8YN:tNgRaeIdxMUdxa8Ma8Fcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxa8Maacltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxkaHcxfhHaKcifgKad6mbkkdnalTmbJq;x8J88J;n;m;m89J:v:;;w8ZamczGEamc;abGEh80cbhHaOhXazhKaIhea8NhAindnaHaXydb9hmbaHh8FdnazTmbaKydbh8Fka80hRdnaqTmbJbbjZa80aqa8FfRbbclGEhRkaecxfg8Fa8FIdbJbbbbMUdbaeczfg8Fa8FIdbJbbbbMUdbaecCfg8Fa8FIdbJbbbbMUdbaeaRaecyfg8FIdbg8YNgRaeIdbMUdbaeclfgaaRaaIdbMUdbaecwfgaaRaaIdbMUdbaecKfgaaaIdbaAIdbg8WaRN:tUdbaAcwfIdbh8Vaec3fgaaaIdbaRaAclfIdbg8XN:tUdbaecafgaaaIdbaRa8VN:tUdbaec8KfgaIdbh81a8Fa8YaRMUdbaaa81aRa8Va8VNa8Wa8WNa8Xa8XNMMNMUdbkaXclfhXaKclfhKaec8SfheaAcxfhAalaHcefgH9hmbkkdnadTmbcbh8Aabhainaba8Acdtfh8FcbhHinaYa8FaHc:G:G:cjbfydbcdtfydbgAfRbbhedndnaYaaaHfydbgXfRbbgKc99fcFeGcpe0mbaec99fcFeGc;:e6mekdnaKcufcFeGce0mba5aXcdtfydbaA9hmekdnaecufcFeGce0mba8EaAcdtfydbaX9hmekJbbacJbbacJbbbZaecFeGceSEaKcFeGceSEhUdna8Na8FaHc:K:G:cjbfydbcdtfydbcx2fgeIdwa8NaXcx2fgKIdwg86:tg8Sa8NaAcx2fghIdwa86:tg8Xa8XNahIdbaKIdbg8U:tg80a80NahIdlaKIdlg8Z:tg8Va8VNMMg81Na8Xa8Sa8XNaeIdba8U:tg83a80Na8VaeIdla8Z:tg85NMMg8WN:tg8Ya8YNa83a81Na80a8WN:tgRaRNa85a81Na8Va8WN:tg8Wa8WNMMgBJbbbb9ETmba8YaB:rgB:vh8Ya8WaB:vh8WaRaB:vhRkaUa81:rNgBa8Ya86NaRa8UNa8Za8WNMM:mg81Ng87a81Nh88a80a85Na8Va83N:tg81a81Na8Va8SNa8Xa85N:tg8Va8VNa8Xa83Na80a8SN:tg8Xa8XNMMg83:rh80a8Ya87Nh85a8Wa87Nh89aRa87Nh87a8WaBa8YNg8SNh8:a8SaRNhZaRaBa8WNgnNhca8Ya8SNh8Ya8WanNh8WaRaBaRNNh8Sdna83Jbbbb9ETmba81a80:vh81a8Xa80:vh8Xa8Va80:vh8VkaIaOaXcdtfydbc8S2fgeaeIdba8Sa8VaUa80:rNgRa8VNNMg80MUdbaea8Wa8XaRa8XNg8SNMg83aeIdlMUdlaea8Ya81aRa81Ng8WNMg8YaeIdwMUdwaeaca8Va8SNMg8SaeIdxMUdxaeaZa8Wa8VNMgUaeIdzMUdzaea8:a8Xa8WNMg8WaeIdCMUdCaea87a8VaRa81a86Na8Va8UNa8Za8XNMMg86:mNgRNMg8VaeIdKMUdKaea89a8XaRNMg8XaeId3MUd3aea85a81aRNMg81aeIdaMUdaaea88a86aRN:tgRaeId8KMUd8KaeaBaeIdyMUdyaIaOaAcdtfydbc8S2fgea80aeIdbMUdbaea83aeIdlMUdlaea8YaeIdwMUdwaea8SaeIdxMUdxaeaUaeIdzMUdzaea8WaeIdCMUdCaea8VaeIdKMUdKaea8XaeId3MUd3aea81aeIdaMUdaaeaRaeId8KMUd8KaeaBaeIdyMUdykaHclfgHcx9hmbkaacxfhaa8Acifg8Aad6mbkaCTmbcbhainJbbbbh80a8Nabaacdtfgeclfydbg8Fcx2fgHIdwa8Naeydbghcx2fgAIdwg8Z:tg8Va8VNaHIdbaAIdbg83:tg8Wa8WNaHIdlaAIdlg85:tg8Xa8XNMMg8Sa8Naecwfydbg8Acx2fgeIdwa8Z:tg8YNa8Va8YNa8WaeIdba83:tg81Na8XaeIdla85:tgBNMMgRa8VN:tJbbbbJbbjZa8Sa8Ya8YNa81a81NaBaBNMMg8UNaRaRN:tg86:va86Jbbbb9BEg86Nh88a8Ua8VNaRa8YN:ta86Nh89a8SaBNaRa8XN:ta86Nh8:a8Ua8XNaRaBN:ta86NhZa8Sa81NaRa8WN:ta86Nhna8Ua8WNaRa81N:ta86Nhca8WaBNa8Xa81N:tgRaRNa8Xa8YNa8VaBN:tgRaRNa8Va81Na8Wa8YN:tgRaRNMM:rJbbbZNhRa8PahaC2g8JcdtfhHa8Pa8AaC2gDcdtfhAa8Pa8FaC2g8KcdtfhXa8Z:mh9ca85:mhJa83:mh9eascjdfheaChKJbbbbhBJbbbbh86Jbbbbh8SJbbbbh8UJbbbbh8ZJbbbbh83Jbbbbh85Jbbbbh87JbbbbhUinaecwfaRa89aXIdbaHIdbg8Y:tg8XNa88aAIdba8Y:tg81NMg8VNUdbaeclfaRaZa8XNa8:a81NMg8WNUdbaeaRaca8XNana81NMg8XNUdbaecxfaRa9ca8VNaJa8WNa8Ya9ea8XNMMMg8YNUdbaRa8Va8WNNa8ZMh8ZaRa8Va8XNNa8UMh8UaRa8Wa8XNNa8SMh8SaRa8Ya8YNNaUMhUaRa8Va8YNNa87Mh87aRa8Wa8YNNa85Mh85aRa8Xa8YNNa83Mh83aRa8Va8VNNa86Mh86aRa8Wa8WNNaBMhBaRa8Xa8XNNa80Mh80aHclfhHaXclfhXaAclfhAaeczfheaKcufgKmbkagahc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Fc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Ac8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdya8Ra8Jcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8Ra8Kcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8RaDcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbkaacifgaad6mbkkcbhAdndnamcwGgTmbJbbbbh8ScbhScbh9hcbh9ixekcbhSa3cbyd1:H:cjbHjjjjbbh9iasc:Cefasyd;8egecdtfa9iBdbasaecefBd;8ecua9ialabadaOz:fjjjbgXcltaXcjjjjiGEcbyd1:H:cjbHjjjjbbh9hasc:Cefasyd;8egecdtfa9hBdbasaecefBd;8ea9haXa9ia8Nalz:gjjjbJFFuuh8SaXTmba9hheaXhHinaeIdbgRa8Sa8SaR9EEh8SaeclfheaHcufgHmbkaXhSkdnalTmbaLclfheaLydbhXaYhHalhKcbhAincbaeydbg8FaX9RaHRbbcpeGEaAfhAaHcefhHaeclfhea8FhXaKcufgKmbkaAce4hAkcuadaA9Rcifg6cx2a6c;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbh9kasc:Cefasyd;8egecdtfa9kBdbasaecefBd;8ecua6cdta6cFFFFi0Ecbyd1:H:cjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ea3cbyd1:H:cjbHjjjjbbh9masc:Cefasyd;8egecdtfa9mBdbasaecefBd;8ealcbyd1:H:cjbHjjjjbbh9nasc:Cefasyd;8egecdtfa9nBdbasaecefBd;8eaxaxNayJbbjZamclGEgZaZN:vh87JbbbbhUdnadak9nmbdna6ci6mbaCclth9oa9kcwfh9pJbbbbh85JbbbbhUinascNefabadalaOz:cjjjbabh8Acbh9qcbh9rinaba9rcdtfhDcbheindnaOa8AaefydbgAcdtghfydbgXaOaDaec:W:G:cjbfydbcdtfydbgHcdtg8JfydbgKSmbaYaHfRbbgacv2aYaAfRbbg8FfRb;a:G:cjbg8La8Fcv2aafg8KRb;a:G:cjbg3VcFeGTmbdnaKaX9nmba8KRb;G:G:cjbcFeGmekdna8FcufcFeGce0mbaaTmba5ahfydbaH9hmekdna8FTmbaacufcFeGce0mba8Ea8JfydbaA9hmeka9ka9qcx2fgXaHaAa3cFeGgKEBdlaXaAaHaKEBdbaXaKa8LGcb9hBdwa9qcefh9qkaeclfgecx9hmbkdna9rcifg9rad9pmba8Acxfh8Aa9qcifa69nmekka9qTmdcbh8KinaIaOa9ka8Kcx2fghydbgKcdtgXfydbg8Ac8S2fgeIdwa8Nahydlg8Fcx2fgHIdwg8WNaeIdzaHIdbg8XNaeIdaMgRaRMMa8WNaeIdlaHIdlg8YNaeIdCa8WNaeId3MgRaRMMa8YNaeIdba8XNaeIdxa8YNaeIdKMgRaRMMa8XNaeId8KMMM:lhRJbbbbJbbjZaeIdyg8V:va8VJbbbb9BEh8VdndnahydwgDmbJFFuuh86xekJbbbbJbbjZaIaOa8Fcdtfydbc8S2fgeIdyg81:va81Jbbbb9BEaeIdwa8NaKcx2fgHIdwg81NaeIdzaHIdbg80NaeIdaMgBaBMMa81NaeIdlaHIdlgBNaeIdCa81NaeId3Mg81a81MMaBNaeIdba80NaeIdxaBNaeIdKMg81a81MMa80NaeId8KMMM:lNh86ka8VaRNhBdnaCTmbagaKc8S2fgAIdwa8WNaAIdza8XNaAIdaMgRaRMMa8WNaAIdla8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8FaC2gacdtfhHa8RaKaC2g8JcltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkdndnaDmbJbbbbh8Vxekaga8Fc8S2fgAIdwa8NaKcx2fgeIdwg8XNaAIdzaeIdbg8YNaAIdaMg8Va8VMMa8XNaAIdlaeIdlg81NaAIdCa8XNaAId3Mg8Va8VMMa81NaAIdba8YNaAIdxa81NaAIdKMg8Va8VMMa8YNaAId8KMMMh8Va8Pa8JcdtfhHa8RaacltfheaAIdyh80aChAinaHIdbg8Wa8Wa80NaecxfIdba8XaecwfIdbNa8YaeIdbNa81aeclfIdbNMMMg8Wa8WM:tNa8VMh8VaHclfhHaeczfheaAcufgAmbka8V:lh8VkaBaR:lMhBa86a8VMh86dndndnaYaKfRbbc9:fPddbekaQaXfydbgXaKSmbaOa8Fcdtfydbh8Jindndna5aXcdtgafydbgecuSmbaOaecdtfydba8JSmekdna8EaafydbgecuSmbaOaecdtfydba8JSmeka8FhekagaXc8S2fgAIdwa8Naecx2fgHIdwg8WNaAIdzaHIdbg8XNaAIdaMgRaRMMa8WNaAIdlaHIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaeaC2cdtfhHa8RaXaC2cltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkaBaR:lMhBaQaafydbgXaK9hmbkkaYa8FfRbbci9hmeaDTmeaQa8FcdtfydbgXa8FSmeindndna5aXcdtgafydbgecuSmbaOaecdtfydba8ASmekdna8EaafydbgecuSmbaOaecdtfydba8ASmekaKhekagaXc8S2fgAIdwa8Naecx2fgHIdwg8WNaAIdzaHIdbg8XNaAIdaMgRaRMMa8WNaAIdlaHIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaeaC2cdtfhHa8RaXaC2cltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbka86aR:lMh86aQaafydbgXa8F9hmbxdkkdna8Ea5a5aXfydba8FSEaQaXfydbgacdtfydbgXcu9hmbaQa8FcdtfydbhXkagaac8S2fgAIdwa8NaXcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaXaC2g8AcdtfhHa8RaaaC2g8JcltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkdndnaDmbJbbbbh8VxekagaXc8S2fgAIdwa8Naacx2fgeIdwg8XNaAIdzaeIdbg8YNaAIdaMg8Va8VMMa8XNaAIdlaeIdlg81NaAIdCa8XNaAId3Mg8Va8VMMa81NaAIdba8YNaAIdxa81NaAIdKMg8Va8VMMa8YNaAId8KMMMh8Va8Pa8JcdtfhHa8Ra8AcltfheaAIdyh80aChAinaHIdbg8Wa8Wa80NaecxfIdba8XaecwfIdbNa8YaeIdbNa81aeclfIdbNMMMg8Wa8WM:tNa8VMh8VaHclfhHaeczfheaAcufgAmbka8V:lh8VkaBaR:lMhBa86a8VMh86kaha86aBa86aB9DgeEUdwahaKa8FaeaDcb9hGgeEBdlaha8FaKaeEBdba8Kcefg8Ka9q9hmbkascjdfcbcj;qbz:tjjjb8Aa9phea9qhHinascjdfaeydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbcefBdbaecxfheaHcufgHmbkcbhecbhHinascjdfaefgAydbhXaAaHBdbaXaHfhHaeclfgecj;qb9hmbkcbhea9phHinascjdfaHydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbgAcefBdba0aAcdtfaeBdbaHcxfhHa9qaecefge9hmbkadak9RgAci9Uh9sdnalTmbcbhea9mhHinaHaeBdbaHclfhHalaecefge9hmbkkcbh9ta9ncbalz:tjjjbh3aAcO9Uh9ua9sce4h9rcbh8Lcbh8Kdnina9ka0a8Kcdtfydbcx2fg8JIdwgRa879Emea8La9s9pmeJFFuuh8Vdna9ra9q9pmba9ka0a9rcdtfydbcx2fIdwJbb;aZNh8VkdnaRa8V9ETmbaRaU9ETmba8La9u0mdkdna3aOa8JydlgDcdtg9vfg8AydbgAfg9wRbba3aOa8Jydbghcdtg9xfydbgefg9yRbbVmbaYahfRbbh9zdndnaLaecdtfgHclfydbgXaHydbgHSmbaXaH9RhXa8NaAcx2fh8Fa8Naecx2fhaaEaHcitfheindna9maeydbcdtfydbgHaASmba9maeclfydbcdtfydbgKaASmbaHaKSmba8NaKcx2fgKIdba8NaHcx2fgHIdbg8W:tgRaaIdlaHIdlg8X:tg80NaKIdla8X:tg8VaaIdba8W:tgBN:tg8YaRa8FIdla8X:tg86Na8Va8FIdba8W:tg8UN:tg8XNa8VaaIdwaHIdwg81:tg8ZNaKIdwa81:tg8Wa80N:tg80a8Va8FIdwa81:tg83Na8Wa86N:tg8VNa8WaBNaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmikaecwfheaXcufgXmbkkdndndndna9zc9:fPdebdkahheina8AydbhAdndna5aecdtgHfydbgecuSmbaOaecdtfydbaASmekdna8EaHfydbgecuSmbaOaecdtfydbaASmekaDheka9maHfaeBdbaQaHfydbgeah9hmbxikkdna8Ea5a5a9xfydbaDSEaQa9xfydbghcdtfydbgecu9hmbaQa9vfydbheka9ma9xfaDBdbaehDka9mahcdtfaDBdbka9yce86bba9wce86bba8JIdwgRaUaUaR9DEhUa9tcefh9tcecda9zceSEa8Lfh8Lxeka9rcefh9rka8Kcefg8Ka9q9hmbkka9tTmddnalTmbcbh8Fcbhhindna9mahcdtgefydbgAahSmbaOaAcdtfydbh8AdnahaOaefydb9hg8JmbaIa8Ac8S2fgeaIahc8S2fgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya8MTmba8Ma8Acltfgea8MahcltfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxkaCTmbagaAc8S2fgeagahc8S2gDfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya9oaA2haa8RhHaChXinaHaafgeaHa8FfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8JmbJbbbbJbbjZaIaDfgeIdygR:vaRJbbbb9BEaeIdwa8Na8Acx2fgHIdwgRNaeIdzaHIdbg8VNaeIdaMg8Wa8WMMaRNaeIdlaHIdlg8WNaeIdCaRNaeId3MgRaRMMa8WNaeIdba8VNaeIdxa8WNaeIdKMgRaRMMa8VNaeId8KMMM:lNgRa85a85aR9DEh85ka8Fa9ofh8Fahcefghal9hmbkcbhHa5heindnaeydbgAcuSmbdnaHa9maAcdtgXfydbgA9hmbcuhAa5aXfydbgXcuSmba9maXcdtfydbhAkaeaABdbkaeclfhealaHcefgH9hmbkcbhHa8EheindnaeydbgAcuSmbdnaHa9maAcdtgXfydbgA9hmbcuhAa8EaXfydbgXcuSmba9maXcdtfydbhAkaeaABdbkaeclfhealaHcefgH9hmbkka85aUaCEh85cbhHabhecbhAindnaOa9maeydbcdtfydbg8FcdtfydbgXaOa9maeclfydbcdtfydbgacdtfydbgKSmbaXaOa9maecwfydbcdtfydbg8AcdtfydbghSmbaKahSmbabaHcdtfgXa8FBdbaXcwfa8ABdbaXclfaaBdbaHcifhHkaecxfheaAcifgAad6mbkdndnaTmbaHhdxekdnaHak0mbaHhdxekdna8Sa859FmbaHhdxekJFFuuh8ScbhdabhecbhAindna9ha9iaeydbgXcdtfydbcdtfIdbgRa859ETmbaeclf8Pdbh9AabadcdtfgKaXBdbaKclfa9A83dbaRa8Sa8SaR9EEh8SadcifhdkaecxfheaAcifgAaH6mbkkadak0mbxdkkascNefabadalaOz:cjjjbkdndnadak0mbadhaxekdnaTmbadhaxekdna8Sa879FmbadhaxekcehKina8SJbb;aZNgRa87aRa879DEh8WJbbbbhRdnaSTmba9hheaShHinaeIdbg8VaRa8Va8W9FEaRa8VaR9EEhRaeclfheaHcufgHmbkkJFFuuh8ScbhaabhecbhHindna9ha9iaeydbgAcdtfydbcdtfIdbg8Va8W9ETmbaeclf8Pdbh9AabaacdtfgXaABdbaXclfa9A83dba8Va8Sa8Sa8V9EEh8SaacifhakaecxfheaHcifgHad6mbkdnaKaaad9hVceGmbadhaxdkaRaUaUaR9DEhUaaak9nmecbhKaahda8Sa879FmbkkdnamcjjjjdGTmba9ncbalz:tjjjbh8AdnaaTmbabheaahHina8AaeydbgAfce86bba8AaOaAcdtfydbfce86bbaeclfheaHcufgHmbkkascNefabaaalaOz:cjjjbdndnalTmbcbhXindna8AaXfRbbTmbdnaYaXfRbbgecl0mbceaetcQGmekdnaOaXcdtg8FfydbgeaXSmba8NaXcx2fgHa8Naecx2fgeydwBdwaHae8Pdb83dbxekaIaXc8S2fgKIdygcacJL:3;rUNgRMh87aKIdwg9BaRMh8SaKIdlg9CaRMh8UaKIdbg9DaRMh81aKIdag9EaRa8NaXcx2fg8JIdwg88N:th8ZaKId3g9FaRa8JIdlg89N:th83aKIdKg9Ga8JIdbg8:aRN:th80JbbbbhnaKIdCg9HJbbbbMh85aKIdzg9IJbbbbMhBaKIdxg9JJbbbbMh86dndnaCTmbaXhAinJbbbba87agaAc8S2fgHIdygR:vaRJbbbb9BEhRa8RaAaC2cltfheaHIdaa87Na8ZMh8ZaHId3a87Na83Mh83aHIdKa87Na80Mh80aHIdCa87Na85Mh85aHIdza87NaBMhBaHIdxa87Na86Mh86aHIdwa87Na8SMh8SaHIdla87Na8UMh8UaHIdba87Na81Mh81aChHina8ZaecwfIdbg8VaecxfIdbg8YNaRN:th8Za83aeclfIdbg8Wa8YNaRN:th83a85a8Wa8VNaRN:th85a81aeIdbg8Xa8XNaRN:th81a80a8Xa8YNaRN:th80aBa8Xa8VNaRN:thBa86a8Xa8WNaRN:th86a8Sa8Va8VNaRN:th8Sa8Ua8Wa8WNaRN:th8UaeczfheaHcufgHmbkaQaAcdtfydbgAaX9hmbka8MTmba8MaXcltfgeIdxhxaeIdwh9caeIdlhJaeIdbhRxekJbbbbhxJbbbbh9cJbbbbhJJbbbbhRkaBa81:vg8Wa80Na8Z:ta85aBa86a81:vg8VN:tg8Za8Ua86a8VN:tg8Y:vg8Xa8Va80Na83:tg8UN:th83a9caRa8WN:taJaRa8VN:tg86a8XN:tg85a8SaBa8WN:ta8Za8XN:tgB:vg8S:mh8Za86a8Y:vg9c:mhJdnJbbbbaRaRa81:vg9eN:ta86a9cN:ta85a8SN:tg86:la87J:983:g81NgR9ETmba8Za83NaJa8UNa9ea80Nax:tMMa86:vhnka81:laR9ETmba8Y:laR9ETmbaB:laR9ETmba9e:manNa8W:ma8ZanNa83aB:vMgBNa8V:maJanNa8X:maBNa8Ua8Y:vMMg85Na80:ma81:vMMMh87aLa8FfgeclfydbgHaeydbge9RhhaEaecitfh8FJbbbbhRdnaHaeSgDmbJbbbbhRa8FheahhAina8Naeclfydbcx2fgHIdwa88:tg8Va8VNaHIdba8::tg8Va8VNaHIdla89:tg8Va8VNMMg8Va8Naeydbcx2fgHIdwa88:tg8Wa8WNaHIdba8::tg8Wa8WNaHIdla89:tg8Wa8WNMMg8WaRaRa8W9DEgRaRa8V9DEhRaecwfheaAcufgAmbkaR:rgRaRNhRkaBa88:tg8Va8VNa87a8::tg8Va8VNa85a89:tg8Va8VNMMaR9EmbaKId8KhndnaDmbina8Na8Fclfydbcx2fgeIdba8Na8Fydbcx2fgHIdbg8W:tgRa89aHIdlg8X:tg80NaeIdla8X:tg8Va8:a8W:tg86N:tg8YaRa85a8X:tg8SNa8Va87a8W:tg8UN:tg8XNa8Va88aHIdwg81:tg8ZNaeIdwa81:tg8Wa80N:tg80a8VaBa81:tg83Na8Wa8SN:tg8VNa8Wa86NaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9Fmda8Fcwfh8FahcufghmbkkJbbbbJbbjZac:vacJbbbb9BEgRa9BaBNa9Ia87Na9EMg8Va8VMMaBNa9Ca85Na9HaBNa9FMg8Va8VMMa85Na9Da87Na9Ja85Na9GMg8Va8VMMa87NanMMM:lNaRa9Ba88Na9Ia8:Na9EMg8Va8VMMa88Na9Ca89Na9Ha88Na9FMg8Va8VMMa89Na9Da8:Na9Ja89Na9GMg8Va8VMMa8:NanMMM:lNJbb;aZNJ:983:g81M9Emba8JaBUdwa8Ja85Udla8Ja87UdbkaXcefgXal9hmbkdnaCmbcbhCxdkcbhXindna8AaXfRbbTmbaOaXcdtgefydbaX9hmbaYaXfhhaQaefh8Ja8NaXcx2fhAa8PaXaC2cdtfhDcbhEincuhLdnahRbbci9hmbaXhLa8JydbgeaXSmba8PaEcdtgHfhKaDaHfIdbhRaXhLinaLhHcuhLdnaKaeaC2cdtfIdbaR9CmbaHcuSmbaHhLagaec8S2fIdyagaHc8S2fIdy9ETmbaehLkaQaecdtfydbgeaX9hmbkka8PaEcdtfhKa8RaEcltfh8FaXheinaKaeaC2cdtfJbbbbJbbjZagaeaLaLcuSEgHc8S2fIdygR:vaRJbbbb9BEa8FaHaC2cltfgHIdwaAIdwNaHIdbaAIdbNaHIdlaAIdlNMMaHIdxMNUdbaQaecdtfydbgeaX9hmbkaEcefgEaC9hmbkkaXcefgXal9hmbxdkkaCmbcbhCkaiavaoarawaCala8Na8Pazasayasc1efaYa8Aaqz:hjjjbkdnamcjjjjlGTmbazmbaaTmbabhecbhLinaYaeydbgAfRbbc3thQaecwfgXydbhHcjjjj94hCdna5aAcdtgEfydbaeclfgKydbgOSmbcjjjj94cba8EaOcdtfydbaASEhCkaeaQaCVaAVBdbaYaOfRbbc3th8Fcjjjj94hCcjjjj94hQdna5aOcdtfydbaHSmbcjjjj94cba8EaHcdtfydbaOSEhQkaKa8FaQVaOVBdbaYaHfRbbc3thOdna5aHcdtfydbaASmbcjjjj94cba8EaEfydbaHSEhCkaXaOaCVaHVBdbaecxfheaLcifgLaa6mbkkdnazTmbaaTmbaaheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPaZaU:rNUdbkdnasyd;8egHTmbaHcdtasc:Ceffc98fheinaeydbcbyd:m:H:cjbH:bjjjbbaec98fheaHcufgHmbkkascj;sbf8Kjjjjbaak;Yieouabydlhvabydbclfcbaicdtz:tjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd1:H:cjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:tjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd:m:H:cjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkabclfhbawclfhwaiaDcefgD9hmbkkk;:odvuv998Jjjjjbca9Rgocbyd1:G:cjbBdKaocb8Pdj:G:cjb83izaocbydN:G:cjbBdwaocb8Pd:m:G:cjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:WlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvyd:G:G:cjbcdtfydbcdtfydbhodnalawavfydbcdtfydbgqabaqcdtfgkydbgvSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnaoabaocdtfgkydbgvSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnaxabavfgDydbgvSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhkabhvcbhoindndnaoalydbgq9hmbdnaoavydbgq9hmbavakBdbakcefhkxdkavabaqcdtfydbBdbxekavabaqcdtfydbBdbkalclfhlavclfhvaeaocefgo9hmbkakk;jiilud99euabcbaecltz:tjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakaqakIdlMUdlakaDakIdwMUdwakakIdxJbbjZMUdxaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhkaehrinakcxfgoIdbhDaocbBdbakakIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbakclfgoaDaoIdbNUdbakcwfgoaDaoIdbNUdbakczfhkarcufgrmbkkdnalTmbinavadydbcltfgkaicwfIdbakIdw:tgDaDNaiIdbakIdb:tgDaDNaiclfIdbakIdl:tgDaDNMMgDakIdxgqaqaD9DEUdxadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhkinabakIdbUdbakczfhkabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbclSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbclSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbclSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbclSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:g8Koque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:tjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd1:H:cjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufgOavaO9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkdnas:ZgCaL:taY:Ygwaz:Y:tg8ANak:ZgEaO:Zg3:tNaEaL:tawaP:Y:tg5Na3aC:tNMg8EJbbbb9BmbaCaE:ta5a8Aa3aL:tNNNa8E:vawMhwkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdnawJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhOcdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkcbhOaqcuavcdtgYavcFFFFi0Ecbyd1:H:cjbHjjjjbbgKBdCaqciBd2aqamcbyd1:H:cjbHjjjjbbgzBdKaqclBd2dndndndnalTmbaPcuf:YhwaoTmecbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxikkaKcFeaYz:tjjjb8AcbhPcbhvxdkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaKcFeaYz:tjjjbhravcufhocbhPcbhYindndndnaraiaYcdtgKfydbgAcm4aA7c:v;t;h;Ev2gvcs4av7aoGgHcdtfgXydbgOcuSmbcehvinaiaOcdtgOfydbaASmdaHavfhOavcefhvaraOaoGgHcdtfgXydbgOcu9hmbkkaXaYBdbaPhvaPcefhPxekazaOfydbhvkazaKfavBdbaYcefgYal9hmbkcuaPc8S2gOaPc;D;O;f8U0EhvkcbhXaqavcbyd1:H:cjbHjjjjbbgvBd3aqcvBd2avcbaOz:tjjjbhOdnadTmbaehiinaxaiclfydbgrcx2fgvIdbaxaiydbgocx2fgHIdbg3:tgCaxaicwfydbgYcx2fgAIdlaHIdlg8A:tgwNavIdla8A:tgEaAIdba3:tg8EN:tgLaLNaEaAIdwaHIdwg5:tg8FNavIdwa5:tgEawN:tgwawNaEa8ENaCa8FN:tgCaCNMMg8E:rhEJbbnnJbbjZazaocdtfydbgvazarcdtfydbgASavazaYcdtfydbgrSGgHEh8Fdna8EJbbbb9ETmbaLaE:vhLaCaE:vhCawaE:vhwkaOavc8S2fgvavIdbawa8FaE:rNgEawNNg8FMUdbavaCaEaCNgaNghavIdlMUdlavaLaEaLNg8ENggavIdwMUdwavawaaNgaavIdxMUdxava8EawNg8JavIdzMUdzavaCa8ENg8EavIdCMUdCavawaEaLa5Nawa3Na8AaCNMM:mg8ANg3NgwavIdKMUdKavaCa3NgCavId3MUd3avaLa3NgLavIdaMUdaava3a8ANg3avId8KMUd8KavaEavIdyMUdydnaHmbaOaAc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdyaOarc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdykaicxfhiaXcifgXad6mbkkcbhAaqcuaPcdtgvaPcFFFFi0Egicbyd1:H:cjbHjjjjbbgHBdaaqcoBd2aqaicbyd1:H:cjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:tjjjbhYdnalTmbazhHinJbbbbJbbjZaOaHydbgXc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaYaXcdtgvfgXydbcuSmbaiavfIdbaw9ETmekaXaABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkdndnaPmbJbbbbhwxekJbbbbhwinaiIdbgCawawaC9DEhwaiclfhiaPcufgPmbkaw:rhwkakcd4akfhOcehiinaigvcethiavaO6mbkcbhOaqcuavcdtgiavcFFFFi0Ecbyd1:H:cjbHjjjjbbgHBdyaHcFeaiz:tjjjbhXdnadTmbavcufhrcbhPcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaYavcdtfydbhAdndnaYaOcdtfydbgvaYaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabaPcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavaPBdbaPcefhPkaxcifgxad6mbkaPci2hOkcwhvaDTmekaDawUdbkavcdthvaqcxfc98fhiinaiavfydbcbyd:m:H:cjbH:bjjjbbavc98fgvmbkaqc;Wbf8KjjjjbaOk:3ldrue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkarcualcdtalcFFFFi0EgDcbyd1:H:cjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbhkarcxfaryd2gxcdtfakBdbaraxcefgmBd2akaialavcbcbz:ejjjb8AarcxfamcdtfaDcbyd1:H:cjbHjjjjbbgiBdbaraxcdfgvBd2arcxfavcdtfcuaialaeadaqz:fjjjbgecltaecjjjjiGEcbyd1:H:cjbHjjjjbbgqBdbaqaeaiakalz:gjjjbaxcifhkdnadTmbaoaoNhocbhwabhlcbheindnaqaialydbgvcdtfydbcdtfIdbao9ETmbalclf8PdbhPabawcdtfgDavBdbaDclfaP83dbawcifhwkalcxfhlaecifgead6mbkkdnakTmbaxcdtarcxffcwfhlinalydbcbyd:m:H:cjbH:bjjjbbalc98fhlakcufgkmbkkarc;Wbf8Kjjjjbawk:WCoDud99vue99vuv998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:tjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd1:H:cjbHjjjjbbgxBdzawcdBd2adcd4adfhmceheinaegicetheaiam6mbkcbhPawcuaicdtgsaicFFFFi0Ecbyd1:H:cjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohexekcjjjj94hekaicufhAc:bwhCcbhXadhQcbhLinaeaCcufgiaeai9iEaPcefaeaP9kEhDdndnadTmbaDcuf:YhOaqhiaxheadhmindndnaiIdbaONJbbbZMgK:lJbbb9p9DTmbaK:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbh3cbh5indnaEaxa5cdtfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbaeaYSmbcehiinaEamaifaAGgmcdtfg8AydbgecuSmeaicefhiaeaY9hmbkka8AaYBdba3aecuSfh3a5cefg5ad9hmbxdkkazcFeasz:tjjjb8Acbh3kdnaQ:ZgKaH:taD:YgOaC:Y:tg8ENaX:Zg8Fa3:Zga:tNa8FaH:taOaP:Y:tghNaaaK:tNMggJbbbb9BmbaKa8F:taha8EaaaH:tNNNag:vaOMhOkaPaDa3ar0giEhPaXa3aiEhXdna3arSmbaDaCaiEgCaP9Rcd9imbdndnaLcl0mbdnaOJbbbZMgO:lJbbb9p9DTmbaO:Ohexdkcjjjj94hexekaPaCfcd9Theka3aQaiEhQaLcefgLcs9hmekkdndnaXmbcihicbhDxekcbhiawakcbyd1:H:cjbHjjjjbbg5BdKawclBd2aPcuf:YhKdndnadTmbaqhiaxheadhmindndnaiIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbhDcbh3indndndnaEaxa3cdtgCfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbcehiinaxaecdtgefydbaYSmdamaifheaicefhiaEaeaAGgmcdtfg8Aydbgecu9hmbkka8Aa3BdbaDhiaDcefhDxeka5aefydbhika5aCfaiBdba3cefg3ad9hmbkcuaDc32giaDc;j:KM;jb0EhexekazcFeasz:tjjjb8AcbhDcbhekawaecbyd1:H:cjbHjjjjbbgeBd3awcvBd2aecbaiz:tjjjbh8Aavcd4hxdnadTmbdnalTmbaxcdthEa5hYaqhealhmadhAina8AaYydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiamIdbaiIdxMUdxaiamclfIdbaiIdzMUdzaiamcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaYclfhYaecxfheamaEfhmaAcufgAmbxdkka5hmaqheadhYina8Aamydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKamclfhmaecxfheaYcufgYmbkkdnaDTmba8AhiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgmaOamIdbNUdbaicwfgmaOamIdbNUdbaicxfgmaOamIdbNUdbaiczfgmaOamIdbNUdbaicCfgmaOamIdbNUdbaic3fhiaecufgembkkcbhYawcuaDcdtgCaDcFFFFi0Egicbyd1:H:cjbHjjjjbbgeBdaawcoBd2awaicbyd1:H:cjbHjjjjbbgEBd8KaecFeaCz:tjjjbh3dnadTmbaoJbbjZJbbjZaK:vaPceSENgOaONhKaxcdthxalheinaKaec;8:G:cjbalEgmIdwa8Aa5ydbgAc32fgiIdC:tgOaONamIdbaiIdx:tgOaONamIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna3aAcdtgifgmydbcuSmbaEaifIdbaO9ETmekamaYBdbaEaifaOUdbka5clfh5aqcxfhqaeaxfheadaYcefgY9hmbkkaba3aCzMjjjb8Acrhikaicdthiawcxfc98fheinaeaifydbcbyd:m:H:cjbH:bjjjbbaic98fgimbkkawc;Wbf8KjjjjbaDk:Pdidui99ducbhi8Jjjjjbca9Rglcbyd1:G:cjbBdKalcb8Pdj:G:cjb83izalcbydN:G:cjbBdwalcb8Pd:m:G:cjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk9DeeuabcFeaicdtz:tjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Bidqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:tjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd1:H:cjbHjjjjbbgvBdxavcFeaoz:tjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkalydxcbyd:m:H:cjbH:bjjjbbalc;Wbf8Kjjjjbk9teiucbcbyd:q:H:cjbgeabcifc98GfgbBd:q:H:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:q:H:cjbgeabcrfc94GfgbBd:q:H:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd:q:H:cjbge9Rcifc98GaefgbBd:q:H:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk:Kedbcj:Gdk1eFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeebebbebbebebbbeebbbbbbbbbbbbeeeeeebebbeeebeebbbbebebbbbbbbbbbbbbbbbbbc1:Hdkxebbbdbbb:G:qbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(i(a),{}).then(function(g){t=g.instance,t.exports.__wasm_call_ctors()});function i(g){for(var M=new Uint8Array(g.length),y=0;y<g.length;++y){var w=g.charCodeAt(y);M[y]=w>96?w-97:w>64?w-39:w+4}for(var _=0,y=0;y<g.length;++y)M[_++]=M[y]<60?e[M[y]]:(M[y]-60)*64+M[++y];return M.buffer.slice(0,_)}function s(g){if(!g)throw new Error("Assertion failed")}function r(g){return new Uint8Array(g.buffer,g.byteOffset,g.byteLength)}function o(g,M,y,w){var _=t.exports.sbrk,T=_(y*4),v=_(y*w*4),A=new Uint8Array(t.exports.memory.buffer);A.set(r(M),v),g(T,v,y,w*4),A=new Uint8Array(t.exports.memory.buffer);var I=new Uint32Array(y);return new Uint8Array(I.buffer).set(A.subarray(T,T+y*4)),_(T-_(0)),I}function c(g,M,y){var w=t.exports.sbrk,_=w(M.length*4),T=w(y*4),v=new Uint8Array(t.exports.memory.buffer),A=r(M);v.set(A,_);var I=g(T,_,M.length,y);v=new Uint8Array(t.exports.memory.buffer);var k=new Uint32Array(y);new Uint8Array(k.buffer).set(v.subarray(T,T+y*4)),w(_-w(0));for(var F=0;F<M.length;++F)M[F]=k[M[F]];return[k,I]}function l(g){for(var M=0,y=0;y<g.length;++y){var w=g[y];M=M<w?w:M}return M}function d(g,M,y,w,_,T,v,A,I){var k=t.exports.sbrk,F=k(4),P=k(y*4),E=k(_*T),C=k(y*4),N=new Uint8Array(t.exports.memory.buffer);N.set(r(w),E),N.set(r(M),C);var U=g(P,C,y,E,_,T,v,A,I,F);N=new Uint8Array(t.exports.memory.buffer);var H=new Uint32Array(U);r(H).set(N.subarray(P,P+U*4));var L=new Float32Array(1);return r(L).set(N.subarray(F,F+4)),k(F-k(0)),[H,L[0]]}function b(g,M,y,w,_,T,v,A,I,k,F,P,E){var C=t.exports.sbrk,N=C(4),U=C(y*4),H=C(_*T),L=C(_*A),j=C(I.length*4),X=C(y*4),ae=k?C(_):0,se=new Uint8Array(t.exports.memory.buffer);se.set(r(w),H),se.set(r(v),L),se.set(r(I),j),se.set(r(M),X),k&&se.set(r(k),ae);var pe=g(U,X,y,H,_,T,L,A,j,I.length,ae,F,P,E,N);se=new Uint8Array(t.exports.memory.buffer);var xe=new Uint32Array(pe);r(xe).set(se.subarray(U,U+pe*4));var Le=new Float32Array(1);return r(Le).set(se.subarray(N,N+4)),C(N-C(0)),[xe,Le[0]]}function f(g,M,y,w,_,T,v,A,I,k,F,P,E){var C=t.exports.sbrk,N=C(4),U=C(_*T),H=C(_*A),L=C(I.length*4),j=C(y*4),X=k?C(_):0,ae=new Uint8Array(t.exports.memory.buffer);ae.set(r(w),U),ae.set(r(v),H),ae.set(r(I),L),ae.set(r(M),j),k&&ae.set(r(k),X);var se=g(j,y,U,_,T,H,A,L,I.length,X,F,P,E,N);ae=new Uint8Array(t.exports.memory.buffer),r(M).set(ae.subarray(j,j+se*4)),r(w).set(ae.subarray(U,U+_*T)),r(v).set(ae.subarray(H,H+_*A));var pe=new Float32Array(1);return r(pe).set(ae.subarray(N,N+4)),C(N-C(0)),[se,pe[0]]}function u(g,M,y,w){var _=t.exports.sbrk,T=_(y*w),v=new Uint8Array(t.exports.memory.buffer);v.set(r(M),T);var A=g(T,y,w);return _(T-_(0)),A}function m(g,M,y,w,_,T,v,A){var I=t.exports.sbrk,k=I(A*4),F=I(y*w),P=_?I(y*T):0,E=new Uint8Array(t.exports.memory.buffer);E.set(r(M),F),_&&E.set(r(_),P);var C=g(k,F,y,w,P,T,v,A);E=new Uint8Array(t.exports.memory.buffer);var N=new Uint32Array(C);return r(N).set(E.subarray(k,k+C*4)),I(k-I(0)),N}function x(g,M,y,w,_,T,v,A,I){var k=t.exports.sbrk,F=k(4),P=k(y*4),E=k(_*T),C=k(y*4),N=v?k(_):0,U=new Uint8Array(t.exports.memory.buffer);U.set(r(w),E),U.set(r(M),C),v&&U.set(r(v),N);var H=g(P,C,y,E,_,T,N,A,I,F);U=new Uint8Array(t.exports.memory.buffer);var L=new Uint32Array(H);r(L).set(U.subarray(P,P+H*4));var j=new Float32Array(1);return r(j).set(U.subarray(F,F+4)),k(F-k(0)),[L,j[0]]}function p(g,M,y,w,_,T,v){var A=t.exports.sbrk,I=A(y*4),k=A(_*T),F=A(y*4),P=new Uint8Array(t.exports.memory.buffer);P.set(r(w),k),P.set(r(M),F);var E=g(I,F,y,k,_,T,v);P=new Uint8Array(t.exports.memory.buffer);var C=new Uint32Array(E);return r(C).set(P.subarray(I,I+E*4)),A(I-A(0)),C}var h={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,_InternalDebug:1<<30};return{ready:n,supported:!0,compactMesh:function(g){s(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),s(g.length%3==0);var M=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g),y=c(t.exports.meshopt_optimizeVertexFetchRemap,M,l(g)+1);if(g!==M)for(var w=0;w<M.length;++w)g[w]=M[w];return y},generatePositionRemap:function(g,M){return s(g instanceof Float32Array),s(g.length%M==0),s(M>=3),o(t.exports.meshopt_generatePositionRemap,g,g.length/M,M)},simplify:function(g,M,y,w,_,T){s(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),s(g.length%3==0),s(M instanceof Float32Array),s(M.length%y==0),s(y>=3),s(w>=0&&w<=g.length),s(w%3==0),s(_>=0);for(var v=0,A=0;A<(T?T.length:0);++A)s(T[A]in h),v|=h[T[A]];var I=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g),k=d(t.exports.meshopt_simplify,I,g.length,M,M.length/y,y*4,w,_,v);return k[0]=g instanceof Uint32Array?k[0]:new g.constructor(k[0]),k},simplifyWithAttributes:function(g,M,y,w,_,T,v,A,I,k){s(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),s(g.length%3==0),s(M instanceof Float32Array),s(M.length%y==0),s(y>=3),s(w instanceof Float32Array),s(w.length==_*(M.length/y)),s(_>=0),s(v==null||v instanceof Uint8Array),s(v==null||v.length==M.length/y),s(A>=0&&A<=g.length),s(A%3==0),s(I>=0),s(Array.isArray(T)),s(_>=T.length),s(T.length<=32);for(var F=0;F<T.length;++F)s(T[F]>=0);for(var P=0,F=0;F<(k?k.length:0);++F)s(k[F]in h),P|=h[k[F]];var E=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g),C=b(t.exports.meshopt_simplifyWithAttributes,E,g.length,M,M.length/y,y*4,w,_*4,new Float32Array(T),v,A,I,P);return C[0]=g instanceof Uint32Array?C[0]:new g.constructor(C[0]),C},simplifyWithUpdate:function(g,M,y,w,_,T,v,A,I,k){s(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),s(g.length%3==0),s(M instanceof Float32Array),s(M.length%y==0),s(y>=3),s(w instanceof Float32Array),s(w.length==_*(M.length/y)),s(_>=0),s(v==null||v instanceof Uint8Array),s(v==null||v.length==M.length/y),s(A>=0&&A<=g.length),s(A%3==0),s(I>=0),s(Array.isArray(T)),s(_>=T.length),s(T.length<=32);for(var F=0;F<T.length;++F)s(T[F]>=0);for(var P=0,F=0;F<(k?k.length:0);++F)s(k[F]in h),P|=h[k[F]];var E=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g),C=f(t.exports.meshopt_simplifyWithUpdate,E,g.length,M,M.length/y,y*4,w,_*4,new Float32Array(T),v,A,I,P);if(g!==E)for(var F=0;F<C[0];++F)g[F]=E[F];return C},getScale:function(g,M){return s(g instanceof Float32Array),s(g.length%M==0),s(M>=3),u(t.exports.meshopt_simplifyScale,g,g.length/M,M*4)},simplifyPoints:function(g,M,y,w,_,T){return s(g instanceof Float32Array),s(g.length%M==0),s(M>=3),s(y>=0&&y<=g.length/M),w?(s(w instanceof Float32Array),s(w.length%_==0),s(_>=3),s(g.length/M==w.length/_),m(t.exports.meshopt_simplifyPoints,g,g.length/M,M*4,w,_*4,T||0,y)):m(t.exports.meshopt_simplifyPoints,g,g.length/M,M*4,void 0,0,0,y)},simplifySloppy:function(g,M,y,w,_,T){s(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),s(g.length%3==0),s(M instanceof Float32Array),s(M.length%y==0),s(y>=3),s(w==null||w instanceof Uint8Array),s(w==null||w.length==M.length/y),s(_>=0&&_<=g.length),s(_%3==0),s(T>=0);var v=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g),A=x(t.exports.meshopt_simplifySloppy,v,g.length,M,M.length/y,y*4,w,_,T);return A[0]=g instanceof Uint32Array?A[0]:new g.constructor(A[0]),A},simplifyPrune:function(g,M,y,w){s(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),s(g.length%3==0),s(M instanceof Float32Array),s(M.length%y==0),s(y>=3),s(w>=0);var _=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g),T=p(t.exports.meshopt_simplifyPrune,_,g.length,M,M.length/y,y*4,w);return T=g instanceof Uint32Array?T:new g.constructor(T),T}}})();var Wv=(function(){var a="b9H79Tebbbe:neP9Geueu9Geub9Gbb9Giuuueu9Gmuuuuuuuuuuu9999eu9Gouuuuuueu9Gruuuuuuub9Gxuuuuuuuuuuuueu9Gxuuuuuuuuuuu99eu9GPuuuuuuuuuuuuu99b9Gouuuuuub9Gwuuuuuuuub9Gvuuuuub9GluuuubiQXdilvorwDqokoqxmbiibeilve9Weiiviebeoweuecj:Gdkr;Zeqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9I919P29K9nW79O2Wt79c9V919U9KbeY9TW79O9V9Wt9F9I919P29K9nW79O2Wt7S2W94bd39TW79O9V9Wt9F9I919P29K9nW79O2Wt79t9W9Ht9P9H2bo39TW79O9V9Wt9F9J9V9T9W91tWJ2917tWV9c9V919U9K7bw39TW79O9V9Wt9F9J9V9T9W91tW9nW79O2Wt9c9V919U9K7bkE9TW79O9V9Wt9F9J9V9T9W91tW9t9W9OWVW9c9V919U9K7bxL9TW79O9V9Wt9F9V9Wt9P9T9P96W9nW79O2WtbPl79IV9RbsDwebcekdOAq;W:leXdbkIbabaec9:fgefcufae9Ugeabci9Uadfcufad9Ugbaeab0Ek:88JDPue99eux99due99euo99iu8Jjjjjbc:WD9Rgm8KjjjjbdndnalmbcbhPxekamc:Cwfcbc;Kbz:rjjjb8AcuaocdtgsaocFFFFi0Ehzcbyd;0:G:cjbhHdndnalcb9imbaoal9nmbamazaHHjjjjbbgHBd:CwamceBd;8wamazcbyd;0:G:cjbHjjjjbbgOBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;0:G:cjbHjjjjbbgABd:KwamciBd;8waihzalhsinaHazydbcdtfcbBdbazclfhzascufgsmbkaihzalhsinaHazydbcdtfgCaCydbcefBdbazclfhzascufgsmbkaihzalhCcbhXindnaHazydbcdtgQfgsydbcb9imbaOaQfaXBdbasasydbgQcjjjj94VBdbaQaXfhXkazclfhzaCcufgCmbkalci9UhLdnalci6mbcbhzaihsinascwfydbhCasclfydbhXaOasydbcdtfgQaQydbgQcefBdbaAaQcdtfazBdbaOaXcdtfgXaXydbgXcefBdbaAaXcdtfazBdbaOaCcdtfgCaCydbgCcefBdbaAaCcdtfazBdbascxfhsaLazcefgz9hmbkkaihzalhsindnaHazydbcdtgCfgXydbgQcu9kmbaXaQcFFFFrGgQBdbaOaCfgCaCydbaQ9RBdbkazclfhzascufgsmbxdkkamazaHHjjjjbbgHBd:CwamceBd;8wamazcbyd;0:G:cjbHjjjjbbgOBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;0:G:cjbHjjjjbbgABd:KwamciBd;8waHcbasz:rjjjbhXaihzalhsinaXazydbcdtfgCaCydbcefBdbazclfhzascufgsmbkalci9UhLdnaoTmbcbhzaOhsaXhCaohQinasazBdbasclfhsaCydbazfhzaCclfhCaQcufgQmbkkdnalci6mbcbhzaihsinascwfydbhCasclfydbhQaOasydbcdtfgKaKydbgKcefBdbaAaKcdtfazBdbaOaQcdtfgQaQydbgQcefBdbaAaQcdtfazBdbaOaCcdtfgCaCydbgCcefBdbaAaCcdtfazBdbascxfhsaLazcefgz9hmbkkaoTmbcbhzaohsinaOazfgCaCydbaXazfydb9RBdbazclfhzascufgsmbkkamaLcbyd;0:G:cjbHjjjjbbgzBd:OwamclBd;8wazcbaLz:rjjjbhYamcuaLcK2alcjjjjd0Ecbyd;0:G:cjbHjjjjbbg8ABd:SwamcvBd;8wJbbbbhEdnalci6g3mbarcd4hKaihsa8AhzaLhrJbbbbh5inavasclfydbaK2cdtfgCIdlh8EavasydbaK2cdtfgXIdlhEavascwfydbaK2cdtfgQIdlh8FaCIdwhaaXIdwhhaQIdwhgazaCIdbg8JaXIdbg8KMaQIdbg8LMJbbnn:vUdbazclfaXIdlaCIdlMaQIdlMJbbnn:vUdbaQIdwh8MaCIdwh8NaXIdwhyazcxfa8EaE:tg8Eagah:tggNaaah:tgaa8FaE:tghN:tgEJbbbbJbbjZa8Ja8K:tg8FahNa8Ea8La8K:tg8KN:tghahNaEaENaaa8KNa8FagN:tgEaENMMg8K:rg8E:va8KJbbbb9BEg8KNUdbazczfaEa8KNUdbazcCfaha8KNUdbazcwfa8Maya8NMMJbbnn:vUdba5a8EMh5ascxfhsazcKfhzarcufgrmbka5aL:Z:vJbbbZNhEkamcuaLcdtalcFFFF970Ecbyd;0:G:cjbHjjjjbbgCBd:WwamcoBd;8waq:Zhhdna3mbcbhzaChsinasazBdbasclfhsaLazcefgz9hmbkkaEahNhhamcuaLcltalcFFFFd0Ecbyd;0:G:cjbHjjjjbbg8PBd:0wamcrBd;8wcba8Pa8AaCaLcbz:djjjb8AJFFuuh8MJFFuuh8NJFFuuhydnalci6mbJFFuuhya8AhzaLhsJFFuuh8NJFFuuh8MinazcwfIdbgEa8Ma8MaE9EEh8MazclfIdbgEa8Na8NaE9EEh8NazIdbgEayayaE9EEhyazcKfhzascufgsmbkkah:rhEamaocetgzcuaocu9kEcbyd;0:G:cjbHjjjjbbgCBd:4wdndnaoal9nmbaihzalhsinaCazydbcetfcFFi87ebazclfhzascufgsmbxdkkaCcFeazz:rjjjb8AkaEJbbbZNh8JcuhIdnalci6mbcbhsJFFuuhEa8AhzcuhIinazcwfIdba8M:tghahNazIdbay:tghahNazclfIdba8N:tghahNMM:rghaEaIcuSahaE9DVgXEhEasaIaXEhIazcKfhzaLascefgs9hmbkkamczfcbcjwz:rjjjb8Aam9cb83iwam9cb83ibaxa8JNh8RJbbjZak:th8Lcbh8SJbbbbhRJbbbbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8Ycbh8ZcbhPinJbbbbhEdna8STmbJbbjZa8S:Z:vhEkJbbbbhhdna8Ya8YNa8Wa8WNa8Xa8XNMMg8KJbbbb9BmbJbbjZa8K:r:vhhka8VaENh8Ka8UaENh5aRaENh8EaIhLdndndndndna8SaPVTmbamydwg80Tmea8YahNh8Fa8XahNhaa8WahNhgaeamydbcdtfh81cbh3JFFuuhEcvhQcuhLindnaHa81a3cdtfydbcdtgzfydbgvTmbaAaOazfydbcdtfhsindndnaCaiasydbgKcx2fgzclfydbgrcetf8Vebcs4aCazydbgXcetf8Vebcs4faCazcwfydbglcetf8Vebcs4fgombcbhzxekcehzaHaXcdtfydbgXceSmbcehzaHarcdtfydbgrceSmbcehzaHalcdtfydbglceSmbdnarcdSaXcdSfalcdSfcd6mbaocefhzxekaocdfhzkdnazaQ9kmba8AaKcK2fgXIdwa8K:tghahNaXIdba8E:tghahNaXIdla5:tghahNMM:ra8J:va8LNJbbjZMJ9VO:d86JbbjZaXIdCa8FNaXIdxagNaaaXIdzNMMakN:tghahJ9VO:d869DENghaEazaQ6ahaE9DVgXEhEaKaLaXEhLazaQaXEhQkasclfhsavcufgvmbkka3cefg3a809hmbkkaLcu9hmekama8KUd:ODama5Ud:KDama8EUd:GDamcuBd:qDamcFFF;7rBdjDa8Pcba8AaYamc:GDfamc:qDfamcjDfz:ejjjbamyd:qDhLdndnaxJbbbb9ETmba8SaD6mbaLcuSmeceh3amIdjDa8R9EmixdkaLcu9hmekdna8STmbabaPcltfgHam8Piw83dwaHam8Pib83dbaPcefhPkc3hHinamc:CwfaHfydbcbyd;4:G:cjbH:bjjjbbaHc98fgHc989hmbxvkkcbh3a8Saq9pmbamydwaCaiaLcx2fgzydbcetf8Vebcs4aCazcwfydbcetf8Vebcs4faCazclfydbcetf8Vebcs4ffaw9nmekcbhzcbhsdna8ZTmbcbhsamczfhXinamczfascdtfaXydbgQBdbaXclfhXasaYaQfRbbTfhsa8Zcufg8ZmbkkamydwhlamydbhXam9cu83i:GDam9cu83i:ODam9cu83i:qDam9cu83i:yDinamcjDfazfcFFF;7rBdbazclfgzcz9hmbkasc;8easclfc:bd6Eg8Zcdth80dnalTmbaeaXcdtfhocbhrindnaHaoarcdtfydbcdtgzfydbgvTmbaAaOazfydbcdtfhscuhQcuhzinaHaiasydbgKcx2fgXclfydbcdtfydbaHaXydbcdtfydbfaHaXcwfydbcdtfydbfgXazaXaz6gXEhzaKaQaXEhQasclfhsavcufgvmbkaQcuSmba8AaQcK2fgsIdwa8M:tgEaENasIdbay:tgEaENasIdla8N:tgEaENMM:rhEcbhsindndnazamc:qDfasfgvydbgX6mbazaX9hmeaEamcjDfasfIdb9FTmekavazBdbamc:GDfasfaQBdbamcjDfasfaEUdbxdkasclfgscz9hmbkkarcefgral9hmbkkamczfa80fhQcbhzcbhsindnamc:GDfazfydbgXcuSmbaQascdtfaXBdbascefhskazclfgzcz9hmbkasa8Zfg8ZTmbJFFuuhhcuhKamczfhza8ZhvcuhQina8AazydbgXcK2fgsIdwa8M:tgEaENasIdbay:tgEaENasIdla8N:tgEaENMM:rhEdndnaHaiaXcx2fgsclfydbcdtfydbaHasydbcdtfydbfaHascwfydbcdtfydbfgsaQ6mbasaQ9hmeaEah9DTmekaEhhashQaXhKkazclfhzavcufgvmbkaKcuSmbaKhLkdnamaiaLcx2fgrydbarclfydbarcwfydbaCabaeadaPawaqa3z:fjjjbTmbaPcefhPJbbbbhRJbbbbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8YkcbhXinaAaOaraXcdtfydbcdtgsfydbcdtfgKhzaHasfgvydbgQhsdnaQTmbdninazydbaLSmeazclfhzascufgsTmdxbkkazaKaQcdtfc98fydbBdbavavydbcufBdbkaXcefgXci9hmbka8AaLcK2fgzIdbhEazIdlhhazIdwh8KazIdxh5azIdzh8EazIdCh8FaYaLfce86bba8Ya8FMh8Ya8Xa8EMh8Xa8Wa5Mh8Wa8Va8KMh8Va8UahMh8UaRaEMhRamydxh8Sxbkkamc:WDf8KjjjjbaPkjoivuv99lu8Jjjjjbca9Rgo8Kjjjjbdndnalcw0mbaiydbhraeabcitfgwalcdtciVBdlawarBdbdnalcd6mbaiclfhralcufhDawcxfhwinarydbhqawcuBdbawc98faqBdbawcwfhwarclfhraDcufgDmbkkalabfhwxekcbhqaocbBdKao9cb83izaocbBdwao9cb83ibJbbjZhkJbbjZhxinadaiaqcdtfydbcK2fhDcbhwinaoczfawfgraDawfIdbgmarIdbgP:tgsaxNaPMgPUdbaoawfgrasamaP:tNarIdbMUdbawclfgwcx9hmbkJbbjZakJbbjZMgk:vhxaqcefgqal9hmbkcbhradcbcecdaoIdlgmaoIdwgP9GEgwaoIdbgsaP9GEawasam9GEgzcdtgwfhHaoczfawfIdbhmaihwalhDinaiarcdtfgqydbhOaqawydbgABdbawaOBdbawclfhwaraHaAcK2fIdbam9DfhraDcufgDmbkdndnarcv6mbavc8X9kmbaralc98f6mekaiydbhraeabcitfgwalcdtciVBdlawarBdbaiclfhralcufhDawcxfhwinarydbhqawcuBdbawc98faqBdbawcwfhwarclfhraDcufgDmbkalabfhwxekaeabcitfgwamUdbawawydlc98GazVBdlabcefaeadaiaravcefgqz:djjjbhDawawydlciGaDabcu7fcdtVBdlaDaeadaiarcdtfalar9Raqz:djjjbhwkaocaf8Kjjjjbawk;Oddvue99dninabaecitfgrydlgwcd4gDTmednawciGgqci9hmbcihqdnawcl6mbabaecitfhbcbheawhqcehkindnaiabydbgDfRbbmbcbhkadaDcK2fgwIdwalIdw:tgxaxNawIdbalIdb:tgxaxNawIdlalIdl:tgxaxNMM:rgxaoIdb9DTmbaoaxUdbavaDBdbarydlhqkabcwfhbaecefgeaqcd46mbkakceGTmikaraqciGBdlskdnabcbaDalaqcdtfIdbarIdb:tgxJbbbb9FEgwaD7aecefgDfgecitfydlabawaDfgDcitfydlVci0mbaraqBdlkabaDadaialavaoz:ejjjbax:laoIdb9Fmbkkkjlevudndnabydwgxaladcetfgm8Vebcs4alaecetfgP8Vebgscs4falaicetfgz8Vebcs4ffaD0mbakmbcbhDabydxaq6mekavawcltfgxab8Pdw83dwaxab8Pdb83dbabydbhDdnabydwgwTmbaoaDcdtfhxawhsinalaxydbcetfcFFi87ebaxclfhxascufgsmbkkabaDawfBdbabydxhxab9cb83dwababydlaxci2fBdlaP8VebhscehDcbhxkdnascztcz91cu9kmbabaxcefBdwaPax87ebaoabydbcdtfaxcdtfaeBdbkdnam8Uebcu9kmbababydwgxcefBdwamax87ebaoabydbcdtfaxcdtfadBdbkdnaz8Uebcu9kmbababydwgxcefBdwazax87ebaoabydbcdtfaxcdtfaiBdbkarabydlfabydxci2faPRbb86bbarabydlfabydxci2fcefamRbb86bbarabydlfabydxci2fcdfazRbb86bbababydxcefBdxaDk:mPrHue99eue99eue99iu8Jjjjjbc;W;Gb9Rgx8KjjjjbdndnalmbcbhmxekcbhPaxc:m;Gbfcbc;Kbz:rjjjb8Aaxcualci9UgscltascjjjjiGEcbyd;0:G:cjbHjjjjbbgzBd:m9GaxceBd;S9GaxcuascK2gHcKfalcpFFFe0Ecbyd;0:G:cjbHjjjjbbgOBd:q9GaxcdBd;S9Gdnalci6gAmbarcd4hCascdthXaOhQazhLinavaiaPcx2fgrydwaC2cdtfhKavarydlaC2cdtfhYavarydbaC2cdtfh8AcbhraLhEinaQarfgma8Aarfg3Idbg5aYarfg8EIdbg8Fa5a8F9DEg5UdbamaKarfgaIdbg8Fa5a8Fa59DEg8FUdbamcxfgma3Idbg5a8EIdbgha5ah9EEg5UdbamaaIdbgha5aha59EEg5UdbaEa8Fa5MJbbbZNUdbaEaXfhEarclfgrcx9hmbkaQcKfhQaLclfhLaPcefgPas9hmbkkaOaHfgr9cb83dbar9cb83dzar9cb83dwaxcuascx2gralc:bjjjl0Ecbyd;0:G:cjbHjjjjbbgHBdN9GaxciBd;S9GascdthgazarfhvaxcwVhPaxclVhCaHh8Jazh8KcbhLinaxcbcj;Gbz:rjjjbhEaLas2cdthadnaAmba8Khrash3inaEarydbgmc8F91cjjjj94Vam7gmcQ4cx2fg8Ea8EydwcefBdwaEamcd4cFrGcx2fg8Ea8EydbcefBdbaEamcx4cFrGcx2fgmamydlcefBdlarclfhra3cufg3mbkkazaafh8AaHaafhXcbhmcbh3cbh8EcbhainaEamfgrydbhQara3BdbarcwfgKydbhYaKaaBdbarclfgrydbhKara8EBdbaQa3fh3aYaafhaaKa8Efh8Eamcxfgmcj;Gb9hmbkdnaAmbcbhravhminamarBdbamclfhmasarcefgr9hmbkavhrashminaEa8Aarydbg3cdtfydbg8Ec8F91a8E7cd4cFrGcx2fg8Ea8Eydbg8EcefBdbaXa8Ecdtfa3Bdbarclfhramcufgmmbka8JhrashminaCa8Aarydbg3cdtfydbg8Ec8F91a8E7cx4cFrGcx2fg8Ea8Eydbg8EcefBdbava8Ecdtfa3BdbarclfhramcufgmmbkavhrashminaPa8Aarydbg3cdtfydbg8Ec8F91cjjjj94Va8E7cQ4cx2fg8Ea8Eydbg8EcefBdbaXa8Ecdtfa3Bdbarclfhramcufgmmbkka8Jagfh8Ja8Kagfh8KaLcefgLci9hmbkaEaocetgrcuaocu9kEcbyd;0:G:cjbHjjjjbbgKBd:y9GaEclBd;S9Gdndnaoal9nmbaihralhminaKarydbcetfcFFi87ebarclfhramcufgmmbxdkkaKcFearz:rjjjb8Akcbh8EaEascbyd;0:G:cjbHjjjjbbg8ABd:C9GaOaHaHascdtfaHascitfa8AascbazaKaiawaDaqakz:hjjjbdndnalci6mba8Ahrashmina8EarRbbfh8EarcefhramcufgmmbkaE9cb83iwaE9cb83ibalawc9:fgrfcufar9UgrasaDfcufaD9Ugmaram0EhYcbhmcbhra8Ehaincbh3dnarTmba8AarfRbbceSh3kamaEaiaHydbcx2fgQydbaQclfydbaQcwfydbaKabaeadamawaqa3a3ce7a8EaY9nVaaamfaY6VGz:fjjjbfhmaHclfhHaaa8AarfRbb9Rhaasarcefgr9hmbkaEydxTmeabamcltfgraE8Piw83dwaraE8Pib83dbamcefhmxekaE9cb83iwaE9cb83ibcbhmkczhrinaEc:m;Gbfarfydbcbyd;4:G:cjbH:bjjjbbarc98fgrc989hmbkkaxc;W;Gbf8Kjjjjbamk:wKDQue99iue99iul9:euw99iu8Jjjjjbc;qb9RgP8Kjjjjbaxhsaxhzdndnavax0gHmbdnavTmbcbhOaehzavhAinawaDazydbcx2fgCcwfydbcetfgX8VebhQawaCclfydbcetfgL8VebhKawaCydbcetfgC8VebhYaXce87ebaLce87ebaCce87ebaOaKcs4aYcs4faQcs4ffhOazclfhzaAcufgAmbkaehzavhAinawaDazydbcx2fgCcwfydbcetfcFFi87ebawaCclfydbcetfcFFi87ebawaCydbcetfcFFi87ebazclfhzaAcufgAmbkcehzaqhsaOaq0mekalce86bbalcefcbavcufz:rjjjb8AxekaPaiBdxaPadBdwaPaeBdlavakaqci9Ug8Aaka8Aak6EaHEgK9RhEaxaK9Rh3aKcufh5aKceth8EaKcdtgCc98fh8FavcitgOaC9Rarfc98fhaascufhhavcufhgaraOfh8JJbbjZas:Y:vh8KcbazceakaxSEg8Lcdtg8M9Rh8NJFFuuhycuh8PcbhIcbh8RinaPclfa8RcdtfydbhQaPcb8Pd:y:G:cjbg8S83i9iaPcb8Pd:q:G:cjbgR83inaPcb8Pd1:G:cjbg8U83iUaPcb8Pdj:G:cjbg8V83i8WaPa8S83iyaPaR83iaaPa8U83iKaPa8V83izaQavcdtgYfh8WcbhXinabaQaXcdtgLfydbcK2fhAcbhzinaPc8WfazfgCaAazfgOIdbg8XaCIdbg8Ya8Xa8Y9DEUdbaCczfgCaOcxfIdbg8XaCIdbg8Ya8Xa8Y9EEUdbazclfgzcx9hmbkaba8WaXcu7cdtfydbcK2fhAcbhzaPIdUh8ZaPId9ih80aPId80h81aPId9ehBaPId8Wh83aPIdnhUinaPczfazfgCaAazfgOIdbg8XaCIdbg8Ya8Xa8Y9DEUdbaCczfgCaOcxfIdbg8XaCIdbg8Ya8Xa8Y9EEUdbazclfgzcx9hmbkaraLfgzaBa81:tg8Xa80a8Z:tg8YNaUa83:tg8Za8XNa8Za8YNMMUdbazaYfaPId8KaPIdC:tg8XaPIdyaPIdK:tg8YNaPIdaaPIdz:tg8Za8XNa8Za8YNMMUdbaXcefgXav9hmbkcbh85dnaHmbcbhAaQhza8JhCavhXinawaDazydbcx2fgOcwfydbcetfgL8Vebh8WawaOclfydbcetfg858Vebh86awaOydbcetfgO8Vebh87aLce87eba85ce87ebaOce87ebaCaAa86cs4a87cs4fa8Wcs4ffgABdbazclfhzaCclfhCaXcufgXmbkavhCinawaDaQydbcx2fgzcwfydbcetfcFFi87ebawazclfydbcetfcFFi87ebawazydbcetfcFFi87ebaQclfhQaCcufgCmbka8Jh85kdndndndndndndndndndndnava8E6mba8Eax9nmeavavaK9UgzaK29Raza320mda5aE9pmqa85Th87ceh8WaEhQxwka5ag9pmDa8Eax9nmixokavaK6mea5aE9pmwcehQaEhXa85Tmixlka5ag6mlxrka5ag9pmokcbhQaghXa85mekJFFuuh8XcbhLa5hzindnazcefgCaK6mbaQavaC9RgOaK6GmbarazcdtfIdbg8YaC:YNaravaz9RcdtfaYfc94fIdbg8ZaO:YNMg80a8X9Embdndna8KaOahf:YNg81:lJbbb9p9DTmba81:OhAxekcjjjj94hAka8ZasaA2aO9R:YNh8Zdndna8Kazasf:YNg81:lJbbb9p9DTmba81:OhOxekcjjjj94hOkamasaO2aC9R:Ya8YNa8ZMNa80Mg8Ya8Xa8Ya8X9DgOEh8XaCaLaOEhLkaza8LfgzaX6mbxlkkJFFuuh8XcbhLaEhCaahAa8FhOaKhzindnazaK6mbaQaCaK6GmbaraOfIdbg8Yaz:YNaAIdbg8ZaC:YNMg80a8X9Embdndna8Ka85aOfydbgYahf:YNg81:lJbbb9p9DTmba81:Oh8Wxekcjjjj94h8Wkamasa8W2aY9R:Yg81a8YNa8Za81NMNa80Mg8Ya8Xa8Ya8X9DgYEh8XazaLaYEhLkaCa8L9RhCaAa8NfhAaOa8MfhOaza8LfgzcufaX6mbxikka85Th87cbh8WaghQkJFFuuh8XcbhLaEhCaahAa8FhOaKhzindnazazaK9UgXaK29RaXa320mbdna8WTmbaCaCaK9UgXaK29RaXa320mekaraOfIdbg8Yaz:YNaAIdbg8ZaC:YNMg80a8X9EmbazhXaChYdna87mba85aOfydbgXhYkdndna8KaYahf:YNg81:lJbbb9p9DTmba81:Oh86xekcjjjj94h86ka8Zasa862aY9R:YNh8Zdndna8KaXahf:YNg81:lJbbb9p9DTmba81:OhYxekcjjjj94hYkamasaY2aX9R:Ya8YNa8ZMNa80Mg8Ya8Xa8Ya8X9DgXEh8XazaLaXEhLkaCa8L9RhCaAa8NfhAaOa8MfhOaza8LfgzcufaQ6mbkkaLTmba8Xay9DTmba8XhyaLhIa8Rh8Pka8Rcefg8Rci9hmbkdndnaoc8X9kmba8Pcb9omeka8Acufh85cbhYindndndnavaY9RaxaYaxfav0Eg8WTmbcbhAaeaYcdtfgzhCa8WhXinawaDaCydbcx2fgOcwfydbcetfgQ8VebhbawaOclfydbcetfgL8VebhrawaOydbcetfgO8VebhKaQce87ebaLce87ebaOce87ebaAarcs4aKcs4fabcs4ffhAaCclfhCaXcufgXmbka8WhOinawaDazydbcx2fgCcwfydbcetfcFFi87ebawaCclfydbcetfcFFi87ebawaCydbcetfcFFi87ebazclfhzaOcufgOmbkaAaq0mekalaYfgzce86bbazcefcba8Wcufz:rjjjb8AxekalaYfgzce86bbazcefcba85z:rjjjb8Aa8Ah8Wka8WaYfgYav9pmdxbkkaravcdtg8WfhLdnaITmbaPclfa8PcdtfydbhzaIhCinaLazydbfcb86bbazclfhzaCcufgCmbkkdnavaI9nmbaPclfa8PcdtfydbaIcdtfhzavaI9RhCinaLazydbfce86bbazclfhzaCcufgCmbkkcbhYindnaYa8PSmbcbhzaraPclfaYcdtfydbgKa8Wz:qjjjbhCavhXaIhOinaKaOazaLaCydbgQfRbbgAEcdtfaQBdbaCclfhCaOaAfhOazaA9RcefhzaXcufgXmbkkaYcefgYci9hmbkabaeadaialaIaocefgCarawaDaqakaxamz:hjjjbabaeaIcdtgzfadazfaiazfalaIfavaI9RaCarawaDaqakaxamz:hjjjbkaPc;qbf8Kjjjjbk:Seeru8Jjjjjbc:q;ab9Rgo8Kjjjjbaoc:q8WfcFecjzz:rjjjb8AcbhrdnadTmbaehwadhDinaoarcdtfawydbgqBdbaoc:q8WfaqcFiGcdtfgkydbhxakaqBdbawclfhwaraxaq9hfhraDcufgDmbkkabaeadaoaraiavz:jjjjbaoc:q;abf8Kjjjjbk;Sqloud99euD998Jjjjjbc:W;ab9Rgr8KjjjjbdndnadTmbaocd4hwcbhDcbhqindnavaeclfydbaw2cdtfgkIdbavaeydbaw2cdtfgxIdbgm:tgPavaecwfydbaw2cdtfgsIdlaxIdlgz:tgHNakIdlaz:tgOasIdbam:tgAN:tgCaCNaOasIdwaxIdwgX:tgQNakIdwaX:tgOaHN:tgHaHNaOaANaPaQN:tgPaPNMMgOJbbbb9Bmbarc8WfaDcltfgkaCaO:rgO:vgCUdwakaPaO:vgPUdlakaHaO:vgHUdbakaCaXNaHamNazaPNMM:mUdxaDcefhDkaecxfheaqcifgqad6mbkab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbaDTmearcbBd8Sar9cb83iKar9cb83izarczfavalaoarc8Sfcbcraiz:kjjjbarIdKhQarIdChLarIdzhKar9cb83iwar9cb83ibararc8WfaDczarc8Sfcbcicbz:kjjjbJbbbbhmdnarIdwgzazNarIdbgHaHNarIdlgXaXNMMgCJbbbb9BmbJbbjZaC:r:vhmkazamNhCaXamNhXaHamNhHJbbjZhmarc8WfheaDhvinaecwfIdbaCNaeIdbaHNaXaeclfIdbNMMgzamazam9DEhmaeczfheavcufgvmbkabaQUdwabaLUdlabaKUdbabarId3UdxdndnamJ;n;m;m899FmbJbbbbhzarc8WfheinaecxfIdbaQaecwfIdbgPNaKaeIdbgONaLaeclfIdbgANMMMaCaPNaHaONaXaANMM:vgPazaPaz9EEhzaeczfheaDcufgDmbkabaCUd8KabaXUdaabaHUd3abaQaCazN:tUdKabaLaXazN:tUdCabaKaHazN:tUdzabJbbjZamamN:t:rgmUdydndnaCJbbj:;aCJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aCJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohexekcjjjj94hekabae86b8UdndnaXJbbj:;aXJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aXJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohvxekcjjjj94hvkabav86bRdndnaHJbbj:;aHJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aHJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohwxekcjjjj94hwkabaw86b8SdndnaecKtcK91:YJbb;:9c:vaC:t:lavcKtcK91:YJbb;:9c:vaX:t:lawcKtcK91:YJbb;:9c:vaH:t:lamMMMJbb;:9cNJbbjZMgm:lJbbb9p9DTmbam:Ohexekcjjjj94hekaecFbaecFb9iEhexekabcjjj;8iBdycFbhekabae86b8Vxekab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbkarc:W;abf8Kjjjjbk;7woDuo99eue99euv998Jjjjjbcje9Rgw8Kjjjjbawc;abfcbaocdtgDz:rjjjb8Aawc;GbfcbaDz:rjjjb8AawcafhDawhqaohkinaqcFFF97BdbaDcFFF;7rBdbaqclfhqaDclfhDakcufgkmbkavcd4hxaicd4hmdnadTmbaocx2hPcbhsinashzdnarTmbarascdtfydbhzkaeazam2cdtfgDIdwhHaDIdlhOaDIdbhAalazax2cdtfIdbhCcbhDawcafhqawc;Gbfhvawhkawc;abfhiinaCaDc:O:G:cjbfIdbaHNaDc:G:G:cjbfIdbaANaDc:K:G:cjbfIdbaONMMgXMhQazhLdnaXaC:tgXaqIdbgK9DgYmbavydbhLkavaLBdbazhLdnaQakIdbg8A9EmbaiydbhLa8AhQkaiaLBdbakaQUdbaqaXaKaYEUdbaiclfhiakclfhkavclfhvaqclfhqaPaDcxfgD9hmbkascefgsad9hmbkkJbbbbhQcbhLawc;GbfhDawc;abfhqcbhkinalaqydbgvax2cdtfIdbalaDydbgiax2cdtfIdbaeavam2cdtfgvIdwaeaiam2cdtfgiIdw:tgCaCNavIdbaiIdb:tgCaCNavIdlaiIdl:tgCaCNMM:rMMgCaQaCaQ9EgvEhQakaLavEhLaqclfhqaDclfhDaoakcefgk9hmbkJbbbbhCdnaeawc;abfaLcdtgqfydbgkam2cdtfgDIdwaeawc;Gbfaqfydbgvam2cdtfgqIdwgH:tgXaXNaDIdbaqIdbgA:tg8Aa8ANaDIdlaqIdlgE:tgOaONMMgKJbbbb9ETmbaK:rgCalakax2cdtfIdbMalavax2cdtfIdb:taCaCM:vhCkaQJbbbZNhKaXaCNaHMhHaOaCNaEMhOa8AaCNaAMhAdnadTmbcbhqarhkinaqhDdnarTmbakydbhDkdnalaDax2cdtfIdbg3aeaDam2cdtfgDIdwaH:tgQaQNaDIdbaA:tgCaCNaDIdlaO:tgXaXNMMg5:rgEMg8EaK9ETmbJbbbbh8Adna5Jbbbb9ETmba8EaK:taEaEM:vh8Aka8AaQNaHMhHa8AaXNaOMhOa8AaCNaAMhAa3aKaEMMJbbbZNhKkakclfhkadaqcefgq9hmbkkabaKUdxabaHUdwabaOUdlabaAUdbawcjef8Kjjjjbk:reevu8Jjjjjbcj8W9Rgr8Kjjjjbaici2hwcbhDdnaiTmbarhiawhqinaiaeadRbbgkcdtfydbBdbaDakcefgkaDak0EhDaiclfhiadcefhdaqcufgqmbkkabarawaeaDalaoz:jjjjbarcj8Wf8Kjjjjbk:Eeeeu8Jjjjjbca9Rgo8Kjjjjbab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbdnadTmbaocbBd3ao9cb83iwao9cb83ibaoaeadaialaoc3falEavcbalEcrcbz:kjjjbabao8Pib83dbabao8Piw83dwkaocaf8Kjjjjbk::meQu8Jjjjjbcjz9Rgv8KjjjjbcbhoavcjPfcbaez:rjjjb8Aavcjxfcbaez:rjjjb8AdnaiTmbadhoaihrinavcjxfaoRbbfgwawRbbcef86bbavcjxfaocefRbbfgwawRbbcef86bbavcjxfaocdfRbbfgwawRbbcef86bbaocifhoarcufgrmbkcbhDcjehoadhqcehkindndnalTmbcbhxcuhmaqhrakhwcuhPinawcufamaoavcjPfarcefRbbgsfRbb9RcFeGgzci6aoavcjPfarRbbgHfRbb9RcFeGgOci6faoavcjPfarcdfRbbgAfRbb9RcFeGgCci6fgXcOtaOcFr7azaCf9RcwtVavcjxfaAfRbbgzavcjxfaHfRbbgHavcjxfasfRbbgsaHas6Egsazas6EcFe7VgsaP9kgzEhmaXcd6gHaxcefgOal9iVce9hmdasaPazEhPaxaOaHEhxarcifhrawai6hsawcefhwasmbxdkkcuhmaqhrakhwcuhxinawcufamaoavcjPfarcefRbbfRbb9RcFeGci6aoavcjPfarRbbfRbb9RcFeGci6faoavcjPfarcdfRbbfRbb9RcFeGci6fgPax9kgsEhmaPce0meaPaxasEhxarcifhrawai6hPawcefhwaPmbkkadamci2fgrcdfRbbhwarcefRbbhxarRbbhPadaDci2fgrcifaramaD9Rci2zNjjjb8AaPavcjPffaocefgo86bbaPavcjxffgmamRbbcuf86bbaxavcjPffao86bbaxavcjxffgmamRbbcuf86bbarcdfaw86bbarcefax86bbaraP86bbawavcjPffao86bbawavcjxffgrarRbbcuf86bbaqcifhqakcefhkaDcefgDai9hmbkcbhzdnalcb9mmbcbhsavcjPfcbaez:rjjjb8Aadcvfhlinadasci2fgxcefgDRbbhoaxcdfgqRbbhrdndnavcjPfaxRbbgmfRbbmbavcjPfarfRbbhwdndndnavcjPfaofRbbTmbawcFeGTmexikawcFeGmdascefgAai9pmdasc980mdascifhQcbhLarcFeGhCamcFeGhXalhwcbhKcbhYinawcufRbbhPawRbbhOcehkdndnawc9:fRbbgHao9hmbaPcFeGamSmekdnaPcFeGao9hmbaOcFeGamSmekaHamSaOcFeGaoSGhkkceh8AaYceGhYdndnaHar9hmbaPcFeGaoSmekdnaPcFeGar9hmbaOcFeGaoSmekaHaoSaOcFeGarSGh8AkakaYVhYaLaHcFeGgHaXSaPcFeGgPaCSGaPaXSaOcFeGgPaCSGVaHaCSaPaXSGVVhLa8AaKceGVhKdnaAcefgPai9pmbawcifhwaAaQ6hHaPhAaHmekkaYTmeaKmekarhwaohPaohHarhOamhrxdkdnaYTaLVceGTmbaYaKTVaLVceGmekamhwarhParhHamhOaohrxekaohwamhPamhHaohOkavcjPfarfce86bbavcjPfawfce86bbaxaH86bbaqar86bbaDaO86bbavcjPfaPfce86bbalcifhlascefgsai9hmbkkavcFeaecetz:rjjjbhwaici2hrindnawadRbbgmcetfgx8Uebgocu9kmbaxaz87ebawcjlfazcdtfabamcdtfydbBdbazhoazcefhzkadao86bbadcefhdarcufgrmbkazcdthokabavcjlfaoz:qjjjb8Aavcjzf8KjjjjbkObabaiaeadcbz:njjjbk9teiucbcbyd;8:G:cjbgeabcifc98GfgbBd;8:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;8:G:cjbgeabcrfc94GfgbBd;8:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;8:G:cjbge9Rcifc98GaefgbBd;8:G:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk:3qeludndnadch6mbadTmeabaead;8qbbabskabaeSmbdnaeadabfgi9Rcbadcet9R0mbadTmeabaead;8qbbabskaeab7ciGhldndndnabae9pmbdnalTmbadhvabhixikdnabciGmbadhvabhixdkadTmiabaeRbb86bbadcufhvdnabcefgiciGmbaecefhexdkavTmiabaeRbe86beadc9:fhvdnabcdfgiciGmbaecdfhexdkavTmiabaeRbd86bdadc99fhvdnabcifgiciGmbaecifhexdkavTmiabaeRbi86biabclfhiaeclfheadc98fhvxekdnalmbdnaiciGTmbadTmlabadcufgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc9:fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc99fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc98fgdfaeadfRbb86bbkadcl6mbdnadc98fgocxGcxSmbaocd4cefciGhiaec98fhlabc98fhvinavadfaladfydbBdbadc98fhdaicufgimbkkaocx6mbaec9Wfhvabc9WfhoinaoadfgicxfavadfglcxfydbBdbaicwfalcwfydbBdbaiclfalclfydbBdbaialydbBdbadc9Wfgdci0mbkkadTmdadhidnadciGglTmbaecufhvabcufhoadhiinaoaifavaifRbb86bbaicufhialcufglmbkkadcl6mdaec98fhlabc98fhvinavaifgecifalaifgdcifRbb86bbaecdfadcdfRbb86bbaecefadcefRbb86bbaeadRbb86bbaic98fgimbxikkavcl6mbdnavc98fglc3Gc3Smbavalcd4cefcrGgdcdt9RhvinaiaeydbBdbaeclfheaiclfhiadcufgdmbkkalc36mbinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfaeczfydbBdbaicCfaecCfydbBdbaicKfaecKfydbBdbaic3faec3fydbBdbaecafheaicafhiavc9Gfgvci0mbkkavTmbdndnavcrGgdmbavhlxekavc94GhlinaiaeRbb86bbaicefhiaecefheadcufgdmbkkavcw6mbinaiaeRbb86bbaicefaecefRbb86bbaicdfaecdfRbb86bbaicifaecifRbb86bbaiclfaeclfRbb86bbaicvfaecvfRbb86bbaicofaecofRbb86bbaicrfaecrfRbb86bbaicwfhiaecwfhealc94fglmbkkabkk:pedbcj:GdktFFuuFFuuFFuubbbbFFuFFFuFFFuFbbbbbbjZbbbbbbbbbbbbbbjZbbbbbbbbbbbbbbjZ86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;bc;0:Gdkxebbbdbbbj:qbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(i(a),{}).then(function(x){t=x.instance,t.exports.__wasm_call_ctors()});function i(x){for(var p=new Uint8Array(x.length),h=0;h<x.length;++h){var g=x.charCodeAt(h);p[h]=g>96?g-97:g>64?g-39:g+4}for(var M=0,h=0;h<x.length;++h)p[M++]=p[h]<60?e[p[h]]:(p[h]-60)*64+p[++h];return p.buffer.slice(0,M)}function s(x){if(!x)throw new Error("Assertion failed")}function r(x){return new Uint8Array(x.buffer,x.byteOffset,x.byteLength)}var o=48,c=16;function l(x,p){var h=x.meshlets[p*4+0],g=x.meshlets[p*4+1],M=x.meshlets[p*4+2],y=x.meshlets[p*4+3];return{vertices:x.vertices.subarray(h,h+M),triangles:x.triangles.subarray(g,g+y*3)}}function d(x,p,h,g,M,y,w,_,T,v){var A=t.exports.sbrk,I=t.exports.meshopt_buildMeshletsBound(p.length,y,w),k=A(I*c),F=A(p.length*4),P=A(p.length),E=A(p.byteLength),C=A(h.byteLength),N=new Uint8Array(t.exports.memory.buffer);N.set(r(p),E),N.set(r(h),C);var U=x(k,F,P,E,p.length,C,g,M,y,w,_,T,v);N=new Uint8Array(t.exports.memory.buffer);for(var H=N.subarray(k,k+U*c),L=new Uint32Array(H.buffer,H.byteOffset,H.byteLength/4).slice(),j=0;j<U;++j){var X=L[j*4+0],ae=L[j*4+1],g=L[j*4+2],se=L[j*4+3];t.exports.meshopt_optimizeMeshlet(F+X*4,P+ae,se,g)}var pe=U?L[(U-1)*4+0]+L[(U-1)*4+2]:0,xe=U?L[(U-1)*4+1]+L[(U-1)*4+3]*3:0,Le={meshlets:L,vertices:new Uint32Array(N.buffer,F,pe).slice(),triangles:new Uint8Array(N.buffer,P,xe).slice(),meshletCount:U};return A(k-A(0)),Le}function b(x){var p=new Float32Array(t.exports.memory.buffer,x,o/4);return{centerX:p[0],centerY:p[1],centerZ:p[2],radius:p[3],coneApexX:p[4],coneApexY:p[5],coneApexZ:p[6],coneAxisX:p[7],coneAxisY:p[8],coneAxisZ:p[9],coneCutoff:p[10]}}function f(x,p,h,g){var M=t.exports.sbrk,y=[],w=M(p.byteLength),_=M(x.vertices.byteLength),T=M(x.triangles.byteLength),v=M(o),A=new Uint8Array(t.exports.memory.buffer);A.set(r(p),w),A.set(r(x.vertices),_),A.set(r(x.triangles),T);for(var I=0;I<x.meshletCount;++I){var k=x.meshlets[I*4+0],F=x.meshlets[I*4+1],P=x.meshlets[I*4+3];t.exports.meshopt_computeMeshletBounds(v,_+k*4,T+F,P,w,h,g),y.push(b(v))}return M(w-M(0)),y}function u(x,p,h,g){var M=t.exports.sbrk,y=M(o),w=M(x.byteLength),_=M(p.byteLength),T=new Uint8Array(t.exports.memory.buffer);T.set(r(x),w),T.set(r(p),_),t.exports.meshopt_computeClusterBounds(y,w,x.length,_,h,g);var v=b(y);return M(y-M(0)),v}function m(x,p,h,g,M){var y=t.exports.sbrk,w=y(o),_=y(x.byteLength),T=g?y(g.byteLength):0,v=new Uint8Array(t.exports.memory.buffer);v.set(r(x),_),g&&v.set(r(g),T),t.exports.meshopt_computeSphereBounds(w,_,p,h,T,g?M:0);var A=b(w);return y(w-y(0)),A}return{ready:n,supported:!0,buildMeshlets:function(x,p,h,g,M,y){s(x.length%3==0),s(p instanceof Float32Array),s(p.length%h==0),s(h>=3),s(g>=3&&g<=256),s(M>=1&&M<=512),y=y||0;var w=x.BYTES_PER_ELEMENT==4?x:new Uint32Array(x);return d(t.exports.meshopt_buildMeshletsFlex,w,p,p.length/h,h*4,g,M,M,y,0)},buildMeshletsFlex:function(x,p,h,g,M,y,w,_){s(x.length%3==0),s(p instanceof Float32Array),s(p.length%h==0),s(h>=3),s(g>=3&&g<=256),s(M>=1&&y<=512),s(M<=y),w=w||0,_=_||0;var T=x.BYTES_PER_ELEMENT==4?x:new Uint32Array(x);return d(t.exports.meshopt_buildMeshletsFlex,T,p,p.length/h,h*4,g,M,y,w,_)},buildMeshletsSpatial:function(x,p,h,g,M,y,w){s(x.length%3==0),s(p instanceof Float32Array),s(p.length%h==0),s(h>=3),s(g>=3&&g<=256),s(M>=1&&y<=512),s(M<=y),w=w||0;var _=x.BYTES_PER_ELEMENT==4?x:new Uint32Array(x);return d(t.exports.meshopt_buildMeshletsSpatial,_,p,p.length/h,h*4,g,M,y,w)},extractMeshlet:function(x,p){return s(p>=0&&p<x.meshletCount),l(x,p)},computeClusterBounds:function(x,p,h){s(x.length%3==0),s(x.length/3<=512),s(p instanceof Float32Array),s(p.length%h==0),s(h>=3);var g=x.BYTES_PER_ELEMENT==4?x:new Uint32Array(x);return u(g,p,p.length/h,h*4)},computeMeshletBounds:function(x,p,h){return s(p instanceof Float32Array),s(p.length%h==0),s(h>=3),f(x,p,p.length/h,h*4)},computeSphereBounds:function(x,p,h,g){return s(x instanceof Float32Array),s(x.length%p==0),s(p>=3),s(!h||h instanceof Float32Array),s(!h||h.length%g==0),s(!h||g>=1),s(!h||x.length/p==h.length/g),g=g||0,m(x,x.length/p,p*4,h,g*4)}}})();var kg=[[.975,.95],[.975,.917],[.975,.936],[.676,.975],[.975,.951],[.975,.878],[.451,.975],[.923,.975],[.975,.561],[.975,.466],[.975,.369],[.975,.095],[.975,.78],[.975,.574],[.975,.576],[.975,.665]];function Pg(a){let e=a.name,t=a.id;return/日轮 · 叶簇|摇金 · 叶梢/.test(e)?12+t%4:/湖岚 · (山林|小林)/.test(e)?[0,1,2,5][t%4]:/湖岚 · (樟栎|杉松|乌桕)/.test(e)?10:/湖岚 · (庭竹|榛灌)/.test(e)?8+t%2:/湖岚 · 芦汀/.test(e)?11:/Forest_pine|^塔柏 ·/.test(e)?6:/^(榉木 ·|花木 ·)/.test(e)?[0,1,2,5][t%4]:/^(银杏 ·|学宫 [|] 古枫 ·)/.test(e)?4:/^灌木 ·/.test(e)?8+t%2:/柳条|垂柳/.test(e)?7:/林带 · 远树|街心 · 落叶乔木群|环路 · 遮荫|成片林|林组|远林组/.test(e)?10:/乔木 · 远林/.test(e)?2+t%2:/西城? · 乔木|Forest_(canopy|far|shade)|林缘 · (榉树|老樟|多枝|晚樱|黄栌|山枫)|行道 · (悬铃木|黄尖朴|国槐|秋日栾树)/.test(e)?/秋日|山枫|黄栌/.test(e)||e.endsWith("186")||e.endsWith("82")?4:/shade/.test(e)?t%2:[0,1,1,2,3,5][t%6]:/Forest_shrub|林下 · 分枝灌|低枝 · 女贞组|乔木 · 低灌/.test(e)?8+t%2:/花涧 · 混色宿根|林缘近景 · 软叶|长风 · 穗草带|花境 · 四时草木/.test(e)?11:-1}function ld(a){let e=Pg(a);if(e<0)return;a.card=e,a.plant=!0,a.flags|=1,a.small=!1,a.bias=e>=12?1.63:1.34;let t=[],n=[],i=[],s=[],r=[],o=[],c=a.hi[0]-a.lo[0],l=a.hi[1]-a.lo[1],d=a.hi[2]-a.lo[2],b=[(a.hi[0]+a.lo[0])/2,(a.hi[1]+a.lo[1])/2,a.lo[2]],[f,u]=kg[e],m=(e%4+.5)*.25,x=(Math.floor(e/4)+.5)*.25,p=(f+.012)*.125,h=(u+.012)*.125,g=e===10||e===11?0:a.id%6*.817;function M(v,A,I,k,F,P){t.push(v+b[0],A+b[1],I+b[2]),n.push(0,0,1),i.push(-e-1),s.push(m+k*p,x+F*h),r.push(Math.max(.36,Math.min(1,P)))}let y=e===11?2:e>=12||e===10?3:4,w=e>=12||e===10,_=e>=12?2:3;for(let v=0;v<y;v++){let A=g+Math.PI*v/y,I=Math.cos(A),k=Math.sin(A),F=t.length/3,P=d*(1-.034*(v%3)),E=e<8?1.097:1.03;for(let C=0;C<=_;C++){let N=2*C/_-1,U=Math.cos(N*1.57)*.177*(v%2?1:-1),H=c*((I*N+k*U)*.5*E),L=l*((k*N-I*U)*.5*E);if(M(H,L,-d*.014,N,-1,.51),M(H+Math.sin(A)*c*.041,L-Math.cos(A)*l*.041,P,v%2?-N:N,1,.99),v%2&&(s[s.length-4]=m-N*p),C){let j=F+(C-1)*2;o.push(j,j+2,j+3,j,j+3,j+1)}}}if(e!==11){let v=t.length/3,A=e<8?.789:.572;for(let[I,k]of[[-1,-1],[1,-1],[1,1],[-1,1]])M(c*I*.49,l*k*.49,(A-.127)*d,I,k,.81);M(0,0,Math.min(.996,A+.174)*d,0,0,1);for(let I=0;I<4;I++)o.push(v+I,v+(I+1)%4,v+4)}let T=new Tt;for(let[v,A,I]of[["position",t,3],["normal",n,3],["uv",s,2],["materialId",i,1],["tone",r,1]])T.setAttribute(v,new Ct(A,I));T.setIndex(o),T.computeBoundingSphere(),a.impostor=T,a.cardCount=o.length/3,e!==11&&(a.top=T.clone(),a.top.setDrawRange(o.length-12,12))}var ro=(a,e,t)=>Math.max(e,Math.min(t,a));var ns=(a,e)=>a*1048576+e;var Fg=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],oo=(a,e,t,n)=>a.clone().set(e,t,n),Sa=a=>a&&Number.isFinite(a.x)&&Number.isFinite(a.y)&&Number.isFinite(a.z);function hd(a,e){if(a-=4250,e-=1500,Math.abs(a)>2484||Math.abs(e)>1937)return!1;let t=Math.atan2(e/1750,a/2250)+Math.PI/2,n=1+.038*Math.sin(4*t)+.026*Math.sin(6*t)+.01*Math.sin(13*t)+.006*Math.sin(23*t);if(Math.hypot(a/2250,e/1750)>n*1.001)return!1;let i=Math.atan2(e/400,a/500),s=i+Math.PI/2,r=1+.069*Math.sin(5*s)+.037*Math.sin(8*i)+.015*Math.sin(12*i)+.008*Math.sin(21*s);return Math.hypot(a/500,e/400)>r*.941}var Kc=class{constructor(e,t){this.lines=new Map,this.blocks=new Map,this.wide=[];for(let n of e){let i=Math.max(.09,Number(n.width)/2),s=n.line;if(!(!Array.isArray(s)||!(i>0)||!Number.isFinite(i)))for(let r=1;r<s.length;r++){let o=s[r-1],c=s[r],l=c[0]-o[0],d=c[1]-o[1],b=c[2]-o[2],f=Math.hypot(l,d);if(!(f>1e-7)||!Number.isFinite(f+b+o[2]))continue;let u=Math.ceil(f/24),m=l/u,x=d/u,p=Math.abs(b)/f;if(p>1.65&&Math.abs(b)>.297)continue;let h=i-Math.min(.156,i*.224);for(let g=0;g<u;g++){let M=o[0]+m*g,y=o[1]+x*g,w=o[2]+b*g/u,_={x:M,y,z:w,dx:m,dy:x,dz:b/u,half:h,dd:1/(m*m+x*x),slope:p,first:r===1&&!g,last:r===s.length-1&&g===u-1},T=i+.39;this.put(this.lines,Math.min(M,M+m)-T,Math.min(y,y+x)-T,Math.max(M,M+m)+T,Math.max(y,y+x)+T,_)}}}for(let n of t){if(!n||n.length<6||!n.every(Number.isFinite))continue;let i={x0:Math.min(n[0],n[2]),y0:Math.min(n[1],n[3]),x1:Math.max(n[0],n[2]),y1:Math.max(n[1],n[3]),z0:Math.min(n[4],n[5]),z1:Math.max(n[4],n[5])};(i.x1-i.x0+8)*(i.y1-i.y0+8)>128e3?this.wide.push(i):this.put(this.blocks,i.x0-.29,i.y0-.29,i.x1+.29,i.y1+.29,i)}}put(e,t,n,i,s,r){for(let o=Math.floor(t/8);o<=Math.floor(i/8);o++)for(let c=Math.floor(n/8);c<=Math.floor(s/8);c++){let l=ns(o,c),d=e.get(l);d||e.set(l,d=[]),d.push(r)}}},dd=(a,e)=>ns(Math.floor(a/8),Math.floor(e/8)),Yc=class{constructor(){this.byId=new Map,this.fine=new Map,this.coarse=new Map,this.any=new Set,this.buffers=[],this.offsets=[],this.stamp=0}remove(e){let t=this.byId.get(e);if(!t)return!1;for(let n of t)n.set.delete(n),n.map&&!n.set.size&&n.map.delete(n.key);return this.byId.delete(e),this.buffers.length=this.offsets.length=0,!0}attach(e,t,n,i){let s=i?.elements||i||Fg;if(!t||t.length%3||n&&n.length%3||s.length!==16)throw new TypeError("Expected xyz positions, triangle indices, and a Matrix4");let r=t.length/3,o=new Float64Array(t.length);for(let h=0;h<t.length;h+=3){let g=t[h],M=t[h+1],y=t[h+2];o[h]=s[0]*g+s[4]*M+s[8]*y+s[12],o[h+1]=s[1]*g+s[5]*M+s[9]*y+s[13],o[h+2]=s[2]*g+s[6]*M+s[10]*y+s[14]}let c=Math.floor((n?n.length:r)/3),l=new Float64Array(c*18),d=new Uint32Array(c),b=new Map,f=new Map,u=[],m=0;for(let h=0;h<c;h++){let g=h*3,M=n?n[g]:g,y=n?n[g+1]:g+1,w=n?n[g+2]:g+2;if(M>=r||y>=r||w>=r)continue;let _=m*18;for(let X=0;X<3;X++)l[_+X]=o[M*3+X],l[_+X+3]=o[y*3+X],l[_+X+6]=o[w*3+X];let T=l[_+3]-l[_],v=l[_+4]-l[_+1],A=l[_+5]-l[_+2],I=l[_+6]-l[_],k=l[_+7]-l[_+1],F=l[_+8]-l[_+2],P=v*F-A*k,E=A*I-T*F,C=T*k-v*I,N=Math.sqrt(P*P+E*E+C*C);if(!(N>1e-11)||!Number.isFinite(N))continue;l[_+9]=P/N,l[_+10]=E/N,l[_+11]=C/N;for(let X=0;X<3;X++)l[_+12+X]=Math.min(l[_+X],l[_+3+X],l[_+6+X]),l[_+15+X]=Math.max(l[_+X],l[_+3+X],l[_+6+X]);m++;let U=l[_+15]-l[_+12],H=l[_+16]-l[_+13],L=Math.max(U,H)>13?16:2;if(Math.max(U,H)>440||(U+16)*(H+16)>32768){u.push(_);continue}let j=L===2?b:f;for(let X=Math.floor((l[_+12]-1e-7)/L);X<=Math.floor((l[_+15]+1e-7)/L);X++)for(let ae=Math.floor((l[_+13]-1e-7)/L);ae<=Math.floor((l[_+16]+1e-7)/L);ae++){let se=ns(X,ae),pe=j.get(se);pe||j.set(se,pe=[]),pe.push(_)}}this.remove(e);let x=[],p=(h,g,M)=>{let y=M?M.get(h):this.any;y||M.set(h,y=new Set);let w={set:y,key:h,map:M,data:l,seen:d,list:Uint32Array.from(g)};y.add(w),x.push(w)};for(let[h,g]of b)p(h,g,this.fine);for(let[h,g]of f)p(h,g,this.coarse);return u.length&&p(null,u,null),m&&this.byId.set(e,x),m}collect(e){if(e)for(let t of e){let{data:n,seen:i,list:s}=t;for(let r=0;r<s.length;r++){let o=s[r],c=o/18;i[c]!==this.stamp&&(i[c]=this.stamp,!(n[o+12]>this.x1||n[o+15]<this.x0||n[o+13]>this.y1||n[o+16]<this.y0||n[o+14]>this.z1||n[o+17]<this.z0)&&(this.buffers.push(n),this.offsets.push(o)))}}}scan(e,t){let n=Math.floor(this.x0/t),i=Math.floor(this.x1/t),s=Math.floor(this.y0/t),r=Math.floor(this.y1/t);if((i-n+1)*(r-s+1)>e.size+250)for(let o of e.values())this.collect(o);else for(let o=n;o<=i;o++)for(let c=s;c<=r;c++)this.collect(e.get(ns(o,c)))}query(e,t,n,i,s,r){if(this.buffers.length=this.offsets.length=0,!!this.byId.size){if(++this.stamp===4294967295){for(let o of this.byId.values())o[0].seen.fill(0);this.stamp=1}this.x0=e,this.x1=i,this.y0=t,this.y1=s,this.z0=n,this.z1=r,this.collect(this.any),this.scan(this.fine,2),this.scan(this.coarse,16)}}};function ud(a,e,t,n,i){let s=Math.abs(a[e+9]),r=Math.abs(a[e+10]),o=Math.abs(a[e+11]),c=e,l=e+1,d=t,b=n;o<Math.max(s,r)&&(s>r?(c=e+2,d=i):(l=e+2,b=i));let f=(a[c+3]-a[c])*(b-a[l])-(a[l+3]-a[l])*(d-a[c]),u=(a[c+6]-a[c+3])*(b-a[l+3])-(a[l+6]-a[l+3])*(d-a[c+3]),m=(a[c]-a[c+6])*(b-a[l+6])-(a[l]-a[l+6])*(d-a[c+6]);return f>-1e-7&&u>-1e-7&&m>-1e-7||f<1e-7&&u<1e-7&&m<1e-7}function fd(a,e,t,n,i,s){let r=0;for(let o=0,c=t-1;o<t;c=o++){let l=e+3*c,d=e+3*o,b=a[l+2],f=a[d+2],u=i*(b-n)>=0,m=i*(f-n)>=0;if(u!==m){let x=(n-b)/(f-b);s[r++]=a[l]+x*(a[d]-a[l]),s[r++]=a[l+1]+x*(a[d+1]-a[l+1]),s[r++]=n}m&&(s[r++]=a[d],s[r++]=a[d+1],s[r++]=f)}return r/3}function Ng(a,e,t,n,i,s,r,o,c){let l=0,d=o;for(let b=0;b<3;b++){let f=(b===0?a.x0:b===1?a.y0:a.z0)-c,u=(b===0?a.x1:b===1?a.y1:a.z1)+c,m=b===0?e:b===1?t:n,x=b===0?i:b===1?s:r;if(Math.abs(x)<1e-7){if(m<f||m>u)return o}else{let p=(f-m)/x,h=(u-m)/x;if(l=Math.max(l,Math.min(p,h)),d=Math.min(d,Math.max(p,h)),d<l)return o}}return l}function Dg(a,e,t,n,i,s,r,o,c,l){let d=a[e+9],b=a[e+10],f=a[e+11],u=d*(t-a[e])+b*(n-a[e+1])+f*(i-a[e+2]),m=d*s+b*r+f*o;if(Math.abs(u)>l&&(u*m>=0||Math.abs(u)-l>Math.abs(m)*c))return c;if(u*m<0){let x=Math.max(0,(Math.abs(u)-l)/Math.abs(m)),p=u+m*x;if(x<=c&&ud(a,e,t+s*x-d*p,n+r*x-b*p,i+o*x-f*p))return x}for(let x=0;x<3;x++){let p=e+3*x,h=e+3*((x+1)%3),g=a[h]-a[p],M=a[h+1]-a[p+1],y=a[h+2]-a[p+2],w=t-a[p],_=n-a[p+1],T=i-a[p+2],v=g*g+M*M+y*y;if(v<1e-7*1e-7)continue;let A=g*w+M*_+y*T,I=g*s+M*r+y*o,k=w*s+_*r+T*o,F=w*w+_*_+T*T-l*l,P=1-I*I/v,E=k-A*I/v,C=F-A*A/v,N=E*E-P*C;if(P>1e-7&&E<0&&N>=0){let U=Math.max(0,(-E-Math.sqrt(N))/P),H=A+I*U;U<c&&H>=0&&H<=v&&(c=U)}N=k*k-F,k<0&&N>=0&&(c=Math.min(c,Math.max(0,-k-Math.sqrt(N))))}return c}var co=class{constructor({paths:e=[],blockers:t=[]}={}){this.plan=new Kc(e,t),this.tris=new Yc,this._low=new Float64Array(18),this._high=new Float64Array(18),this._nx=this._ny=0,this._depth=0,this._ground=0,this._onPath=!1,this._nearWater=!1,this._narrow=!1,this._wallSet=new Set}attach(e,t,n,i){return this.tris.attach(e,t,n,i)}detach(e){return this.tris.remove(e)}_path(e,t,n,i,s,r){let o=this.plan.lines.get(dd(e,t)),c=!1,l=1/0,d=1/0;if(this._nx=this._ny=0,this._narrow=!1,o)for(let b of o){let f=((e-b.x)*b.dx+(t-b.y)*b.dy)*b.dd,u=ro(f,0,1),m=b.z+b.dz*u,x=m-n;if(x>i||x<-s||r&&m<6.185)continue;let p=e-(b.x+u*b.dx),h=t-(b.y+u*b.dy),g=p*p+h*h,M=b.half;if((r||b.slope>.14)&&(b.first&&f<0||b.last&&f>1)&&Math.abs(f-u)/Math.sqrt(b.dd)>.143&&(M=.143),g>M*M+1e-7){if(!c&&g<(M+.292)**2){let w=Math.sqrt(g);w-M<d&&(d=w-M,this._nx=-p/w,this._ny=-h/w)}continue}let y=g+.085*x*x;y<l&&(c=!0,l=y,this._ground=m,this._narrow=b.half<.76)}return c}_surface(e,t,n,i=.297,s=.35){let r=hd(e,t);this._nearWater=r;let o=this._path(e,t,n,i,s,r);if(this._onPath=o,o)return!0;if(r)return!1;let{offsets:c,buffers:l}=this.tris,d=1/0;for(let b=0;b<c.length;b++){let f=l[b],u=c[b],m=f[u+11];if(Math.abs(m)<.681||e<f[u+12]-1e-7||e>f[u+15]+1e-7||t<f[u+13]-1e-7||t>f[u+16]+1e-7)continue;let x=f[u+2]-(f[u+9]*(e-f[u])+f[u+10]*(t-f[u+1]))/m,p=x-n;if(p>i||p<-s||!ud(f,u,e,t,x)||x>0&&r&&x<6.2)continue;let h=-x;h<d&&(d=h,this._ground=x)}return d!==1/0}_contact(e,t,n){n>this._depth&&(this._nx=e,this._ny=t,this._depth=n)}_block(e,t,n,i,s,r){if(e.z0>=s||e.z1<=i)return;let o=t-ro(t,e.x0,e.x1),c=n-ro(n,e.y0,e.y1),l=o*o+c*c;if(!(l>=r*r))if(l>1e-7*1e-7){let d=Math.sqrt(l);this._contact(o/d,c/d,r-d)}else{let d=t-e.x0,b=e.x1-t,f=n-e.y0,u=e.y1-n,m=Math.min(d,b,f,u);this._contact(m===d?-1:m===b?1:0,m===f&&m!==d&&m!==b?-1:m===u&&m!==d&&m!==b?1:0,r+m)}}_obstacle(e,t,n,i,s,r,o){if(e[t+17]<=s||e[t+14]>=r||n+o<=e[t+12]||n-o>=e[t+15]||i+o<=e[t+13]||i-o>=e[t+16])return;let c=fd(e,t,3,s,1,this._low);if(c<2||(c=fd(this._low,0,c,r,-1,this._high),c<2))return;let l=this._high,d=0,b=0,f=1/0,u=!1,m=!1,x=0,p=0;for(let g=0,M=c-1;g<c;M=g++){let y=l[3*M],w=l[3*M+1],_=l[3*g]-y,T=l[3*g+1]-w,v=n-y,A=i-w,I=_*A-T*v;I>1e-7?u=!0:I<-1e-7&&(m=!0);let k=_*_+T*T;if(k<1e-14)continue;let F=ro((v*_+A*T)/k,0,1),P=v-_*F,E=A-T*F,C=P*P+E*E;C<f&&(f=C,d=P,b=E,x=-T,p=_)}let h=Math.abs(e[t+11])>1e-7&&!(u&&m);if(!(!h&&f>=o*o))if(f>1e-7*1e-7&&Number.isFinite(f)){let g=Math.sqrt(f),M=h?-1/g:1/g;this._contact(d*M,b*M,h?o+g:o-g)}else{let g=Math.hypot(x,p)||1;this._contact(x/g,p/g,o)}}_clear(e,t,n){let i=n+.297,s=n+1.775,r=this._narrow?.171:.205;this._depth=0,this._nx=this._ny=0;let o=this.plan.blocks.get(dd(e,t));if(o)for(let d of o)this._block(d,e,t,i,s,r);for(let d of this.plan.wide)this._block(d,e,t,i,s,r);let{offsets:c,buffers:l}=this.tris;for(let d=0;d<c.length;d++)this._obstacle(l[d],c[d],e,t,i,s,r);return this._depth<1e-5}_probe(e){let{x:t,y:n,z:i}=e;return this.tris.query(t-.205,n-.205,i-.35,t+.205,n+.205,i+1.775+.297),this._surface(t,n,i)}floor(e){return Sa(e)?this._probe(e)?this._ground:e.z:0}safe(e){return!!(Sa(e)&&this._probe(e)&&this._clear(e.x,e.y,this._ground))}recover(e,t){if(!Sa(e))return null;let{x:n,y:i,z:s}=e,r=b=>Sa(b)&&Math.abs(b.z-s)<.29&&this.safe(b)&&Math.abs(this._ground-s)<.29;if(r(t)&&Math.hypot(t.x-n,t.y-i)<.39)return oo(e,t.x,t.y,this._ground);if(!this._probe(e)||this._clear(n,i,this._ground))return null;let o=this._nx,c=this._ny,l=Math.hypot(o,c);if(!(l>1e-6))return null;let d=e.clone();for(let b of[.044,.091,.145,.219,.274])if(d.set(n+o*b/l,i+c*b/l,s),r(d))return d.z=this._ground,d;return null}_landing(e,t,n){return this._depth=0,this._surface(e,t,n)?this._clear(e,t,this._ground)?this._ground:NaN:NaN}step(e,t,n){if(!Sa(e))return e.clone();let{x:i,y:s,z:r}=e,o=Number(t?.x??0),c=Number(t?.y??0),l=Math.hypot(o,c);if(!Number.isFinite(l))return e.clone();if(this._probe(e)&&(r=this._ground),l<1e-7)return oo(e,i,s,r);let d=Math.max(1,Math.ceil(l/.107),Math.min(10,Math.ceil((Number.isFinite(n)?n:0)/.041))),b=o/d,f=c/d,u=.205+.112;for(let m=0;m<d;m++){this.tris.query(i-u,s-u,r-.35,i+u,s+u,r+1.775+.297);let x=b,p=f,h=this._landing(i+x,s+p,r);if(!Number.isFinite(h)){let g=this._nx,M=this._ny,y=this._depth,w=g*x+M*p;if(w<-1e-7){let _=y>0?Math.min(-w,y+34e-6):-w;x+=_*g,p+=_*M,h=this._landing(i+x,s+p,r),!Number.isFinite(h)&&y>0&&(x=b-w*g,p=f-w*M,h=this._landing(i+x,s+p,r))}if(!Number.isFinite(h))for(let _=0;_<2;_++){let T=_?Math.abs(b)<Math.abs(f):Math.abs(b)>=Math.abs(f);if(x=T?b:0,p=T?0:f,!(x*x+p*p<1e-7*1e-7)&&(h=this._landing(i+x,s+p,r),Number.isFinite(h)))break}if(!Number.isFinite(h)){let _=0,T=1,v=r;for(let A=0;A<5;A++){let I=(_+T)*.5,k=this._landing(i+b*I,s+f*I,r);Number.isFinite(k)?(_=I,v=k):T=I}i+=b*_,s+=f*_,r=v;break}}if(Math.abs(x)+Math.abs(p)<1e-7)break;i+=x,s+=p,r=h}return oo(e,i,s,r)}camera(e,t){if(!Sa(e)||!Sa(t))return e.clone();let{x:n,y:i,z:s}=e,r=t.x-n,o=t.y-i,c=t.z-s,l=Math.hypot(r,o,c);if(l<1e-7)return t.clone();let d=r/l,b=o/l,f=c/l,u=Math.min(n,t.x)-.153,m=Math.max(n,t.x)+.153,x=Math.min(i,t.y)-.153,p=Math.max(i,t.y)+.153,h=l,g=this._wallSet;g.clear();for(let P of this.plan.wide)g.add(P);let M=Math.floor(u/8),y=Math.floor(m/8),w=Math.floor(x/8),_=Math.floor(p/8);if((y-M+1)*(_-w+1)<this.plan.blocks.size+128)for(let P=M;P<=y;P++)for(let E=w;E<=_;E++){let C=this.plan.blocks.get(ns(P,E));if(C)for(let N of C)g.add(N)}else for(let P of this.plan.blocks.values())for(let E of P)g.add(E);for(let P of g)h=Ng(P,n,i,s,d,b,f,h,.153);this.tris.query(u,x,Math.min(s,t.z)-.153,m,p,Math.max(s,t.z)+.153);let{offsets:T,buffers:v}=this.tris;for(let P=0;P<T.length&&h>0;P++)h=Dg(v[P],T[P],n,i,s,d,b,f,h,.153);let A=s-1.57,I=!1,k=Math.max(1,Math.ceil(h/.18));for(let P=0;P<=k&&h>0;P++){let E=h*P/k,C=n+d*E,N=i+b*E,U=s+f*E,H=hd(C,N);if(H&&U<6+.153){h=Math.max(0,E-h/k);break}if(this._path(C,N,A,I?.317:.574,I?.375:.492,H)&&(I=!0,A=this._ground,U<A+.153)){h=Math.max(0,E-h/k);break}}if(h>=l)return t.clone();let F=Math.max(0,h-.018);return oo(e,n+d*F,i+b*F,s+f*F)}};var pd=Math.sqrt,Bt=Math.max,gn=Math.min,Zc=a=>new Promise(e=>setTimeout(e,a));async function $c(a,e=null){let t=!e,n=t?3:2,i=a.startsWith("layout-");if(!/^(scene|(layout|g)-[0-9a-f]{14})\.bin$/.test(a))throw Error("城市资源编号无效");for(let s=0;s<n;s++){let r=new AbortController,o=r.signal,c=()=>r.abort(),l=setTimeout(c,(i?23500:t?12300:19400)+s*3e3);e&&e.addEventListener("abort",c,{once:!0});try{if(e?.aborted)throw new DOMException("Cancelled","AbortError");let d="./city/"+a+(s?"?retry="+s:a==="scene.bin"?"?v=1227a":""),b=await fetch(d,{signal:o,cache:s?"reload":a==="scene.bin"?"no-cache":"default",priority:t?"high":"auto"});if(!b.ok)throw Error("资源 "+b.status+" · "+a);let f=await b.arrayBuffer();if(!f.byteLength)throw Error("未收到城市数据");if(new Uint8Array(f)[0]!==31)return f;let u=new Blob([f]).stream().pipeThrough(new DecompressionStream("gzip"));return await new Response(u).arrayBuffer()}catch(d){if(e?.aborted||s+1===n)throw d;await Zc(390*2**s)}finally{clearTimeout(l),e&&e.removeEventListener("abort",c)}}}async function _d(){return await so.ready,JSON.parse(new TextDecoder().decode(await $c("scene.bin")))}function Ug(a,e,t,n){let i=new DataView(a.buffer,a.byteOffset+e,24),s=i.getUint8(5),r=i.getUint32(8,!0),o=i.getUint32(12,!0),c=i.getUint32(16,!0),l=i.getUint32(20,!0),d=e+24,b=new Uint8Array(r*s),f=new Uint32Array(o);so.decodeVertexBuffer(b,r,s,a.subarray(d,d+c)),so.decodeIndexBuffer(new Uint8Array(f.buffer),o,4,a.subarray(d+c,d+c+l));let u=s===16,m=s===20,x=t.lo,p=t.hi.map((P,E)=>(P-x[E])/(u?16777215:65535)),h=new Uint16Array(b.buffer),g=new Int8Array(b.buffer),M=new Float32Array(r*3),y=new Int8Array(r*3),w=new Uint8Array(r),_=new Uint16Array(r),T=new Uint8Array(r),v=m?new Uint8Array(r*4):null,A=m?new Uint8Array(r*4):null,I=!1;for(let P=0,E=0;P<r;P++,E+=s){let C=E>>1;for(let U=0;U<3;U++)M[3*P+U]=x[U]+p[U]*(u?h[C+U]*256+b[E+12+U]:h[C+U]),y[3*P+U]=g[E+8+U];let N=_[P]=h[C+3];if(w[P]=b[E+11],n[N]===2&&t.kind!=="plant"&&t.kind!=="traffic"&&t.kind!=="person"&&!m&&!(t.flags&32)&&(T[P]=1,I=!0),m)for(let U=0;U<4;U++)v[P*4+U]=b[E+12+U],A[P*4+U]=b[E+16+U]}let k=new Tt;k.setAttribute("position",new ut(M,3)),k.setAttribute("normal",new ut(y,3,!0)),k.setAttribute("materialId",new ut(_,1)),k.setAttribute("tone",new ut(w,1,!0)),m&&(k.setAttribute("joint",new ut(v,4)),k.setAttribute("weight",new ut(A,4,!0)));let F=f;if(I){let P=0;for(let U=0;U<o;U+=3)T[f[U]]&&(P+=3);let E=new Uint32Array(o),C=0,N=o-P;for(let U=0;U<o;U+=3){let H=T[f[U]],L=H?N:C;E[L]=f[U],E[L+1]=f[U+1],E[L+2]=f[U+2],H?N+=3:C+=3}o>P&&k.addGroup(0,o-P,0),P&&k.addGroup(o-P,P,1),F=E}return k.setIndex(new ut(r<65535?new Uint16Array(F):F,1)),k.userData={hasGlass:I,bytes:r*(18+(m?8:0))+o*(r<65535?2:4)},k.boundingBox=new rn(new V(...t.lo),new V(...t.hi)),k.boundingSphere=k.boundingBox.getBoundingSphere(new pn),[k,d+c+l]}var Qc=class{constructor(e,t){this.db=e,this.onload=t,this.types=e.palette.map(n=>n[12]),this.state=e.blocks.map(([n,i],s)=>({name:n,len:i,n:s,state:0,score:0,next:0,tries:0,loadedAt:0,keys:[],size:0})),this.epoch=1,this.active=new Set,this.ready=new Map,this.running=0,this.queue=new Set,this.bytes=0,this.received=0,this.failure=0,this.maxMemory=matchMedia("(pointer:coarse)").matches?175*1024*1024:500*1024*1024}get(e,t){let n=this.ready.get(e*8+t);return n&&(this.state[n.block].last=performance.now()),n?.geometry}request(e,t,n){let i=this.state[this.db.archive[e].lods[t][1]];if(i.epoch=this.epoch,i.state===2){i.last=performance.now();return}i.state===1||i.next>performance.now()||(i.score=Bt(i.score,n),this.queue.add(i))}pump(){if(this.running>=6||!this.queue.size)return;let e=Array.from(this.queue).sort((t,n)=>n.score-t.score);for(let t of e){if(this.running>=6)break;this.queue.delete(t),t.state===0&&(this.running++,t.state=1,t.score=0,t.controller=new AbortController,this.active.add(t),this.load(t).catch(n=>{if(t.controller.signal.aborted){t.state=0,t.next=0,this.onload();return}t.tries<2&&console.warn("重试",t.n,n.message),t.state=0,t.tries++,t.next=performance.now()+gn(3e4,650*2**t.tries),t.tries===3&&this.failure++,this.onload()}).finally(()=>{this.running--,this.active.delete(t),t.controller=null,this.pump()}))}}async load(e){let t=await $c(e.name,e.controller.signal),n=new Uint8Array(t),i=new DataView(t),s=0,r=performance.now(),o=[];if(!t.byteLength)throw Error("无几何数据");for(;this.inDecode;)await Zc(1);this.inDecode=!0;try{for(;s<n.length;){let c=i.getUint32(s,!0),l=i.getUint8(s+4),d=this.db.archive[c];if(!d||d.lods[l]?.[1]!==e.n||i.getUint32(s+12,!0)!==d.lods[l][0]*3)throw Error("街区数据不一致");if(e.controller.signal.aborted)throw new DOMException("Cancelled","AbortError");let[b,f]=Ug(n,s,d,this.types),u=c*8+l;o.push([u,b]),s=f,performance.now()-r>5&&s<n.length&&(await Zc(0),r=performance.now())}if(s!==n.length)throw Error("街区数据不完整");for(let[c,l]of o)this.ready.set(c,{geometry:l,block:e.n}),e.keys.push(c),e.size+=l.userData.bytes}finally{this.inDecode=!1}e.last=performance.now(),e.state=2,this.bytes+=e.size,this.received+=e.len,e.tries>=3&&(this.failure=Bt(0,this.failure-1)),e.tries=0,e.next=0,this.onload()}release(){if(this.bytes<this.maxMemory)return;let e=performance.now(),t=this.state.filter(n=>n.state===2&&e-n.last>7500).sort((n,i)=>n.last-i.last);for(let n of t){if(this.bytes<this.maxMemory*.85)break;for(let i of n.keys)this.ready.get(i)?.geometry.dispose(),this.ready.delete(i);this.bytes-=n.size,n.state=0,n.keys=[],n.size=0}}};function bd(a,e,t){let n=e*13+1;return t.set(a[n],a[n+1],a[n+2],a[n+3],a[n+4],a[n+5],a[n+6],a[n+7],a[n+8],a[n+9],a[n+10],a[n+11],0,0,0,1)}var md=new Ke,gd=new V,xd=new xa,yd=new Ke,vd=[{cut:4.1,lod:.58,budget:835e3,calls:438,ratio:.85},{cut:1.86,lod:1,budget:2e6,calls:1e3,ratio:1.2},{cut:1.19,lod:1.487,budget:48e5,calls:1650,ratio:1.7}],lo=class{constructor(e,t,n,i=1){this.db=e,this.scene=t,this.materials=n,this.quality=i,this.blocker=new co(e.nav),this.blocks=new Qc(e,()=>{this.dirty=!0}),this.motion=[],this.dynamic=new Map,this.groups=new Map,this.objects=[],this.stamp=0,this.dirty=!0,this.frameId=0,this.collision=new Map,this.collisionVersion=0,this.nextPosition=new V(1e6,1e6,1e6),this.faces=0,this.triangleLimit=0,this.changes=0,this.loaded=0,this.lastQuery=0,this.lastEye=new V(1e7,1e7,1e7),this.lastDir=new V}async init(){let e=this.db,t=await $c(e.index[0]);this.inst=new Float32Array(t),this.keys=new Uint32Array(t);let n=this.inst,i=e.count;if(t.byteLength!==i*52)throw Error("城市坐标未完整载入");let s=this.boxes=new Float32Array(i*8),r=this.objects;for(let[o,c]of Object.entries(e.archive)){let l=c.lo.map((u,m)=>(u+c.hi[m])*.5),d=c.lo.map((u,m)=>(c.hi[m]-u)*.5);c.id=+o,c.plant=c.kind==="plant"||c.kind==="tree",c.small=["person","herb","traffic"].includes(c.kind);let b=c.kind==="tree"?.48:c.kind==="plant"?.53:c.kind==="herb"?.59:c.kind==="person"?.78:c.kind==="ink"?3.77:c.flags&4?1.726:1;c.bias=b,c.guide=c.flags&8,c.maxLod=c.lods.length-1,c.world=c.flags&2;let f=2*Bt(...d);c.horizon=/^(蓝黛远山 ·|远山脚下 ·|林峦 ·)/.test(c.name),c.broad=f>1850&&c.lods[c.maxLod][0]>49e3&&c.kind==="mesh",c.landmark=/^(凌空港 · 对望|星罗 · 层叠|天枢 · 分层|天璇 · 分层|云廊 · .*玻璃与层间背板|天灵 ·|灵眸|城门 ·|西门 ·|阁 [|·]|海神阁|黄金树 ·|内院山门 ·|环楼|楼阁 ·|西站 ·|机造 · |外院主楼|回廊 ·|西城门|灵冰广场)/.test(c.name),c.detailRange=c.name.includes("双层箱梁与坡道")?235:/^(星穹 · 大殿|天灵塔 · 仪门|群星门 · )/.test(c.name)?925:/^(中央门庭 ·|正殿 · 繁枝)/.test(c.name)?650:/^(灵眸穹顶 ·|天灵 · 灵眸穹顶|琉璃灯 ·)/.test(c.name)?142:c.kind==="ink"&&c.lods[c.maxLod][0]<4e4?645:0,/^(东桥 · |东垣 · |汀步 · (钢索锥套|板端沉头|低桥)|精作 · (槅扇|朱扉|仪门|花墙透景|泮桥)|西站 · (对位移门|北厅)|羽庭 · (咨询台|饮品台|接驳助力车)|云廊 ·|西环 · (临街|商廊内装|沿街玻璃商廊)|西城 · 星轨列车|西环 · .*石铺和挑牌)/.test(c.name)&&(c.detailRange=Math.max(c.detailRange,18)),/^(汊岸 · 灰石|汊岸 · 林下|东桥 · 青石桥|东垣 · .*望楼)/.test(c.name)&&(c.detailRange=Math.max(c.detailRange,166)),/^(东桥 · |东垣 · |桥畔 · )/.test(c.name)&&(c.detailRange=Math.max(c.detailRange,72)),/^(天工阁 · |百炼 · |西阙 · |玉阙 · |黄金树 · )/.test(c.name)&&(c.detailRange=Math.max(c.detailRange||0,138)),c.detailRange&&(c.landmark=!0),c.silhouette=c.kind==="tower"||c.landmark||c.flags&4||c.kind==="ink",ld(c),r[o]=c;for(let u=c.rs;u<c.rs+c.refTotal;u++){let m=u*8,x=u*13+1;if(/^(云气 · 软边湿雾|云光 · |枝间雾 · |镜潮 · 雾汀)/.test(c.name)){n[x+3]=n[x+7]=n[x+11]=1e8,s[m]=s[m+1]=s[m+2]=1e8;continue}for(let p=0;p<3;p++,x+=4)s[m+p]=n[x]*l[0]+n[x+1]*l[1]+n[x+2]*l[2]+n[x+3],s[m+3+p]=Math.abs(n[x])*d[0]+Math.abs(n[x+1])*d[1]+Math.abs(n[x+2])*d[2];s[m+6]=Math.hypot(s[m+3],s[m+4],s[m+5])}}for(let[o,c,l,d]of e.motion){let b=r[this.keys[13*o]],f=bd(this.inst,o,new Ke);this.motion.push({id:o,name:c,owner:l,data:b.name,meta:d,matrix:f})}if(globalThis.__academyTraffic){this.traffic=new globalThis.__academyTraffic(e.traffic,this.motion);for(let o of this.motion)o.moving&&this.dynamic.set(o.id,o)}return this.choices=new Int8Array(i),this.choices.fill(-1),this.scores=new Float32Array(i),this.dist=new Float32Array(i),this.query=[],this}at(e,t){let n=this.dynamic.get(e);return n?t.copy(n.matrix):bd(this.inst,e,t)}available(e,t){return this.blocks.get(e,t)}prime(e){this.blocks.request(e,0,1e12),this.blocks.pump()}updateTraffic(e,t,n){if(this.traffic){if(this.traffic.update(e,t,n),this.holdTrain&&Math.hypot(t.x+5101,t.y+1204,t.z-26)>125&&(this.holdTrain=!1),this.holdTrain)for(let i of this.traffic.trains)for(let s of i.cars)s.site.matrix.copy(s.base);for(let[i,s]of this.dynamic){let r=s.matrix.elements,o=i*8;this.boxes[o]=r[12],this.boxes[o+1]=r[13],this.boxes[o+2]=r[14]+.688}for(let i of this.groups.values())if(i.moving?.length){for(let[s,r]of i.moving)i.o.setMatrixAt(s,r.matrix);i.o.instanceMatrix.needsUpdate=!0}}}clearQueue(){this.blocks.epoch++,this.blocks.queue.clear(),this.dirty=!0,this.lastEye.x=1e7,this.stamp=0}choose(e,t,n=null,i=!1){let s=performance.now(),r=s-this.stamp,o=e.position,c=e.getWorldDirection(gd);if(!i&&r<(this.quality===0?124:79)||!i&&!this.dirty&&this.lastEye.distanceToSquared(o)<.07&&this.lastDir.dot(c)>.99994&&r<1070)return;this.stamp=s,this.lastEye.copy(o),this.lastDir.copy(c),this.dirty=!1;let l=vd[this.quality],d=this.quality===0?.77:1,b=xd.setFromProjectionMatrix(yd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)).planes,f=this.boxes,u=this.keys,m=this.objects,x=Bt(560,gn(t,1100))*l.lod/(2*Math.tan(e.fov*Math.PI/360)),p=this.scores,h=this.dist,g=this.choices,M=this.query;M.length=0;let y=[],w=o.x,_=o.y,T=o.z,v=this.db.count;this.blocks.queue.clear();let A=n||o,I=A.x,k=A.y,F=A.z;for(let P=0;P<v;P++){let E=u[P*13],C=m[E];if(!C)continue;let N=P*8,U=f[N],H=f[N+1],L=f[N+2],j=f[N+6],X=U-w,ae=H-_,se=L-T,pe=X*X+ae*ae+se*se,xe=T>870&&C.impostor&&(C.card>=12||C.card<8||C.card===10)&&j>4.87;if(!xe&&C.plant&&pe>211e5*d&&!(C.flags&16)&&C.kind!=="tree"||C.small&&pe>(C.kind==="traffic"?49e5:77e4)*d&&j<56)continue;let Le=f[N+3],Y=f[N+4],$=f[N+5],ne=Bt(Math.abs(X)-Le,Math.abs(ae)-Y,Math.abs(se)-$,0),Ie=!1;if(n&&!C.horizon&&!(C.flags&1)&&Math.abs(U-I)<Le+10.5&&Math.abs(H-k)<Y+10.5&&Math.abs(L-F)<$+10.5&&(Ie=!0,y.push(P)),!Ie){if(pe>100&&j*x<(xe?.15:l.cut*.56)*pd(pe)&&!C.guide)continue;if(pe>(j+26)**2){let mt=!1;for(let wt=0;wt<6;wt++){let ot=b[wt],ft=ot.normal;if(ft.x*U+ft.y*H+ft.z*L+ot.constant<-(j*1.18+9)){mt=!0;break}}if(mt)continue}}let me=pd(pe),Pe=j*x/(me+.41);if(!Ie&&!xe&&C.plant&&ne>58&&Pe<l.cut*2.3&&!(C.flags&16))continue;let rt=C.kind==="ink",Oe=(X*c.x+ae*c.y+se*c.z)/(me+.01),Ve=C.bias*(Oe<0&&ne>12?.25:Oe<.32&&ne>12?.69:1),De=gn(Pe,5e3)*Ve/(1+gn(19e3,ne)*.00108);C.guide&&(De+=768),ne<24&&(De+=Bt(9,(25-ne)*2)*Ve),ne<9&&(De+=121),Ie&&(De+=138),rt&&(De+=34),ne<C.detailRange&&(De+=510),C.small&&ne>53&&(De*=.71),C.plant&&!C.guide&&(De*=C.kind==="tree"?.855:.819),C.flags&4&&(De*=1.35),C.flags&2&&ne<68&&(De+=40);let Ee=C.maxLod;Ee&&(C.plant?(Ee=ne<9&&Pe>201?Ee:ne<38&&Pe>82?Bt(1,Ee-1):ne<147&&Pe>24?1:0,C.kind==="tree"&&(Ee=ne<36?gn(Ee,2):ne<146?1:0)):C.kind==="ink"?Ee=ne<158?Ee:0:C.guide?Ee=ne<3&&j<1250?Ee:0:C.small?Ee=ne<(C.kind==="traffic"?32:11)?Ee:ne<133?1:0:C.world?Ee=ne<149?Ee:ne<580?1:0:C.kind==="water"?Ee=ne<50?Ee:ne<380?1:0:C.kind==="tower"||C.flags&32?Ee=ne<218*l.lod?Ee:ne<670*l.lod?gn(1,Ee):0:Ee=ne<89*l.lod&&Pe>37||ne<24?Ee:ne<310*l.lod&&Pe>18?1:0,C.plant&&C.maxLod>0&&ne<125&&Pe>18&&(Ee=C.maxLod),C.flags&32&&ne<1340&&C.maxLod>1&&(Ee=Bt(1,Ee)),C.flags&4&&!C.plant&&ne<190*l.lod&&(Ee=C.maxLod),(Ie||ne<C.detailRange)&&(Ee=C.maxLod),C.horizon&&(Ee=0),C.broad&&(Ee=gn(Ee,this.quality>=2?1:0)),C.world&&C.guide&&C.kind==="earth"&&C.maxLod&&this.quality===0&&(Ee=gn(Ee,1))),g[P]=gn(C.maxLod,Ee),p[P]=De,h[P]=ne,M.push(P)}M.sort((P,E)=>p[E]-p[P]),this.build(M,y,n,s,T>870)}build(e,t,n,i,s){let r=vd[this.quality],o=r.calls,c=this.triangleLimit||r.budget,l=this.scores,d=this.dist,b=this.objects,f=this.keys,u=this.choices,m=new Map,x=0,p=0,h=0,g=0,M=0,y=0,w=c*.226,_=0,T=0,v=[0,256e3,612e3][this.quality],A=[119e3,284e3,498e3][this.quality]*(s?1.15:1),I=this.quality===2?2.3:1.85;for(let F of e){let P=f[F*13],E=b[P],C=l[F],N=d[F],U=(E.guide||N<E.detailRange||N<9||E.flags&4&&N<141)&&!E.plant;if(E.impostor){if(!s&&this.quality>0&&(E.card<10||E.card>=12)&&E.lods[E.maxLod][0]<=v-T&&N<(this.quality===2?15.53:5.75)&&x<c*.79){let rt=E.lods[E.maxLod][0];if(rt>500){let Oe=P*8+E.maxLod,Ve=this.blocks.get(P,E.maxLod);if(T+=rt,Ve){let Qe=m.get(Oe);Qe||m.set(Oe,Qe={id:P,geo:Ve,ids:[]}),Qe.ids.push(F),M++,g+=rt,x+=rt;continue}else(this.loaded>.6||N<1.5)&&this.blocks.request(P,E.maxLod,45+Math.min(92,C))}}if(!s&&this.quality===0&&E.card<12&&N>(E.card===10?1200:579)&&C<5.1||!s&&N>1780&&E.card<12&&E.card!==10&&l[F]<1.45||N>390&&(E.card===8||E.card===9||E.card===11))continue;let ne=s&&N>1850&&E.top;if(_>=A&&N>120&&E.card<12)continue;let Ie=P*8+(ne?6:7),me=m.get(Ie);me||m.set(Ie,me={id:P,geo:ne||E.impostor,ids:[]}),me.ids.push(F),M++;let Pe=ne?4:E.cardCount;g+=Pe,_+=Pe,x+=Pe*.51;continue}let H=E.silhouette&&N<(E.landmark?3200:2750)||!E.small&&!E.plant&&N<430&&C>8.5,L=u[F],j=!U&&(x>c*.876||m.size>o);if(j){if(!H||y>=w||m.size>o+179)continue;L=0}let X=Bt(0,c*.867-x),ae=Bt(1500,X);if(E.plant&&N>34&&x>c*.52&&(L=0),E.plant&&N>171&&x>c*.76&&E.kind!=="tree")continue;E.kind==="person"&&N>38&&(L=gn(1,L));let se=E.lods[L][0];for(;L>0&&(se>ae||se>c*.129&&N>17&&!(E.flags&4))&&!U;)se=E.lods[--L][0];if(U&&!E.guide&&!E.landmark&&this.quality===0&&L>0&&E.lods[L][0]>Bt(ae,84e3)&&L--,x>c*I&&U&&!E.guide&&N>4.7&&(L=0),N>1300&&!E.guide&&!H&&x>c*.81&&C<5)continue;j&&(y+=E.lods[L][0]),/^黄金树 · 板根与纵脊/.test(E.name)&&(L=E.maxLod,this.blocks.request(P,L,1e4));let pe=L,xe=null;for(;pe>=0&&!(xe=this.blocks.get(P,pe));pe--);if(!xe){for(let ne=L+1;ne<=E.maxLod&&!(E.lods[ne][0]>Bt(175,2.2*se));ne++)if(xe=this.blocks.get(P,ne)){pe=ne;break}}xe?pe<L&&this.blocks.request(P,L,8+Math.min(340,C)+(N<35?168:0)):(this.blocks.request(P,0,100+Math.min(C,5e3)+(U?1600:0)),L>0&&U&&this.blocks.request(P,L,300+Math.min(C,1e3)));let Le=gn(220,C+1)*(E.landmark&&N<540?2:1);if(h+=Le,!xe){j||(x+=E.lods[L][0]);continue}p+=Le*(L<=pe?1:.813);let Y=P*8+pe,$=m.get(Y);$||m.set(Y,$={id:P,geo:xe,ids:[]}),$.ids.push(F),j||(x+=E.lods[pe][0]),g+=E.lods[pe][0],M++}for(let F of this.blocks.active)F.epoch!==this.blocks.epoch&&F.controller.abort();this.blocks.pump();let k=!1;for(let[F,P]of this.groups)m.has(F)||(this.scene.remove(P.o),P.o.dispose(),this.groups.delete(F),k=!0);this.renderNames=[];for(let[F,P]of m){let E=P.ids.length,C=b[P.id],N=this.groups.get(F);if(!N||N.capacity<E||N.o.geometry!==P.geo){N&&(this.scene.remove(N.o),N.o.dispose());let H=E<3?E:2**Math.ceil(Math.log2(E)),L=new Fi(P.geo,P.geo.userData.hasGlass?this.materials.gloss:this.materials.solid,H);L.name=C.name,L.frustumCulled=!1,L.matrixAutoUpdate=!1,L.instanceMatrix.setUsage(_c),L.renderOrder=C.kind==="earth"?-2:0,this.scene.add(L),N={o:L,capacity:H,moving:[]},this.groups.set(F,N)}let U=N.sites;if(U&&U.length===E){let H=!0;for(let L=0;L<E;L++)if(P.ids[L]!==U[L]){H=!1;break}if(H)continue}k=!0,N.sites=P.ids,N.o.count=E,N.moving.length=0;for(let H=0;H<E;H++){let L=P.ids[H];N.o.setMatrixAt(H,this.at(L,md));let j=this.dynamic.get(L);j&&N.moving.push([H,j])}N.o.instanceMatrix.needsUpdate=!0}this.faces=g,this.submitted=M,k&&this.changes++,this.loaded=p/Bt(1,h),n&&this.collisionStep(n,t,i),this.blocks.release()}hideOutside(e,t=!1){let n=xd.setFromProjectionMatrix(yd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)).planes,i=this.boxes,s=[];for(let r of this.groups.values()){let o=r.o;if(!o.visible)continue;let c=!1;if(!(t&&o.name.startsWith("大地 · ")))e:for(let l of r.sites){let d=l*8;for(let b=0;b<6;b++){let f=n[b],u=f.normal;if(u.x*i[d]+u.y*i[d+1]+u.z*i[d+2]+f.constant<-(Math.abs(u.x)*i[d+3]+Math.abs(u.y)*i[d+4]+Math.abs(u.z)*i[d+5]+1.7))continue e}c=!0;break}c||(o.visible=!1,s.push(o))}return s}leaveGround(){for(let e of this.collision.keys())this.blocker.detach("m"+e);this.collision.clear(),this.collisionVersion++}collisionStep(e,t,n){let i=new Set(t);for(let[r,o]of this.collision)i.has(r)||(this.blocker.detach("m"+r),this.collision.delete(r));let s=performance.now();for(let r of t){let o=this.keys[13*r],l=this.objects[o].maxLod,d;for(;l>=0&&!(d=this.blocks.get(o,l));l--);if(!d)continue;let b=this.collision.get(r);if(b&&b.lod>=l&&b.origin.distanceToSquared(e)<14.9)continue;if(performance.now()-s>18){this.dirty=!0;break}let f=this.at(r,md),u=f.elements,m=gd.copy(e).applyMatrix4(f.clone().invert()),x=11.8/Bt(1e-4,Math.hypot(...u.slice(0,3))),p=11.8/Bt(1e-4,Math.hypot(...u.slice(4,7))),h=9.3/Bt(1e-4,Math.hypot(...u.slice(8,11))),g=d.attributes.position.array,M=d.index.array,y=0,w=[],_=[],T=m.x-x,v=m.x+x,A=m.y-p,I=m.y+p,k=m.z-h,F=m.z+h;for(let P=0;P<M.length;P+=3){let E=M[P]*3,C=M[P+1]*3,N=M[P+2]*3;if(g[E]<T&&g[C]<T&&g[N]<T||g[E]>v&&g[C]>v&&g[N]>v||g[E+1]<A&&g[C+1]<A&&g[N+1]<A||g[E+1]>I&&g[C+1]>I&&g[N+1]>I||g[E+2]<k&&g[C+2]<k&&g[N+2]<k||g[E+2]>F&&g[C+2]>F&&g[N+2]>F)continue;let U=g[C]-g[E],H=g[C+1]-g[E+1],L=g[C+2]-g[E+2],j=g[N]-g[E],X=g[N+1]-g[E+1],ae=g[N+2]-g[E+2];Math.abs(U*X-H*j)+Math.abs(H*ae-L*X)+Math.abs(L*j-U*ae)<.004||(w.push(g[E],g[E+1],g[E+2],g[C],g[C+1],g[C+2],g[N],g[N+1],g[N+2]),_.push(y++,y++,y++))}b&&this.blocker.detach("m"+r),y&&this.blocker.attach("m"+r,new Float32Array(w),new Uint32Array(_),f),this.collisionVersion++,this.collision.set(r,{lod:l,origin:e.clone(),n:y/3})}}};var ho=class extends zi{constructor(e){super(e),this.type=Gt}parse(e){let r=function(v,A){switch(v){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(A||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(A||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(A||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(A||""))}},b=function(v,A,I){A=A||1024;let F=v.pos,P=-1,E=0,C="",N=String.fromCharCode.apply(null,new Uint16Array(v.subarray(F,F+128)));for(;0>(P=N.indexOf(`
`))&&E<A&&F<v.byteLength;)C+=N,E+=N.length,F+=128,N=String.fromCharCode.apply(null,new Uint16Array(v.subarray(F,F+128)));return-1<P?(I!==!1&&(v.pos+=E+P+1),C+N.slice(0,P)):!1},f=function(v){let A=/^#\?(\S+)/,I=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,k=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,F=/^\s*FORMAT=(\S+)\s*$/,P=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,E={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},C,N;for((v.pos>=v.byteLength||!(C=b(v)))&&r(1,"no header found"),(N=C.match(A))||r(3,"bad initial token"),E.valid|=1,E.programtype=N[1],E.string+=C+`
`;C=b(v),C!==!1;){if(E.string+=C+`
`,C.charAt(0)==="#"){E.comments+=C+`
`;continue}if((N=C.match(I))&&(E.gamma=parseFloat(N[1])),(N=C.match(k))&&(E.exposure=parseFloat(N[1])),(N=C.match(F))&&(E.valid|=2,E.format=N[1]),(N=C.match(P))&&(E.valid|=4,E.height=parseInt(N[1],10),E.width=parseInt(N[2],10)),E.valid&2&&E.valid&4)break}return E.valid&2||r(3,"missing format specifier"),E.valid&4||r(3,"missing image size specifier"),E},u=function(v,A,I){let k=A;if(k<8||k>32767||v[0]!==2||v[1]!==2||v[2]&128)return new Uint8Array(v);k!==(v[2]<<8|v[3])&&r(3,"wrong scanline width");let F=new Uint8Array(4*A*I);F.length||r(4,"unable to allocate buffer space");let P=0,E=0,C=4*k,N=new Uint8Array(4),U=new Uint8Array(C),H=I;for(;H>0&&E<v.byteLength;){E+4>v.byteLength&&r(1),N[0]=v[E++],N[1]=v[E++],N[2]=v[E++],N[3]=v[E++],(N[0]!=2||N[1]!=2||(N[2]<<8|N[3])!=k)&&r(3,"bad rgbe scanline format");let L=0,j;for(;L<C&&E<v.byteLength;){j=v[E++];let ae=j>128;if(ae&&(j-=128),(j===0||L+j>C)&&r(3,"bad scanline data"),ae){let se=v[E++];for(let pe=0;pe<j;pe++)U[L++]=se}else U.set(v.subarray(E,E+j),L),L+=j,E+=j}let X=k;for(let ae=0;ae<X;ae++){let se=0;F[P]=U[ae+se],se+=k,F[P+1]=U[ae+se],se+=k,F[P+2]=U[ae+se],se+=k,F[P+3]=U[ae+se],P+=4}H--}return F},m=function(v,A,I,k){let F=v[A+3],P=Math.pow(2,F-128)/255;I[k+0]=v[A+0]*P,I[k+1]=v[A+1]*P,I[k+2]=v[A+2]*P,I[k+3]=1},x=function(v,A,I,k){let F=v[A+3],P=Math.pow(2,F-128)/255;I[k+0]=ea.toHalfFloat(Math.min(v[A+0]*P,65504)),I[k+1]=ea.toHalfFloat(Math.min(v[A+1]*P,65504)),I[k+2]=ea.toHalfFloat(Math.min(v[A+2]*P,65504)),I[k+3]=ea.toHalfFloat(1)},p=new Uint8Array(e);p.pos=0;let h=f(p),g=h.width,M=h.height,y=u(p.subarray(p.pos),g,M),w,_,T;switch(this.type){case Ft:T=y.length/4;let v=new Float32Array(T*4);for(let I=0;I<T;I++)m(y,I*4,v,I*4);w=v,_=Ft;break;case Gt:T=y.length/4;let A=new Uint16Array(T*4);for(let I=0;I<T;I++)x(y,I*4,A,I*4);w=A,_=Gt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:g,height:M,data:w,header:h.string,gamma:h.gamma,exposure:h.exposure,type:_,colorSpace:ga,minFilter:it,magFilter:it,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};var Md=`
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
  if(day<.15)c*=mix(.42,1.,day/.15);
  c=mix(c,vec3(.57,.635,.702)*(.075+.925*day),cloud*.66);
  c+=vec3(1.,.816,.625)*(.333*pow(align,17.)+3.2*pow(align,525.)+8.*pow(align,3200.))*day*(1.-cloud);
  return c;
}
vec3 displayCurve(vec3 c){
  c=max(c,vec3(0.))*1.043;
  return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
}
`,Lg=`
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
`,Og=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D nursery,colors,grassTex,stoneTex,woodTex,barkTex,wallsTex,tarTex,pavingTex,shadow;
uniform samplerCube env;
uniform sampler2D waterView;
uniform float waterReflect,waterZ;
uniform mat4 waterVP;
uniform int glowCount;
uniform vec4 glowPos[6],glowTint[6];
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
 if(baking>1.5&&posW.z<waterZ+.008)discard;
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
 if(baking>1.5&&kind==3)discard;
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
    vec2 w=mat2(.873,.487,-.487,.873)*u;
    vec2 stretch=w+vec2(1.32,-1.03)*randn(w*vec2(.173,.23)+t*.085);
    vec2 rip=vec2(randn(stretch*vec2(.61,1.85)+t*.248),randn(stretch*vec2(-.51,3.03)-t*.373))-.5;
    float resolution=max(length(dFdx(u)),length(dFdy(u)));
    float fine=1.-smoothstep(.086,.77,resolution);
    float medium=1.-smoothstep(1.5,9.8,resolution);
    float broad=randn(u*vec2(.0054,.0119)+t*.007);
    float l=mix(broad,randn(u*.13+t*.17),medium);
    vec2 direction=vec2(randn(u*vec2(.0065,.0157)+t*.019)-.5,broad-.5);
    vec2 micro=rip*.043*(.412+l)+.018*(vec2(randn(w*.503),l)-.5);
    vec2 chop=vec2(randn(u*vec2(.208,.086)+t*.079)-.5,l-.5);
    n=normalize(mix(vec3(0.,0.,1.),n,.27+.73*medium)+vec3(micro*fine+.042*direction+.028*chop*medium,.0));
    rough=.112;metal=.21;
    base=mix(vec3(.009,.077,.078),vec3(.044,.234,.181),l*.45);
    float shelf=vTone<.9992?vTone*vTone:0.;
    base=mix(base,mix(vec3(.036,.162,.131),vec3(.087,.303,.264),randn(posW.xy*.0114)),shelf*.803);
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
      if(b.z==20.){
        float board=floor((posW.x+8916.45)*3.7606552);
        uv=vec2((posW.y+1589.)*.647+fract(board*.618)*7.293,(posW.x+8916.45)*1.682);
        base*=.812+.277*fract(board*1.673);
      }
      grain=(b.z==5.?texture2D(barkTex,uv*vec2(.314,.178)).rgb*3.43+.335:texture2D(woodTex,uv*vec2(.586,.311)).rgb*3.78+.495);
      if(dist<90.){
         float streak=randn(uv*vec2(1.88,37.9)+vec2(.313,.87)*randn(uv*3.431));
         grain*=.77+.411*streak;
         rough=clamp(rough+.15*(streak-.45),.13,.86);
      }
    }else if(kind==18){
      float s=randn(co*.58+randn(co*2.1)*.25);
      grain=vec3(.77+.42*s+.27*pow(abs(sin(11.*s)),5.));
    }else if(kind==13)grain*=.83+.22*randn(co*5.9);
    else if(kind!=2&&kind!=16)grain*=.937+randn(co*3.17)*.099;
    base*=mix(vec3(1.),clamp(grain,vec3(.44),vec3(1.51)),f*detail);
 }
 if(kind==7&&dist<38.)base*=vec3(1.084,.949,.868);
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
 if(kind==7||kind==6)envColor*=.43+.42*up;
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
    float reflectAmt=.275+.591*pow(1.-noV,2.52);
    vec3 behind=base*.171*amb+vec3(.011,.024,.029)*day;
    if(kind==16)behind*=1.-seam*.543;
    color=mix(behind,envColor*coat,reflectAmt)+spec*L*.53;
    color+=vec3(.026,.048,.058)*lit;
    if(kind==16){
      float window=hash2(floor(vec2((co.x+.72)*.081,(posW.z-.22)*.2398)));
      float glassLine=1.-smoothstep(.423,.494,abs(fract(co.x*.617)-.5));
      glassLine=mix(glassLine,.821,smoothstep(42.,390.,dist));
      float curtain=mix(.338,.99,hash2(floor(vec2(co.x*.318,posW.z*.2398))));
      color+=mix(vec3(.361,.214,.132),vec3(.156,.215,.278),window)*(1.-day)*(1.-seam)*smoothstep(.581,.697,window)*glassLine*curtain;
    }
    #ifdef WINDOW
      alpha=clamp(.32+.154*noL+.48*f5+.112*rough,.29,.89);
    #endif
 }else if(kind==3){
    float shallows=vTone<.9992?vTone*vTone:0.;
    float farWater=smoothstep(130.,1100.,dist);
    vec3 waterBody=base*(amb+.48*L)*(.936+.166*randn(posW.xy*.015));
    float refl=.184+.513*f5;
    if(baking<.5&&waterReflect>.01&&abs(posW.z-waterZ)<.155){
      // Project the actual buildings and foliage reflected by this water plane. The displacement
      // follows the two wind bands above, avoiding both a grid of waves and mirrored UI.
      vec4 proj=waterVP*vec4(posW.xy,waterZ,1.);
      vec2 st=proj.xy/max(.01,proj.w)*.5+.5;
      vec2 wobble=vec2(n.x+n.y*.47,n.y-n.x*.22)*vec2(.126,.478);
      st+=wobble*(.374+.626*smoothstep(3.,75.,dist));
      vec2 safeEdge=min(st,1.-st);
      float blend=smoothstep(.0,.055,min(safeEdge.x,safeEdge.y))*waterReflect;
      vec3 reflected=texture2D(waterView,clamp(st,.001,.999)).rgb;
      envColor=mix(envColor,reflected/max(expo,.2),blend);
      refl=mix(refl,.205+.676*pow(1.-noV,3.),blend);
    }
    color=mix(waterBody,envColor*vec3(.531,.747,.795),refl*(1.-shallows*.22));
    color+=spec*L*mix(.846,.044,farWater);
 }else if(kind==11)color+=base*.165;
 if(glowCount>0&&dist<72.&&baking<.5){
   vec3 fill=vec3(0.);
   for(int i=0;i<6;i++){
     if(i>=glowCount)break;
     vec3 toLamp=glowPos[i].xyz-posW;
     float d2=dot(toLamp,toLamp);
     if(d2>1444.)continue;
     vec3 ll=toLamp*inversesqrt(max(.08,d2));
     float lobe=max(dot(n,ll),0.);
     float glossy=pow(max(dot(n,normalize(v+ll)),0.),mix(109.,9.,rough));
     vec3 radiance=glowTint[i].rgb*glowPos[i].w/(glowTint[i].w+d2);
     float down=glowTint[i].w>2.?smoothstep(-.05,.61,ll.z):1.;
     fill+=radiance*down*(base*(.17+.91*lobe)+glossy*fres*(1.1-.83*rough));
   }
   color+=fill*(1.-smoothstep(42.,72.,dist));
 }
 float power=mix(e.w,b.w,day);
 color+=e.rgb*min(power,5.)*(kind==15?.72:.83);
 if(kind==15)color+=vec3(.491,.277,.076);
 if(b.z>=21. && b.z<=23. && posW.z>17.){
   float wash=(1.-day)*smoothstep(16.5,83.,posW.z);
   float f=mix(.27,1.,smoothstep(107.,1780.,dist));
   float side=.58+.42*abs(dot(n,normalize(vec3(.35,-.54,.73))));
   if(b.z==21.)color+=wash*f*side*vec3(.542,.762,.89);
   if(b.z==22.)color+=wash*f*side*vec3(.036,.075,.091);
   if(b.z==23.)color+=wash*vec3(.015,.047,.072);
 }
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
`,Bg=`
varying vec3 ray;
void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position.z=gl_Position.w*.999999;}`,zg=`
varying vec3 ray;
void main(){
 vec3 p=atmosphere(normalize(ray));p=mix(p,vec3(.61,.655,.716)*(.05+day*.95),haze*.65);
 gl_FragColor=vec4(baking>.5?p:displayCurve(p),1.);
 #include <colorspace_fragment>
}`,He=a=>({value:a}),jg=`attribute float materialId;varying vec2 uvCard;varying float typ;void main(){typ=materialId;uvCard=uv;vec4 v=vec4(position,1.);
#ifdef USE_INSTANCING
v=instanceMatrix*v;
#endif
gl_Position=projectionMatrix*modelViewMatrix*v;}`,Hg="uniform sampler2D nursery;varying vec2 uvCard;varying float typ;void main(){if(typ<-.5&&texture2D(nursery,uvCard).a<.43)discard;gl_FragColor=vec4(1.);}",fo=class{constructor(e,t,n){this.renderer=e,this.scene=t;let i=n.palette.length,s=new Float32Array(12*i);for(let f=0;f<i;f++){let u=n.palette[f];/^天灵 · (白银|温银|氧化灰银)$/.test(u[0])&&(u[13]=21),/^天灵 · (黑钢|钛灰|发蓝钢)$/.test(u[0])&&(u[13]=22),/^天灵 · (叠色镜片|室内余晖)/.test(u[0])&&(u[13]=23),s.set([u[1],u[2],u[3],u[4]],f*4),s.set([u[5],u[12],u[13],u[10]],(f+i)*4),s.set([u[7],u[8],u[9],u[11]],(f+2*i)*4)}let r=new bn(s,i,3,Wt,Ft);r.needsUpdate=!0,r.minFilter=pt,r.magFilter=pt;let o=new bn(new Uint8Array([168,168,168,255]),1,1);o.needsUpdate=!0;let c=new bn(new Uint8Array([0,0,0,0]),1,1);c.needsUpdate=!0,this.nearLights=n.lights.filter(f=>f[0]!=="SUN"&&Math.max(f[7],f[8])<2e4),this.lastLights=-1e8,this.lastLightEye=new V(1e6,0,0),this.lastDay=-1;let l=this.u={waterReflect:He(0),waterZ:He(6),waterView:He(null),waterVP:He(new Ke),glowCount:He(0),glowPos:He(new Float32Array(24)),glowTint:He(new Float32Array(24)),nursery:He(c),colors:He(r),day:He(1),cloud:He(.051),season:He(1),dew:He(0),snow:He(0),haze:He(.021),skyMix:He(.26),detail:He(0),expo:He(.831),sun:He(new V(-.67,-.74,.54).normalize()),probeReady:He(0),skyReady:He(0),moonReady:He(0),baking:He(0),clockTime:He(0),skyTex:He(o),moonTex:He(o),env:He(null),grassTex:He(o),tarTex:He(o),woodTex:He(o),barkTex:He(o),wallsTex:He(o),pavingTex:He(o),stoneTex:He(o),hideHead:He(0),shadow:He(null),shVP:He(new Ke),shadowOn:He(0),shadowStep:He(new Je(1/2048,1/2048))},d=(f={})=>new kt({uniforms:l,vertexShader:Lg,fragmentShader:Md+Og,side:Zt,...f});this.solid=d(),this.transparent=d({transparent:!0,depthWrite:!1,defines:{WINDOW:1},forceSinglePass:!0}),this.gloss=[this.solid,this.transparent],this.body=d({uniforms:{...l,bones:He(new Float32Array(272))},defines:{RIG:1}}),this.dome=new Rt(new Oi(43e3,42,25),new kt({vertexShader:Bg,fragmentShader:Md+zg,uniforms:l,side:Pt,depthWrite:!1,depthTest:!1})),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1,t.add(this.dome),this.cast=new kt({uniforms:{nursery:l.nursery},vertexShader:jg,fragmentShader:Hg,side:Zt,colorWrite:!1});let b=matchMedia("(pointer:coarse)").matches;this.sz=b?1024:2048,l.shadowStep.value.set(1/this.sz,1/this.sz),this.rt=new It(this.sz,this.sz,{minFilter:pt,magFilter:pt,depthTexture:new An(this.sz,this.sz,$t)}),this.ortho=new ya(-63,63,63,-63,1,1260),this.ortho.up.set(0,0,1),this.lakeCamera=new Et(55,2,.095,32e3),this.waterTarget=new It(b?460:912,b?284:540,{minFilter:it,magFilter:it,generateMipmaps:!1}),this.waterTarget.texture.generateMipmaps=!1,this.lastWater=-1e6,this.lastWaterEye=new V(1e7,0,0),this.waterDir=new V,this.waterChanges=-1,this.target=new hi(b?128:256,{generateMipmaps:!0,minFilter:uc}),this.probe=new ti(.31,9800,this.target),this.probe.coordinateSystem=e.coordinateSystem,this.probe.updateCoordinateSystem(),this.face=-1,this.front=this.target.clone(),this.lastShadow=-1e5,this.lastProbe=-1e5,this.anchor=new V(1e5,0,0),this.probePos=this.anchor.clone(),this.shCnt=-1,this.cnt=-1,this.rainV=null,this.sunMode=0,this.weather=0,this.season=1,this.assets()}assets(){let e=new ho,t=new ji,n=(s,r,o)=>t.load("./lite/"+s+".webp",o,void 0,()=>t.load("./surface/"+r,o,void 0,()=>{this.missing=!0}));n("foliage","foliage.png",s=>{s.colorSpace=At,s.anisotropy=2,this.u.nursery.value=s,this.trees=!0,this.invalidate()}),this.loadSky=s=>{s&&this.requestedHi||(s&&(this.requestedHi=!0),e.load(s?"./surface/day.hdr":"./surface/sky.hdr",r=>{if(this.hi&&!s){r.dispose();return}let o=this.u.skyTex.value;this.u.skyReady.value&&o.dispose(),this.hi=s,r.minFilter=it,r.wrapS=$n,this.u.skyTex.value=r,this.u.skyReady.value=1,this.invalidate()},void 0,()=>{!s&&!this.requestedHi&&this.loadSky(!0)}))},this.loadSky(!1),this.nightLoad=()=>{this.nightRequested||(this.nightRequested=!0,e.load("./surface/blue.hdr",s=>{s.minFilter=it,s.wrapS=$n,this.u.moonTex.value=s,this.u.moonReady.value=1,this.invalidate()}))};let i=7;for(let[s,r]of Object.entries({stoneTex:"concrete_floor_03",tarTex:"clean_asphalt",grassTex:"leafy_grass",barkTex:"jolcham_oak_bark_01",woodTex:"rosewood_veneer_02",pavingTex:"cobblestone_floor_05",wallsTex:"stone_wall_03"}))n(r,r+".jpg",o=>{o.wrapS=o.wrapT=$n,o.colorSpace=At,o.anisotropy=2,this.u[s].value=o,this.u.detail.value=1- --i/7})}invalidate(){this.lastWater=-1e6,this.u.waterReflect.value=0,this.face=-1,this.u.probeReady.value=0,this.shCnt=-1,this.cnt=-1,this.lastShadow=-1e5,this.lastProbe=-1e5}set(e,t,n){this.sunMode=e,this.weather=t,this.season=n;let i=this.u;if(i.day.value=[1,.51,0][e],i.season.value=n,i.haze.value=[.02,.7,.26,.135][t],i.dew.value=[.083,.286,1,.276][t],i.cloud.value=[0,.74,.938,.822][t],i.snow.value=t===3?.85:n===3?.36:0,i.sun.value.copy([new V(-.67,-.74,.54),new V(-.711,.56,.204),new V(-.23,-.77,.625)][e]).normalize(),e>0&&this.nightLoad(),this.invalidate(),this.rainV&&(this.scene.remove(this.rainV),this.rainV.geometry.dispose(),this.rainV.material.dispose(),this.rainV=null),t>=2){let s=t===3,r=s?1913:2732,o=new Float32Array(r*3);for(let l=0;l<o.length;l++)o[l]=(Math.random()-.5)*(l%3===2?29:42);let c=new Tt;c.setAttribute("position",new ut(o,3)),this.rainV=new Ni(c,new $a({size:s?.067:.031,color:s?15922687:12639469,depthWrite:!1,transparent:!0,opacity:s?.83:.57})),this.rainV.frustumCulled=!1,this.scene.add(this.rainV)}}rain(e,t){if(!this.rainV)return;this.rainV.position.copy(t);let n=this.rainV.geometry.attributes.position,i=n.array,s=this.weather===3;for(let r=0;r<i.length;r+=3)i[r+2]-=e*(s?1.36:17),i[r]+=e*(s?.68+Math.cos(this.u.clockTime.value*1.5+r)*.612:2.41),i[r+2]<-14.51&&(i[r+2]+=29),i[r]>21&&(i[r]-=42);n.needsUpdate=!0}reflectPool(e,t,n,i,s){let r=this.u,o=t.x>1610&&t.x<6910&&t.y>-618&&t.y<3660,c=Math.abs(t.x+8888)<250&&Math.abs(t.y+1589)<271,l=Math.abs(t.x-7439)<157&&t.y>-758&&t.y<1100,d=o?6:l?12.124:12.116;if(!i.quality||!o&&!c&&!l||t.z<d+.14||t.z>171||n.z>.542||i.loaded<.77||i.faces>428e4){r.waterReflect.value=0,this.lastWater=-1e6;return}let b=this.lastWaterEye.distanceToSquared(t),f=this.waterDir.dot(n),u=f<.993||b>2.4,m=i.quality===2?74:117;if(e-this.lastWater<m||!u&&i.changes===this.waterChanges&&b<.028&&f>.9998&&e-this.lastWater<1577||e===this.lastShadow&&this.lastWater>0)return;let x=this.lakeCamera,p=this.scene,h=this.renderer;x.fov=Math.min(119,s.fov*1.102),x.aspect=s.aspect,x.position.copy(t),x.position.z=d*2-t.z,x.up.set(0,0,-1),x.lookAt(x.position.x+n.x,x.position.y+n.y,x.position.z-n.z),x.updateProjectionMatrix(),x.updateMatrixWorld(!0),r.waterVP.value.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),r.waterZ.value=d,r.waterReflect.value=0,r.waterView.value=null;let g=i.hideOutside(x,!0),M=this.rainV;M&&(M.visible=!1),r.baking.value=2;try{h.setRenderTarget(this.waterTarget),h.clear(),h.render(p,x)}finally{r.baking.value=0,h.setRenderTarget(null);for(let y of g)y.visible=!0;M&&(M.visible=!0)}r.waterView.value=this.waterTarget.texture,r.waterReflect.value=1,this.lastWater=e,this.waterDir.copy(n),this.lastWaterEye.copy(t),this.waterChanges=i.changes}refresh(e,t,n,i,s,r){let o=this.renderer,c=this.u,l=this.scene;if(c.day.value!==this.lastDay||this.lastLightEye.distanceToSquared(n)>2.25&&e-this.lastLights>116){this.lastLights=e,this.lastDay=c.day.value,this.lastLightEye.copy(n);let u=[];for(let m of this.nearLights){let x=(m[1]-n.x)**2+(m[2]-n.y)**2+(m[3]-n.z)**2,p=m[8]+(m[7]-m[8])*c.day.value;x<2401&&p>3&&u.push([x/(26+Math.sqrt(p)),m,p])}u.sort((m,x)=>m[0]-x[0]),c.glowCount.value=Math.min(u.length,s.quality?6:2);for(let m=0;m<c.glowCount.value;m++){let[,x,p]=u[m],h=m*4;c.glowPos.value.set([x[1],x[2],x[3],Math.min(48,p*.0181)],h),c.glowTint.value.set([x[4],x[5],x[6],x[0]==="AREA"?4:1.18],h)}}if(c.clockTime.value=e*.001,this.rain(t,n),s.quality===2&&!this.requestedHi&&s.loaded>.85&&this.loadSky(!0),s.quality===0||n.z>2600){this.face=-1,c.waterReflect.value=0,c.shadowOn.value=0,c.probeReady.value=0;return}let d=n.z>358?463:n.z>100?236:n.z>38?172:94,b=n.clone().addScaledVector(i,d*.27),f=this.shCnt!==s.changes;if(e-this.lastShadow>260&&(this.anchor.distanceTo(b)>d*.15||f&&e-this.lastShadow>910||!c.shadowOn.value)){let u=this.ortho;Object.assign(u,{left:-d,right:d,top:d,bottom:-d,near:1,far:d>300?4500:1990}),u.position.copy(b).addScaledVector(c.sun.value,u.far*.506),u.lookAt(b),u.updateProjectionMatrix(),u.updateMatrixWorld(!0),c.shVP.value.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),this.dome.visible=!1,this.rainV&&(this.rainV.visible=!1),o.setRenderTarget(this.rt),o.clear(),l.overrideMaterial=this.cast;let m=s.hideOutside(u,!0);try{o.render(l,u)}finally{for(let x of m)x.visible=!0;l.overrideMaterial=null,o.setRenderTarget(null)}this.dome.visible=!0,this.rainV&&(this.rainV.visible=!0),c.shadow.value=this.rt.depthTexture,c.shadowOn.value=1,this.anchor.copy(b),this.lastShadow=e,this.shCnt=s.changes}if(this.reflectPool(e,n,i,s,r),s.quality<2||n.z>510||!c.skyReady.value||s.loaded<.79||s.faces>395e4){c.probeReady.value=0,this.face=-1,this.cnt=-1;return}if(e!==this.lastShadow&&(this.face<0&&e-this.lastProbe>3961&&(this.probePos.distanceTo(n)>46||this.cnt!==s.changes)&&(this.probe.position.copy(n),this.probe.position.z+=.61,this.probe.updateMatrixWorld(!0),this.face=0,this.probePos.copy(n)),this.face>=0)){let u=this.face,m=this.probe.children[u],x=s.hideOutside(m);this.target.texture.generateMipmaps=u===5,c.baking.value=1;try{o.setRenderTarget(this.target,u),o.render(l,m)}finally{o.setRenderTarget(null),c.baking.value=0;for(let p of x)p.visible=!0}if(this.face++,this.face===6){let p=this.front;this.front=this.target,this.target=p,this.face=-1,this.cnt=s.changes,this.lastProbe=e,c.env.value=this.front.texture,c.probeReady.value=1}}}};var{sin:jn,cos:el,tan:wd,hypot:fi,PI:Sd,floor:nl,round:po,abs:Aa,min:Td,max:as}=Math,ss=(a,e)=>a-e*nl(a/e),al=a=>a<=0?0:a>=1?1:a*a*(3-2*a),zn=a=>a[a.length-1][0],Vg=/西城 · (?:远街魂导车|魂导轿车|小型接驳车|环城线巴士)/,Gg=/精装 · 载具(?:00|01|10)/,Wg=/西城 · 星轨列车/,Rd=a=>po(a[12]*100)+","+po(a[13]*100)+","+po(a[14]*1e3);function uo(a){let e=a.matrix.clone(),t=e.elements;return{site:a,base:e,p:t,e:a.matrix.elements,sx:fi(t[0],t[1],t[2]),sy:fi(t[4],t[5],t[6]),sz:fi(t[8],t[9],t[10]),lift:0}}function rs(a){return a.site.moving=!0,a}function is(a,e,t){let n=0,i=e.length-1;for(;i-n>1;){let X=n+i>>>1;e[X][0]<=t?n=X:i=X}let s=e[n],r=e[i],o=r[0]-s[0],c=Td(1,as(0,(t-s[0])/o)),l=1-c,d=c*c*(3-2*c),b=c*l*o,f=6*c*l/o,u=l*(1-3*c),m=c*(3*c-2),x=el(s[4]),p=jn(s[4]),h=wd(s[5]),g=el(r[4]),M=jn(r[4]),y=wd(r[5]),w=r[1]-s[1],_=r[2]-s[2],T=r[3]-s[3],v=a.e;v[12]=s[1]+w*d+b*(l*x-c*g),v[13]=s[2]+_*d+b*(l*p-c*M),v[14]=s[3]+T*d+b*(l*h-c*y)+a.lift;let A=w*f+u*x+m*g,I=_*f+u*p+m*M,k=T*f+u*h+m*y,F=fi(A,I),P=fi(F,k),E=A/F,C=I/F,N=F/P,U=k/P,H=s[6]+c*(r[6]-s[6]),L=el(H),j=jn(H);v[0]=E*N*a.sx,v[1]=C*N*a.sx,v[2]=U*a.sx,v[4]=(-C*L-E*U*j)*a.sy,v[5]=(E*L-C*U*j)*a.sy,v[6]=N*j*a.sy,v[8]=(C*j-E*U*L)*a.sz,v[9]=(-E*j-C*U*L)*a.sz,v[10]=N*L*a.sz}function bo(a,e,t,n,i=0){let s=zn(a),r=e.length;for(let o=0;o<r;o++){let c=rs(e[o]);c.start=i?(nl(o*i/r)+n+.038*jn(o*7.39+n*17))*s/i:c.station}return{line:a,cars:e,speed:t,length:s}}function tl(a,e){let{cars:t,line:n,length:i,speed:s}=a,r=s*e;for(let o of t)is(o,n,ss(o.start+r,i))}function qg(a,e,t,n){let[i,s,r,o,c,l=0,d=0]=t,b=a[i],f=a[s],u=a[r],m=e[i],x=e[s],p=e[r],h=as(1,m.length,l),g=as(1,p.length,d),M=zn(b)/(h*n),y=zn(u)/(g*n);if(M<8||M>16||y<10||y>22)return null;let w=bo(b,m,M,0,h),_=bo(u,p,y,0,g),T=o/M,v=(zn(u)-c)/y,A=as(2*x.length,po((T+v+zn(f)/11.7)/n)),I=A*n,k=I-T-v,F=107/M,P=107/y,E=8.4,C=(zn(f)-M*(F+.5*E)-y*(P+.5*E))/(k-F-P-E),N=k-P-E,U=zn(f)-y*P-(C+y)*E*.5;for(let H=0;H<x.length;H++){let L=rs(x[H]);L.start=(nl(H*A/x.length)+.5+.021*jn(H*1.417))*n}return{inlet:w,outlet:_,bend:f,middle:x,va:M,vb:y,vc:C,enter:T,exit:v,period:I,duration:k,joinOut:c,rise:E,aHold:F,bHold:P,startChange:N,changePos:U}}function Ad(a,e,t,n){let i=a/e;return a*(t+(n-t)*i*i*(1-.5*i))}function Xg(a,e){tl(a.inlet,e),tl(a.outlet,e);let{middle:t,period:n,enter:i,va:s,vb:r,vc:o,bend:c,duration:l,joinOut:d,aHold:b,bHold:f,rise:u,startChange:m,changePos:x}=a;for(let p of t){let h=ss(e+p.start,n)-i;if(h<0){is(p,a.inlet.line,(h+i)*s);continue}if(h>=l){is(p,a.outlet.line,d+(h-l)*r);continue}let g;h<=b?g=h*s:h<b+u?g=b*s+Ad(h-b,u,s,o):h<m?g=x+(h-m)*o:h<l-f?g=x+Ad(h-m,u,o,r):g=zn(c)+(h-l)*r,is(p,c,g)}}function Jg(a,e,t){let n=new Map,i=[],s=0,r=0;for(let o of e){let{site:c,p:l}=o,d=l[12],b=a.y-l[13],f=b>0?1:-1;if(d<a.west||d>a.terminus||Aa(l[0]/o.sx-f)>.003||Aa(l[14]-12)>.17)continue;let u=d>a.border,x=(u?a.station:d>a.widthChange?a.extension:a.lanes).findIndex(h=>Aa(Aa(b)-h)<.169);if(x<0)continue;o.addon=t.get(Rd(l)),u&&(/远街魂导车/.test(c.name+" "+c.data)||r++,o.addon&&s++);let p=f+"-"+x+"-"+u;n.has(p)||n.set(p,{k:x,dir:f,west:u,list:[]}),n.get(p).list.push(o)}for(let{k:o,dir:c,west:l,list:d}of n.values()){if(l&&s<r)continue;let b=d.some(M=>M.p[12]>a.widthChange+170),f=l?a.border+9:a.west,u=l?a.terminus:b?a.border-9:a.widthChange-7,m=u-f,x=l?10.98-o*1.02:15.37-o*1.14,p=d.length,h=l?14.8:11.52;d.sort((M,y)=>M.p[12]-y.p[12]);let g=f-.5*h;for(let M=0;M<p;M++){let y=rs(d[M]);y.addon&&rs(y.addon);let w=as(g+h,Td(y.p[12],u-(p-M-.5)*h));y.start=w-f,g=w;let _=al((y.p[12]-a.widthChange+14)/28);y.dz=y.p[14]-.012*_,y.dy=y.p[13]+c*(a.extension[o]-a.lanes[o])*_}i.push({list:d,start:f,length:m,dir:c,rate:x,west:l,k:o})}return i}function Kg(a,e,t){for(let{list:n,start:i,length:s,dir:r,rate:o,west:c,k:l}of e){let d=r*o*(t+.286*jn(t*.169+l*.424+r));for(let b of n){let{e:f,p:u,addon:m}=b,x=i+ss(b.start+d,s);if(f[12]=x,c)f[13]=u[13]+(l===2?.32*r:0),f[14]=u[14];else{let p=al((x-a.widthChange+14)/28);f[13]=b.dy-r*(a.extension[l]-a.lanes[l])*p,f[14]=b.dz+.012*p}m&&(m.e[12]=m.p[12]+x-u[12],m.e[13]=m.p[13]+f[13]-u[13],m.e[14]=m.p[14]+f[14]-u[14])}}}function Yg(a,e,t){let n=e.filter(l=>Aa(l.p[13]-a.tracks[t])<.025).sort((l,d)=>l.p[12]-d.p[12]);if(n.length!==6||n.some((l,d)=>d&&Aa(l.p[12]-n[d-1].p[12]-a.spacing)>.005))return null;let i=(n[0].p[12]+n[5].p[12])*.5;for(let l of n)rs(l),l.offset=l.p[12]-i;let[s,r]=a.stations,o=(r-s)/a.speed+a.accelTime,c=o+a.dwell;return{cars:n,travel:o,half:c,delay:t?8.25:c,start:s,end:r}}function Ed(a,e){let t=a/e.accelTime;return .5*e.speed*(a-e.accelTime*jn(Sd*t)/Sd)}function Zg(a,e,t){let{travel:n,half:i,cars:s,start:r,end:o}=e,c=ss(t+e.delay,2*i),l=ss(c,i)-a.dwell,d;l<0?d=0:l<a.accelTime?d=Ed(l,a):l<n-a.accelTime?d=a.speed*(l-.5*a.accelTime):d=o-r-Ed(n-l,a);let b=c<i?r+d:o-d;for(let f of s){let u=b+f.offset;f.e[12]=u,f.e[14]=f.p[14]+a.rise*(1-al((u-a.join+12)/24))}}var mo=class{constructor(e,t){if(this.trains=[],this.merges=[],this.flows=[],this.streets=[],!e||e.version!==1||!Array.isArray(t))return;this.db=e;let n=[],i=[],s=new Map,r={};for(let o of Object.keys(e.lanes))r[o]=[];for(let o of t){if(!o?.matrix?.elements||!o.matrix.clone)continue;let c=o.name+" "+o.data,l=o.meta?.线路;if(typeof l=="string"&&l.startsWith("outer")){let d=o.meta.车道,b=+o.meta.沿路里程,f=e.lanes[d];if(!Array.isArray(f)||!Number.isFinite(b)||b<0||b>zn(f))continue;let u=uo(o);u.station=b;let m={...u,e:new Array(16)};if(is(m,f,b),u.lift=u.p[14]-m.e[14],fi(u.p[12]-m.e[12],u.p[13]-m.e[13])>.21||Aa(u.lift)>.42)continue;r[d].push(u)}else if(l==="central"||!l&&Vg.test(c))i.push(uo(o));else if(!l&&Wg.test(c))n.push(uo(o));else if(!l&&Gg.test(c)){let d=uo(o);s.set(Rd(d.p),d)}}for(let o of Object.keys(r))r[o].sort((c,l)=>c.station-l.station);for(let[o,c]of e.trips.entries()){let[l,d,b]=c,f=qg(e.lanes,r,c,o?1.883:1.979);if(f)this.merges.push(f);else for(let m of[l,b])r[m].length&&this.flows.push(bo(e.lanes[m],r[m],m===l?11.21:15.96,0));let u=b.slice(0,-1)+"0";this.flows.push(bo(e.lanes[u],r[u],o?18.69:19.58,0))}this.streets=Jg(e.avenue,i,s);for(let o=0;o<e.rail.tracks.length;o++){let c=Yg(e.rail,n,o);c&&this.trains.push(c)}}update(e,t,n){if(!this.db||!Number.isFinite(e))return;let i=e+.394*jn(e*.145)+.284*jn(e*.076);for(let s of this.merges)Xg(s,i);for(let s of this.flows)tl(s,i);Kg(this.db.avenue,this.streets,e);for(let s of this.trains)Zg(this.db.rail,s,e)}};var Cd=Math.PI*2,Vn=(a,e,t)=>Math.max(e,Math.min(t,a)),os=(a,e=0)=>Number.isFinite(a)?a:e,on=(a,e,t)=>a+t*(e-a),Cn=(a,e,t,n)=>on(a,e,-Math.expm1(-t*n));function qt(a,e=0,t=1){let n=Vn((a-e)/(t-e),0,1);return n*n*(3-2*n)}var Hn=V,Qg=sn,il=["pelvis","spine","chest","neck","head"];for(let a of["L","R"])for(let e of["upper_arm","forearm","hand","thigh","shin","foot"])il.push(e+"."+a);var go=class{constructor(e){if(!Array.isArray(e)||e.length!==17)throw new TypeError("Walker expects one T01/T02 bones array from skin.json");this.rest=e.map((t,n)=>{if(t.name!==il[n]||t.head?.length!==3||t.tail?.length!==3)throw new TypeError("Unexpected student bone at "+n+" (expected "+il[n]+")");let i=new Hn().fromArray(t.head),s=new Hn().fromArray(t.tail).sub(i),r=s.length();if(!(r>.001)||!Number.isFinite(r))throw new TypeError("Invalid length for "+t.name);return{head:i,axis:s.normalize(),len:r,parent:t.parent}}),this.p=this.rest.map(t=>t.head.clone()),this.q=this.rest.map(()=>new Qg),this.out={bones:new Float32Array(272),eye:[0,0,0],step:!1},this.M=new Ke,this.E=new Sn(0,0,0,"ZXY"),this.a=new Hn,this.b=new Hn,this.delta=new Hn,this.scale=this.rest[0].head.z/.909,this.eyeRest=new Hn(0,-.092,1.649).multiplyScalar(this.scale),this.shoes=this.rest[10].head.x/this.scale<.089?.897:1,this.legs=[8,14].map((t,n)=>({thigh:t,side:n===0?1:-1,ankle:new Hn,hip:new Hn,pole:new Hn,length:this.rest[t].len+this.rest[t+1].len,pitch:0,yaw:0})),this.phase=.183,this.time=this.v=this.spin=this.stair=this.air=this.airTime=0,this.seat=this.duck=this.first=this.impact=this.walk=0,this.fwd=1,this.lateral=0,this.wasGrounded=!0,this.tick(0,{})}_rot(e,t,n,i){this.q[e].setFromEuler(this.E.set(t,n,i,"ZXY"))}_child(e){let t=this.rest[e];return this.p[e].copy(t.head).sub(this.rest[t.parent].head).applyQuaternion(this.q[t.parent]).add(this.p[t.parent])}_foot(e,t,n,i,s,r,o,c){let l=this.scale,d=e.side,b=this.rest[e.thigh+2].head,f=t<n,u=f?t/n:(t-n)/(1-n),m=f?0:Math.sin(Math.PI*u),x=this.walk*(1-this.seat),p=this.fwd,h=this.lateral,g=this.air,M=u*(1-u),y=f?.5-u:qt(u)-.5-(1-n)/n*M*(1-2*u)*Math.exp(-14*M),w=qt(Math.abs(this.spin),.14,2.5),_=Math.sign(this.spin),T=i*y,v=.437*h*T,A=.214*Math.abs(h)*i,I=p*T-c*d*_*y,k=(-.224*Math.max(0,p)+.229*Math.max(0,-p))*(1-o*.73)*(1-r*.39),F=(.433+.314*r)*Math.max(0,p)-.204*Math.max(0,-p),P=f?k*(1-qt(u,0,.197))+F*qt(u,.58,1):on(F,k,qt(u,.093,.792))+.066*r*m;P*=x*(1-.46*this.duck),P=on(P,.24+.11*d,g);let E=this.shoes*.205*l,C=this.shoes*.067*l,N=P>0?-E:C,U=Math.sin(P),H=Math.cos(P),L=b.z*H-N*U,j=N*(1-H)-b.z*U,X=this.stair>=0,ae=o*l*.088*m*qt(X?y:-y,-.37,.44),se=s*m**1.44*(1+r*.49*(1-2*u)),pe=e.ankle;pe.x=b.x+d*(.021*x+.046*this.duck)*l+d*A+v+.016*Math.abs(h)*d*m*l,pe.y=b.y-I+j+this.duck*.026*l,pe.z=L+ae+se,pe.y=on(pe.y,b.y+(.028-d*.125)*l,g),pe.z=on(pe.z,b.z+(.118-d*.049)*l,g),pe.x=on(pe.x,b.x+d*.053*l,this.seat),pe.y=on(pe.y,-.329*l,this.seat),pe.z=on(pe.z,b.z,this.seat),e.pitch=P*(1-this.seat),e.yaw=((.14*h+.312*_*w)*y+d*.054*this.duck)*x}_leg(e){let t=e.thigh,n=this.rest[t],i=this.rest[t+1],s=this.p[t].copy(e.hip),r=this.a.copy(e.ankle).sub(s),o=Vn(r.length(),Math.abs(n.len-i.len)+3e-4,e.length-45e-6);r.normalize();let c=this.p[t+2].copy(s).addScaledVector(r,o),l=(n.len**2-i.len**2+o**2)/(2*o),d=Math.sqrt(Math.max(0,n.len**2-l*l)),b=e.pole.set(e.side*(.055+.25*this.duck+.081*this.seat)+this.lateral*.122,-1,0);b.addScaledVector(r,-r.dot(b)).normalize();let f=this.p[t+1].copy(s).addScaledVector(r,l).addScaledVector(b,d);this.q[t].setFromUnitVectors(n.axis,this.b.copy(f).sub(s).normalize()),this.q[t+1].setFromUnitVectors(i.axis,this.b.copy(c).sub(f).normalize()),this._rot(t+2,e.pitch,0,e.yaw)}_arm(e,t,n,i,s,r){let o=this.walk*(1-this.seat),c=n*o,l=i*this.fwd,d=this.lateral*o,b=t*o*(.291+.324*n)*l,f=.092+o*(.126+.731*n)-.079*b,u=.057+.298*c+b+.037*this.duck-r*.44,m=t*(.112-.133*this.duck-.037*c)+.171*d*i;this._child(e),this._rot(e,on(u,-.129,this.seat),on(m,t*.232,this.seat),-.042*t*o),this.q[e].premultiply(this.q[2]),this._child(e+1),this._rot(e+1,on(-f,-1.266,this.seat),t*(.059+.049*c+.109*this.seat),-t*.122*c),this.q[e+1].premultiply(this.q[e]),this._child(e+2),this._rot(e+2,on(.041+t*s*o*.112,.036,this.seat),t*.033,0),this.q[e+2].premultiply(this.q[e+1])}tick(e,t={}){e=Vn(os(e),0,.25),this.time=(this.time+e)%(Cd/1.651);let n=!!t.seat,i=t.grounded!==!1||n,s=n?0:Vn(os(t.speed),0,6.2),r=n?0:Vn(os(t.turn),-7,7),o=n||!i?0:Vn(os(t.stairs),-4,4),c=Vn(os(t.strafe),-1,1);this.seat=Cn(this.seat,+n,10,e),this.duck=Cn(this.duck,t.crouch&&!n?1:0,12,e),this.first=Cn(this.first,+!!t.first,13,e),this.air=Cn(this.air,+!i,i?24:11,e),this.v=Cn(this.v,s,s>this.v?13:16,e),this.spin=Cn(this.spin,r,15,e),this.stair=Cn(this.stair,o,14,e),this.lateral=Cn(this.lateral,-c,13,e),this.fwd=Cn(this.fwd,(t.back?-1:1)*Math.sqrt(Math.max(0,1-c*c)),13,e);let l=i&&!this.wasGrounded&&this.airTime>.081&&!n;this.airTime=i?0:this.airTime+e,this.wasGrounded=i,this.impact=l?1:this.impact*Math.exp(-14*e);let d=this.scale,b=this.v/d,f=qt(Math.abs(this.spin),.32,1.94),u=Math.max(qt(b,.024,.41),.62*f,.77*qt(Math.abs(this.stair),.09,.91));this.walk=Cn(this.walk,i&&!n?u:0,16,e);let m=this.walk*(1-this.seat),x=qt(Math.abs(this.stair),.055,.824)*m,p=qt(b,1.812,3.75)*(1-this.duck*.791)*(1-.419*x),h=Math.min(3.87,1.284+.586*Math.min(2.282,b)+.243*Math.max(0,b-2.282)+.337*x+.173*f),g=e*.5*h*qt(m,.002,.64),M=Math.floor(2*(this.phase+g))>Math.floor(2*this.phase);this.phase=(this.phase+g)%1,this.out.step=l||M&&i&&!n&&m>.238&&(s>.07||Math.abs(r)>.524||Math.abs(o)>.15);let y=.61-.067*qt(b,.812,2.01)-.267*p,w=(.762+p*.068-.107*this.duck-.162*x)*d,_=Vn(Math.min(y,w*h/(2*Math.max(.09,this.v))),.202,.613),T=Math.min(w,2*this.v*_/h)*m,v=.12*d*f*(1-qt(b,.041,.996))*m,A=d*m*(.083+.251*p+.093*x+.013*this.duck);this._foot(this.legs[0],this.phase,_,T,A,p,x,v),this._foot(this.legs[1],(this.phase+.5)%1,_,T,A,p,x,v);let I=this.phase*Cd,k=Math.cos(I+.034),F=Math.cos(I-.411),P=Math.cos(I-_*Math.PI),E=Math.cos(2*(I-_*Math.PI)),C=Math.sin(this.time*1.651)+.19*Math.sin(this.time*3.302-.52),N=1-.56*this.first,U=m*this.fwd*k,H=Vn(this.spin*.182,-1,1),L=m*(.044+.176*p)*this.fwd+.301*this.duck+.123*x+.047*this.seat+.044*this.impact,j=this.lateral*m*(.059+p*.079)+H*.118*m,X=-.112*U+H*.038,ae=this.p[0].copy(this.rest[0].head);ae.x+=d*(m*(.033-.013*p)*P+.0027*C*(1-m))*(1-this.seat),ae.y+=d*(.098*this.duck+.122*this.seat-.013*m*this.fwd),ae.z-=d*(.267*this.duck+.429*this.seat+.057*this.impact+m*(.049+.047*p-(.024-.074*p)*E)),ae.z+=d*(.0014*C*(1-m)+.084*this.air)*(1-this.seat),this._rot(0,L*.29,j*.33+m*.029*P,X);let se=1/0;for(let xe of this.legs){let Le=this.rest[xe.thigh].head;xe.hip.copy(Le).sub(this.rest[0].head).applyQuaternion(this.q[0]);let Y=xe.ankle.x-xe.hip.x-ae.x,$=xe.ankle.y-xe.hip.y-ae.y,ne=Math.sqrt(Math.max(0,(xe.length-21e-5)**2-Y*Y-$*$));se=Math.min(se,xe.ankle.z+ne-xe.hip.z)}let pe=ae.z-se;ae.z=.5*(ae.z+se-Math.hypot(pe,(.0081+.022*p)*d));for(let xe of this.legs)xe.hip.add(ae),this._leg(xe);this._child(1),this._rot(1,.597*L+.0061*C,.639*j,.015*U+.077*H),this._child(2),this._rot(2,L+.0091*C,j-.028*P*m,U*(.111+.046*p)+.113*H),this._child(3),this._rot(3,L*.634+.008*C,.417*j,.032*U+.172*H),this._child(4),this._rot(4,L*.173+.009*E*m*N+.003*C,.171*j,.012*U+.217*H*N),this._arm(5,1,p,k,F,L),this._arm(11,-1,p,k,F,L);for(let xe=0;xe<17;xe++)this.delta.copy(this.rest[xe].head).applyQuaternion(this.q[xe]).negate().add(this.p[xe]),this.M.makeRotationFromQuaternion(this.q[xe]).setPosition(this.delta).toArray(this.out.bones,16*xe);return this.a.copy(this.eyeRest).sub(this.rest[4].head).applyQuaternion(this.q[4]).add(this.p[4]).toArray(this.out.eye),this.out}};var qe=a=>document.getElementById(a),xo="新作·地标",$g=[["C07","黄金古树 · 隔湖远望"],["J06","海神阁 · 老树覆檐"],["C03","海神阁 · 主阶"],["SP1","传灵塔 · 仰望群星门"],["SP4","传灵塔 · 穹厅图壁"],["SP8","传灵塔 · 观星仪"],["WG1","史莱克学院 · 西门"],["WG5","西门 · 门枢与券腹"],["FO1","百炼院 · 市属锻造师协会"],["FO2","匠师街 · 拱顶与炉塔"],["FO4","百炼院 · 工艺长廊"],["F01","锻造师协会 · 旧分会"],["F03","旧分会 · 楼上书案"]],e0=a=>'<svg><use href="#i-'+a+'"/></svg>';function xt(a,e,t){let n=document.createElement(a);return e&&(n.className=e),t&&(n.textContent=t),n}function cs(a,e,t){let n=xt("button",t,a);return n.onclick=e,n}var t0=[["W03","外城天际线"],["U01","传灵塔广场"],["P18","翼下步廊"],["P19","咨询台"],["P20","还车点"],["V16","桥下雨水花园"],["V17","临水木桥"],["V21","栏索与木纹"],["V18","唐门东垣与三桥"],["V22","石桥莲柱"],["V23","水面望桥"],["V19","候车廊前"],["V06","临云中心"],["V11","西环书房"],["V12","列车驾驶端 · 停车看样"],["V13","星轨车厢 · 停车看样"],["V14","弧面玻璃"],["V15","站台候车线"],["A10","工读生宿舍"],["B21","泮桥东侧"],["B22","冰裂梅窗"],["W11","湖心古树"],["C01","南岸初见海神湖"],["C33","芦汀浅滩"],["C31","阁门铜扣"],["C32","门内看庭院"]],n0=[["W03","传灵塔天际线"],["W01","全城鸟瞰"],["U01","塔前广场"],["U11","凌空港"],["A15","西线列车"],["A01","门楼下"],["W06","西门东望"],["A03","外院主楼"],["B01","内院山门"],["W05","内院和湖"],["C07","水面望岛"],["C27","海神阁"]],yo=class{constructor(e){this.c=e,this.sequence=["spirit","studio_arcade","studio_desk","courtyard","spirit_hall","spirit_cloud","guild_old","air","studio_bridge","studio_books","studio_foyer","west_station","studio_station","west_skyline","west_gate","west_arch","west_street","west_bar","academy_court","academy_gallery","workers","gate","founders","pond","studio_screen","pine_walk","dock","island_dock","trail","sanctum","studio_latch","council","balcony"];for(let t of document.querySelectorAll("[data-mode]"))t.onclick=()=>e.setMode(t.dataset.mode);for(let t of["places","lighting","guide","setup"])qe(t).onclick=()=>this.open(t);qe("shade").onclick=qe("close").onclick=()=>this.close(),qe("back").onclick=()=>e.next(-1),qe("next").onclick=()=>e.next(1),qe("full").onclick=()=>this.fullscreen(),qe("reset").onclick=()=>this.reset(),qe("action").onclick=()=>e.useAction(),qe("recover").onclick=()=>this.clean()}get closed(){return qe("panel").hidden}sync(){let e=this.c;for(let t of document.querySelectorAll("[data-mode]"))t.setAttribute("aria-current",String(e.mode===t.dataset.mode));qe("vertical").hidden=qe("lift").hidden=e.mode!=="drone",qe("zone").textContent=e.mode==="film"?"电影巡游　"+String(e.activeCut+1).padStart(2,"0")+" / 16":e.focus?.zone||"史莱克城",qe("place").textContent=e.mode==="film"?e.cameras[e.activeCamera].title:e.focus?.title||"学院西门",qe("caption").textContent=e.mode==="film"?"拖动接管镜头，或用左右按钮切换机位。":e.focus?.caption||""}tick(){let e=this.c,t=e.camera.position;if(e.statsOn&&(qe("gpu").textContent=e.adapter.replace("NVIDIA GeForce ","").replace(" Laptop GPU","").replace("(R)","")+"　·　"+(e.fps?Math.round(e.fps)+" FPS":"载入中")+(this.closed?"":"　菜单节能")),qe("perf")&&(qe("perf").textContent=e.canvas.width+" × "+e.canvas.height+"　/　"+(e.autoadapt?"自动 · ":"")+["流畅","均衡","精细"][e.quality]+"　/　菜单内节能"),qe("needle").style.transform="rotate("+(90-e.yaw*180/Math.PI)+"deg)",qe("metaA").textContent=(e.walking?"步速 ":"速度 ")+Math.round(e.actSpeed*3.6)+" km/h",qe("metaB").textContent="标高 "+t.z.toFixed(1)+" m",qe("status").textContent=e.atlas.blocks.failure&&e.atlas.loaded<.99?"部分细节正在重试":e.atlas.loaded<.69?"正在载入街区　"+Math.floor(e.atlas.loaded*100)+"%":"",qe("action").hidden=!e.action,e.action&&(qe("action").textContent="X　"+e.action.label),e.mode!=="film"&&t.z<515&&!e.fixedShot){let n=e.nearest(t);if(n&&n.id!==e.selected&&e.focus){let i=Math.hypot(t.x-n.pos[0],t.y-n.pos[1],t.z-n.pos[2]),s=Math.hypot(t.x-e.focus.pos[0],t.y-e.focus.pos[1],t.z-e.focus.pos[2]);i+18<s&&i<(e.walking?42:94)&&Math.abs(t.z-n.pos[2])<30&&(e.focus=n,e.selected=n.id,this.sync())}}}toast(e){let t=qe("toast");clearTimeout(this.to),t.textContent=e,t.classList.add("show"),this.to=setTimeout(()=>t.classList.remove("show"),2320)}close(){this.closed||(qe("panel").hidden=qe("shade").hidden=!0,this.c.lastAdapt=performance.now()+1150,this.c.fpsTime=performance.now(),this.c.st=this.c.frameno,this.c.deadline=0,this.c.canvas.focus({preventScroll:!0}))}clean(){document.body.classList.toggle("clean"),qe("hud").hidden=document.body.classList.contains("clean"),qe("recover").hidden=!qe("hud").hidden}reset(){let e=this.c;this.close(),e.setMode("drone",!1),e.shot("A01","west_gate"),e.activeCut=0,e.flight=29,history.replaceState(null,"",location.pathname),this.sync(),this.toast("回到学院西门")}async fullscreen(){try{document.fullscreenElement?await document.exitFullscreen():await qe("stage").requestFullscreen()}catch{this.toast("可使用浏览器的全屏功能")}}open(e){if(!this.closed&&this.last===e){this.close();return}this.last=e,document.exitPointerLock?.();let t=this.c,n=qe("body");t.keys.clear(),t.intent.set(0,0),n.replaceChildren(),n.scrollTop=0,qe("panel").hidden=qe("shade").hidden=!1,qe("panel").classList.toggle("short",e!=="places"),qe("panelTitle").textContent={places:"地标导航",lighting:"光线与天气",guide:"操作说明",setup:"画质与人物"}[e];let i=o=>n.append(xt("h3","",o)),s=o=>n.append(xt("p","",o)),r=(o,c,l)=>{let d=xt("div","row");o.forEach((b,f)=>d.append(cs(b,()=>{l(f),[...d.children].forEach((u,m)=>u.classList.toggle("on",m===f))},c===f?"on":""))),n.appendChild(d)};if(e==="places"){this.places(n);return}if(e==="guide"){s("从西门站出发，沿青砖街走到外院，穿过林荫后渡湖登岛。可以随时在地标导航中换一处落脚。");let o=[["1 2 3 4","飞行、第一人称、第三人称、电影"],["W A S D","前后与左右移动"],["Q E","无人机下降与上升"],["Shift","加速飞行或跑步"],["拖动 / 方向键","抬头、低头、转身"],["右键 / Esc","锁定鼠标与退出"],["滚轮","飞行调速，步行调整视角"],["X","乘电梯或在渡口过湖"],["V / Z","切换人称与左右肩"],["M / R","地标导航与返回起点"],["F / H","全屏与隐藏控制栏"],["G","显示显卡与帧率"]];for(let[l,d]of o){let b=xt("div","how"),f=xt("span");l.split(" ").forEach(u=>f.append(xt("kbd","",u))),b.append(f,xt("span","",d)),n.appendChild(b)}i("触屏"),s("左手推动摇杆，右手拖动画面。飞行时点按升降键。若帧率较低，可切换为流畅画质。"),i("关于"),s("《龙王传说》时期的史莱克城，非官方三维建筑习作。场景、空间尺度与室内布置包含原创设计。");let c=xt("a","small","素材来源和第三方许可 ↗");c.href="./credits.txt",c.target="_blank",c.rel="noopener",n.append(c)}if(e==="lighting"){let o=t.atmos;i("时刻"),r(["日间","傍晚","夜间"],o.sunMode,c=>o.set(c,o.weather,o.season)),i("天气"),r(["晴朗","薄雾","细雨","飘雪"],o.weather,c=>o.set(o.sunMode,c,o.season)),i("季节"),r(["春","夏","秋","冬"],o.season,c=>o.set(o.sunMode,o.weather,c)),i("曝光"),this.range(n,.46,1.87,.01,o.u.expo.value,c=>{o.u.expo.value=c})}if(e==="setup"){i("当前设备"),s(t.adapter||"浏览器未提供显卡名称");let o=xt("p");o.id="perf",n.append(o),i("画质"),r(["自动","流畅","均衡","精细"],t.autoadapt?0:t.quality+1,l=>{t.autoadapt=l===0,t.useScale=1,t.quality=t.atlas.quality=l===0?t.integrated||matchMedia("(pointer:coarse)").matches?0:1:l-1,t.preference("quality",l?l-1:"auto"),t.slow=t.stable=0,t.atlas.triangleLimit=0,t.atlas.clearQueue(),t.resize(),t.atmos.invalidate()}),s("流畅模式减少远景和动态阴影。精细模式增加局部反射。");let c=[0,30,60,90,120];i("帧率上限"),r(["不限","30","60","90","120"],c.indexOf(t.fpsCap),l=>{t.fpsCap=c[l],t.preference("cap",t.fpsCap),t.deadline=t.slow=t.stable=0,t.lastAdapt=performance.now()+1111}),s(t.integrated?"当前窗口使用核显或低功耗图形设备。若电脑有独显，请用系统中选了高性能显卡的浏览器打开。":"希望降低功耗和风扇声时，可以把帧率限制在 60。"),i("显示显卡和帧率"),r(["关闭","显示"],+t.statsOn,l=>{t.statsOn=!!l,t.preference("stats",l),qe("gpu").hidden=!t.statsOn}),i("随行学员"),r(["短发 · 帆布包","束发 · 皮书包"],t.style==="T01"?0:1,l=>{t.style=["T01","T02"][l],t.preference("style",t.style),t.setMode("third",!1),t.ensureAvatar()}),i("飞行速度"),this.range(n,2,310,1,t.flight,l=>{t.flight=l}," 米/秒"),i("视野"),this.range(n,31,93,1,t.fov,l=>{t.fov=l},"°")}}range(e,t,n,i,s,r,o=""){let c=xt("input");Object.assign(c,{type:"range",min:t,max:n,step:i,value:s});let l=xt("p","",c.value+o);c.oninput=()=>{r(+c.value),l.textContent=c.value+o},e.append(c,l)}places(e){let t=this.c,n=xt("div","map");for(let[f,u,m,x,p]of[["spirit","传灵塔",10,58,0],["west_gate","西门",35,63,1],["academy_court","外院主楼",52,48,0],["gate","内院",71,52,1],["island_dock","海神岛",65,38,0]]){let h=cs("",()=>t.jump(f),p?"bottom":"");h.style.left=m+"%",h.style.top=x+"%",h.append(xt("span","",u)),n.append(h)}e.append(n);let i=xt("div","chapter");for(let[f,u]of[["W01","全城鸟瞰"],["W03","天际线"],["C07","湖面远望"],["C27","登岛见阁"]])i.append(cs(u,()=>t.aerial(f)));e.append(i);let s=xt("input","search");s.type="search",s.placeholder="搜索 "+t.points.length+" 处可达地点",s.setAttribute("aria-label","搜索地标");let r=xt("div","chapter"),o=xt("div"),c=$g.filter(([f])=>t.cameras?.[f]).map(([f,u])=>({id:f,title:u,zone:xo,aerial:!0})),l=[...c.length?[xo]:[],"精选","细节机位","全部","航拍",...new Set(t.points.map(f=>f.zone))],d=l[0];function b(){o.replaceChildren();for(let m of r.children)m.classList.toggle("on",m.textContent===d);let f=s.value.trim().toLocaleLowerCase(),u=f?[...c,...t.points].filter(m=>(m.title+m.zone+m.id).toLowerCase().includes(f)):d===xo?c:d==="精选"?t.ui.sequence.map(m=>t.point[m]):d==="细节机位"?t0.map(([m,x])=>({title:x,id:m,zone:"细节机位",aerial:!0})):d==="航拍"?n0.map(([m,x])=>({title:x,id:m,zone:"航拍",aerial:!0})):t.points.filter(m=>d==="全部"||m.zone===d);for(let m of u.filter(Boolean)){let x=cs("",()=>m.aerial?t.aerial(m.id):t.jump(m.id),"place"+(m.id===t.selected?" chosen":""));x.append(xt("small","",m.zone===xo?m.id:m.zone),xt("b","",m.title)),x.insertAdjacentHTML("beforeend",e0("arrow")),o.append(x)}u.length||o.append(xt("p","","未找到这个地标。试试「西门」或「海神阁」。"))}for(let f of l)r.append(cs(f,()=>{d=f,s.value="",b()}));s.oninput=b,e.append(s,r,o),b()}};globalThis.__academyTraffic=mo;var zt=a=>document.getElementById(a),en=V,sl=new en(0,0,1),a0=Qr.lerp,xn=Qr.clamp,cl=Math.PI,m_=cl*2,Ea=matchMedia("(pointer:coarse)").matches,rl=["A01","W03","U01","T04","T07","U11","A15","A02","A03","A10","B01","B07","C11","C07","C27","C09"],i0=["west_gate","spirit","spirit","spirit_hall","spirit_sky","air","west_station","west_street","academy_court","workers","gate","pond","dock","dock","sanctum","sanctum"];var ui=new URLSearchParams(location.search),vo=(a,e="")=>{try{return localStorage.getItem("academy.web."+a)??e}catch{return e}};function kd(a){let e=a.getExtension("WEBGL_debug_renderer_info");return e&&a.getParameter(e.UNMASKED_RENDERER_WEBGL)||a.getParameter(a.RENDERER)||"WebGL 2"}var Pd=a=>/Intel|Iris|Vega|Radeon\(TM\) Graphics|UHD Graphics|SwiftShader|llvmpipe|Basic Render|Adreno|Mali|Apple GPU/i.test(a)&&!/GeForce|Arc\(TM\) [AB][5-9]/i.test(a);function s0(a){if(Ea||a===0)return!1;if(a>=1)return!0;let e=document.createElement("canvas");e.width=e.height=1;let t=e.getContext("webgl2",{powerPreference:"high-performance",antialias:!1});if(!t)return!1;let n=!Pd(kd(t));return t.getExtension("WEBGL_lose_context")?.loseContext(),n}var Id=null,ll=!1;function _o(a){ll||(ll=!0,console.error(a),zt("intro").classList.remove("done"),zt("intro").hidden=!1,zt("loading").textContent=/webgl|context|renderer/i.test(String(a))?"请启用浏览器硬件加速和 WebGL 2 后重新打开。":"城市场景没有完整载入，请检查网络再试。",zt("bar").style.width="100%",zt("retry").hidden=!1,zt("retry").onclick=()=>location.reload())}function hl(a,e){zt("bar").style.width=(a*100).toFixed(1)+"%",zt("loading").textContent=e}var ol=(a,e)=>Math.hypot(a.x-e[0],a.y-e[1]),r0=a=>[Math.atan2(a.y,a.x),Math.atan2(a.z,Math.hypot(a.x,a.y))],o0=(a,e)=>Math.atan2(Math.sin(e-a),Math.cos(e-a)),dl=class{constructor(e){this.db=e,this.mode="drone",this.flight=29,this.turnKey=0,this.keys=new Set,this.intent=new Je,this.ready=!1,this.pending=!1,this.idle=!1,this.quality=Ea?0:1,this.autoadapt=!0;let t=ui.get("quality")??vo("quality"),n=/^[012]$/.test(t);n&&(this.quality=Number(t)),this.canvas=zt("world"),this.stage=zt("stage"),this.renderer=new no({canvas:this.canvas,alpha:!1,antialias:s0(n?+t:-1),logarithmicDepthBuffer:!0,powerPreference:"high-performance"});let i=this.renderer.getContext(),s=kd(i);this.adapter=s.replace(/^ANGLE\s*\([^,]*,\s*/,"").replace(/\s*(\(0x[0-9a-f]+\).*|Direct3D.*|, D3D.*| Vulkan.*| OpenGL.*)$/i,"").slice(0,81),this.integrated=Pd(s),this.soft=/SwiftShader|llvmpipe|Basic Render/i.test(s),this.integrated&&!n&&(this.quality=0),this.autoadapt=!n,this.useScale=1,this.lastAdapt=0,this.slow=0,this.stable=0,this.statsOn=ui.has("stats")?ui.get("stats")!=="0":vo("stats",this.integrated?"1":"0")==="1",this.fpsCap=Number(vo("cap","0")),[0,30,60,90,120].includes(this.fpsCap)||(this.fpsCap=0),this.deadline=0,zt("gpu").hidden=!this.statsOn,this.renderer.outputColorSpace=At,this.renderer.debug.onShaderError=(r,o,c,l)=>{console.error("Shader failed",r.getProgramInfoLog(o),r.getShaderInfoLog(c),r.getShaderInfoLog(l)),_o(new Error("WebGL shader"))},this.renderer.autoClear=!0,this.camera=new Et(57,innerWidth/innerHeight,.073,68e3),this.camera.up.copy(sl),this.scene=new Ti,this.atmos=new fo(this.renderer,this.scene,e);for(let[r,o,c]of[[4251.528,1445.136,89.0812],[4248.876,1491.755,94.4845],[6749.497,1014.092,12.7885],[6762.651,987.474,12.828],[-1078,40.3,12.045],[-6838,-1618,11.95]])e.nav.paths.push({width:1.15,line:[[r-.383,o,c],[r+.383,o,c]]});this.atlas=new lo(e,this.scene,this.atmos,this.quality),this.now=0,this.t0=performance.now(),this.frameno=0,this.fps=0,this.st=0,this.foot=new en,this.fly=new en,this.viewZ=1.62,this.actSpeed=0,this.runSpeed=0,this.dir=new en,this.yaw=0,this.pitch=0,this.yawBody=0,this.fov=60,this.smoothDir=!1,this.selected="west_gate",this.camEye=new en,this.lastTick=0,this.flySpeed=0,this.prevZ=12,this.style=vo("style")==="T02"?"T02":"T01",this.lensSign=1,this.persons={},this.av=null,this.actors=[],this.points=e.nav.points,this.points.push({id:"workers",title:"工读生宿舍",zone:"外院",pos:[-1078,40.3,12.01],aim:[-1037,45.86,14.07],caption:"沿着青石小径走到木窗前。"},{id:"air",title:"凌空港",zone:"外城",pos:[-6838,-1618,12.071],aim:[-6838,-1771,43.11],caption:"双塔之间是玻璃天桥。"},{id:"courtyard",title:"镜水前庭",zone:"外城",pos:[-10346.28,-1146.27,12.152],aim:[-10358,-755,73.63],caption:"从新建的转乘廊沿着水庭走向塔门。"}),this.point=Object.fromEntries(this.points.map(r=>[r.id,r])),this.links=[...e.nav.links,{from:this.point.boat.pos,point:"island_dock",label:"渡湖去海神岛",radius:36},{from:this.point.island_dock.pos,point:"boat",label:"返回南渡口",radius:15}],this.ui=new yo(this),this.resize(),this.bind()}preference(e,t){try{localStorage.setItem("academy.web."+e,String(t))}catch{}}resize(){let e=this.stage.clientWidth||innerWidth,t=this.stage.clientHeight||innerHeight,n=this.soft&&this.quality===0?268e3:[this.integrated?832e3:1116e3,234e4,467e4][this.quality],i=Math.min(Math.max(1,devicePixelRatio),[1,1.27,1.66][this.quality],Math.sqrt(n/(e*t)))*this.useScale;this.renderer.setPixelRatio(i),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.atlas&&(this.atlas.dirty=!0)}async start(){await this.atlas.init(),this.cameras=this.db.camera,this.activeCut=0,this.focus=this.point.west_gate,this.shot("A01","west_gate");let e=location.hash.slice(1)||ui.get("go"),t=ui.get("mode"),n=ui.get("view");Object.prototype.hasOwnProperty.call(this.cameras,n)?this.aerial(n):e&&Object.prototype.hasOwnProperty.call(this.point,e)&&this.jump(e),["third","first","film","drone"].includes(t)&&(this.setMode(t,!1),this.walking&&this.keepLink(this.selected)),this.ui.sync(),this.time=performance.now(),this.atlas.updateTraffic(0,this.camera.position,0),this.frame(this.time)}setMode(e,t=!0){if(!this.cameras||!["drone","film","first","third"].includes(e))return;if(this.mode===e){e==="film"&&this.next(1);return}let n=this.walking;if(e==="film"&&(this.keys.clear(),this.intent.set(0,0)),e==="film")this.returnFoot=null,this.mode="film",this.enterFilm(this.activeCut);else if(e==="drone")this.returnFoot=n?this.foot.clone():null,this.fly.copy(this.camera.position),this.mode=e,this.fov=60,this.atmos.u.hideHead.value=0;else{if(!n){let i=this.camera.position,s=this.focus;(!s||ol(i,s.pos)>460||Math.abs(i.z-s.pos[2])>165)&&(s=this.nearest(i,!0));let r=!1;if(this.returnFoot)this.foot.copy(this.returnFoot),r=!0,this.returnFoot=null;else{let o=new en(i.x,i.y,i.z-1.66);this.atlas.blocker.safe(o)&&(this.foot.copy(o),this.foot.z=this.atlas.blocker.floor(o),r=!0)}r||(this.foot.set(...s.pos),this.focus=s,this.selected=s.id,(ol(i,s.pos)>12||Math.abs(i.z-s.pos[2])>9)&&this.lookTo(new en(...s.aim).sub(this.foot).addScaledVector(sl,-1.61))),this.lastSafe=null,this.yawBody=this.yaw,this.prevZ=this.foot.z,this.viewZ=this.foot.z+1.63,this.hasStep=!0}this.mode=e,this.fixedShot=!1,this.fov=e==="first"?69:60,this.ensureAvatar()}this.av&&(this.av.visible=this.walking),this.walking&&(this.atlas.holdTrain=!1),this.atlas.clearQueue(),this.atmos.invalidate(),this.ui.sync(),this.walking||this.atlas.leaveGround(),t&&(this.keepLink(e==="film"?"":this.selected),e==="film"?this.ui.toast("电影巡游 · 拖动画面接管相机"):e==="drone"?this.ui.toast(Ea?"拖动环视 · 左摇杆移动 · 右侧升降":"自由飞行 · Q 下降，E 上升，滚轮调速"):this.ui.toast((e==="first"?"第一人称":"第三人称")+" · "+(Ea?"左侧摇杆行走":"W A S D 行走，Shift 快跑")))}get walking(){return this.mode==="first"||this.mode==="third"}lookTo(e){[this.yaw,this.pitch]=r0(e)}shot(e,t){let n=this.cameras[e];n&&(this.returnFoot=null,this.activeCamera=e,this.atlas.holdTrain=e==="V12"||e==="V13",this.fly.set(...n.pos),this.lookTo(new en(...n.dir)),this.fov=xn(2*Math.atan(18/(Math.max(1.2,this.camera.aspect)*n.lens))*180/cl,17,83),this.focus=this.point[t]||this.nearest(this.fly,!0),this.selected=this.focus.id,this.camera.position.copy(this.fly),this.foot.set(...this.focus.pos),this.hasStep=!1,this.fixedShot=!0,this.atlas.clearQueue(),this.atmos.invalidate())}enterFilm(e){this.activeCut=(e+rl.length)%rl.length,this.shot(rl[this.activeCut],i0[this.activeCut]),this.startFly=this.fly.clone(),this.filmT=0,this.filmFov=this.fov,this.filmYaw=this.yaw,this.ui.sync()}next(e){if(this.mode==="film"){this.enterFilm(this.activeCut+e);return}let t=this.ui.sequence;this.jump(t[(Math.max(0,t.indexOf(this.selected))+e+t.length)%t.length])}nearest(e,t=!1){let n=null,i=1e9;for(let s of this.points){let r=ol(e,s.pos)+Math.abs(e.z-s.pos[2])*(t?.4:2.4);r<i&&(i=r,n=s)}return n}jump(e,t=""){let n=this.point[e];n&&(this.ui.close(),t?this.setMode(t,!1):this.mode==="film"&&(this.mode="drone"),this.atlas.holdTrain=!1,this.selected=e,this.focus=n,this.foot.set(...n.pos),this.returnFoot=null,this.hasStep=!0,this.lastSafe=null,this.fixedShot=!1,this.fly.copy(this.foot).addScaledVector(sl,1.68),this.camera.position.copy(this.fly),this.lookTo(new en(...n.aim).sub(this.fly)),this.yawBody=this.yaw,this.viewZ=this.foot.z+1.63,this.prevZ=this.foot.z,this.fov=this.mode==="first"?68:58,this.keys.clear(),this.intent.set(0,0),this.actSpeed=0,this.atlas.clearQueue(),this.atmos.invalidate(),this.ui.sync(),this.ready&&this.ui.toast(n.title),this.keepLink(e))}keepLink(e,t){try{let n=new URL(location.href);n.searchParams.delete("go"),n.searchParams.delete("view"),t&&n.searchParams.set("view",t),n.hash=e||"",this.mode==="drone"?n.searchParams.delete("mode"):n.searchParams.set("mode",this.mode),history.replaceState(null,"",n)}catch{}}aerial(e){this.ui.close(),this.setMode("drone",!1),this.shot(e,{A01:"west_gate",A15:"west_station",W03:"spirit",W01:"academy_court",W05:"island_dock",C07:"dock",C27:"sanctum",U01:"courtyard",P18:"studio_arcade",P19:"studio_desk",P20:"studio_bike",V06:"studio_foyer",V08:"studio_books",V11:"studio_books",V12:"studio_station",V13:"studio_station",V15:"studio_station",V16:"studio_bridge",V17:"studio_bridge",B22:"studio_screen",C31:"studio_latch",C32:"studio_court",A03:"academy_court",W06:"west_gate",B01:"gate",U11:"air"}[e]),this.focus={...this.focus,title:this.cameras[e].title,zone:"无人机航拍"},this.keepLink("",e),this.ui.sync()}ensureAvatar(){if(this.av&&this.av.userData.key===this.style)return;let e=this.db.skins[this.style];if(!e)return;let t=this.atlas.available(e.id,0);if(!t){this.atlas.prime(e.id);return}this.av&&this.scene.remove(this.av),this.walker=new go(e.bones),this.av=new Rt(t,this.atmos.body),this.av.userData.key=this.style,this.av.frustumCulled=!1,this.av.name="学员",this.scene.add(this.av)}useAction(){this.action?.point&&this.jump(this.action.point,this.walking?this.mode:"first")}updateInput(e){let t=x=>this.keys.has(x)?1:0,n=t("KeyW")-t("KeyS")-this.intent.y,i=t("KeyD")-t("KeyA")+this.intent.x,s=Math.sqrt(n**2+i**2);s>1&&(n/=s,i/=s);let r=t("KeyE")-t("KeyQ")+t("Space")-t("KeyC"),o=t("ShiftLeft")||t("ShiftRight"),c=t("ArrowRight")-t("ArrowLeft"),l=t("ArrowUp")-t("ArrowDown");this.mode==="film"&&(c||l||s>.04||r)&&this.setMode("drone",!1),this.yaw-=c*e*1.32,this.pitch=xn(this.pitch+l*e*1.27,-1.544,1.544);let d=Math.sin(this.yaw),b=Math.cos(this.yaw),f=Math.sin(this.pitch),u=Math.cos(this.pitch);this.dir.set(b*u,d*u,f);let m=new en(d,-b,0);if(this.walking){let x=o||s>.98&&Ea?4.97:1.985,p=(b*n+d*i)*x*e,h=(d*n-b*i)*x*e,g=this.atlas.blocker;if(this.collisionVersion!==this.atlas.collisionVersion&&(this.collisionVersion=this.atlas.collisionVersion,!g.safe(this.foot))){let A=g.recover(this.foot,this.lastSafe);A&&this.foot.copy(A)}let M=g.step(this.foot,new en(p,h,0),e);(p||h)&&g.safe(M)&&(this.lastSafe?this.lastSafe.copy(M):this.lastSafe=M.clone()),this.actSpeed=Math.hypot(this.foot.x-M.x,this.foot.y-M.y)/Math.max(3e-4,e);let y=M.z-this.foot.z;this.foot.copy(M);let w=o0(this.yawBody,this.yaw);this.yawBody+=w*(1-Math.exp(-e*15)),this.ensureAvatar();let _=this.foot.z+1.646,T=this.yawBody+cl/2;if(this.av){this.av.visible=!0,this.av.position.copy(this.foot),this.av.rotation.z=T;let A=this.walker.tick(e,{speed:this.actSpeed,turn:xn(w*10,-4,4),back:n<-.15,strafe:i,stairs:xn(y/Math.max(.001,e),-1.5,1.5),grounded:!0,crouch:!1,seat:!1,first:this.mode==="first"});this.av.material.uniforms.bones.value=A.bones,this.atmos.u.hideHead.value=this.mode==="first"?1:0,_=this.foot.z+A.eye[2]}this.viewZ=a0(this.viewZ,_,1-Math.exp(-e*15));let v=this.camEye.copy(this.foot);if(v.z=this.viewZ,this.mode==="first")this.camera.position.copy(this.atlas.blocker.camera(v,v.clone().addScaledVector(new en(b,d,0),.167)));else{v.z-=.232;let A=v.clone().addScaledVector(this.dir,-(this.camera.aspect<.8?3.97:3.48)).addScaledVector(m,(this.camera.aspect<.8?.193:.441)*this.lensSign);A.z=xn(A.z+.581,this.foot.z+.57,this.foot.z+4.92),this.camera.position.copy(this.atlas.blocker.camera(v,A)),this.av&&this.camera.position.distanceTo(v)<.38&&(this.av.visible=!1)}}else if(this.mode==="drone"){let x=this.flight*(o?6.3:1),p=this.fly.clone();(n||i||r)&&(this.fixedShot=!1,this.returnFoot=null),n&&this.fly.addScaledVector(this.dir,n*x*e),i&&this.fly.addScaledVector(m,i*x*e),r&&(this.fly.z+=r*x*e*.82),this.fly.x=xn(this.fly.x,-17200,16800),this.fly.y=xn(this.fly.y,-15280,13e3);let h=(this.fly.x-4250)**2/2250**2+(this.fly.y-1500)**2/1750**2<1.11;this.fly.z=xn(this.fly.z,h?6.68:12.583,14910),this.camera.position.copy(this.fly),this.actSpeed=p.distanceTo(this.fly)/Math.max(.001,e)}else{this.filmT+=e,this.filmT>8.7&&this.enterFilm(this.activeCut+1);let x=this.filmT/8.7,p=this.fly.z>180?31:this.fly.z>50?7:.77;this.camera.position.copy(this.startFly).addScaledVector(m,(x-.5)*p),this.fov=this.filmFov*(1-.069*x)}this.camera.fov=this.fov,this.camera.updateProjectionMatrix(),this.camera.lookAt(this.camera.position.clone().add(this.dir)),this.camera.updateMatrixWorld(!0)}frame(e){if(ll)return;if(document.hidden&&this.frameBound){this.time=e,requestAnimationFrame(this.frameBound);return}let t=this.ready?this.ui.closed?this.fpsCap:Math.min(this.fpsCap||30,30):0;if(t){let i=1e3/t;if(e<this.deadline-.75){requestAnimationFrame(this.frameBound);return}this.deadline=this.deadline<e-i||!this.deadline?e+i:this.deadline+i}else this.deadline=0;let n=Math.min(.102,Math.max(.001,(e-this.time)*.001));if(this.time=e,this.now+=n,this.updateInput(n),this.atlas.updateTraffic(this.now,this.camera.position,1-this.atmos.u.day.value),this.atlas.choose(this.camera,this.stage.clientHeight,this.walking?this.foot:null),this.walking)for(let i of Object.values(this.db.skins))i===this.db.skins[this.style]&&this.atlas.available(i.id,0);if(!this.ready){let i=this.atlas.loaded;if(hl(.24+.76*i,"正在展开城市  ·  "+Math.round(i*100)+"%"),(i>.705&&this.atlas.faces>3e3||e-this.t0>12e3&&this.atlas.faces>2e3)&&(this.atmos.u.detail.value>.05||e-this.t0>9700)&&(this.atmos.trees||e-this.t0>12e3))this.ready=!0,this.fpsTime=e,this.st=this.frameno,this.fps=0,this.lastAdapt=e+1650,zt("intro").classList.add("done"),zt("hud").hidden=!1,setTimeout(()=>{zt("intro").hidden=!0},651),this.canvas.focus({preventScroll:!0});else if(e-this.t0>56e3&&this.atlas.faces<=2e3){_o(new Error("city data timeout"));return}}if(this.atmos.refresh(e,n,this.camera.position,this.dir,this.atlas,this.camera),this.renderer.render(this.scene,this.camera),this.frameno++,this.fpsTime||(this.fpsTime=e),e-this.fpsTime>1e3&&(this.fps=1e3*(this.frameno-this.st)/(e-this.fpsTime),this.fpsTime=e,this.st=this.frameno),this.autoadapt&&this.ready&&e-this.lastAdapt>1100&&this.fps>0&&!document.hidden&&this.ui.closed&&(this.lastAdapt=e,this.slow=this.fps<(this.fpsCap===30?24:32)?this.slow+1:0,this.stable=this.fps>(this.fpsCap===30?28:54)&&this.atlas.loaded>.86?this.stable+1:0,this.slow>1&&(this.quality>0||this.useScale>.626)&&(this.quality>0&&this.useScale<=.818?(this.quality--,this.atlas.quality=this.quality,this.useScale=.95,this.atlas.clearQueue(),this.atmos.invalidate()):this.useScale=Math.max(.625,this.useScale*.841),this.atlas.triangleLimit=this.quality===0?Math.round(812e3*this.useScale):0,this.slow=0,this.resize()),this.stable>4&&this.useScale<.998&&(this.useScale=Math.min(1,this.useScale+.062),this.stable=0,this.atlas.triangleLimit=this.quality===0?Math.round(812e3*this.useScale):0,this.resize())),e-this.lastTick>180){if(this.action=null,this.walking)for(let i of this.links){let s=this.foot.distanceTo(new en(...i.from));s<i.radius&&(!this.action||s<this.action.d)&&(this.action={...i,d:s})}this.ui.tick(),this.lastTick=e}this.frameBound||(this.frameBound=i=>this.frame(i)),requestAnimationFrame(this.frameBound)}bind(){let e=this.canvas,t=(o,c)=>{this.mode==="film"&&this.setMode("drone",!1),this.yaw-=o*(Ea?.0044:.00348),this.pitch=xn(this.pitch-c*(Ea?.0044:.00348),-1.53,1.53)},n=null;e.addEventListener("pointerdown",o=>{if(document.pointerLockElement!==e){if(o.button===2){e.requestPointerLock?.();return}n=[o.clientX,o.clientY,o.pointerId],e.setPointerCapture(o.pointerId),e.focus()}}),e.addEventListener("pointermove",o=>{if(document.pointerLockElement===e){t(o.movementX,o.movementY);return}!n||n[2]!==o.pointerId||(t(o.clientX-n[0],o.clientY-n[1]),n[0]=o.clientX,n[1]=o.clientY)});for(let o of["lostpointercapture","pointerup","pointercancel"])e.addEventListener(o,()=>{n=null});e.addEventListener("contextmenu",o=>o.preventDefault()),e.addEventListener("wheel",o=>{o.preventDefault(),this.mode==="drone"?(this.flight=xn(this.flight*Math.exp(-o.deltaY*.00161),2,418),this.ui.toast("飞行速度 "+this.flight.toFixed(0)+" 米/秒")):this.fov=xn(this.fov+o.deltaY*.052,29,93)},{passive:!1}),document.addEventListener("visibilitychange",()=>{this.st=this.frameno,this.fpsTime=this.time=performance.now(),this.fps=0,this.slow=this.stable=this.deadline=0,this.keys.clear(),this.intent.set(0,0)}),addEventListener("resize",()=>this.resize()),addEventListener("blur",()=>{this.keys.clear(),n=null,this.intent.set(0,0)}),addEventListener("keydown",o=>{if(o.key==="Escape"){this.ui.close();return}if(o.target.tagName==="INPUT"||o.ctrlKey||o.metaKey||o.altKey)return;let c=o.code;if(["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(c)&&o.preventDefault(),!o.repeat){if(c==="KeyM"){this.ui.open("places");return}if(c==="KeyG"){this.statsOn=!this.statsOn,zt("gpu").hidden=!this.statsOn,this.preference("stats",+this.statsOn);return}if(c==="KeyH"){this.ui.clean();return}if(c==="KeyF"){this.ui.fullscreen();return}if(c==="Slash"){this.ui.open("guide");return}if(this.ui.closed){if(/^Digit[1234]$/.test(c)){this.setMode(["drone","first","third","film"][+o.key-1]);return}c==="KeyR"&&this.ui.reset(),(c==="KeyX"||c==="Enter"&&this.action)&&this.useAction(),c==="KeyV"&&this.setMode(this.mode==="first"?"third":"first"),c==="KeyZ"&&(this.lensSign*=-1),c==="BracketLeft"&&this.next(-1),c==="BracketRight"&&this.next(1),this.keys.add(c)}}}),addEventListener("keyup",o=>this.keys.delete(o.code));let i=zt("stick"),s=i.firstElementChild,r=o=>{if(!i.hasPointerCapture(o.pointerId))return;let c=i.getBoundingClientRect(),l=(o.clientX-c.x-c.width*.5)/31,d=(o.clientY-c.y-c.height*.5)/31,b=Math.max(1,Math.hypot(l,d));this.intent.set(l/b,d/b),s.style.transform="translate("+l*29/b+"px,"+d*29/b+"px)"};i.onpointerdown=o=>{i.setPointerCapture(o.pointerId),r(o)},i.onpointermove=r,i.onlostpointercapture=()=>{s.style.transform="none",this.intent.set(0,0)},document.querySelectorAll("[data-press]").forEach(o=>{o.onpointerdown=c=>{o.setPointerCapture(c.pointerId),this.keys.add(o.dataset.press)},o.onlostpointercapture=()=>this.keys.delete(o.dataset.press)}),e.addEventListener("webglcontextlost",o=>{o.preventDefault(),_o("WebGL context lost")})}};async function c0(){hl(.071,"正在载入全城地标");let a=await _d();hl(.191,"正在连接西门站和学院"),Id=new dl(a),await Id.start()}c0().catch(_o);})();
