var np=Object.defineProperty;var H0=(s,e,t)=>e in s?np(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var W0=(s,e)=>{for(var t in e)np(s,t,{get:e[t],enumerable:!0})};var ip=(s,e,t)=>H0(s,typeof e!="symbol"?e+"":e,t);var Jp=0,mh=1,jp=2;var ar=1,Qp=2,ta=3,zi=0,Qt=1,bt=2,or=0,na=1,lo=2,gh=3,xh=4,em=5;var lr=100,tm=101,nm=102,im=103,sm=104,rm=200,am=201,om=202,lm=203,vh=204,yh=205,cm=206,um=207,hm=208,fm=209,dm=210,pm=211,mm=212,gm=213,xm=214,_l=0,Ml=1,Sl=2,kr=3,bl=4,wl=5,Tl=6,Al=7,co=0,vm=1,ym=2,Bi=0,_h=1,Mh=2,Sh=3,bh=4,uo=5,wh=6,Th=7,rh="attached",_m="detached",Ah=300,os=301,Es=302,ho=303,fo=304,Gt=1e3,xn=1001,Ms=1002,Tt=1003,ia=1004;var po=1005;var St=1006,ql=1007;var Nn=1008;var Un=1009,Eh=1010,Rh=1011,sa=1012,Yl=1013,Si=1014,yn=1015,Xn=1016,Kl=1017,Zl=1018,cr=1020,Ch=35902,Ih=35899,Ph=1021,Lh=1022,kn=1023,Ni=1026,Gi=1027,$l=1028,Jl=1029,Vi=1030,jl=1031;var Ql=1033,mo=33776,go=33777,xo=33778,vo=33779,ec=35840,tc=35841,nc=35842,ic=35843,sc=36196,rc=37492,ac=37496,oc=37488,lc=37489,yo=37490,cc=37491,uc=37808,hc=37809,fc=37810,dc=37811,pc=37812,mc=37813,gc=37814,xc=37815,vc=37816,yc=37817,_c=37818,Mc=37819,Sc=37820,bc=37821,wc=36492,Tc=36494,Ac=36495,Ec=36283,Rc=36284,_o=36285,Cc=36286,Ic=2200,Mm=2201,Sm=2202,Ys=2300,Ks=2301,vl=2302,ah=2303,Xs=2400,qs=2401,Fa=2402,Pc=2500,bm=2501,Dh=0,Mo=1,ra=2,wm=3200,Nh=3201;var aa=0,Tm=1,ls="",_t="srgb",Tn="srgb-linear",Oa="linear",pt="srgb";var yl=7680;var Am=519,Em=512,Rm=513,Cm=514,Uh=515,Im=516,Pm=517,kh=518,Fh=519,Oh=35044,zh=35048;var Bh="300 es",ii=2e3,Fr=2001;function X0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var q0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(q0.Float16Array=Float16Array);function Y0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Or(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Lm(){let s=Or("canvas");return s.style.display="block",s}var sp={},zr=null;function za(...s){let e="THREE."+s.shift();zr?zr("log",e,...s):console.log(e,...s)}function Dm(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ce(...s){s=Dm(s);let e="THREE."+s.shift();if(zr)zr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Oe(...s){s=Dm(s);let e="THREE."+s.shift();if(zr)zr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function si(...s){let e=s.join(" ");e in sp||(sp[e]=!0,Ce(...s))}function Nm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Um={[_l]:_l,[Sl]:Tl,[bl]:bl,[kr]:wl,[Ml]:Ml,[Tl]:Sl,[Al]:Al,[wl]:kr},Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rp=1234567,Ua=Math.PI/180,Zs=180/Math.PI;function Hi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[s&255]+mn[s>>8&255]+mn[s>>16&255]+mn[s>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function $e(s,e,t){return Math.max(e,Math.min(t,s))}function Gh(s,e){return(s%e+e)%e}function K0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Z0(s,e,t){return s!==e?(t-s)/(e-s):0}function ka(s,e,t){return(1-t)*s+t*e}function $0(s,e,t,n){return ka(s,e,1-Math.exp(-t*n))}function J0(s,e=1){return e-Math.abs(Gh(s,e*2)-e)}function j0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Q0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function ex(s,e){return s+Math.floor(Math.random()*(e-s+1))}function tx(s,e){return s+Math.random()*(e-s)}function nx(s){return s*(.5-Math.random())}function ix(s){s!==void 0&&(rp=s);let e=rp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sx(s){return s*Ua}function rx(s){return s*Zs}function ax(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function ox(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function So(s){return Math.pow(2,Math.floor(Math.log2(s)))}function lx(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),f=r((e-n)/2),h=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":s.set(o*u,l*f,l*h,o*c);break;case"YZY":s.set(l*h,o*u,l*f,o*c);break;case"ZXZ":s.set(l*f,l*h,o*u,o*c);break;case"XZX":s.set(o*u,l*m,l*d,o*c);break;case"YXY":s.set(l*d,o*u,l*m,o*c);break;case"ZYZ":s.set(l*m,l*d,o*u,o*c);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Lc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vh(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Lc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Hh(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Lc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Dc={DEG2RAD:Ua,RAD2DEG:Zs,generateUUID:Hi,clamp:$e,euclideanModulo:Gh,mapLinear:K0,inverseLerp:Z0,lerp:ka,damp:$0,pingpong:J0,smoothstep:j0,smootherstep:Q0,randInt:ex,randFloat:tx,randFloatSpread:nx,seededRandom:ix,degToRad:sx,radToDeg:rx,isPowerOfTwo:ax,ceilPowerOfTwo:ox,floorPowerOfTwo:So,setQuaternionFromProperEuler:lx,normalize:Hh,denormalize:Vh},Zh=class Zh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zh.prototype.isVector2=!0;var Ve=Zh,Ut=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3],h=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(f!==v||l!==h||c!==d||u!==m){let p=l*h+c*d+u*m+f*v;p<0&&(h=-h,d=-d,m=-m,v=-v,p=-p);let g=1-o;if(p<.9995){let y=Math.acos(p),w=Math.sin(y);g=Math.sin(g*y)/w,o=Math.sin(o*y)/w,l=l*g+h*o,c=c*g+d*o,u=u*g+m*o,f=f*g+v*o}else{l=l*g+h*o,c=c*g+d*o,u=u*g+m*o,f=f*g+v*o;let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+u*f+l*d-c*h,e[t+1]=l*m+u*h+c*f-o*d,e[t+2]=c*m+u*d+o*h-l*f,e[t+3]=u*m-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),f=o(r/2),h=l(n/2),d=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"YZX":this._x=h*u*f+c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f-h*d*m;break;case"XZY":this._x=h*u*f-c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f+h*d*m;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$h=class $h{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ap.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ap.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-r*i),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=i+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Iu.copy(this).projectOnVector(e),this.sub(Iu)}reflect(e){return this.sub(Iu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$h.prototype.isVector3=!0;var N=$h,Iu=new N,ap=new Ut,Jh=class Jh{constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],m=n[8],v=i[0],p=i[3],g=i[6],y=i[1],w=i[4],S=i[7],b=i[2],_=i[5],x=i[8];return r[0]=a*v+o*y+l*b,r[3]=a*p+o*w+l*_,r[6]=a*g+o*S+l*x,r[1]=c*v+u*y+f*b,r[4]=c*p+u*w+f*_,r[7]=c*g+u*S+f*x,r[2]=h*v+d*y+m*b,r[5]=h*p+d*w+m*_,r[8]=h*g+d*S+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,m=t*f+n*h+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=f*v,e[1]=(i*c-u*n)*v,e[2]=(o*n-i*a)*v,e[3]=h*v,e[4]=(u*t-i*l)*v,e[5]=(i*r-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pu.makeScale(e,t)),this}rotate(e){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pu.makeRotation(-e)),this}translate(e,t){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Jh.prototype.isMatrix3=!0;var We=Jh,Pu=new We,op=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lp=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cx(){let s={enabled:!0,workingColorSpace:Tn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(i.r=Qi(i.r),i.g=Qi(i.g),i.b=Qi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(i.r=Ur(i.r),i.g=Ur(i.g),i.b=Ur(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ls?Oa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Tn]:{primaries:e,whitePoint:n,transfer:Oa,toXYZ:op,fromXYZ:lp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:op,fromXYZ:lp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),s}var et=cx();function Qi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ur(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Mr,El=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Mr===void 0&&(Mr=Or("canvas")),Mr.width=e.width,Mr.height=e.height;let i=Mr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Qi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qi(t[n]/255)*255):t[n]=Qi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ux=0,Br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=Hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Lu(i[a].image)):r.push(Lu(i[a]))}else r=Lu(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Lu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?El.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}var hx=0,Du=new N,Vt=class s extends Mi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=xn,i=xn,r=St,a=Nn,o=kn,l=Un,c=s.DEFAULT_ANISOTROPY,u=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=Hi(),this.name="",this.source=new Br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Du).x}get height(){return this.source.getSize(Du).y}get depth(){return this.source.getSize(Du).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ce(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ce(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gt:e.x=e.x-Math.floor(e.x);break;case xn:e.x=e.x<0?0:1;break;case Ms:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gt:e.y=e.y-Math.floor(e.y);break;case xn:e.y=e.y<0?0:1;break;case Ms:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Ah;Vt.DEFAULT_ANISOTROPY=1;var jh=class jh{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=$e(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,S=(d+1)/2,b=(g+1)/2,_=(u+h)/4,x=(f+v)/4,M=(m+p)/4;return w>S&&w>b?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=_/n,r=x/n):S>b?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=_/i,r=M/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=x/r,i=M/r),this.set(n,i,r,t),this}let y=Math.sqrt((p-m)*(p-m)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(f-v)/y,this.z=(h-u)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jh.prototype.isVector4=!0;var at=jh,Rl=class extends Mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Vt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Br(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends Rl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ba=class extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gr=class extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xl=class Xl{constructor(e,t,n,i,r,a,o,l,c,u,f,h,d,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,u,f,h,d,m,v,p)}set(e,t,n,i,r,a,o,l,c,u,f,h,d,m,v,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Sr.setFromMatrixColumn(e,0).length(),r=1/Sr.setFromMatrixColumn(e,1).length(),a=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,d=a*f,m=o*u,v=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,m=c*u,v=c*f;t[0]=h+v*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-m,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,m=c*u,v=c*f;t[0]=h-v*o,t[4]=-a*f,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*u,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,d=a*f,m=o*u,v=o*f;t[0]=l*u,t[4]=m*c-d,t[8]=h*c+v,t[1]=l*f,t[5]=v*c+h,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*c,m=o*l,v=o*c;t[0]=l*u,t[4]=v-h*f,t[8]=m*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+m,t[10]=h-v*f}else if(e.order==="XZY"){let h=a*l,d=a*c,m=o*l,v=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+v,t[5]=a*u,t[9]=d*f-m,t[2]=m*f-d,t[6]=o*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fx,e,dx)}lookAt(e,t,n){let i=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),gs.crossVectors(n,Vn),gs.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),gs.crossVectors(n,Vn)),gs.normalize(),Vo.crossVectors(Vn,gs),i[0]=gs.x,i[4]=Vo.x,i[8]=Vn.x,i[1]=gs.y,i[5]=Vo.y,i[9]=Vn.y,i[2]=gs.z,i[6]=Vo.z,i[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],m=n[2],v=n[6],p=n[10],g=n[14],y=n[3],w=n[7],S=n[11],b=n[15],_=i[0],x=i[4],M=i[8],R=i[12],E=i[1],P=i[5],F=i[9],D=i[13],k=i[2],O=i[6],I=i[10],L=i[14],V=i[3],G=i[7],Y=i[11],X=i[15];return r[0]=a*_+o*E+l*k+c*V,r[4]=a*x+o*P+l*O+c*G,r[8]=a*M+o*F+l*I+c*Y,r[12]=a*R+o*D+l*L+c*X,r[1]=u*_+f*E+h*k+d*V,r[5]=u*x+f*P+h*O+d*G,r[9]=u*M+f*F+h*I+d*Y,r[13]=u*R+f*D+h*L+d*X,r[2]=m*_+v*E+p*k+g*V,r[6]=m*x+v*P+p*O+g*G,r[10]=m*M+v*F+p*I+g*Y,r[14]=m*R+v*D+p*L+g*X,r[3]=y*_+w*E+S*k+b*V,r[7]=y*x+w*P+S*O+b*G,r[11]=y*M+w*F+S*I+b*Y,r[15]=y*R+w*D+S*L+b*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],m=e[3],v=e[7],p=e[11],g=e[15],y=l*d-c*h,w=o*d-c*f,S=o*h-l*f,b=a*d-c*u,_=a*h-l*u,x=a*f-o*u;return t*(v*y-p*w+g*S)-n*(m*y-p*b+g*_)+i*(m*w-v*b+g*x)-r*(m*S-v*_+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],m=e[12],v=e[13],p=e[14],g=e[15],y=t*o-n*a,w=t*l-i*a,S=t*c-r*a,b=n*l-i*o,_=n*c-r*o,x=i*c-r*l,M=u*v-f*m,R=u*p-h*m,E=u*g-d*m,P=f*p-h*v,F=f*g-d*v,D=h*g-d*p,k=y*D-w*F+S*P+b*E-_*R+x*M;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/k;return e[0]=(o*D-l*F+c*P)*O,e[1]=(i*F-n*D-r*P)*O,e[2]=(v*x-p*_+g*b)*O,e[3]=(h*_-f*x-d*b)*O,e[4]=(l*E-a*D-c*R)*O,e[5]=(t*D-i*E+r*R)*O,e[6]=(p*S-m*x-g*w)*O,e[7]=(u*x-h*S+d*w)*O,e[8]=(a*F-o*E+c*M)*O,e[9]=(n*E-t*F-r*M)*O,e[10]=(m*_-v*S+g*y)*O,e[11]=(f*S-u*_-d*y)*O,e[12]=(o*R-a*P-l*M)*O,e[13]=(t*P-n*R+i*M)*O,e[14]=(v*w-m*b-p*y)*O,e[15]=(u*b-f*w+h*y)*O,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,m=r*f,v=a*u,p=a*f,g=o*f,y=l*c,w=l*u,S=l*f,b=n.x,_=n.y,x=n.z;return i[0]=(1-(v+g))*b,i[1]=(d+S)*b,i[2]=(m-w)*b,i[3]=0,i[4]=(d-S)*_,i[5]=(1-(h+g))*_,i[6]=(p+y)*_,i[7]=0,i[8]=(m+w)*x,i[9]=(p-y)*x,i[10]=(1-(h+v))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Sr.set(i[0],i[1],i[2]).length(),o=Sr.set(i[4],i[5],i[6]).length(),l=Sr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),gi.copy(this);let c=1/a,u=1/o,f=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=u,gi.elements[5]*=u,gi.elements[6]*=u,gi.elements[8]*=f,gi.elements[9]*=f,gi.elements[10]*=f,t.setFromRotationMatrix(gi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=ii,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===ii)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Fr)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=ii,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-i),h=-(t+e)/(t-e),d=-(n+i)/(n-i),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===ii)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Fr)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Xl.prototype.isMatrix4=!0;var De=Xl,Sr=new N,gi=new De,fx=new N(0,0,0),dx=new N(1,1,1),gs=new N,Vo=new N,Vn=new N,cp=new De,up=new Ut,un=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],f=i[2],h=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return up.setFromEuler(this),this.setFromQuaternion(up,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},px=0,hp=new N,br=new Ut,qi=new De,Ho=new N,Ta=new N,mx=new N,gx=new Ut,fp=new N(1,0,0),dp=new N(0,1,0),pp=new N(0,0,1),mp={type:"added"},xx={type:"removed"},wr={type:"childadded",child:null},Nu={type:"childremoved",child:null},Uu=!0,ku=!0,Dt=class s extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new N,t=new un,n=new Ut,i=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new De},normalMatrix:{value:new We}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=Uu,this.matrixWorldAutoUpdate=ku,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(fp,e)}rotateY(e){return this.rotateOnAxis(dp,e)}rotateZ(e){return this.rotateOnAxis(pp,e)}translateOnAxis(e,t){return hp.copy(e).applyQuaternion(this.quaternion),this.position.add(hp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fp,e)}translateY(e){return this.translateOnAxis(dp,e)}translateZ(e){return this.translateOnAxis(pp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ho.copy(e):Ho.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Ta,Ho,this.up):qi.lookAt(Ho,Ta,this.up),this.quaternion.setFromRotationMatrix(qi),i&&(qi.extractRotation(i.matrixWorld),br.setFromRotationMatrix(qi),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mp),wr.child=e,this.dispatchEvent(wr),wr.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xx),Nu.child=e,this.dispatchEvent(Nu),Nu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mp),wr.child=e,this.dispatchEvent(wr),wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,e,mx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,gx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ku}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ku=e}};Dt.DEFAULT_UP=new N(0,1,0);var Mt=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},vx={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vx)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},km={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function Fu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Me=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=et.workingColorSpace){if(e=Gh(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Fu(a,r,e+1/3),this.g=Fu(a,r,e),this.b=Fu(a,r,e-1/3)}return et.colorSpaceToWorking(this,i),this}setStyle(e,t=_t){function n(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=km[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return et.workingToColorSpace(gn.copy(this),e),Math.round($e(gn.r*255,0,255))*65536+Math.round($e(gn.g*255,0,255))*256+Math.round($e(gn.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(gn.copy(this),t);let n=gn.r,i=gn.g,r=gn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=_t){et.workingToColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,i=gn.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(Bs),xi.s===0&&(xi.h=Bs.h),Bs.s===0&&(Bs.h=xi.h);let n=ka(xi.h,Bs.h,t),i=ka(xi.s,Bs.s,t),r=ka(xi.l,Bs.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Me;Me.NAMES=km;var Ga=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Me(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Va=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new N,Yi=new N,Ou=new N,Ki=new N,Tr=new N,Ar=new N,gp=new N,zu=new N,Bu=new N,Gu=new N,Vu=new at,Hu=new at,Wu=new at,Ha=class s{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),vi.subVectors(e,t),i.cross(vi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){vi.subVectors(i,t),Yi.subVectors(n,t),Ou.subVectors(e,t);let a=vi.dot(vi),o=vi.dot(Yi),l=vi.dot(Ou),c=Yi.dot(Yi),u=Yi.dot(Ou),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(a,Ki.y),l.addScaledVector(o,Ki.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Vu.setScalar(0),Hu.setScalar(0),Wu.setScalar(0),Vu.fromBufferAttribute(e,t),Hu.fromBufferAttribute(e,n),Wu.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Vu,r.x),a.addScaledVector(Hu,r.y),a.addScaledVector(Wu,r.z),a}static isFrontFacing(e,t,n,i){return vi.subVectors(n,t),Yi.subVectors(e,t),vi.cross(Yi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),vi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Tr.subVectors(i,n),Ar.subVectors(r,n),zu.subVectors(e,n);let l=Tr.dot(zu),c=Ar.dot(zu);if(l<=0&&c<=0)return t.copy(n);Bu.subVectors(e,i);let u=Tr.dot(Bu),f=Ar.dot(Bu);if(u>=0&&f<=u)return t.copy(i);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Tr,a);Gu.subVectors(e,r);let d=Tr.dot(Gu),m=Ar.dot(Gu);if(m>=0&&d<=m)return t.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Ar,o);let p=u*m-d*f;if(p<=0&&f-u>=0&&d-m>=0)return gp.subVectors(r,i),o=(f-u)/(f-u+(d-m)),t.copy(i).addScaledVector(gp,o);let g=1/(p+v+h);return a=v*g,o=h*g,t.copy(n).addScaledVector(Tr,a).addScaledVector(Ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yi):yi.fromBufferAttribute(r,a),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(e.matrixWorld),this.union(Wo)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Aa),Xo.subVectors(this.max,Aa),Er.subVectors(e.a,Aa),Rr.subVectors(e.b,Aa),Cr.subVectors(e.c,Aa),!Xu(yx,Er,Rr,Cr,Xo)))return!1;xs.subVectors(Rr,Er),vs.subVectors(Cr,Rr),Gs.subVectors(Er,Cr);let t=[0,-xs.z,xs.y,0,-vs.z,vs.y,0,-Gs.z,Gs.y,xs.z,0,-xs.x,vs.z,0,-vs.x,Gs.z,0,-Gs.x,-xs.y,xs.x,0,-vs.y,vs.x,0,-Gs.y,Gs.x,0];return Xu(t,Er,Rr,Cr,Xo)?(qo.crossVectors(xs,vs),t=[qo.x,qo.y,qo.z],Xu(t,Er,Rr,Cr,Xo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zi=[new N,new N,new N,new N,new N,new N,new N,new N],yi=new N,Wo=new rn,Er=new N,Rr=new N,Cr=new N,xs=new N,vs=new N,Gs=new N,Aa=new N,Xo=new N,qo=new N,Vs=new N,yx=[1,0,0,0,1,0,0,0,1];function Xu(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Vs.fromArray(s,r);let o=i.x*Math.abs(Vs.x)+i.y*Math.abs(Vs.y)+i.z*Math.abs(Vs.z),l=e.dot(Vs),c=t.dot(Vs),u=n.dot(Vs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var qt=new N,Yo=new Ve,_x=0,mt=class extends Mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_x++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Oh,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=e!==void 0?Lc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yo.fromBufferAttribute(this,t),Yo.applyMatrix3(e),this.setXY(t,Yo.x,Yo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hh(e,this.array)}};var Ss=class extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var bs=class extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ne=class extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mx=new rn,Ea=new N,qu=new N,an=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mx.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ea.subVectors(e,this.center);let t=Ea.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ea,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ea.copy(e.center).add(qu)),this.expandByPoint(Ea.copy(e.center).sub(qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Sx=0,ni=new De,Yu=new Dt,Ir=new N,Hn=new rn,Ra=new rn,Pi=new N,Ko=new N,Zo=new N,ct=class s extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(X0(e)?bs:Ss)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return Yu.lookAt(e),Yu.updateMatrix(),this.applyMatrix4(Yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ko.addVectors(this.boundingBox.min,Hn.min),Zo.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(Ko),this.boundingBox.expandByPoint(Zo)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new an);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ra.setFromBufferAttribute(o),this.morphTargetsRelative?(Ko.addVectors(Hn.min,Ra.min),Zo.addVectors(Hn.max,Ra.max),Hn.expandByPoint(Ko),Hn.expandByPoint(Zo)):(Hn.expandByPoint(Ra.min),Hn.expandByPoint(Ra.max))}Hn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Pi.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Pi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Pi.fromBufferAttribute(o,c),l&&(Ir.fromBufferAttribute(e,c),Pi.add(Ir)),i=Math.max(i,n.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new mt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new N,l[R]=new N;let u=new N,f=new N,h=new N,d=new Ve,m=new Ve,v=new Ve,p=new N,g=new N;function y(R,E,P){c[R]=c[E]=c[P]=1,u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,E),h.fromBufferAttribute(n,P),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,E),v.fromBufferAttribute(r,P),f.sub(u),h.sub(u),m.sub(d),v.sub(d);let F=1/(m.x*v.y-v.x*m.y);isFinite(F)&&(p.copy(f).multiplyScalar(v.y).addScaledVector(h,-m.y).multiplyScalar(F),g.copy(h).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(F),o[R].add(p),o[E].add(p),o[P].add(p),l[R].add(g),l[E].add(g),l[P].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let R=0,E=w.length;R<E;++R){let P=w[R],F=P.start,D=P.count;for(let k=F,O=Math.min(e.count,F+D);k<O;k+=3)y(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let S=new N,b=new N,_=new N,x=new N;function M(R){_.fromBufferAttribute(i,R),x.copy(_);let E=o[R];S.copy(E),S.sub(_.multiplyScalar(_.dot(E))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),b.crossVectors(x,E);let F=b.dot(l[R])<0?-1:1;a.setXYZW(R,S.x,S.y,S.z,F)}for(let R=0,E=n.count;R<E;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new N,r=new N,a=new N,o=new N,l=new N,c=new N,u=new N,f=new N;if(e)for(let h=0,d=e.count;h<d;h+=3){let m=e.getX(h+0),v=e.getX(h+1),p=e.getX(h+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),u.subVectors(a,r),f.subVectors(i,r),u.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(i,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pi.fromBufferAttribute(e,t),Pi.normalize(),e.setXYZ(t,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,m=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let g=0;g<u;g++)h[m++]=c[d++]}return new mt(h,u,f)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oh,this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function xp(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Hi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var wn=new N,Xr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Lc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){za("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){za("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hh(e,this.data.array)}},Ku=new N,bx=new N,wx=new We,_i=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ku.subVectors(n,t).cross(bx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Ku),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wx.getNormalMatrix(e),i=this.coplanarPoint(Ku).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tx=0,vn=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=na,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vh,this.blendDst=yh,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Am,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yl,this.stencilZFail=yl,this.stencilZPass=yl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new _i().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var $i=new N,Zu=new N,$o=new N,Jo=new N,ws=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Zu.copy(e).add(t).multiplyScalar(.5),$o.copy(t).sub(e).normalize(),Jo.copy(this.origin).sub(Zu);let r=e.distanceTo(t)*.5,a=-this.direction.dot($o),o=Jo.dot(this.direction),l=-Jo.dot($o),c=Jo.lengthSq(),u=Math.abs(1-a*a),f,h,d,m;if(u>0)if(f=a*l-o,h=a*o-l,m=r*u,f>=0)if(h>=-m)if(h<=m){let v=1/u;f*=v,h*=v,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Zu).addScaledVector($o,h),d}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),i=$i.dot($i)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,m=t.x-a.x,v=t.y-a.y,p=t.z-a.z,g=n.x-a.x,y=n.y-a.y,w=n.z-a.z,S=Math.abs(l),b=Math.abs(c),_=Math.abs(u),x,M,R,E,P,F,D,k,O,I,L,V;if(S>=b&&S>=_?(R=l,F=f,O=m,V=g,l>=0?(x=c,M=u,E=h,P=d,D=v,k=p,I=y,L=w):(x=u,M=c,E=d,P=h,D=p,k=v,I=w,L=y)):b>=_?(R=c,F=h,O=v,V=y,c>=0?(x=u,M=l,E=d,P=f,D=p,k=m,I=w,L=g):(x=l,M=u,E=f,P=d,D=m,k=p,I=g,L=w)):(R=u,F=d,O=p,V=w,u>=0?(x=l,M=c,E=f,P=h,D=m,k=v,I=g,L=y):(x=c,M=l,E=h,P=f,D=v,k=m,I=y,L=g)),R===0)return null;let G=x/R,Y=M/R,X=1/R,ie=E-G*F,Se=P-Y*F,Z=D-G*O,se=k-Y*O,ce=I-G*V,be=L-Y*V,ae=ce*se-be*Z,ke=ie*be-Se*ce,At=Z*Se-se*ie;if(i){if(ae<0||ke<0||At<0)return null}else if((ae<0||ke<0||At<0)&&(ae>0||ke>0||At>0))return null;let Pe=ae+ke+At;if(Pe===0)return null;let st=X*(ae*F+ke*O+At*V);return(Pe>0?st<0:st>0)?null:this.at(st/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ri=class extends vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vp=new De,Hs=new ws,jo=new an,yp=new N,Qo=new N,el=new N,tl=new N,_p=new N,Mp=new N,Sp=new N,nl=new Ve,il=new Ve,sl=new Ve,$u=new at,rl=new at,bp=new N,al=new N,ot=class extends Dt{constructor(e=new ct,t=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){rl.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&($u.fromBufferAttribute(a[c],t),o?rl.addScaledVector($u,f):rl.addScaledVector($u.sub(n),f))}n.add(rl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(r),Hs.copy(e.ray).recast(e.near),!(jo.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(jo,yp)===null||Hs.origin.distanceToSquared(yp)>(e.far-e.near)**2))&&(vp.copy(r).invert(),Hs.copy(e.ray).applyMatrix4(vp),!(n.boundingBox!==null&&Hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){let p=h[m],g=a[p.materialIndex],y=Math.max(p.start,d.start),w=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let S=y,b=w;S<b;S+=3){let _=o.getX(S),x=o.getX(S+1),M=o.getX(S+2);i=ol(this,g,e,n,c,u,f,_,x,M),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let y=o.getX(p),w=o.getX(p+1),S=o.getX(p+2);i=ol(this,a,e,n,c,u,f,y,w,S),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){let p=h[m],g=a[p.materialIndex],y=Math.max(p.start,d.start),w=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let S=y,b=w;S<b;S+=3){let _=S,x=S+1,M=S+2;i=ol(this,g,e,n,c,u,f,_,x,M),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let y=p,w=p+1,S=p+2;i=ol(this,a,e,n,c,u,f,y,w,S),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function Ax(s,e,t,n,i,r,a,o){let l;if(e.side===Qt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===zi,o),l===null)return null;al.copy(o),al.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(al);return c<t.near||c>t.far?null:{distance:c,point:al.clone(),object:s}}function ol(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Qo),s.getVertexAttribute("position",l,el),s.getVertexAttribute("position",c,tl);let u=Ax(s,e,t,n,Qo,el,tl,bp);if(u){let f=new N;Ha.getBarycoord(bp,Qo,el,tl,f),i&&(s.getVertexAttribute("uv",o,nl),s.getVertexAttribute("uv",l,il),s.getVertexAttribute("uv",c,sl),u.uv=new Ve().addScaledVector(nl,f.x).addScaledVector(il,f.y).addScaledVector(sl,f.z)),r&&(s.getVertexAttribute("uv1",o,nl),s.getVertexAttribute("uv1",l,il),s.getVertexAttribute("uv1",c,sl),u.uv1=new Ve().addScaledVector(nl,f.x).addScaledVector(il,f.y).addScaledVector(sl,f.z)),a&&(s.getVertexAttribute("normal",o,_p),s.getVertexAttribute("normal",l,Mp),s.getVertexAttribute("normal",c,Sp),u.normal=new N().addScaledVector(_p,f.x).addScaledVector(Mp,f.y).addScaledVector(Sp,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new N,materialIndex:0};Ha.getNormal(Qo,el,tl,h.normal),u.face=h,u.barycoord=f}return u}var Ca=new at,wp=new at,Tp=new at,Ap=new at,Ia=new at,ll=new N,Ju=new an,Ep=new De,ju=new ws,$s=class extends ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rh,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new rn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ll),this.boundingBox.expandByPoint(ll)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new an),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ll),this.boundingSphere.expandByPoint(ll)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ju.copy(this.boundingSphere),Ju.applyMatrix4(i),e.ray.intersectsSphere(Ju)!==!1&&(Ep.copy(i).invert(),ju.copy(e.ray).applyMatrix4(Ep),!(this.boundingBox!==null&&ju.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ju)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Ia.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Ia),n.x=Ia.x,n.y=Ia.y,n.z=Ia.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===rh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_m?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ce("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;wp.fromBufferAttribute(i.attributes.skinIndex,e),Tp.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Ca.copy(t),t.set(0,0,0,0)):(Ca.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ca.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Tp.getComponent(r);if(a!==0){let o=wp.getComponent(r);Ap.copy(Ca).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Ap,a)}}return t.isVector4&&(t.w=Ca.w),t.applyMatrix4(this.bindMatrixInverse)}},qr=class extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ai=class extends Vt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Tt,u=Tt,f,h){super(null,a,o,l,c,u,i,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rp=new De,Ex=new De,Wa=class s{constructor(e=[],t=[]){this.uuid=Hi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ce("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Ex;Rp.multiplyMatrices(o,t[r]),Rp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ai(t,e,e,kn,yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ce("Skeleton: No bone found with UUID:",r),a=new qr),this.bones.push(a),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},An=class extends mt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Pr=new De,Cp=new De,cl=[],Ip=new rn,Rx=new De,Pa=new ot,La=new an,En=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new An(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Rx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),Ip.copy(e.boundingBox).applyMatrix4(Pr),this.boundingBox.union(Ip)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new an),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),La.copy(e.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(La)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Pa.geometry=this.geometry,Pa.material=this.material,Pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),La.copy(this.boundingSphere),La.applyMatrix4(n),e.ray.intersectsSphere(La)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Pr),Cp.multiplyMatrices(n,Pr),Pa.matrixWorld=Cp,Pa.raycast(e,cl);for(let a=0,o=cl.length;a<o;a++){let l=cl[a];l.instanceId=r,l.object=this,t.push(l)}cl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new An(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ai(new Float32Array(i*this.count),i,this.count,$l,yn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ws=new an,Cx=new Ve(.5,.5),ul=new N,Ui=class{constructor(e=new _i,t=new _i,n=new _i,i=new _i,r=new _i,a=new _i){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],m=r[8],v=r[9],p=r[10],g=r[11],y=r[12],w=r[13],S=r[14],b=r[15];if(i[0].setComponents(c-a,d-u,g-m,b-y).normalize(),i[1].setComponents(c+a,d+u,g+m,b+y).normalize(),i[2].setComponents(c+o,d+f,g+v,b+w).normalize(),i[3].setComponents(c-o,d-f,g-v,b-w).normalize(),n)i[4].setComponents(l,h,p,S).normalize(),i[5].setComponents(c-l,d-h,g-p,b-S).normalize();else if(i[4].setComponents(c-l,d-h,g-p,b-S).normalize(),t===ii)i[5].setComponents(c+l,d+h,g+p,b+S).normalize();else if(t===Fr)i[5].setComponents(l,h,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){Ws.center.set(0,0,0);let t=Cx.distanceTo(e.center);return Ws.radius=.7071067811865476+t,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ul.x=i.normal.x>0?e.max.x:e.min.x,ul.y=i.normal.y>0?e.max.y:e.min.y,ul.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pp=new De,Cl=class s{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Pp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ui),n[i].setFromProjectionMatrix(Pp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ui),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Yr=class extends vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Il=new N,Pl=new N,Lp=new De,Da=new ws,hl=new an,Qu=new N,Dp=new N,Js=class extends Dt{constructor(e=new ct,t=new Yr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Il.fromBufferAttribute(t,i-1),Pl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Il.distanceTo(Pl);e.setAttribute("lineDistance",new Ne(n,1))}else Ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(i),hl.radius+=r,e.ray.intersectsSphere(hl)===!1)return;Lp.copy(i).invert(),Da.copy(e.ray).applyMatrix4(Lp);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=d,p=m-1;v<p;v+=c){let g=u.getX(v),y=u.getX(v+1),w=fl(this,e,Da,l,g,y,v);w&&t.push(w)}if(this.isLineLoop){let v=u.getX(m-1),p=u.getX(d),g=fl(this,e,Da,l,v,p,m-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=d,p=m-1;v<p;v+=c){let g=fl(this,e,Da,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=fl(this,e,Da,l,m-1,d,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fl(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Il.fromBufferAttribute(o,i),Pl.fromBufferAttribute(o,r),t.distanceSqToSegment(Il,Pl,Qu,Dp)>n)return;Qu.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Qu);if(!(c<e.near||c>e.far))return{distance:c,point:Dp.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Np=new N,Up=new N,Xa=class extends Js{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Np.fromBufferAttribute(t,i),Up.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Np.distanceTo(Up);e.setAttribute("lineDistance",new Ne(n,1))}else Ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qa=class extends Js{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Kr=class extends vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},kp=new De,oh=new ws,dl=new an,pl=new N,Ya=class extends Dt{constructor(e=new ct,t=new Kr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(i),dl.radius+=r,e.ray.intersectsSphere(dl)===!1)return;kp.copy(i).invert(),oh.copy(e.ray).applyMatrix4(kp);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=h,v=d;m<v;m++){let p=c.getX(m);pl.fromBufferAttribute(f,p),Fp(pl,p,l,i,e,t,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=h,v=d;m<v;m++)pl.fromBufferAttribute(f,m),Fp(pl,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fp(s,e,t,n,i,r,a){let o=oh.distanceSqToPoint(s);if(o<t){let l=new N;oh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ka=class extends Vt{constructor(e=[],t=os,n,i,r,a,o,l,c,u){super(e,t,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Za=class extends Vt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var es=class extends Vt{constructor(e,t,n=Si,i,r,a,o=Tt,l=Tt,c,u=Ni,f=1){if(u!==Ni&&u!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$a=class extends es{constructor(e,t=Si,n=os,i,r,a=Tt,o=Tt,l,c=Ni){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,i,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ja=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ts=class s extends ct{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(f,2));function m(v,p,g,y,w,S,b,_,x,M,R){let E=S/x,P=b/M,F=S/2,D=b/2,k=_/2,O=x+1,I=M+1,L=0,V=0,G=new N;for(let Y=0;Y<I;Y++){let X=Y*P-D;for(let ie=0;ie<O;ie++){let Se=ie*E-F;G[v]=Se*y,G[p]=X*w,G[g]=k,c.push(G.x,G.y,G.z),G[v]=0,G[p]=0,G[g]=_>0?1:-1,u.push(G.x,G.y,G.z),f.push(ie/x),f.push(1-Y/M),L+=1}}for(let Y=0;Y<M;Y++)for(let X=0;X<x;X++){let ie=h+X+O*Y,Se=h+X+O*(Y+1),Z=h+(X+1)+O*(Y+1),se=h+(X+1)+O*Y;l.push(ie,Se,se),l.push(Se,Z,se),V+=6}o.addGroup(d,V,R),d+=V,h+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ll=class s extends ct{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),u(),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(r.slice(),3)),this.setAttribute("uv",new Ne(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let w=new N,S=new N,b=new N;for(let _=0;_<t.length;_+=3)d(t[_+0],w),d(t[_+1],S),d(t[_+2],b),l(w,S,b,y)}function l(y,w,S,b){let _=b+1,x=[];for(let M=0;M<=_;M++){x[M]=[];let R=y.clone().lerp(S,M/_),E=w.clone().lerp(S,M/_),P=_-M;for(let F=0;F<=P;F++)F===0&&M===_?x[M][F]=R:x[M][F]=R.clone().lerp(E,F/P)}for(let M=0;M<_;M++)for(let R=0;R<2*(_-M)-1;R++){let E=Math.floor(R/2);R%2===0?(h(x[M][E+1]),h(x[M+1][E]),h(x[M][E])):(h(x[M][E+1]),h(x[M+1][E+1]),h(x[M+1][E]))}}function c(y){let w=new N;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(y),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function u(){let y=new N;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let S=p(y)/2/Math.PI+.5,b=g(y)/Math.PI+.5;a.push(S,1-b)}m(),f()}function f(){for(let y=0;y<a.length;y+=6){let w=a[y+0],S=a[y+2],b=a[y+4],_=Math.max(w,S,b),x=Math.min(w,S,b);_>.9&&x<.1&&(w<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),b<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function d(y,w){let S=y*3;w.x=e[S+0],w.y=e[S+1],w.z=e[S+2]}function m(){let y=new N,w=new N,S=new N,b=new N,_=new Ve,x=new Ve,M=new Ve;for(let R=0,E=0;R<r.length;R+=9,E+=6){y.set(r[R+0],r[R+1],r[R+2]),w.set(r[R+3],r[R+4],r[R+5]),S.set(r[R+6],r[R+7],r[R+8]),_.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),M.set(a[E+4],a[E+5]),b.copy(y).add(w).add(S).divideScalar(3);let P=p(b);v(_,E+0,y,P),v(x,E+2,w,P),v(M,E+4,S,P)}}function v(y,w,S,b){b<0&&y.x===1&&(a[w]=y.x-1),S.x===0&&S.z===0&&(a[w]=b/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var Dl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ce("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let u=n[i],h=n[i+1]-u,d=(a-u)/h;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new Ve:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,i=[],r=[],a=[],o=new N,l=new De;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos($e(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos($e(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Wh(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,i(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Op=new N,zp=new N,eh=new Wh,th=new Wh,nh=new Wh,ja=class extends Dl{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(zp.subVectors(i[0],i[1]).add(i[0]),c=zp);let f=i[o%r],h=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(Op.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Op),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),p=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),eh.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,m,v,p),th.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,m,v,p),nh.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,m,v,p)}else this.curveType==="catmullrom"&&(eh.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),th.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),nh.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(eh.calc(l),th.calc(l),nh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var ts=class s extends Ll{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Qa=class s extends ct{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,f=e/o,h=t/l,d=[],m=[],v=[],p=[];for(let g=0;g<u;g++){let y=g*h-a;for(let w=0;w<c;w++){let S=w*f-r;m.push(S,-y,0),v.push(0,0,1),p.push(w/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let w=y+c*g,S=y+c*(g+1),b=y+1+c*(g+1),_=y+1+c*g;d.push(w,S,_),d.push(S,b,_)}this.setIndex(d),this.setAttribute("position",new Ne(m,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var js=class s extends ct{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new N,h=new N,d=[],m=[],v=[],p=[];for(let g=0;g<=n;g++){let y=[],w=g/n,S=a+w*o,b=e*Math.cos(S),_=Math.sqrt(e*e-b*b),x=0;g===0&&a===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let R=M/t,E=i+R*r;f.x=-_*Math.cos(E),f.y=b,f.z=_*Math.sin(E),m.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),p.push(R+x,1-w),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let w=u[g][y+1],S=u[g][y],b=u[g+1][y],_=u[g+1][y+1];(g!==0||a>0)&&d.push(w,S,_),(g!==n-1||l<Math.PI)&&d.push(S,b,_)}this.setIndex(d),this.setAttribute("position",new Ne(m,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ur(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Bp(i))i.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Bp(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function _n(s){let e={};for(let t=0;t<s.length;t++){let n=ur(s[t]);for(let i in n)e[i]=n[i]}return e}function Bp(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ix(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Xh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Nc={clone:ur,merge:_n},Px=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Px,this.fragmentShader=Lx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=Ix(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Me().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ve().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new at().fromArray(i.value);break;case"m3":this.uniforms[n].value=new We().fromArray(i.value);break;case"m4":this.uniforms[n].value=new De().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Nl=class extends Yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qs=class extends vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=aa,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rn=class extends Qs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Zr=class extends vn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Me(16777215),this.specular=new Me(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=aa,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=co,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Rt=class extends vn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=aa,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=co,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$r=class extends vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ul=class extends vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _s(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Na(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Dx(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Gp(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function Nx(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var ki=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kl=class extends ki{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xs,endingEnd:Xs}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case qs:r=e,o=2*t-n;break;case Fa:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qs:a=e,l=2*n-t;break;case Fa:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),v=m*m,p=v*m,g=-h*p+2*h*v-h*m,y=(1+h)*p+(-1.5-2*h)*v+(-.5+h)*m+1,w=(-1-d)*p+(1.5+d)*v+.5*m,S=d*p-d*v;for(let b=0;b!==o;++b)r[b]=g*a[u+b]+y*a[c+b]+w*a[l+b]+S*a[f+b];return r}},eo=class extends ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},Fl=class extends ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ol=class extends ki{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-t)/(i-t),v=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*m;return r}let h=o*2,d=e-1;for(let m=0;m!==o;++m){let v=a[c+m],p=a[l+m],g=d*h+m*2,y=f[g],w=f[g+1],S=e*h+m*2,b=u[S],_=u[S+1],x=kx(n,t,y,b,i);r[m]=Fm(x,v,w,_,p)}return r}};function Fm(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Ux(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function kx(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=Fm(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Ux(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Dn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_s(t,this.TimeBufferType),this.values=_s(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_s(e.times,Array),values:_s(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Na(e.settings)&&(n.settings={inTangents:_s(e.settings.inTangents,Array),outTangents:_s(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ol(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ys:t=this.InterpolantFactoryMethodDiscrete;break;case Ks:t=this.InterpolantFactoryMethodLinear;break;case vl:t=this.InterpolantFactoryMethodSmooth;break;case ah:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ce("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ys;case this.InterpolantFactoryMethodLinear:return Ks;case this.InterpolantFactoryMethodSmooth:return vl;case this.InterpolantFactoryMethodBezier:return ah}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Na(this.settings)&&(Vp(this.settings.inTangents,e),Vp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Na(this.settings)&&(Hp(this.settings.inTangents,e),Hp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Oe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Oe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Y0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===vl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{let f=o*n,h=f-n,d=f+n;for(let m=0;m!==n;++m){let v=t[f+m];if(v!==t[h+m]||v!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Na(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Vp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Hp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Ks;var ns=class extends Dn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Ys;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends Dn{constructor(e,t,n,i){super(e,t,n,i)}};to.prototype.ValueTypeName="color";var is=class extends Dn{constructor(e,t,n,i){super(e,t,n,i)}};is.prototype.ValueTypeName="number";var zl=class extends ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let u=c+o;c!==u;c+=4)Ut.slerpFlat(r,0,a,c-o,a,c,l);return r}},ss=class extends Dn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new zl(this.times,this.values,this.getValueSize(),e)}};ss.prototype.ValueTypeName="quaternion";ss.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Dn{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Ys;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends Dn{constructor(e,t,n,i){super(e,t,n,i)}};As.prototype.ValueTypeName="vector";var er=class{constructor(e="",t=-1,n=[],i=Pc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Hi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Ox(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Dn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=Dx(l);l=Gp(l,1,u),c=Gp(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new is(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let f=u[1],h=i[f];h||(i[f]=h=[]),h.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Fx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return is;case"vector":case"vector2":case"vector3":case"vector4":return As;case"color":return to;case"quaternion":return ss;case"bool":case"boolean":return ns;case"string":return rs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Ox(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Fx(s.type);if(s.times===void 0){let n=[],i=[];Nx(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Na(s.settings)&&(t.settings={inTangents:_s(s.settings.inTangents,Float32Array),outTangents:_s(s.settings.outTangents,Float32Array)}),t}var Di={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Wp(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Wp(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Wp(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Bl=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Om=new Bl,Fi=class{constructor(e){this.manager=e!==void 0?e:Om,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ji={},lh=class extends Error{constructor(e,t){super(e),this.response=t}},Jr=class extends Fi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Di.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ji[e]!==void 0){Ji[e].push({onLoad:t,onProgress:n,onError:i});return}Ji[e]=[],Ji[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ce("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ji[e],f=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,m=d!==0,v=0,p=new ReadableStream({start(g){y();function y(){f.read().then(({done:w,value:S})=>{if(w)g.close();else{v+=S.byteLength;let b=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let _=0,x=u.length;_<x;_++){let M=u[_];M.onProgress&&M.onProgress(b)}g.enqueue(S),y()}},w=>{g.error(w)})}}});return new Response(p)}else throw new lh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{Di.add(`file:${e}`,c);let u=Ji[e];delete Ji[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Ji[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ji[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Lr=new WeakMap,Gl=class extends Fi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Di.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Lr.get(a);f===void 0&&(f=[],Lr.set(a,f)),f.push({onLoad:t,onError:i})}return a}let o=Or("img");function l(){u(),t&&t(this);let f=Lr.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}Lr.delete(this),r.manager.itemEnd(e)}function c(f){u(),i&&i(f),Di.remove(`image:${e}`);let h=Lr.get(this)||[];for(let d=0;d<h.length;d++){let m=h[d];m.onError&&m.onError(f)}Lr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Di.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var tr=class extends Fi{constructor(e){super(e)}load(e,t,n,i){let r=new Vt,a=new Gl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},nr=class extends Dt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},no=class extends nr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ih=new De,Xp=new N,qp=new N,jr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Xp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xp),qp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){ih.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ih,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Fr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ih)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ml=new N,gl=new Ut,Li=new N,io=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ml,gl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ml,gl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,Li.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ys=new N,Yp=new Ve,Kp=new Ve,jt=class extends io{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ys.x,ys.y).multiplyScalar(-e/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-e/ys.z)}getViewSize(e,t){return this.getViewBounds(e,Yp,Kp),t.subVectors(Kp,Yp)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ua*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ch=class extends jr{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Zs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},so=class extends nr{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ch}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},uh=class extends jr{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0}},ir=class extends nr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new uh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},sr=class extends io{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hh=class extends jr{constructor(){super(new sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rr=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new hh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var as=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Oi=class extends ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var sh=new WeakMap,ro=class extends Fi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ce("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ce("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Di.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{sh.has(a)===!0?(i&&i(sh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Di.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),sh.set(l,c),Di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Di.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Dr=-90,Nr=1,Qr=class extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new jt(Dr,Nr,e,t);i.layers=this.layers,this.add(i);let r=new jt(Dr,Nr,e,t);r.layers=this.layers,this.add(r);let a=new jt(Dr,Nr,e,t);a.layers=this.layers,this.add(a);let o=new jt(Dr,Nr,e,t);o.layers=this.layers,this.add(o);let l=new jt(Dr,Nr,e,t);l.layers=this.layers,this.add(l);let c=new jt(Dr,Nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Vl=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Hl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){Ut.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;Ut.multiplyQuaternionsFlat(e,a,e,t,e,n),Ut.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},qh="\\[\\]\\.:\\/",zx=new RegExp("["+qh+"]","g"),Yh="[^"+qh+"]",Bx="[^"+qh.replace("\\.","")+"]",Gx=/((?:WC+[\/:])*)/.source.replace("WC",Yh),Vx=/(WCOD+)?/.source.replace("WCOD",Bx),Hx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),Wx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),Xx=new RegExp("^"+Gx+Vx+Hx+Wx+"$"),qx=["material","materials","bones","map"],xl=["__proto__","constructor","prototype"],fh=class{constructor(e,t,n){let i=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zx,"")}static parseTrackName(e){let t=Xx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);qx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(xl.includes(n)||xl.includes(t.objectIndex)||xl.includes(i)||xl.includes(r)){Oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=fh;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wl=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Xs,endingEnd:Xs};for(let c=0;c!==a;++c){let u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Mm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case bm:for(let u=0,f=l.length;u!==f;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case Pc:default:for(let u=0,f=l.length;u!==f;++u)l[u].evaluate(a),c[u].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===Sm;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===Ic){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings,r=i.endingStart,a=i.endingEnd;if(n?(i.endingStart=qs,i.endingEnd=qs):(e?i.endingStart=this.zeroSlopeAtStart?qs:Xs:i.endingStart=Fa,t?i.endingEnd=this.zeroSlopeAtEnd?qs:Xs:i.endingEnd=Fa),i.endingStart!==r||i.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},Yx=new Float32Array(1),ao=class extends Mi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c.get(l);u===void 0&&(u=new Map,c.set(l,u));for(let f=0;f!==r;++f){let h=i[f],d=h.name,m=u.get(d);if(m!==void 0)++m.referenceCount,a[f]=m;else{if(m=a[f],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}let v=t&&t._propertyBindings[f].binding.parsedPath;m=new Hl(vt.create(n,d,v),h.ValueTypeName,h.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),a[f]=m}o[f].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let f=o.actionByRoot,h=(e._localRoot||this._root).uuid;f.delete(h),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i.get(t);a===void 0&&(a=new Map,i.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(i),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(r),o.size===0&&a.delete(i)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new eo(new Float32Array(2),new Float32Array(2),1,Yx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?er.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Pc),l!==void 0){let f=l.actionByRoot.get(r);if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let u=new Wl(this,a,t,n);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?er.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(i)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let u=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=u,t[u]=f,t.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Zp=new De,oo=class{constructor(e,t,n=0,i=1/0){this.ray=new ws(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Oe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zp),this}intersectObject(e,t=!0,n=[]){return dh(e,this,n,t),n.sort($p),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)dh(e[i],this,n,t);return n.sort($p),n}};function $p(s,e){return s.distance-e.distance}function dh(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)dh(r[a],e,t,!0)}}var Qh=class Qh{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};Qh.prototype.isMatrix2=!0;var ph=Qh;var ji=Kx();function Kx(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function Zx(s){Math.abs(s)>65504&&Ce("DataUtils.toHalfFloat(): Value out of range."),s=$e(s,-65504,65504),ji.floatView[0]=s;let e=ji.uint32View[0],t=e>>23&511;return ji.baseTable[t]+((e&8388607)>>ji.shiftTable[t])}function $x(s){let e=s>>10;return ji.uint32View[0]=ji.mantissaTable[ji.offsetTable[e]+(s&1023)]+ji.exponentTable[e],ji.floatView[0]}var ea=class{static toHalfFloat(e){return Zx(e)}static fromHalfFloat(e){return $x(e)}};function Kh(s,e,t,n){let i=Jx(n);switch(t){case Ph:return s*e;case $l:return s*e/i.components*i.byteLength;case Jl:return s*e/i.components*i.byteLength;case Vi:return s*e*2/i.components*i.byteLength;case jl:return s*e*2/i.components*i.byteLength;case Lh:return s*e*3/i.components*i.byteLength;case kn:return s*e*4/i.components*i.byteLength;case Ql:return s*e*4/i.components*i.byteLength;case mo:case go:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case xo:case vo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case tc:case ic:return Math.max(s,16)*Math.max(e,8)/4;case ec:case nc:return Math.max(s,8)*Math.max(e,8)/2;case sc:case rc:case oc:case lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ac:case yo:case cc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case fc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case dc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case pc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case mc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case gc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case xc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case vc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case yc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case _c:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case bc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case wc:case Tc:case Ac:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ec:case Rc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case _o:case Cc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jx(s){switch(s){case Un:case Eh:return{byteLength:1,components:1};case sa:case Rh:case Xn:return{byteLength:2,components:1};case Kl:case Zl:return{byteLength:2,components:4};case Si:case Yl:case yn:return{byteLength:4,components:1};case Ch:case Ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ag(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Qx(s){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,u,f),l.onUploadCallback();let m;if(u instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=s.HALF_FLOAT;else if(u instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=s.SHORT;else if(u instanceof Uint32Array)m=s.UNSIGNED_INT;else if(u instanceof Int32Array)m=s.INT;else if(u instanceof Int8Array)m=s.BYTE;else if(u instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(s.bindBuffer(u,l),h.length===0)s.bufferSubData(u,0,f);else{h.sort(i);let d=0;for(let m=1;m<h.length;m++){let v=h[d],p=h[m];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++d,h[d]=p)}h.length=d+1;for(let m=0,v=h.length;m<v;m++){let p=h[m];s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var ev=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tv=`#ifdef USE_ALPHAHASH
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
#endif`,nv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,av=`#ifdef USE_AOMAP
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
#endif`,ov=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lv=`#ifdef USE_BATCHING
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
#endif`,cv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dv=`#ifdef USE_IRIDESCENCE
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
#endif`,pv=`#ifdef USE_BUMPMAP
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
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bv=`#define PI 3.141592653589793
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
} // validated`,wv=`vec3 transformedNormal = objectNormal;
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
#endif`,Tv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Av=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ev=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Iv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Lv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Nv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uv=`#ifdef USE_ENVMAP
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
#endif`,kv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ov=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bv=`#ifdef USE_GRADIENTMAP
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
}`,Gv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xv=`#ifdef USE_ANISOTROPY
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
#endif`,qv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$v=`PhysicalMaterial material;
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
#endif`,Jv=`uniform sampler2D dfgLUT;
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
}`,jv=`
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
#endif`,Qv=`#if defined( RE_IndirectDiffuse )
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
#endif`,ey=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ty=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ny=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ry=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ay=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ly=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cy=`#if defined( USE_POINTS_UV )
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
#endif`,uy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dy=`#if defined( USE_MORPHCOLORS )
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
#endif`,py=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,my=`#ifdef USE_MORPHTARGETS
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
#endif`,gy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,My=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sy=`#ifdef USE_NORMALMAP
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
#endif`,by=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ty=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ay=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ey=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ry=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Iy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Py=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ly=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ny=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Oy=`float getShadowMask() {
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
}`,zy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,By=`#ifdef USE_SKINNING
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
#endif`,Gy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vy=`#ifdef USE_SKINNING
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
#endif`,Hy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yy=`#ifdef USE_TRANSMISSION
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
#endif`,Ky=`#ifdef USE_TRANSMISSION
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e_=`uniform sampler2D t2D;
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n_=`uniform float backgroundBlurriness;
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r_=`#include <common>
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
}`,a_=`#if DEPTH_PACKING == 3200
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
}`,o_=`#define DISTANCE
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
}`,l_=`#define DISTANCE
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h_=`uniform float scale;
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
}`,f_=`uniform vec3 diffuse;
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
}`,d_=`#include <common>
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#define LAMBERT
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
}`,g_=`#define LAMBERT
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
}`,x_=`#define MATCAP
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
}`,v_=`#define MATCAP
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
}`,y_=`#define NORMAL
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
}`,__=`#define NORMAL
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
}`,M_=`#define PHONG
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
}`,S_=`#define PHONG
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
}`,b_=`#define STANDARD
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
}`,w_=`#define STANDARD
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
}`,T_=`#define TOON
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
}`,A_=`#define TOON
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
}`,E_=`uniform float size;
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
}`,R_=`uniform vec3 diffuse;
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
}`,C_=`#include <common>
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
}`,I_=`uniform vec3 color;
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
}`,P_=`uniform float rotation;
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
}`,L_=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:ev,alphahash_pars_fragment:tv,alphamap_fragment:nv,alphamap_pars_fragment:iv,alphatest_fragment:sv,alphatest_pars_fragment:rv,aomap_fragment:av,aomap_pars_fragment:ov,batching_pars_vertex:lv,batching_vertex:cv,begin_vertex:uv,beginnormal_vertex:hv,bsdfs:fv,iridescence_fragment:dv,bumpmap_pars_fragment:pv,clipping_planes_fragment:mv,clipping_planes_pars_fragment:gv,clipping_planes_pars_vertex:xv,clipping_planes_vertex:vv,color_fragment:yv,color_pars_fragment:_v,color_pars_vertex:Mv,color_vertex:Sv,common:bv,defaultnormal_vertex:wv,displacementmap_pars_vertex:Tv,displacementmap_vertex:Av,emissivemap_fragment:Ev,emissivemap_pars_fragment:Rv,colorspace_fragment:Cv,colorspace_pars_fragment:Iv,envmap_fragment:Pv,envmap_common_pars_fragment:Lv,envmap_pars_fragment:Dv,envmap_pars_vertex:Nv,envmap_physical_pars_fragment:Xv,envmap_vertex:Uv,fog_vertex:kv,fog_pars_vertex:Fv,fog_fragment:Ov,fog_pars_fragment:zv,gradientmap_pars_fragment:Bv,lightmap_pars_fragment:Gv,lights_lambert_fragment:Vv,lights_lambert_pars_fragment:Hv,lights_pars_begin:Wv,lights_toon_fragment:qv,lights_toon_pars_fragment:Yv,lights_phong_fragment:Kv,lights_phong_pars_fragment:Zv,lights_physical_fragment:$v,lights_physical_pars_fragment:Jv,lights_fragment_begin:jv,lights_fragment_maps:Qv,lights_fragment_end:ey,lightprobes_pars_fragment:ty,logdepthbuf_fragment:ny,logdepthbuf_pars_fragment:iy,logdepthbuf_pars_vertex:sy,logdepthbuf_vertex:ry,map_fragment:ay,map_pars_fragment:oy,map_particle_fragment:ly,map_particle_pars_fragment:cy,metalnessmap_fragment:uy,metalnessmap_pars_fragment:hy,morphinstance_vertex:fy,morphcolor_vertex:dy,morphnormal_vertex:py,morphtarget_pars_vertex:my,morphtarget_vertex:gy,normal_fragment_begin:xy,normal_fragment_maps:vy,normal_pars_fragment:yy,normal_pars_vertex:_y,normal_vertex:My,normalmap_pars_fragment:Sy,clearcoat_normal_fragment_begin:by,clearcoat_normal_fragment_maps:wy,clearcoat_pars_fragment:Ty,iridescence_pars_fragment:Ay,opaque_fragment:Ey,packing:Ry,premultiplied_alpha_fragment:Cy,project_vertex:Iy,dithering_fragment:Py,dithering_pars_fragment:Ly,roughnessmap_fragment:Dy,roughnessmap_pars_fragment:Ny,shadowmap_pars_fragment:Uy,shadowmap_pars_vertex:ky,shadowmap_vertex:Fy,shadowmask_pars_fragment:Oy,skinbase_vertex:zy,skinning_pars_vertex:By,skinning_vertex:Gy,skinnormal_vertex:Vy,specularmap_fragment:Hy,specularmap_pars_fragment:Wy,tonemapping_fragment:Xy,tonemapping_pars_fragment:qy,transmission_fragment:Yy,transmission_pars_fragment:Ky,uv_pars_fragment:Zy,uv_pars_vertex:$y,uv_vertex:Jy,worldpos_vertex:jy,background_vert:Qy,background_frag:e_,backgroundCube_vert:t_,backgroundCube_frag:n_,cube_vert:i_,cube_frag:s_,depth_vert:r_,depth_frag:a_,distance_vert:o_,distance_frag:l_,equirect_vert:c_,equirect_frag:u_,linedashed_vert:h_,linedashed_frag:f_,meshbasic_vert:d_,meshbasic_frag:p_,meshlambert_vert:m_,meshlambert_frag:g_,meshmatcap_vert:x_,meshmatcap_frag:v_,meshnormal_vert:y_,meshnormal_frag:__,meshphong_vert:M_,meshphong_frag:S_,meshphysical_vert:b_,meshphysical_frag:w_,meshtoon_vert:T_,meshtoon_frag:A_,points_vert:E_,points_frag:R_,shadow_vert:C_,shadow_frag:I_,sprite_vert:P_,sprite_frag:L_},To=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ka(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ts(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:or});r.uniforms.tEquirect.value=t;let a=new ot(i,r),o=t.minFilter;return t.minFilter===Nn&&(t.minFilter=St),new Qr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Fc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Qr(1,10,null),this._boxMesh=new ot(new Ts(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===os||e.mapping===Es?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Oc(s,e,t){return new To(s,{minFilter:Nn,generateMipmaps:e,type:Xn,colorSpace:Tn,depthBuffer:t})}function la(s,e,t){return new Yt({name:s,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:Qt,blending:or,depthTest:!1,depthWrite:!1})}function zm(s){return la(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bm(s){return la(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var D_=256,Gm=256,N_=512,nf=class{constructor(e){this._cubeMapGenerator=new Fc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(So(6/r),16),D_),o=Math.min(2*a,Gm),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Oc(a,!1,!1),n.texture.minFilter=St);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=U_());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===os||e.mapping===Es?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(So(i),Gm),N_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function U_(){return la("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var me={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},oi={basic:{uniforms:_n([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:_n([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:_n([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:_n([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:_n([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Me(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:_n([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:_n([me.points,me.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:_n([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:_n([me.common,me.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:_n([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:_n([me.sprite,me.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:_n([me.common,me.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:_n([me.lights,me.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};oi.physical={uniforms:_n([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Uc={r:0,b:0,g:0},k_=new De,og=new We;og.set(-1,0,0,0,1,0,0,0,1);function F_(s,e,t,n,i,r){let a=new Me(0),o=i===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,m=null;function v(b){let _=b.isScene===!0?b.background:null;if(_&&_.isTexture){let x=_.mapping;(x===os||x===Es||x===ho||x===fo)&&b.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=p(b):_=e.get(_)}return _}function p(b){let _=b.background,x=d.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(b,x));let M=b.backgroundBlurriness;if(x.texture!==_||x.version!==_.pmremVersion||x.blurriness!==M){let R=_.image;if(!(R&&(_.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new nf(s)),x.renderTarget=m.fromTexture(_,M,x.renderTarget),x.texture!==_&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),_.addEventListener("dispose",x.onTextureDispose),x.texture=_),x.version=_.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(b){let _=!1,x=v(b);x===null?w(a,o):x&&x.isColor&&(w(x,1),_=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(b,_){let x=v(_);x&&x.isCubeTexture?(c===void 0&&(c=new ot(new Ts(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:ur(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(k_.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(og),c.material.toneMapped=et.getTransfer(x.colorSpace)!==pt,(u!==x||f!==x.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,h=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ot(new Qa(2,2),new Yt({name:"BackgroundMaterial",uniforms:ur(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=et.getTransfer(x.colorSpace)!==pt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,h=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function w(b,_){b.getRGB(Uc,Xh(s)),t.buffers.color.setClear(Uc.r,Uc.g,Uc.b,_,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),o=_,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,w(a,o)},render:g,addToRenderList:y,dispose:S}}function O_(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,a=!1;function o(P,F,D,k,O){let I=!1,L=f(P,k,D,F);r!==L&&(r=L,c(r.object)),I=d(P,k,D,O),I&&m(P,k,D,O),O!==null&&e.update(O,s.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,S(P,F,D,k),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function u(P){return s.deleteVertexArray(P)}function f(P,F,D,k){let O=k.wireframe===!0,I=n[F.id];I===void 0&&(I={},n[F.id]=I);let L=P.isInstancedMesh===!0?P.id:0,V=I[L];V===void 0&&(V={},I[L]=V);let G=V[D.id];G===void 0&&(G={},V[D.id]=G);let Y=G[O];return Y===void 0&&(Y=h(l()),G[O]=Y),Y}function h(P){let F=[],D=[],k=[];for(let O=0;O<t;O++)F[O]=0,D[O]=0,k[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:k,object:P,attributes:{},index:null}}function d(P,F,D,k){let O=r.attributes,I=F.attributes,L=0,V=D.getAttributes();for(let G in V)if(V[G].location>=0){let X=O[G],ie=I[G];if(ie===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(ie=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(ie=P.instanceColor)),X===void 0||X.attribute!==ie||ie&&X.data!==ie.data)return!0;L++}return r.attributesNum!==L||r.index!==k}function m(P,F,D,k){let O={},I=F.attributes,L=0,V=D.getAttributes();for(let G in V)if(V[G].location>=0){let X=I[G];X===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(X=P.instanceColor));let ie={};ie.attribute=X,X&&X.data&&(ie.data=X.data),O[G]=ie,L++}r.attributes=O,r.attributesNum=L,r.index=k}function v(){let P=r.newAttributes;for(let F=0,D=P.length;F<D;F++)P[F]=0}function p(P){g(P,0)}function g(P,F){let D=r.newAttributes,k=r.enabledAttributes,O=r.attributeDivisors;D[P]=1,k[P]===0&&(s.enableVertexAttribArray(P),k[P]=1),O[P]!==F&&(s.vertexAttribDivisor(P,F),O[P]=F)}function y(){let P=r.newAttributes,F=r.enabledAttributes;for(let D=0,k=F.length;D<k;D++)F[D]!==P[D]&&(s.disableVertexAttribArray(D),F[D]=0)}function w(P,F,D,k,O,I,L){L===!0?s.vertexAttribIPointer(P,F,D,O,I):s.vertexAttribPointer(P,F,D,k,O,I)}function S(P,F,D,k){v();let O=k.attributes,I=D.getAttributes(),L=F.defaultAttributeValues;for(let V in I){let G=I[V];if(G.location>=0){let Y=O[V];if(Y===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor)),Y!==void 0){let X=Y.normalized,ie=Y.itemSize,Se=e.get(Y);if(Se===void 0)continue;let Z=Se.buffer,se=Se.type,ce=Se.bytesPerElement,be=se===s.INT||se===s.UNSIGNED_INT||Y.gpuType===Yl;if(Y.isInterleavedBufferAttribute){let ae=Y.data,ke=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,At=Y.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Pe=0;Pe<G.locationSize;Pe++)g(G.location+Pe,ae.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Pe=0;Pe<G.locationSize;Pe++)p(G.location+Pe);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Pe=0;Pe<G.locationSize;Pe++)w(G.location+Pe,ie/G.locationSize,se,X,ke*ce,(At+ie/G.locationSize*Pe)*ce,be)}else{if(Y.isInstancedBufferAttribute){for(let ae=0;ae<G.locationSize;ae++)g(G.location+ae,Y.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ae=0;ae<G.locationSize;ae++)p(G.location+ae);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let ae=0;ae<G.locationSize;ae++)w(G.location+ae,ie/G.locationSize,se,X,ie*ce,ie/G.locationSize*ae*ce,be)}}else if(L!==void 0){let X=L[V];if(X!==void 0)switch(X.length){case 2:s.vertexAttrib2fv(G.location,X);break;case 3:s.vertexAttrib3fv(G.location,X);break;case 4:s.vertexAttrib4fv(G.location,X);break;default:s.vertexAttrib1fv(G.location,X)}}}}y()}function b(){R();for(let P in n){let F=n[P];for(let D in F){let k=F[D];for(let O in k){let I=k[O];for(let L in I)u(I[L].object),delete I[L];delete k[O]}}delete n[P]}}function _(P){if(n[P.id]===void 0)return;let F=n[P.id];for(let D in F){let k=F[D];for(let O in k){let I=k[O];for(let L in I)u(I[L].object),delete I[L];delete k[O]}}delete n[P.id]}function x(P){for(let F in n){let D=n[F];for(let k in D){let O=D[k];if(O[P.id]===void 0)continue;let I=O[P.id];for(let L in I)u(I[L].object),delete I[L];delete O[P.id]}}}function M(P){for(let F in n){let D=n[F],k=P.isInstancedMesh===!0?P.id:0,O=D[k];if(O!==void 0){for(let I in O){let L=O[I];for(let V in L)u(L[V].object),delete L[V];delete O[I]}delete D[k],Object.keys(D).length===0&&delete n[F]}}}function R(){E(),a=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:_,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function z_(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function B_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==kn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===Xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Un&&x!==yn&&!M&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ce("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),_=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:S,maxSamples:b,samples:_}}function G_(s){let e=this,t=null,n=0,i=!1,r=!1,a=new _i,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||i;return i=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let m=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,g=s.get(f);if(!i||m===null||m.length===0||r&&!p)r?u(null):c();else{let y=r?0:n,w=y*4,S=g.clippingState||null;l.value=S,S=u(m,h,w,d);for(let b=0;b!==w;++b)S[b]=t[b];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,m){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=l.value,m!==!0||p===null){let g=d+v*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,S=d;w!==v;++w,S+=4)a.copy(f[w]).applyMatrix4(y,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var Vm=256,V_=3,H_=20,lg=256,cg=16,W_=3,X_=new N,q_=new Me,zc=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=X_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(q_));let p=new Qr(n,i,u);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=m,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vm,So(e))}_fromTexture(e,t){e.mapping===os||e.mapping===Es?this._setSize(e.image.length===0?Vm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Oc(e,!1,!1),n=Math.log2(e)-V_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Oc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Y_(),this._integrationMaterial=K_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cg);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-W_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(lg*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Z_());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Y_(){return la("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lg}u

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
	`)}function K_(){return la("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cg}},`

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
	`)}function Z_(){return la("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H_}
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
	`)}function $_(s){let e=new WeakMap,t=new WeakMap,n=null;function i(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===ho||d===fo)if(e.has(h)){let m=e.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let v=new To(m.height);return v.fromEquirectangularTexture(s,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,m=d===ho||d===fo,v=d===os||d===Es;if(m||v){let p=t.get(h),g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new zc(s)),p=m?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let y=h.image;return m&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new zc(s)),p=m?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,d){return d===ho?h.mapping=os:d===fo&&(h.mapping=Es),h}function l(h){let d=0,m=6;for(let v=0;v<m;v++)h[v]!==void 0&&d++;return d===m}function c(h){let d=h.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function J_(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&si("WebGLRenderer: "+n+" extension not supported."),i}}}function j_(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(m){let v=m.attributes;for(let p in v)e.update(v[p],s.ARRAY_BUFFER)}function f(m){let v=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=v!==null?v.count:p.count-1,w=p.count>=65535?bs:Ss,S=new w(Math.ceil(y/3)*6,1),b=S.array;if(v!==null){let x=v.array;g=v.version;for(let M=0,R=0;M<y;M+=3){let E=x[M+0],P=x[M+1],F=x[M+2];b[R++]=E,b[R++]=P,b[R++]=P,b[R++]=F,b[R++]=F,b[R++]=E}}else{g=p.version;for(let x=0,M=0;x<y;x+=3){let R=x+0,E=x+1,P=x+2;b[M++]=R,b[M++]=E,b[M++]=E,b[M++]=P,b[M++]=P,b[M++]=R}}S.version=g;let _=r.get(m);_&&e.remove(_),r.set(m,S)}function h(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in i){let v=i[m].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function Q_(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){s.drawElements(n,h,r,f*a),t.update(h,n,1)}function c(f,h,d){d!==0&&(s.drawElementsInstanced(n,h,r,f*a,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let v=0;for(let p=0;p<d;p++)v+=h[p];t.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function e1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function t1(s,e,t){let n=new WeakMap,i=new at;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;d===!0&&(w=1),m===!0&&(w=2),v===!0&&(w=3);let S=o.attributes.position.count*w,b=1;S>e.maxTextureSize&&(b=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let _=new Float32Array(S*b*4*f),x=new Ba(_,S,b,f);x.type=yn,x.needsUpdate=!0;let M=w*4;for(let E=0;E<f;E++){let P=p[E],F=g[E],D=y[E],k=S*b*4*E;for(let O=0;O<P.count;O++){let I=O*M;d===!0&&(i.fromBufferAttribute(P,O),_[k+I+0]=i.x,_[k+I+1]=i.y,_[k+I+2]=i.z,_[k+I+3]=0),m===!0&&(i.fromBufferAttribute(F,O),_[k+I+4]=i.x,_[k+I+5]=i.y,_[k+I+6]=i.z,_[k+I+7]=0),v===!0&&(i.fromBufferAttribute(D,O),_[k+I+8]=i.x,_[k+I+9]=i.y,_[k+I+10]=i.z,_[k+I+11]=D.itemSize===4?i.w:1)}}h={count:f,texture:x,size:new Ve(S,b)},n.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function n1(s,e,t,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var i1={[_h]:"LINEAR_TONE_MAPPING",[Mh]:"REINHARD_TONE_MAPPING",[Sh]:"CINEON_TONE_MAPPING",[bh]:"ACES_FILMIC_TONE_MAPPING",[wh]:"AGX_TONE_MAPPING",[Th]:"NEUTRAL_TONE_MAPPING",[uo]:"CUSTOM_TONE_MAPPING"};function s1(s,e,t,n,i,r){let a=new Wn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new ct;u.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let f=new Nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ot(u,f),d=new sr(-1,1,1,-1,0,1),m=null,v=null,p=!1,g,y=null,w=[],S=!1,b=performance.now();this.setSize=function(_,x){a.setSize(_,x),o!==null&&o.setSize(_,x),l!==null&&l.setSize(_,x);for(let M=0;M<w.length;M++){let R=w[M];R.setSize&&R.setSize(_,x)}},this.setEffects=function(_){w=_,S=w.length>0&&w[0].isRenderPass===!0;let x=a.width,M=a.height;w.length>0&&o===null&&(o=new Wn(x,M,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),l=new Wn(x,M,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&w.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new es(x,M),r===!0&&(c.format=Gi,c.type=cr)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<w.length;E++){let P=w[E];P.setSize&&P.setSize(x,M),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(_,x){if(p||_.toneMapping===Bi&&w.length===0)return!1;if(y=x,x!==null){let M=x.width,R=x.height;(a.width!==M||a.height!==R)&&this.setSize(M,R)}return S===!1&&_.setRenderTarget(a),g=_.toneMapping,_.toneMapping=Bi,!0},this.hasRenderPass=function(){return S},this.end=function(_){_.toneMapping=g,p=!0;let x=performance.now(),M=(x-b)/1e3;b=x;let R=a,E=o;for(let P=0;P<w.length;P++){let F=w[P];F.enabled!==!1&&(F.render(_,E,R,M),F.needsSwap!==!1&&(R=E,E=E===o?l:o))}if(m!==_.outputColorSpace||v!==_.toneMapping){m=_.outputColorSpace,v=_.toneMapping,f.defines={},et.getTransfer(m)===pt&&(f.defines.SRGB_TRANSFER="");let P=i1[v];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,_.setRenderTarget(y),_.render(h,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var ug=new Vt,hg=new es(1,1),fg=new $a(1),dg=new Ba,pg=new Gr,mg=new Ka,Hm=[],Wm=[],Xm=new Float32Array(16),qm=new Float32Array(9),Ym=new Float32Array(4);function ca(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Hm[i];if(r===void 0&&(r=new Float32Array(i),Hm[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function en(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function tn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Gc(s,e){let t=Wm[e];t===void 0&&(t=new Int32Array(e),Wm[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function r1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function a1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;s.uniform2fv(this.addr,e),tn(t,e)}}function o1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;s.uniform3fv(this.addr,e),tn(t,e)}}function l1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;s.uniform4fv(this.addr,e),tn(t,e)}}function c1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Ym.set(n),s.uniformMatrix2fv(this.addr,!1,Ym),tn(t,n)}}function u1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;qm.set(n),s.uniformMatrix3fv(this.addr,!1,qm),tn(t,n)}}function h1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Xm.set(n),s.uniformMatrix4fv(this.addr,!1,Xm),tn(t,n)}}function f1(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function d1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;s.uniform2iv(this.addr,e),tn(t,e)}}function p1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;s.uniform3iv(this.addr,e),tn(t,e)}}function m1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;s.uniform4iv(this.addr,e),tn(t,e)}}function g1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function x1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;s.uniform2uiv(this.addr,e),tn(t,e)}}function v1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;s.uniform3uiv(this.addr,e),tn(t,e)}}function y1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;s.uniform4uiv(this.addr,e),tn(t,e)}}function Vc(s){return s.version===0&&(s.compareFunction=Fh,s.needsUpdate=!0),s}function _1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Vc(hg):r=ug,t.setTexture2D(e||r,i)}function M1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||pg,i)}function S1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Vc(fg):r=mg,t.setTextureCube(e||r,i)}function b1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||dg,i)}function w1(s){switch(s){case 5126:return r1;case 35664:return a1;case 35665:return o1;case 35666:return l1;case 35674:return c1;case 35675:return u1;case 35676:return h1;case 5124:case 35670:return f1;case 35667:case 35671:return d1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return g1;case 36294:return x1;case 36295:return v1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return _1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return b1}}function T1(s,e){s.uniform1fv(this.addr,e)}function A1(s,e){let t=ca(e,this.size,2);s.uniform2fv(this.addr,t)}function E1(s,e){let t=ca(e,this.size,3);s.uniform3fv(this.addr,t)}function R1(s,e){let t=ca(e,this.size,4);s.uniform4fv(this.addr,t)}function C1(s,e){let t=ca(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function I1(s,e){let t=ca(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function P1(s,e){let t=ca(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function L1(s,e){s.uniform1iv(this.addr,e)}function D1(s,e){s.uniform2iv(this.addr,e)}function N1(s,e){s.uniform3iv(this.addr,e)}function U1(s,e){s.uniform4iv(this.addr,e)}function k1(s,e){s.uniform1uiv(this.addr,e)}function F1(s,e){s.uniform2uiv(this.addr,e)}function O1(s,e){s.uniform3uiv(this.addr,e)}function z1(s,e){s.uniform4uiv(this.addr,e)}function B1(s,e,t){let n=this.cache,i=e.length,r=Gc(t,i);en(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Vc(hg):a=ug;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function G1(s,e,t){let n=this.cache,i=e.length,r=Gc(t,i);en(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||pg,r[a])}function V1(s,e,t){let n=this.cache,i=e.length,r=Gc(t,i);en(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Vc(fg):a=mg;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function H1(s,e,t){let n=this.cache,i=e.length,r=Gc(t,i);en(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||dg,r[a])}function W1(s){switch(s){case 5126:return T1;case 35664:return A1;case 35665:return E1;case 35666:return R1;case 35674:return C1;case 35675:return I1;case 35676:return P1;case 5124:case 35670:return L1;case 35667:case 35671:return D1;case 35668:case 35672:return N1;case 35669:case 35673:return U1;case 5125:return k1;case 36294:return F1;case 36295:return O1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return B1;case 35679:case 36299:case 36307:return G1;case 35680:case 36300:case 36308:case 36293:return V1;case 36289:case 36303:case 36311:case 36292:return H1}}var sf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=w1(t.type)}},rf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=W1(t.type)}},af=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},ef=/(\w+)(\])?(\[|\.)?/g;function Km(s,e){s.seq.push(e),s.map[e.id]=e}function X1(s,e,t){let n=s.name,i=n.length;for(ef.lastIndex=0;;){let r=ef.exec(n),a=ef.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Km(t,c===void 0?new sf(o,s,e):new rf(o,s,e));break}else{let f=t.map[o];f===void 0&&(f=new af(o),Km(t,f)),t=f}}}var oa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);X1(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Zm(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var q1=37297,Y1=0;function K1(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var $m=new We;function Z1(s){et._getMatrix($m,et.workingColorSpace,s);let e=`mat3( ${$m.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(s)){case Oa:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Jm(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+K1(s.getShaderSource(e),o)}else return r}function $1(s,e){let t=Z1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var J1={[_h]:"Linear",[Mh]:"Reinhard",[Sh]:"Cineon",[bh]:"ACESFilmic",[wh]:"AgX",[Th]:"Neutral",[uo]:"Custom"};function j1(s,e){let t=J1[e];return t===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kc=new N;function Q1(){et.getLuminanceCoefficients(kc);let s=kc.x.toFixed(4),e=kc.y.toFixed(4),t=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wo).join(`
`)}function tM(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function nM(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function wo(s){return s!==""}function jm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var iM=/^[ \t]*#include +<([\w\d./]+)>/gm;function of(s){return s.replace(iM,sM)}function sM(s,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return of(t)}var rM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eg(s){return s.replace(rM,aM)}function aM(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function tg(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var oM={[ar]:"SHADOWMAP_TYPE_PCF",[ta]:"SHADOWMAP_TYPE_VSM"};function lM(s){return oM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cM={[Es]:"ENVMAP_MODE_REFRACTION"};function uM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":cM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hM={[co]:"ENVMAP_BLENDING_MULTIPLY",[vm]:"ENVMAP_BLENDING_MIX",[ym]:"ENVMAP_BLENDING_ADD"};function fM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":hM[s.combine]||"ENVMAP_BLENDING_NONE"}function dM(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=lM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=uM(t),f=fM(t),h=eM(t),d=tM(r),m=i.createProgram(),v,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(wo).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(wo).join(`
`),p.length>0&&(p+=`
`)):(v=[tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wo).join(`
`),p=[tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?qe.tonemapping_pars_fragment:"",t.toneMapping!==Bi?j1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,$1("linearToOutputTexel",t.outputColorSpace),Q1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wo).join(`
`)),a=of(a),a=jm(a,t),a=Qm(a,t),o=of(o),o=jm(o,t),o=Qm(o,t),a=eg(a),o=eg(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+v+a,w=g+p+o,S=Zm(i,i.VERTEX_SHADER,y),b=Zm(i,i.FRAGMENT_SHADER,w);i.attachShader(m,S),i.attachShader(m,b),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function _(E){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(m)||"",F=i.getShaderInfoLog(S)||"",D=i.getShaderInfoLog(b)||"",k=P.trim(),O=F.trim(),I=D.trim(),L=!0,V=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(L=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,S,b);else{let G=Jm(i,S,"vertex"),Y=Jm(i,b,"fragment");Oe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+k+`
`+G+`
`+Y)}else k!==""?Ce("WebGLProgram: Program Info Log:",k):(O===""||I==="")&&(V=!1);V&&(E.diagnostics={runnable:L,programLog:k,vertexShader:{log:O,prefix:v},fragmentShader:{log:I,prefix:p}})}i.deleteShader(S),i.deleteShader(b),x=new oa(i,m),M=nM(i,m)}let x;this.getUniforms=function(){return x===void 0&&_(this),x};let M;this.getAttributes=function(){return M===void 0&&_(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(m,q1)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=b,this}var pM=0,lf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cf(e),t.set(e,n)),n}},cf=class{constructor(e){this.id=pM++,this.code=e,this.usedTimes=0}};function mM(s){return s===Vi||s===yo||s===_o}function gM(s,e,t,n,i,r){let a=new Vr,o=new lf,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,M,R,E,P,F){let D=E.fog,k=P.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,I=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=e.get(x.envMap||O,I),V=h[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&Ce("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let Y=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,X=Y!==void 0?Y.length:0,ie=0;k.morphAttributes.position!==void 0&&(ie=1),k.morphAttributes.normal!==void 0&&(ie=2),k.morphAttributes.color!==void 0&&(ie=3);let Se,Z,se,ce;if(V){let xe=oi[V];Se=xe.vertexShader,Z=xe.fragmentShader}else{Se=x.vertexShader,Z=x.fragmentShader;let xe=o.getVertexShaderStage(x),Qe=o.getFragmentShaderStage(x);o.update(x,xe,Qe),se=xe.id,ce=Qe.id}let be=s.getRenderTarget(),ae=s.state.buffers.depth.getReversed(),ke=P.isInstancedMesh===!0,At=P.isBatchedMesh===!0,Pe=!!x.map,st=!!x.matcap,gt=!!L,He=gt&&L.isPMREMTexture===!0,ln=!!x.aoMap,zt=!!x.lightMap,jn=!!x.bumpMap&&x.wireframe===!1,It=!!x.normalMap,di=!!x.displacementMap,cn=!!x.emissiveMap,Gn=!!x.metalnessMap,Qn=!!x.roughnessMap,ei=x.anisotropy>0,B=x.clearcoat>0,ti=x.diffuseRoughness>0,Pt=x.dispersion>0,Lt=x.retroreflectivity>0,ue=x.iridescence>0,$t=x.sheen>0,ze=x.transmission>0,Xe=ei&&!!x.anisotropyMap,C=B&&!!x.clearcoatMap,T=B&&!!x.clearcoatNormalMap,H=B&&!!x.clearcoatRoughnessMap,ee=ti&&!!x.diffuseRoughnessMap,Q=ue&&!!x.iridescenceMap,oe=ue&&!!x.iridescenceThicknessMap,he=$t&&!!x.sheenColorMap,J=$t&&!!x.sheenRoughnessMap,j=!!x.specularMap,le=!!x.specularColorMap,we=!!x.specularIntensityMap,U=ze&&!!x.transmissionMap,$=ze&&!!x.thicknessMap,te=!!x.gradientMap,re=!!x.alphaMap,pe=x.alphaTest>0,ge=!!x.alphaHash,Be=!!x.extensions,ne=Bi;x.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(ne=s.toneMapping);let Ze=He?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Re={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:Se,fragmentShader:Z,defines:x.defines,customVertexShaderID:se,customFragmentShaderID:ce,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:At,batchingColor:At&&P._colorsTexture!==null,instancing:ke,instancingColor:ke&&P.instanceColor!==null,instancingMorph:ke&&P.morphTexture!==null,outputColorSpace:be===null?s.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Pe,matcap:st,envMap:gt,envMapMode:gt&&L.mapping,envMapPMREM:He,envMapMaxLod:He?Ze.length-1:null,envMapSize:He?Ze[0].width:null,aoMap:ln,lightMap:zt,bumpMap:jn,normalMap:It,displacementMap:di,emissiveMap:cn,normalMapObjectSpace:It&&x.normalMapType===Tm,normalMapTangentSpace:It&&x.normalMapType===aa,packedNormalMap:It&&x.normalMapType===aa&&mM(x.normalMap.format),metalnessMap:Gn,roughnessMap:Qn,anisotropy:ei,anisotropyMap:Xe,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:ti,diffuseRoughnessMap:ee,dispersion:Pt,retroreflection:Lt,iridescence:ue,iridescenceMap:Q,iridescenceThicknessMap:oe,sheen:$t,sheenColorMap:he,sheenRoughnessMap:J,specularMap:j,specularColorMap:le,specularIntensityMap:we,transmission:ze,transmissionMap:U,thicknessMap:$,gradientMap:te,opaque:x.transparent===!1&&x.blending===na&&x.alphaToCoverage===!1,alphaMap:re,alphaTest:pe,alphaHash:ge,combine:x.combine,mapUv:Pe&&d(x.map.channel),aoMapUv:ln&&d(x.aoMap.channel),lightMapUv:zt&&d(x.lightMap.channel),bumpMapUv:jn&&d(x.bumpMap.channel),normalMapUv:It&&d(x.normalMap.channel),displacementMapUv:di&&d(x.displacementMap.channel),emissiveMapUv:cn&&d(x.emissiveMap.channel),metalnessMapUv:Gn&&d(x.metalnessMap.channel),roughnessMapUv:Qn&&d(x.roughnessMap.channel),anisotropyMapUv:Xe&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:he&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(x.sheenRoughnessMap.channel),specularMapUv:j&&d(x.specularMap.channel),specularColorMapUv:le&&d(x.specularColorMap.channel),specularIntensityMapUv:we&&d(x.specularIntensityMap.channel),transmissionMapUv:U&&d(x.transmissionMap.channel),thicknessMapUv:$&&d(x.thicknessMap.channel),alphaMapUv:re&&d(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(It||ei),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!k.attributes.uv&&(Pe||re),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&It===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ae,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:ie,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ne,decodeVideoTexture:Pe&&x.map.isVideoTexture===!0&&et.getTransfer(x.map.colorSpace)===pt,decodeVideoTextureEmissive:cn&&x.emissiveMap.isVideoTexture===!0&&et.getTransfer(x.emissiveMap.colorSpace)===pt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===bt,flipSided:x.side===Qt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Be&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&x.extensions.multiDraw===!0||At)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)M.push(R),M.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let M=h[x.type],R;if(M){let E=oi[M];R=Nc.clone(E.uniforms)}else R=x.uniforms;return R}function w(x,M){let R=u.get(M);return R!==void 0?++R.usedTimes:(R=new dM(s,M,x,i),c.push(R),u.set(M,R)),R}function S(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function _(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:b,programs:c,dispose:_}}function xM(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function vM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function ng(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ig(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,m,v,p,g){let y=s[e];return y===void 0?(y={id:h.id,object:h,geometry:d,material:m,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:p,group:g},s[e]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=m,y.materialVariant=a(h),y.groupOrder=v,y.renderOrder=h.renderOrder,y.z=p,y.group=g),e++,y}function l(h,d,m,v,p,g,y){y.reversedDepth===!0&&(p=-p);let w=o(h,d,m,v,p,g);m.transmission>0?n.push(w):m.transparent===!0?i.push(w):t.push(w)}function c(h,d,m,v,p,g){let y=o(h,d,m,v,p,g);m.transmission>0?n.unshift(y):m.transparent===!0?i.unshift(y):t.unshift(y)}function u(h,d){t.length>1&&t.sort(h||vM),n.length>1&&n.sort(d||ng),i.length>1&&i.sort(d||ng)}function f(){for(let h=e,d=s.length;h<d;h++){let m=s[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:u}}function yM(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new ig,s.set(n,[a])):i>=r.length?(a=new ig,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function _M(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Me};break;case"SpotLight":t={position:new N,direction:new N,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new N,halfWidth:new N,halfHeight:new N};break}return s[e.id]=t,t}}}function MM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var SM=0;function bM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function wM(s){let e=new _M,t=MM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new N,r=new De,a=new De;function o(c){let u=0,f=0,h=0,d=0,m=0,v=0,p=0,g=0,y=0,w=0,S=0,b=0,_=0,x=0,M=0,R=0;c.sort(bM);for(let P=0,F=c.length;P<F;P++){let D=c[P],k=D.color,O=D.intensity,I=D.distance,L=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Vi?L=D.shadow.map.texture:L=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=k.r*O,f+=k.g*O,h+=k.b*O;else if(D.isSunLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let G=D.shadow,Y=t.get(D);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[m]=Y,n.sunShadowMap[m]=L;let X=G.getViewportCount();for(let ie=0;ie<X;ie++)n.sunShadowMatrix[v+ie]=G.getMatrix(ie),n.sunShadowCascade[v+ie]=G._cascadeData[ie];v+=X,m++}n.sun[d]=V,d++}else if(D.isDirectionalLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let G=D.shadow,Y=t.get(D);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=L,n.directionalShadowMatrix[p]=D.shadow.matrix,b++}n.directional[p]=V,p++}else if(D.isSpotLight){let V=e.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(k).multiplyScalar(O),V.distance=I,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,n.spot[y]=V;let G=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,G.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[y]=G.matrix,D.castShadow){let Y=t.get(D);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,n.spotShadow[y]=Y,n.spotShadowMap[y]=L,x++}y++}else if(D.isRectAreaLight){let V=e.get(D);V.color.copy(k).multiplyScalar(O),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=V,w++}else if(D.isPointLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){let G=D.shadow,Y=t.get(D);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,Y.shadowCameraNear=G.camera.near,Y.shadowCameraFar=G.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=D.shadow.matrix,_++}n.point[g]=V,g++}else if(D.isHemisphereLight){let V=e.get(D);V.skyColor.copy(D.color).multiplyScalar(O),V.groundColor.copy(D.groundColor).multiplyScalar(O),n.hemi[S]=V,S++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let E=n.hash;(E.sunLength!==d||E.directionalLength!==p||E.pointLength!==g||E.spotLength!==y||E.rectAreaLength!==w||E.hemiLength!==S||E.numSunShadows!==m||E.numDirectionalShadows!==b||E.numPointShadows!==_||E.numSpotShadows!==x||E.numSpotMaps!==M)&&(n.sun.length=d,n.directional.length=p,n.spot.length=y,n.rectArea.length=w,n.point.length=g,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-R,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=R,E.sunLength=d,E.directionalLength=p,E.pointLength=g,E.spotLength=y,E.rectAreaLength=w,E.hemiLength=S,E.numSunShadows=m,E.numDirectionalShadows=b,E.numPointShadows=_,E.numSpotShadows=x,E.numSpotMaps=M,n.version=SM++)}function l(c,u){let f=0,h=0,d=0,m=0,v=0,p=0,g=u.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let S=c[y];if(S.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(g),f++}else if(S.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),h++}else if(S.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),m++}else if(S.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function sg(s){let e=new wM(s),t=[],n=[],i=[];function r(f){u.camera=f,t.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),i.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function TM(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new sg(s),e.set(i,[o])):r>=a.length?(o=new sg(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var AM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,EM=`uniform sampler2D shadow_pass;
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
}`,RM=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],CM=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],rg=new De,bo=new N,tf=new N;function IM(s,e,t){let n=new Ui,i=new Ve,r=new Ve,a=new at,o=new $r,l=new Ul,c={},u=t.maxTextureSize,f={[zi]:Qt,[Qt]:zi,[bt]:bt},h=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:AM,fragmentShader:EM}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new ct;m.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ot(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let g=this.type;this.render=function(_,x,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||_.length===0)return;this.type===Qp&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);let R=s.getRenderTarget(),E=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),F=s.state;F.setBlending(or),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(O=>O.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,O=_.length;k<O;k++){let I=_[k],L=I.shadow;if(L===void 0){Ce("WebGLShadowMap:",I,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;i.copy(L.mapSize);let V=L.getFrameExtents();i.multiply(V),r.copy(L.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/V.x),i.x=r.x*V.x,L.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/V.y),i.y=r.y*V.y,L.mapSize.y=r.y));let G=s.state.buffers.depth.getReversed();if(L.camera._reversedDepth=G,L.map===null||D===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===ta){if(I.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Wn(i.x,i.y,{format:Vi,type:Xn,minFilter:St,magFilter:St,generateMipmaps:!1}),L.map.texture.name=I.name+".shadowMap",L.map.depthTexture=new es(i.x,i.y,yn),L.map.depthTexture.name=I.name+".shadowMapDepth",L.map.depthTexture.format=Ni,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Tt,L.map.depthTexture.magFilter=Tt}else I.isPointLight?(L.map=new To(i.x),L.map.depthTexture=new $a(i.x,Si)):(L.map=new Wn(i.x,i.y),L.map.depthTexture=new es(i.x,i.y,Si)),L.map.depthTexture.name=I.name+".shadowMap",L.map.depthTexture.format=Ni,this.type===ar?(L.map.depthTexture.compareFunction=G?kh:Uh,L.map.depthTexture.minFilter=St,L.map.depthTexture.magFilter=St):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Tt,L.map.depthTexture.magFilter=Tt);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==i.x||L.map.height!==i.y)&&L.map.setSize(i.x,i.y);let Y=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();I.isPointLight!==!0&&L.updateMatrices(I,M);let X=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:M.layers;for(let ie=0;ie<Y;ie++){let Se=L.getCamera(ie);if(I.isPointLight){let Z=L.camera,se=L.matrix,ce=I.distance||Z.far;ce!==Z.far&&(Z.far=ce,Z.updateProjectionMatrix()),bo.setFromMatrixPosition(I.matrixWorld),Z.position.copy(bo),tf.copy(Z.position),tf.add(RM[ie]),Z.up.copy(CM[ie]),Z.lookAt(tf),Z.updateMatrixWorld(),se.makeTranslation(-bo.x,-bo.y,-bo.z),rg.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),L._frustum.setFromProjectionMatrix(rg,Z.coordinateSystem,Z.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)s.setRenderTarget(L.map,ie),s.clear();else{ie===0&&(s.setRenderTarget(L.map),s.clear());let Z=L.getViewport(ie);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(a)}n=L.getFrustum(ie),S(x,M,Se,I,X,this.type)}L.isPointLightShadow!==!0&&this.type===ta&&y(L,M),L.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(R,E,P)};function y(_,x){let M=e.update(v);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null?_.mapPass=new Wn(i.x,i.y,{format:Vi,type:Xn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),h.uniforms.shadow_pass.value=_.map.depthTexture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(x,null,M,h,v,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(x,null,M,d,v,null)}function w(_,x,M,R){let E=null,P=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(P!==void 0)E=P;else if(E=M.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=E.uuid,D=x.uuid,k=c[F];k===void 0&&(k={},c[F]=k);let O=k[D];O===void 0&&(O=E.clone(),k[D]=O,x.addEventListener("dispose",b)),E=O}if(E.visible=x.visible,E.wireframe=x.wireframe,R===ta?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:f[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let F=s.properties.get(E);F.light=M}return E}function S(_,x,M,R,E,P){if(_.visible===!1)return;if(_.layers.test(E)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&P===ta)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,_.matrixWorld);let k=e.update(_),O=_.material;if(Array.isArray(O)){let I=k.groups;for(let L=0,V=I.length;L<V;L++){let G=I[L],Y=O[G.materialIndex];if(Y&&Y.visible){let X=w(_,Y,R,P);_.onBeforeShadow(s,_,x,M,k,X,G),s.renderBufferDirect(M,null,k,X,_,G),_.onAfterShadow(s,_,x,M,k,X,G)}}}else if(O.visible){let I=w(_,O,R,P);_.onBeforeShadow(s,_,x,M,k,I,null),s.renderBufferDirect(M,null,k,I,_,null),_.onAfterShadow(s,_,x,M,k,I,null)}}let D=_.children;for(let k=0,O=D.length;k<O;k++)S(D[k],x,M,R,E,P)}function b(_){_.target.removeEventListener("dispose",b);for(let M in c){let R=c[M],E=_.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function PM(s,e){function t(){let U=!1,$=new at,te=null,re=new at(0,0,0,0);return{setMask:function(pe){te!==pe&&!U&&(s.colorMask(pe,pe,pe,pe),te=pe)},setLocked:function(pe){U=pe},setClear:function(pe,ge,Be,ne,Ze){Ze===!0&&(pe*=ne,ge*=ne,Be*=ne),$.set(pe,ge,Be,ne),re.equals($)===!1&&(s.clearColor(pe,ge,Be,ne),re.copy($))},reset:function(){U=!1,te=null,re.set(-1,0,0,0)}}}function n(){let U=!1,$=!1,te=null,re=null,pe=null;return{setReversed:function(ge){if($!==ge){let Be=e.get("EXT_clip_control");ge?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),$=ge;let ne=pe;pe=null,this.setClear(ne)}},getReversed:function(){return $},setTest:function(ge){ge?ae(s.DEPTH_TEST):ke(s.DEPTH_TEST)},setMask:function(ge){te!==ge&&!U&&(s.depthMask(ge),te=ge)},setFunc:function(ge){if($&&(ge=Um[ge]),re!==ge){switch(ge){case _l:s.depthFunc(s.NEVER);break;case Ml:s.depthFunc(s.ALWAYS);break;case Sl:s.depthFunc(s.LESS);break;case kr:s.depthFunc(s.LEQUAL);break;case bl:s.depthFunc(s.EQUAL);break;case wl:s.depthFunc(s.GEQUAL);break;case Tl:s.depthFunc(s.GREATER);break;case Al:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}re=ge}},setLocked:function(ge){U=ge},setClear:function(ge){pe!==ge&&(pe=ge,$&&(ge=1-ge),s.clearDepth(ge))},reset:function(){U=!1,te=null,re=null,pe=null,$=!1}}}function i(){let U=!1,$=null,te=null,re=null,pe=null,ge=null,Be=null,ne=null,Ze=null;return{setTest:function(Re){U||(Re?ae(s.STENCIL_TEST):ke(s.STENCIL_TEST))},setMask:function(Re){$!==Re&&!U&&(s.stencilMask(Re),$=Re)},setFunc:function(Re,xe,Qe){(te!==Re||re!==xe||pe!==Qe)&&(s.stencilFunc(Re,xe,Qe),te=Re,re=xe,pe=Qe)},setOp:function(Re,xe,Qe){(ge!==Re||Be!==xe||ne!==Qe)&&(s.stencilOp(Re,xe,Qe),ge=Re,Be=xe,ne=Qe)},setLocked:function(Re){U=Re},setClear:function(Re){Ze!==Re&&(s.clearStencil(Re),Ze=Re)},reset:function(){U=!1,$=null,te=null,re=null,pe=null,ge=null,Be=null,ne=null,Ze=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,m=[],v=null,p=!1,g=null,y=null,w=null,S=null,b=null,_=null,x=null,M=new Me(0,0,0),R=0,E=!1,P=null,F=null,D=null,k=null,O=null,I=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,V=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),L=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),L=V>=2);let Y=null,X={},ie=s.getParameter(s.SCISSOR_BOX),Se=s.getParameter(s.VIEWPORT),Z=new at().fromArray(ie),se=new at().fromArray(Se);function ce(U,$,te,re){let pe=new Uint8Array(4),ge=s.createTexture();s.bindTexture(U,ge),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Be=0;Be<te;Be++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,re,0,s.RGBA,s.UNSIGNED_BYTE,pe):s.texImage2D($+Be,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pe);return ge}let be={};be[s.TEXTURE_2D]=ce(s.TEXTURE_2D,s.TEXTURE_2D,1),be[s.TEXTURE_CUBE_MAP]=ce(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[s.TEXTURE_2D_ARRAY]=ce(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),be[s.TEXTURE_3D]=ce(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(s.DEPTH_TEST),a.setFunc(kr),It(!1),di(mh),ae(s.CULL_FACE),zt(or);function ae(U){u[U]!==!0&&(s.enable(U),u[U]=!0)}function ke(U){u[U]!==!1&&(s.disable(U),u[U]=!1)}function At(U,$){return U===s.FRAMEBUFFER?h[s.DRAW_FRAMEBUFFER]===$&&h[s.READ_FRAMEBUFFER]===$?!1:(s.bindFramebuffer(s.FRAMEBUFFER,$),h[s.DRAW_FRAMEBUFFER]=$,h[s.READ_FRAMEBUFFER]=$,!0):h[U]===$?!1:(s.bindFramebuffer(U,$),h[U]=$,!0)}function Pe(U){return U===s.FRAMEBUFFER&&(U=s.DRAW_FRAMEBUFFER),h[U]||null}function st(U,$){let te=m,re=!1;if(U){te=d.get($),te===void 0&&(te=[],d.set($,te));let pe=U.textures;if(te.length!==pe.length||te[0]!==s.COLOR_ATTACHMENT0){for(let ge=0,Be=pe.length;ge<Be;ge++)te[ge]=s.COLOR_ATTACHMENT0+ge;te.length=pe.length,re=!0}}else te[0]!==s.BACK&&(te[0]=s.BACK,re=!0);re&&s.drawBuffers(te)}function gt(U){return v!==U?(s.useProgram(U),v=U,!0):!1}let He={[lr]:s.FUNC_ADD,[tm]:s.FUNC_SUBTRACT,[nm]:s.FUNC_REVERSE_SUBTRACT};He[im]=s.MIN,He[sm]=s.MAX;let ln={[rm]:s.ZERO,[am]:s.ONE,[om]:s.SRC_COLOR,[vh]:s.SRC_ALPHA,[dm]:s.SRC_ALPHA_SATURATE,[hm]:s.DST_COLOR,[cm]:s.DST_ALPHA,[lm]:s.ONE_MINUS_SRC_COLOR,[yh]:s.ONE_MINUS_SRC_ALPHA,[fm]:s.ONE_MINUS_DST_COLOR,[um]:s.ONE_MINUS_DST_ALPHA,[pm]:s.CONSTANT_COLOR,[mm]:s.ONE_MINUS_CONSTANT_COLOR,[gm]:s.CONSTANT_ALPHA,[xm]:s.ONE_MINUS_CONSTANT_ALPHA};function zt(U,$,te,re,pe,ge,Be,ne,Ze,Re){if(U===or){p===!0&&(ke(s.BLEND),p=!1);return}if(p===!1&&(ae(s.BLEND),p=!0),U!==em){if(U!==g||Re!==E){if((y!==lr||b!==lr)&&(s.blendEquation(s.FUNC_ADD),y=lr,b=lr),Re)switch(U){case na:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case lo:s.blendFunc(s.ONE,s.ONE);break;case gh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Oe("WebGLState: Invalid blending: ",U);break}else switch(U){case na:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case lo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case gh:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xh:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",U);break}w=null,S=null,_=null,x=null,M.set(0,0,0),R=0,g=U,E=Re}return}pe=pe||$,ge=ge||te,Be=Be||re,($!==y||pe!==b)&&(s.blendEquationSeparate(He[$],He[pe]),y=$,b=pe),(te!==w||re!==S||ge!==_||Be!==x)&&(s.blendFuncSeparate(ln[te],ln[re],ln[ge],ln[Be]),w=te,S=re,_=ge,x=Be),(ne.equals(M)===!1||Ze!==R)&&(s.blendColor(ne.r,ne.g,ne.b,Ze),M.copy(ne),R=Ze),g=U,E=!1}function jn(U,$){U.side===bt?ke(s.CULL_FACE):ae(s.CULL_FACE);let te=U.side===Qt;$&&(te=!te),It(te),U.blending===na&&U.transparent===!1?zt(or):zt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let re=U.stencilWrite;o.setTest(re),re&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Gn(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ae(s.SAMPLE_ALPHA_TO_COVERAGE):ke(s.SAMPLE_ALPHA_TO_COVERAGE)}function It(U){P!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),P=U)}function di(U){U!==Jp?(ae(s.CULL_FACE),U!==F&&(U===mh?s.cullFace(s.BACK):U===jp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ke(s.CULL_FACE),F=U}function cn(U){U!==D&&(L&&s.lineWidth(U),D=U)}function Gn(U,$,te){U?(ae(s.POLYGON_OFFSET_FILL),(k!==$||O!==te)&&(k=$,O=te,a.getReversed()&&($=-$,te=-te),s.polygonOffset($,te))):ke(s.POLYGON_OFFSET_FILL)}function Qn(U){U?ae(s.SCISSOR_TEST):ke(s.SCISSOR_TEST)}function ei(U){U===void 0&&(U=s.TEXTURE0+I-1),Y!==U&&(s.activeTexture(U),Y=U)}function B(U,$,te){te===void 0&&(Y===null?te=s.TEXTURE0+I-1:te=Y);let re=X[te];re===void 0&&(re={type:void 0,texture:void 0},X[te]=re),(re.type!==U||re.texture!==$)&&(Y!==te&&(s.activeTexture(te),Y=te),s.bindTexture(U,$||be[U]),re.type=U,re.texture=$)}function ti(){let U=X[Y];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Pt(){try{s.compressedTexImage2D(...arguments)}catch(U){Oe("WebGLState:",U)}}function Lt(){try{s.compressedTexImage3D(...arguments)}catch(U){Oe("WebGLState:",U)}}function ue(){try{s.texSubImage2D(...arguments)}catch(U){Oe("WebGLState:",U)}}function $t(){try{s.texSubImage3D(...arguments)}catch(U){Oe("WebGLState:",U)}}function ze(){try{s.compressedTexSubImage2D(...arguments)}catch(U){Oe("WebGLState:",U)}}function Xe(){try{s.compressedTexSubImage3D(...arguments)}catch(U){Oe("WebGLState:",U)}}function C(){try{s.texStorage2D(...arguments)}catch(U){Oe("WebGLState:",U)}}function T(){try{s.texStorage3D(...arguments)}catch(U){Oe("WebGLState:",U)}}function H(){try{s.texImage2D(...arguments)}catch(U){Oe("WebGLState:",U)}}function ee(){try{s.texImage3D(...arguments)}catch(U){Oe("WebGLState:",U)}}function Q(U){return f[U]!==void 0?f[U]:s.getParameter(U)}function oe(U,$){f[U]!==$&&(s.pixelStorei(U,$),f[U]=$)}function he(U){Z.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Z.copy(U))}function J(U){se.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),se.copy(U))}function j(U,$){let te=c.get($);te===void 0&&(te=new WeakMap,c.set($,te));let re=te.get(U);re===void 0&&(re=s.getUniformBlockIndex($,U.name),s.uniformBlockBinding($,re,re),te.set(U,re))}function le(U,$,te){let pe=c.get($).get(U);l[pe]!==te&&(s.bindBufferBase(s.UNIFORM_BUFFER,pe,te),l[pe]=te)}function we(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},f={},Y=null,X={},h={},l={},d=new WeakMap,m=[],v=null,p=!1,g=null,y=null,w=null,S=null,b=null,_=null,x=null,M=new Me(0,0,0),R=0,E=!1,P=null,F=null,D=null,k=null,O=null,Z.set(0,0,s.canvas.width,s.canvas.height),se.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:ke,bindFramebuffer:At,getBoundFramebuffer:Pe,drawBuffers:st,useProgram:gt,setBlending:zt,setMaterial:jn,setFlipSided:It,setCullFace:di,setLineWidth:cn,setPolygonOffset:Gn,setScissorTest:Qn,activeTexture:ei,bindTexture:B,unbindTexture:ti,compressedTexImage2D:Pt,compressedTexImage3D:Lt,texImage2D:H,texImage3D:ee,pixelStorei:oe,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:le,texStorage2D:C,texStorage3D:T,texSubImage2D:ue,texSubImage3D:$t,compressedTexSubImage2D:ze,compressedTexSubImage3D:Xe,scissor:he,viewport:J,reset:we}}function LM(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,u=new WeakMap,f=new Set,h,d=new WeakMap,m=new Set,v=new FinalizationRegistry(C=>m.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return p?new OffscreenCanvas(C,T):Or("canvas")}function y(C,T,H){let ee=1,Q=Xe(C);if((Q.width>H||Q.height>H)&&(ee=H/Math.max(Q.width,Q.height)),ee<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let oe=Math.floor(ee*Q.width),he=Math.floor(ee*Q.height);h===void 0&&(h=g(oe,he));let J=T?g(oe,he):h;return J.width=oe,J.height=he,J.getContext("2d").drawImage(C,0,0,oe,he),Ce("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+oe+"x"+he+")."),J}else return"data"in C&&Ce("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function w(C){return C.type===yn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){s.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(C,T,H,ee,Q,oe=!1){if(C!==null){if(s[C]!==void 0)return s[C];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let he;ee&&(he=e.get("EXT_texture_norm16"),he||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===s.RED&&(H===s.FLOAT&&(J=s.R32F),H===s.HALF_FLOAT&&(J=s.R16F),H===s.UNSIGNED_BYTE&&(J=s.R8),H===s.UNSIGNED_SHORT&&he&&(J=he.R16_EXT),H===s.SHORT&&he&&(J=he.R16_SNORM_EXT)),T===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.R8UI),H===s.UNSIGNED_SHORT&&(J=s.R16UI),H===s.UNSIGNED_INT&&(J=s.R32UI),H===s.BYTE&&(J=s.R8I),H===s.SHORT&&(J=s.R16I),H===s.INT&&(J=s.R32I)),T===s.RG&&(H===s.FLOAT&&(J=s.RG32F),H===s.HALF_FLOAT&&(J=s.RG16F),H===s.UNSIGNED_BYTE&&(J=s.RG8),H===s.UNSIGNED_SHORT&&he&&(J=he.RG16_EXT),H===s.SHORT&&he&&(J=he.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.RG8UI),H===s.UNSIGNED_SHORT&&(J=s.RG16UI),H===s.UNSIGNED_INT&&(J=s.RG32UI),H===s.BYTE&&(J=s.RG8I),H===s.SHORT&&(J=s.RG16I),H===s.INT&&(J=s.RG32I)),T===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.RGB8UI),H===s.UNSIGNED_SHORT&&(J=s.RGB16UI),H===s.UNSIGNED_INT&&(J=s.RGB32UI),H===s.BYTE&&(J=s.RGB8I),H===s.SHORT&&(J=s.RGB16I),H===s.INT&&(J=s.RGB32I)),T===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),H===s.UNSIGNED_INT&&(J=s.RGBA32UI),H===s.BYTE&&(J=s.RGBA8I),H===s.SHORT&&(J=s.RGBA16I),H===s.INT&&(J=s.RGBA32I)),T===s.RGB&&(H===s.UNSIGNED_SHORT&&he&&(J=he.RGB16_EXT),H===s.SHORT&&he&&(J=he.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),T===s.RGBA){let j=oe?Oa:et.getTransfer(Q);H===s.FLOAT&&(J=s.RGBA32F),H===s.HALF_FLOAT&&(J=s.RGBA16F),H===s.UNSIGNED_BYTE&&(J=j===pt?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&he&&(J=he.RGBA16_EXT),H===s.SHORT&&he&&(J=he.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(C,T){let H;return C?T===null||T===Si||T===cr?H=s.DEPTH24_STENCIL8:T===yn?H=s.DEPTH32F_STENCIL8:T===sa&&(H=s.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Si||T===cr?H=s.DEPTH_COMPONENT24:T===yn?H=s.DEPTH_COMPONENT32F:T===sa&&(H=s.DEPTH_COMPONENT16),H}function M(C,T){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==Tt&&C.minFilter!==St?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){let T=new WeakRef(C);n.get(C).__ref=T,m.add(T),v.register(C,T,T)}function E(C){let T=n.get(C).__ref;T!==void 0&&(m.delete(T),v.unregister(T))}function P(C){D(C.target)}function F(C){k(C.target)}function D(C){C.removeEventListener("dispose",P),E(C),I(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&f.delete(C)}function k(C){C.removeEventListener("dispose",F),E(C),V(C)}function O(){for(let C of m){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?k(T):D(T))}m.clear(),f.clear()}function I(C){let T=n.get(C);if(T.__webglInit===void 0)return;let H=C.source,ee=d.get(H);if(ee){let Q=ee[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&L(C),Object.keys(ee).length===0&&d.delete(H)}n.remove(C)}function L(C){let T=n.get(C);s.deleteTexture(T.__webglTexture);let H=C.source,ee=d.get(H);delete ee[T.__cacheKey],a.memory.textures--}function V(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&D(H),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let oe=0;oe<T.__webglFramebuffer[Q].length;oe++)s.deleteFramebuffer(T.__webglFramebuffer[Q][oe]);else s.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)s.deleteFramebuffer(T.__webglFramebuffer[Q]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ee=C.textures;for(let Q=0,oe=ee.length;Q<oe;Q++){let he=n.get(ee[Q]);he.__webglTexture&&(s.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(ee[Q])}n.remove(C)}let G=0;function Y(){G=0}function X(){return G}function ie(C){G=C}function Se(){let C=G;return C>=i.maxTextures&&Ce("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,C}function Z(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function se(C,T){let H=n.get(C);if(C.isVideoTexture&&$t(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let ee=C.image;if(ee===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(H,C,T);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+T)}function ce(C,T){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){zt(H,C,T);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+T)}function be(C,T){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){zt(H,C,T);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+T)}function ae(C,T){let H=n.get(C);if(C.version>0&&H.__version!==C.version){jn(H,C,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+T)}let ke={[Gt]:s.REPEAT,[xn]:s.CLAMP_TO_EDGE,[Ms]:s.MIRRORED_REPEAT},At={[Tt]:s.NEAREST,[ia]:s.NEAREST_MIPMAP_NEAREST,[po]:s.NEAREST_MIPMAP_LINEAR,[St]:s.LINEAR,[ql]:s.LINEAR_MIPMAP_NEAREST,[Nn]:s.LINEAR_MIPMAP_LINEAR},Pe={[Em]:s.NEVER,[Fh]:s.ALWAYS,[Rm]:s.LESS,[Uh]:s.LEQUAL,[Cm]:s.EQUAL,[kh]:s.GEQUAL,[Im]:s.GREATER,[Pm]:s.NOTEQUAL};function st(C,T){let H=T.magFilter,ee=T.minFilter;if(T.type===yn&&T.format!==Ni&&T.format!==Gi&&e.has("OES_texture_float_linear")===!1&&((H!==Tt||ee!==Tt&&ee!==ia)&&si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Tt,ee=ee!==Tt&&ee!==St&&T.mipmaps.length>0?ia:Tt),s.texParameteri(C,s.TEXTURE_WRAP_S,ke[T.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,ke[T.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,ke[T.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,At[H]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,At[ee]),T.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Pe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Tt||T.minFilter!==po&&T.minFilter!==Nn||T.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function gt(C,T){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",P),R(T));let ee=T.source,Q=d.get(ee);Q===void 0&&(Q={},d.set(ee,Q));let oe=Z(T);if(oe!==C.__cacheKey){Q[oe]===void 0&&(Q[oe]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[oe].usedTimes++;let he=Q[C.__cacheKey];he!==void 0&&(Q[C.__cacheKey].usedTimes--,he.usedTimes===0&&L(T)),C.__cacheKey=oe,C.__webglTexture=Q[oe].texture}return H}function He(C,T,H){return Math.floor(Math.floor(C/H)/T)}function ln(C,T,H,ee){let oe=C.updateRanges;if(oe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,H,ee,T.data);else{oe.sort((we,U)=>we.start-U.start);let he=0;for(let we=1;we<oe.length;we++){let U=oe[he],$=oe[we],te=U.start+U.count,re=He($.start,T.width,4),pe=He(U.start,T.width,4);$.start<=te+1&&re===pe&&He($.start+$.count-1,T.width,4)===re?U.count=Math.max(U.count,$.start+$.count-U.start):(++he,oe[he]=$)}oe.length=he+1;let J=t.getParameter(s.UNPACK_ROW_LENGTH),j=t.getParameter(s.UNPACK_SKIP_PIXELS),le=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let we=0,U=oe.length;we<U;we++){let $=oe[we],te=Math.floor($.start/4),re=Math.ceil($.count/4),pe=te%T.width,ge=Math.floor(te/T.width),Be=re,ne=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(s.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(s.TEXTURE_2D,0,pe,ge,Be,ne,H,ee,T.data)}C.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,J),t.pixelStorei(s.UNPACK_SKIP_PIXELS,j),t.pixelStorei(s.UNPACK_SKIP_ROWS,le)}}function zt(C,T,H){let ee=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ee=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ee=s.TEXTURE_3D);let Q=gt(C,T),oe=T.source;t.bindTexture(ee,C.__webglTexture,s.TEXTURE0+H);let he=n.get(oe);if(oe.version!==he.__version||Q===!0){if(t.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ne=et.getPrimaries(et.workingColorSpace),Ze=T.colorSpace===ls?null:et.getPrimaries(T.colorSpace),Re=T.colorSpace===ls||ne===Ze?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let j=y(T.image,!1,i.maxTextureSize);j=ze(T,j);let le=r.convert(T.format,T.colorSpace),we=r.convert(T.type),U=_(T.internalFormat,le,we,T.normalized,T.colorSpace,T.isVideoTexture);st(ee,T);let $,te=T.mipmaps,re=T.isVideoTexture!==!0,pe=he.__version===void 0||Q===!0,ge=oe.dataReady,Be=M(T,j);if(T.isDepthTexture)U=x(T.format===Gi,T.type),pe&&(re?t.texStorage2D(s.TEXTURE_2D,1,U,j.width,j.height):t.texImage2D(s.TEXTURE_2D,0,U,j.width,j.height,0,le,we,null));else if(T.isDataTexture)if(te.length>0){re&&pe&&t.texStorage2D(s.TEXTURE_2D,Be,U,te[0].width,te[0].height);for(let ne=0,Ze=te.length;ne<Ze;ne++)$=te[ne],re?ge&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,$.width,$.height,le,we,$.data):t.texImage2D(s.TEXTURE_2D,ne,U,$.width,$.height,0,le,we,$.data);T.generateMipmaps=!1}else re?(pe&&t.texStorage2D(s.TEXTURE_2D,Be,U,j.width,j.height),ge&&ln(T,j,le,we)):t.texImage2D(s.TEXTURE_2D,0,U,j.width,j.height,0,le,we,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){re&&pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Be,U,te[0].width,te[0].height,j.depth);for(let ne=0,Ze=te.length;ne<Ze;ne++)if($=te[ne],T.format!==kn)if(le!==null)if(re){if(ge)if(T.layerUpdates.size>0){let Re=Kh($.width,$.height,T.format,T.type);for(let xe of T.layerUpdates){let Qe=$.data.subarray(xe*Re/$.data.BYTES_PER_ELEMENT,(xe+1)*Re/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,xe,$.width,$.height,1,le,Qe)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,$.width,$.height,j.depth,le,$.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ne,U,$.width,$.height,j.depth,0,$.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?ge&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,$.width,$.height,j.depth,le,we,$.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ne,U,$.width,$.height,j.depth,0,le,we,$.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{re&&pe&&t.texStorage2D(s.TEXTURE_2D,Be,U,te[0].width,te[0].height);for(let ne=0,Ze=te.length;ne<Ze;ne++)$=te[ne],T.format!==kn?le!==null?re?ge&&t.compressedTexSubImage2D(s.TEXTURE_2D,ne,0,0,$.width,$.height,le,$.data):t.compressedTexImage2D(s.TEXTURE_2D,ne,U,$.width,$.height,0,$.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?ge&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,$.width,$.height,le,we,$.data):t.texImage2D(s.TEXTURE_2D,ne,U,$.width,$.height,0,le,we,$.data)}else if(T.isDataArrayTexture)if(re){if(pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Be,U,j.width,j.height,j.depth),ge)if(T.layerUpdates.size>0){let ne=Kh(j.width,j.height,T.format,T.type);for(let Ze of T.layerUpdates){let Re=j.data.subarray(Ze*ne/j.data.BYTES_PER_ELEMENT,(Ze+1)*ne/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ze,j.width,j.height,1,le,we,Re)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,le,we,j.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,U,j.width,j.height,j.depth,0,le,we,j.data);else if(T.isData3DTexture)re?(pe&&t.texStorage3D(s.TEXTURE_3D,Be,U,j.width,j.height,j.depth),ge&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,le,we,j.data)):t.texImage3D(s.TEXTURE_3D,0,U,j.width,j.height,j.depth,0,le,we,j.data);else if(T.isFramebufferTexture){if(pe)if(re)t.texStorage2D(s.TEXTURE_2D,Be,U,j.width,j.height);else{let ne=j.width,Ze=j.height;for(let Re=0;Re<Be;Re++)t.texImage2D(s.TEXTURE_2D,Re,U,ne,Ze,0,le,we,null),ne>>=1,Ze>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ne=s.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ne){ne.appendChild(j),f.add(T),ne.onpaint=Qe=>{let Xt=Qe.changedElements;for(let pi of f)Xt.includes(pi.image)&&(pi.needsUpdate=!0)},ne.requestPaint();return}let Ze;try{Ze=ne.getElementImageDefaultSize(j)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;ne.requestPaint();return}let Re=Math.ceil(Ze.width),xe=Math.ceil(Ze.height);if(Re===0||xe===0)return;(pe||C.__width!==Re||C.__height!==xe)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Re,xe,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=Re,C.__height=xe),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,j,{width:Re,height:xe}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(te.length>0){if(re&&pe){let ne=Xe(te[0]);t.texStorage2D(s.TEXTURE_2D,Be,U,ne.width,ne.height)}for(let ne=0,Ze=te.length;ne<Ze;ne++)$=te[ne],re?ge&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,le,we,$):t.texImage2D(s.TEXTURE_2D,ne,U,le,we,$);T.generateMipmaps=!1}else if(re){if(pe){let ne=Xe(j);t.texStorage2D(s.TEXTURE_2D,Be,U,ne.width,ne.height)}ge&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,le,we,j)}else t.texImage2D(s.TEXTURE_2D,0,U,le,we,j);w(T)&&T.mipmapsAutoUpdate===!0&&S(ee),he.__version=oe.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function jn(C,T,H){if(T.image.length!==6)return;let ee=gt(C,T),Q=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+H);let oe=n.get(Q);if(Q.version!==oe.__version||ee===!0){t.activeTexture(s.TEXTURE0+H);let he=et.getPrimaries(et.workingColorSpace),J=T.colorSpace===ls?null:et.getPrimaries(T.colorSpace),j=T.colorSpace===ls||he===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let le=T.isCompressedTexture||T.image[0].isCompressedTexture,we=T.image[0]&&T.image[0].isDataTexture,U=[];for(let xe=0;xe<6;xe++)!le&&!we?U[xe]=y(T.image[xe],!0,i.maxCubemapSize):U[xe]=we?T.image[xe].image:T.image[xe],U[xe]=ze(T,U[xe]);let $=U[0],te=r.convert(T.format,T.colorSpace),re=r.convert(T.type),pe=_(T.internalFormat,te,re,T.normalized,T.colorSpace),ge=T.isVideoTexture!==!0,Be=oe.__version===void 0||ee===!0,ne=Q.dataReady,Ze=M(T,$);st(s.TEXTURE_CUBE_MAP,T);let Re;if(T.isDepthTexture){if(pe=x(T.format===Gi,T.type),Be)if(ge)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,pe,$.width,$.height);else for(let xe=0;xe<6;xe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pe,$.width,$.height,0,te,re,null)}else if(le){ge&&Be&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ze,pe,$.width,$.height);for(let xe=0;xe<6;xe++){Re=U[xe].mipmaps;for(let Qe=0;Qe<Re.length;Qe++){let Xt=Re[Qe];T.format!==kn?te!==null?ge?ne&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe,0,0,Xt.width,Xt.height,te,Xt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe,pe,Xt.width,Xt.height,0,Xt.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe,0,0,Xt.width,Xt.height,te,re,Xt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe,pe,Xt.width,Xt.height,0,te,re,Xt.data)}}}else{if(Re=T.mipmaps,ge&&Be){Re.length>0&&Ze++;let xe=Xe(U[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ze,pe,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(we){ge?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,U[xe].width,U[xe].height,te,re,U[xe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pe,U[xe].width,U[xe].height,0,te,re,U[xe].data);for(let Qe=0;Qe<Re.length;Qe++){let pi=Re[Qe].image[xe].image;ge?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe+1,0,0,pi.width,pi.height,te,re,pi.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe+1,pe,pi.width,pi.height,0,te,re,pi.data)}}else{ge?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,te,re,U[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pe,te,re,U[xe]);for(let Qe=0;Qe<Re.length;Qe++){let Xt=Re[Qe];ge?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe+1,0,0,te,re,Xt.image[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe+1,pe,te,re,Xt.image[xe])}}}w(T)&&T.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),oe.__version=Q.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function It(C,T,H,ee,Q,oe){let he=r.convert(H.format,H.colorSpace),J=r.convert(H.type),j=_(H.internalFormat,he,J,H.normalized,H.colorSpace),le=n.get(T),we=n.get(H);if(we.__renderTarget=T,!le.__hasExternalTextures){let U=Math.max(1,T.width>>oe),$=Math.max(1,T.height>>oe);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,oe,j,U,$,T.depth,0,he,J,null):t.texImage2D(Q,oe,j,U,$,0,he,J,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),ue(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,Q,we.__webglTexture,0,Lt(T)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ee,Q,we.__webglTexture,oe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function di(C,T,H){if(s.bindRenderbuffer(s.RENDERBUFFER,C),T.depthBuffer){let ee=T.depthTexture,Q=ee&&ee.isDepthTexture?ee.type:null,oe=x(T.stencilBuffer,Q),he=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ue(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Lt(T),oe,T.width,T.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt(T),oe,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,oe,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,C)}else{let ee=T.textures;for(let Q=0;Q<ee.length;Q++){let oe=ee[Q],he=r.convert(oe.format,oe.colorSpace),J=r.convert(oe.type),j=_(oe.internalFormat,he,J,oe.normalized,oe.colorSpace);ue(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Lt(T),j,T.width,T.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt(T),j,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,j,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function cn(C,T,H){let ee=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(T.depthTexture);Q.__renderTarget=T;let oe=ee?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||oe.width!==T.width||oe.height!==T.height)&&(oe.width=T.width,oe.height=T.height,T.depthTexture.needsUpdate=!0),ee?ae(T.depthTexture,0):se(T.depthTexture,0);let he=Q.__webglTexture,J=Lt(T),j=ee?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,le=T.depthTexture.format===Gi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ni)ue(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,j,he,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,le,j,he,0);else if(T.depthTexture.format===Gi)ue(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,j,he,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,le,j,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Gn(C){let T=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let ee=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ee){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ee.removeEventListener("dispose",Q)};ee.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=ee}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let ee=0;ee<6;ee++)cn(T.__webglFramebuffer[ee],C,ee);else C.texture.mipmaps.length>0?cn(T.__webglFramebuffer[0],C,0):cn(T.__webglFramebuffer,C,0);else if(H){T.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ee]),T.__webglDepthbuffer[ee]===void 0)T.__webglDepthbuffer[ee]=s.createRenderbuffer(),di(T.__webglDepthbuffer[ee],C,!1);else{let Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=T.__webglDepthbuffer[ee];s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,oe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),di(T.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,oe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Qn(C,T,H){let ee=n.get(C);T!==void 0&&It(ee.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Gn(C)}function ei(C){let T=C.texture,H=n.get(C),ee=n.get(T);C.addEventListener("dispose",F),R(C);let Q=C.textures,oe=C.isWebGLCubeRenderTarget===!0,he=Q.length>1;if(he||(ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture()),ee.__version=T.version,a.memory.textures++),oe){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let j=0;j<T.mipmaps.length;j++)H.__webglFramebuffer[J][j]=s.createFramebuffer()}else H.__webglFramebuffer[J]=s.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)H.__webglFramebuffer[J]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(he)for(let J=0,j=Q.length;J<j;J++){let le=n.get(Q[J]);le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&ue(C)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let j=Q[J];H.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let le=r.convert(j.format,j.colorSpace),we=r.convert(j.type),U=_(j.internalFormat,le,we,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),$=Lt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,U,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,H.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),di(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(oe){t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture),st(s.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)It(H.__webglFramebuffer[J][j],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else It(H.__webglFramebuffer[J],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(T)?S(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(he){for(let J=0,j=Q.length;J<j;J++){let le=Q[J],we=n.get(le),U=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(U=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(U,we.__webglTexture),st(U,le),It(H.__webglFramebuffer,C,le,s.COLOR_ATTACHMENT0+J,U,0),w(le)&&S(U)}t.unbindTexture()}else{let J=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(J,ee.__webglTexture),st(J,T),T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)It(H.__webglFramebuffer[j],C,T,s.COLOR_ATTACHMENT0,J,j);else It(H.__webglFramebuffer,C,T,s.COLOR_ATTACHMENT0,J,0);w(T)?S(J):T.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Gn(C)}function B(C){let T=C.textures;for(let H=0,ee=T.length;H<ee;H++){let Q=T[H];if(w(Q)&&Q.mipmapsAutoUpdate===!0){let oe=b(C),he=n.get(Q).__webglTexture;t.bindTexture(oe,he),S(oe),t.unbindTexture()}}}let ti=[];function Pt(C){if(C.samples>0){if(ue(C)===!1){let T=C.textures,H=C.width,ee=C.height,Q=s.COLOR_BUFFER_BIT,oe=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=n.get(C),J=T.length>1;if(J)for(let le=0;le<T.length;le++)t.bindFramebuffer(s.FRAMEBUFFER,he.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,he.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let le=0;le<T.length;le++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,he.__webglColorRenderbuffer[le]);let we=n.get(T[le]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,we,0)}s.blitFramebuffer(0,0,H,ee,0,0,H,ee,Q,s.NEAREST),l===!0&&(ti.length=0,ti.push(s.COLOR_ATTACHMENT0+le),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ti.push(oe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ti))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let le=0;le<T.length;le++){t.bindFramebuffer(s.FRAMEBUFFER,he.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,he.__webglColorRenderbuffer[le]);let we=n.get(T[le]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,he.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,we,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Lt(C){return Math.min(i.maxSamples,C.samples)}function ue(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function $t(C){let T=a.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function ze(C,T){let H=C.colorSpace,ee=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Tn&&H!==ls&&(et.getTransfer(H)===pt?(ee!==kn||Q!==Un)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",H)),T}function Xe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Se,this.resetTextureUnits=Y,this.getTextureUnits=X,this.setTextureUnits=ie,this.setTexture2D=se,this.setTexture2DArray=ce,this.setTexture3D=be,this.setTextureCube=ae,this.rebindTextures=Qn,this.setupRenderTarget=ei,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Gn,this.setupFrameBufferTexture=It,this.useMultisampledRTT=ue,this.dispose=O}function DM(s,e){function t(n,i=ls){let r,a=et.getTransfer(i);if(n===Un)return s.UNSIGNED_BYTE;if(n===Kl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Zl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ch)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ih)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Eh)return s.BYTE;if(n===Rh)return s.SHORT;if(n===sa)return s.UNSIGNED_SHORT;if(n===Yl)return s.INT;if(n===Si)return s.UNSIGNED_INT;if(n===yn)return s.FLOAT;if(n===Xn)return s.HALF_FLOAT;if(n===Ph)return s.ALPHA;if(n===Lh)return s.RGB;if(n===kn)return s.RGBA;if(n===Ni)return s.DEPTH_COMPONENT;if(n===Gi)return s.DEPTH_STENCIL;if(n===$l)return s.RED;if(n===Jl)return s.RED_INTEGER;if(n===Vi)return s.RG;if(n===jl)return s.RG_INTEGER;if(n===Ql)return s.RGBA_INTEGER;if(n===mo||n===go||n===xo||n===vo)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ec||n===tc||n===nc||n===ic)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sc||n===rc||n===ac||n===oc||n===lc||n===yo||n===cc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sc||n===rc)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ac)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oc)return r.COMPRESSED_R11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===yo)return r.COMPRESSED_RG11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uc||n===hc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===vc||n===yc||n===_c||n===Mc||n===Sc||n===bc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_c)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wc||n===Tc||n===Ac)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wc)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ec||n===Rc||n===_o||n===Cc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var NM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,UM=`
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

}`,uf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ja(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yt({vertexShader:NM,fragmentShader:UM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new Qa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hf=class extends Mi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,m=null,v=typeof XRWebGLBinding<"u",p=new uf,g={},y=t.getContextAttributes(),w=null,S=null,b=[],_=[],x=new Ve,M=null,R=null,E=new jt;E.viewport=new at;let P=new jt;P.viewport=new at;let F=[E,P],D=new Vl,k=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let se=b[Z];return se===void 0&&(se=new Hr,b[Z]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Z){let se=b[Z];return se===void 0&&(se=new Hr,b[Z]=se),se.getGripSpace()},this.getHand=function(Z){let se=b[Z];return se===void 0&&(se=new Hr,b[Z]=se),se.getHandSpace()};function I(Z){let se=_.indexOf(Z.inputSource);if(se===-1)return;let ce=b[se];ce!==void 0&&(ce.update(Z.inputSource,Z.frame,c||a),ce.dispatchEvent({type:Z.type,data:Z.inputSource}))}function L(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",V);for(let Z=0;Z<b.length;Z++){let se=_[Z];se!==null&&(_[Z]=null,b[Z].disconnect(se))}k=null,O=null,p.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(w),d=null,h=null,f=null,i=null,S=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),R!==null){let Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(w=e.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",L),i.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,be=null,ae=null;y.depth&&(ae=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=y.stencil?Gi:Ni,be=y.stencil?cr:Si);let ke={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(ke),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Wn(h.textureWidth,h.textureHeight,{format:kn,type:Un,depthTexture:new es(h.textureWidth,h.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ce={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,ce),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Wn(d.framebufferWidth,d.framebufferHeight,{format:kn,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Se.setContext(i),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function V(Z){for(let se=0;se<Z.removed.length;se++){let ce=Z.removed[se],be=_.indexOf(ce);be>=0&&(_[be]=null,b[be].disconnect(ce))}for(let se=0;se<Z.added.length;se++){let ce=Z.added[se],be=_.indexOf(ce);if(be===-1){for(let ke=0;ke<b.length;ke++)if(ke>=_.length){_.push(ce),be=ke;break}else if(_[ke]===null){_[ke]=ce,be=ke;break}if(be===-1)break}let ae=b[be];ae&&ae.connect(ce)}}function G(Z,se){se===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(se.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let se=Z.near,ce=Z.far;p.texture!==null&&(p.depthNear>0&&(se=p.depthNear),p.depthFar>0&&(ce=p.depthFar)),D.near=P.near=E.near=se,D.far=P.far=E.far=ce,(k!==D.near||O!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,O=D.far),D.layers.mask=Z.layers.mask|6,E.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let be=Z.parent,ae=D.cameras;G(D,be);for(let ke=0;ke<ae.length;ke++)G(ae[ke],be);D.projectionMatrix.copy(E.projectionMatrix),D.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),Y(Z,D,be)};function Y(Z,se,ce){ce===null?Z.matrix.copy(se.matrixWorld):(Z.matrix.copy(ce.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(se.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Zs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(Z){return g[Z]};let X=null;function ie(Z,se){if(u=se.getViewerPose(c||a),m=se,u!==null){let ce=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let be=!1;ce.length!==D.cameras.length&&(D.cameras.length=0,be=!0);for(let Pe=0;Pe<ce.length;Pe++){let st=ce[Pe],gt=null;if(d!==null)gt=d.getViewport(st);else{let ln=f.getViewSubImage(h,st);gt=ln.viewport,Pe===0&&(e.setRenderTargetTextures(S,ln.colorTexture,ln.depthStencilTexture),e.setRenderTarget(S))}let He=F[Pe];He===void 0&&(He=new jt,He.layers.enable(Pe),He.viewport=new at,F[Pe]=He),He.matrix.fromArray(st.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(st.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(gt.x,gt.y,gt.width,gt.height),Pe===0&&(D.matrix.copy(He.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),be===!0&&D.cameras.push(He)}let ae=i.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Pe=f.getDepthInformation(ce[0]);Pe&&Pe.isValid&&Pe.texture&&p.init(Pe,i.renderState)}if(ae&&ae.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let Pe=0;Pe<ce.length;Pe++){let st=ce[Pe].camera;if(st){let gt=g[st];gt||(gt=new Ja,g[st]=gt);let He=f.getCameraImage(st);gt.sourceTexture=He}}}}for(let ce=0;ce<b.length;ce++){let be=_[ce],ae=b[ce];be!==null&&ae!==void 0&&ae.update(be,se,c||a)}X&&X(Z,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),m=null}let Se=new ag;Se.setAnimationLoop(ie),this.setAnimationLoop=function(Z){X=Z},this.dispose=function(){}}},kM=new De,gg=new We;gg.set(-1,0,0,0,1,0,0,0,1);function FM(s,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Xh(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,y,w,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),h(p,g),g.isMeshPhysicalMaterial&&d(p,g,S)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,y,w):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Qt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Qt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=e.get(g),w=y.envMap,S=y.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(kM.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(gg),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=w*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let y=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function OM(s,e,t,n){let i={},r={};function a(y,w){let S=w.program;n.uniformBlockBinding(y,S,i[y.id])}function o(y,w){let S=i[y.id];S===void 0&&(m(y),S=l(y),i[y.id]=S,y.addEventListener("dispose",p));let b=w.program;n.updateUBOMapping(y,b);let _=e.render.frame;r[y.id]!==_&&(c(y),r[y.id]=_)}function l(y){let w=s.createBuffer(),S=y.__size,b=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,S,b),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(y){let w=i[y.id],S=y.uniforms,b=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let _=0,x=S.length;_<x;_++){let M=S[_];if(Array.isArray(M))for(let R=0,E=M.length;R<E;R++)u(M[R],_,R,b);else u(M,_,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(y,w,S,b){if(h(y,w,S,b)===!0){let _=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let R=0;R<x.length;R++){let E=x[R],P=v(E,!0);f(E,y.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,_,y.__data)}}function f(y,w,S){typeof y=="number"||typeof y=="boolean"?w[S]=y:y.isMatrix3?(w[S]=y.elements[0],w[S+1]=y.elements[1],w[S+2]=y.elements[2],w[S+3]=0,w[S+4]=y.elements[3],w[S+5]=y.elements[4],w[S+6]=y.elements[5],w[S+7]=0,w[S+8]=y.elements[6],w[S+9]=y.elements[7],w[S+10]=y.elements[8],w[S+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-S),S):y.toArray(w,S)}function h(y,w,S,b){let _=y.value,x=w+"_"+S;if(Array.isArray(_)){b[x]===void 0&&(b[x]=[]);let M=b[x],R=!1;for(let E=0;E<_.length;E++)d(_[E],M,E)===!0&&(R=!0);return R}return d(_,b,x)}function d(y,w,S){if(w[S]===void 0)return typeof y=="number"||typeof y=="boolean"?w[S]=y:ArrayBuffer.isView(y)?w[S]=y.slice():w[S]=y.clone(),!0;{let b=w[S];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return w[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function m(y){let w=y.uniforms,S=0,b=16;for(let x=0,M=w.length;x<M;x++){let R=Array.isArray(w[x])?w[x]:[w[x]];for(let E=0,P=R.length;E<P;E++){let F=R[E],D=Array.isArray(F.value)?F.value:[F.value],k=Array.isArray(w[x])||Array.isArray(F.value),O=S;for(let L=0,V=D.length;L<V;L++){let G=D[L],Y=v(G,k),X=S%b,ie=X%Y.boundary,Se=X+ie;S+=ie,Se!==0&&b-Se<Y.storage&&(S+=b-Se),L===0&&(O=S),S+=Y.storage}let I=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new I((S-O)/Float32Array.BYTES_PER_ELEMENT),F.__offset=O}}let _=S%b;return _>0&&(S+=b-_),y.__size=S,y.__cache={},this}function v(y,w){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(y){let w=y.target;w.removeEventListener("dispose",p),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:a,update:o,dispose:g}}var zM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function BM(){return Wi===null&&(Wi=new ai(zM,16,16,Vi,Xn),Wi.name="DFG_LUT",Wi.minFilter=St,Wi.magFilter=St,Wi.wrapS=xn,Wi.wrapT=xn,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var Bc=class{constructor(e={}){let{canvas:t=Lm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Un}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=d,p=new Set([Ql,jl,Jl]),g=new Set([Un,Si,sa,cr,Kl,Zl]),y=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,_=null,x=[],M=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,F=null,D=null,k=null,O=null;this._outputColorSpace=_t;let I=0,L=0,V=null,G=-1,Y=null,X=new at,ie=new at,Se=null,Z=new Me(0),se=0,ce=t.width,be=t.height,ae=1,ke=null,At=null,Pe=new at(0,0,ce,be),st=new at(0,0,ce,be),gt=!1,He=new Ui,ln=new Cl,zt=!1,jn=!1,It=new De,di=new N,cn=new at,Gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qn=!1;function ei(){return V===null?ae:1}let B=n;function ti(A,z){return t.getContext(A,z)}let Pt,Lt,ue,$t,ze,Xe,C,T,H,ee,Q,oe,he,J,j,le,we,U,$,te,re,pe,ge;try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",xe,!1),B===null){let z="webgl2";if(B=ti(z,A),B===null)throw ti(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(A){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Oe("WebGLRenderer: "+A.message),A}function Be(){Pt=new J_(B),Pt.init(),re=new DM(B,Pt),Lt=new B_(B,Pt,e,re),ue=new PM(B,Pt),Lt.reversedDepthBuffer&&h&&ue.buffers.depth.setReversed(!0),D=B.createFramebuffer(),k=B.createFramebuffer(),O=B.createFramebuffer(),$t=new e1(B),ze=new xM,Xe=new LM(B,Pt,ue,ze,Lt,re,$t),C=new $_(E),T=new Qx(B),pe=new O_(B,T),H=new j_(B,T,$t,pe),ee=new n1(B,H,T,pe,$t),U=new t1(B,Lt,Xe),j=new G_(ze),Q=new gM(E,C,Pt,Lt,pe,j),oe=new FM(E,ze),he=new yM,J=new TM(Pt),we=new F_(E,C,ue,ee,m,l),le=new IM(E,ee,Lt),ge=new OM(B,$t,Lt,ue),$=new z_(B,Pt,$t),te=new Q_(B,Pt,$t),$t.programs=Q.programs,E.capabilities=Lt,E.extensions=Pt,E.properties=ze,E.renderLists=he,E.shadowMap=le,E.state=ue,E.info=$t}v!==Un&&(R=new s1(v,t.width,t.height,o,i,r));let ne=new hf(E,B);this.xr=ne,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=Pt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Pt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(A){A===void 0||A===ae||(ae=A,this.setSize(ce,be,!1))},this.getSize=function(A){return A.set(ce,be)},this.setSize=function(A,z,K=!0){if(ne.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=A,be=z,t.width=Math.floor(A*ae),t.height=Math.floor(z*ae),K===!0&&(t.style.width=A+"px",t.style.height=z+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(ce*ae,be*ae).floor()},this.setDrawingBufferSize=function(A,z,K){ce=A,be=z,ae=K,t.width=Math.floor(A*K),t.height=Math.floor(z*K),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(v===Un){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){Ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(X)},this.getViewport=function(A){return A.copy(Pe)},this.setViewport=function(A,z,K,W){A.isVector4?Pe.set(A.x,A.y,A.z,A.w):Pe.set(A,z,K,W),ue.viewport(X.copy(Pe).multiplyScalar(ei()).round())},this.getScissor=function(A){return A.copy(st)},this.setScissor=function(A,z,K,W){A.isVector4?st.set(A.x,A.y,A.z,A.w):st.set(A,z,K,W),ue.scissor(ie.copy(st).multiplyScalar(ei()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(A){ue.setScissorTest(gt=A)},this.setOpaqueSort=function(A){ke=A},this.setTransparentSort=function(A){At=A},this.getClearColor=function(A){return A.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,K=!0){let W=0;if(A){let q=!1;if(V!==null){let fe=V.texture.format;q=p.has(fe)}if(q){let fe=V.texture.type,Te=g.has(fe),de=we.getClearColor(),ye=we.getClearAlpha(),Le=de.r,Ge=de.g,rt=de.b;Te?(y[0]=Le,y[1]=Ge,y[2]=rt,y[3]=ye,B.clearBufferuiv(B.COLOR,0,y)):(w[0]=Le,w[1]=Ge,w[2]=rt,w[3]=ye,B.clearBufferiv(B.COLOR,0,w))}else W|=B.COLOR_BUFFER_BIT}z&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),R!==null&&R.dispose(),we.dispose(),he.dispose(),J.dispose(),Xe.dispose(),ze.dispose(),C.dispose(),ee.dispose(),H.dispose(),pe.dispose(),ge.dispose(),Q.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",qd),ne.removeEventListener("sessionend",Yd),Fs.stop()};function Ze(A){A.preventDefault(),za("WebGLRenderer: Context Lost."),P=!0}function Re(){za("WebGLRenderer: Context Restored."),P=!1;let A=$t.autoReset,z=le.enabled,K=le.autoUpdate,W=le.needsUpdate,q=le.type;Be(),$t.autoReset=A,le.enabled=z,le.autoUpdate=K,le.needsUpdate=W,le.type=q}function xe(A){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Qe(A){let z=A.target;z.removeEventListener("dispose",Qe),Xt(z)}function Xt(A){pi(A),ze.remove(A)}function pi(A){let z=ze.get(A).programs;z!==void 0&&(z.forEach(function(K){Q.releaseProgram(K)}),(A.isShaderMaterial||A.isNodeMaterial)&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,K,W,q,fe){z===null&&(z=Gn);let Te=q.isMesh&&q.matrixWorld.determinantAffine()<0,de=B0(A,z,K,W,q);ue.setMaterial(W,Te);let ye=K.index,Le=1;if(W.wireframe===!0){if(ye=H.getWireframeAttribute(K),ye===void 0)return;Le=2}let Ge=K.drawRange,rt=K.attributes.position,Ee=Ge.start*Le,nt=(Ge.start+Ge.count)*Le;fe!==null&&(Ee=Math.max(Ee,fe.start*Le),nt=Math.min(nt,(fe.start+fe.count)*Le)),ye!==null?(Ee=Math.max(Ee,0),nt=Math.min(nt,ye.count)):rt!=null&&(Ee=Math.max(Ee,0),nt=Math.min(nt,rt.count));let Bt=nt-Ee;if(Bt<0||Bt===1/0)return;pe.setup(q,W,de,K,ye);let wt,yt=$;if(ye!==null&&(wt=T.get(ye),yt=te,yt.setIndex(wt)),q.isMesh)W.wireframe===!0?(ue.setLineWidth(W.wireframeLinewidth*ei()),yt.setMode(B.LINES)):yt.setMode(B.TRIANGLES);else if(q.isLine){let dn=W.linewidth;dn===void 0&&(dn=1),ue.setLineWidth(dn*ei()),q.isLineSegments?yt.setMode(B.LINES):q.isLineLoop?yt.setMode(B.LINE_LOOP):yt.setMode(B.LINE_STRIP)}else q.isPoints?yt.setMode(B.POINTS):q.isSprite&&yt.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))yt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let dn=q._multiDrawStarts,Ae=q._multiDrawCounts,bn=q._multiDrawCount,ft=ye?T.get(ye).bytesPerElement:1,Os=ze.get(W).currentProgram.getUniforms();for(let pn=0;pn<bn;pn++)Os.setValue(B,"_gl_DrawID",pn),yt.render(dn[pn]/ft,Ae[pn])}else if(q.isInstancedMesh)yt.renderInstances(Ee,Bt,q.count);else if(K.isInstancedBufferGeometry){let dn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ae=Math.min(K.instanceCount,dn);yt.renderInstances(Ee,Bt,Ae)}else yt.render(Ee,Bt)};function Xd(A,z,K,W){F!==null&&A.isNodeMaterial&&F.setObject(W,A),zt===!0&&j.setState(A,K,!1),A.transparent===!0&&A.side===bt&&A.forceSinglePass===!1?(A.side=Qt,A.needsUpdate=!0,wa(A,z,W),A.side=zi,A.needsUpdate=!0,wa(A,z,W),A.side=bt):wa(A,z,W)}this.compile=function(A,z,K=null){K===null&&(K=A),F!==null&&F.renderStart(A,z,K),_=J.get(K),_.init(z),M.push(_),K.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),A!==K&&A.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),_.setupLights(),F!==null&&F.updateLights(_.state.lightsArray),jn=this.localClippingEnabled,zt=j.init(this.clippingPlanes,jn),zt===!0&&j.setGlobalState(this.clippingPlanes,z),F!==null&&le.render(_.state.shadowsArray,K,z);let W=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let fe=q.material;if(fe)if(Array.isArray(fe))for(let Te=0;Te<fe.length;Te++){let de=fe[Te];Xd(de,K,z,q),W.add(de)}else Xd(fe,K,z,q),W.add(fe)}),_=M.pop(),F!==null&&F.renderEnd(),W},this.compileAsync=function(A,z,K=null){let W=this.compile(A,z,K);return new Promise(q=>{function fe(){if(W.forEach(function(Te){let ye=ze.get(Te).currentProgram;(ye===void 0||ye.isReady())&&W.delete(Te)}),W.size===0){q(A);return}setTimeout(fe,10)}Pt.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Ru=null;function O0(A){Ru&&Ru(A)}function qd(){Fs.stop()}function Yd(){Fs.start()}let Fs=new ag;Fs.setAnimationLoop(O0),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(A){Ru=A,ne.setAnimationLoop(A),A===null?Fs.stop():Fs.start()},ne.addEventListener("sessionstart",qd),ne.addEventListener("sessionend",Yd),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(A,z);let K=ne.enabled===!0&&ne.isPresenting===!0,W=R!==null&&(V===null||K)&&R.begin(E,V);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(z),z=ne.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,z,V),_=J.get(A,M.length),_.init(z),_.state.textureUnits=Xe.getTextureUnits(),M.push(_),It.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ln.setFromArrayCamera(z):He.setFromProjectionMatrix(It,ii,z.reversedDepth),jn=this.localClippingEnabled,zt=j.init(this.clippingPlanes,jn),b=he.get(A,x.length),b.init(),x.push(b),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Te=E.xr.getDepthSensingMesh();Te!==null&&Cu(Te,z,-1/0,E.sortObjects)}Cu(A,z,0,E.sortObjects),b.finish(),F!==null&&F.updateLights(_.state.lightsArray),E.sortObjects===!0&&b.sort(ke,At),Qn=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Qn&&we.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),zt===!0&&j.beginShadows();let q=_.state.shadowsArray;if(le.render(q,A,z),zt===!0&&j.endShadows(),(W&&R.hasRenderPass())===!1){let Te=b.opaque,de=b.transmissive;if(_.setupLights(),z.isArrayCamera){let ye=z.cameras;if(de.length>0)for(let Le=0,Ge=ye.length;Le<Ge;Le++){let rt=ye[Le];Zd(Te,de,A,rt)}Qn&&we.render(A);for(let Le=0,Ge=ye.length;Le<Ge;Le++){let rt=ye[Le];Kd(b,A,rt,rt.viewport)}}else de.length>0&&Zd(Te,de,A,z),Qn&&we.render(A),Kd(b,A,z)}V!==null&&L===0&&(Xe.updateMultisampleRenderTarget(V),Xe.updateRenderTargetMipmap(V)),W&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,z),pe.resetDefaultState(),G=-1,Y=null,M.pop(),M.length>0?(_=M[M.length-1],Xe.setTextureUnits(_.state.textureUnits),zt===!0&&j.setGlobalState(E.clippingPlanes,_.state.camera)):_=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,F!==null&&F.renderEnd()};function Cu(A,z,K,W){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)_.pushLight(A),A.castShadow&&_.pushShadow(A);else if(A.isSprite){let Te=z.isArrayCamera?ln:He;if(!A.frustumCulled||A.intersectsFrustum(Te)){W&&cn.setFromMatrixPosition(A.matrixWorld).applyMatrix4(It);let de=ee.update(A),ye=A.material;ye.visible&&b.push(A,de,ye,K,cn.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){let Te=z.isArrayCamera?ln:He;if(!A.frustumCulled||A.intersectsFrustum(Te)){let de=ee.update(A),ye=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),cn.copy(A.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),cn.copy(de.boundingSphere.center)),cn.applyMatrix4(A.matrixWorld).applyMatrix4(It)),Array.isArray(ye)){let Le=de.groups;for(let Ge=0,rt=Le.length;Ge<rt;Ge++){let Ee=Le[Ge],nt=ye[Ee.materialIndex];nt&&nt.visible&&b.push(A,de,nt,K,cn.z,Ee,z)}}else ye.visible&&b.push(A,de,ye,K,cn.z,null,z)}}}let fe=A.children;for(let Te=0,de=fe.length;Te<de;Te++)Cu(fe[Te],z,K,W)}function Kd(A,z,K,W){let{opaque:q,transmissive:fe,transparent:Te}=A;_.setupLightsView(K),zt===!0&&j.setGlobalState(E.clippingPlanes,K),W&&ue.viewport(X.copy(W)),q.length>0&&Bo(q,z,K),fe.length>0&&Bo(fe,z,K),Te.length>0&&Bo(Te,z,K),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Zd(A,z,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[W.id]===void 0){let Ee=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[W.id]=new Wn(1,1,{generateMipmaps:!0,type:Ee?Xn:Un,minFilter:Nn,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let fe=_.state.transmissionRenderTarget[W.id],Te=W.viewport||X;fe.setSize(Te.z*E.transmissionResolutionScale,Te.w*E.transmissionResolutionScale);let de=E.getRenderTarget(),ye=E.getActiveCubeFace(),Le=E.getActiveMipmapLevel();E.setRenderTarget(fe),E.getClearColor(Z),se=E.getClearAlpha(),se<1&&E.setClearColor(16777215,.5),E.clear(),Qn&&we.render(K);let Ge=E.toneMapping;E.toneMapping=Bi;let rt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),_.setupLightsView(W),zt===!0&&j.setGlobalState(E.clippingPlanes,W),Bo(A,K,W),Xe.updateMultisampleRenderTarget(fe),Xe.updateRenderTargetMipmap(fe),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let nt=0,Bt=z.length;nt<Bt;nt++){let wt=z[nt],{object:yt,geometry:dn,material:Ae,group:bn}=wt;if(Ae.side===bt&&yt.layers.test(W.layers)){let ft=Ae.side;Ae.side=Qt,Ae.needsUpdate=!0,$d(yt,K,W,dn,Ae,bn),Ae.side=ft,Ae.needsUpdate=!0,Ee=!0}}Ee===!0&&(Xe.updateMultisampleRenderTarget(fe),Xe.updateRenderTargetMipmap(fe))}E.setRenderTarget(de,ye,Le),E.setClearColor(Z,se),rt!==void 0&&(W.viewport=rt),E.toneMapping=Ge}function Bo(A,z,K){let W=z.isScene===!0?z.overrideMaterial:null;for(let q=0,fe=A.length;q<fe;q++){let Te=A[q],{object:de,geometry:ye,group:Le}=Te,Ge=Te.material;Ge.allowOverride===!0&&W!==null&&(Ge=W),de.layers.test(K.layers)&&$d(de,z,K,ye,Ge,Le)}}function $d(A,z,K,W,q,fe){F!==null&&q.isNodeMaterial&&F.setObject(A,q),A.onBeforeRender(E,z,K,W,q,fe),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(E,z,K,W,A,fe),q.transparent===!0&&q.side===bt&&q.forceSinglePass===!1?(q.side=Qt,q.needsUpdate=!0,E.renderBufferDirect(K,z,W,q,A,fe),q.side=zi,q.needsUpdate=!0,E.renderBufferDirect(K,z,W,q,A,fe),q.side=bt):E.renderBufferDirect(K,z,W,q,A,fe),A.onAfterRender(E,z,K,W,q,fe)}function Jd(A){let z=0;for(let K of A)K.texture!==null&&z++;return z}function wa(A,z,K){z.isScene!==!0&&(z=Gn);let W=ze.get(A),q=_.state.lights,fe=_.state.shadowsArray,Te=q.state.version,de=Q.getParameters(A,q.state,fe,z,K,_.state.lightProbeGridArray),ye=Q.getProgramCacheKey(de),Le=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let Ge=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=C.get(A.envMap||W.environment,Ge),W.envMapRotation=W.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Le===void 0&&(A.addEventListener("dispose",Qe),Le=new Map,W.programs=Le,W.programVariants=new Map);let rt=Le.get(ye);if(rt!==void 0){if(W.currentProgram===rt&&W.lightsStateVersion===Te)return Qd(A,de),rt}else de.uniforms=Q.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,K,de),A.onBeforeCompile(de,E),rt=Q.acquireProgram(de,ye),Le.set(ye,rt),W.uniforms=de.uniforms;let Ee=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ee.clippingPlanes=j.uniform),Qd(A,de),W.needsLights=V0(A),W.lightsStateVersion=Te,W.needsLights&&(Ee.ambientLightColor.value=q.state.ambient,Ee.sunLights.value=q.state.sun,Ee.sunLightShadows.value=q.state.sunShadow,Ee.directionalLights.value=q.state.directional,Ee.directionalLightShadows.value=q.state.directionalShadow,Ee.spotLights.value=q.state.spot,Ee.spotLightShadows.value=q.state.spotShadow,Ee.rectAreaLights.value=q.state.rectArea,Ee.ltc_1.value=q.state.rectAreaLTC1,Ee.ltc_2.value=q.state.rectAreaLTC2,Ee.pointLights.value=q.state.point,Ee.pointLightShadows.value=q.state.pointShadow,Ee.hemisphereLights.value=q.state.hemi,Ee.sunShadowMatrix.value=q.state.sunShadowMatrix,Ee.sunShadowCascade.value=q.state.sunShadowCascade,Ee.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ee.spotLightMatrix.value=q.state.spotLightMatrix,Ee.spotLightMap.value=q.state.spotLightMap,Ee.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Jd(_.state.lightProbeGridArray),W.currentProgram=rt,W.uniformsList=null,rt}function z0(A,z,K,W,q){let fe=ze.get(A),Te=fe.currentProgram.id+","+W+","+q,de=fe.programVariants.get(Te);return de===void 0?(de=wa(A,z,K),fe.programVariants.set(Te,de)):(fe.currentProgram=de,fe.uniformsList=null,fe.outputColorSpace=W,fe.toneMapping=q),de}function jd(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=oa.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function Qd(A,z){let K=ze.get(A);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function B0(A,z,K,W,q){z.isScene!==!0&&(z=Gn),Xe.resetTextureUnits();let fe=z.fog,Te=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,de=V===null?E.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:et.workingColorSpace,ye=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Le=C.get(W.envMap||Te,ye),Ge=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,rt=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ee=!!K.morphAttributes.position,nt=!!K.morphAttributes.normal,Bt=!!K.morphAttributes.color,wt=Bi;W.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(wt=E.toneMapping);let yt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,dn=yt!==void 0?yt.length:0,Ae=ze.get(W),bn=_.state.lights;if(zt===!0&&(jn===!0||A!==Y)){let Et=A===Y&&W.id===G;j.setState(W,A,Et)}let ft=!1,Os=!1;W.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==bn.state.version||q.isBatchedMesh&&Ae.batching===!1||!q.isBatchedMesh&&Ae.batching===!0||q.isBatchedMesh&&Ae.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ae.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ae.instancing===!1||!q.isInstancedMesh&&Ae.instancing===!0||q.isSkinnedMesh&&Ae.skinning===!1||!q.isSkinnedMesh&&Ae.skinning===!0||q.isInstancedMesh&&Ae.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ae.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ae.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ae.instancingMorph===!1&&q.morphTexture!==null||Ae.envMap!==Le||W.fog===!0&&Ae.fog!==fe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==j.numPlanes||Ae.numIntersection!==j.numIntersection)||Ae.vertexAlphas!==Ge||Ae.vertexTangents!==rt||Ae.morphTargets!==Ee||Ae.morphNormals!==nt||Ae.morphColors!==Bt||Ae.morphTargetsCount!==dn||Ae.numLightProbeGrids!==Jd(_.state.lightProbeGridArray)?ft=!0:(Ae.outputColorSpace!==de||Ae.toneMapping!==wt)&&(Os=!0):(ft=!0,Ae.__version=W.version);let pn=Ae.currentProgram;(ft===!0||Os===!0)&&(pn=Os===!0?z0(W,z,q,de,wt):wa(W,z,q),F&&W.isNodeMaterial&&F.onUpdateProgram(W,pn,Ae));let Go=!1,ms=!1,zs=!1,ut=pn.getUniforms(),sn=Ae.uniforms;if(ue.useProgram(pn.program)&&(Go=!0,ms=!0,zs=!0),W.id!==G&&(G=W.id,ms=!0),Go||Y!==A){ue.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ut.setValue(B,"projectionMatrix",A.projectionMatrix),ut.setValue(B,"viewMatrix",A.matrixWorldInverse);let Jt=ut.map.cameraPosition;Jt!==void 0&&Jt.setValue(B,di.setFromMatrixPosition(A.matrixWorld)),Lt.logarithmicDepthBuffer&&ut.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ut.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),Y!==A&&(Y=A,ms=!0,zs=!0)}if(Ae.needsLights&&(bn.state.sunShadowMap.length>0&&ut.setValue(B,"sunShadowMap",bn.state.sunShadowMap,Xe),bn.state.directionalShadowMap.length>0&&ut.setValue(B,"directionalShadowMap",bn.state.directionalShadowMap,Xe),bn.state.spotShadowMap.length>0&&ut.setValue(B,"spotShadowMap",bn.state.spotShadowMap,Xe),bn.state.pointShadowMap.length>0&&ut.setValue(B,"pointShadowMap",bn.state.pointShadowMap,Xe)),q.isSkinnedMesh){ut.setOptional(B,q,"bindMatrix"),ut.setOptional(B,q,"bindMatrixInverse");let Et=q.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),ut.setValue(B,"boneTexture",Et.boneTexture,Xe))}q.isBatchedMesh&&(ut.setOptional(B,q,"batchingTexture"),ut.setValue(B,"batchingTexture",q._matricesTexture,Xe),ut.setOptional(B,q,"batchingIdTexture"),ut.setValue(B,"batchingIdTexture",q._indirectTexture,Xe),ut.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&ut.setValue(B,"batchingColorTexture",q._colorsTexture,Xe));let mi=K.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&U.update(q,K,pn),(ms||Ae.receiveShadow!==q.receiveShadow)&&(Ae.receiveShadow=q.receiveShadow,ut.setValue(B,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(sn.envMapIntensity.value=z.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=BM()),ms){if(ut.setValue(B,"toneMappingExposure",E.toneMappingExposure),Ae.needsLights&&G0(sn,zs),fe&&W.fog===!0&&oe.refreshFogUniforms(sn,fe),oe.refreshMaterialUniforms(sn,W,ae,be,_.state.transmissionRenderTarget[A.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let Et=S,Jt=0;for(let Ii of _.state.lightProbeGridArray)Ii.texture!==null&&(Et.textures[Jt]=Ii.texture,Et.min[Jt]=Ii.boundingBox.min,Et.max[Jt]=Ii.boundingBox.max,Et.resolution[Jt]=Ii.resolution,Et.intensity[Jt]=Ii.intensity,Jt++);for(let Ii in Et)Et[Ii].length=Jt;sn.probesSH.value=Et.textures,sn.probesMin.value=Et.min,sn.probesMax.value=Et.max,sn.probesResolution.value=Et.resolution,sn.probesIntensity.value=Et.intensity}oa.upload(B,jd(Ae),sn,Xe)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(oa.upload(B,jd(Ae),sn,Xe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ut.setValue(B,"center",q.center),ut.setValue(B,"modelViewMatrix",q.modelViewMatrix),ut.setValue(B,"normalMatrix",q.normalMatrix),ut.setValue(B,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Et=W.uniformsGroups;for(let Jt=0,Ii=Et.length;Jt<Ii;Jt++){let tp=Et[Jt];ge.update(tp,pn),ge.bind(tp,pn)}}return pn}function G0(A,z){A.ambientLightColor.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function V0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(A,z,K){let W=ze.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ze.get(A.texture).__webglTexture=z,ze.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let K=ze.get(A);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,K=0){V=A,I=z,L=K;let W=null,q=!1,fe=!1;if(A){let de=ze.get(A);if(de.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(B.FRAMEBUFFER,de.__webglFramebuffer),X.copy(A.viewport),ie.copy(A.scissor),Se=A.scissorTest,ue.viewport(X),ue.scissor(ie),ue.setScissorTest(Se),G=-1;return}else if(de.__webglFramebuffer===void 0)Xe.setupRenderTarget(A);else if(de.__hasExternalTextures)Xe.rebindTextures(A,ze.get(A.texture).__webglTexture,ze.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ge=A.depthTexture;if(de.__boundDepthTexture!==Ge){if(Ge!==null&&ze.has(Ge)&&(A.width!==Ge.image.width||A.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(A)}}let ye=A.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(fe=!0);let Le=ze.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Le[z])?W=Le[z][K]:W=Le[z],q=!0):A.samples>0&&Xe.useMultisampledRTT(A)===!1?W=ze.get(A).__webglMultisampledFramebuffer:Array.isArray(Le)?W=Le[K]:W=Le,X.copy(A.viewport),ie.copy(A.scissor),Se=A.scissorTest}else X.copy(Pe).multiplyScalar(ae).round(),ie.copy(st).multiplyScalar(ae).round(),Se=gt;if(K!==0&&(W=D),ue.bindFramebuffer(B.FRAMEBUFFER,W)&&ue.drawBuffers(A,W),ue.viewport(X),ue.scissor(ie),ue.setScissorTest(Se),q){let de=ze.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,de.__webglTexture,K)}else if(fe){let de=z;for(let ye=0;ye<A.textures.length;ye++){let Le=ze.get(A.textures[ye]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+ye,Le.__webglTexture,K,de)}}else if(A!==null&&K!==0){let de=ze.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,de.__webglTexture,K)}G=-1};function ep(A){let z=ze.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=Lt.textureFormatReadable(A.format),z.__typeReadable=Lt.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,K,W,q,fe,Te,de=0){if(!(A&&A.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(ye=ye[Te]),Array.isArray(ye)&&(ye=ye[0]),ye){let Le=ue.getBoundFramebuffer(B.READ_FRAMEBUFFER);ue.bindFramebuffer(B.READ_FRAMEBUFFER,ye);try{let Ge=A.textures[de],rt=Ge.format,Ee=Ge.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+de);let nt=ep(Ge);if(nt.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-W&&K>=0&&K<=A.height-q&&B.readPixels(z,K,W,q,re.convert(rt),re.convert(Ee),fe)}finally{ue.bindFramebuffer(B.READ_FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(A,z,K,W,q,fe,Te,de=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(ye=ye[Te]),Array.isArray(ye)&&(ye=ye[0]),ye)if(z>=0&&z<=A.width-W&&K>=0&&K<=A.height-q){let Le=ue.getBoundFramebuffer(B.READ_FRAMEBUFFER);ue.bindFramebuffer(B.READ_FRAMEBUFFER,ye);let Ge=A.textures[de],rt=Ge.format,Ee=Ge.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+de);let nt=ep(Ge);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Bt),B.bufferData(B.PIXEL_PACK_BUFFER,fe.byteLength,B.STREAM_READ),B.readPixels(z,K,W,q,re.convert(rt),re.convert(Ee),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(B.READ_FRAMEBUFFER,Le);let wt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Nm(B,wt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Bt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,fe),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Bt),B.deleteSync(wt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,K=0){let W=Math.pow(2,-K),q=Math.floor(A.image.width*W),fe=Math.floor(A.image.height*W),Te=z!==null?z.x:0,de=z!==null?z.y:0;Xe.setTexture2D(A,0),ue.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,Te,de,q,fe),ue.unbindTexture()},this.copyTextureToTexture=function(A,z,K=null,W=null,q=0,fe=0){let Te,de,ye,Le,Ge,rt,Ee,nt,Bt,wt=A.isCompressedTexture?A.mipmaps[fe]:A.image;if(K!==null)Te=K.max.x-K.min.x,de=K.max.y-K.min.y,ye=K.isBox3?K.max.z-K.min.z:1,Le=K.min.x,Ge=K.min.y,rt=K.isBox3?K.min.z:0;else{let ut=Math.pow(2,-q);Te=Math.floor(A.width*ut),de=Math.floor(A.height*ut),A.isDataArrayTexture?ye=wt.depth:A.isData3DTexture?ye=Math.floor(wt.depth*ut):ye=1,Le=0,Ge=0,rt=0}W!==null?(Ee=W.x,nt=W.y,Bt=W.z):(Ee=0,nt=0,Bt=0);let yt=re.convert(z.format),dn=re.convert(z.type),Ae;z.isData3DTexture?(Xe.setTexture3D(z,0),Ae=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Xe.setTexture2DArray(z,0),Ae=B.TEXTURE_2D_ARRAY):(Xe.setTexture2D(z,0),Ae=B.TEXTURE_2D),ue.activeTexture(B.TEXTURE0),ue.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),ue.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ue.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);let bn=ue.getParameter(B.UNPACK_ROW_LENGTH),ft=ue.getParameter(B.UNPACK_IMAGE_HEIGHT),Os=ue.getParameter(B.UNPACK_SKIP_PIXELS),pn=ue.getParameter(B.UNPACK_SKIP_ROWS),Go=ue.getParameter(B.UNPACK_SKIP_IMAGES);ue.pixelStorei(B.UNPACK_ROW_LENGTH,wt.width),ue.pixelStorei(B.UNPACK_IMAGE_HEIGHT,wt.height),ue.pixelStorei(B.UNPACK_SKIP_PIXELS,Le),ue.pixelStorei(B.UNPACK_SKIP_ROWS,Ge),ue.pixelStorei(B.UNPACK_SKIP_IMAGES,rt);let ms=A.isDataArrayTexture||A.isData3DTexture,zs=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let ut=ze.get(A),sn=ze.get(z),mi=ze.get(ut.__renderTarget),Et=ze.get(sn.__renderTarget);ue.bindFramebuffer(B.READ_FRAMEBUFFER,mi.__webglFramebuffer),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Jt=0;Jt<ye;Jt++)ms&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ze.get(A).__webglTexture,q,rt+Jt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ze.get(z).__webglTexture,fe,Bt+Jt)),B.blitFramebuffer(Le,Ge,Le+Te,Ge+de,Ee,nt,Ee+Te,nt+de,B.DEPTH_BUFFER_BIT,B.NEAREST);ue.bindFramebuffer(B.READ_FRAMEBUFFER,null),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||ze.has(A)){let ut=ze.get(A),sn=ze.get(z);ue.bindFramebuffer(B.READ_FRAMEBUFFER,k),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let mi=0;mi<ye;mi++)ms?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ut.__webglTexture,q,rt+mi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ut.__webglTexture,q),zs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,sn.__webglTexture,fe,Bt+mi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,sn.__webglTexture,fe),q!==0?B.blitFramebuffer(Le,Ge,Le+Te,Ge+de,Ee,nt,Ee+Te,nt+de,B.COLOR_BUFFER_BIT,B.NEAREST):zs?B.copyTexSubImage3D(Ae,fe,Ee,nt,Bt+mi,Le,Ge,Te,de):B.copyTexSubImage2D(Ae,fe,Ee,nt,Le,Ge,Te,de);ue.bindFramebuffer(B.READ_FRAMEBUFFER,null),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else zs?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Ae,fe,Ee,nt,Bt,Te,de,ye,yt,dn,wt.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(Ae,fe,Ee,nt,Bt,wt.width,wt.height,ye,yt,wt.data):B.texSubImage3D(Ae,fe,Ee,nt,Bt,Te,de,ye,yt,dn,wt):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,fe,Ee,nt,Te,de,yt,dn,wt.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,fe,Ee,nt,wt.width,wt.height,yt,wt.data):B.texSubImage2D(B.TEXTURE_2D,fe,Ee,nt,Te,de,yt,dn,wt);ue.pixelStorei(B.UNPACK_ROW_LENGTH,bn),ue.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ft),ue.pixelStorei(B.UNPACK_SKIP_PIXELS,Os),ue.pixelStorei(B.UNPACK_SKIP_ROWS,pn),ue.pixelStorei(B.UNPACK_SKIP_IMAGES,Go),fe===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&B.generateMipmap(Ae),ue.unbindTexture()},this.initRenderTarget=function(A){ze.get(A).__webglFramebuffer===void 0&&Xe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Xe.setTextureCube(A,0):A.isData3DTexture?Xe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Xe.setTexture2DArray(A,0):Xe.setTexture2D(A,0),ue.unbindTexture()},this.resetState=function(){I=0,L=0,V=null,ue.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var ve={zaman:{value:0},okti:{value:new N},aksam:{value:0},dalis:{value:0},canli:{value:0},gurultu:{value:null},zemin:{value:null},derin:{value:null},gunes:{value:new N(.39,.67,.63)}},Ye=(s,e=0,t=1)=>s<e?e:s>t?t:s,Ie=(s,e,t)=>s+(e-s)*t,Ht=s=>(s=Ye(s),s*s*(3-2*s)),cs=(s,e,t)=>Ht((t-s)/(e-s)),Cn=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n)),Mn=(s=1)=>()=>{s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};function xg(){let e=new Uint8Array(262144),t=Mn(7),n=l=>{let c=new Float32Array(l*l).map(()=>t());return(u,f)=>{u=u/256*l,f=f/256*l;let h=Math.floor(u),d=Math.floor(f),m=Ht(u-h),v=Ht(f-d),p=(g,y)=>c[y%l*l+g%l];return Ie(Ie(p(h,d),p(h+1,d),m),Ie(p(h,d+1),p(h+1,d+1),m),v)}},i=[n(8),n(16)],r=[n(24),n(48)],a=[n(64),n(128)];for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=(l*256+c)*4;e[u]=255*(i[0](c,l)*.66+i[1](c,l)*.34),e[u+1]=255*(r[0](c,l)*.62+r[1](c,l)*.38),e[u+2]=255*(a[0](c,l)*.6+a[1](c,l)*.4),e[u+3]=255}let o=new ai(e,256,256);return o.wrapS=o.wrapT=Gt,o.magFilter=St,o.minFilter=Nn,o.generateMipmaps=!0,o.needsUpdate=!0,o}var ff={u:()=>({})};function Wt(s,{tepe:e=[],yuz:t=[],ust:n="",alt:i=""},r){return s.onBeforeCompile=a=>{Object.assign(a.uniforms,ff.u(),{uZaman:ve.zaman,uOkti:ve.okti,uAksam:ve.aksam,uDalis:ve.dalis,uCanli:ve.canli,uGur:ve.gurultu,uZemin:ve.zemin});let o=`#define EKLI
uniform float uZaman,uAksam,uDalis,uCanli; uniform vec3 uOkti; uniform sampler2D uGur,uZemin;
`;a.vertexShader=o+n+a.vertexShader,a.fragmentShader=o+i+a.fragmentShader;for(let[l,c]of e)a.vertexShader=a.vertexShader.replace(l,c);for(let[l,c]of t)a.fragmentShader=a.fragmentShader.replace(l,c)},s.customProgramCacheKey=()=>r,s}var qn=Uint8Array,ua=Uint16Array,GM=Int32Array,vg=new qn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),yg=new qn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),VM=new qn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),_g=function(s,e){for(var t=new ua(31),n=0;n<31;++n)t[n]=e+=1<<s[n-1];for(var i=new GM(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)i[r]=r-t[n]<<5|n;return{b:t,r:i}},Mg=_g(vg,2),Sg=Mg.b,HM=Mg.r;Sg[28]=258,HM[258]=28;var bg=_g(yg,0),WM=bg.b,eA=bg.r,mf=new ua(32768);for(dt=0;dt<32768;++dt)us=(dt&43690)>>1|(dt&21845)<<1,us=(us&52428)>>2|(us&13107)<<2,us=(us&61680)>>4|(us&3855)<<4,mf[dt]=((us&65280)>>8|(us&255)<<8)>>1;var us,dt,Ao=(function(s,e,t){for(var n=s.length,i=0,r=new ua(e);i<n;++i)s[i]&&++r[s[i]-1];var a=new ua(e);for(i=1;i<e;++i)a[i]=a[i-1]+r[i-1]<<1;var o;if(t){o=new ua(1<<e);var l=15-e;for(i=0;i<n;++i)if(s[i])for(var c=i<<4|s[i],u=e-s[i],f=a[s[i]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)o[mf[f]>>l]=c}else for(o=new ua(n),i=0;i<n;++i)s[i]&&(o[i]=mf[a[s[i]-1]++]>>15-s[i]);return o}),Eo=new qn(288);for(dt=0;dt<144;++dt)Eo[dt]=8;var dt;for(dt=144;dt<256;++dt)Eo[dt]=9;var dt;for(dt=256;dt<280;++dt)Eo[dt]=7;var dt;for(dt=280;dt<288;++dt)Eo[dt]=8;var dt,wg=new qn(32);for(dt=0;dt<32;++dt)wg[dt]=5;var dt;var XM=Ao(Eo,9,1);var qM=Ao(wg,5,1),df=function(s){for(var e=s[0],t=1;t<s.length;++t)s[t]>e&&(e=s[t]);return e},bi=function(s,e,t){var n=e/8|0;return(s[n]|s[n+1]<<8)>>(e&7)&t},pf=function(s,e){var t=e/8|0;return(s[t]|s[t+1]<<8|s[t+2]<<16)>>(e&7)},YM=function(s){return(s+7)/8|0},KM=function(s,e,t){return(e==null||e<0)&&(e=0),(t==null||t>s.length)&&(t=s.length),new qn(s.subarray(e,t))};var ZM=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],wi=function(s,e,t){var n=new Error(e||ZM[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,wi),!t)throw n;return n},$M=function(s,e,t,n){var i=s.length,r=n?n.length:0,a=i*8,o=!t,l=e.i,c=o||l!=2,u=e.f||0,f=e.p||0,h=e.b||0,d=e.l,m=e.d,v=e.m,p=e.n;if(!i||u&&!d)return o?new qn(0):t.subarray(0,e.b||0);o&&(t=new qn(i*3));var g=function(Pe){var st=t.length;if(Pe>st){var gt=new qn(Math.max(st*2,Pe));gt.set(t),t=gt}};do{if(!d){u=bi(s,f,1);var y=bi(s,f+1,3);if(f+=3,y)if(y==1)d=XM,m=qM,v=9,p=5;else if(y==2){var _=bi(s,f,31)+257,x=bi(s,f+10,15)+4,M=_+bi(s,f+5,31)+1;f+=14;for(var R=new qn(M),E=new qn(19),P=0;P<x;++P)E[VM[P]]=bi(s,f+P*3,7);f+=x*3;for(var F=df(E),D=(1<<F)-1,k=Ao(E,F,1),P=0;P<M;){var O=k[bi(s,f,D)];f+=O&15;var w=O>>4;if(w<16)R[P++]=w;else{var I=0,L=0;for(w==16?(L=3+bi(s,f,3),f+=2,I=R[P-1]):w==17?(L=3+bi(s,f,7),f+=3):w==18&&(L=11+bi(s,f,127),f+=7);L--;)R[P++]=I}}var V=R.subarray(0,_),G=R.subarray(_);v=df(V),p=df(G),d=Ao(V,v,1),m=Ao(G,p,1)}else wi(1);else{var w=YM(f)+4,S=s[w-4]|s[w-3]<<8,b=w+S;if(b>i){l&&wi(0);break}c&&g(h+S),t.set(s.subarray(w,Math.min(b,w+t.length-h)),h),e.b=h+=S,e.p=f=b*8,e.f=u;continue}if(f>a){l&&wi(0);break}}c&&g(h+131072);for(var Y=(1<<v)-1,X=(1<<p)-1,ie=f;;ie=f){var I=d[pf(s,f)&Y],Se=I>>4;if(f+=I&15,f>a){l&&wi(0);break}if(I||wi(2),Se<256)t[h++]=Se;else if(Se==256){ie=f,d=null;break}else{var Z=Se-254;if(Se>264){var P=Se-257,se=vg[P];Z=bi(s,f,(1<<se)-1)+Sg[P],f+=se}var ce=m[pf(s,f)&X],be=ce>>4;ce||wi(3),f+=ce&15;var G=WM[be];if(be>3){var se=yg[be];G+=pf(s,f)&(1<<se)-1,f+=se}if(f>a){l&&wi(0);break}c&&g(h+131072);var ae=h+Z;if(h<G){var ke=r-G,At=Math.min(G,ae);for(ke+h<0&&wi(3);h<At;++h)t[h]=n[ke+h]}for(;h<ae;++h)t[h]=t[h-G]}}e.l=d,e.p=ie,e.b=h,e.f=u,d&&(u=1,e.m=v,e.d=m,e.n=p)}while(!u&&(c||h<t.length));return h!=t.length&&o?KM(t,0,h):t.subarray(0,h)};var JM=new qn(0);var jM=function(s){(s[0]!=31||s[1]!=139||s[2]!=8)&&wi(6,"invalid gzip data");var e=s[3],t=10;e&4&&(t+=(s[10]|s[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!s[t++]);return t+(e&2)},QM=function(s){var e=s.length;return(s[e-4]|s[e-3]<<8|s[e-2]<<16|s[e-1]<<24)>>>0};function Tg(s,e){var t=jM(s),n=s.length-t-8,i=QM(s);return(n<0||i>n*1032)&&wi(6,"invalid gzip data"),$M(s.subarray(t,-8),{i:2},e&&e.out||new qn(i),e&&e.dictionary)}var eS=typeof TextDecoder<"u"&&new TextDecoder,tS=0;try{eS.decode(JM,{stream:!0}),tS=1}catch{}function Eg(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ct;l.morphTargetsRelative=o;let c=0;for(let u=0;u<s.length;++u){let f=s[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,f=[];for(let h=0;h<s.length;++h){let d=s[h].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+u);u+=s[h].attributes.position.count}l.setIndex(f)}for(let u in r){let f=Ag(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let v=0;v<a[u].length;++v)d.push(a[u][v][h]);let m=Ag(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function Ag(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?yn:u.gpuType;if(i===-1&&(i=f),i!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new mt(a,t,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let h=0,d=u.count;h<d;h++)for(let m=0;m<t;m++){let v=u.getComponent(h,m);o.setComponent(h+f,m,v)}}else a.set(u.array,l);l+=u.count*t}return i!==void 0&&(o.gpuType=i),o}var nS=new Float64Array(1),iA=new Int32Array(nS.buffer);function gf(s,e){if(e===Dh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===ra||e===Mo){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===ra)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Rg(s){let e=new Map,t=new Map,n=s.clone();return Cg(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Cg(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Cg(s.children[n],e.children[n],t)}var Hc=class extends Fi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new bf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new Wc(t,tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Wc(t,tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ff(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=as.extractUrlBase(e);a=as.resolveURL(c,this.path)}else a=as.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Jr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Ng){try{a[tt.KHR_BINARY_GLTF]=new Of(e)}catch(f){i&&i(f);return}r=JSON.parse(a[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Xf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case tt.KHR_MATERIALS_UNLIT:a[f]=new Mf;break;case tt.KHR_DRACO_MESH_COMPRESSION:a[f]=new zf(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:a[f]=new Bf;break;case tt.KHR_MESH_QUANTIZATION:a[f]=new Gf;break;default:h.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function iS(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function kt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},_f=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Me(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Tn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new rr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ir(u),c.distance=f;break;case"spot":c=new so(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Xi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Mf=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return ri}extendParams(e,t,n){let i=[];e.color=new Me(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Tn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,_t))}return Promise.all(i)}},Sf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},bf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ve(r,r)}return Promise.all(i)}},wf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Tf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Af=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Ef=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Tn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,_t)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Rf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Cf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(r[0],r[1],r[2],Tn),Promise.all(i)}},If=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Pf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(r[0],r[1],r[2],Tn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,_t)),Promise.all(i)}},Lf=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Df=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return kt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Nf=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Uf=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},kf=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Wc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,f=i.byteStride,h=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,h,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(d),u,f,h,i.mode,i.filter),d})})}else return null}},Ff=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==li.TRIANGLES&&c.mode!==li.TRIANGLE_STRIP&&c.mode!==li.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],h=c[0].count,d=[];for(let m of f){let v=new De,p=new N,g=new Ut,y=new N(1,1,1),w=new En(m.geometry,m.material,h);for(let b=0;b<h;b++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,b),l.SCALE&&y.fromBufferAttribute(l.SCALE,b),w.setMatrixAt(b,v.compose(p,g,y));let S=null;for(let b in l)if(b==="_COLOR_0"){let _=l[b];w.instanceColor=new An(_.array,_.itemSize,_.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(S===null){let x=w.geometry;S=new ct,S.name=x.name;for(let M in x.attributes)S.setAttribute(M,x.attributes[M]);for(let M in x.morphAttributes)S.morphAttributes[M]=x.morphAttributes[M];x.index!==null&&S.setIndex(x.index),S.morphTargetsRelative=x.morphTargetsRelative;for(let M of x.groups)S.addGroup(M.start,M.count,M.materialIndex);x.boundingBox!==null&&(S.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(S.boundingSphere=x.boundingSphere.clone()),S.drawRange.start=x.drawRange.start,S.drawRange.count=x.drawRange.count,S.userData=Object.assign({},x.userData),w.geometry=S}let _=l[b];S.setAttribute(b,new An(_.array,_.itemSize,_.normalized))}Dt.prototype.copy.call(w,m),this.parser.assignFinalMaterial(w),d.push(w)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Ng="glTF",Ro=12,Ig={JSON:1313821514,BIN:5130562},Of=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ro),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ng)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ro,r=new DataView(e,Ro),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Ig.JSON){let c=new Uint8Array(e,Ro+a,o);this.content=n.decode(c)}else if(l===Ig.BIN){let c=Ro+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},zf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let f=Hf[u]||u.toLowerCase();o[f]=a[u]}for(let u in e.attributes){let f=Hf[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],d=ha[h.componentType];c[f]=d.name,l[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){i.decodeDracoFile(u,function(d){for(let m in d.attributes){let v=d.attributes[m],p=l[m];p!==void 0&&(v.normalized=p)}f(d)},o,c,Tn,h)})})}},Bf=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Gf=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},Xc=class extends ki{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=i-t,f=(n-t)/u,h=f*f,d=h*f,m=e*c,v=m-c,p=-2*d+3*h,g=d-h,y=1-p,w=g-h+f;for(let S=0;S!==o;S++){let b=a[v+S+o],_=a[v+S+l]*u,x=a[m+S+o],M=a[m+S]*u;r[S]=y*b+w*_+p*x+g*M}return r}},sS=new Ut,Vf=class extends Xc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return sS.fromArray(r).normalize().toArray(r),r}},li={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ha={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Pg={9728:Tt,9729:St,9984:ia,9985:ql,9986:po,9987:Nn},Lg={33071:xn,33648:Ms,10497:Gt},xf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Hf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Rs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},rS={CUBICSPLINE:void 0,LINEAR:Ks,STEP:Ys},vf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function aS(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Qs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zi})),s.DefaultMaterial}function hr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Xi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function oS(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;a.push(h)}if(i){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;o.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;l.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],h=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function lS(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function cS(s){let e,t=s.extensions&&s.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+yf(t.attributes):e=s.indices+":"+yf(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+yf(s.targets[n]);return e}function yf(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Wf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function uS(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var hS=new De,Xf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new iS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new tr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ro(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Jr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return hr(r,o,i),Xi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(as.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=xf[i.type],o=ha[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new mt(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=xf[i.type],c=ha[i.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,h=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,v,p;if(d&&d!==f){let g=Math.floor(h/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,w=t.cache.get(y);w||(v=new c(o,g*d,i.count*d/u),w=new Wr(v,d/u),t.cache.add(y,w)),p=new Xr(w,l,h%d/u,m)}else o===null?v=new c(i.count*l):v=new c(o,h,i.count*l),p=new mt(v,l,m);if(i.sparse!==void 0){let g=xf.SCALAR,y=ha[i.sparse.indices.componentType],w=i.sparse.indices.byteOffset||0,S=i.sparse.values.byteOffset||0,b=new y(a[1],w,i.sparse.count*g),_=new c(a[2],S,i.sparse.count*l);o!==null&&(p=new mt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let x=0,M=b.length;x<M;x++){let R=b[x];if(p.setX(R,_[x*l]),l>=2&&p.setY(R,_[x*l+1]),l>=3&&p.setZ(R,_[x*l+2]),l>=4&&p.setW(R,_[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(r.samplers||{})[a.sampler]||{};return u.magFilter=Pg[h.magFilter]||St,u.minFilter=Pg[h.minFilter]||Nn,u.wrapS=Lg[h.wrapS]||Gt,u.wrapT=Lg[h.wrapT]||Gt,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Tt&&u.minFilter!==St,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(h){return new Promise(function(d,m){t.parse(h,d,m)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(d,m){let v=d;t.isImageBitmapLoader===!0&&(v=function(p){let g=new Vt(p);g.needsUpdate=!0,d(g)}),t.load(as.resolveURL(h,r.path),v,void 0,m)})})}let f=u.then(function(h){return c===!0&&o.revokeObjectURL(l),Xi(h,a),h.userData.mimeType=a.mimeType||uS(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=f,f}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Kr,vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Yr,vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Qs}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){let f=i[tt.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new Me(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],Tn),o.opacity=h[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,_t)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=bt);let u=r.alphaMode||vf.OPAQUE;if(u===vf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===vf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ri&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ve(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==ri&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ri){let f=r.emissiveFactor;o.emissive=new Me().setRGB(f[0],f[1],f[2],Tn)}return r.emissiveTexture!==void 0&&a!==ri&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,_t)),Promise.all(c).then(function(){let f=new a(o);return r.name&&(f.name=r.name),Xi(f,r),t.associations.set(f,{materials:e}),r.extensions&&hr(i,f,r),f})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Dg(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=cS(c),f=i[u];if(f)a.push(f.promise);else{let h;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=Dg(new ct,c,t),c.mode===li.TRIANGLE_STRIP?h=h.then(d=>gf(d,Mo)):c.mode===li.TRIANGLE_FAN&&(h=h.then(d=>gf(d,ra))),i[u]={primitive:c,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?aS(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let d=0,m=u.length;d<m;d++){let v=u[d],p=a[d],g,y=c[d];if(p.mode===li.TRIANGLES||p.mode===li.TRIANGLE_STRIP||p.mode===li.TRIANGLE_FAN||p.mode===void 0){let w=r.isSkinnedMesh===!0,S=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");w&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=w&&S?new $s(v,y):new ot(v,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===li.LINES)g=new Xa(v,y);else if(p.mode===li.LINE_STRIP)g=new Js(v,y);else if(p.mode===li.LINE_LOOP)g=new qa(v,y);else if(p.mode===li.POINTS)g=new Ya(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&lS(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Xi(g,r),p.extensions&&hr(i,g,p),t.assignFinalMaterial(g),f.push(g)}for(let d=0,m=f.length;d<m;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&hr(i,f[0],r),f[0];let h=new Mt;r.extensions&&hr(i,h,r),t.associations.set(h,{meshes:e});for(let d=0,m=f.length;d<m;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new jt(Dc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new sr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let f=a[c];if(f){o.push(f);let h=new De;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Wa(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let f=0,h=i.channels.length;f<h;f++){let d=i.channels[f],m=i.samplers[d.sampler],v=d.target,p=v.node,g=i.parameters!==void 0?i.parameters[m.input]:m.input,y=i.parameters!==void 0?i.parameters[m.output]:m.output;v.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",y)),c.push(m),u.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],m=f[2],v=f[3],p=f[4],g=[];for(let w=0,S=h.length;w<S;w++){let b=h[w],_=d[w],x=m[w],M=v[w],R=p[w];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let E=n._createAnimationTracks(b,_,x,M,R);if(E)for(let P=0;P<E.length;P++)g.push(E[P])}let y=new er(r,void 0,g);return Xi(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],f=c[1],h=c[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,hS)});for(let d=0,m=f.length;d<m;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,m=f[0];u.pivot=new N().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new qr:c.length>1?u=new Mt:c.length===1?u=c[0]:u=new Dt,u!==c[0])for(let f=0,h=c.length;f<h;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=a),Xi(u,r),r.extensions&&hr(n,u,r),r.matrix!==void 0){let f=new De;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let f=i.associations.get(u);i.associations.set(u,{...f})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Mt;n.name&&(r.name=i.createUniqueName(n.name)),Xi(r,n),n.extensions&&hr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,f=l.length;u<f;u++){let h=l[u];h.parent!==null?r.add(Rg(h)):r.add(h)}let c=u=>{let f=new Map;for(let[h,d]of i.associations)(h instanceof vn||h instanceof Vt)&&f.set(h,d);return u.traverse(h=>{let d=i.associations.get(h);d!=null&&f.set(h,d)}),f};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Rs[r.path]===Rs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Rs[r.path]){case Rs.weights:u=is;break;case Rs.rotation:u=ss;break;case Rs.translation:case Rs.scale:u=As;break;default:n.itemSize===1?u=is:u=As;break}let f=i.interpolation!==void 0?rS[i.interpolation]:Ks,h=this._getArrayFromAccessor(n);for(let d=0,m=l.length;d<m;d++){let v=new u(l[d]+"."+Rs[r.path],t.array,h,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Wf(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ss?Vf:Xc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function fS(s,e,t){let n=e.attributes,i=new rn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),o.normalized){let u=Wf(ha[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new N,l=new N;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,m=h.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),h.normalized){let v=Wf(ha[h.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new an;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Dg(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=Hf[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return et.workingColorSpace!==Tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),Xi(s,e),fS(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?oS(s,e.targets,t):s})}var Kn={};Kn.supported=!0;Kn.ready=Promise.resolve();function Yn(s){if(!s)throw new Error("Assertion failed")}function qc(s){return s>>>1^-(s&1)}Kn.decodeVertexBuffer=(s,e,t,n,i)=>{Yn(n[0]===160||n[0]===161);let r=n[0]&15,a=Math.min(8192/t&-16,256),o=new Uint8Array(a*t),l=r===0?t:t+t/4,c=n.length-l,u=n.slice(c,c+t),f=r===0?null:n.slice(c+t,c+l),h=1,d=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let v=0;v<e;v+=a){let p=Math.min(e-v,a),g=(p+15&-16)>>>4,y=(g+3&-4)>>>2,w=h;h+=r===0?0:t/4,o.fill(0);for(let S=0;S<t;S++){let b=S*p,_=r===0?0:n[w+(S>>>2)]>>>((S&3)<<1)&3;if(_===2)continue;if(_===3){o.set(n.subarray(h,h+p),b),h+=p;continue}let x=h;h+=y;for(let M=0;M<g;M++){let R=n[x+(M>>>2)]>>>((M&3)<<1)&3,E=d[r===0?0:_+1][R],P=b+(M<<4);if(E!==0)if(E===1){let F=h;h+=2;for(let D=0;D<16;D++){let k=D&7,O=n[F+(D>>>3)]>>>k&1;O===1&&(O=n[h++]),o[P+D]=O}}else if(E===2){let F=h;h+=4;for(let D=0;D<16;D++){let k=6-((D&3)<<1),O=n[F+(D>>>2)]>>>k&3;O===3&&(O=n[h++]),o[P+D]=O}}else if(E===4){let F=h;h+=8;for(let D=0;D<16;D++){let k=4-((D&1)<<2),O=n[F+(D>>>1)]>>>k&15;O===15&&(O=n[h++]),o[P+D]=O}}else o.set(n.subarray(h,h+16),P),h+=16}}for(let S=0;S<p;S++){let b=v+S;for(let _=0;_<t;_+=4){let x=r===0?0:f[_>>>2]&3;if(Yn(x!==3),x===0)for(let M=_;M<_+4;M++){let R=qc(o[M*p+S]),E=u[M]+R&255,P=b*t+M;s[P]=u[M]=E}else if(x===1)for(let M=_;M<_+4;M+=2){let R=qc(o[M*p+S]+(o[(M+1)*p+S]<<8)),E=u[M]+(u[M+1]<<8);E=E+R&65535;let P=b*t+M;s[P]=u[M]=E&255,s[P+1]=u[M+1]=E>>>8}else if(x===2){let M=_,R=o[M*p+S]+(o[(M+1)*p+S]<<8)+(o[(M+2)*p+S]<<16)+(o[(M+3)*p+S]<<24),E=u[M]+(u[M+1]<<8)+(u[M+2]<<16)+(u[M+3]<<24),P=f[_>>>2]>>>4;E=E^(R>>>P|R<<32-P);let F=b*t+M;s[F]=u[M]=E&255,s[F+1]=u[M+1]=E>>>8&255,s[F+2]=u[M+2]=E>>>16&255,s[F+3]=u[M+3]=E>>>24}}}}let m=Math.max(l,r===0?32:24);if(Yn(h==n.length-m),i==="OCTAHEDRAL"){Yn(t===4||t===8);let v=new(t===4?Int8Array:Int16Array)(s.buffer,s.byteOffset,e*4),p=t===4?127:32767;for(let g=0;g<e*4;g+=4){let y=v[g+0],w=v[g+1],S=v[g+2];y/=S,w/=S;let b=1-Math.abs(y)-Math.abs(w),_=Math.max(-b,0);y-=y>=0?_:-_,w-=w>=0?_:-_;let x=p/Math.sqrt(y*y+w*w+b*b);v[g+0]=Math.round(y*x),v[g+1]=Math.round(w*x),v[g+2]=Math.round(b*x)}}else if(i==="QUATERNION"){Yn(t===8);let v=new Int16Array(s.buffer,s.byteOffset,e*4);for(let p=0;p<e*4;p+=4){let g=v[p+3],y=g&3,w=Math.SQRT1_2/(g|3),S=v[p+0]*w,b=v[p+1]*w,_=v[p+2]*w,x=Math.sqrt(Math.max(0,1-S*S-b*b-_*_));v[p+(y+1)%4]=Math.round(S*32767),v[p+(y+2)%4]=Math.round(b*32767),v[p+(y+3)%4]=Math.round(_*32767),v[p+(y+0)%4]=Math.round(x*32767)}}else if(i==="EXPONENTIAL"){Yn((t&3)===0);let v=new Uint32Array(1),p=new Float32Array(v.buffer),g=new Int32Array(s.buffer,s.byteOffset,e*(t/4)),y=new Float32Array(s.buffer,s.byteOffset,e*(t/4));for(let w=0;w<e*(t/4);w++){let S=g[w],b=S>>24,_=S<<8>>8;v[0]=b+127<<23,y[w]=p[0]*_}}else if(i==="COLOR"){Yn(t===4||t===8);let v=(1<<t*2)-1,p=new(t===4?Uint8Array:Uint16Array)(s.buffer,s.byteOffset,e*4),g=new(t===4?Int8Array:Int16Array)(s.buffer,s.byteOffset,e*4);for(let y=0;y<e*4;y+=4){let w=p[y+0],S=g[y+1],b=g[y+2],_=p[y+3],M=(1<<31-Math.clz32(_)+1)-1,R=w+S-b,E=w+b,P=w-S-b,F=_&M>>1;F=F<<1|F&1;let D=v/M;p[y+0]=Math.round(R*D),p[y+1]=Math.round(E*D),p[y+2]=Math.round(P*D),p[y+3]=Math.round(F*D)}}};function fr(s,e){return s[s.offset-1-e&s.length-1]}function Kt(s,e){let t=s.offset;s[t]=e,s.offset=t+1&s.length-1}Kn.decodeIndexBuffer=(s,e,t,n)=>{Yn(n[0]===225),Yn(e%3===0),Yn(t===2||t===4);let i;t===2?i=new Uint16Array(s.buffer):i=new Uint32Array(s.buffer);let r=e/3,a=1,o=a+r,l=n.length-16;function c(){let p=0;for(let g=0;;g+=7){let y=n[o++];if(p|=(y&127)<<g,y<128)return p}}let u=0,f=0,h=new Uint32Array(32),d=new Uint32Array(16);h.offset=0,d.offset=0;function m(p){return f+=qc(p)}let v=0;for(let p=0;p<r;p++){let g=n[a++],y=g>>>4,w=g&15;if(y<15){let S=fr(h,(y<<1)+0),b=fr(h,(y<<1)+1),_=-1;if(w===0)_=u++,Kt(d,_);else if(w<13)_=fr(d,w);else if(w===13)_=--f,Kt(d,_);else if(w===14)_=++f,Kt(d,_);else if(w===15){let x=c();_=m(x),Kt(d,_)}Kt(h,b),Kt(h,_),Kt(h,_),Kt(h,S),i[v++]=S,i[v++]=b,i[v++]=_}else{let S=-1,b=-1,_=-1;if(w<14){let x=n[l+w],M=x>>>4,R=x&15;S=u++,M===0?b=u++:b=fr(d,M-1),R===0?_=u++:_=fr(d,R-1),Kt(d,S),M===0&&Kt(d,b),R===0&&Kt(d,_)}else{let x=n[o++];x===0&&(u=0);let M=x>>>4,R=x&15;w===14?S=u++:S=m(c()),M===0?b=u++:M===15?b=m(c()):b=fr(d,M-1),R===0?_=u++:R===15?_=m(c()):_=fr(d,R-1),Kt(d,S),(M===0||M===15)&&Kt(d,b),(R===0||R===15)&&Kt(d,_)}Kt(h,S),Kt(h,b),Kt(h,b),Kt(h,_),Kt(h,_),Kt(h,S),i[v++]=S,i[v++]=b,i[v++]=_}}};Kn.decodeIndexSequence=(s,e,t,n)=>{Yn(n[0]===209),Yn(t===2||t===4);let i;t===2?i=new Uint16Array(s.buffer):i=new Uint32Array(s.buffer);let r=1;function a(){let l=0;for(let c=0;;c+=7){let u=n[r++];if(l|=(u&127)<<c,u<128)return l}}let o=new Uint32Array(2);for(let l=0;l<e;l++){let c=a(),u=c&1,f=qc(c>>>1);i[l]=o[u]+=f}};Kn.decodeGltfBuffer=(s,e,t,n,i,r)=>{let a={ATTRIBUTES:Kn.decodeVertexBuffer,TRIANGLES:Kn.decodeIndexBuffer,INDICES:Kn.decodeIndexSequence};Yn(a[i]!==void 0),a[i](s,e,t,n,r)};Kn.decodeGltfBufferAsync=(s,e,t,n,i)=>{let r=new Uint8Array(s*e);return Kn.decodeGltfBuffer(r,s,e,t,n,i),Promise.resolve(r)};var fa,dS=()=>(fa||(fa=new tr().load("varlik/tel.webp"),fa.wrapS=fa.wrapT=Gt,fa.anisotropy=4),fa);function pS(s,e,t){let n=s.geometry,i=n.attributes.aTuy,r=n.index,a=[];for(let h=0;h<r.count;h+=3){let d=r.getX(h),m=r.getX(h+1),v=r.getX(h+2);Math.max(i.getW(d),i.getW(m),i.getW(v))>.05&&a.push(d,m,v)}n.computeBoundingBox();let o=new Oi;for(let h in n.attributes)o.setAttribute(h,n.attributes[h]);o.morphAttributes=n.morphAttributes,o.morphTargetsRelative=n.morphTargetsRelative,o.setIndex(a),o.instanceCount=t;let l=new Rt({map:e,transparent:!0}),c=.026/1.75*(n.boundingBox.max.y-n.boundingBox.min.y);Wt(l,{ust:`#define KAT ${t}.
#define BOY ${c.toFixed(6)}
attribute vec4 aTuy; varying float vBoy,vKat; varying vec3 vTel;
`,alt:`#define TUY
uniform sampler2D uTel;
`,tepe:[["#include <begin_vertex>",`#include <begin_vertex>
vKat=(float(gl_InstanceID)+1.)/KAT; vBoy=aTuy.w; { vec3 tn=normalize(normal), yat=aTuy.xyz*1.125+vec3(0.,-.16,0.); yat-=tn*dot(yat,tn); transformed+=(tn*vKat*(1.-.28*vKat)+yat*(vKat*vKat*.55+vKat*.45))*aTuy.w*BOY; vTel=mat3(modelMatrix)*(mat3(skinMatrix)*(tn*(1.-.56*vKat)+yat*(.45+1.1*vKat))); }`]],yuz:[["#include <map_fragment>",`#include <map_fragment>
{ if(vBoy<.05)discard; vec2 tu=vMapUv*9.,to=texture2D(uTel,tu).ba*2.-1.; vec4 q=texture2D(uTel,tu-to*(vKat*vKat*.033)); float w=max(fwidth(q.r)*.9,.05),al=clamp((q.r-vKat)/w+.5,0.,1.); if(al<.2)discard; diffuseColor.a=al; pTon=q.g;
 float uz=smoothstep(.10,.50,vBoy); diffuseColor.rgb*=mix(mix(.88,.70,uz),mix(1.12,1.30,uz),q.g)*mix(mix(.66,.26,uz),mix(1.08,1.16,uz),smoothstep(0.,.85,vKat)); }`]]},"tuy"+t+c.toFixed(6));let u=l.onBeforeCompile;l.onBeforeCompile=h=>{u(h),h.uniforms.uTel={value:dS()}};let f=new $s(o,l);f.position.copy(s.position),f.quaternion.copy(s.quaternion),f.scale.copy(s.scale),f.bind(s.skeleton,s.bindMatrix),f.bindMode=s.bindMode,f.morphTargetInfluences=s.morphTargetInfluences,f.morphTargetDictionary=s.morphTargetDictionary,f.frustumCulled=!1,f.receiveShadow=!0,s.parent.add(f)}var Co=class Co{constructor(e,t){this.kok=new Mt,this.ic=new Mt,this.kok.add(this.ic),this.ad="idle",this.yaw=0,this.bel=1,this.giy(e),t.add(this.kok)}static hazirla(e,t=1.75){if(e.beden)return e.beden;let n=[],i=e.scene;i.updateMatrixWorld(!0);let r=new rn().setFromObject(i),a=r.getSize(new N),o=t/a.y;i.scale.multiplyScalar(o),i.position.y=-r.min.y*o,i.traverse(u=>{if(u.isMesh){u.castShadow=!0,u.receiveShadow=!0,u.frustumCulled=!1;let f=u.material,h=new Rt({map:f.map,color:f.color,normalMap:f.normalMap,normalScale:f.normalScale});h.map&&(h.map.anisotropy=4);let d=!!u.geometry.attributes.uv1;d&&(u.geometry.setAttribute("aIsl",u.geometry.attributes.uv1),u.geometry.deleteAttribute("uv1")),h.map&&(h.map.anisotropy=8);let m=!!u.geometry.attributes._tuy;m&&(u.geometry.setAttribute("aTuy",u.geometry.attributes._tuy),u.geometry.deleteAttribute("_tuy"),n.push([u,f.map])),Wt(h,{ust:`#define DERI
attribute vec2 aIsl; varying float vIsl,vBoy;
`+(m?`attribute vec4 aTuy;
`:""),alt:`#define DERI
varying float vBoy;
`,tepe:[["#include <begin_vertex>",`#include <begin_vertex>
vIsl = ${d?"aIsl.x":"0."}; vBoy = ${m?"aTuy.w":"0."};`]],yuz:[["#include <map_fragment>",`#include <map_fragment>
pPu = mix(.48, 1., clamp(vBoy * 6., 0., 1.)); diffuseColor.rgb *= 1. - .30 * smoothstep(.05, .5, vBoy);`],["#include <normal_fragment_maps>",`#include <normal_fragment_maps>
pAo = mix(.70, 1., clamp((vec4(normal, 0.) * viewMatrix).y * .5 + .7, 0., 1.));`]]},"deri"+(d?1:0)+(m?1:0)),u.material=h}});for(let[u,f]of n)pS(u,f,Co.kat);let l=new ao(i),c={};for(let u of e.animations){let f=l.clipAction(u);c[u.name]=f,f.enabled=!0,f.setEffectiveWeight(0),f.play()}return e.beden={m:i,mik:l,kl:c}}giy(e,t){let n=Co.hazirla(e);this.b&&this.ic.remove(this.b.m),this.b=n,this.ic.add(n.m),this.mik=n.mik,this.kl=n.kl,this.w={},this.tek=null;for(let i in this.kl)this.kl[i].setEffectiveWeight(i==="idle"?1:0);this.mik.update(0),t&&(this.bel=0)}don(){this.oyna("jump",.95),this.dn=0}oyna(e,t=1){let n=this.kl[e];n&&(n.reset(),n.setLoop(Ic,1),n.clampWhenFinished=!0,n.timeScale=t,n.setEffectiveWeight(0),n.play(),this.tek={ad:e,kalan:n.getClip().duration/t-.22})}tazele(e,t,n,i,r){let a=Math.abs(t),o="idle",l=1;n==="y"?a>.35&&(o=a>3.4?"run":"walk",l=o==="run"?Ye(a/5.2,.8,1.9):Ye(a/1.7,.6,1.9),this.tek=null):n==="d"&&(o="walk",l=.75+Ye(a/5)*.8),this.tek&&(this.tek.kalan-=e,this.tek.kalan<=0?this.tek=null:o=this.tek.ad);for(let f in this.kl){let h=f===(this.kl[o]?o:"idle")?1:0;this.w[f]=Cn(this.w[f]??(f==="idle"?1:0),h,11,e),this.kl[f].setEffectiveWeight(this.w[f]<.004?0:this.w[f])}if(!this.tek&&this.kl[o]&&(this.kl[o].timeScale=l),this.mik.update(e),this.bel<1){this.bel=Math.min(1,this.bel+e/.55);let f=this.bel-1,h=1+2.7*f*f*f+1.7*f*f,d=Math.min(1,this.bel*5);this.ic.scale.set((2-h)*d,Math.max(.01,h)*d,(2-h)*d),this.bel===1&&this.ic.scale.set(1,1,1)}let c=i-this.yaw;c=Math.atan2(Math.sin(c),Math.cos(c)),this.yaw+=c*(1-Math.exp(-(n==="y"?9:5)*e)),this.dn>=0&&(this.dn+=e/1.3)>=1&&(this.dn=-1),this.kok.rotation.y=this.yaw+(this.dn>=0?Ht(this.dn)*12.566:0);let u=n==="d"?1.18-r*.7:0;this.ic.rotation.x=Cn(this.ic.rotation.x,u*Ye(a/1.2+.15),4,e),this.ic.position.y=Cn(this.ic.position.y,n==="d"?-.7+.5*this.ic.rotation.x:0,4,e),n!=="s"&&(this.ic.rotation.z=Cn(this.ic.rotation.z,n==="d"?Ye(-c*.5,-.35,.35):0,7,e))}};ip(Co,"kat",12);var Cs=Co;var Io=class{constructor(e,t,n){let i=Cs.hazirla(e,n);this.kok=new Mt,this.kok.add(i.m),t.add(this.kok),this.mik=i.mik,this.kl=i.kl,this.w={},this.ad="dur";for(let r in this.kl)this.w[r]=r==="dur"?1:0,this.kl[r].setEffectiveWeight(this.w[r]);this.mik.update(Math.random()*5)}tazele(e){for(let t in this.kl)this.w[t]=Cn(this.w[t],t===this.ad?1:0,9,e),this.kl[t].setEffectiveWeight(this.w[t]<.004?0:this.w[t]);this.mik.update(e)}};var kg=`#include <project_vertex>
      { vec4 w = vec4(transformed, 1.); vec3 k = objectNormal;
#ifdef USE_INSTANCING
w = instanceMatrix * w; k = mat3(instanceMatrix) * k;
#endif
vRw = (modelMatrix * w).xyz; vRn = mat3(modelMatrix) * k; }`,mS=(s,e)=>`#include <map_fragment>
      float gri = dot(diffuseColor.rgb, vec3(.35, .5, .15)); diffuseColor.rgb = mix(mix(vec3(gri) * vec3(.86, .96, .98), diffuseColor.rgb, ${e}), diffuseColor.rgb * ${s}, uCanli);
      { float k1 = texture2D(uGur, vRw.xz / 5.5 + uZaman * vec2(.021, .013)).g, k2 = texture2D(uGur, vRw.xz / 4.7 - uZaman * vec2(.017, .023)).g, kq = max(1. - abs(k1 - k2) * 2.4, 0.); diffuseColor.rgb += (diffuseColor.rgb * .8 + vec3(.10, .15, .13)) * (pow(kq, 4.) * .55 + pow(kq, 16.) * .7) * smoothstep(-.1, .7, normalize(vRn).y) * (1. - smoothstep(-1.2, .1, vRw.y)); }`,Ug={sakayik:`#include <begin_vertex>
      { vec3 o = vec3(0.);
#ifdef USE_INSTANCING
o = instanceMatrix[3].xyz;
#endif
float h = smoothstep(.06, .5, length(position)); vec3 q = position * 5. + o; transformed += vec3(sin(uZaman * 1.3 + q.x + q.z), sin(uZaman * 1.7 + q.y) * .35, cos(uZaman * 1.1 + q.z * 1.2)) * .055 * h * h; }`,cayir:`#include <begin_vertex>
      { vec3 o = vec3(0.);
#ifdef USE_INSTANCING
o = instanceMatrix[3].xyz;
#endif
float h = position.y * position.y; transformed.x += (sin(uZaman * .9 + o.x * .7 + position.y * 2.2) * .22 + .10) * h; transformed.z += cos(uZaman * .7 + o.z * .8 + position.y * 1.8) * .16 * h; }`,balik:`#include <begin_vertex>
      { float s = clamp((.47 - position.z) , 0., 1.1), f = uZaman * 7.5 + modelMatrix[3].x * .6 + modelMatrix[3].y * 3.; transformed.x += sin(f - s * 4.2) * (.012 + .095 * s * s); float yan = smoothstep(.10, .24, abs(position.x)); transformed.y += sin(f * .8) * yan * .05; }`,kaplumbaga:`#include <begin_vertex>
      { float f = uZaman * 1.5, on = smoothstep(.34, 1., abs(position.x)) * smoothstep(-.35, .05, position.z), ar = (1. - smoothstep(-.72, -.40, position.z)) * smoothstep(.12, .3, abs(position.x)); transformed.y += sin(f) * .34 * on * on + sin(f * 1.0 + 1.6) * .07 * ar; transformed.z += cos(f) * .16 * on * on; }`,balina:`#include <begin_vertex>
      { float s = clamp((6.56 - position.z) / 14.4, 0., 1.), f = uZaman * .85, y = smoothstep(1.5, 4.8, abs(position.x)) * (1. - smoothstep(.45, .6, s)); transformed.y += sin(f - s * 2.6) * 1.35 * s * s * s + sin(f * .7 + .6) * .55 * y * y; }`};function da(s,e){let t=s.clone();return Wt(t,{ust:`varying vec3 vRw, vRn;
`,alt:`varying vec3 vRw, vRn;
`,tepe:[["#include <project_vertex>",kg],...Ug[e]?[["#include <begin_vertex>",Ug[e]]]:[]],yuz:[["#include <map_fragment>",mS(...e==="balik"||e==="kaplumbaga"||e==="balina"?["1.12","1.12"]:e==="kaya"?["1.05",".45"]:["1.22",".26"])]]},"resif"+(e||"")),t}function Fg(){let s=[],e=[],t=[],n=[],a=0,o=[[0,.4],[.12,.394],[.23,.366],[.325,.318],[.4,.25],[.448,.17],[.47,.09],[.476,.03],[.468,-.02]],l=d=>{let m=d*8,v=Math.min(7,Math.floor(m)),p=m-v;return[o[v][0]+(o[v+1][0]-o[v][0])*p,o[v][1]+(o[v+1][1]-o[v][1])*p]};for(let d=0;d<=16;d++)for(let m=0;m<=48;m++){let v=d/16,p=m/48*6.28319,[g,y]=l(v),w=Math.max(0,v-.62)/.38,S=g*(1+.045*w*Math.cos(p*16));s.push(Math.cos(p)*S,y-.02*w*Math.cos(p*16),Math.sin(p)*S);let[b,_]=l(Math.min(1,v+.02)),[x,M]=l(Math.max(0,v-.02)),R=b-x,E=_-M,P=Math.hypot(R,E)||1;e.push(Math.cos(p)*-E/P,R/P,Math.sin(p)*-E/P),t.push(p,v)}for(let d=0;d<16;d++)for(let m=0;m<48;m++){let v=d*49+m;n.push(v,v+1,v+48+1,v+1,v+48+2,v+48+1)}a=833;let c=(d,m,v,p,g,y,w)=>{for(let S=0;S<=y;S++){let b=S/y,_=g*(1-b*.85)*(1+w*.5*Math.sin(b*34)),x=Math.cos(d)*m*(1-.25*b),M=Math.sin(d)*m*(1-.25*b);for(let R of[-1,1])s.push(x-Math.sin(d)*_*R,v-p*b,M+Math.cos(d)*_*R),e.push(Math.cos(d),.3,Math.sin(d)),t.push(d+w*10,1.001+b*.998);S&&n.push(a+S*2-2,a+S*2-1,a+S*2,a+S*2-1,a+S*2+1,a+S*2)}a+=(y+1)*2};for(let d=0;d<4;d++)c(d*1.5708+.4,.09,.16,.95,.055,22,1);for(let d=0;d<26;d++)c(d*.24166,.45,-.01,.85+.55*(d*5%7)/7,.0055,14,0);let u=new ct;u.setAttribute("position",new Ne(s,3)),u.setAttribute("normal",new Ne(e,3)),u.setAttribute("uv",new Ne(t,2)),u.setAttribute("aU",new Ne(t,2)),u.setIndex(n);let f=new Rt({color:16777215,transparent:!0,depthWrite:!1,side:bt});Wt(f,{ust:`attribute vec2 aU; varying vec2 vU; varying vec3 vRw, vRn;
`,alt:`varying vec2 vU; varying vec3 vRw, vRn;
`,tepe:[["#include <begin_vertex>",`#include <begin_vertex>
      { vU = aU; float o = modelMatrix[3].x * 1.7, p = sin(uZaman * 1.9 + o), et = smoothstep(.25, 1., min(aU.y, 1.)); transformed.xz *= 1. + .15 * p * et; transformed.y -= .055 * p * et; if (aU.y > 1.) { float t = aU.y - 1.; transformed.x += sin(uZaman * 1.5 + o - t * 5. + aU.x * 2.) * .13 * t; transformed.z += cos(uZaman * 1.2 + o - t * 4. + aU.x * 3.) * .13 * t; transformed.y += .10 * p * t; } }`],["#include <project_vertex>",kg]],yuz:[["#include <map_fragment>",`#include <map_fragment>
      { vec3 g = normalize(cameraPosition - vRw); float f = 1. - abs(dot(normalize(vRn), g)); if (vU.y <= 1.) { float cz = .5 + .5 * cos(vU.x * 32.), ha = (1. - smoothstep(.0, .05, abs(length(vec2(vU.y - .30, (abs(fract(vU.x / 1.5708 + .25) - .5)) * .62)) - .105) - .012)); diffuseColor.rgb = mix(vec3(.86, .52, .82), vec3(1., .86, .97), f * f); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72, .22, .55), ha * .75); diffuseColor.a = clamp(.20 + .62 * f * f + ha * .45 + .10 * cz * smoothstep(.35, .95, vU.y) + smoothstep(.93, 1., vU.y) * .30, 0., .92); } else { float t = vU.y - 1.; diffuseColor.rgb = mix(vec3(1., .80, .93), vec3(.80, .42, .74), t); diffuseColor.a = (vU.x > 9. ? .62 : .55) * (1. - t * .85); } }`]]},"denizanasi");let h=new ot(u,f);return h.renderOrder=3,h}function gS(){let s=[],e=[],t=[],n=[],i=0;for(let a=0;a<9;a++){let o=a*2.4,l=.05+.013*a,c=.62+.38*(a*7%9)/9,u=.022+.004*(a%3),f=.16+.05*(a%4),h=Math.cos(o),d=Math.sin(o),m=o+1.2+a*.3,v=Math.cos(m),p=Math.sin(m);for(let g=0;g<=6;g++){let y=g/6,w=u*(1-y**2.4*.93),S=h*(l+f*y*y),b=c*y,_=d*(l+f*y*y);for(let x of[-1,1])s.push(S+v*w*x,b,_+p*w*x),e.push(h*.35-p*.5,.75,d*.35+v*.5),t.push(x*.5+.5,y);g&&n.push(i+g*2-2,i+g*2-1,i+g*2,i+g*2-1,i+g*2+1,i+g*2)}i+=14}let r=new ct;return r.setAttribute("position",new Ne(s,3)),r.setAttribute("normal",new Ne(e,3)),r.setAttribute("uv",new Ne(t,2)),r.setIndex(n),r}function xS(){let t=new Uint8Array(16384);for(let i=0;i<128;i++)for(let r=0;r<32;r++){let a=i/128,o=Math.abs(r/31-.5)*2,l=.86+.14*Math.cos(r*2.1)-(o<.1?.1:0),c=(i*32+r)*4;t[c]=(44+96*a*a)*l,t[c+1]=(78+92*a)*l,t[c+2]=(34+18*a)*l,t[c+3]=255}let n=new ai(t,32,128);return n.colorSpace=_t,n.magFilter=St,n.minFilter=Nn,n.generateMipmaps=!0,n.needsUpdate=!0,da(new Rt({map:n,side:bt}),"cayir")}function Og(s,{r:e,C:t,yer:n,acik:i,az:r,duz:a}){let o={},l={},c;for(let x of["dalli","kaya","sunger","beyin","tabla","sakayik"])s["d_"+x].traverse(M=>{M.isMesh&&(o[x]=a(M),c=M.material)}),l[x]=[];l.cayir=[],o.cayir=gS();let u=new Dt,f=(x,M,R,E,P,F=[0,0],D=1)=>{u.position.set(M,R,-E),u.rotation.set(F[0],e()*6.283,F[1]),u.scale.set(P,P*D,P),u.updateMatrix(),l[x].push(u.matrix.clone())},h=new oo,d=new ot(o.kaya,new ri),m=[];for(let x=0;x<110&&m.length<(r?13:25);x++){let M=x*2.4+e(),R=3+Math.sqrt(e())*11.5,E=t[0]+Math.cos(M)*R,P=t[1]+Math.sin(M)*R,F=n(E,P),D=1+e()*1.25;F>-2.6||!i(E,P,F,D*1.25,D*1.5)||m.some(k=>Math.hypot(k[0]-E,k[1]-P)<1.55)||(f("kaya",E,F-.16*D,P,D,[(e()-.5)*.2,(e()-.5)*.2],.85+e()*.4),m.push([E,P,D,l.kaya.at(-1)]))}let v=["dalli","tabla","sakayik","sunger","beyin","dalli","sakayik"],p=["beyin","dalli","sunger","tabla","cayir","dalli","cayir","sakayik"],g=0,y=0;for(let[x,M,R,E]of m){d.matrixAutoUpdate=!1,d.matrix.copy(E),d.updateMatrixWorld(!0);for(let P=0;P<(r?2:3);P++){let F=e()*6.283,D=R*(.12+.42*e()),k=x+Math.cos(F)*D,O=M+Math.sin(F)*D;h.set(new N(k,4,-O),new N(0,-1,0));let I=h.intersectObject(d)[0];if(!I)continue;let L=v[g++%7],V=(L==="sakayik"?.62:L==="beyin"?.46:.58)*(.8+e()*.5);i(k,O,I.point.y,V*.7,V)&&f(L,k,I.point.y-.05*V,O,V,[(e()-.5)*.3,(e()-.5)*.3])}for(let P=0;P<(r?3:5);P++){let F=e()*6.283,D=R*(.95+e()*.9),k=x+Math.cos(F)*D,O=M+Math.sin(F)*D,I=n(k,O),L=p[y++%8],V=(L==="cayir"?.8:1)*(.75+e()*.75);if(!(I>-2.5||!i(k,O,I,V*.75,V)))if(L==="cayir")for(let G=0;G<7;G++){let Y=k+(e()-.5)*1.3,X=O+(e()-.5)*1.3;f("cayir",Y,n(Y,X)-.03,X,.55+e()*.75)}else f(L,k,I-.04*V,O,V)}}for(let x=0;x<(r?40:90);x++){let M=e()*6.283,R=2+Math.sqrt(e())*14,E=t[0]+Math.cos(M)*R,P=t[1]+Math.sin(M)*R,F=n(E,P);F<-2.4&&f("cayir",E,F-.03,P,.4+e()*.7)}let w=xS(),S=da(c,""),b=da(c,"sakayik"),_=da(c,"kaya");return Object.entries(l).filter(([,x])=>x.length).map(([x,M])=>{let R=new En(o[x],x==="cayir"?w:x==="sakayik"?b:x==="kaya"?_:S,M.length);return M.forEach((E,P)=>R.setMatrixAt(P,E)),R.computeBoundingSphere(),R.castShadow=x!=="cayir",R.receiveShadow=!0,R.name="resif_"+x,R})}var hn=(s=null)=>({value:s});Object.assign(ve,{tGok:hn(),tKum:hn(),tKumN:hn(),tKaya:hn(),tKayaN:hn(),tDalga:hn(),tCakil:hn(),tCakilN:hn(),tKopuk:hn(),tIsik:hn(),tOdun:hn(),kara:hn(),kare:hn(new at),gunR:hn(new Me(1,.925,.8)),atesP:hn(new at(0,0,0,0)),sade:hn(0),aksamR:hn(new Me(.1,.13,.3))});var zg={tGok:"gok",tKum:"kum",tKumN:"kum_n",tKaya:"kaya",tKayaN:"kaya_n",tDalga:"dalga",tKopuk:"kopuk",tIsik:"isik",tOdun:"odun",tCakil:"cakil",tCakilN:"cakil_n"},Bg=new Set(["tGok","tKum","tKaya","tCakil"]),qf=new Me(1,.925,.8),Yf=4.6,Gg=`
vec3 pofiTon(vec3 c){vec3 a=vec3(dot(c,vec3(.59719,.35458,.04823)),dot(c,vec3(.07600,.90834,.01566)),dot(c,vec3(.02840,.13383,.83777)));
  a=(a*(a+.0245786)-.000090537)/(a*(.983729*a+.4329510)+.238081);c=clamp(vec3(dot(a,vec3(1.60475,-.53108,-.07367)),dot(a,vec3(-.10208,1.10813,-.00605)),dot(a,vec3(-.00327,-.07276,1.07602))),0.,1.);
  float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,1.22),0.);vec3 g=sqrt(c);g=mix(g,g*g*(3.-2.*g),.20);return g*g;}`,Yc=`#ifndef PAMB
#define PAMB
vec3 pofiAmb(vec3 n){vec4 k=vec4(n.x,n.y,-n.z,1.);return max(vec3(dot(vec4(-.027,.061,.048,.447),k),dot(vec4(-.018,.141,.024,.484),k),dot(vec4(.002,.293,-.021,.534),k)),0.);}
#endif
`;qe.tonemapping_pars_fragment=qe.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",Gg+`
vec3 CustomToneMapping( vec3 color ) { return pofiTon( color ); }`);qe.lights_pars_begin=Yc+qe.lights_pars_begin.replace(/vec3 getHemisphereLightIrradiance\([^)]*\)\s*\{[\s\S]*?\n\t?\}/,"vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) { return pofiAmb( inverseTransformDirection( normal, viewMatrix ) ) * hemiLight.skyColor * PI; }");var Kf=`vec3 pofiYesil(vec3 c){float ex=clamp((c.g-max(c.r,c.b))/max(c.g,.02)*2.2,0.,1.);return mix(c,vec3(c.g*.60+c.r*.22,c.g*.86,c.g*.20+c.b*.25),ex*.85);}
`,Is=`
#ifndef EKLI
uniform float uZaman,uAksam,uDalis;uniform sampler2D uGur;
#endif
uniform float sade;uniform vec3 uG,gunR,aksamR;uniform vec4 kare,atesP;uniform sampler2D tGok,kara;
float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float gz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1.,0.)),f.x),mix(hh(i+vec2(0.,1.)),hh(i+vec2(1.,1.)),f.x),f.y);}
vec2 don(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(c*p.x-s*p.y,s*p.x+c*p.y);}
vec3 gokRenk(vec3 d,float lod){float k=asin(clamp(d.y,0.,1.))/1.5707963;vec2 u=vec2(atan(d.x,-d.z)/6.2831853-.204,clamp((-.45+sqrt(.2025+2.2*k))/1.1,.010,.998));vec3 c=textureLod(tGok,u,lod).rgb*2.;float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,1.22),0.);
  if(uAksam<=0.)return c;float g=max(dot(normalize(vec3(d.x,max(d.y,0.),d.z)),uG),0.);float par=l/max(dot(textureLod(tGok,u,6.).rgb*2.,vec3(.2126,.7152,.0722)),.05);vec3 a=mix(vec3(1.15,.50,.24),mix(vec3(.62,.30,.30),vec3(.13,.13,.29),smoothstep(.16,.75,d.y)),smoothstep(0.,.26,d.y))*mix(.75,1.35,clamp(par*.5,0.,1.));a+=vec3(1.6,.62,.18)*(pow(g,6.)*.35+pow(g,60.)*.9);return mix(c,a,uAksam);}
vec2 karaAt(vec2 p){vec2 u=(p-kare.xy)*kare.zw,k=clamp(u,.004,.996);vec2 r=textureLod(kara,k,0.).rg;return vec2(r.x,r.y+length((u-k)/abs(kare.zw)));}
// k\xF6\u015Fesiz okuma (k\xFCbik, d\xF6rt okuma): su kenar\u0131 arazinin \xFC\xE7genlerini g\xF6stermesin
vec2 karaYum(vec2 p){vec2 u=(p-kare.xy)*kare.zw,k=clamp(u,.006,.994),b=vec2(textureSize(kara,0)),x=k*b-.5,i=floor(x),f=x-i,f2=f*f,f3=f2*f,w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f2+3.*f3)/6.,w3=f3/6.,w2=1.-w0-w1-w3,g0=w0+w1,g1=w2+w3,h0=(i-.5+w1/g0)/b,h1=(i+1.5+w3/g1)/b;
  vec2 a=mix(textureLod(kara,vec2(h1.x,h0.y),0.).rg,textureLod(kara,h0,0.).rg,g0.x),c=mix(textureLod(kara,h1,0.).rg,textureLod(kara,vec2(h0.x,h1.y),0.).rg,g0.x),r=mix(c,a,g0.y);return vec2(r.x,r.y+length((u-k)/abs(kare.zw)));}
float derin(vec2 h,vec2 p){vec2 u=abs((p-kare.xy)*kare.zw-.5)*2.;float s=h.y,d=.060*min(s,10.)+.55*smoothstep(7.,26.,s)+1.5*smoothstep(24.,60.,s)+3.8*smoothstep(55.,120.,s)+9.*smoothstep(110.,200.,s);return mix(-h.x,max(d,-h.x),smoothstep(.86,.99,max(u.x,u.y)));}
#define TT 7.4
float evre(vec2 p){return uZaman/TT+gz(p*.045)*.55+gz(p*.13+7.)*.16;}
vec3 vurus(float a){float n=floor(a);return vec3(n,a-n,.62+.38*fract(sin(n*12.98)*43758.5));}
float kabar(float e){vec3 b=vurus(e);return -.030+.190*b.z*(b.y<.30?sin(b.y/.30*1.5708):.5+.5*cos((b.y-.30)/.70*3.14159));}
vec3 hava(vec3 c,vec3 w){vec3 e=w-cameraPosition;float m=length(e),k=1./5200.;vec3 d=e/max(m,.001);return mix(c,gokRenk(normalize(vec3(d.x,max(d.y,.012),d.z)),5.),clamp(1.-exp(-m*k*(1.+m*k*.6)),0.,1.));}
vec3 em(float d,float vy){return exp(-vec3(.40,.062,.040)*(min(d/max(vy*.75+.25,.08),60.)+d*.9));}
float ggx(float nh,float r){float a=r*r,a2=max(a*a,1e-4),d=nh*nh*(a2-1.)+1.;return a2/(3.14159*d*d);}
vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}
vec3 ambK(){return mix(vec3(1.),vec3(.46,.36,.52),uAksam);}
#define SUR vec3(.012,.150,.205)
`+Yc+`#ifndef TONE_MAPPING
`+Gg+`
#endif
`,Kc=`
uniform sampler2D tKaya,tKayaN;
vec3 tas(vec3 w,inout vec3 n,float yos,out float ao,out float pu){vec3 a=abs(n),g=normalize(n);vec2 kay=vec2(gz(w.xz*.11+w.y*.07),gz(w.zx*.09+5.))*.35;vec3 q=a-min(a.x,min(a.y,a.z));q=q*q*q;bool X=a.x<=a.y&&a.x<=a.z,Y=!X&&a.y<=a.z;
  vec2 u1=X?w.xz:w.zy,u2=X?w.xy:(Y?w.xy:w.xz);float w1=X?q.y:q.x,w2=X?q.z:(Y?q.z:q.y),k=w1/max(w1+w2,1e-5);vec2 x1=dFdx(u1),y1=dFdy(u1),x2=dFdx(u2),y2=dFdy(u2);vec3 c1=vec3(0.),c2=c1,s1=c1,s2=c1,d1=vec3(.5,.5,1.),d2=d1;float yk=clamp(1.6-length(cameraPosition-w)/9.,0.,1.)*(1.-sade);
  if(k>.03){c1=textureGrad(tKaya,u1/5.2+kay,x1/5.2,y1/5.2).rgb;s1=textureGrad(tKayaN,u1/5.2+kay,x1/5.2,y1/5.2).xyz;if(yk>.01)d1=textureGrad(tKayaN,u1/1.15,x1/1.15,y1/1.15).xyz;}
  if(k<.97){c2=textureGrad(tKaya,u2/5.2+kay,x2/5.2,y2/5.2).rgb;s2=textureGrad(tKayaN,u2/5.2+kay,x2/5.2,y2/5.2).xyz;if(yk>.01)d2=textureGrad(tKayaN,u2/1.15,x2/1.15,y2/1.15).xyz;}
  k=clamp((k-.5)*2.2+.5+(s1.z-s2.z)*.6,0.,1.);vec3 c=mix(c2,c1,k);float oy=mix(s2.z,s1.z,k),ince=mix(d2.z,d1.z,k);vec2 e1=(s1.xy-.5)*2.+(d1.xy-.5)*1.1*yk,e2=(s2.xy-.5)*2.+(d2.xy-.5)*1.1*yk;
  vec3 b1=X?vec3(e1.x,0.,e1.y):vec3(0.,e1.y,e1.x),b2=X?vec3(e2.x,e2.y,0.):(Y?vec3(e2.x,e2.y,0.):vec3(e2.x,0.,e2.y));n=normalize(g-mix(b2,b1,k)*.95);ao=mix(.35,1.,oy)*mix(1.,.55+.45*ince,yk);pu=mix(.62,.86,oy);
  float bu=gz(w.xz*.16+w.y*.11);c*=mix(vec3(.80,.80,.82),vec3(1.14,1.09,1.),bu);float mk=smoothstep(.50,.78,n.y*.55+g.y*.25+(gz(w.xz*.9+w.y*.6)-.5)*.55+(.75-oy)*.35)*yos;vec3 mc=mix(vec3(.030,.046,.010),vec3(.110,.135,.036),clamp(oy*.6+ince*.5-.1,0.,1.))*mix(.8,1.25,bu);c=mix(c,mc,mk*.92);pu=mix(pu,.95,mk);return c;}
`,Vg=`uniform sampler2D tIsik;
float isikAg(vec3 w){vec2 q=w.xz+uG.xz/max(uG.y,.2)*w.y;float a=texture2D(tIsik,q*.34+uZaman*vec2(.032,.021)).r,b=texture2D(tIsik,q*.41-uZaman*vec2(.027,.036)+.4).g;return min(a,b)*2.6+a*b*1.2;}
`,Hg=`
uniform sampler2D tKum,tKumN;
${Vg}
vec3 kumRenk(vec2 p,float yk,out vec2 eg,out float pu){vec2 u1=p/2.4,u2=don(p,1.07)/3.7+.37;float k=smoothstep(.38,.62,gz(p*.55+11.));vec3 c=mix(texture2D(tKum,u1).rgb,texture2D(tKum,u2).rgb,k),n1=texture2D(tKumN,u1).xyz,n2=texture2D(tKumN,u2).xyz;eg=mix(n1.xy*2.-1.,don(n2.xy*2.-1.,-1.07),k)*yk;pu=mix(n1.z,n2.z,k);return c*mix(vec3(1.),texture2D(tKum,don(p,.4)/17.).rgb/vec3(.45,.36,.25)*.82,.35);}
`,Wg=`
uniform sampler2D tCakil,tCakilN;
void cakil(vec2 p,float yog,float ya,vec3 L,inout vec3 c,inout vec3 n,inout float pu,inout float oy){vec2 u=p/1.7;vec3 t=texture2D(tCakilN,u).rgb;vec4 q=texture2D(tCakil,u);float v=(1.-smoothstep(yog-.03,yog+.03,t.b))*smoothstep(.05,.18,q.a)*ya;
vec3 g=texture2D(tCakilN,u+L.xz*.016).rgb;float go=(1.-smoothstep(yog-.03,yog+.03,g.b))*(1.-v)*ya;c*=1.-.42*go;c=mix(c,q.rgb*mix(.80,1.06,smoothstep(.2,.8,q.a)),v);n=normalize(n+vec3(1.-2.*t.r,0.,1.-2.*t.g)*1.15*v);pu=mix(pu,.58,v);oy*=mix(1.,.72+.28*smoothstep(.1,.5,q.a),v);}
`,Ps=()=>({uZaman:ve.zaman,uAksam:ve.aksam,uDalis:ve.dalis,sade:ve.sade,uG:ve.gunes,gunR:ve.gunR,aksamR:ve.aksamR,kare:ve.kare,atesP:ve.atesP,tGok:ve.tGok,kara:ve.kara,uGur:ve.gurultu,uOkti:ve.okti,tKum:ve.tKum,tKumN:ve.tKumN,tIsik:ve.tIsik,tKaya:ve.tKaya,tKayaN:ve.tKayaN,tCakil:ve.tCakil,tCakilN:ve.tCakilN});function Xg(s){let{nx:e,nz:t,h:n,st:i}=s,r=e*t,a=1e6,o=h=>{let d=new Float32Array(r).fill(a);for(let p=0;p<t;p++)for(let g=0;g<e;g++){let y=p*e+g,w=n[y];if(w<0!==h){d[y]=0;continue}for(let[S,b]of[[y+1,g<e-1],[y-1,g>0],[y+e,p<t-1],[y-e,p>0]])b&&n[S]<0!==h&&(d[y]=Math.min(d[y],Math.abs(w)/Math.max(Math.abs(w)+Math.abs(n[S]),1e-4)*i))}let m=Math.SQRT2*i,v=(p,g,y)=>{d[g]+y<d[p]&&(d[p]=d[g]+y)};for(let p=0;p<2;p++){for(let g=0;g<t;g++)for(let y=0;y<e;y++){let w=g*e+y;y&&v(w,w-1,i),g&&(v(w,w-e,i),y&&v(w,w-e-1,m),y<e-1&&v(w,w-e+1,m))}for(let g=t-1;g>=0;g--)for(let y=e-1;y>=0;y--){let w=g*e+y;y<e-1&&v(w,w+1,i),g<t-1&&(v(w,w+e,i),y<e-1&&v(w,w+e+1,m),y&&v(w,w+e-1,m))}}return d},l=o(!0),c=o(!1),u=new Uint16Array(r*2);for(let h=0;h<r;h++)u[h*2]=ea.toHalfFloat(n[h]),u[h*2+1]=ea.toHalfFloat(n[h]<0?l[h]:-c[h]);let f=new ai(u,e,t,Vi,Xn);return f.magFilter=f.minFilter=St,f.needsUpdate=!0,f}ff.u=Ps;var vS=`
float pPu=.84,pF=.04,pTr=0.,pAo=1.;
vec3 pofiHava(vec3 c,vec3 w,vec3 V,float sh){float uz=distance(cameraPosition,w);
  if(uDalis>.5){c*=1.+(isikAg(w)*.30-.06)*sh;return mix(c*vec3(.95,1.03,1.05),SUR,1.-exp(-uz*.036));}
  if(w.y<-.02)c*=em(-w.y,V.y);return hava(c,w);}
vec3 pofiIsik(vec3 c,vec3 n,vec3 w,float sh){vec3 V=normalize(cameraPosition-w),L=uG,ak=ambK();float nl=dot(n,L),nv=max(dot(n,V),.03),nd=clamp(nl,0.,1.)*sh;vec3 col=c*(gunR*nd/3.14159+pofiAmb(n)*ak*pAo*(1.35-.35*sh));vec3 H=normalize(V+L);float nh=clamp(dot(n,H),0.,1.),vh=1.-clamp(dot(V,H),0.,1.);vec3 R=reflect(-V,n);
#ifdef TUY
  { vec3 tT=normalize(vTel);float tl=dot(tT,L),df=clamp((nl+.30)/1.30,0.,1.)*mix(1.,sqrt(clamp(1.-tl*tl,0.,1.)),.45);col=c*(gunR*df*sh/3.14159+pofiAmb(n)*ak*mix(.50,1.12,vKat));
    vec3 tH=normalize(V+L);float t1=dot(normalize(tT+n*(.10+.22*(pTon-.5))),tH),t2=dot(normalize(tT-n*(.12+.22*(pTon-.5))),tH),is=clamp(nl*1.6+.35,0.,1.)*sh*vKat;
    col+=gunR*is*(.030*pow(clamp(1.-t1*t1,0.,1.),40.)+c*.42*pow(clamp(1.-t2*t2,0.,1.),9.));
    col+=(gunR*sh*pow(clamp(dot(-V,L)*.5+.5,0.,1.),3.)*.55+pofiAmb(vec3(0.,1.,0.))*ak*.45)*c*pow(1.-nv,2.5)*vKat; }
#endif
  { vec3 q=atesP.xyz-w;float m=dot(q,q);col+=c*vec3(1.,.42,.13)*atesP.w*(max(dot(n,q/sqrt(m+.01)),0.)+.12)/(1.+m); }
#ifdef DERI
  float isl=clamp(vIsl,0.,1.),de=clamp(1.-isl*1.6,0.,1.),pu=mix(pPu,.060,isl),w2=.42;
  col+=c*gunR/3.14159*(clamp((nl+w2)/(1.+w2),0.,1.)-clamp(nl,0.,1.))*vec3(.68,.21,.09)*de*mix(.30,1.,sh);col+=c*pofiAmb(vec3(0.,1.,0.))*ak*pow(1.-nv,3.)*.55*de*pAo;
  float F=(.035+(max(1.-pu,.035)-.035)*pow(1.-nv,5.))*pAo;col+=gunR*min(ggx(nh,pu)*.25/max(nv,.25),14.)*nd*(.035+.965*pow(vh,5.));
  col=mix(col,gokRenk(normalize(R+vec3(0.,.05,0.)),1.+pu*6.)*mix(.35+.65*sh,1.,isl)*mix(1.,clamp(R.y*2.+.7,0.,1.),isl),F);
#elif !defined(TUY)
  if(pTr>.01)col+=c*vec3(1.10,1.05,.55)*gunR*pTr*sh*(.10+.22*clamp(-nl,0.,1.)+.40*pow(clamp(dot(-V,L),0.,1.),4.))*mix(.5,1.,pAo);
  float F=(pF+(max(1.-pPu,pF)-pF)*pow(1.-nv,5.))*pAo*mix(1.,.22,min(pTr*2.,1.));col+=gunR*min(ggx(nh,pPu)*.25/max(nv,.25),6.)*nd*(pF+(1.-pF)*pow(vh,5.));
  col=mix(col,gokRenk(normalize(R+vec3(0.,.05,0.)),1.+pPu*6.)*(.35+.65*sh),F);
#endif
  return col;}`;{let s=oi.lambert,e=s.fragmentShader,t=(n,i)=>{if(!e.includes(n))throw new Error("lambert: "+n);e=e.replace(n,()=>i)};t("#include <common>",`#include <common>
`+Is+Vg+Kf+`#ifdef DERI
varying float vIsl;
#endif
#ifdef TUY
varying float vBoy,vKat; varying vec3 vTel; float pTon=.5;
#endif
`+vS.replace(/^/,"")),t("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`);for(let n of["lights_lambert_fragment","lights_fragment_begin","lights_fragment_maps","lights_fragment_end","aomap_fragment","fog_fragment"])t(`#include <${n}>`,"");t("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 pW = cameraPosition - (vec4(vViewPosition, 0.) * viewMatrix).xyz, pN = normalize((vec4(normal, 0.) * viewMatrix).xyz); float pS = getShadowMask(); vec3 outgoingLight = pofiHava(pofiIsik(diffuseColor.rgb, pN, pW, pS) + totalEmissiveRadiance, pW, normalize(cameraPosition - pW), pS);"),s.fragmentShader=e,Rt.prototype.onBeforeCompile=function(n){Object.assign(n.uniforms,Ps())}}var Zc=(s,e)=>{let t=atob(s),n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return new e(n.buffer)},$c=class{constructor(e){Object.assign(this,{nx:e.nx,nz:e.nz,x0:e.x0,z0:e.z0,st:e.st}),this.h=Float32Array.from(Zc(e.h,Int16Array),t=>t/100),this.cim=Zc(e.cim,Uint8Array),this.mavi=Zc(e.mavi,Uint8Array),this.turuncu=Zc(e.turuncu,Uint8Array)}oku(e,t,n){let i=Ye((t-this.x0)/this.st,0,this.nx-1.001),r=Ye((n-this.z0)/this.st,0,this.nz-1.001),a=i|0,o=r|0,l=this.nx,c=o*l+a;return Ie(Ie(e[c],e[c+1],i-a),Ie(e[c+l],e[c+l+1],i-a),r-o)}duzelt(){for(let e=0;e<this.nz;e++)for(let t=0;t<this.nx;t++){let n=this.x0+t*this.st-74,i=this.z0+e*this.st+50.5,r=Math.hypot(n,i);if(r<13){let a=e*this.nx+t,o=Math.min(1,(13-r)/5);this.h[a]=Math.min(this.h[a],this.h[a]*(1-o)+(-5.4-.4*Math.sin(n*.9)*Math.cos(i*.8))*o)}}this.rampa()}rampa(){let e=[[32.2,19.2],[31,21],[30,22.5],[29.2,24.1],[28.6,25.6],[28.4,27.3]],t=[0];for(let a=1;a<e.length;a++)t.push(t[a-1]+Math.hypot(e[a][0]-e[a-1][0],e[a][1]-e[a-1][1]));let n=t[t.length-1],i=12,r=this.yuk(28.4,27.3);for(let a=0;a<this.nz;a++)for(let o=0;o<this.nx;o++){let l=this.x0+o*this.st,c=this.z0+a*this.st;if(l<24||l>37||c<15||c>32)continue;let u=1e9,f=0;for(let m=0;m<e.length-1;m++){let v=e[m+1][0]-e[m][0],p=e[m+1][1]-e[m][1],g=v*v+p*p,y=Ye(((l-e[m][0])*v+(c-e[m][1])*p)/g),w=Math.hypot(l-e[m][0]-v*y,c-e[m][1]-p*y);w<u&&(u=w,f=t[m]+Math.sqrt(g)*y)}let h=1-Ye((u-1.4)/2),d=a*this.nx+o;h>0&&(this.h[d]=Ie(this.h[d],i+(r-i)*f/n,h*h*(3-2*h)))}}yuk(e,t){return this.oku(this.h,e,t)}cimli(e,t){return this.oku(this.cim,e,t)/255}kara(){let{x0:e,z0:t,st:n,nx:i,nz:r}=this;return ve.kare.value.set(e-n/2,-(t-n/2),1/(i*n),-1/(r*n)),ve.kara.value=Xg(this)}ag(){let{nx:e,nz:t,st:n,x0:i,z0:r,h:a}=this,o=new Float32Array(e*t*3),l=new Float32Array(e*t*3),c=new Float32Array(e*t*2),u=new Uint32Array((e-1)*(t-1)*6),f=0;for(let v=0;v<t;v++)for(let p=0;p<e;p++){let g=v*e+p;o.set([i+p*n,a[g],-(r+v*n)],g*3),c.set([p/(e-1),v/(t-1)],g*2);let y=(a[g+(p<e-1?1:0)]-a[g-(p?1:0)])/(2*n),w=(a[g+(v<t-1?e:0)]-a[g-(v?e:0)])/(2*n),S=Math.hypot(y,1,w);l.set([-y/S,1/S,w/S],g*3),p<e-1&&v<t-1&&(u.set(Math.abs(a[g]-a[g+e+1])<Math.abs(a[g+1]-a[g+e])?[g,g+1,g+e+1,g,g+e+1,g+e]:[g,g+1,g+e,g+1,g+e+1,g+e],f),f+=6)}let h=new ct;h.setAttribute("position",new mt(o,3)),h.setAttribute("normal",new mt(l,3)),h.setAttribute("uv",new mt(c,2)),h.setIndex(new mt(u,1));let d=new Yt({lights:!0,uniforms:{...Nc.clone(me.lights),...Ps(),map:{value:ve.zemin.value}},vertexShader:`varying vec3 vD,vN;varying vec2 vU;
#include <common>
#include <shadowmap_pars_vertex>
void main(){vD=position;vN=normal;vU=uv;
#include <beginnormal_vertex>
#include <defaultnormal_vertex>
#include <begin_vertex>
#include <project_vertex>
#include <worldpos_vertex>
#include <shadowmap_vertex>
}`,fragmentShader:`varying vec3 vD,vN;varying vec2 vU;uniform sampler2D map;
#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
${Is.replace(Yc,"")}${Hg}${Kc}${Kf}${Wg}
      void main(){
        vec3 ham = texture2D(map, vU).rgb; vec2 p = vD.xz; vec3 e = cameraPosition - vD; float uz = length(e); vec3 V = e / max(uz, .001), n = normalize(vN), L = uG;
        vec3 g1 = texture2D(uGur, p / 9.).rgb, g2 = texture2D(uGur, p / 2.3 + .37).rgb, g3 = texture2D(uGur, p / 47.).rgb;
        float enb = max(ham.r, max(ham.g, ham.b)), doy = (enb - min(ham.r, min(ham.g, ham.b))) / max(enb, .02), gri = (1. - smoothstep(.16, .42, doy)) * (1. - smoothstep(.34, .55, enb)) * step(-.5, vD.y);
        float dk0 = 1. - smoothstep(.66, .80, n.y + (g1.g - .5) * .12 + (g2.b - .5) * .08), kc = texture2D(tKaya, p / 3.1).g, dik = smoothstep(.38, .62, max(dk0, gri * .86) + (g2.b - .5) * .55 + (kc - .4) * .45);
        ham = mix(ham, mix(vec3(.62, .50, .33), vec3(.100, .235, .040) * mix(.75, 1.25, g1.b), smoothstep(1.3, 2.3, vD.y)), max(gri, (1. - smoothstep(.55, .84, doy)) * (1. - smoothstep(.34, .55, enb)) * (1. - smoothstep(.02, .10, (ham.r - ham.g) / max(ham.r, .02))) * step(1.3, vD.y)) * (1. - dik)); float kum = smoothstep(.03, .10, (ham.r - ham.g) / max(ham.r, .02)) * smoothstep(.10, .25, (ham.r - ham.b) / max(ham.r, .02)) * smoothstep(.12, .28, ham.r) * (1. - dik); kum = max(kum, (1. - smoothstep(-.3, .25, vD.y)) * (1. - dik));
        // a\xE7\u0131k kumla \xE7imin birle\u015Fti\u011Fi pikseller s\xFCt beyaz\u0131 kal\u0131yordu: kum say\u0131lmayan a\xE7\u0131k renk \xE7ime d\xF6ner (28 Aral\u0131k 2026)
        ham = mix(ham, vec3(.100, .235, .040) * mix(.75, 1.25, g1.b), smoothstep(.24, .38, enb) * (1. - dik) * smoothstep(.2, .6, vD.y) * (1. - smoothstep(4., 5., vD.y)));
        // patika: kum renginde ama k\u0131y\u0131dan uzak; kum dokusu orada topra\u011Fa d\xF6ner
        vec2 hs = karaYum(p); float yol = kum * smoothstep(1.2, 2.4, vD.y) * (1. - smoothstep(-16., -9., hs.y)); kum -= yol;
        vec3 c = ham * mix(.80, 1.20, g1.g * .5 + g1.b * .5) * mix(.88, 1.12, g3.r); c *= mix(1., mix(.80, 1.18, g2.b * .6 + g2.g * .4), (1. - smoothstep(6., 34., uz)));
        float yk = (1. - smoothstep(3., 20., uz)) * (1. - dik); if (yk > .01) { vec3 g4 = texture2D(uGur, p / .83 + g2.rg * .22).rgb, g5 = texture2D(uGur, vec2(p.x * 2.9 + p.y * .7, p.y * .62 - p.x * .2) + g2.g * .18).rgb;
          float ot = (g5.g - .5) * 1.0 + (g4.b - .5) * .7, tane = (g4.g - .5) * .30 + (texture2D(uGur, p * 3.7).b - .5) * .34 * (1. - smoothstep(2., 9., uz)); float yes = smoothstep(.0, .05, ham.g - ham.r); c *= 1. + mix(tane, ot, yes) * yk; c = mix(c, c * vec3(1.10, 1.06, .78), smoothstep(.55, .8, g4.r) * .5 * yk * yes); }
        float pu = .92, isl = 0., su = 0., d = 0., oy = 1., par = 0.; c = pofiYesil(c) * mix(1.30, 1.05, max(kum, yol));
        vec2 ye = vec2(0.); if (yol > .01) { float r; vec3 k = kumRenk(p * 1.3, 1. - smoothstep(6., 22., uz), ye, r); c = mix(c, mix(c * .50, k * vec3(.98, .87, .70) * .92, .78), yol); n = normalize(n + vec3(-ye.x, 0., -ye.y) * 1.3 * yol); }
        { float ya = 1. - smoothstep(14., 26., uz), kn = smoothstep(.02, .30, yol) * (1. - smoothstep(.55, .98, yol)), yog = (kn * 1.05 + yol * .24) * smoothstep(.24, .56, g2.g * .55 + g1.b * .45) + kum * .07 * smoothstep(.55, .75, g1.g) * smoothstep(.45, .9, vD.y); yog *= 1. - dik; if (yog > .01 && ya > .01) cakil(p, yog, ya, L, c, n, pu, oy); }
        if (dik > .01) { vec3 rn = n; float ra, rr; vec3 rc = tas(vD, rn, smoothstep(.6, 2.4, vD.y), ra, rr); float al = 1. - smoothstep(.25, 1.1, vD.y + g1.r * .5); rc *= mix(1., .55, al * step(-.6, vD.y)); rr = mix(rr, .35, al); c = mix(c, rc, dik); n = normalize(mix(n, rn, dik)); pu = mix(pu, rr, dik); oy = mix(1., ra, dik); par = dik; }
        if (kum > .01) { vec2 eg; float r; vec3 k = kumRenk(p, 1. - smoothstep(9., 30., uz), eg, r); float kb = kabar(evre(p)), film = 1. - smoothstep(kb, kb + .10, vD.y); isl = 1. - smoothstep(.08, .20, vD.y + (g1.r - .5) * .07); su = 1. - smoothstep(-.06, .03, vD.y - kb); d = max(derin(hs, p) + kb * su, 0.) * step(0., hs.y + .5);
          k = mix(k, k * k * vec3(.92, .86, .80) * 1.02, isl * mix(.93, .40, smoothstep(0., .25, d) * su)); r = mix(r, mix(.52, .17, film), isl); eg *= mix(1., mix(.42, .10, film), isl);
          float res = smoothstep(.50, .62, gz(p * .052 + 3.) * .62 + gz(p * .17) * .28 + gz(p * .7) * .10) * smoothstep(.75, 1.5, d) * (1. - uDalis * .6); k = mix(k, vec3(.70, .64, .50) * (.85 + .3 * g1.r), smoothstep(.03, .6, d) * su * .75); k = mix(k, vec3(.075, .085, .050) * (.5 + 1.1 * g1.g), res * .90);
          c = mix(c, k * mix(vec3(.90, .79, .64), vec3(.98, .91, .81), su), kum); pu = mix(pu, r, kum); isl *= kum; su *= kum; n = normalize(mix(n, vec3(0., 1., 0.), isl * .75 * (1. - uDalis)) + vec3(-eg.x, 0., -eg.y) * 1.15 * kum); }
        float nl = clamp(dot(n, L), 0., 1.), sh = getShadowMask(); vec3 amb = pofiAmb(n) * ambK() * oy; sh *= mix(1., oy, .35); vec2 cp = p * .022 + uZaman * vec2(.012, .007); sh *= 1. - .18 * smoothstep(.50, .74, gz(cp) * .7 + gz(cp * 2.3 + 4.) * .3) * (1. - su);
        vec3 col = c * (gunR * nl * sh / 3.14159 * mix(1.12, 1., su) + amb * mix(mix(1.25, .66, kum), 1., su));
        { vec3 q = atesP.xyz - vD; float m = dot(q, q); col += c * vec3(1., .42, .13) * atesP.w * max(dot(n, q / sqrt(m + .01)), 0.) / (1. + m); }
        float ndv = max(dot(n, V), .02), F = (.04 + .96 * pow(1. - ndv, 5.)) * isl * (1. - su); vec3 H = normalize(V + L); float a2 = pu * pu * pu * pu, nh = clamp(dot(n, H), 0., 1.), dd = nh * nh * (a2 - 1.) + 1.;
        col = mix(col, gokRenk(normalize(reflect(-V, n) + vec3(0., .02, 0.)), mix(2., 6., pu)), F * (1. - pu)) + gunR * min(a2 / (3.14159 * dd * dd) * .05, 4.) * nl * sh * (1. - su) * (kum + par * .5);
        if (su > .01) { float ag = isikAg(vec3(p.x, 0., p.y)) * .36 - .07; col *= 1. + su * ag * smoothstep(.04, .45, d) * exp(-d * mix(.20, .05, uDalis)) * (1. - smoothstep(7., 38., uz)) * mix(.35, 1., sh); col *= mix(vec3(1.), em(d * mix(1., .20, uDalis), V.y), su); }
        if (uDalis > .5) { col = mix(col * vec3(.90, 1.03, 1.05), SUR, 1. - exp(-uz * .036)); } else col = hava(col, vD);
        gl_FragColor = vec4(srgb(pofiTon(col)), 1.); }`}),m=new ot(h,d);return m.receiveShadow=!0,m}};function qg(s=170){let e=new Float32Array((s+1)*(s+1)*3),t=[];for(let o=0;o<=s;o++)for(let l=0;l<=s;l++){let c=(o*(s+1)+l)*3;e[c]=l/s*2-1,e[c+2]=o/s*2-1}for(let o=0;o<s;o++)for(let l=0;l<s;l++){let c=o*(s+1)+l,u=c+1,f=c+s+1;t.push(c,f,u,u,f,f+1)}let n=new ct;n.setAttribute("position",new mt(e,3)),n.setIndex(t);let i=`
vec4 Olu(vec2 p,out vec2 g){const vec2 d1=vec2(.2425,-.9701),d2=vec2(-.3303,-.9439),d3=vec2(.7526,-.6585),d4=vec2(-.8742,-.4856);float t=uZaman,a1=dot(p,d1)*.42-t*1.35,a2=dot(p,d2)*.63-t*1.75+.6,a3=dot(p,d3)*1.05-t*2.35,a4=dot(p,d4)*1.7-t*2.9;g=.0546*cos(a1)*d1+.0391*cos(a2)*d2+.0273*cos(a3)*d3+.0170*cos(a4)*d4;return vec4(.13*sin(a1)+.062*sin(a2)+.026*sin(a3)+.010*sin(a4));}
float Kir(float s,float d,float ev,float ay,out float k){float a=2.*sqrt((max(s,0.)+.35)/.60)/TT+ev-.10,f=fract(a),n=floor(a+.5),g=.62+.38*fract(sin(n*12.98)*43758.5),par=.55+.75*gz(vec2(ay+n*3.7,n*1.7)),yu=(1.-smoothstep(1.1,2.6,d))*smoothstep(0.,.16,d),ke=mix(5.,13.,1.-smoothstep(.3,1.1,d)),e=(f<.5?f:f-1.)*ke*(f<.5?.75:1.5),te=exp(-e*e),kr=1.-smoothstep(.55,.95,d*(1.6-par*.6));k=kr*smoothstep(0.,.02,d)*(te*1.15*g*par+exp(-f*4.6)*.85*g*step(f,.96));return yu*te*.36*g*par*mix(.55,1.,smoothstep(.1,.55,d));}
vec2 Su(vec2 hs,float d,float ev,float ay,float o,out float k){float y=o*clamp(d/3.2,0.,1.)+Kir(hs.y,d,ev,ay,k),kb=kabar(ev),q=1.-smoothstep(0.,.30,d);return vec2(mix(y,max(kb,y*.25),q),q);}`,r=new Yt({transparent:!0,premultipliedAlpha:!0,side:bt,depthWrite:!1,uniforms:{...Ps(),tDalga:ve.tDalga,tKopuk:ve.tKopuk},vertexShader:`varying vec3 vW;varying vec2 vS;${Is}${i}
void main(){vec2 u=position.xz,a=abs(u),a2=a*a,q=sign(u)*(a*18.+a2*a2*a2*a*1050.)+cameraPosition.xz;vec2 hs=karaAt(q),g;float d=derin(hs,q),k,y=Su(hs,d,evre(q),dot(q,vec2(.11,.07)),Olu(q,g).x,k).x;y*=1.-smoothstep(120.,400.,distance(cameraPosition.xz,q));vW=vec3(q.x,-.02+y,q.y);
  vS=vec2(karaAt(q+vec2(.7,0.)).y-karaAt(q-vec2(.7,0.)).y,karaAt(q+vec2(0.,.7)).y-karaAt(q-vec2(0.,.7)).y)/1.4;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:`varying vec3 vW;varying vec2 vS;uniform sampler2D tDalga,tKopuk;uniform vec3 uOkti;${Is}${i}
void main(){vec2 p=vW.xz;vec3 e=cameraPosition-vW;float uz=length(e);vec3 V=e/max(uz,.001),L=uG;
  if(!gl_FrontFacing){vec2 a=texture2D(uGur,p/19.+uZaman*vec2(.012,.008)).rg,b=texture2D(uGur,p/7.3-uZaman*vec2(.017,-.012)).gb;float x=pow(1.-abs(a.x+b.x-1.),6.);vec3 c=mix(vec3(.05,.34,.44),vec3(.55,.95,.92),x*.8);c=mix(c,SUR,1.-exp(-uz*.045));gl_FragColor=vec4(srgb(pofiTon(c))*.86,.86);return;}
  vec2 hs=karaYum(p),sg;float d0=derin(hs,p),ev=evre(p),ay=dot(p,vec2(.11,.07)),k0,k1,o=Olu(p,sg).x;vec2 w0=Su(hs,d0,ev,ay,o,k0),w1=Su(hs+vec2(-.006,.08),d0+.005,ev,ay,o,k1),yo=vS/max(length(vS),.2);float sak=1.-smoothstep(120.,400.,uz);vec2 eg=((w1.x-w0.x)/.08*yo+sg*clamp(d0/3.2,0.,1.)*(1.-w0.y))*sak;float D=max(-.02+w0.x+d0,0.),t=uZaman;
  vec2 r=(texture2D(tDalga,p*.31+t*vec2(.030,.052)).xy-.5)*.9+(texture2D(tDalga,don(p,2.1)*.113+t*vec2(-.018,.021)).yx-.5)*1.15+(texture2D(tDalga,don(p,.7)*.83+t*vec2(.071,-.052)).xy-.5)*.55,r2=(texture2D(tDalga,don(p,1.3)*.021+t*vec2(.006,.009)).xy-.5)*1.5+(texture2D(tDalga,p*.0057+t*vec2(-.002,.003)).xy-.5)*1.3;
  eg+=(r*.52*mix(.18,1.,1.-smoothstep(25.,170.,uz))+r2*.26)*mix(.20,1.,smoothstep(.05,1.6,D));vec2 sd=p-uOkti.xz;float sr=length(sd),yz=step(uOkti.y,.5)*step(-1.2,uOkti.y)*(1. - smoothstep(.2, 2.6,sr)),ha=sin(sr*13.-t*7.)*yz;eg+=sd/max(sr,.05)*ha*.22;eg*=min(1.,.80/max(length(eg),.001));vec2 e0=eg;float du=smoothstep(2.5,8.,uz)*smoothstep(.10,.42,V.y);eg*=mix(1.,.38,du);vec3 N=normalize(vec3(-eg.x,1.,-eg.y));float nv=dot(N,V);if(nv<.02){N=normalize(N+V*(.02-nv));nv=.02;}
  float yol=max(min(d0/max(V.y*.75+.25,.08),60.),D);vec3 ust=gokRenk(vec3(0.,1.,0.),6.),isi=gunR*L.y*.20+ust*.75,ic=mix(vec3(.0120,.2296,.2138),vec3(.004,.080,.150),smoothstep(2.,9.,d0))*isi*(1.-exp(-(yol*.17+d0*.10)));
  vec3 dip=mix(vec3(.34,.27,.18),vec3(.62,.56,.44),smoothstep(0.,.6,d0))*(gunR*L.y/3.14159+ust)*exp(-vec3(.40,.062,.040)*(yol+d0*.9));float ar=pow(clamp(dot(V,-normalize(L+N*.35)),0.,1.),3.)*max(w0.x+.06,0.)*3.2;ic+=vec3(.03,.42,.36)*ar*gunR*.32;
  vec3 R=reflect(-V,N);R.y=abs(R.y)+.02+.20*smoothstep(12.,140.,uz);float pr=mix(.035,.20,smoothstep(10.,400.,uz));vec3 gk=gokRenk(normalize(R),mix(1.5,5.5,smoothstep(8.,140.,uz)));float al=1.-smoothstep(.6,2.6,cameraPosition.y);float F=mix(.02+.98*pow(1.-nv,5.),.02+.98*pow(1.-max(nv,.10),3.8)/1.9,al)*mix(1.,.62,smoothstep(60.,900.,uz));
  ic*=clamp(1.-dot(e0,normalize(L.xz))*.9*du,.62,1.5);vec3 H=normalize(V+L);float vh=clamp(dot(V,H),0.,1.),kp=min(ggx(clamp(dot(N,H),0.,1.),max(pr,.055)*1.25+.02)*.25/max(nv,.12)*(.02+.98*pow(1.-vh,5.)),22.)*clamp(dot(N,L),0.,1.);
  vec2 fu=p*.27+eg*.05;float ak=t*.05;vec2 f1=texture2D(tKopuk,fu+vec2(ak*.25,ak)).rg,f2=texture2D(tKopuk,don(p,1.9)*.115+vec2(-ak*.2,ak*.35)).rg,f3=texture2D(tKopuk,don(p,.8)*.93).rg;
  float ke=(1.-smoothstep(0.,.05,D))*smoothstep(0.,.005,D)*1.05,in_=(1.-smoothstep(.02,.40,D))*(.52+.30*gz(p*.8+t*.1))*w0.y,ka=clamp(max(max(k0,ke),max(in_,smoothstep(.55,.95,ha)*.5+(1. - smoothstep(.34, .62,sr))*yz*.4)),0.,1.),la=clamp(max(f1.r,f2.r*.9)*.74+f1.g*.10+f3.r*.16+f3.g*.08,0.,1.),ko=smoothstep(1.-ka,1.42-ka*.95,la)*smoothstep(0.,.05,ka)*.93;
  vec3 kr=(gunR*(.30+.70*clamp(dot(normalize(N+vec3(eg.x,0.,eg.y)*.6),L),0.,1.))*.27+ust*.62)*vec3(.95,.97,.97)*(.66+.46*la);
  float oz=max(smoothstep(1.1,2.6,d0),smoothstep(.10,.55,d0+w0.x)*(1.-smoothstep(.15,.5,V.y))),a=mix(F,1.,oz);vec3 col=mix(ic+dip*oz,gk,F)+gunR*kp;col=mix(col,kr,ko);a=mix(a,1.,ko);float go=smoothstep(0.,.012,D);
  vec3 hd=normalize(vec3(-V.x,.012,-V.z));float pu=1.-exp(-uz/5200.*(1.+uz/5200.*.6));pu=max(pu,smoothstep(500.,1050.,uz));col=mix(col,gokRenk(hd,mix(5.,2.,smoothstep(500.,1000.,uz))),pu);a=mix(a,1.,pu);
  // tuval sRGB'de kar\u0131\u015F\u0131r: altta g\xF6r\xFCnen dip bilindi\u011Fi i\xE7in toplam \u0131\u015F\u0131k do\u011Fru renge denk gelsin diye fark hesaplan\u0131r
  vec3 tam=srgb(pofiTon(min(col+dip*(1.-a),24.))),alt=srgb(pofiTon(dip));gl_FragColor=vec4(max(tam-alt*(1.-a),0.)*go,a*go);}`}),a=new ot(n,r);return a.frustumCulled=!1,a.renderOrder=2,a}function Yg(){let s=new Yt({side:Qt,depthWrite:!1,fog:!1,uniforms:Ps(),vertexShader:"varying vec3 vY; void main(){ vY = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position.z = gl_Position.w * .99999; }",fragmentShader:`varying vec3 vY;${Is} void main(){ vec3 e = normalize(vY); if (uDalis > .5) { gl_FragColor = vec4(srgb(pofiTon(mix(SUR, vec3(.10, .55, .62), smoothstep(-.1, .9, e.y)))), 1.); return; } vec3 c = gokRenk(vec3(e.x, max(e.y, .0), e.z), 0.); float mu = max(dot(e, uG), 0.); c += gunR * (smoothstep(.99985, .99993, mu) * 14. + pow(mu, 2200.) * .55) * (1. - uAksam * .7); gl_FragColor = vec4(srgb(pofiTon(c)), 1.); }`}),e=new ot(new js(900,48,32),s);return e.renderOrder=-5,e.frustumCulled=!1,e}var yS="vec3 kokD = (modelMatrix * instanceMatrix * vec4(0.,0.,0.,1.)).xyz; float es = sin(uZaman * 1.1 + kokD.x * .21 + kokD.z * .17) * .6 + sin(uZaman * 2.7 + kokD.x * .7 + position.x * 5.) * .4;";function eu(s,e){s.flipY=!1,s.colorSpace=_t,s.anisotropy=4;let t=new Rt({map:s,side:bt,alphaToCoverage:!!ve.kenar});Wt(t,{ust:`attribute vec4 aV; varying vec4 vV; varying vec3 vD; varying float vTon; varying float vBoy;
`,alt:`varying vec4 vV; varying vec3 vD; varying float vTon; varying float vBoy;
`,tepe:[["#include <begin_vertex>",`#include <begin_vertex>
vV = aV; ${yS} vTon = fract(kokD.x * .37 + kokD.z * .73); vBoy = position.y; transformed += vec3(.8, 0., .5) * es * aV.b * .035 * (.3 + position.y); vD = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;`]],yuz:[["#include <map_fragment>",`vec4 tx = texture2D(map, vMapUv); float gov = step(.75, vV.a), ic = step(.25, vV.a) * (1. - gov); if (vV.a < .25) { ${ve.kenar?"float ka = (tx.a - .42) / max(fwidth(tx.a), .001) + .5; if (ka < .04) discard; diffuseColor.a = min(ka, 1.);":"if (tx.a < .42) discard;"} } vec3 c;
      if (gov > .5) { vec3 kn = abs(normalize(cross(dFdx(vD), dFdy(vD)))); float ya = kn.x > kn.z ? vD.z : vD.x; vec3 q = texture2D(uGur, vec2(ya * .7, vD.y * .12)).rgb; float a = abs(texture2D(uGur, vec2(ya * 2.1 + q.g * .3, vD.y * .26)).r * 2. - 1.), b = abs(texture2D(uGur, vec2(ya * 4.7, vD.y * .75)).r * 2. - 1.); float r = smoothstep(.03, .42, a) * (.65 + .35 * b);
        ${e==="hus"?"c = mix(vec3(.80, .78, .72), vec3(.14, .12, .11), smoothstep(.60, .74, texture2D(uGur, vec2(ya * .35, vD.y * .9)).g + .1 * q.b)) * mix(.8, 1.05, q.r);":"c = vec3(.20, .125, .075) * mix(.35, 1.75, r) * mix(.8, 1.2, q.r); c = mix(c, vec3(.10, .17, .03), smoothstep(.52, .70, q.g * .7 + (1. - smoothstep(0., .25, vBoy)) * .3) * .7);"} c *= mix(.55, 1., vV.r); }
      else { c = tx.rgb; if (ic > .5) { vec3 kn = abs(normalize(cross(dFdx(vD), dFdy(vD)))); vec2 q = kn.y > .6 ? vD.xz : kn.x > kn.z ? vD.zy : vD.xy; float y1 = texture2D(uGur, q * 1.7).g, y2 = texture2D(uGur, q * 4.1 + .3).b; c = mix(vec3(.030, .062, .014), vec3(.150, .270, .045), smoothstep(.40, .66, y1 * .5 + y2 * .5)); } float cic = smoothstep(.0, .12, tx.r - tx.g * .96) * (1. - ic); c = mix(c, c * vec3(1.05, .86, .96), cic); c *= mix(mix(vec3(.82, .95, 1.02), vec3(1.16, 1.08, .80), vTon), vec3(1.), cic) * mix(.80, 1.22, vV.g) * mix(.62, 1.06, vV.r) * 1.05; }
      float yap = 1. - gov; diffuseColor.rgb *= pofiYesil(c) * mix(1.15, .98, yap); pPu = mix(.88, .46, yap); pTr = .85 * yap * (1. - ic); pAo = mix(.34, 1., clamp(vV.r, 0., 1.));`],["#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;"]]},"yaprak"+(e||""));let r=new $r({depthPacking:Nh,map:s,alphaTest:.45,side:bt});return r.onBeforeCompile=a=>{a.vertexShader=`attribute vec4 aV; varying float vK;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vK = aV.a;`),a.fragmentShader=`varying float vK;
`+a.fragmentShader.replace("#include <alphatest_fragment>","if (vK < .25 && diffuseColor.a < .45) discard;")},r.customProgramCacheKey=()=>"yaprakgolge",[t,r]}function Jg(){return Wt(new Rt({color:16777215}),{ust:`attribute vec4 aV; varying vec4 vV; varying vec3 vD; varying vec3 vN2;
`,alt:`varying vec4 vV; varying vec3 vD; varying vec3 vN2;
`,tepe:[["#include <begin_vertex>",`#include <begin_vertex>
vV = aV; vD = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz; vN2 = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * objectNormal);`]],yuz:[["#include <bsdfs>",`#include <bsdfs>
`+Kc],["#include <normal_fragment_maps>","vec3 kn = normalize(vN2); float ka, kp; diffuseColor.rgb = tas(vD, kn, smoothstep(1.2, 2.6, vD.y), ka, kp) * mix(.80, 1.06, vV.r); pAo = ka; pPu = kp; normal = normalize((viewMatrix * vec4(kn, 0.)).xyz);"]]},"kaya")}var _S=new De,jc=new Ut,MS=new N,SS=new N,dr=new an,bS=new N(0,1,0),Kg=(s,e)=>{if(!e)return;let t=s.instanceMatrix;t.clearUpdateRanges(),t.addUpdateRange(0,e*16),t.needsUpdate=!0},pa=class{constructor(e,t,n,i,r,a,{uzak:o=170,yakin:l=34,golgeli:c=!0,boy:u=1}={}){this.liste=a.map(h=>{let d=h.yon??0;return jc.setFromAxisAngle(bS,-d*Math.PI/180),{p:new N(h.x,h.y,-h.z),m:new De().compose(new N(h.x,h.y,-h.z),jc,new N(h.s,h.s,h.s)),r:h.s*u,s:h.s}}),this.uzak=o,this.yakin=l;let f=(h,d)=>{let m=new En(h,i,a.length);return m.frustumCulled=!1,m.castShadow=d,m.receiveShadow=!0,r&&(m.customDepthMaterial=r),m.count=0,e.add(m),m};this.hi=f(t,c),this.lo=n&&n!==t?f(n,c):null}tazele(e,t,n){let i=0,r=0;for(let a of this.liste){let o=a.p.distanceTo(e);o>this.uzak*n*(.5+a.r*.12)||(dr.center.copy(a.p),dr.center.y+=a.r*.5,dr.radius=a.r*.9+5,t.intersectsSphere(dr)&&(!this.lo||o<this.yakin*n*(.7+a.r*.05)?this.hi.setMatrixAt(i++,a.m):this.lo.setMatrixAt(r++,a.m)))}this.hi.count=i,this.hi.visible=i>0,Kg(this.hi,i),this.lo&&(this.lo.count=r,this.lo.visible=r>0,Kg(this.lo,r))}};function Zg(s,e=11){let t=[],n=[],i=[],r=[];for(let o=0;o<e;o++){let l=s()*6.28,c=.03+s()*.16,u=Math.cos(l)*c,f=Math.sin(l)*c,h=s()*6.28,d=.009+s()*.008,m=.18+s()*.24,v=.05+s()*.12,p=Math.cos(h),g=Math.sin(h),y=t.length/3;for(let[w,S]of[[0,1],[.55,.8],[1,0]])for(let b of S?[-1,1]:[0])t.push(u+g*d*b*S+p*v*w*w,m*w,f-p*d*b*S+g*v*w*w),n.push(p*.3,1,g*.3),i.push(w);r.push(y,y+1,y+2,y+1,y+3,y+2,y+2,y+3,y+4)}let a=new ct;return a.setAttribute("position",new Ne(t,3)),a.setAttribute("normal",new Ne(n,3)),a.setAttribute("aH",new Ne(i,1)),a.setIndex(r),a}function Jc(s,e,t,n){let i=[],r=[],a=[],o=[],l=new Me(s),c=new Me(e),u=new Me(3963434),f=Mn(n*9+1),h=(m,v,p,g)=>{let y=i.length/3;i.push(...m,...v,...p);for(let w=0;w<3;w++)r.push(0,1,0),a.push(g.r,g.g,g.b);o.push(y,y+1,y+2)};for(let m=0;m<n;m++){let v=(f()-.5)*.3,p=(f()-.5)*.3,g=t*(.7+f()*.5),y=.055+f()*.02;h([v-.008,0,p],[v+.008,0,p],[v,g,p],u);for(let w=0;w<5;w++){let S=w/5*6.28+m,b=S+.95,_=S+.475;h([v,g,p],[v+Math.cos(S)*y*.75,g+.012,p+Math.sin(S)*y*.75],[v+Math.cos(_)*y*1.25,g+.02,p+Math.sin(_)*y*1.25],l),h([v,g,p],[v+Math.cos(_)*y*1.25,g+.02,p+Math.sin(_)*y*1.25],[v+Math.cos(b)*y*.75,g+.012,p+Math.sin(b)*y*.75],l)}h([v-.02,g+.02,p-.012],[v+.02,g+.02,p-.012],[v,g+.024,p+.022],c)}let d=new ct;return d.setAttribute("position",new Ne(i,3)),d.setAttribute("normal",new Ne(r,3)),d.setAttribute("color",new Ne(a,3)),d.setIndex(o),d}var $g="vec3 kokD = (modelMatrix * instanceMatrix * vec4(0.,0.,0.,1.)).xyz; vec3 w0 = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz; float hh = clamp(position.y / .34, 0., 1.4), hv = sin(uZaman * 1.6 + kokD.x * .45 + kokD.z * .30) * .5 + sin(uZaman * 3.9 + kokD.x * 1.7) * .22; vec2 it = w0.xz - uOkti.xz; float il = length(it), ib = (1. - smoothstep(.15, 1.05, il)) * step(abs(uOkti.y - kokD.y), 1.2); vec3 ek = vec3(hv * .075 * hh, 0., hv * .05 * hh); ek.xz += it / max(il, .05) * ib * .34 * hh; ek.y -= ib * .20 * hh * position.y / .3;",Qc=class{constructor(e,t,n,i,r,a){this.h=[];let o=Mn(41),l=[Zg(o),Zg(o)],c=9,u=new Map,f=Wt(new Rt({side:bt}),{ust:`attribute float aH; varying float vH; varying vec3 vR; varying float vTon;
`,alt:`varying float vH; varying vec3 vR; varying float vTon;
`,tepe:[["#include <begin_vertex>",`#include <begin_vertex>
${$g} vH = aH; vTon = fract(kokD.x * 3.17 + kokD.z * 1.71); vR = texture2D(uZemin, vec2((kokD.x + 100.) / 200., (-kokD.z + 88.) / 176.)).rgb;`],["#include <project_vertex>","vec4 mvPosition = viewMatrix * vec4(w0 + ek, 1.); gl_Position = projectionMatrix * mvPosition;"]],yuz:[["#include <map_fragment>","vec3 kk = vR * mix(.62, 1.0, vH); vec3 uc = mix(vR * 1.9 + vec3(.05, .07, .0), vec3(.42, .52, .12), vTon * .35); diffuseColor.rgb = pofiYesil(mix(kk, uc, vH * vH * .7)) * mix(.95, 1.10, vH); pPu = .62; pF = .03; pTr = .7 * vH; pAo = mix(.45, 1., vH);"],["#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;"]]},"cim"),h=Wt(new Rt({side:bt,vertexColors:!0}),{tepe:[["#include <begin_vertex>",`#include <begin_vertex>
${$g}`],["#include <project_vertex>","vec4 mvPosition = viewMatrix * vec4(w0 + ek, 1.); gl_Position = projectionMatrix * mvPosition;"]],yuz:[["#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;"]]},"cicek"),d=[Jc(5922768,15918752,.3,4),Jc(15764028,16769162,.24,3),Jc(16777215,16041282,.2,4),Jc(15760040,16769946,.22,3)];for(let v of n){let p=Math.floor(v.x/c),g=Math.floor(v.z/c);for(let y=-2;y<=2;y++)for(let w=-2;w<=2;w++)u.set(p+y+","+(g+w),[p+y,g+w])}let m=new un;for(let[v,p]of u.values()){let g=[[],[]],y=[[],[],[],[]],w=c*c*r;for(let _=0;_<w;_++){let x=(v+o())*c,M=(p+o())*c,R=t.cimli(x,M);if(o()>R*1.15||i(x,M))continue;let E=t.yuk(x,M),P=.8+o()*.75;g[_&1].push([x,E,M,o()*6.28,P]);let F=t.oku(t.mavi,x,M)/255,D=t.oku(t.turuncu,x,M)/255,k=o();k<F*.3?y[0].push([x,E,M,o()*6.28,1+o()*.5]):k<D*.25?y[1].push([x,E,M,o()*6.28,1+o()*.5]):k<.012&&y[2+(o()>.55?1:0)].push([x,E,M,o()*6.28,1+o()*.4])}let S=[],b=(_,x,M)=>{if(!M.length)return;let R=new En(_,x,M.length);M.forEach((E,P)=>{jc.setFromEuler(m.set(0,E[3],0)),R.setMatrixAt(P,_S.compose(MS.set(E[0],E[1]-.02,-E[2]),jc,SS.setScalar(E[4])))}),R.receiveShadow=a,R.frustumCulled=!1,R.tam=M.length,e.add(R),S.push(R)};g.forEach((_,x)=>b(l[x],f,_)),y.forEach((_,x)=>b(d[x],h,_)),S.length&&this.h.push({c:new N((v+.5)*c,t.yuk((v+.5)*c,(p+.5)*c),-(p+.5)*c),g:S})}}tazele(e,t,n){for(let i of this.h){let r=i.c.distanceTo(e);dr.center.copy(i.c),dr.radius=8;let a=r<n&&t.intersectsSphere(dr),o=Ye((n-r)/(n*.55));for(let l of i.g)l.visible=a,a&&(l.count=Math.ceil(l.tam*Ie(.12,1,o)))}}};var nu=[["y",20.6,-53.6,0],["y",25,-53.4],["y",30,-51.6],["y",33.6,-47.4],["y",30.5,-41.5],["y",25,-37.2],["y",16,-37],["y",8.5,-36.2],["y",2.4,-37.2,1],["y",6.5,-37],["y",10.2,-35],["y",12.6,-31,2],["y",16.6,-30.6],["y",20.6,-28.6],["y",21.8,-24.6],["y",21.7,-20.4],["y",21.2,-16.4,3],["y",24.4,-14.8],["y",27.4,-12],["y",30.4,-8.6],["y",34,-4],["y",40,-.4],["y",43,3],["y",40.6,9],["y",36,14],["y",32.5,18.6],["y",29.6,22.6,4],["y",33.4,17.8],["y",38.6,12.6],["y",42.4,15.6],["y",46.4,24.4],["y",51.6,33.4],["y",55.6,35],["y",59.4,34.8],["y",62.2,33],["y",62.6,31.4],["s",62,27,5,20.6],["s",59.5,17,0,21],["s",56,4,0,18.4],["s",55,-10,0,15.6],["s",58,-23,0,12],["s",63,-35,0,7.4],["s",67,-46,0,2.4],["d",68.4,-52,0,-1.8],["d",67,-58,0,-4.6],["d",62,-63,6,-5.6],["d",54,-67,0,-4.8],["d",44,-68.5,0,-3.4],["d",34,-65.5,0,-1.9],["y",26.5,-60.4],["y",21,-57],["y",15.6,-54.2,7]],iu=[[5.17,0],[5.27,2.2],[5.37,-2.2],[5.47,2.3],[5.57,-2.1],[5.67,.9]];function ma(s){let e=iu;if(s<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(s<=e[n][0])return Ie(e[n-1][1],e[n][1],Ht((s-e[n-1][0])/(e[n][0]-e[n-1][0])));let t=e[e.length-1];return t[1]*(1-Ht(Ye((s-t[0])/.08)))}var jg=s=>{let e=0;for(let[t]of iu)e=Math.max(e,Math.exp(-(((s-t)/.024)**2)));return e},tu=class{constructor(e){let t=[],n=[],i=[];for(let u of nu)t.push(new N(u[1],u[4]??e.yuk(u[1],u[2]),u[2])),n.push(u[0]),(u[0]==="y"&&u[3]!==void 0||u[0]==="d"&&u[3]===6||u[0]==="s"&&u[3]===5)&&(i[u[3]]=t.length-1);let r=new ja(t,!1,"centripetal"),a=t.length-1,o=24;this.o=[];let l=0,c=null;this.durak=[];for(let u=0;u<=a*o;u++){let f=u/(a*o),h=r.getPoint(f),d=Math.min(a,Math.floor(u/o)),m=u/o-d,v=n[d],p=n[Math.min(a,d+1)],g=e.yuk(h.x,h.z);if(v==="y"&&p==="y")h.y=g;else if(v!==p&&(v==="y"||p==="y")){let w=v==="y"?Ht(m):1-Ht(m);h.y=Ie(Math.max(g,-1),Math.max(h.y,v==="s"||p==="s"?g+1:h.y),w)}c&&(l+=Math.hypot(h.x-c.x,(h.y-c.y)*.6,h.z-c.z)),c=h,this.o.push({s:l,p:h,tur:m<.5?v:p,w:v===p?1:0});let y=i.indexOf(u/o);y>=0&&u%o===0&&(this.durak[y]=l)}this.boy=l;for(let u=0;u<this.o.length;u++){let f=this.o[Math.max(0,u-3)].p,h=this.o[Math.min(this.o.length-1,u+3)].p;this.o[u].d=Math.atan2(h.x-f.x,h.z-f.z),this.o[u].e=Math.atan2(h.y-f.y,Math.hypot(h.x-f.x,h.z-f.z))}this.i=0}sU(e){let t=Ye(Math.floor(e),0,this.durak.length-2);return Ie(this.durak[t],this.durak[t+1],e-t)}uS(e){let t=this.durak,n=0;for(;n<t.length-2&&e>t[n+1];)n++;return n+Ye((e-t[n])/(t[n+1]-t[n]))}yer(e,t){let n=this.o,i=Ye(this.i,0,n.length-2);for(;i>0&&n[i].s>e;)i--;for(;i<n.length-2&&n[i+1].s<e;)i++;this.i=i;let r=n[i],a=n[i+1],o=Ye((e-r.s)/Math.max(1e-4,a.s-r.s)),l=a.d-r.d;return l>Math.PI&&(l-=6.2832),l<-Math.PI&&(l+=6.2832),(t.p||=new N).lerpVectors(r.p,a.p,o),t.yon=r.d+l*o,t.egim=Ie(r.e,a.e,o),t.tur=o<.5?r.tur:a.tur,t}},wS=[[0,256,7,6.6,1.35,.2,-.03,42],[.3,214,15,8.6,1.3,0,0,44],[.62,150,18,9.6,1.3,.02,0,44],[1,186,9,7.6,1.5,-.18,0,42],[1.3,190,14,8.2,1.3,-.1,0,43],[1.6,194,14,8.4,1.3,.06,0,43],[2,184,6,6.9,1.6,.135,0,43],[2.3,186,13,7.8,1.3,.14,0,43],[2.6,158,18,8.8,1.2,0,0,44],[3,126,9,8.2,1.7,-.19,0,44],[3.25,160,17,9.4,1.4,0,0,45],[3.6,210,17,10,1.6,0,0,46],[4,186,7,9.6,2.9,.2,0,46],[4.25,232,16,9,1.4,0,0,45],[4.5,242,16,8.2,1.4,0,0,45],[4.65,258,15,7.4,1.4,0,0,46],[4.76,306,15,7,1.4,0,0,46],[4.85,346,14,5.9,1.4,0,0,46],[4.93,372,13,8.2,1.5,0,0,46],[5,368,10,10.6,1.9,-.17,0,52],[5.12,370,13,10.4,1.6,-.17,0,54],[5.26,372,14,11.4,1.8,-.04,0,57],[5.45,392,10,12,1.6,0,0,60],[5.7,366,15,12,1.4,0,0,58],[5.86,412,9,9.4,.8,.04,0,54],[6,478,5,7.6,.5,.19,0,52],[6.2,474,4,8,.5,.05,0,52],[6.42,446,3,8,.6,0,0,52],[6.7,486,7,8.4,.9,0,0,48],[7,420,7,7.6,1.3,-.22,0,44]];function Po(s,e){let t=wS,n=0;for(;n<t.length-2&&s>t[n+1][0];)n++;let i=t[n],r=t[n+1],a=r[0]-i[0],o=Ye((s-i[0])/a),l=t[Math.max(0,n-1)],c=t[Math.min(t.length-1,n+2)],u=o*o,f=u*o;for(let h=1;h<8;h++){let d=n?(r[h]-l[h])/(r[0]-l[0])*a:0,m=n<t.length-2?(c[h]-i[h])/(c[0]-i[0])*a:0,v=r[h]-i[h];(v===0||(r[h]-i[h])*(i[h]-l[h])<=0)&&(d=0),(v===0||(c[h]-r[h])*v<=0)&&(m=0),d=Math.sign(d)*Math.min(Math.abs(d),3*Math.abs(v)),m=Math.sign(m)*Math.min(Math.abs(m),3*Math.abs(v)),e[h]=(2*f-3*u+1)*i[h]+(f-2*u+o)*d+(-2*f+3*u)*r[h]+(f-u)*m}return e}var e0=new WeakMap,TS={colorSpaceConversion:"none",premultiplyAlpha:"none"};function Zf(s,{tur:e="image/webp",cevir:t=!1,renkli:n=!1}={}){let i=new Vt;return i.flipY=!1,n&&(i.colorSpace=_t),e0.set(i.source,{b:new Blob([s],{type:e}),cevir:t}),i}async function t0(s,e){let t=e0.get(e.source);if(!t){e.image&&(e.needsUpdate=!0,s.initTexture(e));return}let n=await createImageBitmap(t.b,{...TS,imageOrientation:t.cevir?"flipY":"from-image"});try{e.source.data=n,e.needsUpdate=!0,s.initTexture(e)}finally{e.source.data=null,n.close()}}function su(...s){let e=new Set,t=n=>{n?.isTexture&&!n.isRenderTargetTexture&&!n.isDepthTexture&&e.add(n)};for(let n of s){if(n.isTexture){t(n);continue}n.traverse(i=>{for(let r of[].concat(i.material||[],i.customDepthMaterial||[])){for(let a in r)t(r[a]);for(let a in r.uniforms||{})t(r.uniforms[a].value)}})}return[...e]}function n0(s,e){let t=s.getContext(),n=s.properties.get(e).__webglTexture;if(!n||t.isContextLost())return!1;let i=t.createFramebuffer(),r=new Uint8Array(4);t.bindFramebuffer(t.FRAMEBUFFER,i),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0);let a=!1;if(t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE){for(let[o,l]of[[700,900],[1e3,700],[400,1100]])if(t.readPixels(o,l,1,1,t.RGBA,t.UNSIGNED_BYTE,r),r[0]+r[1]+r[2]>0){a=!0;break}}return t.bindFramebuffer(t.FRAMEBUFFER,null),t.deleteFramebuffer(i),s.resetState(),a}var Qg={33071:xn,33648:Ms,10497:Gt},i0=s=>({name:"EXT_texture_webp",async loadTexture(e){let t=s.json,n=t.textures[e],i=n.extensions?.EXT_texture_webp;if(!i)return null;let r=t.images[i.source];if(r.bufferView===void 0)return null;let a=await s.getDependency("bufferView",r.bufferView),o=Zf(a,{tur:r.mimeType}),l=t.samplers?.[n.sampler]||{};return o.wrapS=Qg[l.wrapS]||Gt,o.wrapT=Qg[l.wrapT]||Gt,s.associations.set(o,{textures:e}),o}});async function s0(s,e=5){let t=performance.now(),n;for(;!(n=s.next()).done;)performance.now()-t>e&&(await new Promise(requestAnimationFrame),t=performance.now());return n.value}var On=12,nn=(s,e,t,n)=>[s/1e3,n/1e3,t/1e3,e/1e3],Ti={cali:nn(4,10,244,250),can:[nn(262,20,374,250),nn(388,12,488,250)],leylak:[nn(508,8,616,116),nn(634,8,742,116)],gelincik:[nn(506,130,616,242),nn(632,130,742,242)],egrelti:[nn(782,4,976,498),nn(20,498,232,998)],yonca:nn(6,252,248,494),bakla:[nn(272,262,352,500),nn(398,262,476,500)],papatya:[nn(632,254,744,368),nn(630,378,746,496)],ot:nn(276,534,752,1e3),yildiz:nn(770,514,980,734),genis:[nn(756,752,870,1e3),nn(890,752,984,1e3)],sap:nn(584,420,602,496)},Qf=class{constructor(){this.p=[],this.t=[],this.k=[],this.c=[],this.i=[]}serit(e,t,n,i,r,a=0,o=1){let l=this.p.length/3,c=e.length;for(let u=0;u<c;u++){let f=u/(c-1),h=e[u],d=t[u]||t[0];for(let m of[-1,1])this.p.push(h[0]+d[0]*m,h[1]+d[1]*m,h[2]+d[2]*m),this.t.push(m<0?n[0]:n[2],Ie(n[1],n[3],Ie(a,o,f))),this.k.push(i[0],i[2],h[1]-i[1]),this.c.push(r[0],r[1],r[2],1);if(u){let m=l+u*2;this.i.push(m-2,m-1,m,m-1,m+1,m)}}}ag(){let e=new ct;return e.setAttribute("position",new Ne(this.p,3)),e.setAttribute("uv",new Ne(this.t,2)),e.setAttribute("aK",new Ne(this.k,3)),e.setAttribute("aR",new mt(Uint8Array.from(this.c,t=>Ye(t*.5)*255),4,!0)),e.setIndex(this.i.length&&this.p.length/3>65535?new bs(this.i,1):new Ss(this.i,1)),e.computeBoundingSphere(),e}},ru=s=>[Math.cos(s),Math.sin(s)],Lo=(s,e,t,n,i,r,a,o=0)=>{let[l,c]=ru(t),u=-c*o,f=l*o;s.serit([[e[0],e[1]-.02,e[2]],[e[0]+u*i,e[1]+i*Math.sqrt(1-o*o),e[2]+f*i]],[[l*n/2,0,c*n/2]],r,e,a)},$f=(s,e,t,n,i,r,a,o,l,c)=>{let[u,f]=ru(r),h=Math.cos(c)*a/2,d=Math.sin(c)*a/2;s.serit([[t-f*-h,n-d,i+u*-h],[t+f*-h,n+d,i-u*-h]],[[u*a/2,0,f*a/2]],o,e,l)},AS={egrelti:{boy:.5,tac:.55,kur(s,e,t,n){let i=7+(t()*3|0),r=t()*6.28;for(let a=0;a<i;a++){let o=r+a/i*6.28+t()*.4,[l,c]=ru(o),u=n*(.55+t()*.25),f=[],h=[],d=.115*n*(.9+t()*.3);for(let v=0;v<=3;v++){let p=v/3;f.push([e[0]+l*u*(p*.35+p*p*.55),e[1]+u*(p*1.05-p*p*.72)-.01,e[2]+c*u*(p*.35+p*p*.55)]),h.push([-c*d,0,l*d])}let m=.82+t()*.3;s.serit(f,h,Ti.egrelti[a&1],e,[m,m,m*.92])}}},cali:{boy:.62,tac:.45,kur(s,e,t,n){let i=t()*3.14,r=.82+t()*.26;for(let a=0;a<4;a++)Lo(s,e,i+a*.785,.66*n,.62*n*(.85+t()*.25),Ti.cali,[r,r,r*.95],(t()-.5)*.35)}},yonca:{boy:.1,tac:.3,kur(s,e,t,n){for(let i=0;i<3;i++){let r=t()*6.28,a=.16*n*i,o=1.45+t()*.3;$f(s,e,e[0]+Math.cos(r)*a,e[1]+.035+i*.018,e[2]+Math.sin(r)*a,t()*6.28,.52*n*(.8+t()*.3),Ti.yonca,[o,o,o],.06+t()*.12)}}},bakla:{boy:.62,tac:.3,kur(s,e,t,n){let i=[[.86,.42,.8],[.6,.46,.95],[.98,.62,.74],[.98,.96,.92]][t()*4|0],r=2+(t()*3|0);for(let a=0;a<r;a++){let o=t()*6.28,l=a?.1+t()*.1:0,c=n*(.42+t()*.2),u=[e[0]+Math.cos(o)*l,e[1],e[2]+Math.sin(o)*l],f=t()*3;for(let h of[0,1.57])Lo(s,u,f+h,.145*n,c,Ti.bakla[a&1],i,0)}for(let a=0;a<5;a++){let o=a*1.26+t(),l=.13*n;$f(s,e,e[0]+Math.cos(o)*l,e[1]+.1+t()*.08,e[2]+Math.sin(o)*l,o-1.57,.24*n,Ti.yildiz,[.8,.9,.8],.35)}}},can:{boy:.42,tac:.2,kur(s,e,t,n){let i=3+(t()*3|0);for(let r=0;r<i;r++){let a=t()*6.28,o=t()*.14,l=[e[0]+Math.cos(a)*o,e[1],e[2]+Math.sin(a)*o];Lo(s,l,t()*6.28,.17*n,.36*n*(.8+t()*.35),Ti.can[r&1],[1,1,1],(t()-.5)*.3)}}},cicek:{boy:.34,tac:.2,kur(s,e,t,n){let i=t()<.42,r=i?[[.93,.2,.1],[.98,.52,.12],[.96,.32,.22]][t()*3|0]:[1,1,1],a=4+(t()*4|0);for(let o=0;o<a;o++){let l=t()*6.28,c=t()*.22,u=n*(.18+t()*.14),f=e[0]+Math.cos(l)*c,h=e[2]+Math.sin(l)*c;Lo(s,[f,e[1],h],t()*3,.012,u,Ti.sap,[.5,.75,.3],0),$f(s,[f,e[1],h],f,e[1]+u,h,t()*6.28,(i?.115:.095)*n,(i?Ti.gelincik:Ti.papatya)[o&1],r,.25+t()*.5)}}},ot:{boy:.6,tac:.4,kur(s,e,t,n){let i=t()*3.14,r=.85+t()*.25;for(let a=0;a<3;a++)Lo(s,e,i+a*1.05,.62*n,.58*n*(.85+t()*.25),Ti.ot,[r*1.02,r,r*.8],(t()-.5)*.2)}},genis:{boy:.3,tac:.35,kur(s,e,t,n){let r=t()*6;for(let a=0;a<8;a++){let o=r+a/8*6.28+t()*.3,[l,c]=ru(o),u=n*(.24+t()*.12),f=[],h=[],d=.75+t()*.35;for(let m=0;m<=2;m++){let v=m/2;f.push([e[0]+l*u*v*(.5+.5*v),e[1]+u*(v*1-v*v*.55),e[2]+c*u*v*(.5+.5*v)]),h.push([-c*.075*n,0,l*.075*n])}s.serit(f,h,Ti.genis[a&1],e,[d,d,d*.9])}}}};function ES(s){s.colorSpace=_t,s.anisotropy=4;let e=new Rt({map:s,side:bt,alphaToCoverage:!!ve.kenar});return Wt(e,{ust:`attribute vec3 aK, aR; varying float vB; varying vec3 vR;
`,alt:`varying float vB; varying vec3 vR;
`,tepe:[["#include <begin_vertex>",`#include <begin_vertex>
vB = aK.z; vR = aR * 2.; float hh = clamp(aK.z / .34, 0., 1.6), hv = sin(uZaman * 1.5 + aK.x * .45 + aK.y * .30) * .5 + sin(uZaman * 3.6 + aK.x * 1.7 + position.y * 4.) * .22; vec2 it = position.xz - uOkti.xz; float il = length(it), ib = (1. - smoothstep(.12, .85, il)) * step(abs(uOkti.y - position.y + aK.z), 1.2); transformed.xz += vec2(.055, .035) * hv * hh + it / max(il, .05) * ib * .26 * hh; transformed.y -= ib * .14 * hh;`]],yuz:[["#include <map_fragment>",`vec4 tx = texture2D(map, vMapUv); ${ve.kenar?"float ka = (tx.a - .42) / max(fwidth(tx.a), .001) + .5; if (ka < .04) discard; diffuseColor.a = clamp(ka, 0., 1.);":"if (tx.a < .42) discard;"} float ye = smoothstep(-.02, .06, tx.g - max(tx.r, tx.b)); diffuseColor.rgb = mix(tx.rgb * vR, pofiYesil(tx.rgb * mix(vec3(1.), vR, .8)) * 1.12, ye); pPu = .6; pF = .03; pTr = .65; pAo = mix(.42, 1., smoothstep(0., .22, vB));`],["#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;"]]},"ortu"+(ve.kenar?1:0))}function Jf(s,e){let t=new ts(1,e),n=t.attributes.position,i=new Map,r=[],a=[],o=Array.from({length:5},()=>new N(s()-.5,s()-.5,s()-.5).normalize()),l=o.map(()=>.55+s()*.3),c=new N;for(let h=0;h<n.count;h++){c.fromBufferAttribute(n,h).normalize();let d=1;o.forEach((m,v)=>{let p=c.dot(m);p>l[v]&&(d=Math.min(d,Ie(1,l[v]/p,.82)))}),d*=1+.05*Math.sin(c.x*5+c.y*3+o[0].x*9)+.04*Math.sin(c.z*7+o[1].y*9),c.multiplyScalar(d),c.y*=.62,n.setXYZ(h,c.x,c.y,c.z)}t.computeVertexNormals();let u=t.attributes.normal,f=h=>[n.getX(h),n.getY(h),n.getZ(h)].map(d=>d.toFixed(3)).join();for(let h=0;h<n.count;h++){let d=f(h),m=i.get(d)||new N;m.add(c.fromBufferAttribute(u,h)),i.set(d,m)}for(let h=0;h<n.count;h++){let d=i.get(f(h)).clone().normalize();u.setXYZ(h,d.x,d.y,d.z),a.push(Ye(.35+(n.getY(h)+.35)*1.3),0,0,1)}return t.setAttribute("aV",new Ne(a,4)),t.deleteAttribute("uv"),t}var RS=new De,CS=new Ut,IS=new N,PS=new N,LS=new un,jf=new an,au=class{constructor(e,t,n,{doku:i,tasMal:r,sik:a,tasSik:o,golge:l,yakin:c,acik:u,dolu:f,agac:h}){this.h=[];let d=Mn(77),m=ES(i),v=[Jf(d,2),Jf(d,1),Jf(d,1)],p=new Map,g=40,y=n.filter((_,x)=>x%5===0),w=new Float32Array(g*g).map(()=>d()),S=(_,x,M)=>{_=_/M+500,x=x/M+500;let R=Math.floor(_),E=Math.floor(x),P=Ht(_-R),F=Ht(x-E),D=(k,O)=>w[(O%g+g)%g*g+(k%g+g)%g];return Ie(Ie(D(R,E),D(R+1,E),P),Ie(D(R,E+1),D(R+1,E+1),P),F)};for(let _ of y)for(let x=-1;x<=1;x++)for(let M=-1;M<=1;M++){let R=Math.floor(_.x/On)+x,E=Math.floor(_.z/On)+M;p.set(R+","+E,[R,E])}let b=(_,x)=>Math.hypot(t.yuk(_+.5,x)-t.yuk(_-.5,x),t.yuk(_,x+.5)-t.yuk(_,x-.5));for(let[_,x]of p.values()){let M=new Qf,R=[[],[],[]],E=0;for(let k=0,O=On*On*a;k<O;k++){let I=(_+d())*On,L=(x+d())*On,V=d(),G=d(),Y=t.cimli(I,L);if(Y<.3||f(I,L))continue;let X=t.yuk(I,L);if(X<.9||b(I,L)>.75)continue;let ie=Ye((.95-Y)*2.2),Se=S(I,L,5.5),Z=S(I+31,L-17,4.2),se=S(I-53,L+29,7.5),ce=h.some(He=>(He[0]-I)**2+(He[1]-L)**2<He[2]*He[2])?1:0,be={egrelti:ce*1.5+Ye(Se-.62)*3,genis:ce*.5+Ye(Z-.66)*2,cali:Ye(se-.6)*1.6,yonca:Ye(Z-.42)*2.4*(1-ce),bakla:Ye(.4-Se)*3.4*(1-ce),can:Ye(se-.5)*1.5,cicek:(.22+Ye(.45-Z)*2.4)*(1-ce*.8),ot:.1+ie*1.1},ae=0;for(let He in be)ae+=be[He];let ke=V*ae,At="ot";for(let He in be)if(ke-=be[He],ke<=0){At=He;break}if(ae<.55&&G>ae/.55)continue;let Pe=AS[At],st=.8+d()*.5,gt=Pe.boy*st;c(I,L,.34+Pe.tac*st*.8)||!u(I,L,X,gt,Pe.tac*st+.25)||(Pe.kur(M,[I,X,-L],d,st),E++)}for(let k=0,O=On*On*o;k<O;k++){let I=(_+d())*On,L=(x+d())*On,V=d(),G=t.cimli(I,L),Y=t.yuk(I,L);if(Y<1||f(I,L)||b(I,L)>.7)continue;let X=G>.05&&G<.72?1.5:G<=.05?.13:.045;if(V>X*(.35+1.3*S(I+9,L+71,2.6)))continue;let ie=d(),Se=ie>.93?.13+d()*.11:ie>.6?.055+d()*.06:.02+d()*.035;c(I,L,.22+Se*1.3)||Se>.12&&!u(I,L,Y,Se,Se+.3)||R[Se>.12?0:1+(k&1)].push([I,Y-Se*.16,-L,Se])}let P=new N((_+.5)*On,t.yuk((_+.5)*On,(x+.5)*On),-(x+.5)*On),F=[],D=[];if(E){let k=M.ag(),O=k.attributes.position,I=new Float32Array(O.count*3);for(let V=1;V<I.length;V+=3)I[V]=1;k.setAttribute("normal",new mt(I,3));let L=new ot(k,m);L.receiveShadow=l,L.frustumCulled=!1,e.add(L),F.push(L)}R.forEach((k,O)=>{if(!k.length)return;let I=new En(v[O],r,k.length);k.forEach((L,V)=>I.setMatrixAt(V,RS.compose(IS.set(L[0],L[1],L[2]),CS.setFromEuler(LS.set((d()-.5)*.5,d()*6.28,(d()-.5)*.5)),PS.set(L[3]*(.85+d()*.4),L[3]*(.8+d()*.4),L[3])))),I.receiveShadow=l,I.castShadow=l&&O===0,I.frustumCulled=!1,e.add(I),D.push(I)}),(F.length||D.length)&&this.h.push({c:P,g:F,tg:D})}}tazele(e,t,n){for(let i of this.h){let r=i.c.distanceTo(e);jf.center.copy(i.c),jf.radius=9.5;let a=r<n+9&&t.intersectsSphere(jf);for(let o of i.g)o.visible=a;for(let o of i.tg)o.visible=a&&r<n*.75+6}}};var td=(s,e,t)=>new N(s,e,-t),DS={ust:`varying vec3 vYw, vYn;
`,alt:`varying vec3 vYw, vYn;
`,tepe:[["#include <project_vertex>",`#include <project_vertex>
vYw = (modelMatrix * vec4(transformed, 1.)).xyz; vYn = mat3(modelMatrix) * objectNormal;`]],yuz:[["#include <map_fragment>",`#include <map_fragment>
    { float ya = 1. - smoothstep(3., 15., distance(cameraPosition, vYw)); if (ya > .01) { vec3 n = abs(normalize(vYn)); vec2 q = n.y > max(n.x, n.z) ? vYw.xz : n.x > n.z ? vYw.zy : vYw.xy; vec3 a = texture2D(uGur, q / vec2(1.9, .55)).rgb, b = texture2D(uGur, q / .62 + a.rg * .1).rgb; diffuseColor.rgb *= 1. + ((a.b - .5) * .55 + (b.b - .5) * .45 + (b.g - .5) * .25) * ya; } }`]]},nd=new Hc;nd.setMeshoptDecoder(Kn);nd.register(i0);var r0=!1,a0=s=>{r0=s},NS=s=>typeof DecompressionStream=="function"?new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():Tg(new Uint8Array(s)).slice().buffer;async function US(s,e){if(r0&&(s=s.replace("varlik/","varlik/t/")),!/\.(glb|json)$/.test(s))return ed(s,e);let t;try{t=await ed(s+".gz",e)}catch(i){if(!i.yok)throw i;return ed(s,e)}let n=new Uint8Array(t,0,Math.min(2,t.byteLength));return n[0]===31&&n[1]===139?NS(t):t}async function id(s,e){for(let t=0;;t++)try{return await US(s,e)}catch(n){if(t>2||n.yok)throw n;await new Promise(i=>setTimeout(i,400*3**t))}}var sd=async s=>JSON.parse(new TextDecoder().decode(await id(s)));async function ed(s,e){let t=new AbortController,n,i=()=>{clearTimeout(n),n=setTimeout(()=>t.abort(),15e3)};i();try{return await kS(s,e,t.signal,i)}finally{clearTimeout(n)}}async function kS(s,e,t,n){let i=await fetch(s,{signal:t});if(!i.ok)throw Object.assign(new Error(s+" "+i.status),{yok:i.status<500&&i.status!==408&&i.status!==429});if(!i.body)return i.arrayBuffer();let r=i.body.getReader(),a=[],o=0;for(;;){let{done:u,value:f}=await r.read();if(u)break;n(),a.push(f),o+=f.length,e?.(f.length)}let l=new Uint8Array(o),c=0;for(let u of a)l.set(u,c),c+=u.length;return l.buffer}var Ai=async(s,e)=>nd.parseAsync(await id(s,e),""),xa=async(s,e=!1,t,n=!0)=>Zf(await id(s,t),{cevir:e,renkli:n});function ga(s){s.updateWorldMatrix(!0,!1);let e=s.geometry,t=new ct,n=(i,r)=>{let a=i.isInterleavedBufferAttribute,o=a?i.data.array:i.array,l=a?i.data.stride:i.itemSize,c=a?i.offset:0,u=i.count,f=new Float32Array(u*r),h=i.normalized?o instanceof Int16Array?1/32767:o instanceof Uint16Array?1/65535:o instanceof Int8Array?1/127:o instanceof Uint8Array?1/255:1:1;for(let d=0,m=0;d<u;d++)for(let v=0,p=d*l+c;v<r;v++)f[m++]=v<i.itemSize?o[p+v]*h:1;return new mt(f,r)};return t.setAttribute("position",n(e.attributes.position,3)),t.setAttribute("normal",n(e.attributes.normal,3)),e.attributes.uv&&t.setAttribute("uv",n(e.attributes.uv,2)),e.attributes.color&&t.setAttribute("aV",n(e.attributes.color,4)),t.setIndex(e.index.clone()),t.applyMatrix4(s.matrixWorld),t.computeBoundingBox(),t}var rd=new Rt({vertexColors:!1,side:bt});Wt(rd,{ust:`attribute vec4 aV; varying vec4 vV;
`,alt:`varying vec4 vV;
`,tepe:[["#include <begin_vertex>",`#include <begin_vertex>
vV = aV;`]],yuz:[["#include <map_fragment>","diffuseColor.rgb *= vV.rgb;"],["#include <emissivemap_fragment>","totalEmissiveRadiance += vV.rgb * vV.a * 1.2;"]]},"isci");function FS(s,e=3.45,t=1.5,n=3){let i=[],r=[],a=[],o=new N,l=new N;s.traverse(f=>{if(!f.isMesh)return;let h=ga(f),d=h.attributes.position,m=h.attributes.normal,v=h.attributes.aV,p=h.index;for(let g=0;g<n;g++)for(let y=0;y<p.count;y+=3){let w=0;for(let S=0;S<3;S++){let b=p.getX(y+S);o.fromBufferAttribute(d,b),l.fromBufferAttribute(m,b);let _=Math.atan2(o.y,o.x);if(S){for(;_-w>Math.PI;)_-=2*Math.PI;for(;w-_>Math.PI;)_+=2*Math.PI}else w=_;let x=(_+g*2*Math.PI)/n,M=e+(Math.hypot(o.x,o.y)-1)*t,R=x-_,E=Math.cos(R),P=Math.sin(R);i.push(Math.cos(x)*M,Math.sin(x)*M,o.z*t),r.push(l.x*E-l.y*P,l.x*P+l.y*E,l.z),a.push(v.getX(b),v.getY(b),v.getZ(b),v.getW(b))}}});let c=new ct;c.setAttribute("position",new Ne(i,3)),c.setAttribute("normal",new Ne(r,3)),c.setAttribute("aV",new Ne(a,4));let u=new ot(c,rd);return u.castShadow=!1,u.receiveShadow=!0,u}var ou=class{constructor(e,t){this.s=e,this.kat=t,this.r=Mn(9),this.hareketli=[]}isik(){let{s:e,kat:t}=this;this.fog=e.fog=new Ga(13623272,90,2600),this.yari=new no(16777215,16777215,1),e.add(this.yari);let n=this.gun=new rr(16777215,4.6);n.castShadow=t.golge>0,n.shadow.mapSize.set(t.golge||512,t.golge||512);let i=n.shadow.camera,r=t.ad==="az"?20:26;i.left=i.bottom=-r,i.right=i.top=r,i.near=1,i.far=170,n.shadow.bias=-6e-4,n.shadow.normalBias=.05,n.shadow.radius=2,e.add(n,n.target),this.atesIsik=new ir(16747068,0,15,1.7),e.add(this.atesIsik)}kur(e,t,n,i,r,a,o,l,c){ve.gurultu.value=xg(),t.anisotropy=this.kat.aniso,ve.zemin.value=t;let u=this.ar=new $c(e),f=this.s;u.duzelt(),u.kara(),this.isik(),this.yol=new tu(u),f.add(u.ag()),this.deniz=qg(this.kat.ad==="az"?120:170),f.add(this.deniz),this.gok=Yg(),f.add(this.gok),this.topla(r),this.topla(l);let h=this.M,d={},m=[],v=[],p=[];for(let I=0;I<=420;I++){let L=I/60,V=this.yol.yer(this.yol.sU(L),d),G=V.p.clone();V.tur==="y"&&v.push(G),Po(L,p);let Y=p[1]*Math.PI/180,X=p[2]*Math.PI/180,ie=p[3]*(L>5.6&&L<6.8?1.6:1.3);m.push([G.x,G.y+p[4],G.z,G.x+Math.sin(Y)*Math.cos(X)*ie,G.y+p[4]+Math.sin(X)*ie,G.z+Math.cos(Y)*Math.cos(X)*ie])}for(let I=-12;I<=0;I+=2){let L=this.yol.yer(this.yol.sU(7),d).p;Po(7,p);for(let V of[0,24]){let G=(p[1]+V-I)*Math.PI/180,Y=p[2]*Math.PI/180,X=p[3]*1.75;m.push([L.x,L.y+p[4],L.z,L.x+Math.sin(G)*Math.cos(Y)*X,L.y+p[4]+Math.sin(Y)*X,L.z+Math.cos(G)*Math.cos(Y)*X])}}this.iz=v;let g=(I,L,V,G,Y)=>{for(let X of m){let ie=X[3]-X[0],Se=X[5]-X[2],Z=ie*ie+Se*Se,se=Ye(((I-X[0])*ie+(L-X[2])*Se)/Z),ce=Math.hypot(I-X[0]-ie*se,L-X[2]-Se*se),be=X[1]+(X[4]-X[1])*se;if(ce<Y*(.35+.65*se)&&be<V+G+.4&&be>V-1.5)return!1}return!0};this.acik=g;let y=(I,L,V,G)=>{for(let Y of m)for(let X=0;X<=8;X++){let ie=X/8,Se=Math.hypot(I-Ie(Y[0],Y[3],ie),L-Ie(Y[2],Y[5],ie)),Z=Ie(Y[1],Y[4],ie)-V;if(Se<.7||Se<5*G&&Z>4.8*G)return!1}return!0},w=(I,L,V)=>v.some(G=>(G.x-I)**2+(G.z-L)**2<V*V),S=[[0,-30,5.2],[-22,-23,4.6],[17,-24,3.2],[14,-11.5,6.5],[28,38,15.5],[50,-17,5.2],[60,46,3.6]],b={};for(let[I,L,V,G,Y,X,ie]of a){let Se=I[0]==="t"?(I[1]==="B"&&I[2]==="u"?.8:1.18)*X:I[0]==="r"||I==="xpalm"?X:0,Z=I.startsWith("tBush")?X*.55:I.startsWith("tPine")?X*.24:I.startsWith("tCyp")?X*.16:I[0]==="t"?X*.34:I[0]==="r"?X*.7:I==="xpalm"?1:1.2;if(I[0]!=="x"||I==="xpalm"){if(S.some(se=>Math.hypot(se[0]-L,se[1]-V)<se[2]+(I[0]==="r"?0:Z*.3))||Math.hypot(L-72,V+51)<13||w(L,V,.9+Math.min(1.1,Z*.5))||!g(L,V,G,Se,Z+.45))continue}else if(I.startsWith("xt_palm")&&!y(L,V,G,X))continue;(b[I]||=[]).push({x:L,z:V,y:I[0]==="x"?G:Math.min(G,u.yuk(L,V))-.04,yon:Y,s:X,fp:ie})}let[_,x]=eu(n,"igne"),[M,R]=eu(i,"genis"),E=eu(i,"hus")[0],P=Jg(),F={};this.suru=[],h.agac.traverse(I=>{I.isMesh&&(F[I.name]=ga(I))}),h.kaya.traverse(I=>{I.isMesh&&(F[I.name]=ga(I))});for(let I in b)if(I[0]==="t"){let L=/Pine|Cyp/.test(I),V=I.startsWith("tBush");this.suru.push(new pa(f,F[I+"_hi"],F[I+"_lo"],L?_:I.startsWith("tBirch")?E:M,L?x:R,b[I],{yakin:V?24:34,uzak:V?72:230,golgeli:this.kat.golge>0}))}else I[0]==="r"&&this.suru.push(new pa(f,F[I+"_lo"],null,P,null,b[I],{uzak:150,golgeli:this.kat.golge>0}));this.G=b,this.tasTek=[F.r0_lo||Object.entries(F).find(([I])=>I[0]==="r")[1],P],this.palmiye("palm",b.xpalm,4.7),this.palmiye("t_palm_tall0",b.xt_palm_tall0,0),this.palmiye("t_palm_tall1",[...b.xt_palm_tall1||[],...b.xt_palm_tall2||[]],0),this.cim=new Qc(f,u,v.filter((I,L)=>L%6===0),(I,L)=>w(I,L,.3)||S.some(V=>Math.hypot(V[0]-I,V[1]-L)<V[2]*.72),this.kat.cim,this.kat.golge>0),this.ortu=new au(f,u,v,{doku:c,tasMal:P,sik:this.kat.ortu,tasSik:this.kat.tas,golge:this.kat.golge>0,yakin:w,acik:g,dolu:(I,L)=>S.some(V=>Math.hypot(V[0]-I,V[1]-L)<V[2]*.8),agac:Object.entries(b).filter(([I])=>I[0]==="t"&&!I.startsWith("tBush")).flatMap(([,I])=>I.map(L=>[L.x,L.z,.7+L.s*.3]))}),this.yapi("b_home",0,-30,0,8.6),this.yapi("b_shop",-22,-23,18,8),this.yapi("b_task_board",17,-24,-16,5.5),this.yapi("b_pier",40,-61,0,8.6);let D=I=>Math.hypot(I.x-nu[0][1],I.z-nu[0][2])<7,k=I=>Math.hypot(I.x-13.9,I.z+52.5)<16;for(let I of b.xp_starfish||[])!D(I)&&!k(I)&&this.koy("p_starfish",I.x,I.y+.02,I.z,I.yon,I.s*1.4);for(let I of b.xp_crab||[]){if(!g(I.x,I.z,I.y,1,2.6)||D(I))continue;let L=this.koy("p_crab",I.x,I.y,I.z,I.yon,I.s*2);this.hareketli.push((V,G,Y)=>{let X=Y.distanceTo(L.position);L.position.x=I.x+Math.sin(V*.5+I.z)*.9*(1+4*Ye(1-X/3)),L.position.y=u.yuk(L.position.x,I.z)+Math.abs(Math.sin(V*9))*.02})}let O=this.koy("fn_boat_a",21.5,0,-69.5,70,1.5);this.hareketli.push(I=>{O.position.y=-.12+Math.sin(I*.9)*.08,O.rotation.z=Math.sin(I*.7)*.05,O.rotation.x=Math.sin(I*.55)*.04}),this.kiskac=this.adali(o[0],10.6,-27.4,150,1.55),this.mavi=new Io(o[1],this.s,1.15),this.istiridye(),this.marti()}topla(e){this.M||={};let t=new Map;e.scene.updateMatrixWorld(!0),e.scene.traverse(n=>{if(n.isMesh){let i=n.material;t.has(i)||t.set(i,i.map?new Rt(i.normalMap?{map:i.map,normalMap:i.normalMap,normalScale:i.normalScale}:{map:i.map}):rd),n.material=t.get(i),n.geometry.attributes.color&&!i.map&&n.geometry.setAttribute("aV",n.geometry.attributes.color),i.map&&n.geometry.deleteAttribute("color"),n.castShadow=n.receiveShadow=!0,i.map&&(i.map.anisotropy=8)}});for(let n of[...e.scene.children]){let i=n.name.replace(/_\d+$/,"");this.M[i]=n,/^b_/.test(i)&&n.traverse(r=>{r.isMesh&&r.material.map&&!r.material.uy&&(r.material.uy=1,Wt(r.material,DS,"yapi"+(r.material.normalMap?"k":"")))})}}koy(e,t,n,i,r=0,a=1){let o=this.M[e].clone(!0),l=new Mt;return l.add(o),l.position.set(t,n,-i),l.rotation.y=-r*Math.PI/180,l.scale.setScalar(a),this.s.add(l),l}yapi(e,t,n,i,r){let a=this.M[e];a.updateWorldMatrix(!0,!0);let o=new rn().setFromObject(a).getSize(new N);return this.koy(e,t,this.ar.yuk(t,n),n,i,r/Math.max(o.x,o.z))}adali(e,t,n,i,r){let a=new Io(e,this.s,r);a.kok.position.set(t,this.ar.yuk(t,n),-n);let o=a.kok.rotation.y=-i*Math.PI/180;return this.hareketli.push((l,c,u,f)=>{let h=Math.hypot(u.x-a.kok.position.x,u.z-a.kok.position.z);a.ad=h<9&&Math.sin(l*.7)>-.2?"konus":"dur";let d=(h<9?Math.atan2(u.x+(f.x-u.x)*.5-a.kok.position.x,u.z+(f.z-u.z)*.5-a.kok.position.z):o)-a.kok.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d)),a.kok.rotation.y+=d*(1-Math.exp(-2.5*c)),h<70&&a.tazele(c)}),a}palmiye(e,t,n){if(!t?.length)return;let i=this.M[e],r=this.M[e+"_lod"],a=h=>{let d;return h.traverse(m=>{if(m.isMesh){d=ga(m);let v=m.geometry.attributes.uv1,p=new Float32Array(v.count*2);for(let g=0;g<v.count;g++)p[g*2]=v.getX(g),p[g*2+1]=1-v.getY(g);d.setAttribute("aEk",new mt(p,2)),this.palM||=m.material}}),d},o=a(i),l=a(r),c=o.boundingBox,u=Math.max(c.max.x-c.min.x,c.max.z-c.min.z),f="vec3 pw = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz; float pg = .6 + .4 * sin(uZaman * .37 + pw.x * .05); vec3 pk = vec3(sin(uZaman * 1.15 + pw.x * .22 - pw.z * .17) * .60 + sin(uZaman * 2.9 + pw.x * .9 + pw.y * .7) * .18, sin(uZaman * 1.7 - pw.z * .33 + pw.x * .21) * .32 + sin(uZaman * 4.3 + pw.x * 1.7 - pw.z * 1.3) * .07, cos(uZaman * 1.05 + pw.x * .13 - pw.z * .27) * .42) * aEk.y * pg;";this.palMat||=Wt(new Rt({map:this.palM.map,normalMap:this.palM.normalMap,side:bt}),{ust:`attribute vec2 aEk; varying float vEk;
`,alt:`varying float vEk;
`,tepe:[["#include <project_vertex>",f+" vEk = aEk.x; vec4 mvPosition = viewMatrix * vec4(pw + pk, 1.); gl_Position = projectionMatrix * mvPosition;"]],yuz:[["#include <map_fragment>",`#include <map_fragment>
float yp = step(1., vEk); pPu = mix(.88, .42, yp); pTr = .9 * yp; pAo = clamp(vEk - yp * .999, .25, 1.);`]]},"palmiye"),this.palMat.map.anisotropy=8,this.suru.push(new pa(this.s,o,l,this.palMat,null,t.map(h=>({...h,s:h.fp?h.s/u:h.s})),{uzak:520,yakin:n?26:20,golgeli:this.kat.golge>0,boy:n?5:14}))}istiridye(){let e=this.ist=new Mt,t=this.M.istiridye.clone(!0);e.add(t),e.position.set(14.7,this.ar.yuk(14.7,-31.9),31.9),e.rotation.y=.3,e.scale.setScalar(1e-4),this.s.add(e),this.kapak=null,t.traverse(r=>{r.name==="clam_top"&&(this.kapak=r)});let n=this.inci=new ot(new js(.17,24,18),new Zr({color:16643318,emissive:6969976,shininess:90,specular:16777215})),i=this.tas=new ot(new ts(.17,2),new Zr({color:16751146,emissive:12732936,shininess:70,specular:16769704}));i.scale.set(1.12,.86,.95),n.visible=i.visible=!1,this.s.add(n,i)}marti(){this.martilar=[];for(let e=0;e<6;e++){let t=new Mt,n=this.M.marti,i=[];n.children.forEach(o=>{/_far|1$|2$/.test(o.name)&&/wing/.test(o.name)});let r=n.clone(!0);t.add(r),r.traverse(o=>{o.castShadow=!1,/wing_l/.test(o.name)&&i.push([o,1]),/wing_r/.test(o.name)&&i.push([o,-1])}),this.s.add(t);let a=[[30,14,-66,16],[52,17,-40,22],[10,12,-62,13],[64,26,10,24],[40,20,-80,26],[-4,15,-70,18]][e];this.martilar.push({k:t,kn:i,m:a,f:e*1.7})}}*uzak(e,t,n){let i=this.s,r=this.s=new Mt;this.topla(e),yield,this.topla(n),yield;let a=this.ar,o=this.G,l=this.koy("b_temple",28,15.6,38,0,1);this.yapi("b_lighthouse",60,46,0,5.5),this.kulube=this.yapi("b_hut",14,-11.5,0,5.6),this.yapi("b_garden",50,-17,17,8.6),yield;for(let[b,_,x]of[[25.6,23.6,20],[33.4,24,-20]])this.koy("p_lantern",b,a.yuk(b,_)-.05,_,x,1.05);for(let b of o.xp_log_v6||[])this.koy("p_log_v6",b.x,b.y,b.z,b.yon,b.s);this.adali(t,38.2,-55.4,200,1.5),this.planor=new Mt,this.planor.add(this.M.planor.clone(!0)),this.planor.visible=!1,this.s.add(this.planor);let c={};this.halkalar=[];let u=b=>{this.yol.i=0,this.yol.yer(this.yol.sU(b),c);let _=c.yon,x=ma(b);return new N(c.p.x+Math.cos(_)*x,c.p.y+.9,-(c.p.z-Math.sin(_)*x))},f=FS(this.M.halka);for(let[b]of iu){let _=u(b),x=u(b+.004).sub(u(b-.004)).normalize(),M=new Mt;M.add(f.clone()),M.position.copy(_),M.rotation.y=Math.atan2(x.x,x.z),this.s.add(M),this.halkalar.push({k:M,u:b,yon:x,gecti:!1,once:0})}yield;let h=Mn(31),d=[],m=(b,_)=>a.yuk(b,_),v=[59.5,-61.5],p=new Me,g=b=>{this.M[b].traverse(x=>{if(x.isMesh&&!x.material.uc){let M=x.material;M.uc=1;let R=/rock|arch/.test(b);Wt(M,{ust:`varying vec3 vRw, vRn;
`,alt:`varying vec3 vRw, vRn;
`,tepe:[["#include <project_vertex>",`#include <project_vertex>
      { vec4 w = vec4(transformed, 1.); vec3 k = objectNormal;
#ifdef USE_INSTANCING
w = instanceMatrix * w; k = mat3(instanceMatrix) * k;
#endif
vRw = (modelMatrix * w).xyz; vRn = mat3(modelMatrix) * k; }`]],yuz:[["#include <map_fragment>",`#include <map_fragment>
      ${R?`{ vec3 n = normalize(vRn); vec2 q = abs(n.y) > .6 ? vRw.xz : vec2(vRw.x + vRw.z, vRw.y); vec3 a = texture2D(uGur, q / 3.1).rgb, b = texture2D(uGur, q / .9 + a.rg * .3).rgb; float ust = smoothstep(.35, .85, n.y + (a.g - .5) * .5);
        diffuseColor.rgb *= .72 + (a.r - .5) * .5 + (b.g - .5) * .9 + .3; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .52, .30) * (.7 + b.b * .8), ust * .55); diffuseColor.rgb *= mix(1., .55, (1. - smoothstep(-.8, .2, n.y))); }`:"float gri = dot(diffuseColor.rgb, vec3(.35, .5, .15)); diffuseColor.rgb = mix(vec3(gri) * vec3(.80, .92, .96), diffuseColor.rgb * 1.25, uCanli);"}
      { float k1 = texture2D(uGur, vRw.xz / 5.5 + uZaman * vec2(.021, .013)).g, k2 = texture2D(uGur, vRw.xz / 4.7 - uZaman * vec2(.017, .023)).g, kq = max(1. - abs(k1 - k2) * 2.4, 0.); diffuseColor.rgb += vec3(.50, .74, .66) * (pow(kq, 4.) * .30 + pow(kq, 16.) * .34) * smoothstep(-.1, .7, normalize(vRn).y) * (1. - smoothstep(-1.2, .1, vRw.y)) * .7; }`]]},R?"resif":"mercan")}})};["rf_arch"].forEach(g),yield;for(let b of Og(this.M,{r:h,C:v,yer:m,az:this.kat.ad==="az",duz:ga,acik:(_,x,M,R,E)=>this.acik(_,x,M,E,R)}))this.s.add(b),yield;{let b={};for(let[_,x]of[["d_palyaco","balik"],["d_cerrah","balik"],["d_kaplumbaga","kaplumbaga"],["d_balina","balina"]])this.M[_].traverse(M=>{M.isMesh&&(b[_]=new ot(ga(M),b["m"+x]||=da(M.material,x)))}),this.M[_]=b[_],b[_].castShadow=!0;this.M.denizanasi=Fg()}this.koy("rf_arch",68.5,m(68.5,-72)-.2,-72,25,1.2),this.canli=[],yield;let y=(b,_,x,M,R,E,P,F=0)=>{let D=this.koy(b,_,x,M,0,P);return this.canli.push({k:D,x:_,y:x,z:M,R0:R,h:E,f:h()*6,yon:F,n:b}),D};for(let b=0;b<16;b++)y(b%3?"d_palyaco":"d_cerrah",v[0]+(h()-.5)*8,-5.6+h()*3.2,v[1]+(h()-.5)*7,3+h()*5,.22+h()*.28,.55+h()*.4);y("d_kaplumbaga",54,-1.75,-66,4.6,.16,1.1);for(let[b,_,x,M]of[[4,-3.9,-2,1],[-6,-3,1,.8],[7.5,-3.2,4.5,.62],[1.5,-2.9,7,.5]])y("denizanasi",v[0]+b,_,v[1]+x,.8,.18,M);this.balina=y("d_balina",47,-5.2,-86,8,.06,1.15),yield,this.copler=[["rf_bag",60.71,-64.57,-4.3,1.8],["rf_bottle",62.76,-61.15,-4,2.3],["rf_can",63.4,-62.28,-6.3,2]].map(([b,_,x,M,R],E)=>{M=Math.max(M,m(_,x)+.5);let P=this.koy(b,_,M,x,E*70,R);P.updateMatrixWorld(!0);let F=P.worldToLocal(new rn().setFromObject(P).getCenter(new N));return{k:P,y:M,f:E*2,var:!0,s:R,orta:()=>F.clone().applyMatrix4(P.matrixWorld)}});let[w,S]=[13.9,-52.5];return this.atesZemin=a.yuk(w,S)-.03,this.atesYer=td(w,a.yuk(w,S)+.32,S),this.s=i,r}};function OS(s=40){let e=Mn(3),t=5,n=new Uint8Array(s*s*s*4),i=[0,1,2,3].map(()=>new Float32Array(t*t*t).map(()=>e())),r=[0,1,2,3].map(()=>new Float32Array(1e3).map(()=>e())),a=(c,u,f,h,d)=>{let m=Math.floor(f),v=Math.floor(h),p=Math.floor(d),g=f-m,y=h-v,w=d-p;g=g*g*(3-2*g),y=y*y*(3-2*y),w=w*w*(3-2*w);let S=(_,x,M)=>c[_%u+x%u*u+M%u*u*u],b=(_,x)=>S(m,_,x)*(1-g)+S(m+1,_,x)*g;return(b(v,p)*(1-y)+b(v+1,p)*y)*(1-w)+(b(v,p+1)*(1-y)+b(v+1,p+1)*y)*w},o=0;for(let c=0;c<s;c++)for(let u=0;u<s;u++)for(let f=0;f<s;f++)for(let h=0;h<4;h++)n[o++]=255*(.66*a(i[h],t,f/s*t,u/s*t,c/s*t)+.34*a(r[h],10,f/s*10,u/s*10,c/s*10));let l=new Gr(n,s,s,s);return l.format=kn,l.minFilter=l.magFilter=St,l.wrapS=l.wrapT=l.wrapR=Gt,l.needsUpdate=!0,l}function ad(s,e,t){let r=[],a=[],o=[],l=[],c=[],u=Mn(t),f=u()*6,h=u()*6;for(let m=0;m<=26;m++)for(let v=0;v<=18;v++){let p=v/18*6.28318,g=m/26,y=s*(1+.1*Math.sin(p*2+f)+.06*Math.sin(p*3+g*5+h)+.05*Math.sin(g*9+f))*(g<.02||g>.98?.93:1);r.push(Math.cos(p)*y+.3*s*Math.sin(g*2.6+h),(g-.5)*e,Math.sin(p)*y),a.push(Math.cos(p),0,Math.sin(p)),o.push(v/18,g*e/(s*6.3)),l.push(0)}for(let m=0;m<26;m++)for(let v=0;v<18;v++){let p=m*19+v,g=p+18+1;c.push(p,g,p+1,p+1,g,g+1)}for(let m of[0,1]){let v=r.length/3,p=m*26*19;for(let y=0;y<=18;y++)r.push(r[(p+y)*3],r[(p+y)*3+1],r[(p+y)*3+2]),a.push(0,m?1:-1,0),o.push(Math.cos(y/18*6.28318)*.5,Math.sin(y/18*6.28318)*.5),l.push(1);r.push(.3*s*Math.sin(m*2.6+h),(m-.5)*e,0),a.push(0,m?1:-1,0),o.push(0,0),l.push(1);let g=r.length/3-1;for(let y=0;y<18;y++)m?c.push(g,v+y+1,v+y):c.push(g,v+y,v+y+1)}let d=new ct;return d.setAttribute("position",new Ne(r,3)),d.setAttribute("normal",new Ne(a,3)),d.setAttribute("uv",new Ne(o,2)),d.setAttribute("aUc",new Ne(l,1)),d.setIndex(c),d}var od=1.62,lu=class{constructor(e,t,n,i,r,a){let o=Mn(12),l=this.o=new Mt;l.position.set(t.x,i,t.z),l.scale.setScalar(od),e.add(l),this.guc=1,this.isik=n,n.position.set(t.x,i+.95,t.z);let c=[],u=(k,O,I)=>{k.applyMatrix4(new De().compose(new N(...O),new Ut().setFromUnitVectors(new N(0,1,0),new N(...I).normalize()),new N(1,1,1))),c.push(k)};for(let k=0;k<7;k++){let O=k/7*6.283+.3+(o()-.5)*.6,I=Ie(.62,.92,o()),L=Ie(.62,.86,o()),V=Math.sqrt(1-L*L),G=Ie(.3,.37,o()),Y=(o()-.5)*.5;u(ad(Ie(.026,.05,o()),I,k+1),[Math.cos(O)*G-Math.cos(O+Y)*V*I/2,L*I/2-.02,Math.sin(O)*G-Math.sin(O+Y)*V*I/2],[-Math.cos(O+Y)*V,L,-Math.sin(O+Y)*V])}u(ad(.062,.78,11),[.05,.055,.13],[1,.06,.35]),u(ad(.055,.7,12),[-.08,.07,-.1],[.7,-.03,-1]);let f=`varying vec2 oU; varying vec3 oL; varying float oC;
`,h=Wt(new Rt,{ust:`attribute float aUc;
`+f,alt:f+`uniform sampler2D tOdun; float komur, catl;
`,tepe:[["#include <begin_vertex>",`#include <begin_vertex>
oU = uv; oL = position; oC = aUc;`]],yuz:[["#include <map_fragment>",`
      vec3 t = texture2D(tOdun, oU).xyz; float R = length(oU) * 2., isi = length(oL * vec3(1., .75, 1.) - vec3(0., .22, 0.)); komur = 1. - smoothstep(.19, .40, isi + (t.z - .5) * .16); vec3 kb = mix(vec3(.040, .028, .020), vec3(.25, .185, .125), smoothstep(.15, .95, t.z)), ic = mix(vec3(.42, .27, .14), vec3(.58, .41, .24), .5 + .5 * sin(R * 46. + gz(oU * 9.) * 5.)) * (.75 + .3 * gz(oU * 40.)), c = mix(kb, ic, oC);
      catl = 1. - smoothstep(.10, .36, t.z); vec3 ko = mix(vec3(.012, .011, .011), vec3(.075, .072, .070), gz(oU * 31.) * .6 + t.z * .3); diffuseColor.rgb = mix(c, ko * (1. - .6 * catl), komur); pPu = .95;`],["#include <normal_fragment_maps>","if (oC < .5) { vec2 q = texture2D(tOdun, oU).xy * 2. - 1.; vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition); vec2 ux = dFdx(oU), uy = dFdy(oU); vec3 tt = normalize(dx * uy.y - dy * ux.y), bb = normalize(dy * ux.x - dx * uy.x); normal = normalize(normal + (tt * q.x + bb * q.y) * 1.1); }"],["#include <emissivemap_fragment>","totalEmissiveRadiance = vec3(4.2, .62, .05) * komur * (catl * .95 + .03) * (1. - smoothstep(.05, .30, length(oL - vec3(0., .04, 0.)))) * (.55 + .45 * gz(vec2(uZaman * 1.6 + oL.x * 9., oL.y * 11.)));"]]},"odun"),d=h.onBeforeCompile;h.onBeforeCompile=k=>{d(k),k.uniforms.tOdun=ve.tOdun},h.tOdun=ve.tOdun.value;let m=new ot(Eg(c),h);m.castShadow=m.receiveShadow=!0,l.add(m);let v=new ts(1,1),p=v.attributes.position;for(let k=0;k<p.count;k++){let O=new N().fromBufferAttribute(p,k),I=.78+.42*Math.abs(Math.sin(O.x*7.1+O.y*5.3+O.z*3.7));p.setXYZ(k,O.x*I,O.y*I*.7,O.z*I)}v.computeVertexNormals();let g=Wt(new Rt({color:1512207}),{ust:`varying vec3 oL;
`,alt:`varying vec3 oL;
`,tepe:[["#include <begin_vertex>",`#include <begin_vertex>
oL = (instanceMatrix * vec4(position, 1.)).xyz;`]],yuz:[["#include <emissivemap_fragment>","totalEmissiveRadiance = vec3(9., 1.6, .18) * (1. - smoothstep(.05, .30, length(oL.xz))) * smoothstep(.35, .75, gz(oL.xz * 37. + oL.y * 29.) * .6 + gz(oL.xz * 13. + uZaman * .35) * .5);"]]},"kor"),y=a?90:150,w=new En(v,g,y),S=new De,b=new un,_=new Ut,x=new N;for(let k=0;k<y;k++){let O=o()*6.283,I=.36*Math.sqrt(o()),L=Ie(.012,.034,o());w.setMatrixAt(k,S.compose(x.set(Math.cos(O)*I,.012+.05*(1-I/.36)+o()*.01,Math.sin(O)*I),_.setFromEuler(b.set(o()*6,o()*6,o()*6)),new N(L,L,L)))}if(w.receiveShadow=!0,w.frustumCulled=!1,l.add(w),r){let[k,O]=r,I=k.boundingBox,L=Math.max(I.max.x-I.min.x,I.max.z-I.min.z),V=new En(k,O,11);for(let G=0;G<11;G++){let Y=G/11*6.283+o()*.2,X=Ie(.2,.3,o())/L;V.setMatrixAt(G,S.compose(x.set(Math.cos(Y)*.55,-.03,Math.sin(Y)*.55),_.setFromEuler(b.set((o()-.5)*.5,o()*6.28,(o()-.5)*.5)),new N(X,X*Ie(.9,1.3,o()),X)))}V.castShadow=V.receiveShadow=!0,V.frustumCulled=!1,l.add(V)}this.u={...Ps(),h3:{value:OS(a?28:40)},tb:{value:l.position},gu:{value:1}};let M=new Yt({transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:Qt,uniforms:this.u,vertexShader:"varying vec3 wP; void main(){ vec4 w = modelMatrix * vec4(position, 1.); wP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`precision highp sampler3D; varying vec3 wP; uniform sampler3D h3; uniform vec3 tb; uniform float gu;${Is}
void main(){ const float S = ${od}; vec3 y = vec3(1. / S, 1. / (S * (.62 + .38 * gu)), 1. / S), o = (cameraPosition - tb) * y, d = normalize(wP - cameraPosition) * y, a = vec3(-.52, .03, -.52), b = vec3(.52, 1.14, .52), t0 = (a - o) / d, t1 = (b - o) / d, mn = min(t0, t1), mx = max(t0, t1); float n = max(max(mn.x, mn.y), max(mn.z, 0.)), f = min(mx.x, min(mx.y, mx.z)); // alev kutuyu doldurmaz: silindirle daralt, ad\u0131mlar s\u0131kla\u015Fs\u0131n ve kenarda nokta nokta g\xFCr\xFClt\xFC kalmas\u0131n
  float cA = dot(d.xz, d.xz), cB = dot(o.xz, d.xz), cD = cB * cB - cA * (dot(o.xz, o.xz) - .185); if (cD <= 0.) discard; cD = sqrt(cD); n = max(n, (-cB - cD) / cA); f = min(f, (-cB + cD) / cA); if (f <= n) discard;
  const int K = ${a?18:34}; float s = (f - n) / float(K), t = n + s * (.35 + .3 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))))); vec3 c = vec3(0.); float al = 0., T_ = uZaman * 1.55;
  for (int i = 0; i < K; i++) { if (al > .985) break; vec3 p = o + d * t; t += s; float h = p.y / 1.14; vec4 n1 = texture(h3, vec3(p.x * .85, p.y * .52 - T_ * .62, p.z * .85)), n2 = texture(h3, vec3(p.x * 2.1, p.y * 1.15 - T_ * 1.25, p.z * 2.1) + n1.xyz * .22); vec2 q = p.xz + (n1.xy - .5) * (.10 + h * .95) + (n2.xy - .5) * (.07 + h * .42);
    float R = .245 * pow(max(1. - h * 1.02, 0.), .62) * smoothstep(-.06, .10, h) * (1. + .25 * sin(T_ * 2.1)), yk = 1. - length(q) / max(R, .001), dl = smoothstep(0., .55, yk + (n2.z - .52) * (.92 + h * 1.35)); if (dl > .002) { float is = dl * (1. - h * .55) + (n2.w - .5) * .35; vec3 e = mix(vec3(1.5, .13, .008), vec3(3.6, .92, .07), smoothstep(.10, .52, is)); e = mix(e, vec3(4.8, 2.35, .42), smoothstep(.55, 1.05, is)); e = mix(e, vec3(.35, .55, 2.2) * .8, (1. - smoothstep(.02, .10, h)) * .35); float w = dl * s / S * 6.; c += e * w * (1. - al); al += (1. - al) * (1. - exp(-w * .55)); } if (al > .96) break; }
  gl_FragColor = vec4(srgb(pofiTon(c)), clamp(al * .62, 0., 1.)); }`}),R=new ot(new Ts(1.04,1.14,1.04),M);R.position.y=.6,R.scale.y=1.5,R.position.y=.885,R.renderOrder=4,l.add(R);let E=46,P=new Oi;P.setAttribute("position",new Ne([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),P.setIndex([0,1,2,0,2,3]),P.instanceCount=E,P.setAttribute("i0",new An(new Float32Array(E*4).map(()=>o()),4));let F=new Yt({transparent:!0,depthWrite:!1,blending:lo,uniforms:{uZaman:ve.zaman,tb:{value:l.position}},vertexShader:`attribute vec4 i0; uniform float uZaman; uniform vec3 tb; varying vec2 u; varying float f; vec3 yer(float a){ float h = a * (1. + i0.w * 1.6); return tb + ${od} * vec3((i0.x - .5) * .34 + sin(a * 3. + i0.y * 20.) * .13 * a + a * a * .10, .30 + h * .95, (i0.z - .5) * .34 + cos(a * 2.6 + i0.x * 20.) * .13 * a); } void main(){ float o = 1.3 + i0.y * 1.4, a = fract(uZaman / o + i0.z) * o; f = a / o; vec4 c = viewMatrix * vec4(yer(a), 1.), c2 = viewMatrix * vec4(yer(a + .035), 1.); vec2 y = normalize(c2.xy - c.xy + 1e-5), x = vec2(-y.y, y.x); float s = mix(.012, .006, f); c.xy += x * position.x * s + y * position.y * s * 2.6; u = position.xy; gl_Position = projectionMatrix * c; }`,fragmentShader:"varying vec2 u; varying float f; void main(){ float d = max(1. - dot(u, u), 0.); gl_FragColor = vec4(mix(vec3(1., .80, .42), vec3(1., .36, .08), f) * d * (1. - f * f), 1.); }"}),D=new ot(P,F);D.frustumCulled=!1,D.renderOrder=5,l.add(D),this.can=[R,D]}tazele(e,t){this.guc=Ie(this.guc,1,1-Math.exp(-e*.45)),this.u.gu.value=this.guc;for(let i of this.can)i.visible=t;let n=ve.zaman.value;this.isik.intensity=t?(15+Math.sin(n*11.3)*Math.sin(n*7.1)*3+Math.sin(n*23)*1.2)*this.guc*(.35+ve.aksam.value):0}};var cu={okti:{ad:"Okti",in:"Okti'nin",e:"Okti'ye",le:"Okti'yle",soz:"Merakl\u0131 ve \u015Fakac\u0131 bir ahtapot."},cit:{ad:"\xC7\u0131t",in:"\xC7\u0131t'\u0131n",e:"\xC7\u0131t'a",le:"\xC7\u0131t'la",soz:"Kuyru\u011Fu \xE7am kozala\u011F\u0131 olan bir orman faresi."},seki:{ad:"Seki",in:"Seki'nin",e:"Seki'ye",le:"Seki'yle",soz:"G\xFCne\u015Fe bay\u0131lan, ta\u015Ftan ta\u015Fa seken bir geko."},tini:{ad:"T\u0131n\u0131",in:"T\u0131n\u0131'n\u0131n",e:"T\u0131n\u0131'ya",le:"T\u0131n\u0131'yla",soz:"Boru kulaklar\u0131yla yank\u0131 toplar."},komur:{ad:"K\xF6m\xFCr",in:"K\xF6m\xFCr'\xFCn",e:"K\xF6m\xFCr'e",le:"K\xF6m\xFCr'le",soz:"Kocaman elleriyle t\xFCnel kazar."}},ld="seki",cd=()=>ld,ud=(s="ad")=>cu[ld][s],hd=s=>{ld=s;for(let e of document.querySelectorAll("[data-isim]"))e.textContent=ud(e.dataset.isim)};var pr=128;function zS(){let s=document.createElement("canvas");s.width=pr*4,s.height=pr*2;let e=s.getContext("2d"),t=(i,r)=>{e.save(),e.translate(i%4*pr+pr/2,(i/4|0)*pr+pr/2),r(pr/2-6),e.restore()};t(0,i=>{let r=e.createRadialGradient(0,0,0,0,0,i);r.addColorStop(0,"#fff"),r.addColorStop(.35,"rgba(255,255,255,.55)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.fillRect(-i,-i,2*i,2*i)}),t(1,i=>{e.scale(i/50,i/50),e.beginPath(),e.moveTo(0,42),e.bezierCurveTo(-62,2,-46,-46,-20,-44),e.bezierCurveTo(-6,-43,0,-32,0,-26),e.bezierCurveTo(0,-32,6,-43,20,-44),e.bezierCurveTo(46,-46,62,2,0,42);let r=e.createLinearGradient(0,-44,0,42);r.addColorStop(0,"#fff"),r.addColorStop(1,"#d9d9d9"),e.fillStyle=r,e.fill(),e.fillStyle="rgba(255,255,255,.9)",e.beginPath(),e.ellipse(-20,-24,9,6,-.6,0,7),e.fill()}),t(2,i=>{e.beginPath();for(let r=0;r<10;r++){let a=r*Math.PI/5-Math.PI/2,o=r%2?i*.46:i*.96;e.lineTo(Math.cos(a)*o,Math.sin(a)*o)}e.closePath(),e.lineJoin="round",e.lineWidth=10,e.strokeStyle=e.fillStyle="#fff",e.fill(),e.stroke()}),t(3,i=>{e.beginPath(),e.moveTo(-i,0),e.quadraticCurveTo(-i*.2,-i*.8,i,0),e.quadraticCurveTo(-i*.2,i*.8,-i,0),e.fillStyle="#fff",e.fill(),e.strokeStyle="rgba(90,90,70,.55)",e.lineWidth=4,e.beginPath(),e.moveTo(-i,0),e.lineTo(i*.8,0);for(let r=-2;r<3;r++)e.moveTo(r*i*.28,0),e.lineTo(r*i*.28+i*.2,-i*.3),e.moveTo(r*i*.28,0),e.lineTo(r*i*.28+i*.2,i*.3);e.stroke()}),t(4,i=>{let r=e.createRadialGradient(0,0,i*.55,0,0,i);r.addColorStop(0,"rgba(255,255,255,.06)"),r.addColorStop(.86,"rgba(255,255,255,.5)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.beginPath(),e.arc(0,0,i,0,7),e.fill(),e.fillStyle="rgba(255,255,255,.95)",e.beginPath(),e.ellipse(-i*.36,-i*.38,i*.2,i*.12,-.7,0,7),e.fill()}),t(5,i=>{e.beginPath(),e.moveTo(0,-i),e.bezierCurveTo(i*.9,0,i*.6,i,0,i),e.bezierCurveTo(-i*.6,i,-i*.9,0,0,-i),e.fillStyle="#fff",e.fill()}),t(6,i=>{e.strokeStyle="#fff",e.lineWidth=9,e.beginPath(),e.arc(0,0,i*.86,0,7),e.stroke()}),t(7,i=>{e.beginPath(),e.ellipse(0,0,i*.9,i*.55,0,0,7),e.fillStyle="#fff",e.fill()});let n=new Za(s);return n.flipY=!1,n}var ci={yumusak:0,kalp:1,yildiz:2,yaprak:3,kabarcik:4,damla:5,halka:6,tac:7},uu=class{constructor(e,t=420){this.n=t,this.L=[];let n=new Oi;n.setAttribute("position",new Ne([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),n.setIndex([0,1,2,0,2,3]);let i=(o,l)=>{let c=new An(new Float32Array(t*l),l);return c.setUsage(zh),n.setAttribute(o,c),c};this.p=i("iP",4),this.c=i("iC",4),this.r=i("iR",3),n.instanceCount=0,this.g=n;let r=new Yt({transparent:!0,depthWrite:!1,uniforms:{uA:{value:zS()}},vertexShader:"attribute vec4 iP, iC; attribute vec3 iR; varying vec2 vU; varying vec4 vC; void main(){ float a = iR.x; vec2 q = position.xy * vec2(1., iR.z); q = mat2(cos(a), sin(a), -sin(a), cos(a)) * q * iP.w; vec4 v = viewMatrix * vec4(iP.xyz, 1.); v.xy += q; gl_Position = projectionMatrix * v; vU = (vec2(mod(iR.y, 4.), floor(iR.y / 4.)) + vec2(position.x + .5, .5 - position.y)) / vec2(4., 2.); vC = vec4(iC.rgb, iC.a * smoothstep(1.1, 3.2, -v.z)); }",fragmentShader:`uniform sampler2D uA; varying vec2 vU; varying vec4 vC; void main(){ vec4 t = texture2D(uA, vU); float a = t.a * vC.a; if (a < .01) discard; gl_FragColor = vec4(vC.rgb * t.rgb / max(t.a, .01) , a);
#include <colorspace_fragment>
}`}),a=new ot(n,r);a.frustumCulled=!1,a.renderOrder=6,e.add(a),this.o=a}at(e){this.L.length<this.n&&this.L.push(Object.assign({t:0,omur:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,cek:0,sur:0,boy:.2,buyu:0,aci:0,don:0,en:1,tur:0,r:1,g:1,b:1,a:1},e))}tazele(e){let t=this.L,n=0;for(let i=t.length-1;i>=0;i--){let r=t[i];r.t+=e,r.t>r.omur&&(t[i]=t[t.length-1],t.pop())}for(let i of t){if(i.t<0)continue;if(i.yol)i.yol(i,e);else{let l=Math.exp(-i.sur*e);i.vx*=l,i.vz*=l,i.vy=i.vy*l-i.cek*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e}i.aci+=i.don*e;let r=i.t/i.omur,a=i.a*Math.min(1,r*9)*Math.min(1,(1-r)*3.2),o=i.boy*(1+i.buyu*r);this.p.setXYZW(n,i.x,i.y,i.z,o),this.c.setXYZW(n,i.r,i.g,i.b,a),this.r.setXYZ(n,i.aci,i.tur,i.cirp?i.en*(.25+.75*Math.abs(Math.sin(i.t*i.cirp+i.aci))):i.en),n++}this.g.instanceCount=n,this.o.visible=n>0,n&&(this.p.needsUpdate=this.c.needsUpdate=this.r.needsUpdate=!0)}},BS=Mn(77),Ke=(s,e)=>s+BS()*(e-s),fu=s=>{let e=new Me(s);return{r:e.r,g:e.g,b:e.b}},GS=[14711598,15774012,13124910,10204476,16044138].map(fu),VS=[16037434,4175782,14964541,16777215,5151712].map(fu),fd=(s,e,t=7)=>{for(let n=0;n<t;n++)s.at({t:-n*.05,omur:Ke(1,1.6),x:e.x+Ke(-.5,.5),y:e.y+Ke(1.5,2),z:e.z+Ke(-.4,.4),vx:Ke(-.4,.4),vy:Ke(.8,1.5),vz:Ke(-.3,.3),sur:.8,cek:-.1,boy:Ke(.16,.3),aci:Ke(-.3,.3),tur:ci.kalp,...fu([14960445,15891084,16031804][n%3])})},dd=(s,e,t=60,n=5)=>{for(let i=0;i<t;i++){let r=Ke(0,6.28),a=Ke(.4,1)*n;s.at({omur:Ke(1.6,2.8),x:e.x,y:e.y,z:e.z,vx:Math.cos(r)*a*.6,vy:Ke(.7,1.2)*n,vz:Math.sin(r)*a*.6,sur:1.5,cek:4.2,boy:Ke(.1,.2),aci:Ke(0,6),don:Ke(-5,5),cirp:Ke(5,11),tur:[ci.tac,ci.yaprak,ci.yildiz][i%3],...VS[i%5]})}},o0=(s,e,t=46)=>{for(let n=0;n<t;n++){let i=Ke(0,6.28),r=Ke(1,4.2);s.at({omur:Ke(.7,1.3),x:e.x+Math.cos(i)*.3,y:.1,z:e.z+Math.sin(i)*.3,vx:Math.cos(i)*r,vy:Ke(3,7.5),vz:Math.sin(i)*r,sur:.5,cek:11,boy:Ke(.08,.22),tur:n%3?ci.damla:ci.yumusak,r:.86,g:.97,b:1})}for(let n=0;n<3;n++)s.at({t:-n*.12,omur:1.3,x:e.x,y:.06,z:e.z,boy:1.2,buyu:4,tur:ci.halka,en:.3,r:1,g:1,b:1,a:.7})},pd=(s,e,t=3,n=.5)=>{for(let i=0;i<t;i++)s.at({omur:Ke(1.6,3),x:e.x+Ke(-n,n),y:e.y+Ke(-.2,.6),z:e.z+Ke(-n,n),vx:Ke(-.2,.2),vy:Ke(.7,1.5),vz:Ke(-.2,.2),sur:.3,boy:Ke(.05,.18),buyu:.5,tur:ci.kabarcik,r:.9,g:1,b:1,a:.8})},Ls=(s,e,t=10,n=16767352)=>{let i=fu(n);for(let r=0;r<t;r++){let a=Ke(0,6.28),o=Ke(.4,1.6);s.at({omur:Ke(.5,1.1),x:e.x,y:e.y,z:e.z,vx:Math.cos(a)*o,vy:Ke(-.4,1.6),vz:Math.sin(a)*o,sur:2,boy:Ke(.08,.22),don:Ke(-3,3),tur:r&1?ci.yildiz:ci.yumusak,...i})}},du=(s,e,t=1,n=80)=>{for(let i=0;i<n;i++){let r=Ke(0,6.28),a=Ke(0,2.5),o=Ke(.75,1.7)*(.85+t*.15),l=Ke(2.2,3.6),c=Ke(3.2,5.2);s.at({t:-Ke(0,.9),omur:c,boy:Ke(.15,.3),don:Ke(-3,3),cirp:Ke(3,7),tur:i%5===4?ci.tac:ci.yaprak,...GS[i%5],yol:u=>{let f=u.t/c,h=r+l*u.t*(1.2-f*.5),d=o*(f<.2?Ie(3.4,1,f/.2):f>.75?1+(f-.75)*9:1);u.x=e.x+Math.cos(h)*d,u.z=e.z+Math.sin(h)*d,u.y=e.y+.15+(a+u.t*.32)%2.6+Math.sin(h*2+a)*.15}})}},hu=class{constructor(e,t,n,i,r=7,a=64){let o=new Oi;o.setAttribute("position",new Ne([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),o.setIndex([0,1,2,0,2,3]);let l=new Float32Array(a*4),c=new Float32Array(a*2),u=Mn(5);for(let h=0;h<a;h++){let d=h*2.39996,m=Math.sqrt((h+.5)/a)*r;l.set([Math.cos(d)*m,.3+u()*2.9*(1-m/r*.62),Math.sin(d)*m,3.2+u()*2.6],h*4),c.set([u()*6.28,u()],h*2)}o.setAttribute("iP",new An(l,4)),o.setAttribute("iR",new An(c,2)),o.instanceCount=a,this.u={uK:{value:0},uZaman:ve.zaman,uGur:ve.gurultu,uAksam:ve.aksam};let f=new Yt({transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:"attribute vec4 iP; attribute vec2 iR; uniform float uK,uZaman; varying vec2 vU; varying float vA; varying float vS; varying float vY; varying float vG; void main(){ float k = smoothstep(iR.y * .45, iR.y * .45 + .55, uK); vec3 p = iP.xyz; vec2 y = normalize(p.xz + .001); p.xz += y * k * (5. + iR.y * 6.) + vec2(sin(uZaman * .23 + iR.x), cos(uZaman * .19 + iR.x)) * .5; p.y += k * (2.5 + iR.y * 5.); float a = iR.x + uZaman * .05 * (iR.y - .5); vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * position.xy * iP.w * (1. + k * 1.1); vec4 v = viewMatrix * (modelMatrix * vec4(p, 1.)); v.xy += q; gl_Position = projectionMatrix * v; vG = p.y + q.x * viewMatrix[1][0] + q.y * viewMatrix[1][1]; vU = position.xy; vA = (1. - k) * smoothstep(1.2, 4., -v.z); vS = iR.x; vY = p.y; }",fragmentShader:`uniform sampler2D uGur; uniform float uZaman,uAksam; varying vec2 vU; varying float vA,vS,vY,vG; void main(){ float r = length(vU) * 2.; float n = texture2D(uGur, vU * .42 + vS + uZaman * .008).r * .6 + texture2D(uGur, vU * .5 - vS + uZaman * .012).g * .4; float a = (1. - smoothstep(.15, 1., r + (n - .5) * .9)) * vA * .62 * smoothstep(-.15, 1.1, vG); if (a < .004) discard; vec3 c = mix(vec3(.68, .76, .84), vec3(.97, .98, 1.), smoothstep(.28, .72, n + vU.y * .35 + vY * .05)); gl_FragColor = vec4(c, a);
#include <colorspace_fragment>
}`});this.o=new ot(o,f),this.o.position.set(t,n,i),this.o.frustumCulled=!1,this.o.renderOrder=5,e.add(this.o),this.k=0,this.hedef=0}tazele(e){this.k=Ye(this.k+Math.sign(this.hedef-this.k)*e*.3),Math.abs(this.hedef-this.k)<.01&&(this.k=this.hedef),this.u.uK.value=this.k,this.o.visible=this.k<.995}};var yd={};W0(yd,{acik:()=>Zn,can:()=>Ei,degistir:()=>md,gorunur:()=>xd,hisirti:()=>gr,kapat:()=>gd,ortam:()=>vd,sevinc:()=>mr});var ht,Ds,Do,va,WS=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.5],Zn=!1;function md(){if(!ht){ht=new(window.AudioContext||window.webkitAudioContext),Ds=ht.createGain(),Ds.gain.value=0,Ds.connect(ht.destination);let s=ht.sampleRate*4,e=ht.createBuffer(1,s,ht.sampleRate),t=e.getChannelData(0),n=0;for(let o=0;o<s;o++)n=n*.985+(Math.random()*2-1)*.06,t[o]=n*Math.min(1,o/9e3,(s-o)/9e3);let i=ht.createBufferSource();i.buffer=e,i.loop=!0,va=ht.createBiquadFilter(),va.type="lowpass",va.frequency.value=900,Do=ht.createGain(),Do.gain.value=.5;let r=ht.createOscillator(),a=ht.createGain();r.frequency.value=.11,a.gain.value=.22,r.connect(a).connect(Do.gain),r.start(),i.connect(va).connect(Do).connect(Ds),i.start()}return Zn=!Zn,Zn&&ht.resume().catch(()=>{}),Ds.gain.setTargetAtTime(Zn?.8:0,ht.currentTime,.12),Zn||setTimeout(()=>{Zn||ht?.suspend()},700),Zn}function gd(){Zn=!1,ht?.close().catch(()=>{}),ht=Ds=Do=va=void 0}function xd(s){ht&&(s?Zn&&ht.resume().catch(()=>{}):ht.suspend())}function vd(s,e){Zn&&va.frequency.setTargetAtTime(e>.5?240:700+Math.max(0,14-s)*60,ht.currentTime,.4)}function Ei(s=0,e=.16,t=0,n="triangle"){if(!Zn)return;let i=ht.currentTime+t,r=ht.createOscillator(),a=ht.createOscillator(),o=ht.createGain();r.type=n,r.frequency.value=WS[s%8]*(s>7?2:1),a.type="sine",a.frequency.value=r.frequency.value*2.01,o.gain.setValueAtTime(0,i),o.gain.linearRampToValueAtTime(e,i+.012),o.gain.exponentialRampToValueAtTime(8e-4,i+.9);let l=ht.createGain();l.gain.value=.3,r.connect(o),a.connect(l).connect(o),o.connect(Ds),r.start(i),a.start(i),r.stop(i+1),a.stop(i+1)}var mr=()=>[0,2,4,5,7].forEach((s,e)=>Ei(s,.15,e*.085));function gr(s=.8,e=1800,t=.3){if(!Zn)return;let n=ht.currentTime,i=ht.sampleRate*s|0,r=ht.createBuffer(1,i,ht.sampleRate),a=r.getChannelData(0);for(let u=0;u<i;u++)a[u]=(Math.random()*2-1)*Math.sin(Math.PI*u/i);let o=ht.createBufferSource(),l=ht.createBiquadFilter(),c=ht.createGain();o.buffer=r,l.type="bandpass",l.frequency.setValueAtTime(e*.6,n),l.frequency.linearRampToValueAtTime(e,n+s),l.Q.value=.8,c.gain.value=t,o.connect(l).connect(c).connect(Ds),o.start()}var je=s=>document.querySelector(s),Us=s=>[...document.querySelectorAll(s)],_0=matchMedia("(prefers-reduced-motion: reduce)"),Bn=document.documentElement,M0=/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname),_a=new URLSearchParams(M0?location.search:""),Ln=_0.matches;_0.addEventListener?.("change",s=>{Ln=s.matches,_r=!1});{let s=scrollY,e=s>40&&Us(".durak,.belge>*,.sorular details").filter(n=>n.getBoundingClientRect().top<innerHeight*.5).pop(),t=e&&(e.matches(".durak")?0:e.getBoundingClientRect().top);Bn.classList.remove("duz","bekle"),e&&scrollTo({top:e.getBoundingClientRect().top+scrollY-t,behavior:"instant"})}var Fd=matchMedia("(pointer: coarse)").matches,Id=navigator.deviceMemory||8,xt=_a.get("kat")==="az"||Fd&&_a.get("kat")!=="cok"?{ad:"az",golge:2048,golgeAra:2,cim:1.9,cimUzak:26,ortu:.55,tas:1.5,ortuUzak:30,oran:2.25,piksel:36e5,taban:1.5,aniso:8,uzak:.62}:{ad:"cok",golge:2048,golgeAra:1,cim:4.4,cimUzak:44,ortu:.95,tas:2.6,ortuUzak:48,oran:2,piksel:7e6,taban:1,aniso:8,uzak:1};Id<=3?Object.assign(xt,{cim:1.2,ortu:.3,tas:.8,golge:1024,oran:1.6,taban:1.25}):Id<=4&&xt.ad==="az"&&Object.assign(xt,{golge:1024,oran:1.9,taban:1.25});a0(xt.ad==="az");var Pd=1e6,Jn=Us(".durak").map(s=>({e:s,u:+s.dataset.u})),ks=()=>{Pd=document.body.scrollHeight;for(let s of Jn){let e=s.e.getBoundingClientRect();s.t=e.top+scrollY,s.h=e.height,s.i=s.e.firstElementChild.offsetHeight;let t=s.k||=s.e.querySelector(".kagit,.soz");s.f=t.offsetHeight/innerHeight,s.y=t.offsetTop,s.e.classList.toggle("tasar",t.offsetHeight>innerHeight-(innerHeight>innerWidth?70:56))}},fn=innerWidth,Ft=innerHeight,Sa=(s=scrollY)=>{let e=Jn[0];for(let i of Jn)s>=i.t-1&&(e=i);if(e.u>=7)return 7;let t=Math.max(0,e.i-Ft)/e.h*(e.u===5?.4:.92),n=Ye(((s-e.t)/e.h-t)/(1-t));return e.u+Ie(n,Ht(n),e.u===5?.25:.55)},Ot={doydu:0,adim:0,onay:!1,sis:0,halka:0,cop:0,odun:0,bas:0},_e,Ct,Nt,bu,vr,Je,lt,on,Fo=!1,Od=(s,e)=>Us(s).forEach(t=>{t.disabled=!e});Od("#tas,#yaprak,#odun",!1);var S0=()=>new Promise(s=>{let e=setTimeout(s,120);requestAnimationFrame(()=>{clearTimeout(e),s()})}),Oo=s=>new Promise(e=>setTimeout(e,s)),Ci=()=>!Je||Je.getContext().isContextLost(),$n=0,zo=null,b0=null,wu=!1,zd=s=>Je&&Promise.race([Je.compileAsync(s,lt,on).catch(()=>{}),Oo(9e3)]);async function Bd(s){let e=performance.now();for(let t of s){if(Ci())return!1;await t0(Je,t),performance.now()-e>6&&(await S0(),e=performance.now())}return!Ci()}async function Gd(s){let e=lt.clone(),t=[];e.layers.set(7);for(let r of[_e.gun,_e.yari,_e.atesIsik])r.layers.enable(7);s.traverse(r=>{(r.isMesh||r.isPoints)&&t.push(r)});let n=new Set,i=performance.now();for(let r of t){let a=r.geometry.uuid+[].concat(r.material)[0].uuid;if(n.has(a))continue;if(n.add(a),Ci())return;let o=[],l=r.frustumCulled;r.frustumCulled=!1,r.layers.enable(7);for(let u=r;u;u=u.parent)u.visible||(u.visible=!0,o.push(u));let c=Je.shadowMap.autoUpdate;Je.shadowMap.autoUpdate=!1,Je.setScissor(0,0,1,1),Je.setScissorTest(!0),Je.render(on,e),Je.setScissorTest(!1),Je.shadowMap.autoUpdate=c,r.frustumCulled=l,r.layers.disable(7);for(let u of o)u.visible=!1;performance.now()-i>5&&(await S0(),i=performance.now())}}function w0(){return zo||=(async()=>{for(let s=0;s<4;s++){for(let n=0;Ci()&&n<80;n++)await Oo(100);if(Ci())break;let e=$n,t=su(ve.zemin.value,on);if(await Bd(t)&&(await zd(on),!(e!==$n||Ci())&&(_r=!1,kd(.001),n0(Je,ve.zemin.value)&&e===$n&&(yr&&await Gd(on),e===$n))))return!0}return!1})().finally(()=>{zo=null})}function XS(){wu||(wu=!0,Vd(Math.min(7,Math.round(Fe))),Bn.classList.remove("hazir"))}function _u(){if(!Je||yr)return;let s=Sa();Vd(Math.min(7,Math.round(s))),C0.style.opacity=cs(.35,.02,s)}function T0(){wu=!1,Ud=-1}function ko(){yr=!1;let s=Je;Je=null,Uo++,gd(),removeEventListener("scroll",_u);let e=je(".belge").getBoundingClientRect().top<innerHeight*.5?document.elementFromPoint(innerWidth/2,innerHeight*.5):null,t=e?.getBoundingClientRect().top,n=Jn.map(i=>{let r=i.e.getBoundingClientRect();return[Math.max(r.top-innerHeight/2,innerHeight/2-r.bottom),i]}).sort((i,r)=>i[0]-r[0])[0][1];Bn.classList.remove("hazir"),Bn.classList.add("duz"),Mu();for(let i of Eu)i.removeAttribute("aria-busy");for(let i of Jn)i.k||=i.e.querySelector(".kagit,.soz"),i.k.style.opacity=i.k.style.pointerEvents=i.k.style.willChange="";je("#capalar").hidden=!0,je("#capalar").replaceChildren(),Ma.length=0,je("#halka-sonuc").textContent="";try{_e?.gun.shadow.dispose(),s?.dispose(),s?.forceContextLoss()}catch{}on?.clear();for(let i in ba)delete ba[i];for(let i in ve)ve[i]?.value?.isTexture&&(ve[i].value=null);_e=Ct=Nt=bu=vr=b0=null,Fo=!1,je(".karart").style.opacity="",je("#sahne .kapak").style.backgroundImage="",window.__moyo=null,ks(),e?scrollBy({top:e.getBoundingClientRect().top-t,behavior:"instant"}):scrollY>40&&(n.k||n.e).scrollIntoView({block:"center",behavior:"instant"})}function qS(s){s.addEventListener("webglcontextlost",e=>{e.preventDefault(),$n++,yr&&XS(),clearTimeout(_d),_d=setTimeout(()=>{Je&&Ci()&&yr&&ko()},9e3)}),s.addEventListener("webglcontextrestored",async()=>{if(clearTimeout(_d),!yr)return;if($n>3){ko();return}$n>1&&xt.golge>1024&&(xt.golge=1024,_e.gun.shadow.mapSize.set(1024,1024)),_e.gun.shadow.map=null;let e=!1;try{e=await w0()}catch(t){console.error(t)}Je&&(e?T0():Ci()||ko())})}var _d=0,yr=!1;async function YS(){let s=navigator.connection;if(_a.get("kat")!=="cok"&&(s?.saveData||/2g/.test(s?.effectiveType||""))){Bn.classList.add("duz"),Mu();return}let e=je("#tuval");try{let m=e.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"});if(!m)throw 0;ve.kenar=m.getParameter(m.SAMPLES)>0,Je=new Bc({canvas:e,context:m,antialias:!0}),qS(e),$S()}catch{Bn.classList.add("duz"),Mu();return}Je.shadowMap.enabled=!0,Je.shadowMap.type=ar,Je.toneMapping=uo,Je.toneMappingExposure=1,Je.setClearColor(12178402),ks(),addEventListener("scroll",_u,{passive:!0}),scrollY>40&&_u(),on=new Va,lt=new jt(44,1,.12,1300);let t="varlik/",[n,i,r,a,o,l,c,u,f,h,d]=await Promise.all([sd(t+"ada.json"),xa(t+"zemin.webp",!0),xa(t+"igne.webp"),xa(t+"yaprak.webp"),Ai(t+"kiyi.glb"),Ai(t+"seki.glb"),sd(t+"yerlesim.json"),Ai(t+"kiskac.glb"),Ai(t+"mavi.glb"),Ai(t+"palmiye.glb"),xa(t+"flora.webp"),...Object.entries(zg).map(async([m,v])=>{let p=await xa(t+"doga_"+v+".webp",m==="tGok",void 0,Bg.has(m));p.wrapS=Gt,p.wrapT=m==="tGok"?xn:Gt,p.anisotropy=m==="tGok"?1:xt.aniso,ve[m].value=p})]);if(_e=new ou(on,xt),_e.kur(n,i,r,a,o,c,[u,f],h,d),ba.seki=l,Cs.kat=Id<=3?4:xt.ad==="az"?7:12,Ct=new Cs(l,on),Mu(),Nt=new uu(on,xt.ad==="az"?260:460),bu=new hu(on,14,_e.ar.yuk(14,-11.5)-.3,11.5,6.6,xt.ad==="az"?46:74),E0(),ks(),Ri=_e.yol.sU(Sa()),_a.has("u")&&(Ri=_e.yol.sU(+_a.get("u"))),!await w0())throw new Error("resimler karta y\xFCklenemedi");yr=!0,removeEventListener("scroll",_u),requestAnimationFrame(D0),T0(),Ln||setTimeout(()=>{scrollY<40&&Ct?.oyna("wave")},1100),je("#capalar").hidden=!1,Od("#tas,#yaprak",!0),(scrollY>40||_a.has("u")?Promise.resolve():new Promise(m=>{let v=["scroll","pointerdown","wheel","keydown"],p=()=>{clearTimeout(g);for(let y of v)removeEventListener(y,p);m()},g=setTimeout(p,4e3);for(let y of v)addEventListener(y,p,{passive:!0})})).then(()=>Promise.all([Ai(t+"uzak.glb"),Ai(t+"tosbi.glb"),Ai(t+"deniz.glb")])).then(KS).catch(m=>{Bn.classList.contains("duz")||(console.error(m),ko())}),M0&&(window.__moyo={async aile(m){for(let[v,p,g,y,w]of m){let S=await(ba[v]??=Ai(t+v+".glb"));await N0(S);let b=S.beden,_=new Mt;_.add(b.m),lt.getWorldDirection(it);let x=Math.hypot(it.x,it.z),M=it.x/x,R=it.z/x;_.position.set(Ue.x-R*p+M*g,0,Ue.z+M*p+R*g),_.position.y=_e.ar.yuk(_.position.x,-_.position.z),_.rotation.y=Math.atan2(lt.position.x-_.position.x,lt.position.z-_.position.z),on.add(_);for(let E in b.kl)b.kl[E].setEffectiveWeight(E===y?1:0);b.mik.setTime(w)}},W:_e,O:Ct,D:Ot,ren:Je,kam:lt,sahne:on,U:ve,get s(){return Ri},get u(){return Fe},sabit(m,v){R0=m,v&&(Ri=_e.yol.sU(m),Pn=0,_r=!1,Fe=m)},Z:Nt,Ses:yd,kaydir:A0})}function A0(s){let e=0,t=Jn[7].t+4;for(let n=0;n<30;n++){let i=(e+t)/2;Sa(i)<s?e=i:t=i}scrollTo({top:t,behavior:"instant"}),Ri=_e.yol.sU(Sa(t)),Pn=0,_r=!1}async function KS([s,e,t]){if(!Je||!_e)return;let n=await s0(_e.uzak(s,e,t));if(!(!Je||!_e)){vr=new lu(n,_e.atesYer,_e.atesIsik,_e.atesZemin,_e.tasTek,xt.ad==="az"),b0=n;for(let i=0;i<6;i++){for(;Je&&(zo||Ci());)await Oo(200);if(!Je)return;let r=$n;if(await zd(n),!(!await Bd(su(n))||r!==$n)){for(n.visible=!1,on.add(n),await Gd(n);Je&&(zo||Ci());)await Oo(200);if(!Je)return;n.visible=!0,Fo=!0,sb(),Od("#odun",!0);return}}throw new Error("uzak yerler kurulamad\u0131")}}var ps=1,Ld=()=>Math.min(devicePixelRatio||1,xt.oran,Math.max(xt.taban,Math.sqrt(xt.piksel/(fn*Ft))));function E0(){fn=innerWidth,Ft=je("#sahne").clientHeight||innerHeight,ps=Ld(),ds=null,Je.setDrawingBufferSize(fn,Ft,ps),lt.aspect=fn/Ft,ks()}addEventListener("resize",()=>{if(Je){if(Fd&&innerWidth===fn){ks();return}E0()}});document.fonts?.ready.then(ks);addEventListener("load",ks);if(window.ResizeObserver){let s=0,e=new ResizeObserver(()=>{cancelAnimationFrame(s),s=requestAnimationFrame(ks)});for(let t of Us(".kagit,.soz,.sorular"))e.observe(t)}var Ri=0,Pn=0,Fe=0,No=0,hi=0,R0=null,Md=0,Tu=0,pu=0,mu=0,gu=0,Sd=0,l0=-1,c0=-1,bd=0,xr=0,wd=0,u0=!1,ui={p:new N},Ns=[],Ue=new N,hs=new N,ya=new Ui,h0=new De,it=new N,In=new N,_r=!1,f0=!1,d0=new N,Dd=new N,xu=new N,Td=new N,C0=je("#sahne .karart");function ZS(s){let e=ve.gunes.value,t=_e.gun.shadow,n=(t.camera.right-t.camera.left)/t.mapSize.x*4;xu.set(e.z,0,-e.x).normalize(),Td.crossVectors(e,xu);let i=s.dot(xu),r=s.dot(Td);Dd.copy(s).addScaledVector(xu,Math.round(i/n)*n-i).addScaledVector(Td,Math.round(r/n)*n-r)}addEventListener("pointermove",s=>{Tu=Ye(s.clientX/innerWidth*2-1,-1,1)},{passive:!0});addEventListener("touchmove",s=>{Tu=Ye(s.touches[0].clientX/innerWidth*2-1,-1,1)},{passive:!0});var vu=[],Nd=17,ds=null,p0=0,yu=0,m0=8,I0=99,P0=s=>s.sort((e,t)=>e-t)[s.length>>1];function $S(){let s=[],e=0,t=n=>{e&&s.push(n-e),e=n,s.length<24?requestAnimationFrame(t):Nd=Math.min(40,Math.max(8,P0(s)))};requestAnimationFrame(t)}function Ad(s){ps=s,Je.setDrawingBufferSize(fn,Ft,ps)}function JS(s){if(vu.push(s),vu.length<90)return;let e=I0=P0(vu);if(vu=[],ds){if(Math.abs(Fe-ds.u)>.35&&(ds.u=Fe,++ds.tur<3))return;e>ds.m*.88&&(Ad(ds.o),p0=e),ds=null;return}e>Math.max(25,Nd*1.4,p0*1.35)&&ps>xt.taban+.01?(yu=0,ds={m:e,o:ps,u:Fe,tur:0},Ad(Math.max(xt.taban,ps*.8))):e>45&&xt.cimUzak>16&&(xt.cimUzak=Math.max(16,xt.cimUzak*.8)),e<Math.max(20,Nd*1.15)&&ps<Ld()-.01?++yu>=m0&&(yu=0,m0*=2,Ad(Math.min(Ld(),ps*1.25))):yu=0}var L0=0,g0=!1;for(let s of["scroll","pointerdown","pointermove","keydown","resize"])addEventListener(s,()=>L0=performance.now(),{passive:!0});function D0(s){if(!Je)return;if(requestAnimationFrame(D0),document.hidden||wu){No=s;return}if(xt.ad==="az"&&I0<22&&s-L0>12e3){if(g0=!g0)return;let n=Math.min(.05,(s-No)/1e3);No=s,kd(n),x0();return}let e=s-No,t=Math.min(.05,e/1e3||.016);No=s,hi>3&&e<400&&JS(e),kd(t),x0()}var Ud=0,Vd=s=>{je("#sahne .kapak").style.backgroundImage=s?`url(gorsel/durak${s}.webp)`:""};function x0(){let s=!Fo&&Fe>1.9?Math.min(7,Math.round(Fe)):0;s!==Ud&&(Ud=s,Vd(s),Bn.classList.toggle("hazir",!s))}function kd(s){hi+=s;let e=Ln?6:hi;fi=e,ve.zaman.value=e;let t=_e.ar,n=_e.yol,i=R0??(Ln?Math.round(Sa()):Sa()),r=n.sU(i),a=scrollY>Jn[7].t+Jn[7].h-Ft*.4;Math.abs(i-Fe)>(a?.3:1.35)&&!Ln&&hi>1?((bd+=s)>(a?.02:.3)&&!Bn.classList.contains("atla-gec")&&Bn.classList.add("atla-gec"),bd>(a?.26:.62)&&(Ri=r,Pn=0,_r=!1)):(bd=0,Bn.classList.remove("atla-gec"));let o=r-Ri,l=(Fe>5&&Fe<6?17:9)+Math.abs(o)*.9;if(Ln)Ri=r,Pn=0;else{let X=Ye(o*2.6,-l,l);Math.abs(o)>55&&(X=o*1.6),Pn=Cn(Pn,X,7,s),Math.abs(o)<.02&&(Pn=0),Ri+=Pn*s}Fe=n.uS(Ri),n.yer(Ri,ui);let c=ui.tur,u=c==="y",f=c==="s"&&!Ln,h=f?jg(Fe):0;pu=Cn(pu,Tu,3,s),mu=Cn(mu,f?Tu*1.7:0,2.6,s),Md=(Ln?0:ma(Fe))+mu*(1-h);let d=f?Math.atan((ma(Fe+.003)-ma(Fe-.003))/Math.max(.05,n.sU(Fe+.003)-n.sU(Fe-.003))):0,m=Math.cos(ui.yon),v=-Math.sin(ui.yon);Ue.set(ui.p.x+m*Md,ui.p.y,-(ui.p.z+v*Md)),u&&(Ue.y=Math.max(Ue.y,t.yuk(ui.p.x,ui.p.z))),Ct.kok.position.copy(Ue),ve.okti.value.copy(Ue),xr=Cn(xr,cs(Pd-2.1*Ft,Pd-1.15*Ft,scrollY),3,s),xr>.5&&!wd&&(wd=1,Ct.oyna("wave")),xr<.1&&(wd=0),Po(Fe,Ns);let p=Ft>fn*1.02,g=Math.abs(Pn)<.5&&Math.abs(o)<.4,y=(Ns[1]+(p?24*cs(6.72,7,Fe):0)+(p?0:xr*9))*Math.PI/180+(Ln||Fd?0:pu*.05),w=Ns[2]*Math.PI/180,S=(Ns[3]-xr*.5)*(p?1.24:fn/Ft<1.45?1.1:1),b=Math.min(7,Math.round(Fe)),_=1-cs(.05,.32,Math.abs(Fe-b)),x=p?Jn[b].f:0,M=S*(p?1+_*Math.max(0,x-.36)*(b===2?2.1:1.1)+(b===6?.16*_:0):1);hs.set(Ue.x,Ue.y+Ns[4],Ue.z),In.set(hs.x+Math.sin(y)*Math.cos(w)*M,hs.y+Math.sin(w)*M,hs.z-Math.cos(y)*Math.cos(w)*M),In.y=Math.max(In.y,t.yuk(In.x,-In.z)+.7);for(let X of jS){let ie=t.yuk(Ie(hs.x,In.x,X),-Ie(hs.z,In.z,X))+.35-Ie(hs.y,In.y,X);ie>0&&(In.y+=ie/X)}Fe<5.8||Fe>6.75?In.y=Math.max(In.y,.7):Fe>5.91&&Fe<6.56&&(In.y=Math.min(In.y,-.8)),!_r||Ln||Math.abs(o)>55?(lt.position.copy(In),_r=!0):lt.position.lerp(In,1-Math.exp(-7*s)),lt.lookAt(hs),lt.fov=Ns[7]*(p?1.18:1);let R=p?-.1*cs(6.72,7,Fe)+(b===2?-.1*_:0):Ns[5]*Ye((fn/Ft-1)/.5)+(b===2&&fn<1180?.13*_:b===0&&fn<1180?.05*_:0),E=p?Ie(Ie(-.12,Math.max(-.33,(.1-x)/2),_),-.27,xr):Ns[6];lt.setViewOffset(fn,Ft,-R*fn,-E*Ft,fn,Ft),lt.updateProjectionMatrix(),lt.updateMatrixWorld();let P=Math.atan2(lt.position.x-Ue.x,lt.position.z-Ue.z),F=Math.atan2(Math.sin(ui.yon+d),-Math.cos(ui.yon+d)),D=u?Math.abs(Pn)>.35?F+(Pn<0?Math.PI:0):P:c==="d"&&g?P+1.1:F;if(Ct.tazele(s,Pn,c,D,ui.egim),_e.planor){let X=_e.planor;if(X.visible=c==="s",X.position.copy(Ue),X.rotation.y=Ct.yaw,c==="s"){let ie=Ln?0:(Ye(-d*.55+(mu-pu*1.7)*.16,-.34,.34)+Math.sin(hi*1.3)*.03)*(1-h*.6);Sd=Cn(Sd,ie,5,s),X.rotation.z=Ct.ic.rotation.z=Sd}X.position.y+=Math.sin(e*1.7)*.08,c==="s"&&(Ct.kok.position.y+=Math.sin(e*1.7)*.08)}let k=cs(6.45,7,Fe),O=lt.position.y<-.02?1:0;ve.aksam.value=k,ve.dalis.value=O,ve.canli.value=Cn(ve.canli.value,Ot.cop/3,1.6,s),ve.gunes.value.set(Ie(.39,-.8,k),Ie(.67,.2,k),Ie(.63,.42,k)).normalize(),ve.sade.value=xt.ad==="az"?1:0;let I=_e.gun;ZS(hs),I.target.position.copy(Dd),I.position.copy(Dd).addScaledVector(ve.gunes.value,80),I.color.setRGB(1,Ie(qf.g,.5,k),Ie(qf.b,.24,k)),I.intensity=O?2.4:Ie(Yf,3.4,k),ve.gunR.value.copy(I.color).multiplyScalar(Ie(Yf,3.4,k)),_e.yari.intensity=1,_e.yari.color.setRGB(O?.55:Ie(1,.46,k),O?1.02:Ie(1,.36,k),O?1.1:Ie(1,.52,k)),ve.atesP.value.set(_e.atesIsik.position.x,_e.atesIsik.position.y,_e.atesIsik.position.z,_e.atesIsik.intensity*.16);let L=_e.fog;O?(L.color.setRGB(.055,.35,.42),L.near=1,L.far=40):(L.color.setRGB(Ie(.7,.8,k),Ie(.78,.42,k),Ie(.84,.24,k)),L.near=60,L.far=Ie(3200,900,k)),_e.gok.position.copy(lt.position);for(let X of _e.hareketli)X(e,s,Ue,lt.position);QS(s);for(let X of _e.martilar){let[ie,Se,Z,se]=X.m,ce=e*.22+X.f;X.k.position.set(ie+Math.cos(ce)*se,Se+Math.sin(ce*2.3)*1.2,-Z+Math.sin(ce)*se),X.k.rotation.y=-ce,X.k.rotation.z=-.25,X.k.visible=!O;let be=Math.sin(e*5+X.f)*(.25+.35*Math.max(0,Math.sin(ce*1.7)));for(let[ae,ke]of X.kn)ae.rotation.z=be*ke}Fo&&(nb(s,O),vr.tazele(s,Fe>6.4||Fe<.4),tb(s),Fe>6.4&&hi%.22<s&&Nt.at({omur:1.8,x:_e.atesYer.x+(Math.random()-.5)*.5,y:_e.atesYer.y+1,z:_e.atesYer.z+(Math.random()-.5)*.5,vx:(Math.random()-.5)*.5,vy:1.6*vr.guc,vz:(Math.random()-.5)*.4,boy:.05,tur:0,r:1,g:.55,b:.15})),bu.hedef=Ot.sis,bu.tazele(s),eb(s);let V=c==="d"&&Ue.y<.4;V!==u0&&(u0=V,hi>1&&(o0(Nt,Ue),gr(.7,900,.5))),c==="d"&&hi%.16<s&&pd(Nt,Ue,1,.3),u&&Ue.y<1.4&&Math.abs(Pn)>1.2&&hi%.16<s&&Nt.at({omur:.7,x:Ue.x,y:Ue.y+.08,z:Ue.z,vx:(Math.random()-.5)*.6,vy:.7,vz:(Math.random()-.5)*.6,cek:1.6,boy:.22,buyu:1.2,tur:0,r:.84,g:.74,b:.52,a:.5}),Fo&&Math.abs(Fe-4)<.06&&!Ot.girdap&&g&&(Ot.girdap=1,Ln||(du(Nt,Ue,1,xt.ad==="az"?50:80),Ct.don(),gr(1.6,2400,.18))),Math.abs(Fe-4)>.4&&(Ot.girdap=0),Nt.tazele(s),h0.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),ya.setFromProjectionMatrix(h0),gu++;let G=!f0||lt.position.distanceToSquared(d0)>4||O!==l0;if(f0=!0,d0.copy(lt.position),l0=O,O){if(G){for(let X of _e.suru)X.hi.visible=!1,X.lo&&(X.lo.visible=!1);_e.cim.tazele(lt.position,ya,0),_e.ortu.tazele(lt.position,ya,-99)}}else{for(let X=0;X<_e.suru.length;X++)(G||(X+gu)%3===0)&&_e.suru[X].tazele(lt.position,ya,xt.uzak);(G||gu&1)&&(_e.cim.tazele(lt.position,ya,xt.cimUzak),_e.ortu.tazele(lt.position,ya,xt.ortuUzak))}Je.shadowMap.autoUpdate=!1,Je.shadowMap.needsUpdate=G||gu%(c==="s"?4:xt.golgeAra)===0;let Y=+cs(.35,.02,Fe).toFixed(3);Y!==c0&&(c0=Y,C0.style.opacity=Y),vd(Ue.y,O),rb(),ab(),Je.render(on,lt)}var jS=[.3,.55,.8],Ed=new N,fi=0,Rd=0;function QS(s){let e=_e.mavi,t=e.kok;Ed.copy(t.position),Rd=Math.abs(Pn)<.35?Rd+s:0;let n=Fe>1.75&&Fe<4.9&&Rd>.5;Fe<1.75?it.set(Ue.x+3.2,7.4+Math.sin(fi)*.3,Ue.z-14):Fe<2.35?it.set(14.9,_e.ar.yuk(15,-28.6)+1.9+Math.sin(fi*1.6)*.1,28.2):Fe<5?it.set(Ue.x+(n?1.9:1.5+Math.sin(fi*.5)*1.6),Ue.y+2.5+Math.sin(fi*1.3)*.25,Ue.z-(n?.7:1.8)):Fe<5.6?it.set(Ue.x-4.2,Ue.y+1.4+Math.sin(fi)*.4,Ue.z-1):it.set(Ue.x-24,26,Ue.z-20);let i=_e.ar.yuk(it.x,-it.z);n&&(it.y=i),t.visible=Fe>.9&&Fe<5.7,t.position.lerp(it,1-Math.exp(-(n?3:2.4)*s)),t.position.distanceTo(it)>26&&t.position.copy(it);let r=t.position.x-Ed.x,a=t.position.z-Ed.z,c=(Math.hypot(r,a)/Math.max(s,.001)>1.2?Math.atan2(r,a):Math.atan2(lt.position.x-t.position.x,lt.position.z-t.position.z))-t.rotation.y;c=Math.atan2(Math.sin(c),Math.cos(c)),t.rotation.y+=c*(1-Math.exp(-5*s)),e.ad=n&&t.position.y-i<.16?"dur":Fe>5?"suzul":"uc",t.visible&&e.tazele(s)}var Zt=-1,fs=new N;function eb(s){if(Zt<0)return;Zt+=s;let e=_e.ist,t=_e.inci,n=_e.tas,i=Ht(Zt/.5);e.scale.setScalar(1e-4+.42*(Zt>5.2?1-Ht((Zt-5.2)/.6):i*(1+.16*Math.sin(Ye(Zt/.6)*Math.PI)))),_e.kapak&&(_e.kapak.rotation.x=-1.02*Ht((Zt-.65)/.5)*(Zt>4.6?1-Ht((Zt-4.6)/.5):1)),fs.copy(e.position);let r=Ht((Zt-.95)/.9),a=Ht((Zt-3)/1.1);t.visible=n.visible=Zt>.9&&Zt<4.1;let o=.35+r*1.5+Math.sin(hi*2.4)*.05;it.set(Ue.x,Ue.y+1.5,Ue.z),t.position.set(fs.x-.34*r,fs.y+o,fs.z+.3),n.position.set(fs.x+.34*r,fs.y+o+.06,fs.z+.3),t.position.lerp(it,a),n.position.lerp(it,a);let l=1.25*(1-a*.7);t.scale.setScalar(l),n.scale.set(1.12*l,.86*l,.95*l),n.rotation.y+=s*1.6,Zt>.9&&Zt-s<=.9&&(dd(Nt,fs.clone().setY(fs.y+.6),46,4.6),mr(),Ct.oyna("jump")),hi%.13<s&&t.visible&&Ls(Nt,n.position,1,16760909),Zt>4.05&&Zt-s<=4.05&&(Ls(Nt,it,16),Ei(7)),Zt>6&&(Zt=-1,e.scale.setScalar(1e-4))}function tb(s){let e=Fe>4.6&&Fe<6,t=0;for(let r of _e.halkalar){if(r.k.visible=e,!e){r.once=0,r.gecti=!1,r.gor=0,r.parla=0;continue}it.set(Ue.x,Ue.y+.9,Ue.z).sub(r.k.position);let a=it.dot(r.yon),o=Math.sqrt(Math.max(0,it.lengthSq()-a*a));if(!r.gecti&&r.once<0&&a>=0&&a<4&&o<.8){r.gecti=!0;for(let l=0;l<8;l++){let c=l/8*6.283;it.set(Math.cos(c)*3.4,Math.sin(c)*3.4,0).applyQuaternion(r.k.quaternion).add(r.k.position),Ls(Nt,it,5)}Ei(_e.halkalar.filter(l=>l.gecti).length+1),r.parla=1}else r.gecti&&a<-.5&&(r.gecti=!1);r.once=a,r.gecti&&t++,r.parla=Math.max(0,(r.parla||0)-s*1.4),r.gor=Cn(r.gor??0,a<1.6?1:0,a<1.6?4:8,s),r.gor<.02&&(r.k.visible=!1),r.k.scale.setScalar(Math.max(.01,r.gor*(1+r.parla*.1))),r.k.rotation.z=Math.sin(hi*.8+r.u*40)*.12}let n=Jn[6],i=scrollY+Ft*(fn>Ft?1.55:1.3)>n.t+(n.i-n.f*Ft)*.5;i!==Ot.halkaGiz&&(Ot.halkaGiz=i,je("#halka-sonuc").classList.toggle("gitti",i)),t!==Ot.halka&&(Ot.halka=t,je("#halka-sonuc").textContent=t?t+" halkadan ge\xE7tiniz":"")}function nb(s,e){for(let t of _e.canli){if(t.k.visible=Fe>5.4&&Fe<7,!t.k.visible)continue;let n=t.n==="denizanasi",i=fi*t.h+t.f,r=t.R0,a=t.x+Math.cos(i)*r,o=t.z+Math.sin(i)*r*.8;t.k.position.set(a,t.y+Math.sin(fi*.7+t.f)*.25,-o),n?t.k.rotation.z=Math.sin(fi*.5+t.f)*.14:t.k.rotation.y=Math.atan2(-Math.sin(i),-Math.cos(i)*.8)+(t.n==="d_balina"||t.n==="d_kaplumbaga"?0:Math.sin(fi*6+t.f)*.05)}for(let t of _e.copler){if(!t.var){t.k.visible=!1;continue}t.k.visible=Fe>5.4&&Fe<7,t.k.position.y=t.y+Math.sin(fi+t.f)*.12,t.k.rotation.y+=s*.3,t.k.rotation.z=Math.sin(fi*.7+t.f)*.3}}var Ma=[];function ib(s,e,t,n){let i=document.createElement("button");return i.type="button",i.className="capa",i.setAttribute("aria-label",s),i.addEventListener("click",n),je("#capalar").append(i),Ma.push({b:i,yer:e,ac:t}),i}function sb(){_e.copler.forEach((s,e)=>ib(["Po\u015Feti topla","\u015Ei\u015Feyi topla","Kutuyu topla"][e],s.orta,()=>s.var&&Math.abs(Fe-6)<.07&&lt.position.y<-.1,()=>{s.var=!1,Ot.cop++,pd(Nt,s.k.position,22,.5),Ls(Nt,s.k.position,14,10483172),Ei(Ot.cop*2),je("#cop-sonuc").textContent=Ot.cop<3?`Koyda ${3-Ot.cop} \xE7\xF6p kald\u0131.`:"Koy temiz. Mercanlar\u0131n rengi geri geldi.",Ot.cop===3&&mr();let t=document.activeElement===Ma[e].b;Ma[e].b.hidden=!0,t&&(Ma.find((n,i)=>_e.copler[i].var&&!n.b.hidden)?.b||je("#cop-sonuc")).focus({preventScroll:!0})}))}function rb(){let s=scrollY<Jn[7].t;for(let e of Ma)if(s&&e.ac()){it.copy(e.yer()).project(lt);let n=it.z<1&&Math.abs(it.x)<1.05&&Math.abs(it.y)<1.05;e.b.hidden=!n,n&&(e.b.style.transform=`translate(${(it.x+1)/2*fn}px,${(1-it.y)/2*Ft}px)`)}else e.b.hidden=!0}function ab(){for(let s of Jn){if(s.u>=7)continue;let e=Math.abs(s.u-Fe)<1.1;e!==s.yk&&(s.yk=e,s.k.style.willChange=e?"opacity":"");let t=(scrollY-(s.t+s.i-Ft))/Ft,n=Math.min(.26,Math.max(0,(s.y-84)/Ft-.12)),i=1-cs(n,n+.26,t+(s.f>.5?.06:0));i!==s.a&&(s.a=i,s.k.style.opacity=i,s.k.style.pointerEvents=i<=.01?"none":"")}}var Au=(s,e=0)=>(it.copy(s),it.y+=e,it.project(lt),[(it.x+1)/2*fn,(1-it.y)/2*Ft]),ob=["dance","wave","happy","jump"],Cd=0,lb=s=>{if(!_e||s.target.closest("a,button,.kagit,.belge,.ust,summary"))return;let[e,t]=Au(Ue,1.95),[,n]=Au(Ue,0),i=n-t;Math.abs(s.clientX-e)<i*.42&&s.clientY>t-i*.12&&s.clientY<n+i*.08&&(Math.abs(Pn)<1&&Ct.oyna(ob[Cd++%4],1.1),fd(Nt,Ue,7),Ei(Cd+2),Ei(Cd+4,.12,.1))};for(let s of["main","#sahne"])je(s).addEventListener("click",lb);var N0=s=>s.karta||=cb(s).finally(()=>{s.karta=null});async function cb(s){let e=Cs.hazirla(s).m;for(let t=0;t<6;t++){for(;Je&&(zo||Ci());)await Oo(200);if(!Je)return!1;if(s.kusak===$n)return!0;let n=$n;if(!(!await Bd(su(e))||n!==$n)){if(!e.parent){e.visible=!1,on.add(e);try{if(await zd(e),!Je)return!1;await Gd(e)}finally{e.parent===on&&on.remove(e),e.visible=!0}}if(n===$n)return s.kusak=n,!0}}return!1}var Eu=Us(".yuzler button"),ba={},Mu=()=>Eu.forEach(s=>{s.disabled=!1}),v0="seki",Uo=0,y0=()=>Eu.forEach(s=>s.setAttribute("aria-pressed",s.dataset.kim===cd())),ub=async s=>{let e=++Uo,t=v0=s.dataset.kim,n=je("#ark-soz"),i=t!==cd();if(!Ct){hd(t),y0(),n.textContent=cu[t].soz;return}if(i){let r;s.setAttribute("aria-busy","true");try{if(r=await(ba[t]??=Ai(`varlik/${t}.glb`)),!await N0(r))throw new Error("model karta y\xFCklenemedi")}catch(a){console.error(a),delete ba[t],e===Uo&&(n.textContent="\u015Eu an y\xFCklenemedi. Ba\u011Flant\u0131n\u0131z\u0131 denetleyip yeniden dokunun.");return}finally{(e===Uo||v0!==t)&&s.removeAttribute("aria-busy")}if(e!==Uo||!Ct)return;Ct.giy(r,!Ln),hd(t),y0(),Ot.doydu&&(Ot.doydu=0,je("#elma-gorev").classList.remove("bitti"),je("#elma-gorev").hidden=!1,je("#elma-sonuc").textContent=""),du(Nt,Ue,.8,xt.ad==="az"?24:44),Ls(Nt,it.set(Ue.x,Ue.y+1.1,Ue.z).clone(),22),mr()}n.textContent=cu[t].soz,Ct.oyna(i?"happy":"wave")};Eu.forEach(s=>s.addEventListener("click",()=>ub(s)));for(let s of Jn)s.u<7&&s.e.addEventListener("focusin",e=>{_e&&s.a<=.5&&e.target.matches(":focus-visible")&&A0(s.u)});var Hd=(s,e)=>{document.activeElement===s&&s.matches(":focus-visible")&&je(e).focus({preventScroll:!0})},Sn=je("#elma"),zn=null,U0=()=>{Ot.doydu||(Ot.doydu=1,Hd(Sn,"#elma-sonuc"),je("#elma-gorev").classList.add("bitti"),je("#elma-gorev").hidden=!0,je("#elma-sonuc").textContent=ud()+" doydu. S\u0131rada panodaki maceralar var.",Ct&&(Ct.oyna("jump"),fd(Nt,Ue,10),Ls(Nt,it.set(Ue.x,Ue.y+1.4,Ue.z).clone(),14,14960445),mr()))};Sn.addEventListener("pointerdown",s=>{Ot.doydu||zn||(zn={id:s.pointerId,x:s.clientX,y:s.clientY,t:!1},Sn.setPointerCapture(s.pointerId))});Sn.addEventListener("pointermove",s=>{if(!(!zn||s.pointerId!==zn.id)){if(!zn.t&&Math.hypot(s.clientX-zn.x,s.clientY-zn.y)>8){zn.t=!0,document.body.append(Sn),Sn.classList.add("tasiniyor");try{Sn.setPointerCapture(s.pointerId)}catch{}}zn.t&&(Sn.style.transform=`translate(${s.clientX-46}px,${s.clientY-46}px)`)}});var Wd=s=>{if(!zn||(s.pointerId??zn.id)!==zn.id)return;let e=zn.t;if(zn=null,!!e&&(Sn.dataset.surukle=1,setTimeout(()=>delete Sn.dataset.surukle,60),Sn.classList.remove("tasiniyor"),Sn.style.transform="",je("#elma-gorev").prepend(Sn),_e&&s.type==="pointerup")){let[t,n]=Au(Ue,1.9),[,i]=Au(Ue,0);Math.abs(s.clientX-t)<(i-n)*.6&&s.clientY>n-60&&s.clientY<i+40&&U0()}};addEventListener("pointerup",Wd);addEventListener("pointercancel",Wd);addEventListener("blur",Wd);Sn.addEventListener("click",()=>{if(Sn.dataset.surukle){delete Sn.dataset.surukle;return}U0()});var k0=je(".macera"),Su=je("#onayla"),F0=je("#tel-yazi");Us(".notlar button").forEach(s=>{s.disabled=!1,s.setAttribute("aria-pressed","false"),s.addEventListener("click",()=>{Us(".notlar button").forEach(e=>e.setAttribute("aria-pressed",e===s)),k0.dataset.adim=1,F0.textContent=`\xC7ocu\u011Funuz "${s.dataset.ad}" maceras\u0131 i\xE7in "Yapt\u0131m" dedi.`,Su.disabled=!1,je("#macera-sonuc").textContent="Karar sizin.",Ei(2),Ei(4,.12,.12),Ct&&Ct.oyna("wave")})});Su.addEventListener("click",()=>{Ot.onay=!0,k0.dataset.adim=2,Hd(Su,"#macera-sonuc"),Su.disabled=!0,F0.textContent="Onaylad\u0131n\u0131z. Oyunda \xE7ocu\u011Funuza haber gider.",je("#macera-sonuc").textContent="\u0130stiridyeden bir inci ve bir G\xFCne\u015F Ta\u015F\u0131 \xE7\u0131kt\u0131.",_e&&(Zt=0)});je("#tas").addEventListener("click",s=>{if(!_e||Ot.sis)return;Ot.sis=1,Hd(s.currentTarget,"#sis-sonuc"),s.currentTarget.disabled=!0,je("#sis-sonuc").textContent="Sis kalkt\u0131. S\u0131rada malzeme toplay\u0131p kul\xFCbeyi kurmak var.";let e=td(14,_e.ar.yuk(14,-11.5)+1.2,-14.5);Ls(Nt,e,40),dd(Nt,e,40,5),mr(),gr(2.2,1200,.22),Ct.oyna("jump")});je("#yaprak").addEventListener("click",()=>{_e&&(je("#yaprak-sonuc").textContent="Yapraklar \xE7evresinde d\xF6n\xFCyor.",du(Nt,Ue,1.6,Ln?20:xt.ad==="az"?60:120),Ln?Ct.oyna("happy"):Ct.don(),gr(1.8,2600,.3),[0,3,5].forEach((s,e)=>Ei(s,.1,.2+e*.14)))});je("#odun").addEventListener("click",()=>{if(vr){je("#odun-sonuc").textContent="Ate\u015F harland\u0131, k\u0131v\u0131lc\u0131mlar g\xF6\u011Fe y\xFCkseldi.",vr.guc=Math.min(2,vr.guc+.6);for(let s=0;s<26;s++)Nt.at({t:-Math.random()*.3,omur:1.6+Math.random(),x:_e.atesYer.x,y:_e.atesYer.y+.8,z:_e.atesYer.z,vx:(Math.random()-.5)*2,vy:2+Math.random()*3,vz:(Math.random()-.5)*2,sur:.8,boy:.06+Math.random()*.06,tur:0,r:1,g:.5+Math.random()*.3,b:.12});gr(.6,700,.5),Ct.oyna("jump")}});je("#ses").addEventListener("click",s=>{let e=md();s.currentTarget.classList.toggle("acik",e),je(".ses-yazi").textContent=e?"Sesi kapat":"Sesi a\xE7"});document.addEventListener("visibilitychange",()=>xd(!document.hidden));addEventListener("scroll",()=>Bn.classList.toggle("indi",scrollY>120),{passive:!0});{let s=je(".logo"),e=new Set,t,n,i=()=>{t?.disconnect(),e.clear();let r=s.getBoundingClientRect();t=new IntersectionObserver(a=>{for(let o of a)e[o.isIntersecting?"add":"delete"](o.target);Bn.classList.toggle("logosuz",[...e].some(o=>Bn.classList.contains("duz")||!o.matches(".soz,.kagit")||o.closest(".son")||o.offsetHeight>innerHeight*.7))},{rootMargin:`0px ${Math.round(r.right+8-innerWidth)}px ${Math.round(r.bottom+4-innerHeight)}px 0px`});for(let a of Us(".soz,.durak .kagit,.tabela>*,.kareler>*,.sorular"))t.observe(a)};i(),addEventListener("resize",()=>{clearTimeout(n),n=setTimeout(i,200)})}YS().catch(s=>{console.error(s),ko()});
