(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();const hl="180",Du=0,Yl=1,Iu=2,Rh=1,Ch=2,Ji=3,vn=0,hi=1,He=2,sn=0,Bn=1,je=2,ql=3,Kl=4,Uu=5,In=100,Nu=101,zu=102,Fu=103,ku=104,Ou=200,Bu=201,Gu=202,Hu=203,ao=204,ro=205,Vu=206,Wu=207,Xu=208,Yu=209,qu=210,Ku=211,Zu=212,ju=213,$u=214,oo=0,lo=1,co=2,vs=3,ho=4,uo=5,fo=6,po=7,ul=0,Ju=1,Qu=2,xn=0,Lh=1,Ph=2,Dh=3,dl=4,Ih=5,Uh=6,Nh=7,zh=300,Ms=301,ys=302,mo=303,go=304,cr=306,xo=1e3,Fn=1001,_o=1002,ui=1003,td=1004,oa=1005,Bi=1006,gr=1007,kn=1008,Xi=1009,Fh=1010,kh=1011,Ks=1012,fl=1013,Hn=1014,Gi=1015,Wi=1016,pl=1017,ml=1018,Zs=1020,Oh=35902,Bh=35899,Gh=1021,Hh=1022,zi=1023,js=1026,$s=1027,gl=1028,xl=1029,Vh=1030,_l=1031,vl=1033,Va=33776,Wa=33777,Xa=33778,Ya=33779,vo=35840,Mo=35841,yo=35842,So=35843,wo=36196,bo=37492,To=37496,Eo=37808,Ao=37809,Ro=37810,Co=37811,Lo=37812,Po=37813,Do=37814,Io=37815,Uo=37816,No=37817,zo=37818,Fo=37819,ko=37820,Oo=37821,Bo=36492,Go=36494,Ho=36495,Vo=36283,Wo=36284,Xo=36285,Yo=36286,ed=3200,id=3201,Ml=0,nd=1,mn="",ii="srgb",Ss="srgb-linear",ja="linear",ve="srgb",qn=7680,Zl=519,sd=512,ad=513,rd=514,Wh=515,od=516,ld=517,cd=518,hd=519,qo=35044,tn=35048,jl="300 es",Hi=2e3,$a=2001;class Es{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,t);t.target=null}}}const Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xr=Math.PI/180,Ko=180/Math.PI;function _n(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qe[a&255]+Qe[a>>8&255]+Qe[a>>16&255]+Qe[a>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]).toLowerCase()}function se(a,t,e){return Math.max(t,Math.min(e,a))}function ud(a,t){return(a%t+t)%t}function _r(a,t,e){return(1-e)*a+e*t}function Oi(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function ye(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class Pt{constructor(t=0,e=0){Pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*n+t.x,this.y=s*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vn{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,r,o){let l=i[n+0],c=i[n+1],u=i[n+2],h=i[n+3];const f=s[r+0],d=s[r+1],g=s[r+2],x=s[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==f||c!==d||u!==g){let p=1-o;const m=l*f+c*d+u*g+h*x,M=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const S=Math.sqrt(v),E=Math.atan2(S,m*M);p=Math.sin(p*E)/S,o=Math.sin(o*E)/S}const _=o*M;if(l=l*p+f*_,c=c*p+d*_,u=u*p+g*_,h=h*p+x*_,p===1-o){const S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,n,s,r){const o=i[n],l=i[n+1],c=i[n+2],u=i[n+3],h=s[r],f=s[r+1],d=s[r+2],g=s[r+3];return t[e]=o*g+u*h+l*d-c*f,t[e+1]=l*g+u*f+c*h-o*d,t[e+2]=c*g+u*d+o*f-l*h,t[e+3]=u*g-o*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(n/2),h=o(s/2),f=l(i/2),d=l(n/2),g=l(s/2);switch(r){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(r-n)*d}else if(i>o&&i>h){const d=2*Math.sqrt(1+i-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(n+r)/d,this._z=(s+c)/d}else if(o>h){const d=2*Math.sqrt(1+o-i-h);this._w=(s-c)/d,this._x=(n+r)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-i-o);this._w=(r-n)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,r=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+r*o+n*c-s*l,this._y=n*u+r*l+s*o-i*c,this._z=s*u+r*c+i*l-n*o,this._w=r*u-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,s=this._z,r=this._w;let o=r*t._w+i*t._x+n*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=n,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*i+e*this._x,this._y=d*n+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=r*h+this._w*f,this._x=i*h+this._x*f,this._y=n*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,i=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($l.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($l.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*n-o*i),u=2*(o*e-s*n),h=2*(s*i-r*e);return this.x=e+l*c+r*h-o*u,this.y=i+l*u+o*c-s*h,this.z=n+l*h+s*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*r-i*l,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return vr.copy(this).projectOnVector(t),this.sub(vr)}reflect(t){return this.sub(vr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vr=new A,$l=new Vn;class $t{constructor(t,e,i,n,s,r,o,l,c){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,l,c)}set(t,e,i,n,s,r,o,l,c){const u=this.elements;return u[0]=t,u[1]=n,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],x=n[0],p=n[3],m=n[6],M=n[1],v=n[4],_=n[7],S=n[2],E=n[5],R=n[8];return s[0]=r*x+o*M+l*S,s[3]=r*p+o*v+l*E,s[6]=r*m+o*_+l*R,s[1]=c*x+u*M+h*S,s[4]=c*p+u*v+h*E,s[7]=c*m+u*_+h*R,s[2]=f*x+d*M+g*S,s[5]=f*p+d*v+g*E,s[8]=f*m+d*_+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*o*c-i*s*u+i*o*l+n*s*c-n*r*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*r-o*c,f=o*l-u*s,d=c*s-r*l,g=e*h+i*f+n*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=h*x,t[1]=(n*c-u*i)*x,t[2]=(o*i-n*r)*x,t[3]=f*x,t[4]=(u*e-n*l)*x,t[5]=(n*s-o*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(r*e-i*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-n*c,n*l,-n*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Mr.makeScale(t,e)),this}rotate(t){return this.premultiply(Mr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Mr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Mr=new $t;function Xh(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function Ja(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function dd(){const a=Ja("canvas");return a.style.display="block",a}const Jl={};function Js(a){a in Jl||(Jl[a]=!0,console.warn(a))}function fd(a,t,e){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const Ql=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tc=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pd(){const a={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(n,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===ve&&(n.r=an(n.r),n.g=an(n.g),n.b=an(n.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ve&&(n.r=gs(n.r),n.g=gs(n.g),n.b=gs(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===mn?ja:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,r){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return Js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return Js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(n,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return a.define({[Ss]:{primaries:t,whitePoint:i,transfer:ja,toXYZ:Ql,fromXYZ:tc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:Ql,fromXYZ:tc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),a}const ce=pd();function an(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function gs(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let Kn;class md{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Kn===void 0&&(Kn=Ja("canvas")),Kn.width=t.width,Kn.height=t.height;const n=Kn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Kn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ja("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=an(s[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(an(e[i]/255)*255):e[i]=an(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gd=0;class yl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=_n(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?s.push(yr(n[r].image)):s.push(yr(n[r]))}else s=yr(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function yr(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?md.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xd=0;const Sr=new A;class si extends Es{constructor(t=si.DEFAULT_IMAGE,e=si.DEFAULT_MAPPING,i=Fn,n=Fn,s=Bi,r=kn,o=zi,l=Xi,c=si.DEFAULT_ANISOTROPY,u=mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=_n(),this.name="",this.source=new yl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Sr).x}get height(){return this.source.getSize(Sr).y}get depth(){return this.source.getSize(Sr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xo:t.x=t.x-Math.floor(t.x);break;case Fn:t.x=t.x<0?0:1;break;case _o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xo:t.y=t.y-Math.floor(t.y);break;case Fn:t.y=t.y<0?0:1;break;case _o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}si.DEFAULT_IMAGE=null;si.DEFAULT_MAPPING=zh;si.DEFAULT_ANISOTROPY=1;class Se{constructor(t=0,e=0,i=0,n=1){Se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,_=(d+1)/2,S=(m+1)/2,E=(u+f)/4,R=(h+x)/4,C=(g+p)/4;return v>_&&v>S?v<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(v),n=E/i,s=R/i):_>S?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=E/n,s=C/n):S<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(S),i=R/s,n=C/s),this.set(i,n,s,e),this}let M=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(h-x)/M,this.z=(f-u)/M,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _d extends Es{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);const n={width:t,height:e,depth:i.depth},s=new si(n);this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Bi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new yl(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ri extends _d{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Yh extends si{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ui,this.minFilter=ui,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class vd extends si{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ui,this.minFilter=ui,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wn{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Pi):Pi.fromBufferAttribute(s,r),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),la.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),la.copy(i.boundingBox)),la.applyMatrix4(t.matrixWorld),this.union(la)}const n=t.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ls),ca.subVectors(this.max,Ls),Zn.subVectors(t.a,Ls),jn.subVectors(t.b,Ls),$n.subVectors(t.c,Ls),cn.subVectors(jn,Zn),hn.subVectors($n,jn),bn.subVectors(Zn,$n);let e=[0,-cn.z,cn.y,0,-hn.z,hn.y,0,-bn.z,bn.y,cn.z,0,-cn.x,hn.z,0,-hn.x,bn.z,0,-bn.x,-cn.y,cn.x,0,-hn.y,hn.x,0,-bn.y,bn.x,0];return!wr(e,Zn,jn,$n,ca)||(e=[1,0,0,0,1,0,0,0,1],!wr(e,Zn,jn,$n,ca))?!1:(ha.crossVectors(cn,hn),e=[ha.x,ha.y,ha.z],wr(e,Zn,jn,$n,ca))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const qi=[new A,new A,new A,new A,new A,new A,new A,new A],Pi=new A,la=new Wn,Zn=new A,jn=new A,$n=new A,cn=new A,hn=new A,bn=new A,Ls=new A,ca=new A,ha=new A,Tn=new A;function wr(a,t,e,i,n){for(let s=0,r=a.length-3;s<=r;s+=3){Tn.fromArray(a,s);const o=n.x*Math.abs(Tn.x)+n.y*Math.abs(Tn.y)+n.z*Math.abs(Tn.z),l=t.dot(Tn),c=e.dot(Tn),u=i.dot(Tn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Md=new Wn,Ps=new A,br=new A;class Xn{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Md.setFromPoints(t).getCenter(i);let n=0;for(let s=0,r=t.length;s<r;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);const e=Ps.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ps,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(br.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(br)),this.expandByPoint(Ps.copy(t.center).sub(br))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Ki=new A,Tr=new A,ua=new A,un=new A,Er=new A,da=new A,Ar=new A;class hr{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Tr.copy(t).add(e).multiplyScalar(.5),ua.copy(e).sub(t).normalize(),un.copy(this.origin).sub(Tr);const s=t.distanceTo(e)*.5,r=-this.direction.dot(ua),o=un.dot(this.direction),l=-un.dot(ua),c=un.lengthSq(),u=Math.abs(1-r*r);let h,f,d,g;if(u>0)if(h=r*l-o,f=r*o-l,g=s*u,h>=0)if(f>=-g)if(f<=g){const x=1/u;h*=x,f*=x,d=h*(h+r*f+2*o)+f*(r*h+f+2*l)+c}else f=s,h=Math.max(0,-(r*f+o)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(r*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-r*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(r*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=r>0?-s:s,h=Math.max(0,-(r*f+o)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(Tr).addScaledVector(ua,f),d}intersectSphere(t,e){Ki.subVectors(t.center,this.origin);const i=Ki.dot(this.direction),n=Ki.dot(Ki)-i*i,s=t.radius*t.radius;if(n>s)return null;const r=Math.sqrt(s-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),u>=0?(s=(t.min.y-f.y)*u,r=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,r=(t.min.y-f.y)*u),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,e,i,n,s){Er.subVectors(e,t),da.subVectors(i,t),Ar.crossVectors(Er,da);let r=this.direction.dot(Ar),o;if(r>0){if(n)return null;o=1}else if(r<0)o=-1,r=-r;else return null;un.subVectors(this.origin,t);const l=o*this.direction.dot(da.crossVectors(un,da));if(l<0)return null;const c=o*this.direction.dot(Er.cross(un));if(c<0||l+c>r)return null;const u=-o*un.dot(Ar);return u<0?null:this.at(u/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,i,n,s,r,o,l,c,u,h,f,d,g,x,p){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,l,c,u,h,f,d,g,x,p)}set(t,e,i,n,s,r,o,l,c,u,h,f,d,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=s,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/Jn.setFromMatrixColumn(t,0).length(),s=1/Jn.setFromMatrixColumn(t,1).length(),r=1/Jn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=r*u,d=r*h,g=o*u,x=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*u,d=l*h,g=c*u,x=c*h;e[0]=f+x*o,e[4]=g*o-d,e[8]=r*c,e[1]=r*h,e[5]=r*u,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=r*l}else if(t.order==="ZXY"){const f=l*u,d=l*h,g=c*u,x=c*h;e[0]=f-x*o,e[4]=-r*h,e[8]=g+d*o,e[1]=d+g*o,e[5]=r*u,e[9]=x-f*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const f=r*u,d=r*h,g=o*u,x=o*h;e[0]=l*u,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*h,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,d=r*c,g=o*l,x=o*c;e[0]=l*u,e[4]=x-f*h,e[8]=g*h+d,e[1]=h,e[5]=r*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+g,e[10]=f-x*h}else if(t.order==="XZY"){const f=r*l,d=r*c,g=o*l,x=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+x,e[5]=r*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=o*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yd,t,Sd)}lookAt(t,e,i){const n=this.elements;return gi.subVectors(t,e),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),dn.crossVectors(i,gi),dn.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),dn.crossVectors(i,gi)),dn.normalize(),fa.crossVectors(gi,dn),n[0]=dn.x,n[4]=fa.x,n[8]=gi.x,n[1]=dn.y,n[5]=fa.y,n[9]=gi.y,n[2]=dn.z,n[6]=fa.z,n[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],x=i[6],p=i[10],m=i[14],M=i[3],v=i[7],_=i[11],S=i[15],E=n[0],R=n[4],C=n[8],b=n[12],y=n[1],P=n[5],I=n[9],N=n[13],H=n[2],G=n[6],Z=n[10],J=n[14],Y=n[3],ct=n[7],mt=n[11],Nt=n[15];return s[0]=r*E+o*y+l*H+c*Y,s[4]=r*R+o*P+l*G+c*ct,s[8]=r*C+o*I+l*Z+c*mt,s[12]=r*b+o*N+l*J+c*Nt,s[1]=u*E+h*y+f*H+d*Y,s[5]=u*R+h*P+f*G+d*ct,s[9]=u*C+h*I+f*Z+d*mt,s[13]=u*b+h*N+f*J+d*Nt,s[2]=g*E+x*y+p*H+m*Y,s[6]=g*R+x*P+p*G+m*ct,s[10]=g*C+x*I+p*Z+m*mt,s[14]=g*b+x*N+p*J+m*Nt,s[3]=M*E+v*y+_*H+S*Y,s[7]=M*R+v*P+_*G+S*ct,s[11]=M*C+v*I+_*Z+S*mt,s[15]=M*b+v*N+_*J+S*Nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+s*l*h-n*c*h-s*o*f+i*c*f+n*o*d-i*l*d)+x*(+e*l*d-e*c*f+s*r*f-n*r*d+n*c*u-s*l*u)+p*(+e*c*h-e*o*d-s*r*h+i*r*d+s*o*u-i*c*u)+m*(-n*o*u-e*l*h+e*o*f+n*r*h-i*r*f+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],M=h*p*c-x*f*c+x*l*d-o*p*d-h*l*m+o*f*m,v=g*f*c-u*p*c-g*l*d+r*p*d+u*l*m-r*f*m,_=u*x*c-g*h*c+g*o*d-r*x*d-u*o*m+r*h*m,S=g*h*l-u*x*l-g*o*f+r*x*f+u*o*p-r*h*p,E=e*M+i*v+n*_+s*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/E;return t[0]=M*R,t[1]=(x*f*s-h*p*s-x*n*d+i*p*d+h*n*m-i*f*m)*R,t[2]=(o*p*s-x*l*s+x*n*c-i*p*c-o*n*m+i*l*m)*R,t[3]=(h*l*s-o*f*s-h*n*c+i*f*c+o*n*d-i*l*d)*R,t[4]=v*R,t[5]=(u*p*s-g*f*s+g*n*d-e*p*d-u*n*m+e*f*m)*R,t[6]=(g*l*s-r*p*s-g*n*c+e*p*c+r*n*m-e*l*m)*R,t[7]=(r*f*s-u*l*s+u*n*c-e*f*c-r*n*d+e*l*d)*R,t[8]=_*R,t[9]=(g*h*s-u*x*s-g*i*d+e*x*d+u*i*m-e*h*m)*R,t[10]=(r*x*s-g*o*s+g*i*c-e*x*c-r*i*m+e*o*m)*R,t[11]=(u*o*s-r*h*s-u*i*c+e*h*c+r*i*d-e*o*d)*R,t[12]=S*R,t[13]=(u*x*n-g*h*n+g*i*f-e*x*f-u*i*p+e*h*p)*R,t[14]=(g*o*n-r*x*n-g*i*l+e*x*l+r*i*p-e*o*p)*R,t[15]=(r*h*n-u*o*n+u*i*l-e*h*l-r*i*f+e*o*f)*R,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,r=t.x,o=t.y,l=t.z,c=s*r,u=s*o;return this.set(c*r+i,c*o-n*l,c*l+n*o,0,c*o+n*l,u*o+i,u*l-n*r,0,c*l-n*o,u*l+n*r,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,r){return this.set(1,i,s,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,c=s+s,u=r+r,h=o+o,f=s*c,d=s*u,g=s*h,x=r*u,p=r*h,m=o*h,M=l*c,v=l*u,_=l*h,S=i.x,E=i.y,R=i.z;return n[0]=(1-(x+m))*S,n[1]=(d+_)*S,n[2]=(g-v)*S,n[3]=0,n[4]=(d-_)*E,n[5]=(1-(f+m))*E,n[6]=(p+M)*E,n[7]=0,n[8]=(g+v)*R,n[9]=(p-M)*R,n[10]=(1-(f+x))*R,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let s=Jn.set(n[0],n[1],n[2]).length();const r=Jn.set(n[4],n[5],n[6]).length(),o=Jn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],Di.copy(this);const c=1/s,u=1/r,h=1/o;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=u,Di.elements[5]*=u,Di.elements[6]*=u,Di.elements[8]*=h,Di.elements[9]*=h,Di.elements[10]*=h,e.setFromRotationMatrix(Di),i.x=s,i.y=r,i.z=o,this}makePerspective(t,e,i,n,s,r,o=Hi,l=!1){const c=this.elements,u=2*s/(e-t),h=2*s/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n);let g,x;if(l)g=s/(r-s),x=r*s/(r-s);else if(o===Hi)g=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(o===$a)g=-r/(r-s),x=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,r,o=Hi,l=!1){const c=this.elements,u=2/(e-t),h=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n);let g,x;if(l)g=1/(r-s),x=r/(r-s);else if(o===Hi)g=-2/(r-s),x=-(r+s)/(r-s);else if(o===$a)g=-1/(r-s),x=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Jn=new A,Di=new me,yd=new A(0,0,0),Sd=new A(1,1,1),dn=new A,fa=new A,gi=new A,ec=new me,ic=new Vn;class Ci{constructor(t=0,e=0,i=0,n=Ci.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],r=n[4],o=n[8],l=n[1],c=n[5],u=n[9],h=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-se(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ec.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ec,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ic.setFromEuler(this),this.setFromQuaternion(ic,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ci.DEFAULT_ORDER="XYZ";class Sl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wd=0;const nc=new A,Qn=new Vn,Zi=new me,pa=new A,Ds=new A,bd=new A,Td=new Vn,sc=new A(1,0,0),ac=new A(0,1,0),rc=new A(0,0,1),oc={type:"added"},Ed={type:"removed"},ts={type:"childadded",child:null},Rr={type:"childremoved",child:null};class Oe extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=_n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new A,e=new Ci,i=new Vn,n=new A(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new me},normalMatrix:{value:new $t}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qn.setFromAxisAngle(t,e),this.quaternion.multiply(Qn),this}rotateOnWorldAxis(t,e){return Qn.setFromAxisAngle(t,e),this.quaternion.premultiply(Qn),this}rotateX(t){return this.rotateOnAxis(sc,t)}rotateY(t){return this.rotateOnAxis(ac,t)}rotateZ(t){return this.rotateOnAxis(rc,t)}translateOnAxis(t,e){return nc.copy(t).applyQuaternion(this.quaternion),this.position.add(nc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sc,t)}translateY(t){return this.translateOnAxis(ac,t)}translateZ(t){return this.translateOnAxis(rc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?pa.copy(t):pa.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Ds,pa,this.up):Zi.lookAt(pa,Ds,this.up),this.quaternion.setFromRotationMatrix(Zi),n&&(Zi.extractRotation(n.matrixWorld),Qn.setFromRotationMatrix(Zi),this.quaternion.premultiply(Qn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(oc),ts.child=t,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ed),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(oc),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,bd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,Td,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),h=r(t.shapes),f=r(t.skeletons),d=r(t.animations),g=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=n,i;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}Oe.DEFAULT_UP=new A(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ii=new A,ji=new A,Cr=new A,$i=new A,es=new A,is=new A,lc=new A,Lr=new A,Pr=new A,Dr=new A,Ir=new Se,Ur=new Se,Nr=new Se;class Ei{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ii.subVectors(t,e),n.cross(Ii);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Ii.subVectors(n,e),ji.subVectors(i,e),Cr.subVectors(t,e);const r=Ii.dot(Ii),o=Ii.dot(ji),l=Ii.dot(Cr),c=ji.dot(ji),u=ji.dot(Cr),h=r*c-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(c*l-o*u)*f,g=(r*u-o*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(t,e,i,n,s,r,o,l){return this.getBarycoord(t,e,i,n,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$i.x),l.addScaledVector(r,$i.y),l.addScaledVector(o,$i.z),l)}static getInterpolatedAttribute(t,e,i,n,s,r){return Ir.setScalar(0),Ur.setScalar(0),Nr.setScalar(0),Ir.fromBufferAttribute(t,e),Ur.fromBufferAttribute(t,i),Nr.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(Ir,s.x),r.addScaledVector(Ur,s.y),r.addScaledVector(Nr,s.z),r}static isFrontFacing(t,e,i,n){return Ii.subVectors(i,e),ji.subVectors(t,e),Ii.cross(ji).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),Ii.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ei.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ei.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return Ei.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return Ei.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ei.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let r,o;es.subVectors(n,i),is.subVectors(s,i),Lr.subVectors(t,i);const l=es.dot(Lr),c=is.dot(Lr);if(l<=0&&c<=0)return e.copy(i);Pr.subVectors(t,n);const u=es.dot(Pr),h=is.dot(Pr);if(u>=0&&h<=u)return e.copy(n);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(i).addScaledVector(es,r);Dr.subVectors(t,s);const d=es.dot(Dr),g=is.dot(Dr);if(g>=0&&d<=g)return e.copy(s);const x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(is,o);const p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return lc.subVectors(s,n),o=(h-u)/(h-u+(d-g)),e.copy(n).addScaledVector(lc,o);const m=1/(p+x+f);return r=x*m,o=f*m,e.copy(i).addScaledVector(es,r).addScaledVector(is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fn={h:0,s:0,l:0},ma={h:0,s:0,l:0};function zr(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class K{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ii){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ce.workingColorSpace){if(t=ud(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=zr(r,s,t+1/3),this.g=zr(r,s,t),this.b=zr(r,s,t-1/3)}return ce.colorSpaceToWorking(this,n),this}setStyle(t,e=ii){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ii){const i=qh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=an(t.r),this.g=an(t.g),this.b=an(t.b),this}copyLinearToSRGB(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ii){return ce.workingToColorSpace(ti.copy(this),t),Math.round(se(ti.r*255,0,255))*65536+Math.round(se(ti.g*255,0,255))*256+Math.round(se(ti.b*255,0,255))}getHexString(t=ii){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(ti.copy(this),e);const i=ti.r,n=ti.g,s=ti.b,r=Math.max(i,n,s),o=Math.min(i,n,s);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=u<=.5?h/(r+o):h/(2-r-o),r){case i:l=(n-s)/h+(n<s?6:0);break;case n:l=(s-i)/h+2;break;case s:l=(i-n)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(ti.copy(this),e),t.r=ti.r,t.g=ti.g,t.b=ti.b,t}getStyle(t=ii){ce.workingToColorSpace(ti.copy(this),t);const e=ti.r,i=ti.g,n=ti.b;return t!==ii?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(fn),this.setHSL(fn.h+t,fn.s+e,fn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(fn),t.getHSL(ma);const i=_r(fn.h,ma.h,e),n=_r(fn.s,ma.s,e),s=_r(fn.l,ma.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ti=new K;K.NAMES=qh;let Ad=0;class ln extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=_n(),this.name="",this.type="Material",this.blending=Bn,this.side=vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ao,this.blendDst=ro,this.blendEquation=In,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qn,this.stencilZFail=qn,this.stencilZPass=qn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Bn&&(i.blending=this.blending),this.side!==vn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ao&&(i.blendSrc=this.blendSrc),this.blendDst!==ro&&(i.blendDst=this.blendDst),this.blendEquation!==In&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==qn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==qn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(e){const s=n(t.textures),r=n(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class rn extends ln{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new K(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ve=new A,ga=new Pt;let Rd=0;class be{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=qo,this.updateRanges=[],this.gpuType=Gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ga.fromBufferAttribute(this,e),ga.applyMatrix3(t),this.setXY(e,ga.x,ga.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Oi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ye(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Oi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Oi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Oi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Oi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),n=ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),n=ye(n,this.array),s=ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qo&&(t.usage=this.usage),t}}class Kh extends be{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Zh extends be{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class he extends be{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Cd=0;const wi=new me,Fr=new Oe,ns=new A,xi=new Wn,Is=new Wn,Ke=new A;class De extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=_n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xh(t)?Zh:Kh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new $t().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,e,i){return wi.makeTranslation(t,e,i),this.applyMatrix4(wi),this}scale(t,e,i){return wi.makeScale(t,e,i),this.applyMatrix4(wi),this}lookAt(t){return Fr.lookAt(t),Fr.updateMatrix(),this.applyMatrix4(Fr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new he(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];xi.setFromBufferAttribute(s),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const i=this.boundingSphere.center;if(xi.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const o=e[s];Is.setFromBufferAttribute(o),this.morphTargetsRelative?(Ke.addVectors(xi.min,Is.min),xi.expandByPoint(Ke),Ke.addVectors(xi.max,Is.max),xi.expandByPoint(Ke)):(xi.expandByPoint(Is.min),xi.expandByPoint(Is.max))}xi.getCenter(i);let n=0;for(let s=0,r=t.count;s<r;s++)Ke.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Ke));if(e)for(let s=0,r=e.length;s<r;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ke.fromBufferAttribute(o,c),l&&(ns.fromBufferAttribute(t,c),Ke.add(ns)),n=Math.max(n,i.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new A,l[C]=new A;const c=new A,u=new A,h=new A,f=new Pt,d=new Pt,g=new Pt,x=new A,p=new A;function m(C,b,y){c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,y),f.fromBufferAttribute(s,C),d.fromBufferAttribute(s,b),g.fromBufferAttribute(s,y),u.sub(c),h.sub(c),d.sub(f),g.sub(f);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(P),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(P),o[C].add(x),o[b].add(x),o[y].add(x),l[C].add(p),l[b].add(p),l[y].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,b=M.length;C<b;++C){const y=M[C],P=y.start,I=y.count;for(let N=P,H=P+I;N<H;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const v=new A,_=new A,S=new A,E=new A;function R(C){S.fromBufferAttribute(n,C),E.copy(S);const b=o[C];v.copy(b),v.sub(S.multiplyScalar(S.dot(b))).normalize(),_.crossVectors(E,b);const P=_.dot(l[C])<0?-1:1;r.setXYZW(C,v.x,v.y,v.z,P)}for(let C=0,b=M.length;C<b;++C){const y=M[C],P=y.start,I=y.count;for(let N=P,H=P+I;N<H;N+=3)R(t.getX(N+0)),R(t.getX(N+1)),R(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const n=new A,s=new A,r=new A,o=new A,l=new A,c=new A,u=new A,h=new A;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),u.subVectors(r,s),h.subVectors(n,s),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),u.subVectors(r,s),h.subVectors(n,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let d=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new be(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(n[l]=u,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const c in n){const u=n[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cc=new me,En=new hr,xa=new Xn,hc=new A,_a=new A,va=new A,Ma=new A,kr=new A,ya=new A,uc=new A,Sa=new A;class oe extends Oe{constructor(t=new De,e=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(s&&o){ya.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(kr.fromBufferAttribute(h,t),r?ya.addScaledVector(kr,u):ya.addScaledVector(kr.sub(e),u))}e.add(ya)}return e}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(s),En.copy(t.ray).recast(t.near),!(xa.containsPoint(En.origin)===!1&&(En.intersectSphere(xa,hc)===null||En.origin.distanceToSquared(hc)>(t.far-t.near)**2))&&(cc.copy(s).invert(),En.copy(t.ray).applyMatrix4(cc),!(i.boundingBox!==null&&En.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,En)))}_computeIntersections(t,e,i){let n;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,x=f.length;g<x;g++){const p=f[g],m=r[p.materialIndex],M=Math.max(p.start,d.start),v=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let _=M,S=v;_<S;_+=3){const E=o.getX(_),R=o.getX(_+1),C=o.getX(_+2);n=wa(this,m,t,i,c,u,h,E,R,C),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{const g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){const M=o.getX(p),v=o.getX(p+1),_=o.getX(p+2);n=wa(this,r,t,i,c,u,h,M,v,_),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=f.length;g<x;g++){const p=f[g],m=r[p.materialIndex],M=Math.max(p.start,d.start),v=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let _=M,S=v;_<S;_+=3){const E=_,R=_+1,C=_+2;n=wa(this,m,t,i,c,u,h,E,R,C),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{const g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){const M=p,v=p+1,_=p+2;n=wa(this,r,t,i,c,u,h,M,v,_),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}}function Ld(a,t,e,i,n,s,r,o){let l;if(t.side===hi?l=i.intersectTriangle(r,s,n,!0,o):l=i.intersectTriangle(n,s,r,t.side===vn,o),l===null)return null;Sa.copy(o),Sa.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo(Sa);return c<e.near||c>e.far?null:{distance:c,point:Sa.clone(),object:a}}function wa(a,t,e,i,n,s,r,o,l,c){a.getVertexPosition(o,_a),a.getVertexPosition(l,va),a.getVertexPosition(c,Ma);const u=Ld(a,t,e,i,_a,va,Ma,uc);if(u){const h=new A;Ei.getBarycoord(uc,_a,va,Ma,h),n&&(u.uv=Ei.getInterpolatedAttribute(n,o,l,c,h,new Pt)),s&&(u.uv1=Ei.getInterpolatedAttribute(s,o,l,c,h,new Pt)),r&&(u.normal=Ei.getInterpolatedAttribute(r,o,l,c,h,new A),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new A,materialIndex:0};Ei.getNormal(_a,va,Ma,f.normal),u.face=f,u.barycoord=h}return u}class Ai extends De{constructor(t=1,e=1,i=1,n=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:r};const o=this;n=Math.floor(n),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,r,s,0),g("z","y","x",1,-1,i,e,-t,r,s,1),g("x","z","y",1,1,t,i,e,n,r,2),g("x","z","y",1,-1,t,i,-e,n,r,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(h,2));function g(x,p,m,M,v,_,S,E,R,C,b){const y=_/R,P=S/C,I=_/2,N=S/2,H=E/2,G=R+1,Z=C+1;let J=0,Y=0;const ct=new A;for(let mt=0;mt<Z;mt++){const Nt=mt*P-N;for(let ie=0;ie<G;ie++){const Te=ie*y-I;ct[x]=Te*M,ct[p]=Nt*v,ct[m]=H,c.push(ct.x,ct.y,ct.z),ct[x]=0,ct[p]=0,ct[m]=E>0?1:-1,u.push(ct.x,ct.y,ct.z),h.push(ie/R),h.push(1-mt/C),J+=1}}for(let mt=0;mt<C;mt++)for(let Nt=0;Nt<R;Nt++){const ie=f+Nt+G*mt,Te=f+Nt+G*(mt+1),Ce=f+(Nt+1)+G*(mt+1),ge=f+(Nt+1)+G*mt;l.push(ie,Te,ge),l.push(Te,Ce,ge),Y+=6}o.addGroup(d,Y,b),d+=Y,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ai(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ws(a){const t={};for(const e in a){t[e]={};for(const i in a[e]){const n=a[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function oi(a){const t={};for(let e=0;e<a.length;e++){const i=ws(a[e]);for(const n in i)t[n]=i[n]}return t}function Pd(a){const t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function jh(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Qs={clone:ws,merge:oi};var Dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ne extends ln{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dd,this.fragmentShader=Id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=Pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class $h extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const pn=new A,dc=new Pt,fc=new Pt;class Mi extends $h{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ko*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pn.x,pn.y).multiplyScalar(-t/pn.z),pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pn.x,pn.y).multiplyScalar(-t/pn.z)}getViewSize(t,e){return this.getViewBounds(t,dc,fc),e.subVectors(fc,dc)}setViewOffset(t,e,i,n,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*n/l,e-=r.offsetY*i/c,n*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ss=-90,as=1;class Ud extends Oe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Mi(ss,as,t,e);n.layers=this.layers,this.add(n);const s=new Mi(ss,as,t,e);s.layers=this.layers,this.add(s);const r=new Mi(ss,as,t,e);r.layers=this.layers,this.add(r);const o=new Mi(ss,as,t,e);o.layers=this.layers,this.add(o);const l=new Mi(ss,as,t,e);l.layers=this.layers,this.add(l);const c=new Mi(ss,as,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,r,o,l]=e;for(const c of e)this.remove(c);if(t===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$a)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,r),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Jh extends si{constructor(t=[],e=Ms,i,n,s,r,o,l,c,u){super(t,e,i,n,s,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Nd extends Ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Jh(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ai(5,5,5),s=new Ne({name:"CubemapFromEquirect",uniforms:ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hi,blending:sn});s.uniforms.tEquirect.value=e;const r=new oe(n,s),o=e.minFilter;return e.minFilter===kn&&(e.minFilter=Bi),new Ud(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(s)}}class te extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zd={type:"move"};class Or{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zd)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new te;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class wl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new K(t),this.density=e}clone(){return new wl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Fd extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class kd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qo,this.updateRanges=[],this.version=0,this.uuid=_n()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ri=new A;class Qa{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix4(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyNormalMatrix(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.transformDirection(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Oi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ye(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Oi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Oi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Oi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Oi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),n=ye(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),n=ye(n,this.array),s=ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Qa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Zo extends ln{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new K(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let rs;const Us=new A,os=new A,ls=new A,cs=new Pt,Ns=new Pt,Qh=new me,ba=new A,zs=new A,Ta=new A,pc=new Pt,Br=new Pt,mc=new Pt;class gc extends Oe{constructor(t=new Zo){if(super(),this.isSprite=!0,this.type="Sprite",rs===void 0){rs=new De;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new kd(e,5);rs.setIndex([0,1,2,0,2,3]),rs.setAttribute("position",new Qa(i,3,0,!1)),rs.setAttribute("uv",new Qa(i,2,3,!1))}this.geometry=rs,this.material=t,this.center=new Pt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),os.setFromMatrixScale(this.matrixWorld),Qh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ls.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&os.multiplyScalar(-ls.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const r=this.center;Ea(ba.set(-.5,-.5,0),ls,r,os,n,s),Ea(zs.set(.5,-.5,0),ls,r,os,n,s),Ea(Ta.set(.5,.5,0),ls,r,os,n,s),pc.set(0,0),Br.set(1,0),mc.set(1,1);let o=t.ray.intersectTriangle(ba,zs,Ta,!1,Us);if(o===null&&(Ea(zs.set(-.5,.5,0),ls,r,os,n,s),Br.set(0,1),o=t.ray.intersectTriangle(ba,Ta,zs,!1,Us),o===null))return;const l=t.ray.origin.distanceTo(Us);l<t.near||l>t.far||e.push({distance:l,point:Us.clone(),uv:Ei.getInterpolation(Us,ba,zs,Ta,pc,Br,mc,new Pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ea(a,t,e,i,n,s){cs.subVectors(a,e).addScalar(.5).multiply(i),n!==void 0?(Ns.x=s*cs.x-n*cs.y,Ns.y=n*cs.x+s*cs.y):Ns.copy(cs),a.copy(t),a.x+=Ns.x,a.y+=Ns.y,a.applyMatrix4(Qh)}class Od extends si{constructor(t=null,e=1,i=1,n,s,r,o,l,c=ui,u=ui,h,f){super(null,r,o,l,c,u,n,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xc extends be{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const hs=new me,_c=new me,Aa=[],vc=new Wn,Bd=new me,Fs=new oe,ks=new Xn;class jo extends oe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Bd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,hs),vc.copy(t.boundingBox).applyMatrix4(hs),this.boundingBox.union(vc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,hs),ks.copy(t.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,r=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(Fs.geometry=this.geometry,Fs.material=this.material,Fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(i),t.ray.intersectsSphere(ks)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,hs),_c.multiplyMatrices(i,hs),Fs.matrixWorld=_c,Fs.raycast(t,Aa);for(let r=0,o=Aa.length;r<o;r++){const l=Aa[r];l.instanceId=s,l.object=this,e.push(l)}Aa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Od(new Float32Array(n*this.count),n,this.count,gl,Gi));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=n*t;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Gr=new A,Gd=new A,Hd=new $t;class Pn{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Gr.subVectors(i,e).cross(Gd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Gr),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Hd.getNormalMatrix(t),n=this.coplanarPoint(Gr).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const An=new Xn,Vd=new Pt(.5,.5),Ra=new A;class bl{constructor(t=new Pn,e=new Pn,i=new Pn,n=new Pn,s=new Pn,r=new Pn){this.planes=[t,e,i,n,s,r]}set(t,e,i,n,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hi,i=!1){const n=this.planes,s=t.elements,r=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],g=s[8],x=s[9],p=s[10],m=s[11],M=s[12],v=s[13],_=s[14],S=s[15];if(n[0].setComponents(c-r,d-u,m-g,S-M).normalize(),n[1].setComponents(c+r,d+u,m+g,S+M).normalize(),n[2].setComponents(c+o,d+h,m+x,S+v).normalize(),n[3].setComponents(c-o,d-h,m-x,S-v).normalize(),i)n[4].setComponents(l,f,p,_).normalize(),n[5].setComponents(c-l,d-f,m-p,S-_).normalize();else if(n[4].setComponents(c-l,d-f,m-p,S-_).normalize(),e===Hi)n[5].setComponents(c+l,d+f,m+p,S+_).normalize();else if(e===$a)n[5].setComponents(l,f,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),An.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),An.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(An)}intersectsSprite(t){An.center.set(0,0,0);const e=Vd.distanceTo(t.center);return An.radius=.7071067811865476+e,An.applyMatrix4(t.matrixWorld),this.intersectsSphere(An)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Ra.x=n.normal.x>0?t.max.x:t.min.x,Ra.y=n.normal.y>0?t.max.y:t.min.y,Ra.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class tu extends ln{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new K(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const tr=new A,er=new A,Mc=new me,Os=new hr,Ca=new Xn,Hr=new A,yc=new A;class Wd extends Oe{constructor(t=new De,e=new tu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)tr.fromBufferAttribute(e,n-1),er.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=tr.distanceTo(er);t.setAttribute("lineDistance",new he(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ca.copy(i.boundingSphere),Ca.applyMatrix4(n),Ca.radius+=s,t.ray.intersectsSphere(Ca)===!1)return;Mc.copy(n).invert(),Os.copy(t.ray).applyMatrix4(Mc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const d=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let x=d,p=g-1;x<p;x+=c){const m=u.getX(x),M=u.getX(x+1),v=La(this,t,Os,l,m,M,x);v&&e.push(v)}if(this.isLineLoop){const x=u.getX(g-1),p=u.getX(d),m=La(this,t,Os,l,x,p,g-1);m&&e.push(m)}}else{const d=Math.max(0,r.start),g=Math.min(f.count,r.start+r.count);for(let x=d,p=g-1;x<p;x+=c){const m=La(this,t,Os,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=La(this,t,Os,l,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function La(a,t,e,i,n,s,r){const o=a.geometry.attributes.position;if(tr.fromBufferAttribute(o,n),er.fromBufferAttribute(o,s),e.distanceSqToSegment(tr,er,Hr,yc)>i)return;Hr.applyMatrix4(a.matrixWorld);const c=t.ray.origin.distanceTo(Hr);if(!(c<t.near||c>t.far))return{distance:c,point:yc.clone().applyMatrix4(a.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:a}}const Sc=new A,wc=new A;class Xd extends Wd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)Sc.fromBufferAttribute(e,n),wc.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Sc.distanceTo(wc);t.setAttribute("lineDistance",new he(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $o extends ln{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new K(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const bc=new me,Jo=new hr,Pa=new Xn,Da=new A;class Qo extends Oe{constructor(t=new De,e=new $o){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(n),Pa.radius+=s,t.ray.intersectsSphere(Pa)===!1)return;bc.copy(n).invert(),Jo.copy(t.ray).applyMatrix4(bc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let g=f,x=d;g<x;g++){const p=c.getX(g);Da.fromBufferAttribute(h,p),Tc(Da,p,l,n,t,e,this)}}else{const f=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let g=f,x=d;g<x;g++)Da.fromBufferAttribute(h,g),Tc(Da,g,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Tc(a,t,e,i,n,s,r){const o=Jo.distanceSqToPoint(a);if(o<e){const l=new A;Jo.closestPointToPoint(a,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class ir extends si{constructor(t,e,i,n,s,r,o,l,c){super(t,e,i,n,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class eu extends si{constructor(t,e,i=Hn,n,s,r,o=ui,l=ui,c,u=js,h=1){if(u!==js&&u!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,n,s,r,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new yl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class iu extends si{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Tl extends De{constructor(t=1,e=1,i=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const u=[],h=[],f=[],d=[];let g=0;const x=[],p=i/2;let m=0;M(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new he(h,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(d,2));function M(){const _=new A,S=new A;let E=0;const R=(e-t)/i;for(let C=0;C<=s;C++){const b=[],y=C/s,P=y*(e-t)+t;for(let I=0;I<=n;I++){const N=I/n,H=N*l+o,G=Math.sin(H),Z=Math.cos(H);S.x=P*G,S.y=-y*i+p,S.z=P*Z,h.push(S.x,S.y,S.z),_.set(G,R,Z).normalize(),f.push(_.x,_.y,_.z),d.push(N,1-y),b.push(g++)}x.push(b)}for(let C=0;C<n;C++)for(let b=0;b<s;b++){const y=x[b][C],P=x[b+1][C],I=x[b+1][C+1],N=x[b][C+1];(t>0||b!==0)&&(u.push(y,P,N),E+=3),(e>0||b!==s-1)&&(u.push(P,I,N),E+=3)}c.addGroup(m,E,0),m+=E}function v(_){const S=g,E=new Pt,R=new A;let C=0;const b=_===!0?t:e,y=_===!0?1:-1;for(let I=1;I<=n;I++)h.push(0,p*y,0),f.push(0,y,0),d.push(.5,.5),g++;const P=g;for(let I=0;I<=n;I++){const H=I/n*l+o,G=Math.cos(H),Z=Math.sin(H);R.x=b*Z,R.y=p*y,R.z=b*G,h.push(R.x,R.y,R.z),f.push(0,y,0),E.x=G*.5+.5,E.y=Z*.5*y+.5,d.push(E.x,E.y),g++}for(let I=0;I<n;I++){const N=S+I,H=P+I;_===!0?u.push(H,H+1,N):u.push(H+1,H,N),C+=3}c.addGroup(m,C,_===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tl(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Yd{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let n=0;const s=i.length;let r;e?r=e:r=t*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-r,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===r)return n/(s-1);const u=i[n],f=i[n+1]-u,d=(r-u)/f;return(n+d)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);const r=this.getPoint(n),o=this.getPoint(s),l=e||(r.isVector2?new Pt:new A);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new A,n=[],s=[],r=[],o=new A,l=new me;for(let d=0;d<=t;d++){const g=d/t;n[d]=this.getTangentAt(g,new A)}s[0]=new A,r[0]=new A;let c=Number.MAX_VALUE;const u=Math.abs(n[0].x),h=Math.abs(n[0].y),f=Math.abs(n[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),r[0].crossVectors(n[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(se(n[d-1].dot(n[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,g))}r[d].crossVectors(n[d],s[d])}if(e===!0){let d=Math.acos(se(s[0].dot(s[t]),-1,1));d/=t,n[0].dot(o.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(n[g],d*g)),r[g].crossVectors(n[g],s[g])}return{tangents:n,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function El(){let a=0,t=0,e=0,i=0;function n(s,r,o,l){a=s,t=o,e=-3*s+3*r-2*o-l,i=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,c){n(r,o,c*(o-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,c,u,h){let f=(r-s)/c-(o-s)/(c+u)+(o-r)/u,d=(o-r)/u-(l-r)/(u+h)+(l-o)/h;f*=u,d*=u,n(r,o,f,d)},calc:function(s){const r=s*s,o=r*s;return a+t*s+e*r+i*o}}}const Ia=new A,Vr=new El,Wr=new El,Xr=new El;class qd extends Yd{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new A){const i=e,n=this.points,s=n.length,r=(s-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=n[(o-1)%s]:(Ia.subVectors(n[0],n[1]).add(n[0]),c=Ia);const h=n[o%s],f=n[(o+1)%s];if(this.closed||o+2<s?u=n[(o+2)%s]:(Ia.subVectors(n[s-1],n[s-2]).add(n[s-1]),u=Ia),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Vr.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,p),Wr.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,p),Xr.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(Vr.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Wr.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Xr.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Vr.calc(l),Wr.calc(l),Xr.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new A().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Mn extends De{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,r=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,u=l+1,h=t/o,f=e/l,d=[],g=[],x=[],p=[];for(let m=0;m<u;m++){const M=m*f-r;for(let v=0;v<c;v++){const _=v*h-s;g.push(_,-M,0),x.push(0,0,1),p.push(v/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){const v=M+c*m,_=M+c*(m+1),S=M+1+c*(m+1),E=M+1+c*m;d.push(v,_,E),d.push(_,S,E)}this.setIndex(d),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.width,t.height,t.widthSegments,t.heightSegments)}}class ta extends De{constructor(t=.5,e=1,i=32,n=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],u=[];let h=t;const f=(e-t)/n,d=new A,g=new Pt;for(let x=0;x<=n;x++){for(let p=0;p<=i;p++){const m=s+p/i*r;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<n;x++){const p=x*(i+1);for(let m=0;m<i;m++){const M=m+p,v=M,_=M+i+1,S=M+i+2,E=M+1;o.push(v,_,E),o.push(_,S,E)}}this.setIndex(o),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ta(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Al extends De{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const u=[],h=new A,f=new A,d=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){const M=[],v=m/i;let _=0;m===0&&r===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){const E=S/e;h.x=-t*Math.cos(n+E*s)*Math.sin(r+v*o),h.y=t*Math.cos(r+v*o),h.z=t*Math.sin(n+E*s)*Math.sin(r+v*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),p.push(E+_,1-v),M.push(c++)}u.push(M)}for(let m=0;m<i;m++)for(let M=0;M<e;M++){const v=u[m][M+1],_=u[m][M],S=u[m+1][M],E=u[m+1][M+1];(m!==0||r>0)&&d.push(v,_,E),(m!==i-1||l<Math.PI)&&d.push(_,S,E)}this.setIndex(d),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Al(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Kd extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class re extends ln{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new K(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ec extends ln{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new K(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Zd extends ln{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class jd extends ln{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Rl extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new K(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class $d extends Rl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Yr=new me,Ac=new A,Rc=new A;class nu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=Xi,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bl,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Ac.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ac),Rc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rc),e.updateMatrixWorld(),Yr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yr,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Cc=new me,Bs=new A,qr=new A;class Jd extends nu{constructor(){super(new Mi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Pt(4,2),this._viewportCount=6,this._viewports=[new Se(2,1,1,1),new Se(0,1,1,1),new Se(3,1,1,1),new Se(1,1,1,1),new Se(3,0,1,1),new Se(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Bs.setFromMatrixPosition(t.matrixWorld),i.position.copy(Bs),qr.copy(i.position),qr.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(qr),i.updateMatrixWorld(),n.makeTranslation(-Bs.x,-Bs.y,-Bs.z),Cc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cc,i.coordinateSystem,i.reversedDepth)}}class tl extends Rl{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Jd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Cl extends $h{constructor(t=-1,e=1,i=1,n=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,r=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Qd extends nu{constructor(){super(new Cl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Lc extends Rl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Qd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class tf extends Mi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class ef{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Pc=new me;class nf{constructor(t,e,i=0,n=1/0){this.ray=new hr(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Sl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pc),this}intersectObject(t,e=!0,i=[]){return el(t,this,i,e),i.sort(Dc),i}intersectObjects(t,e=!0,i=[]){for(let n=0,s=t.length;n<s;n++)el(t[n],this,i,e);return i.sort(Dc),i}}function Dc(a,t){return a.distance-t.distance}function el(a,t,e,i){let n=!0;if(a.layers.test(t.layers)&&a.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const s=a.children;for(let r=0,o=s.length;r<o;r++)el(s[r],t,e,!0)}}function Ic(a,t,e,i){const n=sf(i);switch(e){case Gh:return a*t;case gl:return a*t/n.components*n.byteLength;case xl:return a*t/n.components*n.byteLength;case Vh:return a*t*2/n.components*n.byteLength;case _l:return a*t*2/n.components*n.byteLength;case Hh:return a*t*3/n.components*n.byteLength;case zi:return a*t*4/n.components*n.byteLength;case vl:return a*t*4/n.components*n.byteLength;case Va:case Wa:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Xa:case Ya:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Mo:case So:return Math.max(a,16)*Math.max(t,8)/4;case vo:case yo:return Math.max(a,8)*Math.max(t,8)/2;case wo:case bo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case To:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case Co:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case Po:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case Do:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case Io:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case No:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case zo:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case ko:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case Bo:case Go:case Ho:return Math.ceil(a/4)*Math.ceil(t/4)*16;case Vo:case Wo:return Math.ceil(a/4)*Math.ceil(t/4)*8;case Xo:case Yo:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sf(a){switch(a){case Xi:case Fh:return{byteLength:1,components:1};case Ks:case kh:case Wi:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case Hn:case fl:case Gi:return{byteLength:4,components:1};case Oh:case Bh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hl);function su(){let a=null,t=!1,e=null,i=null;function n(s,r){e(s,r),i=a.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=a.requestAnimationFrame(n),t=!0)},stop:function(){a.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function af(a){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=a.createBuffer();a.bindBuffer(l,f),a.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=a.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=a.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=a.HALF_FLOAT:d=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=a.SHORT;else if(c instanceof Uint32Array)d=a.UNSIGNED_INT;else if(c instanceof Int32Array)d=a.INT;else if(c instanceof Int8Array)d=a.BYTE;else if(c instanceof Uint8Array)d=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(a.bindBuffer(c,o),h.length===0)a.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const x=h[d];a.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(a.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:r}}var rf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,of=`#ifdef USE_ALPHAHASH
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
#endif`,lf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,df=`#ifdef USE_AOMAP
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
#endif`,ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_f=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vf=`#ifdef USE_IRIDESCENCE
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
#endif`,Mf=`#ifdef USE_BUMPMAP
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
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Cf=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Lf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Df=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ff=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Vf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qf=`#ifdef USE_GRADIENTMAP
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
}`,Kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$f=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Jf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,Qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,s0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,a0=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,r0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,o0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m0=`#if defined( USE_POINTS_UV )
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
#endif`,g0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`#ifdef USE_MORPHTARGETS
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
#endif`,S0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,b0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,R0=`#ifdef USE_NORMALMAP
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
#endif`,C0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,N0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,V0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,W0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,X0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,Z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,tp=`#ifdef USE_TRANSMISSION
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ap=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rp=`uniform sampler2D t2D;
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
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,up=`#include <common>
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
}`,dp=`#if DEPTH_PACKING == 3200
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
}`,fp=`#define DISTANCE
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
}`,pp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`uniform float scale;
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
}`,_p=`uniform vec3 diffuse;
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
}`,vp=`#include <common>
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
}`,Mp=`uniform vec3 diffuse;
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
}`,yp=`#define LAMBERT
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
}`,Sp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,wp=`#define MATCAP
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
}`,bp=`#define MATCAP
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
}`,Tp=`#define NORMAL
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
}`,Ep=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ap=`#define PHONG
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
}`,Rp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Cp=`#define STANDARD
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
}`,Lp=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Pp=`#define TOON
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
}`,Dp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ip=`uniform float size;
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
}`,Up=`uniform vec3 diffuse;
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
}`,Np=`#include <common>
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
}`,zp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Fp=`uniform float rotation;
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
}`,kp=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:rf,alphahash_pars_fragment:of,alphamap_fragment:lf,alphamap_pars_fragment:cf,alphatest_fragment:hf,alphatest_pars_fragment:uf,aomap_fragment:df,aomap_pars_fragment:ff,batching_pars_vertex:pf,batching_vertex:mf,begin_vertex:gf,beginnormal_vertex:xf,bsdfs:_f,iridescence_fragment:vf,bumpmap_pars_fragment:Mf,clipping_planes_fragment:yf,clipping_planes_pars_fragment:Sf,clipping_planes_pars_vertex:wf,clipping_planes_vertex:bf,color_fragment:Tf,color_pars_fragment:Ef,color_pars_vertex:Af,color_vertex:Rf,common:Cf,cube_uv_reflection_fragment:Lf,defaultnormal_vertex:Pf,displacementmap_pars_vertex:Df,displacementmap_vertex:If,emissivemap_fragment:Uf,emissivemap_pars_fragment:Nf,colorspace_fragment:zf,colorspace_pars_fragment:Ff,envmap_fragment:kf,envmap_common_pars_fragment:Of,envmap_pars_fragment:Bf,envmap_pars_vertex:Gf,envmap_physical_pars_fragment:Jf,envmap_vertex:Hf,fog_vertex:Vf,fog_pars_vertex:Wf,fog_fragment:Xf,fog_pars_fragment:Yf,gradientmap_pars_fragment:qf,lightmap_pars_fragment:Kf,lights_lambert_fragment:Zf,lights_lambert_pars_fragment:jf,lights_pars_begin:$f,lights_toon_fragment:Qf,lights_toon_pars_fragment:t0,lights_phong_fragment:e0,lights_phong_pars_fragment:i0,lights_physical_fragment:n0,lights_physical_pars_fragment:s0,lights_fragment_begin:a0,lights_fragment_maps:r0,lights_fragment_end:o0,logdepthbuf_fragment:l0,logdepthbuf_pars_fragment:c0,logdepthbuf_pars_vertex:h0,logdepthbuf_vertex:u0,map_fragment:d0,map_pars_fragment:f0,map_particle_fragment:p0,map_particle_pars_fragment:m0,metalnessmap_fragment:g0,metalnessmap_pars_fragment:x0,morphinstance_vertex:_0,morphcolor_vertex:v0,morphnormal_vertex:M0,morphtarget_pars_vertex:y0,morphtarget_vertex:S0,normal_fragment_begin:w0,normal_fragment_maps:b0,normal_pars_fragment:T0,normal_pars_vertex:E0,normal_vertex:A0,normalmap_pars_fragment:R0,clearcoat_normal_fragment_begin:C0,clearcoat_normal_fragment_maps:L0,clearcoat_pars_fragment:P0,iridescence_pars_fragment:D0,opaque_fragment:I0,packing:U0,premultiplied_alpha_fragment:N0,project_vertex:z0,dithering_fragment:F0,dithering_pars_fragment:k0,roughnessmap_fragment:O0,roughnessmap_pars_fragment:B0,shadowmap_pars_fragment:G0,shadowmap_pars_vertex:H0,shadowmap_vertex:V0,shadowmask_pars_fragment:W0,skinbase_vertex:X0,skinning_pars_vertex:Y0,skinning_vertex:q0,skinnormal_vertex:K0,specularmap_fragment:Z0,specularmap_pars_fragment:j0,tonemapping_fragment:$0,tonemapping_pars_fragment:J0,transmission_fragment:Q0,transmission_pars_fragment:tp,uv_pars_fragment:ep,uv_pars_vertex:ip,uv_vertex:np,worldpos_vertex:sp,background_vert:ap,background_frag:rp,backgroundCube_vert:op,backgroundCube_frag:lp,cube_vert:cp,cube_frag:hp,depth_vert:up,depth_frag:dp,distanceRGBA_vert:fp,distanceRGBA_frag:pp,equirect_vert:mp,equirect_frag:gp,linedashed_vert:xp,linedashed_frag:_p,meshbasic_vert:vp,meshbasic_frag:Mp,meshlambert_vert:yp,meshlambert_frag:Sp,meshmatcap_vert:wp,meshmatcap_frag:bp,meshnormal_vert:Tp,meshnormal_frag:Ep,meshphong_vert:Ap,meshphong_frag:Rp,meshphysical_vert:Cp,meshphysical_frag:Lp,meshtoon_vert:Pp,meshtoon_frag:Dp,points_vert:Ip,points_frag:Up,shadow_vert:Np,shadow_frag:zp,sprite_vert:Fp,sprite_frag:kp},ut={common:{diffuse:{value:new K(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new K(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new K(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},ki={basic:{uniforms:oi([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:oi([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new K(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:oi([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:oi([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:oi([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new K(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:oi([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:oi([ut.points,ut.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:oi([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:oi([ut.common,ut.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:oi([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:oi([ut.sprite,ut.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:oi([ut.common,ut.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:oi([ut.lights,ut.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};ki.physical={uniforms:oi([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const Ua={r:0,b:0,g:0},Rn=new Ci,Op=new me;function Bp(a,t,e,i,n,s,r){const o=new K(0);let l=s===!0?0:1,c,u,h=null,f=0,d=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1;const S=g(v);S===null?m(o,l):S&&S.isColor&&(m(S,1),_=!0);const E=a.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(a.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function p(v,_){const S=g(_);S&&(S.isCubeTexture||S.mapping===cr)?(u===void 0&&(u=new oe(new Ai(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:ws(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),Rn.copy(_.backgroundRotation),Rn.x*=-1,Rn.y*=-1,Rn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Rn.y*=-1,Rn.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Op.makeRotationFromEuler(Rn)),u.material.toneMapped=ce.getTransfer(S.colorSpace)!==ve,(h!==S||f!==S.version||d!==a.toneMapping)&&(u.material.needsUpdate=!0,h=S,f=S.version,d=a.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new oe(new Mn(2,2),new Ne({name:"BackgroundMaterial",uniforms:ws(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ce.getTransfer(S.colorSpace)!==ve,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||d!==a.toneMapping)&&(c.material.needsUpdate=!0,h=S,f=S.version,d=a.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,_){v.getRGB(Ua,jh(a)),i.buffers.color.setClear(Ua.r,Ua.g,Ua.b,_,r)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),l=_,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(o,l)},render:x,addToRenderList:p,dispose:M}}function Gp(a,t){const e=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=f(null);let s=n,r=!1;function o(y,P,I,N,H){let G=!1;const Z=h(N,I,P);s!==Z&&(s=Z,c(s.object)),G=d(y,N,I,H),G&&g(y,N,I,H),H!==null&&t.update(H,a.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,_(y,P,I,N),H!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return a.createVertexArray()}function c(y){return a.bindVertexArray(y)}function u(y){return a.deleteVertexArray(y)}function h(y,P,I){const N=I.wireframe===!0;let H=i[y.id];H===void 0&&(H={},i[y.id]=H);let G=H[P.id];G===void 0&&(G={},H[P.id]=G);let Z=G[N];return Z===void 0&&(Z=f(l()),G[N]=Z),Z}function f(y){const P=[],I=[],N=[];for(let H=0;H<e;H++)P[H]=0,I[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:N,object:y,attributes:{},index:null}}function d(y,P,I,N){const H=s.attributes,G=P.attributes;let Z=0;const J=I.getAttributes();for(const Y in J)if(J[Y].location>=0){const mt=H[Y];let Nt=G[Y];if(Nt===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(Nt=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(Nt=y.instanceColor)),mt===void 0||mt.attribute!==Nt||Nt&&mt.data!==Nt.data)return!0;Z++}return s.attributesNum!==Z||s.index!==N}function g(y,P,I,N){const H={},G=P.attributes;let Z=0;const J=I.getAttributes();for(const Y in J)if(J[Y].location>=0){let mt=G[Y];mt===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(mt=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(mt=y.instanceColor));const Nt={};Nt.attribute=mt,mt&&mt.data&&(Nt.data=mt.data),H[Y]=Nt,Z++}s.attributes=H,s.attributesNum=Z,s.index=N}function x(){const y=s.newAttributes;for(let P=0,I=y.length;P<I;P++)y[P]=0}function p(y){m(y,0)}function m(y,P){const I=s.newAttributes,N=s.enabledAttributes,H=s.attributeDivisors;I[y]=1,N[y]===0&&(a.enableVertexAttribArray(y),N[y]=1),H[y]!==P&&(a.vertexAttribDivisor(y,P),H[y]=P)}function M(){const y=s.newAttributes,P=s.enabledAttributes;for(let I=0,N=P.length;I<N;I++)P[I]!==y[I]&&(a.disableVertexAttribArray(I),P[I]=0)}function v(y,P,I,N,H,G,Z){Z===!0?a.vertexAttribIPointer(y,P,I,H,G):a.vertexAttribPointer(y,P,I,N,H,G)}function _(y,P,I,N){x();const H=N.attributes,G=I.getAttributes(),Z=P.defaultAttributeValues;for(const J in G){const Y=G[J];if(Y.location>=0){let ct=H[J];if(ct===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor)),ct!==void 0){const mt=ct.normalized,Nt=ct.itemSize,ie=t.get(ct);if(ie===void 0)continue;const Te=ie.buffer,Ce=ie.type,ge=ie.bytesPerElement,tt=Ce===a.INT||Ce===a.UNSIGNED_INT||ct.gpuType===fl;if(ct.isInterleavedBufferAttribute){const nt=ct.data,St=nt.stride,Yt=ct.offset;if(nt.isInstancedInterleavedBuffer){for(let It=0;It<Y.locationSize;It++)m(Y.location+It,nt.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let It=0;It<Y.locationSize;It++)p(Y.location+It);a.bindBuffer(a.ARRAY_BUFFER,Te);for(let It=0;It<Y.locationSize;It++)v(Y.location+It,Nt/Y.locationSize,Ce,mt,St*ge,(Yt+Nt/Y.locationSize*It)*ge,tt)}else{if(ct.isInstancedBufferAttribute){for(let nt=0;nt<Y.locationSize;nt++)m(Y.location+nt,ct.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let nt=0;nt<Y.locationSize;nt++)p(Y.location+nt);a.bindBuffer(a.ARRAY_BUFFER,Te);for(let nt=0;nt<Y.locationSize;nt++)v(Y.location+nt,Nt/Y.locationSize,Ce,mt,Nt*ge,Nt/Y.locationSize*nt*ge,tt)}}else if(Z!==void 0){const mt=Z[J];if(mt!==void 0)switch(mt.length){case 2:a.vertexAttrib2fv(Y.location,mt);break;case 3:a.vertexAttrib3fv(Y.location,mt);break;case 4:a.vertexAttrib4fv(Y.location,mt);break;default:a.vertexAttrib1fv(Y.location,mt)}}}}M()}function S(){C();for(const y in i){const P=i[y];for(const I in P){const N=P[I];for(const H in N)u(N[H].object),delete N[H];delete P[I]}delete i[y]}}function E(y){if(i[y.id]===void 0)return;const P=i[y.id];for(const I in P){const N=P[I];for(const H in N)u(N[H].object),delete N[H];delete P[I]}delete i[y.id]}function R(y){for(const P in i){const I=i[P];if(I[y.id]===void 0)continue;const N=I[y.id];for(const H in N)u(N[H].object),delete N[H];delete I[y.id]}}function C(){b(),r=!0,s!==n&&(s=n,c(s.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function Hp(a,t,e){let i;function n(c){i=c}function s(c,u){a.drawArrays(i,c,u),e.update(u,i,1)}function r(c,u,h){h!==0&&(a.drawArraysInstanced(i,c,u,h),e.update(u,i,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,i,1)}function l(c,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)r(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];e.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Vp(a,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");n=a.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(R){return!(R!==zi&&i.convert(R)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const C=R===Wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Xi&&i.convert(R)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Gi&&!C)}function l(R){if(R==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=a.getParameter(a.MAX_TEXTURE_SIZE),p=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),m=a.getParameter(a.MAX_VERTEX_ATTRIBS),M=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),v=a.getParameter(a.MAX_VARYING_VECTORS),_=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,E=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:S,maxSamples:E}}function Wp(a){const t=this;let e=null,i=0,n=!1,s=!1;const r=new Pn,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||n;return n=f,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=a.get(h);if(!n||g===null||g.length===0||s&&!p)s?u(null):c();else{const M=s?0:i,v=M*4;let _=m.clippingState||null;l.value=_,_=u(g,f,v,d);for(let S=0;S!==v;++S)_[S]=e[S];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,g){const x=h!==null?h.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const m=d+x*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,_=d;v!==x;++v,_+=4)r.copy(h[v]).applyMatrix4(M,o),r.normal.toArray(p,_),p[_+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Xp(a){let t=new WeakMap;function e(r,o){return o===mo?r.mapping=Ms:o===go&&(r.mapping=ys),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===mo||o===go)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Nd(l.height);return c.fromEquirectangularTexture(a,r),t.set(r,c),r.addEventListener("dispose",n),e(c.texture,r.mapping)}else return null}}return r}function n(r){const o=r.target;o.removeEventListener("dispose",n);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const ps=4,Uc=[.125,.215,.35,.446,.526,.582],Un=20,Kr=new Cl,Nc=new K;let Zr=null,jr=0,$r=0,Jr=!1;const Dn=(1+Math.sqrt(5))/2,us=1/Dn,zc=[new A(-Dn,us,0),new A(Dn,us,0),new A(-us,0,Dn),new A(us,0,Dn),new A(0,Dn,-us),new A(0,Dn,us),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],Yp=new A;class Fc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,s={}){const{size:r=256,position:o=Yp}=s;Zr=this._renderer.getRenderTarget(),jr=this._renderer.getActiveCubeFace(),$r=this._renderer.getActiveMipmapLevel(),Jr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zr,jr,$r),this._renderer.xr.enabled=Jr,t.scissorTest=!1,Na(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zr=this._renderer.getRenderTarget(),jr=this._renderer.getActiveCubeFace(),$r=this._renderer.getActiveMipmapLevel(),Jr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Bi,minFilter:Bi,generateMipmaps:!1,type:Wi,format:zi,colorSpace:Ss,depthBuffer:!1},n=kc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kc(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qp(s)),this._blurMaterial=Kp(s,t,e)}return n}_compileMaterial(t){const e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,Kr)}_sceneToCubeUV(t,e,i,n,s){const l=new Mi(90,1,e,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Nc),h.toneMapping=xn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(n),h.clearDepth(),h.setRenderTarget(null));const x=new rn({name:"PMREM.Background",side:hi,depthWrite:!1,depthTest:!1}),p=new oe(new Ai,x);let m=!1;const M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,m=!0):(x.color.copy(Nc),m=!0);for(let v=0;v<6;v++){const _=v%3;_===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[v],s.y,s.z)):_===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[v]));const S=this._cubeSize;Na(n,_*S,v>2?S:0,S,S),h.setRenderTarget(n),m&&h.render(p,l),h.render(t,l)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===Ms||t.mapping===ys;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Oc());const s=n?this._cubemapMaterial:this._equirectMaterial,r=new oe(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Na(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,Kr)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=zc[(n-s-1)%zc.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,n,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,n,"latitudinal",s),this._halfBlur(r,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new oe(this._lodPlanes[n],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Un-1),x=s/g,p=isFinite(s)?1+Math.floor(u*x):Un;p>Un&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Un}`);const m=[];let M=0;for(let R=0;R<Un;++R){const C=R/x,b=Math.exp(-C*C/2);m.push(b),R===0?M+=b:R<p&&(M+=2*b)}for(let R=0;R<m.length;R++)m[R]=m[R]/M;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;const _=this._sizeLods[n],S=3*_*(n>v-ps?n-v+ps:0),E=4*(this._cubeSize-_);Na(e,S,E,3*_,2*_),l.setRenderTarget(e),l.render(h,Kr)}}function qp(a){const t=[],e=[],i=[];let n=a;const s=a-ps+1+Uc.length;for(let r=0;r<s;r++){const o=Math.pow(2,n);e.push(o);let l=1/o;r>a-ps?l=Uc[r-a+ps-1]:r===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,p=2,m=1,M=new Float32Array(x*g*d),v=new Float32Array(p*g*d),_=new Float32Array(m*g*d);for(let E=0;E<d;E++){const R=E%3*2/3-1,C=E>2?0:-1,b=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];M.set(b,x*g*E),v.set(f,p*g*E);const y=[E,E,E,E,E,E];_.set(y,m*g*E)}const S=new De;S.setAttribute("position",new be(M,x)),S.setAttribute("uv",new be(v,p)),S.setAttribute("faceIndex",new be(_,m)),t.push(S),n>ps&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function kc(a,t,e){const i=new Ri(a,t,e);return i.texture.mapping=cr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Na(a,t,e,i,n){a.viewport.set(t,e,i,n),a.scissor.set(t,e,i,n)}function Kp(a,t,e){const i=new Float32Array(Un),n=new A(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:Un,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:sn,depthTest:!1,depthWrite:!1})}function Oc(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ll(),fragmentShader:`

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
		`,blending:sn,depthTest:!1,depthWrite:!1})}function Bc(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:sn,depthTest:!1,depthWrite:!1})}function Ll(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Zp(a){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===mo||l===go,u=l===Ms||l===ys;if(c||u){let h=t.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Fc(a)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const d=o.image;return c&&d&&d.height>0||u&&d&&n(d)?(e===null&&(e=new Fc(a)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function n(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function jp(a){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=a.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Js("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function $p(a,t,e,i){const n={},s=new WeakMap;function r(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete n[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return n[f.id]===!0||(f.addEventListener("dispose",r),n[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const d in f)t.update(f[d],a.ARRAY_BUFFER)}function c(h){const f=[],d=h.index,g=h.attributes.position;let x=0;if(d!==null){const M=d.array;x=d.version;for(let v=0,_=M.length;v<_;v+=3){const S=M[v+0],E=M[v+1],R=M[v+2];f.push(S,E,E,R,R,S)}}else if(g!==void 0){const M=g.array;x=g.version;for(let v=0,_=M.length/3-1;v<_;v+=3){const S=v+0,E=v+1,R=v+2;f.push(S,E,E,R,R,S)}}else return;const p=new(Xh(f)?Zh:Kh)(f,1);p.version=x;const m=s.get(h);m&&t.remove(m),s.set(h,p)}function u(h){const f=s.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Jp(a,t,e){let i;function n(f){i=f}let s,r;function o(f){s=f.type,r=f.bytesPerElement}function l(f,d){a.drawElements(i,d,s,f*r),e.update(d,i,1)}function c(f,d,g){g!==0&&(a.drawElementsInstanced(i,d,s,f*r,g),e.update(d,i,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,i,1)}function h(f,d,g,x){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/r,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,x,0,g);let m=0;for(let M=0;M<g;M++)m+=d[M]*x[M];e.update(m,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Qp(a){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(e.calls++,r){case a.TRIANGLES:e.triangles+=o*(s/3);break;case a.LINES:e.lines+=o*(s/2);break;case a.LINE_STRIP:e.lines+=o*(s-1);break;case a.LINE_LOOP:e.lines+=o*s;break;case a.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function tm(a,t,e){const i=new WeakMap,n=new Se;function s(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let y=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),p===!0&&(_=3);let S=o.attributes.position.count*_,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const R=new Float32Array(S*E*4*h),C=new Yh(R,S,E,h);C.type=Gi,C.needsUpdate=!0;const b=_*4;for(let P=0;P<h;P++){const I=m[P],N=M[P],H=v[P],G=S*E*4*P;for(let Z=0;Z<I.count;Z++){const J=Z*b;g===!0&&(n.fromBufferAttribute(I,Z),R[G+J+0]=n.x,R[G+J+1]=n.y,R[G+J+2]=n.z,R[G+J+3]=0),x===!0&&(n.fromBufferAttribute(N,Z),R[G+J+4]=n.x,R[G+J+5]=n.y,R[G+J+6]=n.z,R[G+J+7]=0),p===!0&&(n.fromBufferAttribute(H,Z),R[G+J+8]=n.x,R[G+J+9]=n.y,R[G+J+10]=n.z,R[G+J+11]=H.itemSize===4?n.w:1)}}f={count:h,texture:C,size:new Pt(S,E)},i.set(o,f),o.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(a,"morphTargetBaseInfluence",x),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(a,"morphTargetsTextureSize",f.size)}return{update:s}}function em(a,t,e,i){let n=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,h=t.get(l,u);if(n.get(h)!==c&&(t.update(h),n.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,a.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;n.get(f)!==c&&(f.update(),n.set(f,c))}return h}function r(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}const au=new si,Gc=new eu(1,1),ru=new Yh,ou=new vd,lu=new Jh,Hc=[],Vc=[],Wc=new Float32Array(16),Xc=new Float32Array(9),Yc=new Float32Array(4);function As(a,t,e){const i=a[0];if(i<=0||i>0)return a;const n=t*e;let s=Hc[n];if(s===void 0&&(s=new Float32Array(n),Hc[n]=s),t!==0){i.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,a[r].toArray(s,o)}return s}function Xe(a,t){if(a.length!==t.length)return!1;for(let e=0,i=a.length;e<i;e++)if(a[e]!==t[e])return!1;return!0}function Ye(a,t){for(let e=0,i=t.length;e<i;e++)a[e]=t[e]}function ur(a,t){let e=Vc[t];e===void 0&&(e=new Int32Array(t),Vc[t]=e);for(let i=0;i!==t;++i)e[i]=a.allocateTextureUnit();return e}function im(a,t){const e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function nm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;a.uniform2fv(this.addr,t),Ye(e,t)}}function sm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;a.uniform3fv(this.addr,t),Ye(e,t)}}function am(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;a.uniform4fv(this.addr,t),Ye(e,t)}}function rm(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,i))return;Yc.set(i),a.uniformMatrix2fv(this.addr,!1,Yc),Ye(e,i)}}function om(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,i))return;Xc.set(i),a.uniformMatrix3fv(this.addr,!1,Xc),Ye(e,i)}}function lm(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,i))return;Wc.set(i),a.uniformMatrix4fv(this.addr,!1,Wc),Ye(e,i)}}function cm(a,t){const e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function hm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;a.uniform2iv(this.addr,t),Ye(e,t)}}function um(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;a.uniform3iv(this.addr,t),Ye(e,t)}}function dm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;a.uniform4iv(this.addr,t),Ye(e,t)}}function fm(a,t){const e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function pm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;a.uniform2uiv(this.addr,t),Ye(e,t)}}function mm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;a.uniform3uiv(this.addr,t),Ye(e,t)}}function gm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;a.uniform4uiv(this.addr,t),Ye(e,t)}}function xm(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?(Gc.compareFunction=Wh,s=Gc):s=au,e.setTexture2D(t||s,n)}function _m(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||ou,n)}function vm(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||lu,n)}function Mm(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||ru,n)}function ym(a){switch(a){case 5126:return im;case 35664:return nm;case 35665:return sm;case 35666:return am;case 35674:return rm;case 35675:return om;case 35676:return lm;case 5124:case 35670:return cm;case 35667:case 35671:return hm;case 35668:case 35672:return um;case 35669:case 35673:return dm;case 5125:return fm;case 36294:return pm;case 36295:return mm;case 36296:return gm;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return _m;case 35680:case 36300:case 36308:case 36293:return vm;case 36289:case 36303:case 36311:case 36292:return Mm}}function Sm(a,t){a.uniform1fv(this.addr,t)}function wm(a,t){const e=As(t,this.size,2);a.uniform2fv(this.addr,e)}function bm(a,t){const e=As(t,this.size,3);a.uniform3fv(this.addr,e)}function Tm(a,t){const e=As(t,this.size,4);a.uniform4fv(this.addr,e)}function Em(a,t){const e=As(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function Am(a,t){const e=As(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function Rm(a,t){const e=As(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function Cm(a,t){a.uniform1iv(this.addr,t)}function Lm(a,t){a.uniform2iv(this.addr,t)}function Pm(a,t){a.uniform3iv(this.addr,t)}function Dm(a,t){a.uniform4iv(this.addr,t)}function Im(a,t){a.uniform1uiv(this.addr,t)}function Um(a,t){a.uniform2uiv(this.addr,t)}function Nm(a,t){a.uniform3uiv(this.addr,t)}function zm(a,t){a.uniform4uiv(this.addr,t)}function Fm(a,t,e){const i=this.cache,n=t.length,s=ur(e,n);Xe(i,s)||(a.uniform1iv(this.addr,s),Ye(i,s));for(let r=0;r!==n;++r)e.setTexture2D(t[r]||au,s[r])}function km(a,t,e){const i=this.cache,n=t.length,s=ur(e,n);Xe(i,s)||(a.uniform1iv(this.addr,s),Ye(i,s));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||ou,s[r])}function Om(a,t,e){const i=this.cache,n=t.length,s=ur(e,n);Xe(i,s)||(a.uniform1iv(this.addr,s),Ye(i,s));for(let r=0;r!==n;++r)e.setTextureCube(t[r]||lu,s[r])}function Bm(a,t,e){const i=this.cache,n=t.length,s=ur(e,n);Xe(i,s)||(a.uniform1iv(this.addr,s),Ye(i,s));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||ru,s[r])}function Gm(a){switch(a){case 5126:return Sm;case 35664:return wm;case 35665:return bm;case 35666:return Tm;case 35674:return Em;case 35675:return Am;case 35676:return Rm;case 5124:case 35670:return Cm;case 35667:case 35671:return Lm;case 35668:case 35672:return Pm;case 35669:case 35673:return Dm;case 5125:return Im;case 36294:return Um;case 36295:return Nm;case 36296:return zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return km;case 35680:case 36300:case 36308:case 36293:return Om;case 36289:case 36303:case 36311:case 36292:return Bm}}class Hm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ym(e.type)}}class Vm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gm(e.type)}}class Wm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,r=n.length;s!==r;++s){const o=n[s];o.setValue(t,e[o.id],i)}}}const Qr=/(\w+)(\])?(\[|\.)?/g;function qc(a,t){a.seq.push(t),a.map[t.id]=t}function Xm(a,t,e){const i=a.name,n=i.length;for(Qr.lastIndex=0;;){const s=Qr.exec(i),r=Qr.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===n){qc(e,c===void 0?new Hm(o,a,t):new Vm(o,a,t));break}else{let h=e.map[o];h===void 0&&(h=new Wm(o),qc(e,h)),e=h}}}class qa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=t.getActiveUniform(e,n),r=t.getUniformLocation(e,s.name);Xm(s,r,this)}}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,r=e.length;s!==r;++s){const o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function Kc(a,t,e){const i=a.createShader(t);return a.shaderSource(i,e),a.compileShader(i),i}const Ym=37297;let qm=0;function Km(a,t){const e=a.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=n;r<s;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const Zc=new $t;function Zm(a){ce._getMatrix(Zc,ce.workingColorSpace,a);const t=`mat3( ${Zc.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(a)){case ja:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function jc(a,t,e){const i=a.getShaderParameter(t,a.COMPILE_STATUS),s=(a.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Km(a.getShaderSource(t),o)}else return s}function jm(a,t){const e=Zm(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $m(a,t){let e;switch(t){case Lh:e="Linear";break;case Ph:e="Reinhard";break;case Dh:e="Cineon";break;case dl:e="ACESFilmic";break;case Uh:e="AgX";break;case Nh:e="Neutral";break;case Ih:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const za=new A;function Jm(){ce.getLuminanceCoefficients(za);const a=za.x.toFixed(4),t=za.y.toFixed(4),e=za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qm(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function tg(a){const t=[];for(const e in a){const i=a[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function eg(a,t){const e={},i=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=a.getActiveAttrib(t,n),r=s.name;let o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:a.getAttribLocation(t,r),locationSize:o}}return e}function Ys(a){return a!==""}function $c(a,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jc(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function il(a){return a.replace(ig,sg)}const ng=new Map;function sg(a,t){let e=Qt[t];if(e===void 0){const i=ng.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return il(e)}const ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qc(a){return a.replace(ag,rg)}function rg(a,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function th(a){let t=`precision ${a.precision} float;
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
	`;return a.precision==="highp"?t+=`
#define HIGH_PRECISION`:a.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function og(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===Rh?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===Ch?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===Ji&&(t="SHADOWMAP_TYPE_VSM"),t}function lg(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case Ms:case ys:t="ENVMAP_TYPE_CUBE";break;case cr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function cg(a){let t="ENVMAP_MODE_REFLECTION";return a.envMap&&a.envMapMode===ys&&(t="ENVMAP_MODE_REFRACTION"),t}function hg(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case ul:t="ENVMAP_BLENDING_MULTIPLY";break;case Ju:t="ENVMAP_BLENDING_MIX";break;case Qu:t="ENVMAP_BLENDING_ADD";break}return t}function ug(a){const t=a.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function dg(a,t,e,i){const n=a.getContext(),s=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=og(e),c=lg(e),u=cg(e),h=hg(e),f=ug(e),d=Qm(e),g=tg(s),x=n.createProgram();let p,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ys).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ys).join(`
`),m.length>0&&(m+=`
`)):(p=[th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),m=[th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xn?"#define TONE_MAPPING":"",e.toneMapping!==xn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==xn?$m("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,jm("linearToOutputTexel",e.outputColorSpace),Jm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ys).join(`
`)),r=il(r),r=$c(r,e),r=Jc(r,e),o=il(o),o=$c(o,e),o=Jc(o,e),r=Qc(r),o=Qc(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=M+p+r,_=M+m+o,S=Kc(n,n.VERTEX_SHADER,v),E=Kc(n,n.FRAGMENT_SHADER,_);n.attachShader(x,S),n.attachShader(x,E),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function R(P){if(a.debug.checkShaderErrors){const I=n.getProgramInfoLog(x)||"",N=n.getShaderInfoLog(S)||"",H=n.getShaderInfoLog(E)||"",G=I.trim(),Z=N.trim(),J=H.trim();let Y=!0,ct=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(Y=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,x,S,E);else{const mt=jc(n,S,"vertex"),Nt=jc(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+mt+`
`+Nt)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(Z===""||J==="")&&(ct=!1);ct&&(P.diagnostics={runnable:Y,programLog:G,vertexShader:{log:Z,prefix:p},fragmentShader:{log:J,prefix:m}})}n.deleteShader(S),n.deleteShader(E),C=new qa(n,x),b=eg(n,x)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=n.getProgramParameter(x,Ym)),y},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=E,this}let fg=0;class pg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new mg(t),e.set(t,i)),i}}class mg{constructor(t){this.id=fg++,this.code=t,this.usedTimes=0}}function gg(a,t,e,i,n,s,r){const o=new Sl,l=new pg,c=new Set,u=[],h=n.logarithmicDepthBuffer,f=n.vertexTextures;let d=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,y,P,I,N){const H=I.fog,G=N.geometry,Z=b.isMeshStandardMaterial?I.environment:null,J=(b.isMeshStandardMaterial?e:t).get(b.envMap||Z),Y=J&&J.mapping===cr?J.image.height:null,ct=g[b.type];b.precision!==null&&(d=n.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const mt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Nt=mt!==void 0?mt.length:0;let ie=0;G.morphAttributes.position!==void 0&&(ie=1),G.morphAttributes.normal!==void 0&&(ie=2),G.morphAttributes.color!==void 0&&(ie=3);let Te,Ce,ge,tt;if(ct){const xe=ki[ct];Te=xe.vertexShader,Ce=xe.fragmentShader}else Te=b.vertexShader,Ce=b.fragmentShader,l.update(b),ge=l.getVertexShaderID(b),tt=l.getFragmentShaderID(b);const nt=a.getRenderTarget(),St=a.state.buffers.depth.getReversed(),Yt=N.isInstancedMesh===!0,It=N.isBatchedMesh===!0,le=!!b.map,Je=!!b.matcap,D=!!J,Le=!!b.aoMap,Kt=!!b.lightMap,Vt=!!b.bumpMap,Et=!!b.normalMap,Pe=!!b.displacementMap,At=!!b.emissiveMap,Jt=!!b.metalnessMap,qe=!!b.roughnessMap,Be=b.anisotropy>0,L=b.clearcoat>0,w=b.dispersion>0,O=b.iridescence>0,Q=b.sheen>0,it=b.transmission>0,j=Be&&!!b.anisotropyMap,Dt=L&&!!b.clearcoatMap,lt=L&&!!b.clearcoatNormalMap,Rt=L&&!!b.clearcoatRoughnessMap,Ct=O&&!!b.iridescenceMap,rt=O&&!!b.iridescenceThicknessMap,pt=Q&&!!b.sheenColorMap,Ht=Q&&!!b.sheenRoughnessMap,Lt=!!b.specularMap,dt=!!b.specularColorMap,Zt=!!b.specularIntensityMap,U=it&&!!b.transmissionMap,ot=it&&!!b.thicknessMap,ht=!!b.gradientMap,yt=!!b.alphaMap,st=b.alphaTest>0,et=!!b.alphaHash,Tt=!!b.extensions;let qt=xn;b.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(qt=a.toneMapping);const Ee={shaderID:ct,shaderType:b.type,shaderName:b.name,vertexShader:Te,fragmentShader:Ce,defines:b.defines,customVertexShaderID:ge,customFragmentShaderID:tt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:It,batchingColor:It&&N._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&N.instanceColor!==null,instancingMorph:Yt&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:nt===null?a.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Ss,alphaToCoverage:!!b.alphaToCoverage,map:le,matcap:Je,envMap:D,envMapMode:D&&J.mapping,envMapCubeUVHeight:Y,aoMap:Le,lightMap:Kt,bumpMap:Vt,normalMap:Et,displacementMap:f&&Pe,emissiveMap:At,normalMapObjectSpace:Et&&b.normalMapType===nd,normalMapTangentSpace:Et&&b.normalMapType===Ml,metalnessMap:Jt,roughnessMap:qe,anisotropy:Be,anisotropyMap:j,clearcoat:L,clearcoatMap:Dt,clearcoatNormalMap:lt,clearcoatRoughnessMap:Rt,dispersion:w,iridescence:O,iridescenceMap:Ct,iridescenceThicknessMap:rt,sheen:Q,sheenColorMap:pt,sheenRoughnessMap:Ht,specularMap:Lt,specularColorMap:dt,specularIntensityMap:Zt,transmission:it,transmissionMap:U,thicknessMap:ot,gradientMap:ht,opaque:b.transparent===!1&&b.blending===Bn&&b.alphaToCoverage===!1,alphaMap:yt,alphaTest:st,alphaHash:et,combine:b.combine,mapUv:le&&x(b.map.channel),aoMapUv:Le&&x(b.aoMap.channel),lightMapUv:Kt&&x(b.lightMap.channel),bumpMapUv:Vt&&x(b.bumpMap.channel),normalMapUv:Et&&x(b.normalMap.channel),displacementMapUv:Pe&&x(b.displacementMap.channel),emissiveMapUv:At&&x(b.emissiveMap.channel),metalnessMapUv:Jt&&x(b.metalnessMap.channel),roughnessMapUv:qe&&x(b.roughnessMap.channel),anisotropyMapUv:j&&x(b.anisotropyMap.channel),clearcoatMapUv:Dt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:lt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(b.sheenRoughnessMap.channel),specularMapUv:Lt&&x(b.specularMap.channel),specularColorMapUv:dt&&x(b.specularColorMap.channel),specularIntensityMapUv:Zt&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:ot&&x(b.thicknessMap.channel),alphaMapUv:yt&&x(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Et||Be),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(le||yt),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:St,skinning:N.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:ie,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:a.shadowMap.enabled&&P.length>0,shadowMapType:a.shadowMap.type,toneMapping:qt,decodeVideoTexture:le&&b.map.isVideoTexture===!0&&ce.getTransfer(b.map.colorSpace)===ve,decodeVideoTextureEmissive:At&&b.emissiveMap.isVideoTexture===!0&&ce.getTransfer(b.emissiveMap.colorSpace)===ve,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===He,flipSided:b.side===hi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Tt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&b.extensions.multiDraw===!0||It)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function m(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)y.push(P),y.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(M(y,b),v(y,b),y.push(a.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function M(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function v(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){const y=g[b.type];let P;if(y){const I=ki[y];P=Qs.clone(I.uniforms)}else P=b.uniforms;return P}function S(b,y){let P;for(let I=0,N=u.length;I<N;I++){const H=u[I];if(H.cacheKey===y){P=H,++P.usedTimes;break}}return P===void 0&&(P=new dg(a,y,b,s),u.push(P)),P}function E(b){if(--b.usedTimes===0){const y=u.indexOf(b);u[y]=u[u.length-1],u.pop(),b.destroy()}}function R(b){l.remove(b)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:S,releaseProgram:E,releaseShaderCache:R,programs:u,dispose:C}}function xg(){let a=new WeakMap;function t(r){return a.has(r)}function e(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function i(r){a.delete(r)}function n(r,o,l){a.get(r)[o]=l}function s(){a=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function _g(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function eh(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function ih(){const a=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function r(h,f,d,g,x,p){let m=a[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},a[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=p),t++,m}function o(h,f,d,g,x,p){const m=r(h,f,d,g,x,p);d.transmission>0?i.push(m):d.transparent===!0?n.push(m):e.push(m)}function l(h,f,d,g,x,p){const m=r(h,f,d,g,x,p);d.transmission>0?i.unshift(m):d.transparent===!0?n.unshift(m):e.unshift(m)}function c(h,f){e.length>1&&e.sort(h||_g),i.length>1&&i.sort(f||eh),n.length>1&&n.sort(f||eh)}function u(){for(let h=t,f=a.length;h<f;h++){const d=a[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:o,unshift:l,finish:u,sort:c}}function vg(){let a=new WeakMap;function t(i,n){const s=a.get(i);let r;return s===void 0?(r=new ih,a.set(i,[r])):n>=s.length?(r=new ih,s.push(r)):r=s[n],r}function e(){a=new WeakMap}return{get:t,dispose:e}}function Mg(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new K};break;case"SpotLight":e={position:new A,direction:new A,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new K,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new K,groundColor:new K};break;case"RectAreaLight":e={color:new K,position:new A,halfWidth:new A,halfHeight:new A};break}return a[t.id]=e,e}}}function yg(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}let Sg=0;function wg(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function bg(a){const t=new Mg,e=yg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);const n=new A,s=new me,r=new me;function o(c){let u=0,h=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,M=0,v=0,_=0,S=0,E=0,R=0;c.sort(wg);for(let b=0,y=c.length;b<y;b++){const P=c[b],I=P.color,N=P.intensity,H=P.distance,G=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=I.r*N,h+=I.g*N,f+=I.b*N;else if(P.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(P.sh.coefficients[Z],N);R++}else if(P.isDirectionalLight){const Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,Y=e.get(P);Y.shadowIntensity=J.intensity,Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,i.directionalShadow[d]=Y,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=P.shadow.matrix,M++}i.directional[d]=Z,d++}else if(P.isSpotLight){const Z=t.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(I).multiplyScalar(N),Z.distance=H,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,i.spot[x]=Z;const J=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,J.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[x]=J.matrix,P.castShadow){const Y=e.get(P);Y.shadowIntensity=J.intensity,Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,i.spotShadow[x]=Y,i.spotShadowMap[x]=G,_++}x++}else if(P.isRectAreaLight){const Z=t.get(P);Z.color.copy(I).multiplyScalar(N),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),i.rectArea[p]=Z,p++}else if(P.isPointLight){const Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){const J=P.shadow,Y=e.get(P);Y.shadowIntensity=J.intensity,Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,Y.shadowCameraNear=J.camera.near,Y.shadowCameraFar=J.camera.far,i.pointShadow[g]=Y,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=P.shadow.matrix,v++}i.point[g]=Z,g++}else if(P.isHemisphereLight){const Z=t.get(P);Z.skyColor.copy(P.color).multiplyScalar(N),Z.groundColor.copy(P.groundColor).multiplyScalar(N),i.hemi[m]=Z,m++}}p>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==M||C.numPointShadows!==v||C.numSpotShadows!==_||C.numSpotMaps!==S||C.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+S-E,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=M,C.numPointShadows=v,C.numSpotShadows=_,C.numSpotMaps=S,C.numLightProbes=R,i.version=Sg++)}function l(c,u){let h=0,f=0,d=0,g=0,x=0;const p=u.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){const v=c[m];if(v.isDirectionalLight){const _=i.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(p),h++}else if(v.isSpotLight){const _=i.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(p),d++}else if(v.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),r.identity(),s.copy(v.matrixWorld),s.premultiply(p),r.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(v.isPointLight){const _=i.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){const _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:i}}function nh(a){const t=new bg(a),e=[],i=[];function n(u){c.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function r(u){i.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function Tg(a){let t=new WeakMap;function e(n,s=0){const r=t.get(n);let o;return r===void 0?(o=new nh(a),t.set(n,[o])):s>=r.length?(o=new nh(a),r.push(o)):o=r[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const Eg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ag=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Rg(a,t,e){let i=new bl;const n=new Pt,s=new Pt,r=new Se,o=new Zd({depthPacking:id}),l=new jd,c={},u=e.maxTextureSize,h={[vn]:hi,[hi]:vn,[He]:He},f=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:Eg,fragmentShader:Ag}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new De;g.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new oe(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rh;let m=this.type;this.render=function(E,R,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;const b=a.getRenderTarget(),y=a.getActiveCubeFace(),P=a.getActiveMipmapLevel(),I=a.state;I.setBlending(sn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const N=m!==Ji&&this.type===Ji,H=m===Ji&&this.type!==Ji;for(let G=0,Z=E.length;G<Z;G++){const J=E[G],Y=J.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;n.copy(Y.mapSize);const ct=Y.getFrameExtents();if(n.multiply(ct),s.copy(Y.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(s.x=Math.floor(u/ct.x),n.x=s.x*ct.x,Y.mapSize.x=s.x),n.y>u&&(s.y=Math.floor(u/ct.y),n.y=s.y*ct.y,Y.mapSize.y=s.y)),Y.map===null||N===!0||H===!0){const Nt=this.type!==Ji?{minFilter:ui,magFilter:ui}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Ri(n.x,n.y,Nt),Y.map.texture.name=J.name+".shadowMap",Y.camera.updateProjectionMatrix()}a.setRenderTarget(Y.map),a.clear();const mt=Y.getViewportCount();for(let Nt=0;Nt<mt;Nt++){const ie=Y.getViewport(Nt);r.set(s.x*ie.x,s.y*ie.y,s.x*ie.z,s.y*ie.w),I.viewport(r),Y.updateMatrices(J,Nt),i=Y.getFrustum(),_(R,C,Y.camera,J,this.type)}Y.isPointLightShadow!==!0&&this.type===Ji&&M(Y,C),Y.needsUpdate=!1}m=this.type,p.needsUpdate=!1,a.setRenderTarget(b,y,P)};function M(E,R){const C=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ri(n.x,n.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,a.setRenderTarget(E.mapPass),a.clear(),a.renderBufferDirect(R,null,C,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,a.setRenderTarget(E.map),a.clear(),a.renderBufferDirect(R,null,C,d,x,null)}function v(E,R,C,b){let y=null;const P=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)y=P;else if(y=C.isPointLight===!0?l:o,a.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const I=y.uuid,N=R.uuid;let H=c[I];H===void 0&&(H={},c[I]=H);let G=H[N];G===void 0&&(G=y.clone(),H[N]=G,R.addEventListener("dispose",S)),y=G}if(y.visible=R.visible,y.wireframe=R.wireframe,b===Ji?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:h[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const I=a.properties.get(y);I.light=C}return y}function _(E,R,C,b,y){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Ji)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const N=t.update(E),H=E.material;if(Array.isArray(H)){const G=N.groups;for(let Z=0,J=G.length;Z<J;Z++){const Y=G[Z],ct=H[Y.materialIndex];if(ct&&ct.visible){const mt=v(E,ct,b,y);E.onBeforeShadow(a,E,R,C,N,mt,Y),a.renderBufferDirect(C,null,N,mt,E,Y),E.onAfterShadow(a,E,R,C,N,mt,Y)}}}else if(H.visible){const G=v(E,H,b,y);E.onBeforeShadow(a,E,R,C,N,G,null),a.renderBufferDirect(C,null,N,G,E,null),E.onAfterShadow(a,E,R,C,N,G,null)}}const I=E.children;for(let N=0,H=I.length;N<H;N++)_(I[N],R,C,b,y)}function S(E){E.target.removeEventListener("dispose",S);for(const C in c){const b=c[C],y=E.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const Cg={[oo]:lo,[co]:fo,[ho]:po,[vs]:uo,[lo]:oo,[fo]:co,[po]:ho,[uo]:vs};function Lg(a,t){function e(){let U=!1;const ot=new Se;let ht=null;const yt=new Se(0,0,0,0);return{setMask:function(st){ht!==st&&!U&&(a.colorMask(st,st,st,st),ht=st)},setLocked:function(st){U=st},setClear:function(st,et,Tt,qt,Ee){Ee===!0&&(st*=qt,et*=qt,Tt*=qt),ot.set(st,et,Tt,qt),yt.equals(ot)===!1&&(a.clearColor(st,et,Tt,qt),yt.copy(ot))},reset:function(){U=!1,ht=null,yt.set(-1,0,0,0)}}}function i(){let U=!1,ot=!1,ht=null,yt=null,st=null;return{setReversed:function(et){if(ot!==et){const Tt=t.get("EXT_clip_control");et?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),ot=et;const qt=st;st=null,this.setClear(qt)}},getReversed:function(){return ot},setTest:function(et){et?nt(a.DEPTH_TEST):St(a.DEPTH_TEST)},setMask:function(et){ht!==et&&!U&&(a.depthMask(et),ht=et)},setFunc:function(et){if(ot&&(et=Cg[et]),yt!==et){switch(et){case oo:a.depthFunc(a.NEVER);break;case lo:a.depthFunc(a.ALWAYS);break;case co:a.depthFunc(a.LESS);break;case vs:a.depthFunc(a.LEQUAL);break;case ho:a.depthFunc(a.EQUAL);break;case uo:a.depthFunc(a.GEQUAL);break;case fo:a.depthFunc(a.GREATER);break;case po:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}yt=et}},setLocked:function(et){U=et},setClear:function(et){st!==et&&(ot&&(et=1-et),a.clearDepth(et),st=et)},reset:function(){U=!1,ht=null,yt=null,st=null,ot=!1}}}function n(){let U=!1,ot=null,ht=null,yt=null,st=null,et=null,Tt=null,qt=null,Ee=null;return{setTest:function(xe){U||(xe?nt(a.STENCIL_TEST):St(a.STENCIL_TEST))},setMask:function(xe){ot!==xe&&!U&&(a.stencilMask(xe),ot=xe)},setFunc:function(xe,Yi,Fi){(ht!==xe||yt!==Yi||st!==Fi)&&(a.stencilFunc(xe,Yi,Fi),ht=xe,yt=Yi,st=Fi)},setOp:function(xe,Yi,Fi){(et!==xe||Tt!==Yi||qt!==Fi)&&(a.stencilOp(xe,Yi,Fi),et=xe,Tt=Yi,qt=Fi)},setLocked:function(xe){U=xe},setClear:function(xe){Ee!==xe&&(a.clearStencil(xe),Ee=xe)},reset:function(){U=!1,ot=null,ht=null,yt=null,st=null,et=null,Tt=null,qt=null,Ee=null}}}const s=new e,r=new i,o=new n,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,M=null,v=null,_=null,S=null,E=null,R=new K(0,0,0),C=0,b=!1,y=null,P=null,I=null,N=null,H=null;const G=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,J=0;const Y=a.getParameter(a.VERSION);Y.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Y)[1]),Z=J>=1):Y.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),Z=J>=2);let ct=null,mt={};const Nt=a.getParameter(a.SCISSOR_BOX),ie=a.getParameter(a.VIEWPORT),Te=new Se().fromArray(Nt),Ce=new Se().fromArray(ie);function ge(U,ot,ht,yt){const st=new Uint8Array(4),et=a.createTexture();a.bindTexture(U,et),a.texParameteri(U,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(U,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Tt=0;Tt<ht;Tt++)U===a.TEXTURE_3D||U===a.TEXTURE_2D_ARRAY?a.texImage3D(ot,0,a.RGBA,1,1,yt,0,a.RGBA,a.UNSIGNED_BYTE,st):a.texImage2D(ot+Tt,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,st);return et}const tt={};tt[a.TEXTURE_2D]=ge(a.TEXTURE_2D,a.TEXTURE_2D,1),tt[a.TEXTURE_CUBE_MAP]=ge(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[a.TEXTURE_2D_ARRAY]=ge(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),tt[a.TEXTURE_3D]=ge(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),nt(a.DEPTH_TEST),r.setFunc(vs),Vt(!1),Et(Yl),nt(a.CULL_FACE),Le(sn);function nt(U){u[U]!==!0&&(a.enable(U),u[U]=!0)}function St(U){u[U]!==!1&&(a.disable(U),u[U]=!1)}function Yt(U,ot){return h[U]!==ot?(a.bindFramebuffer(U,ot),h[U]=ot,U===a.DRAW_FRAMEBUFFER&&(h[a.FRAMEBUFFER]=ot),U===a.FRAMEBUFFER&&(h[a.DRAW_FRAMEBUFFER]=ot),!0):!1}function It(U,ot){let ht=d,yt=!1;if(U){ht=f.get(ot),ht===void 0&&(ht=[],f.set(ot,ht));const st=U.textures;if(ht.length!==st.length||ht[0]!==a.COLOR_ATTACHMENT0){for(let et=0,Tt=st.length;et<Tt;et++)ht[et]=a.COLOR_ATTACHMENT0+et;ht.length=st.length,yt=!0}}else ht[0]!==a.BACK&&(ht[0]=a.BACK,yt=!0);yt&&a.drawBuffers(ht)}function le(U){return g!==U?(a.useProgram(U),g=U,!0):!1}const Je={[In]:a.FUNC_ADD,[Nu]:a.FUNC_SUBTRACT,[zu]:a.FUNC_REVERSE_SUBTRACT};Je[Fu]=a.MIN,Je[ku]=a.MAX;const D={[Ou]:a.ZERO,[Bu]:a.ONE,[Gu]:a.SRC_COLOR,[ao]:a.SRC_ALPHA,[qu]:a.SRC_ALPHA_SATURATE,[Xu]:a.DST_COLOR,[Vu]:a.DST_ALPHA,[Hu]:a.ONE_MINUS_SRC_COLOR,[ro]:a.ONE_MINUS_SRC_ALPHA,[Yu]:a.ONE_MINUS_DST_COLOR,[Wu]:a.ONE_MINUS_DST_ALPHA,[Ku]:a.CONSTANT_COLOR,[Zu]:a.ONE_MINUS_CONSTANT_COLOR,[ju]:a.CONSTANT_ALPHA,[$u]:a.ONE_MINUS_CONSTANT_ALPHA};function Le(U,ot,ht,yt,st,et,Tt,qt,Ee,xe){if(U===sn){x===!0&&(St(a.BLEND),x=!1);return}if(x===!1&&(nt(a.BLEND),x=!0),U!==Uu){if(U!==p||xe!==b){if((m!==In||_!==In)&&(a.blendEquation(a.FUNC_ADD),m=In,_=In),xe)switch(U){case Bn:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case je:a.blendFunc(a.ONE,a.ONE);break;case ql:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Kl:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Bn:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case je:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case ql:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,v=null,S=null,E=null,R.set(0,0,0),C=0,p=U,b=xe}return}st=st||ot,et=et||ht,Tt=Tt||yt,(ot!==m||st!==_)&&(a.blendEquationSeparate(Je[ot],Je[st]),m=ot,_=st),(ht!==M||yt!==v||et!==S||Tt!==E)&&(a.blendFuncSeparate(D[ht],D[yt],D[et],D[Tt]),M=ht,v=yt,S=et,E=Tt),(qt.equals(R)===!1||Ee!==C)&&(a.blendColor(qt.r,qt.g,qt.b,Ee),R.copy(qt),C=Ee),p=U,b=!1}function Kt(U,ot){U.side===He?St(a.CULL_FACE):nt(a.CULL_FACE);let ht=U.side===hi;ot&&(ht=!ht),Vt(ht),U.blending===Bn&&U.transparent===!1?Le(sn):Le(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),s.setMask(U.colorWrite);const yt=U.stencilWrite;o.setTest(yt),yt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),At(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?nt(a.SAMPLE_ALPHA_TO_COVERAGE):St(a.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(U){y!==U&&(U?a.frontFace(a.CW):a.frontFace(a.CCW),y=U)}function Et(U){U!==Du?(nt(a.CULL_FACE),U!==P&&(U===Yl?a.cullFace(a.BACK):U===Iu?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):St(a.CULL_FACE),P=U}function Pe(U){U!==I&&(Z&&a.lineWidth(U),I=U)}function At(U,ot,ht){U?(nt(a.POLYGON_OFFSET_FILL),(N!==ot||H!==ht)&&(a.polygonOffset(ot,ht),N=ot,H=ht)):St(a.POLYGON_OFFSET_FILL)}function Jt(U){U?nt(a.SCISSOR_TEST):St(a.SCISSOR_TEST)}function qe(U){U===void 0&&(U=a.TEXTURE0+G-1),ct!==U&&(a.activeTexture(U),ct=U)}function Be(U,ot,ht){ht===void 0&&(ct===null?ht=a.TEXTURE0+G-1:ht=ct);let yt=mt[ht];yt===void 0&&(yt={type:void 0,texture:void 0},mt[ht]=yt),(yt.type!==U||yt.texture!==ot)&&(ct!==ht&&(a.activeTexture(ht),ct=ht),a.bindTexture(U,ot||tt[U]),yt.type=U,yt.texture=ot)}function L(){const U=mt[ct];U!==void 0&&U.type!==void 0&&(a.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function w(){try{a.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function O(){try{a.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{a.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{a.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{a.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{a.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{a.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{a.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{a.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{a.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(U){Te.equals(U)===!1&&(a.scissor(U.x,U.y,U.z,U.w),Te.copy(U))}function Ht(U){Ce.equals(U)===!1&&(a.viewport(U.x,U.y,U.z,U.w),Ce.copy(U))}function Lt(U,ot){let ht=c.get(ot);ht===void 0&&(ht=new WeakMap,c.set(ot,ht));let yt=ht.get(U);yt===void 0&&(yt=a.getUniformBlockIndex(ot,U.name),ht.set(U,yt))}function dt(U,ot){const yt=c.get(ot).get(U);l.get(ot)!==yt&&(a.uniformBlockBinding(ot,yt,U.__bindingPointIndex),l.set(ot,yt))}function Zt(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),u={},ct=null,mt={},h={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,M=null,v=null,_=null,S=null,E=null,R=new K(0,0,0),C=0,b=!1,y=null,P=null,I=null,N=null,H=null,Te.set(0,0,a.canvas.width,a.canvas.height),Ce.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:nt,disable:St,bindFramebuffer:Yt,drawBuffers:It,useProgram:le,setBlending:Le,setMaterial:Kt,setFlipSided:Vt,setCullFace:Et,setLineWidth:Pe,setPolygonOffset:At,setScissorTest:Jt,activeTexture:qe,bindTexture:Be,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:O,texImage2D:Ct,texImage3D:rt,updateUBOMapping:Lt,uniformBlockBinding:dt,texStorage2D:lt,texStorage3D:Rt,texSubImage2D:Q,texSubImage3D:it,compressedTexSubImage2D:j,compressedTexSubImage3D:Dt,scissor:pt,viewport:Ht,reset:Zt}}function Pg(a,t,e,i,n,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,w){return d?new OffscreenCanvas(L,w):Ja("canvas")}function x(L,w,O){let Q=1;const it=Be(L);if((it.width>O||it.height>O)&&(Q=O/Math.max(it.width,it.height)),Q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const j=Math.floor(Q*it.width),Dt=Math.floor(Q*it.height);h===void 0&&(h=g(j,Dt));const lt=w?g(j,Dt):h;return lt.width=j,lt.height=Dt,lt.getContext("2d").drawImage(L,0,0,j,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+j+"x"+Dt+")."),lt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),L;return L}function p(L){return L.generateMipmaps}function m(L){a.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?a.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function v(L,w,O,Q,it=!1){if(L!==null){if(a[L]!==void 0)return a[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let j=w;if(w===a.RED&&(O===a.FLOAT&&(j=a.R32F),O===a.HALF_FLOAT&&(j=a.R16F),O===a.UNSIGNED_BYTE&&(j=a.R8)),w===a.RED_INTEGER&&(O===a.UNSIGNED_BYTE&&(j=a.R8UI),O===a.UNSIGNED_SHORT&&(j=a.R16UI),O===a.UNSIGNED_INT&&(j=a.R32UI),O===a.BYTE&&(j=a.R8I),O===a.SHORT&&(j=a.R16I),O===a.INT&&(j=a.R32I)),w===a.RG&&(O===a.FLOAT&&(j=a.RG32F),O===a.HALF_FLOAT&&(j=a.RG16F),O===a.UNSIGNED_BYTE&&(j=a.RG8)),w===a.RG_INTEGER&&(O===a.UNSIGNED_BYTE&&(j=a.RG8UI),O===a.UNSIGNED_SHORT&&(j=a.RG16UI),O===a.UNSIGNED_INT&&(j=a.RG32UI),O===a.BYTE&&(j=a.RG8I),O===a.SHORT&&(j=a.RG16I),O===a.INT&&(j=a.RG32I)),w===a.RGB_INTEGER&&(O===a.UNSIGNED_BYTE&&(j=a.RGB8UI),O===a.UNSIGNED_SHORT&&(j=a.RGB16UI),O===a.UNSIGNED_INT&&(j=a.RGB32UI),O===a.BYTE&&(j=a.RGB8I),O===a.SHORT&&(j=a.RGB16I),O===a.INT&&(j=a.RGB32I)),w===a.RGBA_INTEGER&&(O===a.UNSIGNED_BYTE&&(j=a.RGBA8UI),O===a.UNSIGNED_SHORT&&(j=a.RGBA16UI),O===a.UNSIGNED_INT&&(j=a.RGBA32UI),O===a.BYTE&&(j=a.RGBA8I),O===a.SHORT&&(j=a.RGBA16I),O===a.INT&&(j=a.RGBA32I)),w===a.RGB&&(O===a.UNSIGNED_INT_5_9_9_9_REV&&(j=a.RGB9_E5),O===a.UNSIGNED_INT_10F_11F_11F_REV&&(j=a.R11F_G11F_B10F)),w===a.RGBA){const Dt=it?ja:ce.getTransfer(Q);O===a.FLOAT&&(j=a.RGBA32F),O===a.HALF_FLOAT&&(j=a.RGBA16F),O===a.UNSIGNED_BYTE&&(j=Dt===ve?a.SRGB8_ALPHA8:a.RGBA8),O===a.UNSIGNED_SHORT_4_4_4_4&&(j=a.RGBA4),O===a.UNSIGNED_SHORT_5_5_5_1&&(j=a.RGB5_A1)}return(j===a.R16F||j===a.R32F||j===a.RG16F||j===a.RG32F||j===a.RGBA16F||j===a.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(L,w){let O;return L?w===null||w===Hn||w===Zs?O=a.DEPTH24_STENCIL8:w===Gi?O=a.DEPTH32F_STENCIL8:w===Ks&&(O=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Hn||w===Zs?O=a.DEPTH_COMPONENT24:w===Gi?O=a.DEPTH_COMPONENT32F:w===Ks&&(O=a.DEPTH_COMPONENT16),O}function S(L,w){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==ui&&L.minFilter!==Bi?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function E(L){const w=L.target;w.removeEventListener("dispose",E),C(w),w.isVideoTexture&&u.delete(w)}function R(L){const w=L.target;w.removeEventListener("dispose",R),y(w)}function C(L){const w=i.get(L);if(w.__webglInit===void 0)return;const O=L.source,Q=f.get(O);if(Q){const it=Q[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(L),Object.keys(Q).length===0&&f.delete(O)}i.remove(L)}function b(L){const w=i.get(L);a.deleteTexture(w.__webglTexture);const O=L.source,Q=f.get(O);delete Q[w.__cacheKey],r.memory.textures--}function y(L){const w=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let it=0;it<w.__webglFramebuffer[Q].length;it++)a.deleteFramebuffer(w.__webglFramebuffer[Q][it]);else a.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&a.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)a.deleteFramebuffer(w.__webglFramebuffer[Q]);else a.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&a.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&a.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&a.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&a.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const O=L.textures;for(let Q=0,it=O.length;Q<it;Q++){const j=i.get(O[Q]);j.__webglTexture&&(a.deleteTexture(j.__webglTexture),r.memory.textures--),i.remove(O[Q])}i.remove(L)}let P=0;function I(){P=0}function N(){const L=P;return L>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+n.maxTextures),P+=1,L}function H(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function G(L,w){const O=i.get(L);if(L.isVideoTexture&&Jt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&O.__version!==L.version){const Q=L.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(O,L,w);return}}else L.isExternalTexture&&(O.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(a.TEXTURE_2D,O.__webglTexture,a.TEXTURE0+w)}function Z(L,w){const O=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&O.__version!==L.version){tt(O,L,w);return}e.bindTexture(a.TEXTURE_2D_ARRAY,O.__webglTexture,a.TEXTURE0+w)}function J(L,w){const O=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&O.__version!==L.version){tt(O,L,w);return}e.bindTexture(a.TEXTURE_3D,O.__webglTexture,a.TEXTURE0+w)}function Y(L,w){const O=i.get(L);if(L.version>0&&O.__version!==L.version){nt(O,L,w);return}e.bindTexture(a.TEXTURE_CUBE_MAP,O.__webglTexture,a.TEXTURE0+w)}const ct={[xo]:a.REPEAT,[Fn]:a.CLAMP_TO_EDGE,[_o]:a.MIRRORED_REPEAT},mt={[ui]:a.NEAREST,[td]:a.NEAREST_MIPMAP_NEAREST,[oa]:a.NEAREST_MIPMAP_LINEAR,[Bi]:a.LINEAR,[gr]:a.LINEAR_MIPMAP_NEAREST,[kn]:a.LINEAR_MIPMAP_LINEAR},Nt={[sd]:a.NEVER,[hd]:a.ALWAYS,[ad]:a.LESS,[Wh]:a.LEQUAL,[rd]:a.EQUAL,[cd]:a.GEQUAL,[od]:a.GREATER,[ld]:a.NOTEQUAL};function ie(L,w){if(w.type===Gi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Bi||w.magFilter===gr||w.magFilter===oa||w.magFilter===kn||w.minFilter===Bi||w.minFilter===gr||w.minFilter===oa||w.minFilter===kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(L,a.TEXTURE_WRAP_S,ct[w.wrapS]),a.texParameteri(L,a.TEXTURE_WRAP_T,ct[w.wrapT]),(L===a.TEXTURE_3D||L===a.TEXTURE_2D_ARRAY)&&a.texParameteri(L,a.TEXTURE_WRAP_R,ct[w.wrapR]),a.texParameteri(L,a.TEXTURE_MAG_FILTER,mt[w.magFilter]),a.texParameteri(L,a.TEXTURE_MIN_FILTER,mt[w.minFilter]),w.compareFunction&&(a.texParameteri(L,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(L,a.TEXTURE_COMPARE_FUNC,Nt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ui||w.minFilter!==oa&&w.minFilter!==kn||w.type===Gi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");a.texParameterf(L,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Te(L,w){let O=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",E));const Q=w.source;let it=f.get(Q);it===void 0&&(it={},f.set(Q,it));const j=H(w);if(j!==L.__cacheKey){it[j]===void 0&&(it[j]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,O=!0),it[j].usedTimes++;const Dt=it[L.__cacheKey];Dt!==void 0&&(it[L.__cacheKey].usedTimes--,Dt.usedTimes===0&&b(w)),L.__cacheKey=j,L.__webglTexture=it[j].texture}return O}function Ce(L,w,O){return Math.floor(Math.floor(L/O)/w)}function ge(L,w,O,Q){const j=L.updateRanges;if(j.length===0)e.texSubImage2D(a.TEXTURE_2D,0,0,0,w.width,w.height,O,Q,w.data);else{j.sort((rt,pt)=>rt.start-pt.start);let Dt=0;for(let rt=1;rt<j.length;rt++){const pt=j[Dt],Ht=j[rt],Lt=pt.start+pt.count,dt=Ce(Ht.start,w.width,4),Zt=Ce(pt.start,w.width,4);Ht.start<=Lt+1&&dt===Zt&&Ce(Ht.start+Ht.count-1,w.width,4)===dt?pt.count=Math.max(pt.count,Ht.start+Ht.count-pt.start):(++Dt,j[Dt]=Ht)}j.length=Dt+1;const lt=a.getParameter(a.UNPACK_ROW_LENGTH),Rt=a.getParameter(a.UNPACK_SKIP_PIXELS),Ct=a.getParameter(a.UNPACK_SKIP_ROWS);a.pixelStorei(a.UNPACK_ROW_LENGTH,w.width);for(let rt=0,pt=j.length;rt<pt;rt++){const Ht=j[rt],Lt=Math.floor(Ht.start/4),dt=Math.ceil(Ht.count/4),Zt=Lt%w.width,U=Math.floor(Lt/w.width),ot=dt,ht=1;a.pixelStorei(a.UNPACK_SKIP_PIXELS,Zt),a.pixelStorei(a.UNPACK_SKIP_ROWS,U),e.texSubImage2D(a.TEXTURE_2D,0,Zt,U,ot,ht,O,Q,w.data)}L.clearUpdateRanges(),a.pixelStorei(a.UNPACK_ROW_LENGTH,lt),a.pixelStorei(a.UNPACK_SKIP_PIXELS,Rt),a.pixelStorei(a.UNPACK_SKIP_ROWS,Ct)}}function tt(L,w,O){let Q=a.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=a.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=a.TEXTURE_3D);const it=Te(L,w),j=w.source;e.bindTexture(Q,L.__webglTexture,a.TEXTURE0+O);const Dt=i.get(j);if(j.version!==Dt.__version||it===!0){e.activeTexture(a.TEXTURE0+O);const lt=ce.getPrimaries(ce.workingColorSpace),Rt=w.colorSpace===mn?null:ce.getPrimaries(w.colorSpace),Ct=w.colorSpace===mn||lt===Rt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,w.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,w.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let rt=x(w.image,!1,n.maxTextureSize);rt=qe(w,rt);const pt=s.convert(w.format,w.colorSpace),Ht=s.convert(w.type);let Lt=v(w.internalFormat,pt,Ht,w.colorSpace,w.isVideoTexture);ie(Q,w);let dt;const Zt=w.mipmaps,U=w.isVideoTexture!==!0,ot=Dt.__version===void 0||it===!0,ht=j.dataReady,yt=S(w,rt);if(w.isDepthTexture)Lt=_(w.format===$s,w.type),ot&&(U?e.texStorage2D(a.TEXTURE_2D,1,Lt,rt.width,rt.height):e.texImage2D(a.TEXTURE_2D,0,Lt,rt.width,rt.height,0,pt,Ht,null));else if(w.isDataTexture)if(Zt.length>0){U&&ot&&e.texStorage2D(a.TEXTURE_2D,yt,Lt,Zt[0].width,Zt[0].height);for(let st=0,et=Zt.length;st<et;st++)dt=Zt[st],U?ht&&e.texSubImage2D(a.TEXTURE_2D,st,0,0,dt.width,dt.height,pt,Ht,dt.data):e.texImage2D(a.TEXTURE_2D,st,Lt,dt.width,dt.height,0,pt,Ht,dt.data);w.generateMipmaps=!1}else U?(ot&&e.texStorage2D(a.TEXTURE_2D,yt,Lt,rt.width,rt.height),ht&&ge(w,rt,pt,Ht)):e.texImage2D(a.TEXTURE_2D,0,Lt,rt.width,rt.height,0,pt,Ht,rt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){U&&ot&&e.texStorage3D(a.TEXTURE_2D_ARRAY,yt,Lt,Zt[0].width,Zt[0].height,rt.depth);for(let st=0,et=Zt.length;st<et;st++)if(dt=Zt[st],w.format!==zi)if(pt!==null)if(U){if(ht)if(w.layerUpdates.size>0){const Tt=Ic(dt.width,dt.height,w.format,w.type);for(const qt of w.layerUpdates){const Ee=dt.data.subarray(qt*Tt/dt.data.BYTES_PER_ELEMENT,(qt+1)*Tt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,st,0,0,qt,dt.width,dt.height,1,pt,Ee)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,st,0,0,0,dt.width,dt.height,rt.depth,pt,dt.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,st,Lt,dt.width,dt.height,rt.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ht&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,st,0,0,0,dt.width,dt.height,rt.depth,pt,Ht,dt.data):e.texImage3D(a.TEXTURE_2D_ARRAY,st,Lt,dt.width,dt.height,rt.depth,0,pt,Ht,dt.data)}else{U&&ot&&e.texStorage2D(a.TEXTURE_2D,yt,Lt,Zt[0].width,Zt[0].height);for(let st=0,et=Zt.length;st<et;st++)dt=Zt[st],w.format!==zi?pt!==null?U?ht&&e.compressedTexSubImage2D(a.TEXTURE_2D,st,0,0,dt.width,dt.height,pt,dt.data):e.compressedTexImage2D(a.TEXTURE_2D,st,Lt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ht&&e.texSubImage2D(a.TEXTURE_2D,st,0,0,dt.width,dt.height,pt,Ht,dt.data):e.texImage2D(a.TEXTURE_2D,st,Lt,dt.width,dt.height,0,pt,Ht,dt.data)}else if(w.isDataArrayTexture)if(U){if(ot&&e.texStorage3D(a.TEXTURE_2D_ARRAY,yt,Lt,rt.width,rt.height,rt.depth),ht)if(w.layerUpdates.size>0){const st=Ic(rt.width,rt.height,w.format,w.type);for(const et of w.layerUpdates){const Tt=rt.data.subarray(et*st/rt.data.BYTES_PER_ELEMENT,(et+1)*st/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,et,rt.width,rt.height,1,pt,Ht,Tt)}w.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,pt,Ht,rt.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,Lt,rt.width,rt.height,rt.depth,0,pt,Ht,rt.data);else if(w.isData3DTexture)U?(ot&&e.texStorage3D(a.TEXTURE_3D,yt,Lt,rt.width,rt.height,rt.depth),ht&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,pt,Ht,rt.data)):e.texImage3D(a.TEXTURE_3D,0,Lt,rt.width,rt.height,rt.depth,0,pt,Ht,rt.data);else if(w.isFramebufferTexture){if(ot)if(U)e.texStorage2D(a.TEXTURE_2D,yt,Lt,rt.width,rt.height);else{let st=rt.width,et=rt.height;for(let Tt=0;Tt<yt;Tt++)e.texImage2D(a.TEXTURE_2D,Tt,Lt,st,et,0,pt,Ht,null),st>>=1,et>>=1}}else if(Zt.length>0){if(U&&ot){const st=Be(Zt[0]);e.texStorage2D(a.TEXTURE_2D,yt,Lt,st.width,st.height)}for(let st=0,et=Zt.length;st<et;st++)dt=Zt[st],U?ht&&e.texSubImage2D(a.TEXTURE_2D,st,0,0,pt,Ht,dt):e.texImage2D(a.TEXTURE_2D,st,Lt,pt,Ht,dt);w.generateMipmaps=!1}else if(U){if(ot){const st=Be(rt);e.texStorage2D(a.TEXTURE_2D,yt,Lt,st.width,st.height)}ht&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,pt,Ht,rt)}else e.texImage2D(a.TEXTURE_2D,0,Lt,pt,Ht,rt);p(w)&&m(Q),Dt.__version=j.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function nt(L,w,O){if(w.image.length!==6)return;const Q=Te(L,w),it=w.source;e.bindTexture(a.TEXTURE_CUBE_MAP,L.__webglTexture,a.TEXTURE0+O);const j=i.get(it);if(it.version!==j.__version||Q===!0){e.activeTexture(a.TEXTURE0+O);const Dt=ce.getPrimaries(ce.workingColorSpace),lt=w.colorSpace===mn?null:ce.getPrimaries(w.colorSpace),Rt=w.colorSpace===mn||Dt===lt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,w.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,w.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const Ct=w.isCompressedTexture||w.image[0].isCompressedTexture,rt=w.image[0]&&w.image[0].isDataTexture,pt=[];for(let et=0;et<6;et++)!Ct&&!rt?pt[et]=x(w.image[et],!0,n.maxCubemapSize):pt[et]=rt?w.image[et].image:w.image[et],pt[et]=qe(w,pt[et]);const Ht=pt[0],Lt=s.convert(w.format,w.colorSpace),dt=s.convert(w.type),Zt=v(w.internalFormat,Lt,dt,w.colorSpace),U=w.isVideoTexture!==!0,ot=j.__version===void 0||Q===!0,ht=it.dataReady;let yt=S(w,Ht);ie(a.TEXTURE_CUBE_MAP,w);let st;if(Ct){U&&ot&&e.texStorage2D(a.TEXTURE_CUBE_MAP,yt,Zt,Ht.width,Ht.height);for(let et=0;et<6;et++){st=pt[et].mipmaps;for(let Tt=0;Tt<st.length;Tt++){const qt=st[Tt];w.format!==zi?Lt!==null?U?ht&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt,0,0,qt.width,qt.height,Lt,qt.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt,Zt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ht&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt,0,0,qt.width,qt.height,Lt,dt,qt.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt,Zt,qt.width,qt.height,0,Lt,dt,qt.data)}}}else{if(st=w.mipmaps,U&&ot){st.length>0&&yt++;const et=Be(pt[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,yt,Zt,et.width,et.height)}for(let et=0;et<6;et++)if(rt){U?ht&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,pt[et].width,pt[et].height,Lt,dt,pt[et].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Zt,pt[et].width,pt[et].height,0,Lt,dt,pt[et].data);for(let Tt=0;Tt<st.length;Tt++){const Ee=st[Tt].image[et].image;U?ht&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt+1,0,0,Ee.width,Ee.height,Lt,dt,Ee.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt+1,Zt,Ee.width,Ee.height,0,Lt,dt,Ee.data)}}else{U?ht&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Lt,dt,pt[et]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Zt,Lt,dt,pt[et]);for(let Tt=0;Tt<st.length;Tt++){const qt=st[Tt];U?ht&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt+1,0,0,Lt,dt,qt.image[et]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt+1,Zt,Lt,dt,qt.image[et])}}}p(w)&&m(a.TEXTURE_CUBE_MAP),j.__version=it.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function St(L,w,O,Q,it,j){const Dt=s.convert(O.format,O.colorSpace),lt=s.convert(O.type),Rt=v(O.internalFormat,Dt,lt,O.colorSpace),Ct=i.get(w),rt=i.get(O);if(rt.__renderTarget=w,!Ct.__hasExternalTextures){const pt=Math.max(1,w.width>>j),Ht=Math.max(1,w.height>>j);it===a.TEXTURE_3D||it===a.TEXTURE_2D_ARRAY?e.texImage3D(it,j,Rt,pt,Ht,w.depth,0,Dt,lt,null):e.texImage2D(it,j,Rt,pt,Ht,0,Dt,lt,null)}e.bindFramebuffer(a.FRAMEBUFFER,L),At(w)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Q,it,rt.__webglTexture,0,Pe(w)):(it===a.TEXTURE_2D||it>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,Q,it,rt.__webglTexture,j),e.bindFramebuffer(a.FRAMEBUFFER,null)}function Yt(L,w,O){if(a.bindRenderbuffer(a.RENDERBUFFER,L),w.depthBuffer){const Q=w.depthTexture,it=Q&&Q.isDepthTexture?Q.type:null,j=_(w.stencilBuffer,it),Dt=w.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,lt=Pe(w);At(w)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,lt,j,w.width,w.height):O?a.renderbufferStorageMultisample(a.RENDERBUFFER,lt,j,w.width,w.height):a.renderbufferStorage(a.RENDERBUFFER,j,w.width,w.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Dt,a.RENDERBUFFER,L)}else{const Q=w.textures;for(let it=0;it<Q.length;it++){const j=Q[it],Dt=s.convert(j.format,j.colorSpace),lt=s.convert(j.type),Rt=v(j.internalFormat,Dt,lt,j.colorSpace),Ct=Pe(w);O&&At(w)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,Ct,Rt,w.width,w.height):At(w)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Ct,Rt,w.width,w.height):a.renderbufferStorage(a.RENDERBUFFER,Rt,w.width,w.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function It(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(a.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(w.depthTexture);Q.__renderTarget=w,(!Q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),G(w.depthTexture,0);const it=Q.__webglTexture,j=Pe(w);if(w.depthTexture.format===js)At(w)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,it,0,j):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,it,0);else if(w.depthTexture.format===$s)At(w)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,it,0,j):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function le(L){const w=i.get(L),O=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const Q=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){const it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",it)};Q.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=Q}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const Q=L.texture.mipmaps;Q&&Q.length>0?It(w.__webglFramebuffer[0],L):It(w.__webglFramebuffer,L)}else if(O){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=a.createRenderbuffer(),Yt(w.__webglDepthbuffer[Q],L,!1);else{const it=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer[Q];a.bindRenderbuffer(a.RENDERBUFFER,j),a.framebufferRenderbuffer(a.FRAMEBUFFER,it,a.RENDERBUFFER,j)}}else{const Q=L.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=a.createRenderbuffer(),Yt(w.__webglDepthbuffer,L,!1);else{const it=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,j),a.framebufferRenderbuffer(a.FRAMEBUFFER,it,a.RENDERBUFFER,j)}}e.bindFramebuffer(a.FRAMEBUFFER,null)}function Je(L,w,O){const Q=i.get(L);w!==void 0&&St(Q.__webglFramebuffer,L,L.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),O!==void 0&&le(L)}function D(L){const w=L.texture,O=i.get(L),Q=i.get(w);L.addEventListener("dispose",R);const it=L.textures,j=L.isWebGLCubeRenderTarget===!0,Dt=it.length>1;if(Dt||(Q.__webglTexture===void 0&&(Q.__webglTexture=a.createTexture()),Q.__version=w.version,r.memory.textures++),j){O.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer[lt]=[];for(let Rt=0;Rt<w.mipmaps.length;Rt++)O.__webglFramebuffer[lt][Rt]=a.createFramebuffer()}else O.__webglFramebuffer[lt]=a.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer=[];for(let lt=0;lt<w.mipmaps.length;lt++)O.__webglFramebuffer[lt]=a.createFramebuffer()}else O.__webglFramebuffer=a.createFramebuffer();if(Dt)for(let lt=0,Rt=it.length;lt<Rt;lt++){const Ct=i.get(it[lt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=a.createTexture(),r.memory.textures++)}if(L.samples>0&&At(L)===!1){O.__webglMultisampledFramebuffer=a.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let lt=0;lt<it.length;lt++){const Rt=it[lt];O.__webglColorRenderbuffer[lt]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,O.__webglColorRenderbuffer[lt]);const Ct=s.convert(Rt.format,Rt.colorSpace),rt=s.convert(Rt.type),pt=v(Rt.internalFormat,Ct,rt,Rt.colorSpace,L.isXRRenderTarget===!0),Ht=Pe(L);a.renderbufferStorageMultisample(a.RENDERBUFFER,Ht,pt,L.width,L.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+lt,a.RENDERBUFFER,O.__webglColorRenderbuffer[lt])}a.bindRenderbuffer(a.RENDERBUFFER,null),L.depthBuffer&&(O.__webglDepthRenderbuffer=a.createRenderbuffer(),Yt(O.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(j){e.bindTexture(a.TEXTURE_CUBE_MAP,Q.__webglTexture),ie(a.TEXTURE_CUBE_MAP,w);for(let lt=0;lt<6;lt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Rt=0;Rt<w.mipmaps.length;Rt++)St(O.__webglFramebuffer[lt][Rt],L,w,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Rt);else St(O.__webglFramebuffer[lt],L,w,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);p(w)&&m(a.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let lt=0,Rt=it.length;lt<Rt;lt++){const Ct=it[lt],rt=i.get(Ct);let pt=a.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pt=L.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(pt,rt.__webglTexture),ie(pt,Ct),St(O.__webglFramebuffer,L,Ct,a.COLOR_ATTACHMENT0+lt,pt,0),p(Ct)&&m(pt)}e.unbindTexture()}else{let lt=a.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(lt=L.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(lt,Q.__webglTexture),ie(lt,w),w.mipmaps&&w.mipmaps.length>0)for(let Rt=0;Rt<w.mipmaps.length;Rt++)St(O.__webglFramebuffer[Rt],L,w,a.COLOR_ATTACHMENT0,lt,Rt);else St(O.__webglFramebuffer,L,w,a.COLOR_ATTACHMENT0,lt,0);p(w)&&m(lt),e.unbindTexture()}L.depthBuffer&&le(L)}function Le(L){const w=L.textures;for(let O=0,Q=w.length;O<Q;O++){const it=w[O];if(p(it)){const j=M(L),Dt=i.get(it).__webglTexture;e.bindTexture(j,Dt),m(j),e.unbindTexture()}}}const Kt=[],Vt=[];function Et(L){if(L.samples>0){if(At(L)===!1){const w=L.textures,O=L.width,Q=L.height;let it=a.COLOR_BUFFER_BIT;const j=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Dt=i.get(L),lt=w.length>1;if(lt)for(let Ct=0;Ct<w.length;Ct++)e.bindFramebuffer(a.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ct,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,Dt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ct,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);const Rt=L.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ct=0;Ct<w.length;Ct++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(it|=a.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(it|=a.STENCIL_BUFFER_BIT)),lt){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const rt=i.get(w[Ct]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,rt,0)}a.blitFramebuffer(0,0,O,Q,0,0,O,Q,it,a.NEAREST),l===!0&&(Kt.length=0,Vt.length=0,Kt.push(a.COLOR_ATTACHMENT0+Ct),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Kt.push(j),Vt.push(j),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,Vt)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),lt)for(let Ct=0;Ct<w.length;Ct++){e.bindFramebuffer(a.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ct,a.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const rt=i.get(w[Ct]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,Dt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ct,a.TEXTURE_2D,rt,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const w=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[w])}}}function Pe(L){return Math.min(n.maxSamples,L.samples)}function At(L){const w=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Jt(L){const w=r.render.frame;u.get(L)!==w&&(u.set(L,w),L.update())}function qe(L,w){const O=L.colorSpace,Q=L.format,it=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||O!==Ss&&O!==mn&&(ce.getTransfer(O)===ve?(Q!==zi||it!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),w}function Be(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=G,this.setTexture2DArray=Z,this.setTexture3D=J,this.setTextureCube=Y,this.rebindTextures=Je,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=St,this.useMultisampledRTT=At}function Dg(a,t){function e(i,n=mn){let s;const r=ce.getTransfer(n);if(i===Xi)return a.UNSIGNED_BYTE;if(i===pl)return a.UNSIGNED_SHORT_4_4_4_4;if(i===ml)return a.UNSIGNED_SHORT_5_5_5_1;if(i===Oh)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===Bh)return a.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fh)return a.BYTE;if(i===kh)return a.SHORT;if(i===Ks)return a.UNSIGNED_SHORT;if(i===fl)return a.INT;if(i===Hn)return a.UNSIGNED_INT;if(i===Gi)return a.FLOAT;if(i===Wi)return a.HALF_FLOAT;if(i===Gh)return a.ALPHA;if(i===Hh)return a.RGB;if(i===zi)return a.RGBA;if(i===js)return a.DEPTH_COMPONENT;if(i===$s)return a.DEPTH_STENCIL;if(i===gl)return a.RED;if(i===xl)return a.RED_INTEGER;if(i===Vh)return a.RG;if(i===_l)return a.RG_INTEGER;if(i===vl)return a.RGBA_INTEGER;if(i===Va||i===Wa||i===Xa||i===Ya)if(r===ve)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Va)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Va)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ya)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vo||i===Mo||i===yo||i===So)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===vo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===So)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wo||i===bo||i===To)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===wo||i===bo)return r===ve?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===To)return r===ve?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Eo||i===Ao||i===Ro||i===Co||i===Lo||i===Po||i===Do||i===Io||i===Uo||i===No||i===zo||i===Fo||i===ko||i===Oo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Eo)return r===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ao)return r===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ro)return r===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Co)return r===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lo)return r===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Po)return r===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Do)return r===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Io)return r===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uo)return r===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===No)return r===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zo)return r===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fo)return r===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ko)return r===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Oo)return r===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bo||i===Go||i===Ho)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Bo)return r===ve?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Go)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ho)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vo||i===Wo||i===Xo||i===Yo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Vo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Wo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zs?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:e}}const Ig=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ug=`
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

}`;class Ng{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new iu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ne({vertexShader:Ig,fragmentShader:Ug,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zg extends Es{constructor(t,e){super();const i=this;let n=null,s=1,r=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",p=new Ng,m={},M=e.getContextAttributes();let v=null,_=null;const S=[],E=[],R=new Pt;let C=null;const b=new Mi;b.viewport=new Se;const y=new Mi;y.viewport=new Se;const P=[b,y],I=new tf;let N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let nt=S[tt];return nt===void 0&&(nt=new Or,S[tt]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(tt){let nt=S[tt];return nt===void 0&&(nt=new Or,S[tt]=nt),nt.getGripSpace()},this.getHand=function(tt){let nt=S[tt];return nt===void 0&&(nt=new Or,S[tt]=nt),nt.getHandSpace()};function G(tt){const nt=E.indexOf(tt.inputSource);if(nt===-1)return;const St=S[nt];St!==void 0&&(St.update(tt.inputSource,tt.frame,c||r),St.dispatchEvent({type:tt.type,data:tt.inputSource}))}function Z(){n.removeEventListener("select",G),n.removeEventListener("selectstart",G),n.removeEventListener("selectend",G),n.removeEventListener("squeeze",G),n.removeEventListener("squeezestart",G),n.removeEventListener("squeezeend",G),n.removeEventListener("end",Z),n.removeEventListener("inputsourceschange",J);for(let tt=0;tt<S.length;tt++){const nt=E[tt];nt!==null&&(E[tt]=null,S[tt].disconnect(nt))}N=null,H=null,p.reset();for(const tt in m)delete m[tt];t.setRenderTarget(v),d=null,f=null,h=null,n=null,_=null,ge.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){s=tt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(n,e)),h},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(tt){if(n=tt,n!==null){if(v=t.getRenderTarget(),n.addEventListener("select",G),n.addEventListener("selectstart",G),n.addEventListener("selectend",G),n.addEventListener("squeeze",G),n.addEventListener("squeezestart",G),n.addEventListener("squeezeend",G),n.addEventListener("end",Z),n.addEventListener("inputsourceschange",J),M.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Yt=null,It=null;M.depth&&(It=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=M.stencil?$s:js,Yt=M.stencil?Zs:Hn);const le={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(le),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Ri(f.textureWidth,f.textureHeight,{format:zi,type:Xi,depthTexture:new eu(f.textureWidth,f.textureHeight,Yt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const St={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,e,St),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ri(d.framebufferWidth,d.framebufferHeight,{format:zi,type:Xi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await n.requestReferenceSpace(o),ge.setContext(n),ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(tt){for(let nt=0;nt<tt.removed.length;nt++){const St=tt.removed[nt],Yt=E.indexOf(St);Yt>=0&&(E[Yt]=null,S[Yt].disconnect(St))}for(let nt=0;nt<tt.added.length;nt++){const St=tt.added[nt];let Yt=E.indexOf(St);if(Yt===-1){for(let le=0;le<S.length;le++)if(le>=E.length){E.push(St),Yt=le;break}else if(E[le]===null){E[le]=St,Yt=le;break}if(Yt===-1)break}const It=S[Yt];It&&It.connect(St)}}const Y=new A,ct=new A;function mt(tt,nt,St){Y.setFromMatrixPosition(nt.matrixWorld),ct.setFromMatrixPosition(St.matrixWorld);const Yt=Y.distanceTo(ct),It=nt.projectionMatrix.elements,le=St.projectionMatrix.elements,Je=It[14]/(It[10]-1),D=It[14]/(It[10]+1),Le=(It[9]+1)/It[5],Kt=(It[9]-1)/It[5],Vt=(It[8]-1)/It[0],Et=(le[8]+1)/le[0],Pe=Je*Vt,At=Je*Et,Jt=Yt/(-Vt+Et),qe=Jt*-Vt;if(nt.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(qe),tt.translateZ(Jt),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),It[10]===-1)tt.projectionMatrix.copy(nt.projectionMatrix),tt.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Be=Je+Jt,L=D+Jt,w=Pe-qe,O=At+(Yt-qe),Q=Le*D/L*Be,it=Kt*D/L*Be;tt.projectionMatrix.makePerspective(w,O,Q,it,Be,L),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function Nt(tt,nt){nt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(nt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(n===null)return;let nt=tt.near,St=tt.far;p.texture!==null&&(p.depthNear>0&&(nt=p.depthNear),p.depthFar>0&&(St=p.depthFar)),I.near=y.near=b.near=nt,I.far=y.far=b.far=St,(N!==I.near||H!==I.far)&&(n.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,H=I.far),I.layers.mask=tt.layers.mask|6,b.layers.mask=I.layers.mask&3,y.layers.mask=I.layers.mask&5;const Yt=tt.parent,It=I.cameras;Nt(I,Yt);for(let le=0;le<It.length;le++)Nt(It[le],Yt);It.length===2?mt(I,b,y):I.projectionMatrix.copy(b.projectionMatrix),ie(tt,I,Yt)};function ie(tt,nt,St){St===null?tt.matrix.copy(nt.matrixWorld):(tt.matrix.copy(St.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(nt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(nt.projectionMatrix),tt.projectionMatrixInverse.copy(nt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Ko*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(tt){l=tt,f!==null&&(f.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(tt){return m[tt]};let Te=null;function Ce(tt,nt){if(u=nt.getViewerPose(c||r),g=nt,u!==null){const St=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Yt=!1;St.length!==I.cameras.length&&(I.cameras.length=0,Yt=!0);for(let D=0;D<St.length;D++){const Le=St[D];let Kt=null;if(d!==null)Kt=d.getViewport(Le);else{const Et=h.getViewSubImage(f,Le);Kt=Et.viewport,D===0&&(t.setRenderTargetTextures(_,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(_))}let Vt=P[D];Vt===void 0&&(Vt=new Mi,Vt.layers.enable(D),Vt.viewport=new Se,P[D]=Vt),Vt.matrix.fromArray(Le.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Le.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),D===0&&(I.matrix.copy(Vt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Yt===!0&&I.cameras.push(Vt)}const It=n.enabledFeatures;if(It&&It.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const D=h.getDepthInformation(St[0]);D&&D.isValid&&D.texture&&p.init(D,n.renderState)}if(It&&It.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let D=0;D<St.length;D++){const Le=St[D].camera;if(Le){let Kt=m[Le];Kt||(Kt=new iu,m[Le]=Kt);const Vt=h.getCameraImage(Le);Kt.sourceTexture=Vt}}}}for(let St=0;St<S.length;St++){const Yt=E[St],It=S[St];Yt!==null&&It!==void 0&&It.update(Yt,nt,c||r)}Te&&Te(tt,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),g=null}const ge=new su;ge.setAnimationLoop(Ce),this.setAnimationLoop=function(tt){Te=tt},this.dispose=function(){}}}const Cn=new Ci,Fg=new me;function kg(a,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,jh(a)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function n(p,m,M,v,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,_)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,M,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===hi&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===hi&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=t.get(m),v=M.envMap,_=M.envMapRotation;v&&(p.envMap.value=v,Cn.copy(_),Cn.x*=-1,Cn.y*=-1,Cn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Cn.y*=-1,Cn.z*=-1),p.envMapRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(Cn)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hi&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Og(a,t,e,i){let n={},s={},r=[];const o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){const _=v.program;i.uniformBlockBinding(M,_)}function c(M,v){let _=n[M.id];_===void 0&&(g(M),_=u(M),n[M.id]=_,M.addEventListener("dispose",p));const S=v.program;i.updateUBOMapping(M,S);const E=t.render.frame;s[M.id]!==E&&(f(M),s[M.id]=E)}function u(M){const v=h();M.__bindingPointIndex=v;const _=a.createBuffer(),S=M.__size,E=M.usage;return a.bindBuffer(a.UNIFORM_BUFFER,_),a.bufferData(a.UNIFORM_BUFFER,S,E),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,v,_),_}function h(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const v=n[M.id],_=M.uniforms,S=M.__cache;a.bindBuffer(a.UNIFORM_BUFFER,v);for(let E=0,R=_.length;E<R;E++){const C=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,y=C.length;b<y;b++){const P=C[b];if(d(P,E,b,S)===!0){const I=P.__offset,N=Array.isArray(P.value)?P.value:[P.value];let H=0;for(let G=0;G<N.length;G++){const Z=N[G],J=x(Z);typeof Z=="number"||typeof Z=="boolean"?(P.__data[0]=Z,a.bufferSubData(a.UNIFORM_BUFFER,I+H,P.__data)):Z.isMatrix3?(P.__data[0]=Z.elements[0],P.__data[1]=Z.elements[1],P.__data[2]=Z.elements[2],P.__data[3]=0,P.__data[4]=Z.elements[3],P.__data[5]=Z.elements[4],P.__data[6]=Z.elements[5],P.__data[7]=0,P.__data[8]=Z.elements[6],P.__data[9]=Z.elements[7],P.__data[10]=Z.elements[8],P.__data[11]=0):(Z.toArray(P.__data,H),H+=J.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,I,P.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function d(M,v,_,S){const E=M.value,R=v+"_"+_;if(S[R]===void 0)return typeof E=="number"||typeof E=="boolean"?S[R]=E:S[R]=E.clone(),!0;{const C=S[R];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return S[R]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(M){const v=M.uniforms;let _=0;const S=16;for(let R=0,C=v.length;R<C;R++){const b=Array.isArray(v[R])?v[R]:[v[R]];for(let y=0,P=b.length;y<P;y++){const I=b[y],N=Array.isArray(I.value)?I.value:[I.value];for(let H=0,G=N.length;H<G;H++){const Z=N[H],J=x(Z),Y=_%S,ct=Y%J.boundary,mt=Y+ct;_+=ct,mt!==0&&S-mt<J.storage&&(_+=S-mt),I.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=J.storage}}}const E=_%S;return E>0&&(_+=S-E),M.__size=_,M.__cache={},this}function x(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){const v=M.target;v.removeEventListener("dispose",p);const _=r.indexOf(v.__bindingPointIndex);r.splice(_,1),a.deleteBuffer(n[v.id]),delete n[v.id],delete s[v.id]}function m(){for(const M in n)a.deleteBuffer(n[M]);r=[],n={},s={}}return{bind:l,update:c,dispose:m}}class Bg{constructor(t={}){const{canvas:e=dd(),context:i=null,depth:n=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=r;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let S=!1;this._outputColorSpace=ii;let E=0,R=0,C=null,b=-1,y=null;const P=new Se,I=new Se;let N=null;const H=new K(0);let G=0,Z=e.width,J=e.height,Y=1,ct=null,mt=null;const Nt=new Se(0,0,Z,J),ie=new Se(0,0,Z,J);let Te=!1;const Ce=new bl;let ge=!1,tt=!1;const nt=new me,St=new A,Yt=new Se,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function Je(){return C===null?Y:1}let D=i;function Le(T,z){return e.getContext(T,z)}try{const T={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${hl}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",st,!1),D===null){const z="webgl2";if(D=Le(z,T),D===null)throw Le(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Kt,Vt,Et,Pe,At,Jt,qe,Be,L,w,O,Q,it,j,Dt,lt,Rt,Ct,rt,pt,Ht,Lt,dt,Zt;function U(){Kt=new jp(D),Kt.init(),Lt=new Dg(D,Kt),Vt=new Vp(D,Kt,t,Lt),Et=new Lg(D,Kt),Vt.reversedDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),Pe=new Qp(D),At=new xg,Jt=new Pg(D,Kt,Et,At,Vt,Lt,Pe),qe=new Xp(_),Be=new Zp(_),L=new af(D),dt=new Gp(D,L),w=new $p(D,L,Pe,dt),O=new em(D,w,L,Pe),rt=new tm(D,Vt,Jt),lt=new Wp(At),Q=new gg(_,qe,Be,Kt,Vt,dt,lt),it=new kg(_,At),j=new vg,Dt=new Tg(Kt),Ct=new Bp(_,qe,Be,Et,O,d,l),Rt=new Rg(_,O,Vt),Zt=new Og(D,Pe,Vt,Et),pt=new Hp(D,Kt,Pe),Ht=new Jp(D,Kt,Pe),Pe.programs=Q.programs,_.capabilities=Vt,_.extensions=Kt,_.properties=At,_.renderLists=j,_.shadowMap=Rt,_.state=Et,_.info=Pe}U();const ot=new zg(_,D);this.xr=ot,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=Kt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Kt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(T){T!==void 0&&(Y=T,this.setSize(Z,J,!1))},this.getSize=function(T){return T.set(Z,J)},this.setSize=function(T,z,V=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=T,J=z,e.width=Math.floor(T*Y),e.height=Math.floor(z*Y),V===!0&&(e.style.width=T+"px",e.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(Z*Y,J*Y).floor()},this.setDrawingBufferSize=function(T,z,V){Z=T,J=z,Y=V,e.width=Math.floor(T*V),e.height=Math.floor(z*V),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(Nt)},this.setViewport=function(T,z,V,W){T.isVector4?Nt.set(T.x,T.y,T.z,T.w):Nt.set(T,z,V,W),Et.viewport(P.copy(Nt).multiplyScalar(Y).round())},this.getScissor=function(T){return T.copy(ie)},this.setScissor=function(T,z,V,W){T.isVector4?ie.set(T.x,T.y,T.z,T.w):ie.set(T,z,V,W),Et.scissor(I.copy(ie).multiplyScalar(Y).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(T){Et.setScissorTest(Te=T)},this.setOpaqueSort=function(T){ct=T},this.setTransparentSort=function(T){mt=T},this.getClearColor=function(T){return T.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,V=!0){let W=0;if(T){let F=!1;if(C!==null){const at=C.texture.format;F=at===vl||at===_l||at===xl}if(F){const at=C.texture.type,ft=at===Xi||at===Hn||at===Ks||at===Zs||at===pl||at===ml,wt=Ct.getClearColor(),vt=Ct.getClearAlpha(),Gt=wt.r,Wt=wt.g,zt=wt.b;ft?(g[0]=Gt,g[1]=Wt,g[2]=zt,g[3]=vt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Gt,x[1]=Wt,x[2]=zt,x[3]=vt,D.clearBufferiv(D.COLOR,0,x))}else W|=D.COLOR_BUFFER_BIT}z&&(W|=D.DEPTH_BUFFER_BIT),V&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Ct.dispose(),j.dispose(),Dt.dispose(),At.dispose(),qe.dispose(),Be.dispose(),O.dispose(),dt.dispose(),Zt.dispose(),Q.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Fi),ot.removeEventListener("sessionend",Bl),Sn.stop()};function ht(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const T=Pe.autoReset,z=Rt.enabled,V=Rt.autoUpdate,W=Rt.needsUpdate,F=Rt.type;U(),Pe.autoReset=T,Rt.enabled=z,Rt.autoUpdate=V,Rt.needsUpdate=W,Rt.type=F}function st(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function et(T){const z=T.target;z.removeEventListener("dispose",et),Tt(z)}function Tt(T){qt(T),At.remove(T)}function qt(T){const z=At.get(T).programs;z!==void 0&&(z.forEach(function(V){Q.releaseProgram(V)}),T.isShaderMaterial&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,V,W,F,at){z===null&&(z=It);const ft=F.isMesh&&F.matrixWorld.determinant()<0,wt=Eu(T,z,V,W,F);Et.setMaterial(W,ft);let vt=V.index,Gt=1;if(W.wireframe===!0){if(vt=w.getWireframeAttribute(V),vt===void 0)return;Gt=2}const Wt=V.drawRange,zt=V.attributes.position;let ae=Wt.start*Gt,Me=(Wt.start+Wt.count)*Gt;at!==null&&(ae=Math.max(ae,at.start*Gt),Me=Math.min(Me,(at.start+at.count)*Gt)),vt!==null?(ae=Math.max(ae,0),Me=Math.min(Me,vt.count)):zt!=null&&(ae=Math.max(ae,0),Me=Math.min(Me,zt.count));const ze=Me-ae;if(ze<0||ze===1/0)return;dt.setup(F,W,wt,V,vt);let Ae,we=pt;if(vt!==null&&(Ae=L.get(vt),we=Ht,we.setIndex(Ae)),F.isMesh)W.wireframe===!0?(Et.setLineWidth(W.wireframeLinewidth*Je()),we.setMode(D.LINES)):we.setMode(D.TRIANGLES);else if(F.isLine){let Ft=W.linewidth;Ft===void 0&&(Ft=1),Et.setLineWidth(Ft*Je()),F.isLineSegments?we.setMode(D.LINES):F.isLineLoop?we.setMode(D.LINE_LOOP):we.setMode(D.LINE_STRIP)}else F.isPoints?we.setMode(D.POINTS):F.isSprite&&we.setMode(D.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))we.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Ft=F._multiDrawStarts,Ie=F._multiDrawCounts,ue=F._multiDrawCount,pi=vt?L.get(vt).bytesPerElement:1,Yn=At.get(W).currentProgram.getUniforms();for(let mi=0;mi<ue;mi++)Yn.setValue(D,"_gl_DrawID",mi),we.render(Ft[mi]/pi,Ie[mi])}else if(F.isInstancedMesh)we.renderInstances(ae,ze,F.count);else if(V.isInstancedBufferGeometry){const Ft=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ie=Math.min(V.instanceCount,Ft);we.renderInstances(ae,ze,Ie)}else we.render(ae,ze)};function Ee(T,z,V){T.transparent===!0&&T.side===He&&T.forceSinglePass===!1?(T.side=hi,T.needsUpdate=!0,ra(T,z,V),T.side=vn,T.needsUpdate=!0,ra(T,z,V),T.side=He):ra(T,z,V)}this.compile=function(T,z,V=null){V===null&&(V=T),m=Dt.get(V),m.init(z),v.push(m),V.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),T!==V&&T.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();const W=new Set;return T.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const at=F.material;if(at)if(Array.isArray(at))for(let ft=0;ft<at.length;ft++){const wt=at[ft];Ee(wt,V,F),W.add(wt)}else Ee(at,V,F),W.add(at)}),m=v.pop(),W},this.compileAsync=function(T,z,V=null){const W=this.compile(T,z,V);return new Promise(F=>{function at(){if(W.forEach(function(ft){At.get(ft).currentProgram.isReady()&&W.delete(ft)}),W.size===0){F(T);return}setTimeout(at,10)}Kt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let xe=null;function Yi(T){xe&&xe(T)}function Fi(){Sn.stop()}function Bl(){Sn.start()}const Sn=new su;Sn.setAnimationLoop(Yi),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(T){xe=T,ot.setAnimationLoop(T),T===null?Sn.stop():Sn.start()},ot.addEventListener("sessionstart",Fi),ot.addEventListener("sessionend",Bl),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(z),z=ot.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,z,C),m=Dt.get(T,v.length),m.init(z),v.push(m),nt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Ce.setFromProjectionMatrix(nt,Hi,z.reversedDepth),tt=this.localClippingEnabled,ge=lt.init(this.clippingPlanes,tt),p=j.get(T,M.length),p.init(),M.push(p),ot.enabled===!0&&ot.isPresenting===!0){const at=_.xr.getDepthSensingMesh();at!==null&&pr(at,z,-1/0,_.sortObjects)}pr(T,z,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(ct,mt),le=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,le&&Ct.addToRenderList(p,T),this.info.render.frame++,ge===!0&&lt.beginShadows();const V=m.state.shadowsArray;Rt.render(V,T,z),ge===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=p.opaque,F=p.transmissive;if(m.setupLights(),z.isArrayCamera){const at=z.cameras;if(F.length>0)for(let ft=0,wt=at.length;ft<wt;ft++){const vt=at[ft];Hl(W,F,T,vt)}le&&Ct.render(T);for(let ft=0,wt=at.length;ft<wt;ft++){const vt=at[ft];Gl(p,T,vt,vt.viewport)}}else F.length>0&&Hl(W,F,T,z),le&&Ct.render(T),Gl(p,T,z);C!==null&&R===0&&(Jt.updateMultisampleRenderTarget(C),Jt.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(_,T,z),dt.resetDefaultState(),b=-1,y=null,v.pop(),v.length>0?(m=v[v.length-1],ge===!0&&lt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function pr(T,z,V,W){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Ce.intersectsSprite(T)){W&&Yt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(nt);const ft=O.update(T),wt=T.material;wt.visible&&p.push(T,ft,wt,V,Yt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Ce.intersectsObject(T))){const ft=O.update(T),wt=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Yt.copy(T.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Yt.copy(ft.boundingSphere.center)),Yt.applyMatrix4(T.matrixWorld).applyMatrix4(nt)),Array.isArray(wt)){const vt=ft.groups;for(let Gt=0,Wt=vt.length;Gt<Wt;Gt++){const zt=vt[Gt],ae=wt[zt.materialIndex];ae&&ae.visible&&p.push(T,ft,ae,V,Yt.z,zt)}}else wt.visible&&p.push(T,ft,wt,V,Yt.z,null)}}const at=T.children;for(let ft=0,wt=at.length;ft<wt;ft++)pr(at[ft],z,V,W)}function Gl(T,z,V,W){const F=T.opaque,at=T.transmissive,ft=T.transparent;m.setupLightsView(V),ge===!0&&lt.setGlobalState(_.clippingPlanes,V),W&&Et.viewport(P.copy(W)),F.length>0&&aa(F,z,V),at.length>0&&aa(at,z,V),ft.length>0&&aa(ft,z,V),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Hl(T,z,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[W.id]===void 0&&(m.state.transmissionRenderTarget[W.id]=new Ri(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?Wi:Xi,minFilter:kn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const at=m.state.transmissionRenderTarget[W.id],ft=W.viewport||P;at.setSize(ft.z*_.transmissionResolutionScale,ft.w*_.transmissionResolutionScale);const wt=_.getRenderTarget(),vt=_.getActiveCubeFace(),Gt=_.getActiveMipmapLevel();_.setRenderTarget(at),_.getClearColor(H),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),le&&Ct.render(V);const Wt=_.toneMapping;_.toneMapping=xn;const zt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),ge===!0&&lt.setGlobalState(_.clippingPlanes,W),aa(T,V,W),Jt.updateMultisampleRenderTarget(at),Jt.updateRenderTargetMipmap(at),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Me=0,ze=z.length;Me<ze;Me++){const Ae=z[Me],we=Ae.object,Ft=Ae.geometry,Ie=Ae.material,ue=Ae.group;if(Ie.side===He&&we.layers.test(W.layers)){const pi=Ie.side;Ie.side=hi,Ie.needsUpdate=!0,Vl(we,V,W,Ft,Ie,ue),Ie.side=pi,Ie.needsUpdate=!0,ae=!0}}ae===!0&&(Jt.updateMultisampleRenderTarget(at),Jt.updateRenderTargetMipmap(at))}_.setRenderTarget(wt,vt,Gt),_.setClearColor(H,G),zt!==void 0&&(W.viewport=zt),_.toneMapping=Wt}function aa(T,z,V){const W=z.isScene===!0?z.overrideMaterial:null;for(let F=0,at=T.length;F<at;F++){const ft=T[F],wt=ft.object,vt=ft.geometry,Gt=ft.group;let Wt=ft.material;Wt.allowOverride===!0&&W!==null&&(Wt=W),wt.layers.test(V.layers)&&Vl(wt,z,V,vt,Wt,Gt)}}function Vl(T,z,V,W,F,at){T.onBeforeRender(_,z,V,W,F,at),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),F.onBeforeRender(_,z,V,W,T,at),F.transparent===!0&&F.side===He&&F.forceSinglePass===!1?(F.side=hi,F.needsUpdate=!0,_.renderBufferDirect(V,z,W,F,T,at),F.side=vn,F.needsUpdate=!0,_.renderBufferDirect(V,z,W,F,T,at),F.side=He):_.renderBufferDirect(V,z,W,F,T,at),T.onAfterRender(_,z,V,W,F,at)}function ra(T,z,V){z.isScene!==!0&&(z=It);const W=At.get(T),F=m.state.lights,at=m.state.shadowsArray,ft=F.state.version,wt=Q.getParameters(T,F.state,at,z,V),vt=Q.getProgramCacheKey(wt);let Gt=W.programs;W.environment=T.isMeshStandardMaterial?z.environment:null,W.fog=z.fog,W.envMap=(T.isMeshStandardMaterial?Be:qe).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Gt===void 0&&(T.addEventListener("dispose",et),Gt=new Map,W.programs=Gt);let Wt=Gt.get(vt);if(Wt!==void 0){if(W.currentProgram===Wt&&W.lightsStateVersion===ft)return Xl(T,wt),Wt}else wt.uniforms=Q.getUniforms(T),T.onBeforeCompile(wt,_),Wt=Q.acquireProgram(wt,vt),Gt.set(vt,Wt),W.uniforms=wt.uniforms;const zt=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(zt.clippingPlanes=lt.uniform),Xl(T,wt),W.needsLights=Ru(T),W.lightsStateVersion=ft,W.needsLights&&(zt.ambientLightColor.value=F.state.ambient,zt.lightProbe.value=F.state.probe,zt.directionalLights.value=F.state.directional,zt.directionalLightShadows.value=F.state.directionalShadow,zt.spotLights.value=F.state.spot,zt.spotLightShadows.value=F.state.spotShadow,zt.rectAreaLights.value=F.state.rectArea,zt.ltc_1.value=F.state.rectAreaLTC1,zt.ltc_2.value=F.state.rectAreaLTC2,zt.pointLights.value=F.state.point,zt.pointLightShadows.value=F.state.pointShadow,zt.hemisphereLights.value=F.state.hemi,zt.directionalShadowMap.value=F.state.directionalShadowMap,zt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,zt.spotShadowMap.value=F.state.spotShadowMap,zt.spotLightMatrix.value=F.state.spotLightMatrix,zt.spotLightMap.value=F.state.spotLightMap,zt.pointShadowMap.value=F.state.pointShadowMap,zt.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=Wt,W.uniformsList=null,Wt}function Wl(T){if(T.uniformsList===null){const z=T.currentProgram.getUniforms();T.uniformsList=qa.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Xl(T,z){const V=At.get(T);V.outputColorSpace=z.outputColorSpace,V.batching=z.batching,V.batchingColor=z.batchingColor,V.instancing=z.instancing,V.instancingColor=z.instancingColor,V.instancingMorph=z.instancingMorph,V.skinning=z.skinning,V.morphTargets=z.morphTargets,V.morphNormals=z.morphNormals,V.morphColors=z.morphColors,V.morphTargetsCount=z.morphTargetsCount,V.numClippingPlanes=z.numClippingPlanes,V.numIntersection=z.numClipIntersection,V.vertexAlphas=z.vertexAlphas,V.vertexTangents=z.vertexTangents,V.toneMapping=z.toneMapping}function Eu(T,z,V,W,F){z.isScene!==!0&&(z=It),Jt.resetTextureUnits();const at=z.fog,ft=W.isMeshStandardMaterial?z.environment:null,wt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ss,vt=(W.isMeshStandardMaterial?Be:qe).get(W.envMap||ft),Gt=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Wt=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),zt=!!V.morphAttributes.position,ae=!!V.morphAttributes.normal,Me=!!V.morphAttributes.color;let ze=xn;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ze=_.toneMapping);const Ae=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,we=Ae!==void 0?Ae.length:0,Ft=At.get(W),Ie=m.state.lights;if(ge===!0&&(tt===!0||T!==y)){const ai=T===y&&W.id===b;lt.setState(W,T,ai)}let ue=!1;W.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Ie.state.version||Ft.outputColorSpace!==wt||F.isBatchedMesh&&Ft.batching===!1||!F.isBatchedMesh&&Ft.batching===!0||F.isBatchedMesh&&Ft.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ft.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ft.instancing===!1||!F.isInstancedMesh&&Ft.instancing===!0||F.isSkinnedMesh&&Ft.skinning===!1||!F.isSkinnedMesh&&Ft.skinning===!0||F.isInstancedMesh&&Ft.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ft.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ft.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ft.instancingMorph===!1&&F.morphTexture!==null||Ft.envMap!==vt||W.fog===!0&&Ft.fog!==at||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==lt.numPlanes||Ft.numIntersection!==lt.numIntersection)||Ft.vertexAlphas!==Gt||Ft.vertexTangents!==Wt||Ft.morphTargets!==zt||Ft.morphNormals!==ae||Ft.morphColors!==Me||Ft.toneMapping!==ze||Ft.morphTargetsCount!==we)&&(ue=!0):(ue=!0,Ft.__version=W.version);let pi=Ft.currentProgram;ue===!0&&(pi=ra(W,z,F));let Yn=!1,mi=!1,Cs=!1;const Ue=pi.getUniforms(),yi=Ft.uniforms;if(Et.useProgram(pi.program)&&(Yn=!0,mi=!0,Cs=!0),W.id!==b&&(b=W.id,mi=!0),Yn||y!==T){Et.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ue.setValue(D,"projectionMatrix",T.projectionMatrix),Ue.setValue(D,"viewMatrix",T.matrixWorldInverse);const di=Ue.map.cameraPosition;di!==void 0&&di.setValue(D,St.setFromMatrixPosition(T.matrixWorld)),Vt.logarithmicDepthBuffer&&Ue.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ue.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,mi=!0,Cs=!0)}if(F.isSkinnedMesh){Ue.setOptional(D,F,"bindMatrix"),Ue.setOptional(D,F,"bindMatrixInverse");const ai=F.skeleton;ai&&(ai.boneTexture===null&&ai.computeBoneTexture(),Ue.setValue(D,"boneTexture",ai.boneTexture,Jt))}F.isBatchedMesh&&(Ue.setOptional(D,F,"batchingTexture"),Ue.setValue(D,"batchingTexture",F._matricesTexture,Jt),Ue.setOptional(D,F,"batchingIdTexture"),Ue.setValue(D,"batchingIdTexture",F._indirectTexture,Jt),Ue.setOptional(D,F,"batchingColorTexture"),F._colorsTexture!==null&&Ue.setValue(D,"batchingColorTexture",F._colorsTexture,Jt));const Si=V.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&rt.update(F,V,pi),(mi||Ft.receiveShadow!==F.receiveShadow)&&(Ft.receiveShadow=F.receiveShadow,Ue.setValue(D,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(yi.envMap.value=vt,yi.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&z.environment!==null&&(yi.envMapIntensity.value=z.environmentIntensity),mi&&(Ue.setValue(D,"toneMappingExposure",_.toneMappingExposure),Ft.needsLights&&Au(yi,Cs),at&&W.fog===!0&&it.refreshFogUniforms(yi,at),it.refreshMaterialUniforms(yi,W,Y,J,m.state.transmissionRenderTarget[T.id]),qa.upload(D,Wl(Ft),yi,Jt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(qa.upload(D,Wl(Ft),yi,Jt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ue.setValue(D,"center",F.center),Ue.setValue(D,"modelViewMatrix",F.modelViewMatrix),Ue.setValue(D,"normalMatrix",F.normalMatrix),Ue.setValue(D,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const ai=W.uniformsGroups;for(let di=0,mr=ai.length;di<mr;di++){const wn=ai[di];Zt.update(wn,pi),Zt.bind(wn,pi)}}return pi}function Au(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function Ru(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,z,V){const W=At.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),At.get(T.texture).__webglTexture=z,At.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:V,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){const V=At.get(T);V.__webglFramebuffer=z,V.__useDefaultFramebuffer=z===void 0};const Cu=D.createFramebuffer();this.setRenderTarget=function(T,z=0,V=0){C=T,E=z,R=V;let W=!0,F=null,at=!1,ft=!1;if(T){const vt=At.get(T);if(vt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(vt.__webglFramebuffer===void 0)Jt.setupRenderTarget(T);else if(vt.__hasExternalTextures)Jt.rebindTextures(T,At.get(T.texture).__webglTexture,At.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const zt=T.depthTexture;if(vt.__boundDepthTexture!==zt){if(zt!==null&&At.has(zt)&&(T.width!==zt.image.width||T.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(T)}}const Gt=T.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(ft=!0);const Wt=At.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Wt[z])?F=Wt[z][V]:F=Wt[z],at=!0):T.samples>0&&Jt.useMultisampledRTT(T)===!1?F=At.get(T).__webglMultisampledFramebuffer:Array.isArray(Wt)?F=Wt[V]:F=Wt,P.copy(T.viewport),I.copy(T.scissor),N=T.scissorTest}else P.copy(Nt).multiplyScalar(Y).floor(),I.copy(ie).multiplyScalar(Y).floor(),N=Te;if(V!==0&&(F=Cu),Et.bindFramebuffer(D.FRAMEBUFFER,F)&&W&&Et.drawBuffers(T,F),Et.viewport(P),Et.scissor(I),Et.setScissorTest(N),at){const vt=At.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,vt.__webglTexture,V)}else if(ft){const vt=z;for(let Gt=0;Gt<T.textures.length;Gt++){const Wt=At.get(T.textures[Gt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Gt,Wt.__webglTexture,V,vt)}}else if(T!==null&&V!==0){const vt=At.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vt.__webglTexture,V)}b=-1},this.readRenderTargetPixels=function(T,z,V,W,F,at,ft,wt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=At.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ft!==void 0&&(vt=vt[ft]),vt){Et.bindFramebuffer(D.FRAMEBUFFER,vt);try{const Gt=T.textures[wt],Wt=Gt.format,zt=Gt.type;if(!Vt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-W&&V>=0&&V<=T.height-F&&(T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+wt),D.readPixels(z,V,W,F,Lt.convert(Wt),Lt.convert(zt),at))}finally{const Gt=C!==null?At.get(C).__webglFramebuffer:null;Et.bindFramebuffer(D.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(T,z,V,W,F,at,ft,wt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=At.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ft!==void 0&&(vt=vt[ft]),vt)if(z>=0&&z<=T.width-W&&V>=0&&V<=T.height-F){Et.bindFramebuffer(D.FRAMEBUFFER,vt);const Gt=T.textures[wt],Wt=Gt.format,zt=Gt.type;if(!Vt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ae=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ae),D.bufferData(D.PIXEL_PACK_BUFFER,at.byteLength,D.STREAM_READ),T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+wt),D.readPixels(z,V,W,F,Lt.convert(Wt),Lt.convert(zt),0);const Me=C!==null?At.get(C).__webglFramebuffer:null;Et.bindFramebuffer(D.FRAMEBUFFER,Me);const ze=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await fd(D,ze,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ae),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,at),D.deleteBuffer(ae),D.deleteSync(ze),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,V=0){const W=Math.pow(2,-V),F=Math.floor(T.image.width*W),at=Math.floor(T.image.height*W),ft=z!==null?z.x:0,wt=z!==null?z.y:0;Jt.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,ft,wt,F,at),Et.unbindTexture()};const Lu=D.createFramebuffer(),Pu=D.createFramebuffer();this.copyTextureToTexture=function(T,z,V=null,W=null,F=0,at=null){at===null&&(F!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=F,F=0):at=0);let ft,wt,vt,Gt,Wt,zt,ae,Me,ze;const Ae=T.isCompressedTexture?T.mipmaps[at]:T.image;if(V!==null)ft=V.max.x-V.min.x,wt=V.max.y-V.min.y,vt=V.isBox3?V.max.z-V.min.z:1,Gt=V.min.x,Wt=V.min.y,zt=V.isBox3?V.min.z:0;else{const Si=Math.pow(2,-F);ft=Math.floor(Ae.width*Si),wt=Math.floor(Ae.height*Si),T.isDataArrayTexture?vt=Ae.depth:T.isData3DTexture?vt=Math.floor(Ae.depth*Si):vt=1,Gt=0,Wt=0,zt=0}W!==null?(ae=W.x,Me=W.y,ze=W.z):(ae=0,Me=0,ze=0);const we=Lt.convert(z.format),Ft=Lt.convert(z.type);let Ie;z.isData3DTexture?(Jt.setTexture3D(z,0),Ie=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Jt.setTexture2DArray(z,0),Ie=D.TEXTURE_2D_ARRAY):(Jt.setTexture2D(z,0),Ie=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);const ue=D.getParameter(D.UNPACK_ROW_LENGTH),pi=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Yn=D.getParameter(D.UNPACK_SKIP_PIXELS),mi=D.getParameter(D.UNPACK_SKIP_ROWS),Cs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ae.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ae.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Gt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Wt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zt);const Ue=T.isDataArrayTexture||T.isData3DTexture,yi=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){const Si=At.get(T),ai=At.get(z),di=At.get(Si.__renderTarget),mr=At.get(ai.__renderTarget);Et.bindFramebuffer(D.READ_FRAMEBUFFER,di.__webglFramebuffer),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,mr.__webglFramebuffer);for(let wn=0;wn<vt;wn++)Ue&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,At.get(T).__webglTexture,F,zt+wn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,At.get(z).__webglTexture,at,ze+wn)),D.blitFramebuffer(Gt,Wt,ft,wt,ae,Me,ft,wt,D.DEPTH_BUFFER_BIT,D.NEAREST);Et.bindFramebuffer(D.READ_FRAMEBUFFER,null),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(F!==0||T.isRenderTargetTexture||At.has(T)){const Si=At.get(T),ai=At.get(z);Et.bindFramebuffer(D.READ_FRAMEBUFFER,Lu),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,Pu);for(let di=0;di<vt;di++)Ue?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Si.__webglTexture,F,zt+di):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Si.__webglTexture,F),yi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ai.__webglTexture,at,ze+di):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ai.__webglTexture,at),F!==0?D.blitFramebuffer(Gt,Wt,ft,wt,ae,Me,ft,wt,D.COLOR_BUFFER_BIT,D.NEAREST):yi?D.copyTexSubImage3D(Ie,at,ae,Me,ze+di,Gt,Wt,ft,wt):D.copyTexSubImage2D(Ie,at,ae,Me,Gt,Wt,ft,wt);Et.bindFramebuffer(D.READ_FRAMEBUFFER,null),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else yi?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Ie,at,ae,Me,ze,ft,wt,vt,we,Ft,Ae.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(Ie,at,ae,Me,ze,ft,wt,vt,we,Ae.data):D.texSubImage3D(Ie,at,ae,Me,ze,ft,wt,vt,we,Ft,Ae):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,at,ae,Me,ft,wt,we,Ft,Ae.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,at,ae,Me,Ae.width,Ae.height,we,Ae.data):D.texSubImage2D(D.TEXTURE_2D,at,ae,Me,ft,wt,we,Ft,Ae);D.pixelStorei(D.UNPACK_ROW_LENGTH,ue),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,pi),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Yn),D.pixelStorei(D.UNPACK_SKIP_ROWS,mi),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Cs),at===0&&z.generateMipmaps&&D.generateMipmap(Ie),Et.unbindTexture()},this.initRenderTarget=function(T){At.get(T).__webglFramebuffer===void 0&&Jt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Jt.setTextureCube(T,0):T.isData3DTexture?Jt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Jt.setTexture2DArray(T,0):Jt.setTexture2D(T,0),Et.unbindTexture()},this.resetState=function(){E=0,R=0,C=null,Et.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}const Ka={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Rs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Gg=new Cl(-1,1,1,-1,0,1);class Hg extends De{constructor(){super(),this.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new he([0,2,0,0,2,0],2))}}const Vg=new Hg;class Pl{constructor(t){this._mesh=new oe(Vg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Gg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Wg extends Rs{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ne?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Qs.clone(t.uniforms),this.material=new Ne({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Pl(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class sh extends Rs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class Xg extends Rs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Yg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new Pt);this._width=i.width,this._height=i.height,e=new Ri(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Wi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Wg(Ka),this.copyPass.material.blending=sn,this.clock=new ef}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,s=this.passes.length;n<s;n++){const r=this.passes[n];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}sh!==void 0&&(r instanceof sh?i=!0:r instanceof Xg&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Pt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class qg extends Rs{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new K}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=n}}const Kg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new K(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class bs extends Rs{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new Pt(t.x,t.y):new Pt(256,256),this.clearColor=new K(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Ri(s,r,{type:Wi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new Ri(s,r,{type:Wi});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new Ri(s,r,{type:Wi});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),r=Math.round(r/2)}const o=Kg;this.highPassUniforms=Qs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ne({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Pt(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Qs.clone(Ka.uniforms),this.blendMaterial=new Ne({uniforms:this.copyUniforms,vertexShader:Ka.vertexShader,fragmentShader:Ka.fragmentShader,blending:je,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new K,this._oldClearAlpha=1,this._basic=new rn,this._fsQuad=new Pl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new Pt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=bs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=bs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Ne({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Pt(.5,.5)},direction:{value:new Pt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new Ne({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}bs.BlurDirectionX=new Pt(1,0);bs.BlurDirectionY=new Pt(0,1);const Fa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Zg extends Rs{constructor(){super(),this.uniforms=Qs.clone(Fa.uniforms),this.material=new Kd({name:Fa.name,uniforms:this.uniforms,vertexShader:Fa.vertexShader,fragmentShader:Fa.fragmentShader}),this._fsQuad=new Pl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===ve&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Lh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ph?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Dh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===dl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Uh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Nh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ih&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const cu=Math.sqrt(3),jg=.5*(cu-1),Gs=(3-cu)/6,ah=a=>Math.floor(a)|0,rh=new Float64Array([1,1,-1,1,1,-1,-1,-1,1,0,-1,0,1,0,-1,0,0,1,0,-1,0,1,0,-1]);function $g(a=Math.random){const t=Jg(a),e=new Float64Array(t).map(n=>rh[n%12*2]),i=new Float64Array(t).map(n=>rh[n%12*2+1]);return function(s,r){let o=0,l=0,c=0;const u=(s+r)*jg,h=ah(s+u),f=ah(r+u),d=(h+f)*Gs,g=h-d,x=f-d,p=s-g,m=r-x;let M,v;p>m?(M=1,v=0):(M=0,v=1);const _=p-M+Gs,S=m-v+Gs,E=p-1+2*Gs,R=m-1+2*Gs,C=h&255,b=f&255;let y=.5-p*p-m*m;if(y>=0){const N=C+t[b],H=e[N],G=i[N];y*=y,o=y*y*(H*p+G*m)}let P=.5-_*_-S*S;if(P>=0){const N=C+M+t[b+v],H=e[N],G=i[N];P*=P,l=P*P*(H*_+G*S)}let I=.5-E*E-R*R;if(I>=0){const N=C+1+t[b+1],H=e[N],G=i[N];I*=I,c=I*I*(H*E+G*R)}return 70*(o+l+c)}}function Jg(a){const e=new Uint8Array(512);for(let i=0;i<512/2;i++)e[i]=i;for(let i=0;i<512/2-1;i++){const n=i+~~(a()*(256-i)),s=e[i];e[i]=e[n],e[n]=s}for(let i=256;i<512;i++)e[i]=e[i-256];return e}function Qg(a,t=!1){const e=a[0].index!==null,i=new Set(Object.keys(a[0].attributes)),n=new Set(Object.keys(a[0].morphAttributes)),s={},r={},o=a[0].morphTargetsRelative,l=new De;let c=0;for(let u=0;u<a.length;++u){const h=a[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0;const h=[];for(let f=0;f<a.length;++f){const d=a[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=a[f].attributes.position.count}l.setIndex(h)}for(const u in s){const h=oh(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in r){const h=r[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let x=0;x<r[u].length;++x)d.push(r[u][x][f]);const g=oh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function oh(a){let t,e,i,n=-1,s=0;for(let c=0;c<a.length;++c){const u=a[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=u.gpuType),n!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const r=new t(s),o=new be(r,e,i);let l=0;for(let c=0;c<a.length;++c){const u=a[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<e;g++){const x=u.getComponent(f,g);o.setComponent(f+h,g,x)}}else r.set(u.array,l);l+=u.count*e}return n!==void 0&&(o.gpuType=n),o}const Mt=Math.PI*2,ne=(a,t,e)=>Math.max(t,Math.min(e,a)),jt=a=>ne(a,0,1),kt=(a,t,e)=>a+(t-a)*e,Ge=(a,t,e)=>{const i=jt((e-a)/(t-a));return i*i*(3-2*i)},t1=a=>a*a*a*(a*(a*6-15)+10),xs=a=>1-Math.pow(1-jt(a),3),hu=a=>{const t=jt(a);return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2},Ze=(a,t,e,i)=>kt(a,t,1-Math.exp(-e*i)),vi=(a,t,e,i)=>{const n=Math.atan2(Math.sin(t-a),Math.cos(t-a));return a+n*(1-Math.exp(-e*i))};class ei{s;constructor(t){if(typeof t=="string"){let e=2166136261;for(let i=0;i<t.length;i++)e^=t.charCodeAt(i),e=Math.imul(e,16777619);t=e>>>0}this.s=t>>>0}next(){let t=this.s+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+this.next()*(e-t)}int(t,e){return Math.floor(this.range(t,e+1))}chance(t){return this.next()<t}pick(t){return t[Math.floor(this.next()*t.length)]}sign(){return this.next()<.5?-1:1}}function e1(a,t,e){if(t<=a[0].t)return a[0][e]??0;const i=a[a.length-1];if(t>=i.t)return i[e]??0;for(let n=0;n<a.length-1;n++){const s=a[n],r=a[n+1];if(t>=s.t&&t<=r.t){const o=(t-s.t)/Math.max(1e-4,r.t-s.t),l=o*o*(3-2*o);return kt(s[e]??0,r[e]??0,l)}}return i[e]??0}function Hs(a){const t=Math.max(0,Math.floor(a));return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}const B={GRASS_TOP:0,GRASS_SIDE:1,DIRT:2,STONE:3,SNOW:4,SNOW_SIDE:5,AUTUMN_TOP:6,AUTUMN_SIDE:7,SAND:8,GRAVEL:9,PATH:10,MUD:11,ARENA:12,MOSS:13,BASALT:14,RIVERBED:15,LOG_SIDE:16,LOG_TOP:17,LEAF_GREEN:18,LEAF_RED:19,LEAF_GOLD:20,LEAF_PINE:21,LEAF_PINE_SNOW:22,PLANKS:23,BRICK:24,BLANK:25,CLOTH:26,ROOF:27,BONE:28,BARK_ANCIENT:29,LEAF_ANCIENT:30,RUNE:31,GRASS_BLADE:32,REED:33,FLOWER_GOLD:34,FLOWER_CYAN:35,FLOWER_RED:36,VINE:37,EMBER_BASALT:38,BANNER:39,GOLD:40,STONE_DARK:41,LEAF_AUTUMN_DARK:42},de=(a,t,e,i)=>({top:a,side:t,bottom:e,material:"atlas",tint:i}),to={grass:de(B.GRASS_TOP,B.GRASS_SIDE,B.DIRT),dirt:de(B.DIRT,B.DIRT,B.DIRT),stone:de(B.STONE,B.STONE,B.STONE),stone_dark:de(B.STONE_DARK,B.STONE_DARK,B.STONE_DARK),snow:de(B.SNOW,B.SNOW_SIDE,B.STONE),sand:de(B.SAND,B.SAND,B.SAND),path:de(B.PATH,B.DIRT,B.DIRT),gravel:de(B.GRAVEL,B.GRAVEL,B.GRAVEL),mud:de(B.MUD,B.MUD,B.MUD),riverbed:de(B.RIVERBED,B.RIVERBED,B.RIVERBED),autumn:de(B.AUTUMN_TOP,B.AUTUMN_SIDE,B.DIRT),arena:de(B.ARENA,B.BRICK,B.STONE),brick:de(B.BRICK,B.BRICK,B.BRICK),moss:de(B.MOSS,B.STONE,B.STONE),basalt:de(B.BASALT,B.BASALT,B.BASALT),ember:de(B.EMBER_BASALT,B.BASALT,B.BASALT),rune:de(B.RUNE,B.BRICK,B.STONE),log:de(B.LOG_TOP,B.LOG_SIDE,B.LOG_TOP),ancient_log:de(B.LOG_TOP,B.BARK_ANCIENT,B.LOG_TOP),leaf_green:de(B.LEAF_GREEN,B.LEAF_GREEN,B.LEAF_GREEN),leaf_red:de(B.LEAF_RED,B.LEAF_RED,B.LEAF_RED),leaf_gold:de(B.LEAF_GOLD,B.LEAF_GOLD,B.LEAF_GOLD),leaf_dark_red:de(B.LEAF_AUTUMN_DARK,B.LEAF_AUTUMN_DARK,B.LEAF_AUTUMN_DARK),pine:de(B.LEAF_PINE,B.LEAF_PINE,B.LEAF_PINE),pine_snow:de(B.LEAF_PINE_SNOW,B.LEAF_PINE_SNOW,B.LEAF_PINE_SNOW),ancient_leaf:de(B.LEAF_ANCIENT,B.LEAF_ANCIENT,B.LEAF_ANCIENT),planks:de(B.PLANKS,B.PLANKS,B.PLANKS),cloth:de(B.CLOTH,B.CLOTH,B.CLOTH),roof:de(B.ROOF,B.ROOF,B.ROOF),banner:de(B.BANNER,B.BANNER,B.BANNER),bone:de(B.BONE,B.BONE,B.BONE),gold:de(B.GOLD,B.GOLD,B.GOLD),cyan_crystal:{top:0,side:0,bottom:0,material:"cyanCrystal",shadow:!1},ember_crystal:{top:0,side:0,bottom:0,material:"emberCrystal",shadow:!1},lantern:{top:0,side:0,bottom:0,material:"lantern",shadow:!1}};class i1{d;rng;constructor(t){this.d=new Uint8ClampedArray(256*4),this.rng=new ei(t)}set(t,e,i,n=0,s=255){if(t<0||e<0||t>=16||e>=16)return;const r=typeof i=="string"?n1(i):i,o=n?Math.round(this.rng.range(-n,n)):0,l=(e*16+t)*4;this.d[l]=Math.max(0,Math.min(255,r[0]+o)),this.d[l+1]=Math.max(0,Math.min(255,r[1]+o)),this.d[l+2]=Math.max(0,Math.min(255,r[2]+o)),this.d[l+3]=s}fill(t,e,i=5){for(let n=0;n<16;n++)for(let s=0;s<16;s++){let r;if(e){let o=this.rng.next(),l=0;for(;l<t.length-1&&o>e[l];)o-=e[l],l++;r=t[l]}else r=this.rng.pick(t);this.set(s,n,r,i)}}rect(t,e,i,n,s,r=4,o=255){for(let l=e;l<e+n;l++)for(let c=t;c<t+i;c++)this.set(c,l,s,r,o)}speckle(t,e,i=6){for(let n=0;n<e;n++)this.set(this.rng.int(0,15),this.rng.int(0,15),t,i)}clear(){this.d.fill(0)}}const _e={grass:["#628f3e","#6f9d46","#558236","#7ba34d","#4c7734"],dirt:["#6e4c34","#7c583b","#60432f","#8a6544","#54392a"],stone:["#7a807d","#878d89","#6d7472","#929894","#5d6564"],snow:["#eef3f0","#dce7e6","#cbdadb","#f7faf5"],autumn:["#a95a2b","#bf6d30","#914524","#cf8640","#7d3a24"],sand:["#ccb67e","#dcc58d","#bba36e","#a78f60"],gravel:["#8b8c83","#777e77","#9c9788","#666d69","#b1a891"],path:["#89765a","#9a8665","#786a55","#a48d68","#665b4b"],mud:["#4d3b2c","#5c4633","#3e3027","#6a523b"],riverbed:["#506c65","#5d7c70","#435f5b","#6b8677","#3b5552"],arena:["#5f6361","#6f716b","#525a59","#7e7c70","#474f52"],brick:["#777d7a","#888b82","#626b6b","#95968a"],basalt:["#2b2e35","#353942","#20242b","#41444d"],ember:["#2d2a2f","#393238","#221f26"],bark:["#5b3d29","#6e4b31","#493120","#80603e","#3f2b1d"],planks:["#96714b","#a47d53","#84613f","#b18a5d","#755538"],cloth:["#8a2f25","#9e3a2c","#74251f","#b24b35"],roof:["#7a2923","#92392c","#64211f","#a74b36"],arenaDark:["#4a5156","#565d61","#3e464c","#636867"],gold:["#c49a52","#dbb56b","#a47d3d","#f0cf83"],bone:["#cbc2a8","#dfd7bc","#b1a78d","#eee6cf"]};function n1(a){const t=a.replace("#","");return[parseInt(t.slice(0,2),16),parseInt(t.slice(2,4),16),parseInt(t.slice(4,6),16)]}const Xt={};Xt[B.GRASS_TOP]=a=>{a.fill(_e.grass,[.3,.25,.2,.15,.1],5),a.speckle("#87ad56",18,5),a.speckle("#3d692d",15,4)};Xt[B.GRASS_SIDE]=a=>{a.fill(_e.dirt,[.35,.25,.2,.12,.08],5);const t=[3,4,2,4,3,4,2,3,4,3,5,3,4,2,4,3];for(let e=0;e<16;e++)for(let i=0;i<t[e];i++)a.set(e,i,a.rng.pick(_e.grass),5);a.speckle("#8a6544",12,5)};Xt[B.DIRT]=a=>{a.fill(_e.dirt,[.35,.25,.2,.12,.08],5),a.speckle("#92704e",14,5),a.speckle("#4f3627",12,4)};Xt[B.STONE]=a=>{a.fill(_e.stone,[.3,.25,.2,.15,.1],4);for(let t=2;t<8;t++)a.set(t,4+Math.floor(Math.sin(t*1.4)*1.5),"#4e5655",4);for(let t=5;t<12;t++)a.set(8,t,"#565f5e",4);a.speckle("#a3a8a1",7,4)};Xt[B.SNOW]=a=>{a.fill(_e.snow,[.45,.3,.15,.1],3),a.speckle("#bfd2d8",15,3),a.speckle("#ffffff",10,0)};Xt[B.SNOW_SIDE]=a=>{a.fill(_e.stone,[.4,.25,.2,.15],4);const t=[4,5,3,5,4,6,3,5,4,5,3,4,6,3,5,4];for(let e=0;e<16;e++)for(let i=0;i<t[e];i++)a.set(e,i,a.rng.pick(_e.snow),3)};Xt[B.AUTUMN_TOP]=a=>{a.fill(_e.autumn,[.3,.25,.2,.15,.1],5),a.speckle("#dca052",18,6),a.speckle("#6d3424",16,5)};Xt[B.AUTUMN_SIDE]=a=>{a.fill(_e.dirt,[.25,.2,.2,.2,.15],5);for(let t=0;t<16;t++){const e=2+Math.floor(a.rng.next()*4);for(let i=0;i<e;i++)a.set(t,i,a.rng.pick(_e.autumn),5)}a.speckle("#b98a50",8,4)};Xt[B.SAND]=a=>{a.fill(_e.sand,[.3,.25,.2,.1],5);for(let t=2;t<16;t+=4)for(let e=0;e<16;e++)(e+t)%5!==0&&a.set(e,t,"#b9a26d",3);a.speckle("#efdda8",10,2)};Xt[B.GRAVEL]=a=>{a.fill(_e.gravel,[.28,.24,.2,.15,.13],7);for(let t=0;t<12;t++)a.rect(a.rng.int(0,14),a.rng.int(0,14),2,1,a.rng.pick(["#b9b3a0","#6a716e","#96978a"]),4)};Xt[B.PATH]=a=>{a.fill(_e.path,[.3,.25,.2,.15,.1],5),a.speckle("#b7a37e",12,4),a.speckle("#5d5244",12,4),a.rect(2,11,3,1,"#b4a27d",5),a.rect(10,3,2,2,"#a89673",5)};Xt[B.MUD]=a=>{a.fill(_e.mud,[.35,.25,.2,.2],4);for(let t=1;t<16;t+=5)a.rect(t,5+t%3,3,1,"#2e2720",3);a.speckle("#7d6245",8,4)};Xt[B.ARENA]=a=>{a.fill(_e.arena,[.32,.25,.2,.15,.08],4),a.rect(0,0,16,1,"#3e4648",4),a.rect(0,0,1,16,"#3f484a",4),a.rect(8,1,1,15,"#464e4f",4),a.rect(1,8,14,1,"#474f50",4),a.rect(3,3,3,1,"#8b8879",4),a.speckle("#7e8a74",12,5)};Xt[B.MOSS]=a=>{a.fill(_e.stone,[.35,.25,.2,.1,.1],4);for(let t=0;t<70;t++){const e=a.rng.int(0,15),i=a.rng.int(0,15);(e+i>12||a.rng.chance(.5))&&a.set(e,i,a.rng.pick(["#597540","#6e8a4d","#486137","#849a59"]),5)}a.rect(0,0,16,1,"#68854a",4)};Xt[B.BASALT]=a=>{a.fill(_e.basalt,[.3,.25,.2,.15,.1],4);for(let t=0;t<16;t+=5)a.rect(t,0,1,16,"#1d2027",2);a.speckle("#565a65",10,4),a.speckle("#171a20",10,3)};Xt[B.EMBER_BASALT]=a=>{a.fill(_e.ember,[.35,.25,.25,.15],4);let t=3,e=0;for(let i=0;i<18;i++)a.set(t,e,i%3===0?"#ffd07a":"#ff6b22",0,255),a.rng.chance(.5)?t+=a.rng.sign():e++,t=Math.max(1,Math.min(14,t)),e=Math.min(15,e);a.speckle("#ff9b3d",5,4),a.speckle("#5c5355",10,3)};Xt[B.RIVERBED]=a=>{a.fill(_e.riverbed,[.28,.24,.2,.16,.12],5);for(let t=0;t<10;t++)a.rect(a.rng.int(0,14),a.rng.int(0,14),2,1,"#83948a",4);for(let t=0;t<6;t++)a.rect(a.rng.int(0,14),a.rng.int(0,14),2,1,"#334d4a",4)};Xt[B.LOG_SIDE]=a=>{a.fill(_e.bark,[.3,.25,.2,.15,.1],5);for(const t of[2,5,9,12,14])for(let e=0;e<16;e++)a.rng.chance(.75)&&a.set(t,e,"#3e2b1e",4);a.set(6,5,"#2e2017",0),a.set(7,5,"#2e2017",0),a.set(6,6,"#2e2017",0)};Xt[B.LOG_TOP]=a=>{a.fill(["#b08c60","#c19c6d","#9a7a52"],[.4,.2,.4],4);for(let t=0;t<16;t++)for(let e=0;e<16;e++){const i=Math.hypot(e-7.5,t-7.5);(Math.floor(i)%3===0||i>7)&&a.set(e,t,i>7.4?"#5c3f2b":"#8b6a47",4)}a.rect(7,7,2,2,"#6f5238",3)};function na(a,t,e=.08){return i=>{i.fill(a,void 0,7);for(let n=0;n<16;n++)for(let s=0;s<16;s++)i.rng.chance(e)?i.set(s,n,i.rng.pick(t),5):i.rng.chance(.08)&&i.set(s,n,"#fff1b8",12,70);i.speckle(t[0],10,5),i.speckle(a[0],10,8)}}Xt[B.LEAF_GREEN]=na(["#356331","#457a39","#2a502c","#588b43"],["#1d3c24","#23492b"]);Xt[B.LEAF_RED]=na(["#8c2e20","#ab3b25","#d05a2c","#b34524"],["#5d231d","#76251c"]);Xt[B.LEAF_GOLD]=na(["#b37b27","#d39b3e","#e3b753","#9a6522"],["#75501d","#8e5c20"],.1);Xt[B.LEAF_AUTUMN_DARK]=na(["#6b281f","#842f22","#a13d27","#57231c"],["#3e1b1a","#51201b"]);Xt[B.LEAF_PINE]=na(["#244b3a","#2d5b45","#1a3a31","#3b6c50"],["#112b28","#183a32"],.1);Xt[B.LEAF_PINE_SNOW]=a=>{Xt[B.LEAF_PINE](a);for(let t=0;t<65;t++){const e=a.rng.int(0,15),i=a.rng.int(0,15);a.rng.chance(.55)&&a.set(e,i,a.rng.pick(["#e9f0ec","#d3e1e0","#f7fbf6"]),3)}};Xt[B.LEAF_ANCIENT]=a=>{a.fill(["#2f7665","#398d75","#256355","#4ca088","#72b7a0"],void 0,6),a.speckle("#1c4a44",22,5),a.speckle("#9ad8c4",8,5)};Xt[B.BARK_ANCIENT]=a=>{a.fill(["#4e463b","#5e5545","#403a33","#716550"],[.3,.25,.25,.2],4);for(let t=1;t<16;t+=4)for(let e=0;e<16;e++)a.rng.chance(.6)&&a.set(t,e,"#38332c",3);for(let t=0;t<4;t++)a.set(a.rng.int(3,12),a.rng.int(2,13),"#69d0b4",0)};Xt[B.PLANKS]=a=>{a.fill(_e.planks,[.3,.25,.2,.15,.1],5);for(let t=0;t<16;t+=4){a.rect(0,t,16,1,"#5a412c",4);const e=t/4%2===0?4:11;a.rect(e,t,1,4,"#5f4630",4)}for(let t=1;t<16;t+=4)for(let e=0;e<16;e++)a.rng.chance(.3)&&a.set(e,t+a.rng.int(0,2),"#b79568",5)};Xt[B.BRICK]=a=>{a.fill(_e.brick,[.3,.25,.2,.15],4);for(let t=0;t<4;t++){a.rect(0,t*4,16,1,"#444c4d",3);const e=t%2===0?[0,8]:[4,12];for(const i of e)a.rect(i,t*4,1,4,"#454d4e",3);for(let i=0;i<2;i++)a.rect(a.rng.int(1,12),t*4+1+a.rng.int(0,1),2,1,"#a2a395",4)}a.speckle("#6c815b",12,5)};Xt[B.CLOTH]=a=>{a.fill(_e.cloth,[.3,.25,.2,.15,.1],5);for(let t=0;t<16;t+=4)a.rect(0,t,16,1,"#67211c",3);for(let t=0;t<16;t+=8)a.rect(t,0,1,16,"#6d231d",3);a.speckle("#d2a75e",4,4)};Xt[B.ROOF]=a=>{a.fill(_e.roof,[.3,.25,.2,.15,.1],5);for(let t=0;t<16;t+=5)a.rect(0,t,16,1,"#4c1b1a",3);for(let t=0;t<16;t+=5)a.rect(t,0,1,16,"#55201c",3);a.speckle("#c16346",9,4)};Xt[B.BANNER]=a=>{a.fill(_e.cloth,[.35,.25,.2,.1,.1],5),a.rect(0,0,16,2,"#c8a25c",4),a.rect(0,14,16,2,"#c8a25c",4);for(let t=5;t<11;t++)for(let e=5;e<11;e++)Math.abs(e-7.5)+Math.abs(t-7.5)<3.6&&a.set(e,t,"#d9b56c",5);a.rect(7,6,2,3,"#8a2f25",2)};Xt[B.GOLD]=a=>{a.fill(_e.gold,[.3,.25,.2,.1],5),a.rect(1,1,14,1,"#f2d58f",4),a.rect(1,1,1,14,"#e5c47a",4),a.rect(2,14,13,1,"#8c6a35",4),a.speckle("#fff0bd",5,0)};Xt[B.RUNE]=a=>{a.fill(_e.arenaDark,[.3,.25,.25,.2],4),a.rect(3,3,10,1,"#b97722",4),a.rect(3,12,10,1,"#b97722",4),a.rect(7,4,2,8,"#ff8b2e",4),a.rect(4,6,3,1,"#d49b3a",4),a.rect(9,9,3,1,"#d49b3a",4),a.rect(5,4,1,4,"#6c5b3a",4),a.rect(10,9,1,4,"#6c5b3a",4),a.speckle("#ffb855",4,0),a.speckle("#30373b",8,3)};Xt[B.STONE_DARK]=a=>{a.fill(_e.arenaDark,[.32,.25,.2,.15,.08],4);for(let t=2;t<7;t++)a.set(t,5+Math.floor(Math.sin(t*1.7)*1.2),"#2c3439",4);for(let t=6;t<13;t++)a.set(9,t,"#343d42",4);a.speckle("#8f8f82",7,4)};Xt[B.BONE]=a=>{a.fill(_e.bone,[.35,.3,.2,.15],4);for(let t=0;t<3;t++){const e=3+t*4;a.rect(0,e,16,1,"#9f9279",4),a.rect(a.rng.int(1,10),e-1,2,1,"#f3ecd8",3)}a.speckle("#8e826c",6,4)};Xt[B.GRASS_BLADE]=a=>{a.clear();const t=["#6f9d46","#7cae50","#5d8e3d","#8fbd5b"],e=[[2,10,4],[5,14,8],[8,11,12],[11,15,15],[13,9,6]];for(const[i,n,s]of e)for(let r=n;r>=2;r--){const o=Math.round(i+(s-i)*((n-r)/(n-2)));a.set(o,r,a.rng.pick(t),7),r<7&&a.set(o+1,r,a.rng.pick(t),7,210)}a.rect(0,15,16,1,"#365f31",5,190)};Xt[B.REED]=a=>{a.clear();for(const t of[3,6,9,12]){const e=1+a.rng.int(0,3);for(let i=e;i<16;i++)a.set(t+Math.round((i<7?1:0)*Math.sin(i)),i,"#78904d",6,230);a.rect(t,e,2,4,"#7b5a35",4,255),a.set(t,e-1,"#a68b5f",4,255)}a.rect(0,15,16,1,"#3e5b3a",5,180)};function Dl(a,t){return e=>{e.clear();for(let i=7;i<16;i++)e.set(7+Math.round((i-7)*.15),i,"#5d8a42",6);e.set(6,11,"#6e9d4d",5),e.set(5,10,"#7aaa55",5),e.set(9,12,"#6e9d4d",5),e.set(10,11,"#7aaa55",5);for(let i=3;i<=9;i++)for(let n=4;n<=10;n++){const s=n-7,r=i-6,o=Math.abs(s)+Math.abs(r);o<=3&&o>=1&&e.set(n,i,a,7),o===0&&e.set(n,i,t,4)}}}Xt[B.FLOWER_GOLD]=Dl("#e7bd4f","#8f5a25");Xt[B.FLOWER_CYAN]=Dl("#7bdccc","#f1f5d2");Xt[B.FLOWER_RED]=Dl("#d85a45","#ffe08c");Xt[B.VINE]=a=>{a.clear();for(let t=0;t<16;t++){const e=7+Math.round(Math.sin(t*.5)*1.2);a.set(e,t,"#397761",6,240),t%3===0&&(a.set(e-1,t,"#4f9b7e",6,240),a.set(e+1,t+1,"#69b494",6,240))}};Xt[B.BLANK]=a=>a.fill(["#000000"],[1],0);Xt[B.BARK_ANCIENT]=Xt[B.BARK_ANCIENT];function s1(){const i=document.createElement("canvas");i.width=i.height=512;const n=i.getContext("2d");n.imageSmoothingEnabled=!1;for(let r=0;r<64;r++){const o=new i1(`voxel-hunt-tile-${r}`),l=Xt[r];l?l(o):o.fill(["#8c6c9b"],[1],5);const c=document.createElement("canvas");c.width=c.height=16;const u=c.getContext("2d"),h=new ImageData(new Uint8ClampedArray(o.d),16,16);u.putImageData(h,0,0);const f=r%8,d=Math.floor(r/8);n.drawImage(c,0,0,16,16,f*64,d*64,64,64)}const s=new ir(i);return s.colorSpace=ii,s.magFilter=ui,s.minFilter=ui,s.generateMipmaps=!1,s.flipY=!0,s.needsUpdate=!0,{texture:s,canvas:i}}function a1(a,t,e){const i=new Ai(1,1,1),n=i.getAttribute("uv"),s=[t,t,a,e,t,t];for(let r=0;r<6;r++){const o=s[r],l=o%8,c=Math.floor(o/8),u=l/8,h=(l+1)/8,f=1-c/8,d=1-(c+1)/8;for(let g=0;g<4;g++){const x=r*4+g,p=n.getX(x),m=n.getY(x);n.setXY(x,u+p*(h-u),d+m*(f-d))}}return n.needsUpdate=!0,i}function r1(a,t=.28,e=.86){const i=a%8,n=Math.floor(a/8),s=i/8,r=(i+1)/8,o=1-n/8,l=1-(n+1)/8,c=t/2,u=[],h=[],f=[];let d=0;for(const x of[0,Math.PI/2]){const p=Math.cos(x),m=Math.sin(x),M=[[-c,0],[c,0],[c,e],[-c,e]];for(const[v,_]of M)u.push(v*p,_,v*m);h.push(s,l,r,l,r,o,s,o),f.push(d,d+1,d+2,d,d+2,d+3),d+=4}const g=new De;return g.setAttribute("position",new he(u,3)),g.setAttribute("uv",new he(h,2)),g.setAttribute("normal",new he(Array.from({length:8},()=>[0,1,0]).flat(),3)),g.setIndex(f),g}const lh=new A,ch=new A,hh=new Vn,uh=new Ci,dh=new me;class fh{buckets=new Map;geoCache=new Map;white=new K(1,1,1);add(t,e,i,n,s,r,o,l=0,c=0,u=0,h,f="main"){if(!to[t])throw new Error(`Unknown block: ${t}`);const d=`${f}|${t}`;let g=this.buckets.get(d);g||(g={defKey:t,matrices:[],colors:[]},this.buckets.set(d,g)),lh.set(e,i,n),uh.set(l,c,u,"YXZ"),hh.setFromEuler(uh),ch.set(s,r,o),dh.compose(lh,hh,ch),g.matrices.push(dh.clone()),g.colors.push(h===void 0?this.white:new K(h))}addBottom(t,e,i,n,s,r,o,l=0,c=0,u=0,h,f="main"){this.add(t,e,i+r/2,n,s,r,o,l,c,u,h,f)}geometry(t){let e=this.geoCache.get(t);if(!e){const i=to[t];e=a1(i.top,i.side,i.bottom),this.geoCache.set(t,e)}return e}build(t,e){let i=0,n=0;for(const[,s]of this.buckets){const r=to[s.defKey],o=s.matrices.length;if(o===0)continue;const l=e[r.material]||e.atlas,c=new jo(this.geometry(s.defKey),l,o);c.name=`vx-${s.defKey}`;for(let u=0;u<o;u++)c.setMatrixAt(u,s.matrices[u]),c.setColorAt(u,s.colors[u]);c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.castShadow=r.material==="atlas"&&r.shadow!==!1,c.receiveShadow=r.material==="atlas",c.matrixAutoUpdate=!1,c.computeBoundingSphere(),t.add(c),i+=o,n++}return{instances:i,meshes:n}}}function o1(a){const t=new re({map:a,roughness:.94,metalness:.015});t.name="block-atlas";const e=(i,n,s)=>new re({color:i,emissive:n,emissiveIntensity:s,roughness:.34,metalness:.12});return{atlas:t,cyan:e(9437156,5832672,2.7),ember:e(16747066,16733460,3.4),lantern:e(16767124,16753995,2.8),pale:e(15854294,10394499,.28),cyanCrystal:e(10221026,4052929,1.15),emberCrystal:e(16753237,16736288,1.1)}}const xt=112,fe=1.6,Qi=(xt-1)/2*fe,ka=5.65,l1=[[52,62],[42,54],[31,46],[24,41],[20,36],[11,28],[2,17],[-7,7],[-17,-7],[-29,-23],[-39,-35],[-46,-46]];new K("#ffffff");function eo(a){return 6+16*Math.sin(a*.033+.6)+4*Math.sin(a*.09+.2)}function ds(a){return 5.1+.8*Math.sin(a*.07+.4)}class c1{scene;atlas;materials;sunDir=new A(-.58,.36,.43).normalize();camp=new A(52,0,62);arena=new A(-46,0,-46);ancientTree=new A(-3,0,-12);arenaRadius=20;campY;arenaY;startPos=new A(58,0,67.5);bossSpawn=new A(-46,0,-49);landmarks=[{name:"雾隐营地",sub:"HUNTERS’ REST",x:52,z:62,r:16},{name:"翠风原",sub:"THE EMERALD DOWNS",x:26,z:45,r:20},{name:"镜溪古桥",sub:"MIRROR CREEK BRIDGE",x:20,z:35,r:14},{name:"古树岭",sub:"ELDERWOOD RISE",x:-6,z:-5,r:21},{name:"赤枫谷",sub:"EMBER MAPLE VALE",x:-29,z:-24,r:23},{name:"烬角王庭",sub:"COURT OF THE EMBERHORN",x:-46,z:-46,r:31}];levels=new Int16Array(xt*xt);topKeys=new Array(xt*xt).fill("grass");pathDist=new Float32Array(xt*xt);riverDist=new Float32Array(xt*xt);path=[];bridge=null;landmarksReady=!1;terrainBuilder=new fh;decorBuilder=new fh;sun;fill;hemi;sky;skyMat;sunSprite;water;waterMat;cloudMesh;farGroup=new te;grassMat;windUniform={value:0};birds=[];fireflies;fireflyData=[];scoutflies;scoutflyData=[];runeMats=[];runeRings=[];campfire;pickups=[];colliders=[];grassCount=0;treeCount=0;instanceCount=0;drawCallsBefore=0;minimapBase;scoutTexture;arenaGlow;arenaGlowBase=75;arenaHeat=0;gate=null;pathCurve;noise2D;rng=new ei("cang-ling-2026");timeAcc=0;decorFinalized=!1;lastPlayerPos=new A;constructor(t){this.scene=t,this.atlas=s1(),this.materials=o1(this.atlas.texture);const e=new ei("height-field-77");this.noise2D=$g(()=>e.next()),this.campY=13*fe,this.arenaY=8*fe,this.startPos.y=this.campY,this.bossSpawn.y=this.arenaY,this.camp.y=this.campY,this.arena.y=this.arenaY,this.scene.fog=new wl(13158838,.0034),this.scoutTexture=this.makeGlowTexture(),this.ensureWindMaterial()}async build(t){await t(.08,"勘测苍岭地貌"),this.generatePath(),this.generateHeights(),await t(.2,"铺开河谷与山脊"),this.classifyTerrain(),this.buildTerrain(),await t(.4,"种下赤枫与千年古树"),this.buildFeatures(),await t(.58,"搭起雾隐营地与镜溪古桥"),this.buildCamp(),this.buildBridge(),await t(.7,"点亮烬角王庭"),this.buildArena(),this.buildSigns(),this.buildPickups(),await t(.8,"卷起流云与风"),this.buildEnvironment(),await t(.9,"校准引路萤与猎人地图"),this.finalizeDecor(),this.buildMinimap(),this.landmarksReady=!0,await t(.97,"唤醒烬角兽")}fbm(t,e,i=4,n=2,s=.5){let r=1,o=1,l=0,c=0;for(let u=0;u<i;u++)l+=this.noise2D(t*o,e*o)*r,c+=r,r*=s,o*=n;return l/c}ridged(t,e,i=3){let n=1,s=1,r=0,o=0;for(let l=0;l<i;l++){const c=1-Math.abs(this.noise2D(t*s+31.4,e*s-17.2));r+=c*c*n,o+=n,n*=.5,s*=2.1}return r/o}worldX(t){return(t-(xt-1)/2)*fe}worldZ(t){return(t-(xt-1)/2)*fe}cellIndex(t,e){const i=ne(Math.round(t/fe+(xt-1)/2),0,xt-1);return ne(Math.round(e/fe+(xt-1)/2),0,xt-1)*xt+i}hash(t,e,i=0){let n=Math.imul(t+101,374761393)+Math.imul(e+53,668265263)+Math.imul(i+7,1447);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}generatePath(){const t=l1.map(([s,r])=>new A(s,0,r));this.pathCurve=new qd(t,!1,"catmullrom",.5);const e=this.pathCurve.getSpacedPoints(208);this.path=e.map((s,r)=>{const o=r/(e.length-1),l=.8*Math.sin(o*Math.PI*2.1+.3)+.32*Math.sin(o*Math.PI*5.2),c=ne(Math.round(12-5*o+l),7,12);return{x:s.x,z:s.z,level:c,y:(c+1)*fe,t:o}});let i=-1,n=-1;for(let s=0;s<this.path.length;s++){const r=this.path[s],o=ds(r.z);if(Math.abs(r.x-eo(r.z))<o+5.3)i<0&&(i=s),n=s;else if(i>=0&&n>=0&&s-n>5)break}if(i>=0){const s=this.path[Math.max(0,i-2)],r=this.path[Math.min(this.path.length-1,n+2)];let o=7;for(let h=Math.max(0,i-2);h<=Math.min(this.path.length-1,n+2);h++)o=Math.max(o,this.path[h].level);const l=r.x-s.x,c=r.z-s.z,u=Math.hypot(l,c);this.bridge={x:s.x,z:s.z,dirX:l/u,dirZ:c/u,length:u,deckY:(o+1)*fe+.28,halfWidth:2.7}}}generateHeights(){const t=this.camp.x,e=this.camp.z,i=this.arena.x,n=this.arena.z;for(let s=0;s<xt;s++)for(let r=0;r<xt;r++){const o=this.worldX(r),l=this.worldZ(s);let c=8.4+this.fbm(o*.014,l*.014,4)*4.9+(1-Math.abs(this.fbm(o*.0055+7.3,l*.0055-2.1,3)))*2;const u=Ge(51,86,-o);c+=u*(8+10*this.ridged(o*.016,l*.016,3));const h=Ge(52,86,-l);c+=h*(7+9*this.ridged(o*.015+11.1,l*.015-3.2,3)),c+=Ge(78,94,o)*4.5,c+=Ge(78,94,l)*4.5,c=ne(c,4.6,37.5);const f=Math.abs(o-eo(l)),d=ds(l),g=1-Ge(d,d+6.2,f);c=kt(c,2,g),this.riverDist[s*xt+r]=f;let x=1/0,p=this.path[0];for(let R=0;R<this.path.length;R++){const C=this.path[R],b=(C.x-o)*(C.x-o)+(C.z-l)*(C.z-l);b<x&&(x=b,p=C)}const m=Math.sqrt(x);this.pathDist[s*xt+r]=m;const M=(1-Ge(3.3,9.5,m))*(1-g);c=kt(c,p.level,M);const v=Math.hypot(o-t,l-e),_=1-Ge(11.5,19,v);c=kt(c,12,_);const S=Math.hypot(o-i,l-n),E=1-Ge(20,33,S);c=kt(c,7,E),this.levels[s*xt+r]=ne(Math.round(c),2,38)}}classifyTerrain(){const t=this.arena.x,e=this.arena.z,i=this.camp.x,n=this.camp.z;for(let s=0;s<xt;s++)for(let r=0;r<xt;r++){const o=s*xt+r,l=this.worldX(r),c=this.worldZ(s),u=this.levels[o],h=this.pathDist[o],f=this.riverDist[o],d=ds(c),g=Math.hypot(l-t,c-e),x=Math.hypot(l-i,c-n),p=this.hash(r,s,2);let m;if(f<d+.2||u<=2)m="riverbed";else if(g<19.8)g<3.8||g>9.6&&g<11&&p>.32?m="rune":p<.16?m="moss":p<.27?m="ember":m="arena";else if(x<11.2)x<2.7||p<.2?m="path":p>.82?m="moss":m="grass";else if(h<3.25)m=p>.88?"gravel":"path";else if(f<d+2.3&&u<=5)m=p>.55?"sand":"gravel";else{const M=Ge(60,41,g+this.fbm(l*.05,c*.05,2)*9);u>=25?m="snow":u>=20||(l<-63||c<-61)&&u>=14?m="stone":M>.42?m=p>.9?"moss":"autumn":p>.9?m="moss":m="grass"}this.topKeys[o]=m}}subKey(t,e){return e===0?t:t==="riverbed"?e===1?"mud":"gravel":t==="sand"||t==="gravel"?e===1?"sand":"stone":t==="grass"||t==="autumn"||t==="moss"||t==="path"?e<=2?"dirt":"stone":(t==="arena"||t==="rune"||t==="ember")&&e<=2?"stone_dark":"stone"}buildTerrain(){const t=this.terrainBuilder,e=new K;for(let i=0;i<xt;i++)for(let n=0;n<xt;n++){const s=i*xt+n,r=this.levels[s];let o=r;n>0&&(o=Math.min(o,this.levels[s-1])),n<xt-1&&(o=Math.min(o,this.levels[s+1])),i>0&&(o=Math.min(o,this.levels[s-xt])),i<xt-1&&(o=Math.min(o,this.levels[s+xt]));const l=Math.max(0,Math.min(r,o)-1),c=this.worldX(n),u=this.worldZ(i),h=this.topKeys[s],f=`t${Math.floor(n/38)}_${Math.floor(i/38)}`;for(let d=l;d<=r;d++){const g=d===r?h:this.subKey(h,r-d),x=.9+this.hash(n,i,d+11)*.16;e.setRGB(x,x,x*.97),t.add(g,c,(d+.5)*fe,u,fe,fe,fe,0,0,0,e,f)}}}cellTop(t,e){return(this.levels[e*xt+t]+1)*fe}rawHeight(t,e){const i=ne(t/fe+(xt-1)/2,0,xt-1.001),n=ne(e/fe+(xt-1)/2,0,xt-1.001),s=Math.floor(i),r=Math.floor(n),o=i-s,l=n-r,c=this.cellTop(s,r),u=this.cellTop(s+1,r),h=this.cellTop(s,r+1),f=this.cellTop(s+1,r+1);return kt(kt(c,u,o),kt(h,f,o),l)}getHeight(t,e){const i=this.rawHeight(t,e),n=this.bridge;if(n){const s=t-n.x,r=e-n.z,o=s*n.dirX+r*n.dirZ,l=-s*n.dirZ+r*n.dirX;if(Math.abs(l)<=n.halfWidth+.15){if(o>=0&&o<=n.length)return n.deckY;if(o>=-1.7&&o<0)return kt(i,n.deckY,Ge(0,1,(o+1.7)/1.7));if(o>n.length&&o<=n.length+1.7)return kt(n.deckY,Math.max(n.deckY,i),(o-n.length)/1.7)}if(o>-1.7&&o<n.length+1.7&&Math.abs(l)<n.halfWidth)return Math.max(i,n.deckY)}return i}isOnBridge(t,e){const i=this.bridge;if(!i)return!1;const n=t-i.x,s=e-i.z,r=n*i.dirX+s*i.dirZ,o=-n*i.dirZ+s*i.dirX;return r>=-.2&&r<=i.length+.2&&Math.abs(o)<=i.halfWidth}isWaterAt(t,e){return this.isOnBridge(t,e)?!1:this.rawHeight(t,e)<ka-.15}surfaceAt(t,e){return this.topKeys[this.cellIndex(t,e)]}clampToWorld(t){t.x=ne(t.x,-81,81),t.z=ne(t.z,-81,81)}pathPointAt(t){const e=jt(t)*(this.path.length-1),i=Math.min(this.path.length-1,Math.floor(e));return this.path[i]}bridgeCenter(){if(!this.bridge)return new A(20,15,36);const t=this.bridge;return new A(t.x+t.dirX*t.length*.5,t.deckY+2.2,t.z+t.dirZ*t.length*.5)}buildMinimap(){const e=document.createElement("canvas");e.width=e.height=320;const i=e.getContext("2d"),n=i.createImageData(320,320),s={grass:[93,125,65],moss:[81,111,72],autumn:[147,80,46],stone:[112,118,114],snow:[212,220,215],sand:[178,157,111],gravel:[125,126,113],path:[160,139,100],dirt:[106,76,52],mud:[72,58,44],riverbed:[41,84,86],arena:[87,89,83],rune:[129,104,66],ember:[78,65,60],brick:[95,99,96],basalt:[49,52,57],planks:[141,107,71],gravel2:[120,120,110]},r=(c,u,h)=>Math.max(u,Math.min(h,c));for(let c=0;c<320;c++)for(let u=0;u<320;u++){const h=(u/319*2-1)*Qi,f=(c/319*2-1)*Qi,d=r(Math.round(h/fe+(xt-1)/2),0,xt-1),g=r(Math.round(f/fe+(xt-1)/2),0,xt-1),x=this.topKeys[g*xt+d];let p=s[x]||[84,108,65];const m=this.levels[g*xt+d],M=this.levels[g*xt+r(d-1,0,xt-1)],v=this.levels[r(g-1,0,xt-1)*xt+d],_=r((m-M+(m-v))*16,-38,45);let S=p[0]+_,E=p[1]+_,R=p[2]+_;x==="riverbed"&&(S=44,E=104+(m===2?18:0),R=113),Math.max(Math.abs(h),Math.abs(f))>83&&(S*=.68,E*=.68,R*=.68);const C=this.hash(d,g,31)*12-6,b=(c*320+u)*4;n.data[b]=r(S+C,0,255),n.data[b+1]=r(E+C,0,255),n.data[b+2]=r(R+C,0,255),n.data[b+3]=255}i.putImageData(n,0,0),i.lineCap="round",i.lineJoin="round",i.strokeStyle="rgba(245, 218, 159, 0.82)",i.lineWidth=2.2,i.beginPath();for(let c=0;c<this.path.length;c+=2){const u=this.path[c],h=(u.x/Qi*.5+.5)*320,f=(u.z/Qi*.5+.5)*320;c===0?i.moveTo(h,f):i.lineTo(h,f)}i.stroke(),i.strokeStyle="rgba(30, 25, 20, 0.45)",i.lineWidth=4.5,i.globalCompositeOperation="destination-over",i.stroke(),i.globalCompositeOperation="source-over";const o=(this.arena.x/Qi*.5+.5)*320,l=(this.arena.z/Qi*.5+.5)*320;i.strokeStyle="rgba(255, 168, 87, 0.7)",i.lineWidth=1.5,i.beginPath(),i.arc(o,l,this.arenaRadius/Qi*.5*320,0,Mt),i.stroke(),this.minimapBase=e}makeGlowTexture(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),i=e.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.18,"rgba(255,255,255,0.95)"),i.addColorStop(.45,"rgba(255,255,255,0.32)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,128,128);const n=new ir(t);return n.colorSpace=ii,n}ensureWindMaterial(){const t=this.materials.atlas.clone();t.alphaTest=.46,t.side=He,t.name="windy-foliage-cards",t.onBeforeCompile=e=>{e.uniforms.uWindTime=this.windUniform,e.vertexShader=`uniform float uWindTime;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 windOrigin = instanceMatrix[3].xyz;
          float windSway = sin(uWindTime * 1.65 + windOrigin.x * 0.37 + windOrigin.z * 0.29)
            + 0.35 * sin(uWindTime * 3.3 + windOrigin.x * 0.81);
          transformed.x += windSway * 0.085 * uv.y * uv.y;
          transformed.z += windSway * 0.032 * uv.y * uv.y;
        #endif`)},t.customProgramCacheKey=()=>"voxel-wind-cards",this.grassMat=t}localPoint(t,e,i,n,s){const r=Math.cos(i),o=Math.sin(i);return[t+n*r+s*o,e-n*o+s*r]}addLocal(t,e,i,n,s,r,o,l,c,u,h,f,d=0,g=0,x=0,p,m="structures"){const[M,v]=this.localPoint(i,s,r,o,c);t.add(e,M,n+l,v,u,h,f,d,r+g,x,p,m)}addCollider(t,e,i){this.colliders.push({x:t,z:e,r:i})}resolveCollisions(t,e,i=!1){for(let n=0;n<2;n++)for(const s of this.colliders){if(i&&Math.hypot(s.x-this.arena.x,s.z-this.arena.z)<19)continue;const r=t.x-s.x,o=t.z-s.z,l=e+s.r,c=r*r+o*o;if(c<l*l&&c>1e-6){const u=Math.sqrt(c),h=l-u;t.x+=r/u*h,t.z+=o/u*h}}}cellCenter(t,e){const i=ne(Math.round(t/fe+(xt-1)/2),0,xt-1),n=ne(Math.round(e/fe+(xt-1)/2),0,xt-1),s=n*xt+i;return{i,j:n,idx:s,x:this.worldX(i),z:this.worldZ(n),level:this.levels[s],top:this.cellTop(i,n),key:this.topKeys[s]}}validNature(t,e,i=5.5,n=27,s=14,r=3){const o=this.cellCenter(t,e);return o.key==="path"||o.key==="riverbed"||o.key==="arena"||o.key==="rune"||o.key==="ember"||this.pathDist[o.idx]<i||this.riverDist[o.idx]<ds(o.z)+r||Math.hypot(o.x-this.camp.x,o.z-this.camp.z)<s||Math.hypot(o.x-this.arena.x,o.z-this.arena.z)<n||Math.hypot(o.x-this.ancientTree.x,o.z-this.ancientTree.z)<12||this.isOnBridge(o.x,o.z)||Math.abs(o.x)>81||Math.abs(o.z)>81?null:o}buildFeatures(){const t=this.decorBuilder,e=new ei("cang-ling-flora-52");this.buildAncientTree();const i=new Map,n=5.5,s=(l,c)=>`${Math.floor((l+100)/n)}_${Math.floor((c+100)/n)}`,r=(l,c,u)=>{const h=Math.floor((l+100)/n),f=Math.floor((c+100)/n);for(let d=-1;d<=1;d++)for(let g=-1;g<=1;g++){const x=i.get(`${h+d}_${f+g}`);if(x){for(const[p,m]of x)if((p-l)**2+(m-c)**2<u*u)return!1}}return!0},o=238;for(let l=0;l<4200&&this.treeCount<o;l++){const c=e.range(-81,81),u=e.range(-81,81),h=this.cellCenter(c,u),f=h.x,d=h.z,g=h.key==="snow";if(!["grass","moss","autumn","snow","stone"].includes(h.key)||g===!1&&h.level>=25||this.pathDist[h.idx]<6.2||this.riverDist[h.idx]<ds(d)+3.5||Math.hypot(f-this.camp.x,d-this.camp.z)<17||Math.hypot(f-this.arena.x,d-this.arena.z)<28.5||Math.hypot(f-this.ancientTree.x,d-this.ancientTree.z)<13||Math.abs(f)>82||Math.abs(d)>82||Math.max(Math.abs(h.level-this.levels[h.idx-1]),Math.abs(h.level-this.levels[h.idx+1]),Math.abs(h.level-this.levels[h.idx-xt]),Math.abs(h.level-this.levels[h.idx+xt]))>3||!r(f,d,g?3.6:4.3))continue;const m=Ge(61,41,Math.hypot(f-this.arena.x,d-this.arena.z)+this.fbm(f*.05,d*.05,2)*9);let M;g||h.level>=19&&e.chance(.8)?M="pineSnow":m>.4?M=e.chance(.72)?"maple":e.chance(.55)?"gold":"maple":h.level>=15||d<-26&&e.chance(.62)?M="pine":M=e.chance(.16)?"maple":e.chance(.08)?"gold":"oak";const v=e.range(.84,1.22)*(M==="oak"||M==="maple"?1.05:1),_=`f${Math.floor((f+100)/45)}_${Math.floor((d+100)/45)}`;this.buildTree(M,f,h.top,d,v,e,_);const S=i.get(s(f,d));S?S.push([f,d]):i.set(s(f,d),[[f,d]]),this.addCollider(f,d,.72*v),this.treeCount++}for(let l=0;l<260;l++){const c=e.range(-78,78),u=e.range(-78,78),h=this.validNature(c,u,4.6,27,12,2.6);if(!h||!["grass","moss","autumn"].includes(h.key))continue;const d=Ge(58,42,Math.hypot(c-this.arena.x,u-this.arena.z))>.35?["leaf_red","leaf_gold","leaf_dark_red"]:["leaf_green","leaf_green","leaf_gold"],g=e.int(3,6);for(let x=0;x<g;x++){const p=e.range(.75,1.25),m=e.range(.84,1.06);t.add(e.pick(d),h.x+e.range(-.8,.8),h.top+p*.36+e.range(0,.5),h.z+e.range(-.8,.8),p,p*.8,p,0,e.range(0,Mt),0,new K(m,m,m*.94),"bushes")}}for(let l=0;l<170;l++){const c=e.range(-78,78),u=e.range(-78,78),h=this.validNature(c,u,4.2,27,12,2.2);if(!h)continue;const f=e.int(3,7);let d=0;for(let g=0;g<f;g++){const x=e.range(.9,2.1),p=e.range(-1.3,1.3),m=e.range(-1.3,1.3);d=Math.max(d,Math.hypot(p,m)+x*.4);const M=["stone","stone_dark","moss","stone","basalt"];t.add(e.pick(M),h.x+p,h.top+x*.38+e.range(0,.45),h.z+m,x*e.range(.85,1.1),x*.8,x*e.range(.85,1.1),0,e.range(0,Mt),0,new K().setScalar(e.range(.82,1.04)),"rocks")}d>1.8&&this.addCollider(h.x,h.z,d*.72)}for(let l=0;l<80;l++){const c=e.range(-78,78),u=e.range(-78,78),h=this.validNature(c,u,4.6,27,12,3);if(!h||!["grass","moss","autumn"].includes(h.key))continue;const f=e.range(0,Mt),d=e.range(2.6,4.2);t.add("log",h.x,h.top+.42,h.z,.72,.72,d,0,f,0,new K(.82,.8,.76),"fallenlogs");for(let g=0;g<3;g++){const x=e.range(.16,.3);t.add(e.chance(.5)?"moss":"leaf_green",h.x+e.range(-1.2,1.2),h.top+.74,h.z+e.range(-1.4,1.4),x,.3,x,0,e.range(0,Mt),0,new K(.8,1,.8),"fallenlogs")}this.addCollider(h.x,h.z,.65)}for(let l=0;l<80;l++){const c=e.range(0,Mt),u=e.range(22,35),h=this.arena.x+Math.cos(c)*u,f=this.arena.z+Math.sin(c)*u,d=this.validNature(h,f,4.2,20.5,14,2.4);if(!d||d.level<4||!e.chance(.6))continue;const g=e.int(2,3);for(let x=0;x<g;x++){const p=e.range(.45,1.15);t.add("ember_crystal",d.x+e.range(-.8,.8),d.top+p*.44,d.z+e.range(-.8,.8),e.range(.19,.31),p,e.range(.19,.31),e.range(-.28,.28),e.range(0,Mt),e.range(-.3,.3),new K(1,.85+x*.03,.72),"crystals")}this.addCollider(d.x,d.z,.62)}for(let l=0;l<40;l++){const c=e.range(0,Mt),u=e.range(7.3,11.5),h=this.ancientTree.x+Math.cos(c)*u,f=this.ancientTree.z+Math.sin(c)*u,d=this.validNature(h,f,4.5,27,14,2.4);if(d)for(let g=0;g<e.int(3,4);g++){const x=e.range(.55,1.4);t.add("cyan_crystal",d.x+e.range(-.6,.6),d.top+x*.44,d.z+e.range(-.6,.6),e.range(.18,.3),x,e.range(.18,.3),e.range(-.3,.3),e.range(0,Mt),e.range(-.3,.3),new K(.82,1,.94),"crystals")}}this.buildGroundCards()}buildTree(t,e,i,n,s,r,o){const l=this.decorBuilder,c=t==="pine"||t==="pineSnow",u=c?r.int(8,11):r.int(5,7),h=fe*s,f=fe*(c?.48:.62)*s,d=new K(.82+r.range(-.05,.08),.8,.78);for(let v=0;v<u;v++)l.add("log",e,i-.05+v*h+h*.5,n,f,h*1.01,f,0,r.range(-.08,.08),0,d,o);const g=c?3:4;for(let v=0;v<g;v++){const _=v/g*Mt+r.range(-.4,.4),S=r.range(.9,1.3)*s;l.add("log",e+Math.cos(_)*S*.55,i+.27,n+Math.sin(_)*S*.55,f*.72,.3,S,0,-_,0,d,o)}const x=i+u*h-.2;let p;if(t==="maple"?p=["leaf_red","leaf_red","leaf_red","leaf_gold","leaf_dark_red"]:t==="gold"?p=["leaf_gold","leaf_gold","leaf_red","leaf_gold","leaf_dark_red"]:t==="pine"?p=["pine","pine","pine","pine_snow"]:t==="pineSnow"?p=["pine_snow","pine_snow","pine","pine_snow"]:p=["leaf_green","leaf_green","leaf_green","leaf_green","leaf_gold"],c){for(let S=0;S<5;S++){const E=(2.55-S*.45)*s*(.92+r.next()*.16),R=x+(.2+S*1.45)*s,C=1.25*s;for(let b=-E;b<=E+.01;b+=C)for(let y=-E;y<=E+.01;y+=C){const P=Math.hypot(b,y);if(P>E+.2||P>E*.65&&(Math.round(b/C)+Math.round(y/C)&1)!==0||r.chance(.08))continue;const I=r.range(1.35,1.7)*s,N=r.range(.82,1.05);l.add(r.pick(p),e+b+r.range(-.12,.12),R+r.range(-.2,.2),n+y+r.range(-.12,.12),I,I*.8,I,0,r.range(0,Mt),0,new K(N,N,N*.96),o)}}const _=1.15*s;l.add(p[0],e,x+(.2+5*1.45)*s,n,_,_*1.35,_,0,0,0,void 0,o);return}const m=[{dy:.65,r:2.45},{dy:2.15,r:3.06},{dy:3.65,r:2.75},{dy:4.95,r:1.65}];for(let v=0;v<m.length;v++){const _=m[v],S=_.r*s,E=1.52*s,R=x+_.dy*s+.7;for(let C=-S;C<=S+.01;C+=E)for(let b=-S;b<=S+.01;b+=E){const y=Math.hypot(C,b);if(y>S+.15||y>S*.74&&r.chance(.42)||r.chance(.1+v*.025))continue;const I=r.range(1.5,2)*s,N=r.range(.8,1.08);l.add(r.pick(p),e+C+r.range(-.18,.18),R+r.range(-.22,.22),n+b+r.range(-.18,.18),I,I*r.range(.72,.9),I,0,r.range(0,Mt),0,new K(N,N,N*.93),o)}}const M=1.55*s;l.add(p[0],e,x+6.1*s+.6,n,M,M*.9,M,0,r.range(0,Mt),0,void 0,o)}buildAncientTree(){const t=this.decorBuilder,e=new ei("elderwood-heart-1"),i=this.cellCenter(this.ancientTree.x,this.ancientTree.z),n=i.x,s=i.z,r=i.top;this.ancientTree.set(n,r,s),this.addCollider(n,s,3.1);const o="elderwood",l=new K(.9,.88,.83);for(let h=0;h<15;h++)for(const f of[-.86,.86])for(const d of[-.86,.86])t.add("ancient_log",n+f,r-.2+h*fe+fe*.5,s+d,1.78,fe*1.015,1.78,0,h%3*.05,0,l,o);for(let h=0;h<10;h++){const f=h/10*Mt+e.range(-.25,.25);for(let d=0;d<3;d++){const g=2.4+d*1.5,x=1.5-d*.35,p=n+Math.cos(f)*g,m=s+Math.sin(f)*g,M=this.rawHeight(p,m);t.add("ancient_log",p,M+x*.35,m,2.1-d*.25,x,1.9-d*.2,0,-f,.12,new K(.84,.86,.78),o)}}for(let h=0;h<12;h++){const f=e.range(0,Mt),d=r+e.range(3.5,18),g=2.15;t.add("ancient_log",n+Math.cos(f)*g,d,s+Math.sin(f)*g,e.range(1.3,2.2),e.range(1.4,2.6),e.range(1.2,1.9),e.range(-.2,.2),f,0,l,o),h%2===0&&t.add("cyan_crystal",n+Math.cos(f)*2.9,d+.2,s+Math.sin(f)*2.9,.3,e.range(.8,1.6),.3,0,f,e.range(-.3,.3),new K(.8,1,.95),o)}const c=[{dy:20,r:7},{dy:23.3,r:9.2},{dy:26.8,r:8.4},{dy:30,r:6.2},{dy:32.8,r:3.6}],u=["ancient_leaf","ancient_leaf","leaf_green","ancient_leaf","leaf_green"];for(let h=0;h<c.length;h++){const f=c[h],d=2.55;for(let g=-f.r;g<=f.r+.01;g+=d)for(let x=-f.r;x<=f.r+.01;x+=d){const p=Math.hypot(g,x);if(p>f.r+.4||p>f.r*.72&&e.chance(.4)||e.chance(.12))continue;const m=e.range(2.6,3.5)*(.9+(f.r-p)/f.r*.22),M=e.range(.82,1.06);t.add(e.pick(u),n+g+e.range(-.45,.45),r+f.dy+e.range(-.55,.55),s+x+e.range(-.45,.45),m,m*e.range(.55,.75),m,0,e.range(0,Mt),0,new K(M,M*1.02,M*.96),o)}}for(let h=0;h<34;h++){const f=e.range(0,Mt),d=e.range(4,8.4),g=n+Math.cos(f)*d,x=s+Math.sin(f)*d,p=r+e.range(21,26.5),m=e.int(2,5),M=h%3===0;for(let v=0;v<m;v++)M?t.add("cyan_crystal",g+e.range(-.15,.15),p-v*.65,x+e.range(-.15,.15),.16,.62,.16,0,0,0,new K(.72,1,.92),o):t.add("leaf_green",g,p-v*.72,x,.42,.68,.42,0,e.range(0,Mt),0,new K(.62,.92,.78),o)}for(let h=0;h<26;h++){const f=e.range(0,Mt),d=e.range(3.8,7.2),g=n+Math.cos(f)*d,x=s+Math.sin(f)*d,p=this.rawHeight(g,x);h%3===0?t.add("cyan_crystal",g,p+e.range(.45,.9),x,.24,e.range(.5,1.2),.24,0,e.range(0,Mt),e.range(-.2,.2),new K(.8,1,.95),o):t.add("moss",g,p+.07,x,e.range(1,1.7),.11,e.range(1,1.7),0,e.range(0,Mt),0,new K(.78,.98,.88),o)}}buildGroundCards(){const t=new ei("meadow-cards-9"),e=new Map,i=(h,f)=>{let d=e.get(h);d||(d=[],e.set(h,d)),d.push(f)},n={green:[new K(.86,1,.76),new K(.96,.98,.78),new K(.74,.93,.72)],autumn:[new K(1.02,.8,.55),new K(.92,.7,.48),new K(1.04,.9,.63)],reed:[new K(.9,.95,.68),new K(.82,.84,.62),new K(1,.9,.68)]};let s=0,r=0,o=0,l=0;for(let h=0;h<1e4&&s+r<3900;h++){const f=t.range(-81,81),d=t.range(-81,81),g=ne(Math.round(f/fe+(xt-1)/2),0,xt-1),x=ne(Math.round(d/fe+(xt-1)/2),0,xt-1),p=x*xt+g,m=this.topKeys[p];if(m!=="grass"&&m!=="moss"&&m!=="autumn"||this.pathDist[p]<2.25)continue;const M=this.cellTop(g,x),v=this.worldX(g)+t.range(-.62,.62),_=this.worldZ(x)+t.range(-.62,.62);if(Math.hypot(v-this.arena.x,_-this.arena.z)<21.5||Math.hypot(v-this.camp.x,_-this.camp.z)<7.5||this.isOnBridge(v,_))continue;const S=m==="autumn",E=t.range(.75,1.35);i(B.GRASS_BLADE,{x:v,y:M,z:_,s:E,h:t.range(.75,1.45),ry:t.range(0,Mt),col:t.pick(S?n.autumn:n.green).clone().multiplyScalar(t.range(.86,1.05))}),S?r++:s++}for(let h=0;h<4200&&o<360;h++){const f=t.range(-80,80),d=t.range(-80,80),g=ne(Math.round(d/fe+(xt-1)/2),0,xt-1),x=ne(Math.round(f/fe+(xt-1)/2),0,xt-1),p=x*xt+g,m=ds(this.worldZ(x));if(this.riverDist[p]<m+.3||this.riverDist[p]>m+2.9||this.pathDist[p]<4.2)continue;const M=this.worldX(g)+t.range(-.6,.6),v=this.worldZ(x)+t.range(-.6,.6);this.isOnBridge(M,v)||(i(B.REED,{x:M,y:this.cellTop(g,x),z:v,s:t.range(.8,1.25),h:t.range(1,1.65),ry:t.range(0,Mt),col:t.pick(n.reed).clone().multiplyScalar(t.range(.85,1.05))}),o++)}for(let h=0;h<5e3&&l<470;h++){const f=t.range(-80,80),d=t.range(-80,80),g=ne(Math.round(f/fe+(xt-1)/2),0,xt-1),x=ne(Math.round(d/fe+(xt-1)/2),0,xt-1),p=x*xt+g,m=this.topKeys[p];if(m!=="grass"&&m!=="moss"&&m!=="autumn"||this.pathDist[p]<2.7)continue;const M=this.worldX(g)+t.range(-.55,.55),v=this.worldZ(x)+t.range(-.55,.55);if(Math.hypot(M-this.arena.x,v-this.arena.z)<22||Math.hypot(M-this.camp.x,v-this.camp.z)<8.5)continue;const _=t.chance(.62)?B.FLOWER_CYAN:t.chance(.5)?B.FLOWER_GOLD:B.FLOWER_RED;i(_,{x:M,y:this.cellTop(g,x),z:v,s:t.range(.72,1.15),h:t.range(.8,1.2),ry:t.range(0,Mt),col:new K(1,1,1)}),l++}const c={[B.GRASS_BLADE]:[.46,.82],[B.REED]:[.57,1.22],[B.FLOWER_GOLD]:[.5,.62],[B.FLOWER_CYAN]:[.5,.62],[B.FLOWER_RED]:[.5,.62]},u=new Oe;for(const[h,f]of e){const[d,g]=c[h],x=r1(h,d,g),p=new jo(x,this.grassMat,f.length);p.name=`cards-${h}`;for(let m=0;m<f.length;m++){const M=f[m];u.position.set(M.x,M.y+.01,M.z),u.rotation.set(0,M.ry,0),u.scale.set(M.s,M.s*M.h,M.s),u.updateMatrix(),p.setMatrixAt(m,u.matrix),p.setColorAt(m,M.col)}p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),p.castShadow=!1,p.receiveShadow=!1,p.computeBoundingSphere(),this.scene.add(p),this.grassCount+=f.length}}buildCamp(){const t=this.decorBuilder,e=new ei("mist-camp-31"),i=this.campY,n="camp",s=new K(.76,.72,.66),r=new K(1.02,.9,.8),o=45.5,l=66,c=Math.atan2(55.2-o,60.8-l),u=i;this.addLocal(t,"planks",o,u,l,c,0,.09,0,7.2,.14,7,0,0,0,r,n),this.addLocal(t,"cloth",o,u,l,c,0,1.65,-3.55,6.7,3.2,.2,0,0,0,r,n),this.addLocal(t,"roof",o,u,l,c,1.86,2.08,0,4.75,.24,7.5,0,0,-.75,r,n),this.addLocal(t,"roof",o,u,l,c,-1.86,2.08,0,4.75,.24,7.5,0,0,.75,r,n);for(const y of[-2.35,0,2.35])this.addLocal(t,"cloth",o,u,l,c,1.77,2.14,y,4.65,.27,.34,0,0,-.75,r,n),this.addLocal(t,"cloth",o,u,l,c,-1.77,2.14,y,4.65,.27,.34,0,0,.75,r,n);this.addLocal(t,"log",o,u,l,c,0,3.78,0,.26,.26,7.85,0,0,0,s,n);for(const y of[-3.25,3.25])for(const P of[-3.35,3.35])this.addLocal(t,"log",o,u,l,c,y,1.62,P,.28,3.3,.28,0,0,0,s,n);this.addLocal(t,"cloth",o,u,l,c,-2.45,1.72,3.48,1.85,2.7,.16,0,0,.12,r,n),this.addLocal(t,"cloth",o,u,l,c,2.45,1.72,3.48,1.85,2.7,.16,0,0,-.12,r,n),this.addLocal(t,"cloth",o,u,l,c,1.25,.34,-1.45,1.6,.26,3.1,0,0,0,new K(.86,.86,.88),n),this.addLocal(t,"roof",o,u,l,c,1.3,.53,-.2,1.55,.16,1.45,0,0,0,r,n),this.addLocal(t,"gold",o,u,l,c,1.35,.66,-2.55,.75,.2,.48,0,0,0,void 0,n),this.addLocal(t,"planks",o,u,l,c,-1.55,.58,-2.2,1.45,.9,.9,0,0,0,s,n),this.addLocal(t,"gold",o,u,l,c,-1.55,1.06,-2.2,1.5,.08,.95,0,0,0,void 0,n),this.addLocal(t,"lantern",o,u,l,c,0,2.95,2.6,.32,.44,.32,0,0,0,void 0,n),this.addLocal(t,"log",o,u,l,c,0,3.2,2.6,.06,.55,.06,0,0,0,s,n),this.addCollider(o,l,3.55);const h=55.2,f=60.8,d=this.getHeight(h,f);for(let y=0;y<9;y++){const P=y/9*Mt;t.add("stone",h+Math.cos(P)*1.22,d+.25,f+Math.sin(P)*1.22,.62,.44,.56,e.range(-.1,.1),P,0,new K().setScalar(e.range(.8,1.02)),n)}t.add("log",h,d+.36,f,.28,.28,1.65,.5,.6,0,s,n),t.add("log",h,d+.4,f,.28,.28,1.65,-.5,2.2,0,s,n);for(let y=0;y<4;y++)t.add("ember",h+e.range(-.4,.4),d+.36,f+e.range(-.4,.4),.42,.24,.4,0,e.range(0,Mt),0,void 0,n);const g=new te;g.position.set(h,d+.5,f),this.scene.add(g);const x=[],p=new Ai(1,1,1);for(let y=0;y<7;y++){const P=new oe(p,y%3===0?this.materials.lantern:this.materials.ember);P.position.set(e.range(-.3,.3),.12+y*.05,e.range(-.3,.3)),P.scale.setScalar(e.range(.16,.34)),P.userData.base=P.scale.x,P.userData.phase=e.range(0,Mt),P.castShadow=!1,g.add(P),x.push(P)}const m=new tl(16751442,54,25,2);m.position.set(h,d+1.65,f),this.scene.add(m),this.campfire={pos:new A(h,d,f),flames:x,light:m,baseY:d},this.addCollider(h,f,1);for(const[y,P,I]of[[-2.7,.8,.5],[2.4,2.1,-.3],[-.4,-3,1.2]]){const N=h+y,H=f+P;t.add("log",N,this.getHeight(N,H)+.42,H,.55,.55,2.25,0,I,0,s,n)}const M=57.7,v=64.5,_=this.getHeight(M,v);t.add("planks",M,_+.68,v,1.38,1.36,1.38,0,.12,0,r,n),t.add("planks",M+.35,_+1.68,v-.15,.94,.94,.94,0,.5,0,s,n),t.add("planks",M-1.35,_+.46,v+.25,.9,.92,.9,0,-.2,0,r,n),t.add("gold",M-1.35,_+.95,v+.25,.92,.08,.92,0,-.2,0,void 0,n),t.add("log",M+.02,_+.68,v+.71,1.38,.18,.1,0,.12,0,s,n),t.add("gold",M+.06,_+.66,v+.79,.25,.3,.1,0,.12,0,void 0,n),this.addCollider(M,v,1.25),t.add("basalt",h+1.9,d+.55,f-.8,.8,.8,.8,0,.3,0,new K(.8,.8,.85),n),t.add("gold",h+1.9,d+.99,f-.8,.86,.1,.86,0,.3,0,void 0,n);const S=48.4,E=58.6,R=this.getHeight(S,E),C=Math.atan2(55.2-S,60.8-E);for(const y of[-1.15,1.15])this.addLocal(t,"log",S,R,E,C,y,1.15,0,.26,2.3,.26,0,0,0,s,n);this.addLocal(t,"log",S,R,E,C,0,2.2,0,2.8,.22,.22,0,0,0,s,n);for(let y=-1;y<=1;y++)this.addLocal(t,"stone_dark",S,R,E,C,y*.78,1.42,.14,.2,1.45,.1,0,0,.05,new K(.86,.9,.95),n),this.addLocal(t,"gold",S,R,E,C,y*.78,.72,.14,.54,.12,.16,0,0,.05,void 0,n),this.addLocal(t,"log",S,R,E,C,y*.78,.42,.14,.13,.52,.13,0,0,.05,s,n);this.addCollider(S,E,1.2);const b=[[60.1,62.9,-.4],[48.1,54.5,.35],[42.3,68.8,-.6]];for(const[y,P,I]of b){const N=this.getHeight(y,P);t.add("log",y,N+3.2,P,.24,6.4,.24,0,0,0,s,n),t.add("gold",y,N+6.52,P,.42,.3,.42,0,0,0,void 0,n),t.add("gold",y,N+6.2,P,2.1,.14,.14,0,I,0,void 0,n);const H=Math.cos(I),G=Math.sin(I),Z=y+.88*H,J=P-.88*G;t.add("banner",Z,N+5,J,1.65,2.25,.1,0,I,0,r,n),this.addCollider(y,P,.35)}}buildBridge(){const t=this.bridge;if(!t)return;const e=this.decorBuilder,i=new ei("mirror-bridge-11"),n=Math.atan2(t.dirX,t.dirZ),s="bridge",r=new K(.74,.68,.6),o=Math.ceil(t.length/.98),l=t.length/o;for(let u=0;u<o;u++){const h=(u+.5)*l,f=t.x+t.dirX*h,d=t.z+t.dirZ*h,g=i.range(.82,1.04);e.add(u%6===3?"log":"planks",f,t.deckY-.11,d,t.halfWidth*2+i.range(-.1,.12),.22,l+.06,0,n+i.range(-.012,.012),0,new K(g,g*.96,g*.88),s)}for(const u of[-1,1])this.addLocal(e,"log",t.x,t.deckY,t.z,n,u*(t.halfWidth-.42),-.35,t.length/2,.34,.42,t.length,0,0,0,r,s);const c=[.35,t.length*.34,t.length*.67,t.length-.35];for(const u of[-1,1]){for(const h of c){const f=u*(t.halfWidth-.18),[d,g]=this.localPoint(t.x,t.z,n,f,h),x=t.deckY+1.55,p=Math.min(this.rawHeight(d,g)-.2,t.deckY-.25),m=Math.ceil((x-p)/1.5),M=(x-p)/m;for(let v=0;v<m;v++)e.add("log",d,p+(v+.5)*M,g,.23,M+.02,.23,0,0,0,r,s);e.add("lantern",d,x+.25,g,.36,.44,.36,0,0,0,void 0,s),this.addCollider(d,g,.34)}for(let h=0;h<c.length-1;h++){const f=c[h],d=c[h+1],g=Math.ceil((d-f)/1.4);for(let x=0;x<g;x++){const p=f+(x+.5)*(d-f)/g,m=u*(t.halfWidth-.18),[M,v]=this.localPoint(t.x,t.z,n,m,p);e.add("log",M,t.deckY+1.25,v,.17,.17,(d-f)/g+.05,0,n,0,r,s),x%2===0&&e.add("log",M,t.deckY+.55,v,.16,.16,(d-f)/g+.05,0,n,0,r,s),x%2===0&&this.addCollider(M,v,.3)}}}for(const u of[-1.25,t.length+1.25])for(const h of[-1,0,1]){const[f,d]=this.localPoint(t.x,t.z,n,h*1.45,u),g=this.getHeight(f,d);e.add("brick",f,g+.07,d,1.36,.16,1.2,0,n,0,new K(.88,.88,.8),s)}for(const u of[-2.9,t.length+2.9])for(const h of[-1,1]){const[f,d]=this.localPoint(t.x,t.z,n,h*3.15,u),g=this.getHeight(f,d);e.add("log",f,g+1,d,.24,2,.24,0,0,0,r,s),e.add("lantern",f,g+2.2,d,.42,.5,.42,0,0,0,void 0,s),this.addCollider(f,d,.3)}}addRuneRing(t,e,i,n,s=.07){const r=new ta(t,e,96,1),o=new rn({color:i,transparent:!0,opacity:n,blending:je,depthWrite:!1,side:He,toneMapped:!0}),l=new oe(r,o);return l.rotation.x=-Math.PI/2,l.position.set(this.arena.x,this.arenaY+s,this.arena.z),l.renderOrder=3,l.userData.baseOpacity=n,this.scene.add(l),this.runeMats.push(o),this.runeRings.push(l),l}buildArena(){const t=this.decorBuilder,e=new ei("emberhorn-court-88"),i=this.arena.x,n=this.arena.z,s=this.arenaY,r=new K(.9,.9,.86),o=new K(.8,.82,.85),l="court";this.addRuneRing(8.25,8.72,16748354,.62),this.addRuneRing(13.2,13.44,16743738,.32),this.addRuneRing(2.25,2.5,16752720,.4);for(let R=0;R<8;R++){const C=R/8*Mt+Math.PI/8;t.add("lantern",i+Math.cos(C)*10.55,s+.07,n+Math.sin(C)*10.55,.88,.06,.88,0,C+Math.PI/4,0,new K(1,.5,.28),l)}for(let R=0;R<18;R++){const C=e.range(0,Mt),b=e.range(6,19),y=i+Math.cos(C)*b,P=n+Math.sin(C)*b,I=e.range(.28,.9);t.add(e.chance(.5)?"stone_dark":"basalt",y,s+I*.25,P,I*e.range(.8,1.6),I*.55,I,e.range(-.3,.3),e.range(0,Mt),e.range(-.25,.25),new K().setScalar(e.range(.78,1.02)),l)}this.arenaGlow=new tl(16744250,this.arenaGlowBase,40,2),this.arenaGlow.position.set(i,s+4.2,n),this.scene.add(this.arenaGlow),this.path[this.path.length-1];let c=this.path.length-1;for(let R=this.path.length-1;R>=0;R--){const C=this.path[R];if(Math.hypot(C.x-i,C.z-n)>=16.2){c=R;break}}const u=this.path[c],h=i-u.x,f=n-u.z,d=Math.hypot(h,f)||1,g=h/d,x=f/d,p=Math.atan2(g,x),m=s,M=u.x,v=u.z;this.gate={x:M,z:v,y:m,yaw:p,dirX:g,dirZ:x};const _=5;for(const R of[-1,1]){const C=R*_;this.addLocal(t,"stone_dark",M,m,v,p,C,.62,0,3.25,1.24,3.4,0,0,0,r,l);for(let N=0;N<4;N++){const H=1.24+(N+.5)*3.35;this.addLocal(t,N===2?"brick":"stone_dark",M,m,v,p,C,H,0,2.18,3.36,2.72,0,0,0,r,l)}this.addLocal(t,"rune",M,m,v,p,C,5.65,0,2.28,.95,2.84,0,0,0,void 0,l),this.addLocal(t,"rune",M,m,v,p,C,12.15,0,2.28,.85,2.84,0,0,0,void 0,l),this.addLocal(t,"stone_dark",M,m,v,p,C+R*1.3,1.4,0,1.3,2.8,3.25,0,0,0,o,l),this.addLocal(t,"stone_dark",M,m,v,p,C+R*1.15,3.7,0,.9,1.8,2.95,0,0,0,o,l),this.addLocal(t,"brick",M,m,v,p,C,14.86,0,2.9,.88,3.35,0,0,0,r,l),this.addLocal(t,"gold",M,m,v,p,C,15.48,0,.72,.35,.72,0,0,0,void 0,l);const[b,y]=this.localPoint(M,v,p,C,0);this.addCollider(b,y,1.75);const[P,I]=this.localPoint(M,v,p,C+R*1.2,0);this.addCollider(P,I,1.2)}this.addLocal(t,"stone_dark",M,m,v,p,0,17.42,0,12.3,2.1,2.95,0,0,0,r,l),this.addLocal(t,"brick",M,m,v,p,0,18.65,0,13.7,.56,3.4,0,0,0,r,l),this.addLocal(t,"stone_dark",M,m,v,p,4.9,19.48,0,1.9,1.2,2.6,0,0,.1,o,l),this.addLocal(t,"stone_dark",M,m,v,p,-5.9,19.25,.2,1.25,.65,2.1,.2,0,-.25,o,l),this.addLocal(t,"gold",M,m,v,p,0,19.05,0,5.4,.26,3,0,0,0,void 0,l),this.addLocal(t,"rune",M,m,v,p,0,17.42,1.55,3.8,1.25,.16,0,0,0,void 0,l),this.addLocal(t,"rune",M,m,v,p,0,17.42,-1.55,3.8,1.25,.16,0,0,0,void 0,l);for(const R of[-1,1])this.addLocal(t,"gold",M,m,v,p,R*3.55,16.42,.2,1.4,.14,.14,0,0,0,void 0,l),this.addLocal(t,"banner",M,m,v,p,R*3.55,14.8,.18,1.22,3.1,.12,0,0,0,void 0,l),this.addLocal(t,"banner",M,m,v,p,R*3.55,14.8,-.18,1.22,3.1,.12,0,0,0,void 0,l);for(const R of[-1,1])for(const C of[2,-1.6]){const[b,y]=this.localPoint(M,v,p,R*7.6,C),P=this.getHeight(b,y);t.add("stone_dark",b,P+.55,y,.9,1.1,.9,0,.2,0,r,l),t.add("basalt",b,P+1.3,y,1.25,.5,1.25,0,.2,0,o,l),t.add("ember",b,P+1.62,y,.75,.25,.75,0,.2,0,void 0,l),this.addCollider(b,y,.65)}const S=Math.atan2(v-n,M-i),E=[11.8,8.4,13.6,6.6,10.4,9,12.8,7.3];for(let R=0;R<8;R++){const C=S+Math.PI/8+R/8*Mt,b=17.9,y=i+Math.cos(C)*b,P=n+Math.sin(C)*b,I=E[R],N=C+Math.PI/4;t.add("stone_dark",y,s+.65,P,3,1.3,3,0,N,0,r,l);const H=I-1.6,G=Math.max(2,Math.round(H/2.6)),Z=H/G;for(let J=0;J<G;J++){const Y=1.3+(J+.5)*Z,ct=1-J*.035,mt=J===Math.floor(G*.55);t.add(mt?"rune":J===G-1&&I>9?"stone_dark":"basalt",y,s+Y,P,1.92*ct,Z+.02,2.12*ct,0,N,0,r,l)}if(I>9)t.add("gold",y,s+I+.16,P,1.35,.26,1.5,0,N,0,void 0,l),t.add("lantern",y,s+I+.66,P,.45,.62,.45,0,N,0,new K(1,.58,.32),l);else{t.add("basalt",y+.5,s+I+.25,P-.35,1.25,.95,1.4,.26,N,.34,o,l);for(let J=0;J<3;J++){const Y=y+1.6+J*.35,ct=P+.5-J*.55;t.add("basalt",Y,s+.28,ct,.8-J*.15,.55,.75-J*.12,.2,N+J,.2,o,l)}}this.addCollider(y,P,1.45)}this.buildDragonGraveyard(i-20.5,n+9.5,.72)}buildDragonGraveyard(t,e,i){const n=this.decorBuilder,s="graveyard",r=this.getHeight(t,e),o=new K(.98,.93,.82),l=new K(.22,.2,.18),c=4.6,u=r+1.25;for(let f=0;f<6;f++){const d=-5.6+f*2.05,g=.86+Math.sin(f/5*Math.PI)*.25,x=c*g;this.addLocal(n,"bone",t,u,e,i,0,x,d,1.7,.46,.52,0,0,0,o,s);for(const p of[-1,1])for(let m=0;m<4;m++){const M=(m+.5)*.41,v=p*x*Math.sin(M),_=x*Math.cos(M);this.addLocal(n,"bone",t,u,e,i,v,_,d,x*.43,.44,.5,0,0,-p*M,o,s)}this.addLocal(n,"bone",t,u,e,i,0,x+.6,d+.8,.55,1.1,.62,.2,0,0,o,s)}for(let f=0;f<8;f++)this.addLocal(n,"bone",t,u,e,i,0,.1,-6.2+f*1.7,.7,.66,1.8,0,0,0,o,s);const h=7.2;this.addLocal(n,"bone",t,u,e,i,0,1,h,3.4,2.3,3.1,.05,0,0,o,s),this.addLocal(n,"bone",t,u,e,i,0,.35,h+2.15,2.2,1.15,2.3,.1,0,0,o,s),this.addLocal(n,"stone_dark",t,u,e,i,0,.32,h+2.3,2.35,.3,1.9,0,0,0,l,s);for(const f of[-1,1])this.addLocal(n,"basalt",t,u,e,i,f*.88,1.42,h+1.55,.62,.4,.26,0,0,0,l,s),this.addLocal(n,"bone",t,u,e,i,f*1.65,2.35,h-.4,.64,2.2,.64,0,0,f*.72,o,s),this.addLocal(n,"bone",t,u,e,i,f*2.4,3.6,h-.9,.46,2,.46,.2,0,f*.2,o,s),this.addLocal(n,"bone",t,u,e,i,f*2.8,4.75,h-1.35,.3,1.3,.3,.3,0,-f*.45,o,s);for(let f=0;f<9;f++){const d=f/9*Mt,g=6.4+f%3*.8,x=t+Math.cos(d)*g,p=e+Math.sin(d)*g,m=this.getHeight(x,p);n.add(f%2?"stone_dark":"bone",x,m+.2,p,.7+f%3*.22,.42,.8,.2,d,.2,f%2?l:o,s)}}makeSignTexture(t,e){const i=document.createElement("canvas");i.width=1024,i.height=300;const n=i.getContext("2d");n.clearRect(0,0,1024,300),n.textAlign="center",n.textBaseline="middle";const s=n.createLinearGradient(0,0,0,300);s.addColorStop(0,"rgba(14, 17, 18, 0.86)"),s.addColorStop(1,"rgba(10, 12, 13, 0.92)"),n.fillStyle=s,n.fillRect(18,22,988,256),n.strokeStyle="rgba(215, 177, 108, 0.82)",n.lineWidth=3,n.strokeRect(28,32,968,236),n.strokeStyle="rgba(215, 177, 108, 0.35)",n.lineWidth=1,n.strokeRect(38,42,948,216),n.fillStyle="#d7b16c";for(const[o,l]of[[28,32],[996,32],[28,268],[996,268]])n.beginPath(),n.arc(o,l,5,0,Mt),n.fill();n.font='900 124px "Songti SC", "STSong", "Noto Serif SC", "SimSun", serif',n.letterSpacing="12px",n.shadowColor="rgba(0,0,0,0.75)",n.shadowBlur=12,n.shadowOffsetY=5,n.fillStyle="#f5e9d2",n.fillText(t,512,137),n.shadowBlur=0,n.shadowOffsetY=0,n.font='600 30px "Cinzel", "Times New Roman", serif',n.letterSpacing="6px",n.fillStyle="#d2ab6a",n.fillText(e.toUpperCase(),512,228);const r=new ir(i);return r.colorSpace=ii,r.anisotropy=4,r}placeSign(t,e,i,n,s,r,o=4.6,l=!0){const c=this.decorBuilder,u=o/3.4,h="signs",f=new K(.72,.67,.58);c.add("log",i,r,n,o+.55,u+.34,.32,0,s,0,f,h),c.add("gold",i,r+u/2+.27,n,o+.76,.14,.42,0,s,0,void 0,h),c.add("gold",i,r-u/2-.27,n,o+.76,.14,.42,0,s,0,void 0,h);for(const m of l?[-1,1]:[]){const[M,v]=this.localPoint(i,n,s,m*o*.34,0),_=this.getHeight(M,v),S=r+u*.28,E=Math.max(1,Math.ceil((S-_)/1.55));for(let R=0;R<E;R++){const C=(S-_)/E;c.add("log",M,_+(R+.5)*C,v,.28,C+.03,.28,0,0,0,f,h)}this.addCollider(M,v,.32)}const d=new rn({map:this.makeSignTexture(t,e),transparent:!0,side:He,toneMapped:!1,depthWrite:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),g=new oe(new Mn(o*.98,o*.98/1024*300),d),x=Math.sin(s),p=Math.cos(s);g.position.set(i+x*.19,r,n+p*.19),g.rotation.y=s,g.renderOrder=2,this.scene.add(g)}buildSigns(){const t=[["赤枫谷","Ember Maple Vale",.7,-4.3,4.4],["古树岭","Elderwood Rise",.48,4.3,4.6],["雾隐营地","Hunters’ Rest",.045,-4.7,4.4]];for(const[e,i,n,s,r]of t){const o=ne(Math.round(n*(this.path.length-1)),2,this.path.length-3),l=this.path[o],c=this.path[o-2],u=this.path[o+2];let h=u.x-c.x,f=u.z-c.z;const d=Math.hypot(h,f)||1;h/=d,f/=d;const g=f,x=-h,p=l.x+g*s,m=l.z+x*s,M=this.getHeight(p,m)+3.55,v=Math.atan2(l.x-p,l.z-m);this.placeSign(e,i,p,m,v,M,r)}if(this.gate){const e=this.gate,i=1.62,n=e.x-e.dirX*i,s=e.z-e.dirZ*i;this.placeSign("烬角王庭","Court of the Emberhorn",n,s,e.yaw+Math.PI,e.y+17.42,6.6,!1)}}buildPickups(){const t=new re({color:5209409,roughness:.85}),e=new re({color:7315538,roughness:.85}),i=new re({color:16756828,emissive:12077590,emissiveIntensity:.65,roughness:.42,metalness:.05}),n=new re({color:16768924,emissive:16753214,emissiveIntensity:1.35,roughness:.3,metalness:.05}),s=new Zo({map:this.scoutTexture,color:16757339,transparent:!0,opacity:.2,blending:je,depthWrite:!1,fog:!1}),r=new Ai(1,1,1),o=[.235,.47,.655,.815];for(let l=0;l<o.length;l++){let c=o[l],u=this.pathPointAt(c),h=l%2===0?1:-1,f=0,d=0,g=0;for(let v=0;v<8;v++){const _=ne(Math.round(c*(this.path.length-1)),3,this.path.length-4);u=this.path[_];const S=this.path[_+2].x-this.path[_-2].x,E=this.path[_+2].z-this.path[_-2].z,R=Math.hypot(S,E)||1;if(f=u.x+E/R*3.9*h,d=u.z+-S/R*3.9*h,g=this.getHeight(f,d),g>ka+.8&&!this.isOnBridge(f,d))break;c+=.025,h=-h}const x=new te;x.position.set(f,g,d),x.userData.baseY=g;const p=new oe(r,t);p.scale.set(.13,1.05,.13),p.position.y=.54,x.add(p);for(const[v,_,S,E,R]of[[-.3,.45,0,.85,.2],[.3,.58,.05,-.85,.4],[.05,.36,-.28,.6,1.5]]){const C=new oe(r,e);C.scale.set(.62,.11,.24),C.position.set(v,_,S),C.rotation.set(0,R,E),x.add(C)}for(let v=0;v<6;v++){const _=v/6*Mt,S=new oe(r,i);S.scale.set(.2,.36,.18),S.position.set(Math.cos(_)*.3,1.04+.06*Math.cos(v*2),Math.sin(_)*.3),S.rotation.set(.42*Math.sin(_),_,.62*Math.cos(_)),x.add(S)}const m=new oe(r,n);m.scale.setScalar(.22),m.position.y=1.12,x.add(m);const M=new gc(s);M.scale.set(1.35,1.35,1),M.position.y=1.05,x.add(M);for(let v=0;v<5;v++){const _=v/5*Mt,S=new oe(r,n);S.scale.set(.1,.07,.1),S.position.set(Math.cos(_)*.82,.1,Math.sin(_)*.82),x.add(S)}this.scene.add(x),this.pickups.push({kind:"flower",name:"炎晶花",pos:new A(f,g+1.2,d),group:x,collected:!1,phase:l*1.7})}}buildEnvironment(){this.hemi=new $d(13034226,5526079,1.12),this.scene.add(this.hemi),this.sun=new Lc(16765602,3.6),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.left=-58,this.sun.shadow.camera.right=58,this.sun.shadow.camera.top=58,this.sun.shadow.camera.bottom=-58,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=230,this.sun.shadow.bias=-35e-5,this.sun.shadow.normalBias=.045,this.scene.add(this.sun),this.scene.add(this.sun.target),this.fill=new Lc(8826326,.68),this.fill.position.set(55,38,-42),this.scene.add(this.fill);const t=`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,e=`
      precision highp float;
      uniform vec3 uZenith;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform vec3 uGround;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      uniform float uTime;
      varying vec3 vDir;
      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }
      float vnoise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash21(i), b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      float fbm(vec2 p) {
        float s = 0.0, a = 0.5;
        for (int i = 0; i < 4; i++) {
          s += a * vnoise(p);
          p = p * 2.03 + vec2(17.3, 9.1);
          a *= 0.5;
        }
        return s;
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(uHorizon, uMid, smoothstep(-0.02, 0.24, h));
        col = mix(col, uZenith, smoothstep(0.16, 0.86, h));
        col = mix(col, uGround, smoothstep(0.0, -0.28, h));
        col += uHorizon * 0.16 * exp(-abs(h) * 11.0);
        float sd = max(dot(d, normalize(uSunDir)), 0.0);
        col += uSunColor * (pow(sd, 1600.0) * 17.0 + pow(sd, 90.0) * 0.52 + pow(sd, 9.0) * 0.19);
        float band = smoothstep(-0.015, 0.15, h) * (1.0 - smoothstep(0.62, 0.97, h));
        vec2 uv = d.xz / (abs(h) + 0.22) * 0.85 + vec2(uTime * 0.006, uTime * 0.0035);
        float n = fbm(uv + fbm(uv * 0.5 + vec2(4.1, 2.7)) * 0.85);
        float cloud = smoothstep(0.57, 0.8, n) * band;
        vec3 ccol = mix(vec3(0.31, 0.33, 0.44), vec3(1.0, 0.72, 0.54), 0.3 + 0.7 * pow(sd, 2.0));
        ccol = mix(ccol, vec3(1.0, 0.93, 0.82), smoothstep(0.68, 0.9, n) * 0.6);
        col = mix(col, ccol, cloud * 0.58);
        gl_FragColor = vec4(col, 1.0);
      }`;this.skyMat=new Ne({uniforms:{uZenith:{value:new K("#17486f")},uMid:{value:new K("#4f8aa8")},uHorizon:{value:new K("#ffb172")},uGround:{value:new K("#66776d")},uSunColor:{value:new K("#ffd79a")},uSunDir:{value:this.sunDir.clone()},uTime:{value:0}},vertexShader:t,fragmentShader:e,side:hi,depthWrite:!1,depthTest:!1,fog:!1}),this.sky=new oe(new Al(1,40,24),this.skyMat),this.sky.frustumCulled=!1,this.sky.renderOrder=-1e3,this.scene.add(this.sky);const i=new Zo({map:this.scoutTexture,color:16761731,transparent:!0,opacity:.62,blending:je,depthWrite:!1,depthTest:!0,fog:!1});this.sunSprite=new gc(i),this.sunSprite.scale.set(120,120,1),this.scene.add(this.sunSprite);const n=`
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,s=`
      precision highp float;
      uniform float uTime;
      uniform vec3 uDeep;
      uniform vec3 uShallow;
      uniform vec3 uSkyLow;
      uniform vec3 uSkyHigh;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      varying vec3 vWorld;
      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y);
      }
      float vnoise(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
                   mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      void main() {
        vec2 p = vWorld.xz;
        float t = uTime;
        float w1 = sin(p.x * 0.55 + t * 0.9) + sin(p.z * 0.47 - t * 0.7) + sin((p.x + p.z) * 0.31 + t * 0.45);
        float w2 = cos(p.x * 0.32 - t * 0.6 + p.z * 0.18) + cos(p.z * 0.66 + t * 0.8 - p.x * 0.11);
        vec3 n = normalize(vec3(w1 * 0.07 + w2 * 0.025, 1.0, w2 * 0.07 - w1 * 0.02));
        vec3 v = normalize(cameraPosition - vWorld);
        float fres = pow(1.0 - max(dot(v, n), 0.0), 3.2);
        float ndl = max(dot(n, uSunDir), 0.0);
        vec3 base = mix(uDeep, uShallow, clamp(0.34 + 0.08 * (w1 + w2) + 0.2 * ndl, 0.0, 1.0));
        vec3 r = reflect(-v, n);
        vec3 sky = mix(uSkyLow, uSkyHigh, clamp(r.y * 1.25, 0.0, 1.0));
        vec3 col = mix(base, sky, clamp(fres * 0.92 + 0.12, 0.0, 0.86));
        col += pow(max(dot(r, uSunDir), 0.0), 110.0) * vec3(1.0, 0.72, 0.42) * 2.2;
        col += pow(max(dot(r, uSunDir), 0.0), 9.0) * vec3(0.2, 0.11, 0.05);
        float spark = pow(vnoise(p * 1.7 + vec2(t * 0.35, -t * 0.28)), 6.0) * smoothstep(0.08, 0.55, fres);
        col += vec3(1.0, 0.84, 0.62) * spark * 0.8;
        float foam = smoothstep(0.88, 0.98, sin(p.x * 1.35 + sin(p.z * 0.8 + t * 0.4) * 2.2 + t * 0.45) * 0.5 + 0.5);
        col += vec3(0.42, 0.52, 0.48) * foam * 0.11;
        float alpha = clamp(mix(0.81, 0.96, fres), 0.0, 1.0);
        float dist = length(cameraPosition - vWorld);
        float fog = 1.0 - exp(-dist * dist * uFogDensity * uFogDensity);
        col = mix(col, uFogColor, fog);
        gl_FragColor = vec4(col, alpha);
      }`;this.waterMat=new Ne({uniforms:{uTime:{value:0},uDeep:{value:new K("#0b3741")},uShallow:{value:new K("#23868b")},uSkyLow:{value:new K("#f3b480")},uSkyHigh:{value:new K("#5b93b4")},uSunColor:{value:new K("#ffd59a")},uSunDir:{value:this.sunDir.clone()},uFogColor:{value:this.scene.fog.color.clone()},uFogDensity:{value:this.scene.fog.density}},vertexShader:n,fragmentShader:s,transparent:!0,depthWrite:!1,side:He}),this.water=new oe(new Mn(440,440,1,1),this.waterMat),this.water.rotation.x=-Math.PI/2,this.water.position.set(0,ka,0),this.water.renderOrder=1,this.water.frustumCulled=!1,this.scene.add(this.water),this.buildFarMountains(),this.buildClouds(),this.buildBirds(),this.buildAtmosphere()}buildFarMountains(){const t=new ei("far-ridges-14"),e=[],i=new K("#496870"),n=new K("#668286"),s=new K("#8b9f9c"),r=new K("#e4e7dc"),o=21;for(let h=0;h<o;h++){const f=h/o*Mt+t.range(-.12,.12),d=t.range(142,215),g=Math.cos(f)*d,x=Math.sin(f)*d,p=Math.max(0,Math.cos(f)*-.7+Math.sin(f)*-.7),m=t.range(46,86)+p*32,M=m*t.range(.52,.72),v=5,_=[.3,.25,.2,.15,.1];let S=-12,E=M;for(let R=0;R<v;R++){const C=m*_[R],b=E*(R===v-1?.12:.76),y=new Tl(b,E,C,4,1,!1);y.rotateY(Math.PI/4+t.range(-.16,.16)),y.translate(g+t.range(-3.5,3.5),S+C/2,x+t.range(-3.5,3.5));const P=y.getAttribute("position"),I=new Float32Array(P.count*3),N=R<2?i:R<4?n:m>92?r:s;for(let H=0;H<P.count;H++){const G=(P.getY(H)-S)/C,Z=N.clone().lerp(R>=3&&m>100?r:s,jt(G*.35+R*.09));I[H*3]=Z.r,I[H*3+1]=Z.g,I[H*3+2]=Z.b}y.setAttribute("color",new be(I,3)),e.push(y),S+=C,E=b}}const l=Qg(e,!1);for(const h of e)h.dispose();if(!l)return;const c=new Ec({vertexColors:!0,flatShading:!0}),u=new oe(l,c);u.name="far-mountains",u.frustumCulled=!1,this.farGroup.add(u),this.scene.add(this.farGroup)}buildClouds(){const t=new ei("chunky-clouds-3"),e=220,i=new Ai(1,1,1),n=new Ec({color:16777215,emissive:7692622,emissiveIntensity:.4,transparent:!0,opacity:.9,depthWrite:!1,fog:!1}),s=new jo(i,n,e);s.name="voxel-clouds",s.frustumCulled=!1,s.renderOrder=-30;const r=new Oe,o=new K;let l=0;for(let c=0;c<32&&l<e-6;c++){const u=t.range(0,Mt),h=t.range(110,270),f=Math.cos(u)*h,d=Math.sin(u)*h,g=t.range(62,105)+h*.08,x=t.int(4,6);for(let p=0;p<x&&l<e;p++){const m=t.range(13,26),M=t.range(2.4,4.8),v=t.range(8,17);r.position.set(f+t.range(-18,18),g+t.range(-2.4,2.4),d+t.range(-10,10)),r.scale.set(m,M,v),r.rotation.set(0,t.range(-.4,.4),0),r.updateMatrix(),s.setMatrixAt(l,r.matrix);const _=.9+Math.sin(u-2.3)*.06+t.range(-.03,.03);o.setRGB(_,_*.9,_*.8),s.setColorAt(l,o),l++}}s.count=l,s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),this.cloudMesh=s,this.scene.add(s)}buildBirds(){const t=new ei("crag-birds-2"),e=new rn({color:2569263,side:He}),i=new Ai(1,1,1);for(let n=0;n<8;n++){const s=new te,r=new te,o=new te,l=new oe(i,e),c=new oe(i,e);l.scale.set(1.25,.055,.34),l.position.x=-.625,c.scale.set(1.25,.055,.34),c.position.x=.625,r.add(l),o.add(c),s.add(r,o),s.scale.setScalar(t.range(.75,1.3)),this.scene.add(s),this.birds.push({group:s,wingL:r,wingR:o,a:t.range(0,Mt),r:t.range(36,86),y:t.range(32,58),speed:t.range(.055,.1)*(t.chance(.5)?1:-1),phase:t.range(0,Mt)})}}buildAtmosphere(){const t=new ei("spirit-lights-77"),e=[],i=(p,m,M,v,_,S)=>{for(let E=0;E<v;E++){const R=t.range(0,Mt),C=t.range(_,S);e.push({x0:p+Math.cos(R)*C,z0:m+Math.sin(R)*C,y0:M+t.range(.8,6),r:t.range(.5,2.6),speed:t.range(.3,1),phase:t.range(0,Mt)})}};i(this.ancientTree.x,this.ancientTree.z,this.ancientTree.y,44,4,12),i(this.arena.x,this.arena.z,this.arenaY,34,8,25),i(this.camp.x,this.camp.z,this.campY,12,3,10);for(let p=0;p<38;p++){const m=t.range(-78,78),M=eo(m)+t.range(-9,9);e.push({x0:M,z0:m,y0:Math.max(ka+.4,this.rawHeight(M,m)+.7),r:t.range(.5,2.3),speed:t.range(.25,.8),phase:t.range(0,Mt)})}for(let p=0;p<44;p++){const m=t.range(-75,75),M=t.range(-75,75);e.push({x0:m,z0:M,y0:this.rawHeight(m,M)+t.range(.8,3.4),r:t.range(.5,2.2),speed:t.range(.25,.75),phase:t.range(0,Mt)})}const n=new Float32Array(e.length*3),s=new Float32Array(e.length*3),r=[new K("#ffe6a4"),new K("#bfffc6"),new K("#9df5e1"),new K("#ffd07a")];for(let p=0;p<e.length;p++){n[p*3]=e[p].x0,n[p*3+1]=e[p].y0,n[p*3+2]=e[p].z0;const m=r[p%r.length];s[p*3]=m.r,s[p*3+1]=m.g,s[p*3+2]=m.b}const o=new De;o.setAttribute("position",new be(n,3)),o.setAttribute("color",new be(s,3));const l=new $o({size:.48,map:this.scoutTexture,transparent:!0,opacity:.82,blending:je,depthWrite:!1,vertexColors:!0,sizeAttenuation:!0,fog:!1});this.fireflies=new Qo(o,l),this.fireflies.frustumCulled=!1,this.fireflies.renderOrder=5,this.scene.add(this.fireflies),this.fireflyData=e;const c=34;this.scoutflyData=[];for(let p=0;p<c;p++)this.scoutflyData.push({t:.045+p/c*.92,offset:(p%2===0?1:-1)*(.9+p%5*.38),lift:2.1+p%4*.38,speed:.007+p%3*.002,phase:t.range(0,Mt)});const u=new Float32Array(c*3),h=new Float32Array(c*3),f=new K("#ffe096"),d=new K("#8cf4df");for(let p=0;p<c;p++){const m=p%3===0?d:f;h[p*3]=m.r,h[p*3+1]=m.g,h[p*3+2]=m.b}const g=new De;g.setAttribute("position",new be(u,3)),g.setAttribute("color",new be(h,3));const x=new $o({size:.62,map:this.scoutTexture,transparent:!0,opacity:.9,blending:je,depthWrite:!1,vertexColors:!0,sizeAttenuation:!0,fog:!1});this.scoutflies=new Qo(g,x),this.scoutflies.frustumCulled=!1,this.scoutflies.renderOrder=5,this.scene.add(this.scoutflies)}finalizeDecor(){if(this.decorFinalized)return;const t=this.terrainBuilder.build(this.scene,this.materials),e=this.decorBuilder.build(this.scene,this.materials);this.instanceCount=t.instances+e.instances+this.grassCount,this.drawCallsBefore=t.meshes+e.meshes,this.decorFinalized=!0}update(t,e,i,n){if(this.timeAcc=e,this.lastPlayerPos.copy(i),this.windUniform.value=e,this.skyMat&&(this.skyMat.uniforms.uTime.value=e,this.sky.position.copy(n),this.sunSprite.position.copy(n).addScaledVector(this.sunDir,520),this.waterMat.uniforms.uTime.value=e,this.cloudMesh&&(this.cloudMesh.rotation.y=e*.0022)),this.sun){const s=Math.round(i.x/2)*2,r=Math.round(i.z/2)*2;this.sun.position.set(s+this.sunDir.x*95,this.sunDir.y*95,r+this.sunDir.z*95),this.sun.target.position.set(s,0,r),this.sun.target.updateMatrixWorld()}if(this.campfire){const s=this.campfire;s.light.intensity=50+Math.sin(e*11.3)*8+Math.sin(e*19.7)*4;for(let r=0;r<s.flames.length;r++){const o=s.flames[r],l=o.userData.phase,c=o.userData.base;o.position.y=.18+Math.abs(Math.sin(e*5.2+l))*.62+r*.045,o.scale.set(c*(.6+.35*Math.sin(e*7.5+l)),c*(.8+1.15*Math.abs(Math.sin(e*5.5+l))),c*(.6+.35*Math.cos(e*6.1+l))),o.rotation.y=e*1.2+l}}this.arenaGlow&&(this.arenaGlow.intensity=this.arenaGlowBase*(.82+.18*Math.sin(e*2.1))+this.arenaHeat*95);for(let s=0;s<this.runeMats.length;s++){const r=this.runeMats[s],o=r.userData.baseOpacity??r.opacity;r.userData.baseOpacity===void 0&&(r.userData.baseOpacity=r.opacity),r.opacity=o*(.76+.24*Math.sin(e*1.8+s*1.3))+this.arenaHeat*.18}for(const s of this.birds){s.a+=s.speed*t,s.group.position.set(Math.cos(s.a)*s.r,s.y+Math.sin(s.a*2+s.phase)*3.2,-8+Math.sin(s.a)*s.r),s.group.rotation.y=-s.a+(s.speed<0?Math.PI:0);const r=Math.sin(e*4.6+s.phase)*.42;s.wingL.rotation.z=.16+r,s.wingR.rotation.z=-.16-r}if(this.fireflies){const s=this.fireflies.geometry.getAttribute("position");for(let r=0;r<this.fireflyData.length;r++){const o=this.fireflyData[r];s.setXYZ(r,o.x0+Math.cos(e*o.speed+o.phase)*o.r+Math.sin(e*.7+o.phase)*.7,o.y0+Math.sin(e*1.15+o.phase*2)*.62,o.z0+Math.sin(e*o.speed*.83+o.phase)*o.r)}s.needsUpdate=!0}if(this.scoutflies){const s=this.scoutflies.geometry.getAttribute("position");for(let r=0;r<this.scoutflyData.length;r++){const o=this.scoutflyData[r],c=(.035+((o.t-.035+e*o.speed)%.94+.94)%.94)*(this.path.length-1),u=Math.floor(c),h=Math.min(this.path.length-1,u+1),f=this.path[u],d=this.path[h],g=c-u,x=kt(f.x,d.x,g),p=kt(f.z,d.z,g),m=d.x-f.x,M=d.z-f.z,v=Math.hypot(m,M)||1,_=o.offset+Math.sin(e*.8+o.phase)*.5;s.setXYZ(r,x+M/v*_+Math.cos(e*.5+o.phase)*.35,kt(f.y,d.y,g)+o.lift+Math.sin(e*1.6+o.phase)*.42,p+-m/v*_+Math.sin(e*.45+o.phase)*.35)}s.needsUpdate=!0}for(const s of this.pickups){if(s.collected)continue;const r=s.group.userData.baseY??s.group.position.y;s.group.userData.baseY===void 0&&(s.group.userData.baseY=r),s.group.position.y=r+Math.sin(e*1.5+s.phase)*.07,s.group.rotation.y+=t*.35}}}class ph{points;geo;mat;particles=[];max;pos;col;size;alpha;scaleUniform={value:800};constructor(t,e,i,n){this.max=e,this.geo=new De,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.geo.setAttribute("position",new be(this.pos,3).setUsage(tn)),this.geo.setAttribute("aColor",new be(this.col,3).setUsage(tn)),this.geo.setAttribute("aSize",new be(this.size,1).setUsage(tn)),this.geo.setAttribute("aAlpha",new be(this.alpha,1).setUsage(tn)),this.geo.setDrawRange(0,0),this.mat=new Ne({uniforms:{uScale:this.scaleUniform,uSoft:{value:i?.25:.55}},vertexShader:`
        attribute float aSize;
        attribute float aAlpha;
        attribute vec3 aColor;
        varying float vAlpha;
        varying vec3 vColor;
        uniform float uScale;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aSize * uScale / max(0.12, -mv.z), 1.0, 240.0);
          vColor = aColor;
          vAlpha = aAlpha;
        }`,fragmentShader:`
        precision highp float;
        varying float vAlpha;
        varying vec3 vColor;
        uniform float uSoft;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          if (d > 0.5) discard;
          float a = smoothstep(0.5, uSoft, d) * vAlpha;
          gl_FragColor = vec4(vColor, a);
        }`,transparent:!0,depthWrite:!1,blending:i?je:Bn}),this.points=new Qo(this.geo,this.mat),this.points.name=n,this.points.frustumCulled=!1,this.points.renderOrder=i?8:7,t.add(this.points)}setScale(t){this.scaleUniform.value=t}emit(t){this.particles.length>=this.max&&this.particles.shift(),this.particles.push(t)}update(t){const e=this.particles;let i=0;for(let n=0;n<e.length&&i<this.max;n++){const s=e[n];if(s.life-=t,s.life<=0)continue;s.vy-=s.gravity*t;const r=Math.max(0,1-s.drag*t);s.vx*=r,s.vz*=r,s.vy*=r,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,e[i++]=s;const o=1-s.life/s.maxLife,l=i-1;this.pos[l*3]=s.x,this.pos[l*3+1]=s.y,this.pos[l*3+2]=s.z;const c=kt(1,s.grow,o);this.size[l]=s.size*c,this.col[l*3]=s.r,this.col[l*3+1]=s.g,this.col[l*3+2]=s.b;const u=o<.12?o/.12:Math.pow(1-(o-.12)/.88,1.35);this.alpha[l]=Math.max(0,u)*s.alpha}e.length=i,this.geo.setDrawRange(0,i),this.geo.getAttribute("position").needsUpdate=!0,this.geo.getAttribute("aColor").needsUpdate=!0,this.geo.getAttribute("aSize").needsUpdate=!0,this.geo.getAttribute("aAlpha").needsUpdate=!0}}class h1{lines;geo;pos;col;parts=[];max;constructor(t,e){this.max=e,this.geo=new De,this.pos=new Float32Array(e*6),this.col=new Float32Array(e*6),this.geo.setAttribute("position",new be(this.pos,3).setUsage(tn)),this.geo.setAttribute("color",new be(this.col,3).setUsage(tn)),this.geo.setDrawRange(0,0);const i=new tu({vertexColors:!0,transparent:!0,opacity:.95,blending:je,depthWrite:!1,toneMapped:!0});this.lines=new Xd(this.geo,i),this.lines.name="spark-streaks",this.lines.frustumCulled=!1,this.lines.renderOrder=8,t.add(this.lines)}emit(t,e,i,n,s,r,o,l,c,u,h,f=6,d=.5){this.parts.length>=this.max&&this.parts.shift(),this.parts.push({x:t,y:e,z:i,vx:n,vy:s,vz:r,life:o,maxLife:o,stretch:h,r:l,g:c,b:u,gravity:f,drag:d})}update(t){const e=this.parts;let i=0;for(let n=0;n<e.length&&i<this.max;n++){const s=e[n];if(s.life-=t,s.life<=0)continue;s.vy-=s.gravity*t;const r=Math.max(0,1-s.drag*t);s.vx*=r,s.vy*=r,s.vz*=r,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,e[i]=s;const o=Math.min(1,s.life/s.maxLife*1.8),l=i*6;this.pos[l]=s.x,this.pos[l+1]=s.y,this.pos[l+2]=s.z,this.pos[l+3]=s.x-s.vx*s.stretch,this.pos[l+4]=s.y-s.vy*s.stretch,this.pos[l+5]=s.z-s.vz*s.stretch,this.col[l]=s.r*o,this.col[l+1]=s.g*o,this.col[l+2]=s.b*o,this.col[l+3]=s.r*o*.15,this.col[l+4]=s.g*o*.15,this.col[l+5]=s.b*o*.15,i++}e.length=i,this.geo.setDrawRange(0,i*2),this.geo.getAttribute("position").needsUpdate=!0,this.geo.getAttribute("color").needsUpdate=!0}}const mh=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,gh=`
  precision highp float;
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    float edge = sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265);
    edge = pow(max(edge, 0.0), 0.78);
    float radial = smoothstep(0.0, 0.42, vUv.y) * smoothstep(1.0, 0.82, vUv.y);
    float hot = smoothstep(0.52, 0.88, vUv.y) * edge;
    float streaks = 0.82 + 0.18 * sin(vUv.x * 67.0 + sin(vUv.x * 23.0 + 1.7) * 2.2);
    float a = (radial * edge * 0.62 + hot * 0.74) * streaks * uOpacity;
    vec3 col = mix(uColor, vec3(1.0, 0.97, 0.9) * 1.65, hot * 0.62);
    gl_FragColor = vec4(col * (1.25 + hot * 0.95), a);
  }`;function u1(){const e=[],i=[],n=[];for(let r=0;r<=36;r++){const o=r/36,l=(o-.5)*2.42,c=.7+.11*Math.pow(Math.abs(Math.cos(l*1.2)),1.4)-.04*Math.abs(Math.sin(l));for(const u of[c,1])e.push(Math.sin(l)*u,0,Math.cos(l)*u),i.push(o,u===c?0:1);if(r<36){const u=r*2;n.push(u,u+1,u+2,u+1,u+3,u+2)}}const s=new De;return s.setAttribute("position",new he(e,3)),s.setAttribute("uv",new he(i,2)),s.setIndex(n),s.computeVertexNormals(),s}function d1(a=28){const t=[0,0,0],e=[0],i=[0],n=[];for(let r=0;r<=a;r++){const l=(r/a-.5)*2;t.push(Math.sin(l)*1,0,Math.cos(l)*1),e.push(1),i.push(l)}for(let r=1;r<=a;r++)n.push(0,r,r+1);const s=new De;return s.setAttribute("position",new he(t,3)),s.setAttribute("aRad",new he(e,1)),s.setAttribute("aSide",new he(i,1)),s.setIndex(n),s}const xh=`
  attribute float aRad;
  attribute float aSide;
  varying float vRad;
  varying float vSide;
  varying vec2 vUv2;
  void main() {
    vRad = aRad; vSide = aSide; vUv2 = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`,_h=`
  precision highp float;
  uniform vec3 uColor;
  uniform float uProgress;
  uniform float uTime;
  uniform float uOpacity;
  varying float vRad;
  varying float vSide;
  varying vec2 vUv2;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  float circleAlpha(float r) {
    float edgeOuter = smoothstep(1.0, 0.955, r);
    float edge = smoothstep(0.915, 0.95, r) * edgeOuter;
    float inside = smoothstep(uProgress + 0.006, uProgress - 0.018, r);
    float outside = 1.0 - inside;
    float scanPhase = sin((r * 13.0 - uTime * 4.6) * 3.14159265);
    float scan = smoothstep(0.6, 1.0, scanPhase) * 0.1 * inside;
    float center = smoothstep(0.055, 0.035, r) * 0.8;
    return edge * 0.95 + inside * 0.2 + outside * 0.055 + scan + center;
  }
  float coneAlpha(float rad, float side) {
    float edgeSide = smoothstep(0.86, 0.965, abs(side));
    float edgeArc = smoothstep(0.93, 0.975, rad) * smoothstep(1.0, 0.992, rad);
    float inside = smoothstep(uProgress + 0.006, uProgress - 0.018, rad);
    float outside = 1.0 - inside;
    float wave = smoothstep(0.65, 1.0, sin((rad * 11.0 - uTime * 4.8) * 3.14159265)) * 0.1 * inside;
    float rootGlow = smoothstep(0.16, 0.0, rad) * 0.35;
    return inside * 0.18 + outside * 0.05 + edgeSide * (1.0 - smoothstep(0.9, 1.0, rad)) * 0.85 + edgeArc * 0.88 + wave + rootGlow;
  }
  void main() {
    float a;
    if (uOpacity < -0.5 || vUv2.x > 10.0) discard;
    #ifdef CONE_MODE
      a = coneAlpha(clamp(vRad, 0.0, 1.0), clamp(vSide, -1.0, 1.0));
    #else
      float r = length(vUv2 - 0.5) * 2.0;
      if (r > 1.0) discard;
      a = circleAlpha(r);
    #endif
    if (a < 0.004) discard;
    gl_FragColor = vec4(uColor * (1.0 + a * 0.8), a * uOpacity);
  }`;class f1{scene;hot;soft;streak;rng=new ei("combat-fx-3");slashGeo=u1();sectorGeos={};circleGeo=(()=>{const t=new Mn(2,2);return t.rotateX(-Math.PI/2),t.setAttribute("aRad",new he(new Float32Array(t.attributes.position.count),1)),t.setAttribute("aSide",new he(new Float32Array(t.attributes.position.count),1)),t})();slashes=[];travels=[];waves=[];teleHandles=new Set;ambientClock=0;smokeClock=0;leafClock=0;worldRef=null;scale=800;constructor(t){this.scene=t,this.hot=new ph(t,1e3,!0,"hot-particles"),this.soft=new ph(t,520,!1,"soft-particles"),this.streak=new h1(t,320)}resize(t,e){this.scale=t*.5/Math.tan(e*Math.PI/180/2),this.hot.setScale(this.scale),this.soft.setScale(this.scale)}burst(t,e={}){const{count:i=16,colors:n=["#ffb347","#ff7a2e","#ffe2a0"],speed:s=[2,7],up:r=2.5,size:o=[.12,.32],life:l=[.35,.8],gravity:c=5,drag:u=1.2,grow:h=.5,alpha:f=1,spread:d=.3,variance:g=.55}=e,x=n.map(p=>new K(p));for(let p=0;p<i;p++){const m=this.rng.range(0,Mt),M=this.rng.range(-.3,1.2),v=this.rng.range(s[0],s[1]),_=x[p%x.length],S=1+this.rng.range(0,g);this.hot.emit({x:t.x+this.rng.range(-d,d),y:t.y+this.rng.range(-d*.5,d),z:t.z+this.rng.range(-d,d),vx:Math.cos(m)*Math.cos(M)*v,vy:Math.sin(M)*v+r*.35,vz:Math.sin(m)*Math.cos(M)*v,life:this.rng.range(l[0],l[1]),maxLife:l[1],size:this.rng.range(o[0],o[1]),grow:h,r:_.r*S,g:_.g*S,b:_.b*S,alpha:f,gravity:c,drag:u})}}dust(t,e=10,i=2.5,n="#b6a17f"){const s=new K(n);for(let r=0;r<e;r++){const o=this.rng.range(0,Mt),l=this.rng.range(0,i),c=this.rng.range(.8,1.7);this.soft.emit({x:t.x+Math.cos(o)*l,y:t.y+this.rng.range(.1,.7),z:t.z+Math.sin(o)*l,vx:Math.cos(o)*this.rng.range(.4,1.5),vy:this.rng.range(.5,1.6),vz:Math.sin(o)*this.rng.range(.4,1.5),life:c,maxLife:c,size:this.rng.range(.7,1.45),grow:1.8,r:s.r,g:s.g,b:s.b,alpha:this.rng.range(.2,.4),gravity:-.15,drag:1.3})}}dustRing(t,e,i=18,n="#bca585"){const s=new K(n);for(let r=0;r<i;r++){const o=r/i*Mt+this.rng.range(-.22,.22),l=e*this.rng.range(.72,1.04),c=this.rng.range(.9,2.7),u=this.rng.range(.65,1.25);this.soft.emit({x:t.x+Math.cos(o)*l,y:t.y+this.rng.range(.05,.32),z:t.z+Math.sin(o)*l,vx:Math.cos(o)*c,vy:this.rng.range(.25,1.05),vz:Math.sin(o)*c,life:u,maxLife:u,size:this.rng.range(.55,1.05),grow:2.1,r:s.r,g:s.g,b:s.b,alpha:this.rng.range(.24,.42),gravity:-.08,drag:1.4})}}streaks(t,e,i=12,n={}){const{colors:s=["#ffd38f","#ff9a48","#fff2d8"],speed:r=[5,14],life:o=[.18,.45],stretch:l=.032,spread:c=.6,gravity:u=6,drag:h=.45,spreadRadius:f=.22}=n,d=e.clone().normalize(),g=Math.abs(d.y)>.9?new A(1,0,0):new A(0,1,0),x=new A().crossVectors(d,g).normalize(),p=new A().crossVectors(d,x),m=s.map(M=>new K(M));for(let M=0;M<i;M++){const v=Math.sqrt(this.rng.next())*c,_=this.rng.range(0,Mt),S=d.x*Math.cos(v)+(x.x*Math.cos(_)+p.x*Math.sin(_))*Math.sin(v),E=d.y*Math.cos(v)+(x.y*Math.cos(_)+p.y*Math.sin(_))*Math.sin(v),R=d.z*Math.cos(v)+(x.z*Math.cos(_)+p.z*Math.sin(_))*Math.sin(v),C=this.rng.range(r[0],r[1]),b=m[M%m.length],y=this.rng.range(1.25,2.3);this.streak.emit(t.x+this.rng.range(-f,f),t.y+this.rng.range(-f,f),t.z+this.rng.range(-f,f),S*C,E*C,R*C,this.rng.range(o[0],o[1]),b.r*y,b.g*y,b.b*y,l*this.rng.range(.75,1.25),u,h)}}gather(t,e,i=["#9ffff0","#ffe2a1","#ffffff"],n=3){const s=i.map(r=>new K(r));for(let r=0;r<n;r++){const o=this.rng.range(0,Mt),l=this.rng.range(e*.7,e),c=t.y+this.rng.range(-.5,1.15),u=this.rng.range(-1.4,1.4),h=s[r%s.length],f=this.rng.range(1.2,2),d=this.rng.range(.28,.5);this.hot.emit({x:t.x+Math.cos(o)*l,y:c,z:t.z+Math.sin(o)*l,vx:-Math.cos(o)*l*3.5-Math.sin(o)*u,vy:this.rng.range(.35,1.7),vz:-Math.sin(o)*l*3.5+Math.cos(o)*u,life:d,maxLife:d,size:this.rng.range(.065,.16),grow:.55,r:h.r*f,g:h.g*f,b:h.b*f,alpha:.95,gravity:-.35,drag:1.6})}}impactFlash(t,e="#ffe2a6",i=1){const n=new K(e),s=.13;this.hot.emit({x:t.x,y:t.y,z:t.z,vx:0,vy:0,vz:0,life:s,maxLife:s,size:.5*i,grow:2.8,r:n.r*2.5,g:n.g*2.5,b:n.b*2.5,alpha:1,gravity:0,drag:0})}smoke(t,e="#8d8580",i=1){const n=new K(e),s=this.rng.range(2.2,3.6);this.soft.emit({x:t.x+this.rng.range(-.25,.25),y:t.y,z:t.z+this.rng.range(-.25,.25),vx:this.rng.range(-.25,.25)+.25,vy:this.rng.range(.65,1.15)*i,vz:this.rng.range(-.2,.3),life:s,maxLife:s,size:this.rng.range(.5,.8),grow:2.7,r:n.r,g:n.g,b:n.b,alpha:this.rng.range(.14,.26),gravity:-.12,drag:.4})}fireBurst(t,e,i=.38,n=6){for(let s=0;s<n;s++){const r=this.rng.range(-i,i),o=this.rng.range(5.5,9.5),l=e.x*Math.cos(r)-e.z*Math.sin(r),c=e.x*Math.sin(r)+e.z*Math.cos(r),u=this.rng.range(.3,.62),h=this.rng.chance(.4);this.hot.emit({x:t.x+this.rng.range(-.3,.3),y:t.y+this.rng.range(-.2,.5),z:t.z+this.rng.range(-.3,.3),vx:l*o,vy:this.rng.range(.2,1.4),vz:c*o,life:u,maxLife:u,size:this.rng.range(.3,h?.72:.5),grow:1.7,r:h?2.1:1.7,g:h?1.05:.42,b:h?.36:.1,alpha:.95,gravity:-.9,drag:1})}}spawnSlash(t,e,i={}){const{range:n=3.4,heavy:s=!1,dir:r=1,color:o=s?"#89fff0":"#c9fff3",tilt:l=-.2}=i,c=new te,u=[],h=s?2:1;for(let d=0;d<h;d++){const g=new Ne({uniforms:{uColor:{value:new K(o)},uOpacity:{value:.9}},vertexShader:mh,fragmentShader:gh,transparent:!0,depthWrite:!1,blending:je,side:He}),x=new oe(this.slashGeo,g);x.scale.setScalar(d===0?1:.72),x.rotation.x=d===0?-.08:.1,x.position.y=d===0?0:.12,x.renderOrder=9,c.add(x),u.push(g)}c.position.set(t.x,t.y,t.z),c.rotation.y=e+r*.55,c.rotation.x=l,c.scale.setScalar(n*.82),this.scene.add(c),this.slashes.push({group:c,mats:u,t:0,life:s?.42:.27,range:n,sweep:r*-1.5,yaw:e+r*.55,tilt:l});const f=new K(o);for(let d=0;d<(s?12:6);d++){const g=e+r*this.rng.range(-.75,.95),x=n*this.rng.range(.62,.96),p=this.rng.range(.18,.36),m=this.rng.range(1.4,2.4);this.hot.emit({x:t.x+Math.sin(g)*x,y:t.y+this.rng.range(-.15,.32),z:t.z+Math.cos(g)*x,vx:Math.cos(g)*this.rng.range(.8,2.6)*r,vy:this.rng.range(.2,1.6),vz:-Math.sin(g)*this.rng.range(.8,2.6)*r,life:p,maxLife:p,size:this.rng.range(.045,.12),grow:.45,r:f.r*m,g:f.g*m,b:f.b*m,alpha:.9,gravity:1.6,drag:1.4})}}spawnShockwave(t,e,i="#ff9145",n=.55,s=.6,r=.16){const o=new ta(1-r,1,72,1),l=new rn({color:i,transparent:!0,opacity:.86,blending:je,depthWrite:!1,side:He}),c=new oe(o,l);c.rotation.x=-Math.PI/2,c.position.copy(t),c.position.y+=.12,c.scale.setScalar(s),c.renderOrder=6,this.scene.add(c);const u=new ta(.38,1,72,1),h=new rn({color:i,transparent:!0,opacity:.24,blending:je,depthWrite:!1,side:He}),f=new oe(u,h);f.rotation.x=-Math.PI/2,f.position.copy(c.position),f.position.y-=.012,f.scale.setScalar(s*1.02),f.renderOrder=5,this.scene.add(f),this.waves.push({mesh:c,mat:l,halo:f,haloMat:h,t:0,life:n,from:s,to:e,baseOpacity:.86})}spawnTravelingSlash(t,e,i=13.5,n=30,s="#8ffff0"){const r=new te,o=[],l=[s,"#ffe2a1","#fff4d6"];for(let c=0;c<3;c++){const u=new Ne({uniforms:{uColor:{value:new K(l[c])},uOpacity:{value:.92}},vertexShader:mh,fragmentShader:gh,transparent:!0,depthWrite:!1,blending:je,side:He}),h=new oe(this.slashGeo,u);h.rotation.x=-Math.PI/2,h.scale.setScalar(c===0?1:c===1?.72:.46),h.position.y=c===0?0:c===1?.32:.55,h.renderOrder=9,r.add(h),o.push(u)}r.position.set(t.x,t.y+.75,t.z),r.rotation.y=e,r.scale.set(2.3,2.8,2.3),this.scene.add(r),this.travels.push({group:r,mats:o,t:0,life:i/n,speed:n,dirX:Math.sin(e),dirZ:Math.cos(e)})}spawnTelegraph(t){const e=t.color??16739117,i={uColor:{value:new K(e)},uProgress:{value:0},uTime:{value:0},uOpacity:{value:.9}};let n;if(t.shape==="circle"){const r=new Ne({uniforms:i,vertexShader:xh,fragmentShader:_h,transparent:!0,depthWrite:!1,blending:je,side:He});n=new oe(this.circleGeo,r),n.rotation.x=-Math.PI/2,n.position.set(t.x,t.y+.085,t.z),n.scale.set(t.radius??4.5,1,t.radius??4.5)}else{const r=new Ne({uniforms:i,vertexShader:xh,fragmentShader:_h,transparent:!0,depthWrite:!1,blending:je,side:He});if(r.defines={CONE_MODE:1},n=new oe(this.sectorGeos.sector??(this.sectorGeos.sector=d1(30)),r),n.position.set(t.x,t.y+.09,t.z),n.rotation.y=t.yaw??0,n.scale.set(t.length??10,1,t.length??10),n.userData.halfAngle=t.halfAngle??.35,t.halfAngle!==void 0){const o=t.halfAngle.toFixed(3);this.sectorGeos[o]||(this.sectorGeos[o]=p1(t.halfAngle)),n.geometry=this.sectorGeos[o]}}n.renderOrder=4,n.frustumCulled=!1,this.scene.add(n);const s={mesh:n,setProgress:r=>{i.uProgress.value=jt(r)},remove:()=>{this.scene.remove(n),n.material.dispose(),this.teleHandles.delete(s)}};return this.teleHandles.add(s),s}update(t,e,i,n){for(const s of this.teleHandles){const r=s.mesh.material.uniforms;r.uTime.value=e}for(let s=this.slashes.length-1;s>=0;s--){const r=this.slashes[s];r.t+=t;const o=jt(r.t/r.life),l=r.range*(.82+xs(o)*.36);r.group.scale.setScalar(l),r.group.rotation.y=r.yaw+r.sweep*xs(o);const c=Math.pow(1-o,1.35);for(let u=0;u<r.mats.length;u++)r.mats[u].uniforms.uOpacity.value=c*(u===0?.92:.55);if(o>=1){this.scene.remove(r.group);for(const u of r.mats)u.dispose();this.slashes.splice(s,1)}}for(let s=this.waves.length-1;s>=0;s--){const r=this.waves[s];r.t+=t;const o=jt(r.t/r.life),l=kt(r.from,r.to,xs(o));r.mesh.scale.set(l,l,1),r.mat.opacity=r.baseOpacity*Math.pow(1-o,1.6),r.halo.scale.set(l*1.08,l*1.08,1),r.haloMat.opacity=.24*Math.pow(1-o,1.25),o>=1&&(this.scene.remove(r.mesh),r.mesh.geometry.dispose(),r.mat.dispose(),this.scene.remove(r.halo),r.halo.geometry.dispose(),r.haloMat.dispose(),this.waves.splice(s,1))}for(let s=this.travels.length-1;s>=0;s--){const r=this.travels[s];r.t+=t;const o=jt(r.t/r.life);r.group.position.x+=r.dirX*r.speed*t,r.group.position.z+=r.dirZ*r.speed*t;const l=(1-Math.pow(o,2.5))*.96,c=[.98,.56,.3];for(let h=0;h<r.mats.length;h++)r.mats[h].uniforms.uOpacity.value=l*(c[h]??.3);r.group.scale.set(2.3+o*.3,2.8+o*.2,2.3+o*.3);const u=this.rng.chance(.55)?[1.1,2.1,1.9]:[2.2,1.65,.85];for(let h=0;h<2;h++){const f=this.rng.range(.2,.42);this.hot.emit({x:r.group.position.x-r.dirX*this.rng.range(.2,2.8)+this.rng.range(-1.1,1.1),y:r.group.position.y+this.rng.range(.25,2.35),z:r.group.position.z-r.dirZ*this.rng.range(.2,2.8)+this.rng.range(-.8,.8),vx:-r.dirX*this.rng.range(.6,2)+this.rng.range(-.5,.5),vy:this.rng.range(.1,.9),vz:-r.dirZ*this.rng.range(.6,2)+this.rng.range(-.5,.5),life:f,maxLife:f,size:this.rng.range(.05,.15),grow:.45,r:u[0]*(.5+.45*o),g:u[1]*(.5+.45*o),b:u[2]*(.5+.45*o),alpha:.85,gravity:.6,drag:.8})}if(o>=1){this.scene.remove(r.group);for(const h of r.mats)h.dispose();this.travels.splice(s,1)}}this.hot.update(t),this.soft.update(t),this.streak.update(t)}updateAmbient(t,e,i,n,s){if(this.worldRef=i,!s)return;if(this.ambientClock+=t,this.ambientClock>.16){this.ambientClock=0;const l=this.rng.range(0,Mt),c=this.rng.range(3,15),u=n.x+Math.cos(l)*c,h=n.z+Math.sin(l)*c,f=n.y+this.rng.range(.8,4.5),d=this.rng.range(2.2,4),g=this.rng.chance(.55);this.hot.emit({x:u,y:f,z:h,vx:this.rng.range(-.25,.25),vy:this.rng.range(.05,.3),vz:this.rng.range(-.25,.25),life:d,maxLife:d,size:this.rng.range(.035,.08),grow:.7,r:g?1.5:.72,g:g?1.05:1.25,b:g?.52:1,alpha:this.rng.range(.25,.6),gravity:-.02,drag:.2})}const r=i.campfire;if(r&&Math.hypot(n.x-r.pos.x,n.z-r.pos.z)<55&&(this.smokeClock+=t,this.smokeClock>.16)){this.smokeClock=0,this.smoke(new A(r.pos.x,r.pos.y+1.3,r.pos.z),"#786f6c",1);for(let c=0;c<2;c++){const u=this.rng.range(.7,1.5);this.hot.emit({x:r.pos.x+this.rng.range(-.28,.28),y:r.pos.y+this.rng.range(.85,1.3),z:r.pos.z+this.rng.range(-.28,.28),vx:this.rng.range(-.45,.55),vy:this.rng.range(.9,2.1),vz:this.rng.range(-.35,.4),life:u,maxLife:u,size:this.rng.range(.035,.085),grow:.45,r:2.4,g:1.15,b:.38,alpha:.9,gravity:-.25,drag:.3})}}if(Math.hypot(n.x-i.arena.x,n.z-i.arena.z)<64&&(this.leafClock+=t,this.leafClock>.11)){this.leafClock=0;const l=this.rng.range(0,Mt),c=this.rng.range(4,17),u=this.rng.pick(["#a94b25","#c36a33","#d99048","#89361f"]),h=new K(u),f=this.rng.range(3.2,5.5);this.soft.emit({x:n.x+Math.cos(l)*c,y:n.y+this.rng.range(4,8),z:n.z+Math.sin(l)*c,vx:this.rng.range(-.6,.3),vy:this.rng.range(-.65,-.35),vz:this.rng.range(.2,.8),life:f,maxLife:f,size:this.rng.range(.13,.26),grow:1,r:h.r*1.15,g:h.g*1.15,b:h.b*1.15,alpha:.85,gravity:.05,drag:.1})}}}function p1(a,t=20){const e=[0,0,0],i=[0],n=[0],s=[];for(let o=0;o<=t;o++){const l=(o/t-.5)*2,c=l*a;e.push(Math.sin(c)*1,0,Math.cos(c)*1),i.push(1),n.push(l)}for(let o=1;o<=t;o++)s.push(0,o,o+1);const r=new De;return r.setAttribute("position",new he(e,3)),r.setAttribute("aRad",new he(i,1)),r.setAttribute("aSide",new he(n,1)),r.setIndex(s),r}const m1=`
  attribute float aAlpha;
  varying vec2 vUv;
  varying float vAlpha;
  void main() {
    vUv = uv;
    vAlpha = aAlpha;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`,g1=`
  precision highp float;
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uTime;
  varying vec2 vUv;
  varying float vAlpha;
  void main() {
    float along = clamp(vUv.x, 0.0, 1.0);
    float side = smoothstep(0.38, 1.0, vUv.y);
    float sheen = smoothstep(0.86, 0.985, vUv.y);
    float streak = 0.78 + 0.22 * sin(along * 118.0 + vUv.y * 17.0 + uTime * 9.0);
    float a = vAlpha * side * (0.36 + 0.64 * streak) * (0.52 + 0.48 * sheen) * uOpacity;
    vec3 col = mix(uColor, vec3(1.0, 0.97, 0.9) * 1.35, sheen * 0.36);
    gl_FragColor = vec4(col * (0.9 + side * 0.85 + sheen * 0.95), a);
  }`;class x1{scene;mesh;geo;mat;pos;uv;alpha;samples=[];max=30;color=new K("#9ffff2");intensity=1;constructor(t){this.scene=t,this.pos=new Float32Array(this.max*2*3),this.uv=new Float32Array(this.max*2*2),this.alpha=new Float32Array(this.max*2);const e=[];for(let i=0;i<this.max-1;i++){const n=i*2,s=n+1,r=n+2,o=n+3;e.push(n,r,s,s,r,o)}this.geo=new De,this.geo.setAttribute("position",new be(this.pos,3).setUsage(tn)),this.geo.setAttribute("uv",new be(this.uv,2).setUsage(tn)),this.geo.setAttribute("aAlpha",new be(this.alpha,1).setUsage(tn)),this.geo.setIndex(e),this.geo.setDrawRange(0,0),this.mat=new Ne({uniforms:{uColor:{value:this.color},uOpacity:{value:1},uTime:{value:0}},vertexShader:m1,fragmentShader:g1,transparent:!0,depthWrite:!1,blending:je,side:He}),this.mesh=new oe(this.geo,this.mat),this.mesh.name="weapon-trail",this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,t.add(this.mesh)}push(t,e,i){this.samples.push({tip:t.clone(),base:e.clone(),t:i}),this.samples.length>this.max&&this.samples.shift()}clear(){this.samples.length=0,this.geo.setDrawRange(0,0)}update(t,e,i,n=1){for(;this.samples.length&&t-this.samples[0].t>e;)this.samples.shift();this.color.copy(i),this.intensity=n,this.mat.uniforms.uTime.value=t,this.mat.uniforms.uOpacity.value=n;const s=this.samples.length;if(s<2){this.geo.setDrawRange(0,0);return}for(let r=0;r<s;r++){const o=this.samples[r],l=jt((t-o.t)/e),c=Math.pow(1-l,1.15)*Math.min(1,.35+l*7),u=1-l,h=r*2;this.pos[h*3]=o.base.x,this.pos[h*3+1]=o.base.y,this.pos[h*3+2]=o.base.z,this.pos[(h+1)*3]=o.tip.x,this.pos[(h+1)*3+1]=o.tip.y,this.pos[(h+1)*3+2]=o.tip.z,this.uv[h*2]=u,this.uv[h*2+1]=0,this.uv[(h+1)*2]=u,this.uv[(h+1)*2+1]=1,this.alpha[h]=c,this.alpha[h+1]=c}this.geo.setDrawRange(0,(s-1)*6),this.geo.getAttribute("position").needsUpdate=!0,this.geo.getAttribute("uv").needsUpdate=!0,this.geo.getAttribute("aAlpha").needsUpdate=!0}}const gn={ty:0,tp:0,tr:0,arx:-.3,arz:.14,alx:.06,alz:-.08,wx:.5,wz:.06,ll:0,lr:0,llz:0,lrz:0,hx:.02,hy:0,by:0},ms=(a,t={})=>({t:a,...gn,...t}),li=(a,t,e,i={})=>{const n=i.arx??gn.arx,s=i.arz??gn.arz;return ms(a,{...i,arx:n,arz:s,wx:t-n,wz:e})},vh=[{duration:.42,hitTime:.175,lunge:.85,keys:[ms(0),li(.26,.32,-.28,{ty:.9,tp:-.05,tr:-.04,arx:-1.25,arz:.62,alx:.5,alz:-.25,ll:-.25,lr:.24,by:-.06,hy:-.28}),li(.52,.58,.4,{ty:-.9,tp:.1,tr:.06,arx:-1.4,arz:-.3,alx:-.35,alz:-.42,ll:-.18,lr:.32,by:-.08,hy:-.12}),li(.76,.42,.28,{ty:-.42,tp:.04,arx:-1.08,arz:-.1,ll:-.08,lr:.14,by:-.03}),ms(1)]},{duration:.4,hitTime:.16,lunge:.72,keys:[li(0,.42,.25,{ty:-.25,tp:.03,arx:-1.05,arz:-.08}),li(.27,.3,.3,{ty:-.95,tp:.05,arx:-1.25,arz:-.5,alx:.22,alz:-.28,ll:.2,lr:-.2,hy:.28,by:-.04}),li(.52,.55,-.28,{ty:1,tp:-.06,arx:-1.4,arz:.82,alx:-.42,alz:-.3,ll:.14,lr:.26,hy:.12,by:-.07}),li(.76,.4,-.15,{ty:.42,tp:.03,arx:-1.05,arz:.22,ll:.08,lr:.1,by:-.03}),ms(1)]},{duration:.58,hitTime:.265,lunge:1.15,keys:[li(0,.42,.18,{ty:.18,tp:.02,arx:-1.05,arz:.2}),li(.33,-1.15,-.08,{ty:.48,tp:-.28,tr:-.04,arx:-2.45,arz:-.26,alx:-.92,alz:.22,ll:-.24,lr:.3,by:.22,hx:-.18}),li(.54,1.85,-.06,{ty:-.35,tp:.35,tr:.04,arx:-1.08,arz:-.2,alx:.18,alz:-.25,ll:-.38,lr:.44,by:-.14,hx:.1}),li(.78,1.1,.02,{ty:-.15,tp:.1,arx:-.8,arz:-.05,ll:-.16,lr:.2,by:-.04}),ms(1)]}],Mh={duration:.78,hitTime:.31,lunge:1.4,keys:[li(0,-.95,-.1,{ty:.42,tp:-.1,tr:-.03,arx:-2.3,arz:-.26,alx:-1,alz:.18,ll:-.26,lr:.3,hx:-.06,hy:-.1,by:-.08}),li(.24,-1.25,-.18,{ty:.78,tp:-.22,tr:-.06,arx:-2.5,arz:-.38,alx:-1.3,alz:.28,ll:-.3,lr:.32,by:.1,hx:-.1,hy:-.16}),li(.45,1.95,0,{ty:-.9,tp:.33,tr:.08,arx:-1.12,arz:-.3,alx:.25,alz:-.25,ll:-.38,lr:.45,by:-.18,hy:.08}),li(.68,1.45,.04,{ty:-.45,tp:.13,arx:-.9,arz:-.1,ll:-.2,lr:.24,by:-.06}),ms(1)]},_1=[[0,.06],[.2,.09],[.4,.15],[.65,.22],[.9,.24],[1.1,.28],[1.35,.47],[1.5,.62],[1.7,.74],[1.85,.81],[2,.84],[2.2,.87],[2.4,.86],[2.6,.8],[2.8,.67],[3,.5],[3.2,.35],[3.4,.12],[3.6,.01],[Mt,0]],v1=[[0,.04],[.3,.03],[2.8,0],[2.97,.24],[3.2,.44],[3.4,.59],[3.6,.75],[3.8,.84],[4,.87],[4.2,.86],[4.4,.83],[4.6,.78],[4.84,.58],[5,.43],[5.1,.31],[5.25,.26],[5.5,.22],[5.7,.16],[5.86,.06],[6,.01],[Mt,0]];function M1(a,t){for(let e=1;e<a.length;e++)if(t<=a[e][0]){const[i,n]=a[e-1],[s,r]=a[e],o=(t-i)/Math.max(1e-5,s-i);return jt(o)*(r-n)+n}return 0}const yh=new Ai(1,1,1);class y1{root=new te;pos=new A;rollG=new te;modelG=new te;torso=new te;headG=new te;armL=new te;armR=new te;weaponG=new te;legL=new te;legR=new te;capeSegs=[];scarfTails=[];emblem;rng=new ei("hunter-rig-17");maxHp=120;hp=120;maxStamina=100;stamina=100;potions=3;state="idle";stateTime=0;heavyPower=0;heavyCharging=!1;facingYaw=Math.PI;invulnerable=0;hurtInvuln=0;comboTimer=0;comboStep=-1;comboQueued=!1;attackStep=0;attackHitDone=!1;attackPower=0;attackDef=vh[0];attackHeavy=!1;attackLungeLeft=0;lungeDoneTime=.3;rollDir=new Pt;rollDistance=0;healApplied=!1;regenDelay=0;prevHeavy=!1;stepAcc=0;cur={...gn};runPhase=0;knockX=0;knockZ=0;chargeTick=0;world;effects;audio;callbacks;bodyMats;trail;edgeMat;gemMat;trailColor=new K("#9ffff2");lightTrailColor=new K("#a8fff3");coolColor=new K("#4bd9c7");warmColor=new K("#ffc16c");trailTip=new A;trailBase=new A;glowRelease=0;flinch=0;chargeFxTimer=0;chargeRingTimer=0;dodgeBuffer=0;backSword;hatPlume;shadowBlob;weaponOut=!1;combatGrace=0;rollSpin=Mt;rollDustTimer=0;shadowScale=1;shadowOpacity=.82;shadowNormal=new A(0,1,0);shadowQuat=new Vn;upAxis=new A(0,1,0);constructor(t,e,i,n,s){this.world=e,this.effects=i,this.audio=n,this.callbacks=s,this.root.name="hunter",this.root.add(this.rollG),this.rollG.position.y=1.12,this.rollG.add(this.modelG),this.modelG.position.y=-1.12;const r={armor:new re({color:3821660,roughness:.36,metalness:.72}),armorDark:new re({color:1516589,roughness:.46,metalness:.62}),armorLight:new re({color:8100258,roughness:.3,metalness:.78}),gold:new re({color:13871710,roughness:.28,metalness:.9}),bronze:new re({color:10840641,roughness:.34,metalness:.82}),leather:new re({color:6307884,roughness:.82,metalness:.03}),leatherDark:new re({color:3417372,roughness:.86,metalness:.02}),cloth:new re({color:10760486,roughness:.84,metalness:.02}),clothDark:new re({color:6496283,roughness:.9}),clothLight:new re({color:13785916,roughness:.82}),fur:new re({color:14141352,roughness:.96}),furDark:new re({color:9206885,roughness:.95}),skin:new re({color:12289380,roughness:.76}),hair:new re({color:2826523,roughness:.92}),blade:new re({color:13359839,roughness:.2,metalness:.96}),bladeDark:new re({color:7769497,roughness:.3,metalness:.9}),edge:new re({color:14090232,emissive:4970951,emissiveIntensity:.55,roughness:.22,metalness:.7}),gem:new re({color:9436392,emissive:4581584,emissiveIntensity:1.7,roughness:.25}),eye:new re({color:1381139,roughness:.4}),wood:new re({color:4994084,roughness:.82,metalness:.04})};this.bodyMats={cloth:r.cloth,gold:r.gold},this.edgeMat=r.edge,this.gemMat=r.gem;const o=(h,f,d,g,x,p,m,M,v=0,_=0,S=0)=>{const E=new oe(yh,f);return E.scale.set(d,g,x),E.position.set(p,m,M),E.rotation.set(v,_,S),E.castShadow=!0,E.receiveShadow=!0,h.add(E),E};this.torso.position.y=1.02,this.modelG.add(this.torso),o(this.torso,r.leather,.62,.3,.41,0,.1,0),o(this.torso,r.armor,.78,.68,.46,0,.46,0),o(this.torso,r.armorLight,.52,.3,.09,0,.55,.26),o(this.torso,r.gold,.3,.06,.11,0,.66,.275),o(this.torso,r.gem,.1,.14,.06,0,.51,.315),o(this.torso,r.leather,.74,.1,.49,0,.16,0),o(this.torso,r.gold,.18,.16,.07,0,.16,.255),o(this.torso,r.fur,.96,.2,.58,0,.84,0),o(this.torso,r.fur,.36,.16,.24,-.32,.92,.1,.05,.2,-.1),o(this.torso,r.fur,.3,.13,.22,.36,.93,.08,-.05,-.25,.12),o(this.torso,r.cloth,.3,.42,.07,0,-.12,.225,.08,0,0),o(this.torso,r.gold,.3,.05,.085,0,-.33,.245,.08,0,0),o(this.torso,r.cloth,.26,.42,.31,-.31,-.09,.02,0,0,.12),o(this.torso,r.cloth,.26,.42,.31,.31,-.09,.02,0,0,-.12),o(this.torso,r.armorDark,.28,.12,.34,-.31,.08,.02),o(this.torso,r.armorDark,.28,.12,.34,.31,.08,.02);for(const h of[-1,1])o(this.torso,r.armorDark,.38,.34,.56,h*.6,.83,0),o(this.torso,r.armorLight,.3,.14,.62,h*.62,.98,0),o(this.torso,r.gold,.07,.36,.58,h*.8,.83,0),o(this.torso,r.fur,.32,.1,.55,h*.57,.68,0),o(this.torso,r.armorLight,.09,.22,.09,h*.82,1.06,-.05,0,0,h*-.25);this.headG.position.set(0,1.02,0),this.torso.add(this.headG),o(this.headG,r.skin,.4,.4,.4,0,.16,0),o(this.headG,r.armorDark,.48,.2,.48,0,.42,-.02),o(this.headG,r.armor,.52,.12,.52,0,.3,-.04),o(this.headG,r.armorDark,.1,.34,.42,-.25,.26,-.01),o(this.headG,r.armorDark,.1,.34,.42,.25,.26,-.01),o(this.headG,r.armor,.44,.1,.1,0,.34,.2),o(this.headG,r.gold,.47,.055,.5,0,.385,-.03),o(this.headG,r.gem,.11,.13,.07,0,.43,.235),o(this.headG,r.eye,.085,.045,.03,-.105,.235,.207),o(this.headG,r.eye,.085,.045,.03,.105,.235,.207),o(this.headG,r.clothDark,.43,.12,.07,0,.035,.205),o(this.headG,r.skin,.31,.095,.05,0,.095,.215),o(this.headG,r.gold,.085,.3,.14,0,.55,-.04,-.35,0,0),o(this.headG,r.armorLight,.07,.32,.22,0,.7,-.16,-.6,0,0),o(this.headG,r.fur,.12,.08,.13,0,.52,.04),o(this.headG,r.gold,.1,.19,.1,-.29,.57,-.05,-.25,0,-.55),o(this.headG,r.clothLight,.08,.26,.07,.29,.56,-.08,-.35,0,.6),this.armL.position.set(-.55,.77,0),this.armR.position.set(.55,.77,0),this.torso.add(this.armL,this.armR);for(const[h,f,d]of[[this.armL,-1,r.armorDark],[this.armR,1,r.armorDark]])o(h,d,.25,.5,.28,0,-.3,0),o(h,r.armor,.3,.3,.35,0,-.67,.03),o(h,r.gold,.315,.07,.37,0,-.52,.025),o(h,r.leather,.21,.14,.24,0,-.85,.07),o(h,r.armorLight,.12,.18,.42,f*.11,-.27,0);this.weaponG.position.set(0,-.86,.08),this.armR.add(this.weaponG),o(this.weaponG,r.leather,.11,.62,.11,0,.06,0),o(this.weaponG,r.gold,.11,.07,.13,0,.32,0),o(this.weaponG,r.gold,.11,.07,.13,0,-.2,0),o(this.weaponG,r.armorDark,.28,.24,.26,0,-.4,0),o(this.weaponG,r.gold,.76,.13,.22,0,.41,0),o(this.weaponG,r.gold,.22,.19,.27,-.37,.41,0),o(this.weaponG,r.gold,.22,.19,.27,.37,.41,0),o(this.weaponG,r.gem,.16,.16,.28,0,.43,0),o(this.weaponG,r.blade,.46,1.55,.15,0,1.25,0),o(this.weaponG,r.blade,.36,1.05,.15,0,2.45,0),o(this.weaponG,r.blade,.22,.36,.15,0,3.05,0),o(this.weaponG,r.armorLight,.54,.12,.2,0,.52,0),o(this.weaponG,r.edge,.065,2.3,.17,.235,1.65,0),o(this.weaponG,r.edge,.055,1,.17,.185,2.45,0),o(this.weaponG,r.edge,.05,.34,.17,.115,3.04,0),o(this.weaponG,r.gem,.07,1.2,.04,-.04,1.36,.09),o(this.weaponG,r.gold,.11,.34,.18,-.15,.62,0),o(this.weaponG,r.gold,.09,.24,.18,.16,.64,0),this.legL.position.set(-.23,1.02,0),this.legR.position.set(.23,1.02,0),this.modelG.add(this.legL,this.legR);for(const[h,f]of[[this.legL,-1],[this.legR,1]])o(h,r.armorDark,.27,.44,.31,0,-.22,0),o(h,r.armor,.31,.3,.37,0,-.5,.035),o(h,r.gold,.33,.065,.39,0,-.37,.035),o(h,r.armorDark,.27,.26,.3,0,-.72,0),o(h,r.leather,.33,.27,.46,0,-.865,.07),o(h,r.armorLight,.35,.1,.48,0,-.975,.075),o(h,r.leather,.33,.13,.14,0,-.54,.21,.3,0,0),o(h,r.gold,.09,.12,.07,f*.18,-.48,.04);let l=this.torso,c=.79,u=-.27;for(let h=0;h<3;h++){const f=new te;f.position.set(0,c,u);const d=.64-h*.055,g=h===2?.46:.5;o(f,h===1?r.clothDark:r.cloth,d,g,.075,0,-g*.48,0),o(f,r.gold,d*.96,.045,.085,0,-g*.94,0),h===2&&(o(f,r.clothDark,d*.32,.17,.078,-d*.27,-g*1.04,0),o(f,r.clothDark,d*.22,.12,.078,d*.22,-g*1,0)),l.add(f),this.capeSegs.push(f),l=f,c=-g*.95,u=0}this.emblem=o(this.capeSegs[0],r.gold,.22,.22,.04,0,-.28,.055,0,0,Math.PI/4),o(this.torso,r.clothDark,.42,.15,.46,0,.92,-.01);for(const[h,f]of[[.16,.12],[-.15,-.1]]){const d=new te;d.position.set(h,.88,-.26),o(d,r.clothLight,.17,.58,.065,0,-.29,0),o(d,r.clothDark,.17,.14,.07,0,-.65,0),d.rotation.z=f,this.torso.add(d),this.scarfTails.push(d)}this.buildHunterV2(r,t),t.add(this.root),this.trail=new x1(t)}buildHunterV2(t,e){for(const _ of[this.headG,this.armL,this.armR,this.legL,this.legR,this.weaponG])for(let S=_.children.length-1;S>=0;S--)_.children[S]!==this.weaponG&&_.remove(_.children[S]);for(let _=this.torso.children.length-1;_>=0;_--){const S=this.torso.children[_];S!==this.headG&&S!==this.armL&&S!==this.armR&&this.torso.remove(S)}this.capeSegs.length=0,this.scarfTails.length=0;const i=(_,S,E,R,C,b,y,P,I=0,N=0,H=0)=>{const G=new oe(yh,S);return G.scale.set(E,R,C),G.position.set(b,y,P),G.rotation.set(I,N,H),G.castShadow=!0,G.receiveShadow=!0,_.add(G),G},n=t;i(this.torso,n.leatherDark,.64,.3,.43,0,.08,0),i(this.torso,n.armorDark,.81,.66,.48,0,.48,0),i(this.torso,n.leatherDark,.68,.25,.45,0,.2,0),i(this.torso,n.armorDark,.68,.06,.49,0,.25,0),i(this.torso,n.armorLight,.35,.27,.09,-.18,.57,.262,0,0,.05),i(this.torso,n.armorLight,.35,.27,.09,.18,.57,.262,0,0,-.05),i(this.torso,n.armor,.17,.44,.12,0,.52,.27),i(this.torso,n.gold,.64,.055,.11,0,.7,.26),i(this.torso,n.gold,.2,.048,.09,-.24,.7,.256,0,0,-.45),i(this.torso,n.gold,.2,.048,.09,.24,.7,.256,0,0,.45),i(this.torso,n.gem,.085,.12,.065,0,.555,.335),i(this.torso,n.gold,.025,.155,.06,-.062,.555,.33),i(this.torso,n.gold,.025,.155,.06,.062,.555,.33),i(this.torso,n.gold,.2,.03,.08,0,.645,.323),i(this.torso,n.gold,.03,.13,.08,0,.575,.323);for(const _ of[-.3,.3])for(const S of[.45,.66])i(this.torso,n.gold,.052,.052,.035,_,S,.269);i(this.torso,n.leatherDark,.075,.8,.05,0,.48,-.245,0,0,.58),i(this.torso,n.leatherDark,.075,.8,.05,0,.48,-.25,0,0,-.58),i(this.torso,n.bronze,.15,.15,.05,0,.47,-.275,0,0,Math.PI/4),i(this.torso,n.gem,.07,.07,.04,0,.47,-.305,0,0,Math.PI/4),i(this.torso,n.leatherDark,.8,.12,.53,0,.135,0),i(this.torso,n.leather,.74,.055,.5,0,.215,0,0,0,.08),i(this.torso,n.gold,.2,.17,.08,0,.135,.272),i(this.torso,n.gem,.065,.085,.04,0,.135,.32),i(this.torso,n.leather,.21,.23,.19,-.34,.03,-.14,0,.16,.06),i(this.torso,n.leatherDark,.22,.1,.2,-.34,.145,-.135,0,.16,.06),i(this.torso,n.gold,.07,.07,.035,-.34,.115,-.035),i(this.torso,n.leather,.11,.2,.11,.38,.01,.12),i(this.torso,n.gold,.085,.06,.085,.38,.125,.12),i(this.torso,n.gem,.075,.18,.075,.38,-.025,.12),i(this.torso,n.armorDark,.09,.055,.09,.38,-.135,.12);for(const _ of[-1,1])i(this.torso,n.cloth,.165,.5,.068,_*.088,-.14,.242,.07,0,0),i(this.torso,n.gold,.165,.045,.085,_*.088,-.388,.27,.07,0,0),i(this.torso,n.armorDark,.3,.2,.33,_*.31,-.02,.02),i(this.torso,n.armor,.28,.36,.34,_*.34,-.12,.02,0,0,_*.12),i(this.torso,n.armorLight,.24,.15,.36,_*.345,.04,.02,0,0,_*.13),i(this.torso,n.gold,.3,.045,.35,_*.34,-.282,.02,0,0,_*.12),i(this.torso,n.gold,.07,.07,.045,_*.38,.01,.19,0,0,.2);i(this.torso,n.clothDark,.36,.46,.065,0,-.12,-.24,-.06,0,0),i(this.torso,n.gold,.36,.045,.08,0,-.35,-.255,-.06,0,0),i(this.torso,n.furDark,.86,.1,.56,0,.76,-.02),i(this.torso,n.fur,.92,.21,.6,0,.87,0),i(this.torso,n.fur,.3,.16,.24,-.34,.95,.13,.04,.15,-.12),i(this.torso,n.fur,.26,.14,.22,.34,.96,.11,-.04,-.2,.1),i(this.torso,n.fur,.26,.15,.32,-.48,.93,-.02,0,0,.15);for(const _ of[-1,1])i(this.torso,n.armorDark,.12,.3,.3,_*.31,1.03,-.13,-.12,0,-_*.08),i(this.torso,n.gold,.13,.035,.32,_*.31,1.182,-.13,-.12,0,-_*.08),i(this.torso,n.armorDark,.35,.3,.55,_*.6,.82,0),i(this.torso,n.armor,.37,.16,.6,_*.61,.98,0,0,0,-_*.08),i(this.torso,n.gold,.06,.24,.62,_*.822,.83,0,0,0,_*.05),i(this.torso,n.fur,.32,.095,.55,_*.57,.685,0);i(this.torso,n.clothDark,.58,.28,.08,0,1.03,-.255,-.12,0,0),i(this.torso,n.armorLight,.3,.15,.64,.64,1.115,0,0,0,-.24),i(this.torso,n.armor,.34,.13,.68,.66,1.06,0,0,0,-.2),i(this.torso,n.bronze,.08,.24,.1,.62,1.25,-.1,0,0,-.32),i(this.torso,n.gold,.09,.12,.12,.6,1.4,-.12,0,0,-.32),i(this.torso,n.bronze,.045,.2,.22,.845,.9,.22),i(this.torso,n.fur,.34,.2,.5,-.62,1,0,0,0,.12),i(this.torso,n.furDark,.26,.12,.42,-.7,.87,.02,0,0,.3),i(this.torso,n.bronze,.07,.17,.07,-.77,.77,.2,0,0,.2),i(this.torso,n.gold,.05,.055,.052,-.78,.68,.2,0,0,.2),i(this.headG,n.skin,.4,.4,.4,0,.16,0),i(this.headG,n.hair,.4,.3,.13,0,.21,-.205),i(this.headG,n.hair,.085,.18,.2,-.222,.11,-.09),i(this.headG,n.hair,.085,.18,.2,.222,.11,-.09),i(this.headG,n.armorDark,.095,.3,.38,-.245,.24,-.01),i(this.headG,n.armorDark,.095,.3,.38,.245,.24,-.01),i(this.headG,n.clothDark,.42,.14,.08,0,.07,.208),i(this.headG,n.skin,.29,.09,.055,0,-.015,.207),i(this.headG,n.skin,.075,.075,.075,0,.16,.23),i(this.headG,n.eye,.075,.036,.03,-.1,.24,.207),i(this.headG,n.eye,.075,.036,.03,.1,.24,.207),i(this.headG,n.hair,.38,.06,.055,0,.305,.205),i(this.headG,n.gold,.405,.03,.045,0,.275,.215),i(this.headG,n.armorDark,.78,.055,.88,0,.42,-.02),i(this.headG,n.leatherDark,.94,.06,.62,0,.43,-.02),i(this.headG,n.leatherDark,.62,.06,.95,0,.43,-.02),i(this.headG,n.armorDark,.9,.035,.9,0,.388,-.02),i(this.headG,n.leather,.52,.27,.49,0,.57,-.02),i(this.headG,n.leatherDark,.46,.065,.43,0,.725,-.02),i(this.headG,n.armorDark,.21,.045,.3,0,.76,-.02),i(this.headG,n.gold,.545,.06,.51,0,.465,-.02),i(this.headG,n.gold,.13,.13,.06,.22,.475,.22,0,.3,0),i(this.headG,n.bronze,.065,.065,.065,.22,.475,.255),i(this.headG,n.gold,.06,.72,.06,.345,.43,.22,.1,0,-.12),i(this.headG,n.gold,.075,.07,.075,.33,.44,.23),i(this.headG,n.clothLight,.09,.27,.08,.36,.28,.25,.08,0,-.12),i(this.headG,n.clothDark,.075,.14,.07,.375,.12,.26,.08,0,-.13),i(this.headG,n.gold,.1,.11,.11,-.265,.56,-.06,0,0,-.15);const s=new te;s.name="hat-plume",this.headG.add(s),i(s,n.fur,.08,.34,.18,-.3,.69,-.09,-.26,0,-.28),i(s,n.fur,.08,.44,.19,-.35,.99,-.23,-.44,0,-.25),i(s,n.clothLight,.07,.34,.15,-.4,1.28,-.43,-.62,0,-.18),i(s,n.gold,.05,.1,.05,-.42,1.46,-.55,-.62,0,-.18),this.hatPlume=s;for(const[_,S]of[[this.armL,-1],[this.armR,1]])i(_,n.leatherDark,.27,.44,.3,0,-.27,0),i(_,n.armor,.3,.28,.35,0,-.23,.01),i(_,n.gold,.31,.045,.36,0,-.38,.02),i(_,n.armorDark,.26,.17,.29,0,-.5,-.01),i(_,n.armor,.32,.32,.37,0,-.68,.03),i(_,n.armorLight,.2,.2,.12,S*.142,-.67,.17),i(_,n.leather,.28,.06,.32,0,-.6,.02),i(_,n.leather,.22,.15,.26,0,-.865,.07),i(_,n.gold,.23,.055,.27,0,-.9,.11),i(_,n.gold,.08,.08,.045,S*.18,-.52,.14);i(this.armR,n.armorDark,.36,.1,.4,0,-.77,.03),i(this.armR,n.armorLight,.07,.24,.28,.19,-.67,.07),i(this.armR,n.bronze,.07,.18,.07,.145,-.2,.16,0,0,-.2),i(this.armL,n.gold,.34,.07,.4,0,-.51,.025),i(this.armL,n.gem,.075,.075,.045,.17,-.67,.18);for(const[_,S]of[[this.legL,-1],[this.legR,1]])i(_,n.leatherDark,.25,.43,.3,0,-.22,0),i(_,n.armor,.3,.34,.12,0,-.26,.17),i(_,n.armorLight,.09,.36,.3,S*.17,-.25,.02),i(_,n.leather,.315,.075,.325,0,-.12,0),i(_,n.gold,.06,.06,.05,S*.166,-.12,.13),i(_,n.armor,.35,.24,.37,0,-.45,.05),i(_,n.armorLight,.28,.1,.1,0,-.41,.25),i(_,n.armorLight,.1,.18,.1,0,-.39,.28,.25,0,0),i(_,n.gold,.065,.065,.04,S*.18,-.48,.21),i(_,n.armorDark,.27,.3,.3,0,-.71,.01),i(_,n.armorLight,.22,.27,.1,0,-.69,.17),i(_,n.gold,.32,.042,.33,0,-.79,0),i(_,n.leather,.34,.27,.46,0,-.865,.07),i(_,n.armor,.33,.17,.22,0,-.91,.25),i(_,n.armorDark,.3,.22,.15,0,-.875,-.13),i(_,n.leatherDark,.36,.055,.5,0,-.988,.06),i(_,n.leather,.34,.14,.15,0,-.54,.21,.3,0,0);i(this.legL,n.leather,.13,.28,.17,-.22,-.2,.04),i(this.legL,n.gold,.15,.065,.19,-.22,-.05,.04),i(this.legL,n.bronze,.06,.2,.06,-.26,-.27,.05,0,0,.25),i(this.weaponG,n.armorDark,.26,.22,.26,0,-.42,0),i(this.weaponG,n.gold,.3,.07,.3,0,-.31,0),i(this.weaponG,n.gold,.11,.18,.11,0,-.56,0,0,0,Math.PI/4),i(this.weaponG,n.armorLight,.07,.14,.07,0,-.68,0),i(this.weaponG,n.leatherDark,.12,.56,.12,0,.03,0);for(const _ of[-.16,0,.17])i(this.weaponG,n.gold,.14,.036,.14,0,_,0);i(this.weaponG,n.gold,.075,.075,.075,.15,-.42,.02),i(this.weaponG,n.clothLight,.085,.28,.08,.17,-.57,.025,0,0,-.2),i(this.weaponG,n.cloth,.09,.19,.085,.23,-.77,.035,0,0,-.38),i(this.weaponG,n.gold,.055,.055,.055,.29,-.89,.04),i(this.weaponG,n.armorDark,.9,.14,.25,0,.4,0),i(this.weaponG,n.gold,.82,.07,.27,0,.445,0);for(const _ of[-1,1])i(this.weaponG,n.gold,.2,.27,.26,_*.47,.435,0),i(this.weaponG,n.armorLight,.12,.15,.21,_*.585,.54,0,0,0,-_*.35),i(this.weaponG,n.gem,.055,.07,.19,_*.585,.63,0,0,0,-_*.35);i(this.weaponG,n.gem,.18,.21,.31,0,.43,0),i(this.weaponG,n.armorLight,.58,.15,.22,0,.555,0),i(this.weaponG,n.gold,.16,.09,.11,0,.59,.13),i(this.weaponG,n.gold,.16,.09,.11,0,.59,-.13),i(this.weaponG,n.blade,.55,1.3,.16,0,1.27,0),i(this.weaponG,n.blade,.47,1.12,.155,0,2.31,0),i(this.weaponG,n.blade,.34,.62,.15,0,3.06,0),i(this.weaponG,n.blade,.17,.28,.15,0,3.44,0),i(this.weaponG,n.bladeDark,.09,1.25,.17,-.235,1.27,0),i(this.weaponG,n.bladeDark,.075,1.08,.165,-.2,2.31,0),i(this.weaponG,n.bladeDark,.07,.56,.16,-.135,3.05,0),i(this.weaponG,n.bladeDark,.14,.2,.17,-.24,1.05,0),i(this.weaponG,n.bladeDark,.12,.18,.17,-.22,2.5,0),i(this.weaponG,n.armorLight,.2,.15,.19,0,.67,0),i(this.weaponG,n.edge,.075,1.38,.18,.24,1.27,0),i(this.weaponG,n.edge,.066,1.12,.18,.2,2.31,0),i(this.weaponG,n.edge,.06,.62,.18,.14,3.06,0),i(this.weaponG,n.edge,.05,.29,.18,.06,3.44,0);for(const _ of[.086,-.086])i(this.weaponG,n.gem,.055,1.12,.035,.055,1.5,_),i(this.weaponG,n.gem,.05,.8,.035,.02,2.5,_),i(this.weaponG,n.gem,.14,.042,.035,.02,1.17,_),i(this.weaponG,n.gem,.12,.042,.035,.02,1.64,_),i(this.weaponG,n.gem,.1,.042,.035,.01,2.35,_);i(this.weaponG,n.gold,.15,.34,.2,-.21,.73,0),i(this.weaponG,n.gold,.13,.24,.2,.21,.74,0);let r=this.torso,o=.8,l=-.285;const c=[.76,.82,.76],u=[.5,.5,.46];for(let _=0;_<3;_++){const S=new te;S.position.set(0,o,l),r.add(S);const E=c[_],R=u[_];i(S,_===0?n.cloth:n.clothDark,E,R,.075,0,-R*.48,0),i(S,n.leatherDark,.06,R,.08,0,-R*.48,-.048),i(S,n.gold,.052,R*.94,.085,-E*.47,-R*.48,-.045),i(S,n.gold,.052,R*.94,.085,E*.47,-R*.48,-.045),_===0?(this.emblem=i(S,n.gold,.2,.2,.04,0,-.27,-.062,0,0,Math.PI/4),i(S,n.gold,.06,.21,.04,-.145,-.235,-.066,0,0,.64),i(S,n.gold,.06,.21,.04,.145,-.235,-.066,0,0,-.64),i(S,n.clothLight,.085,.125,.05,0,-.2,-.074),i(S,n.gold,.14,.095,.1,-E*.34,-.015,-.052),i(S,n.gold,.14,.095,.1,E*.34,-.015,-.052),i(S,n.clothDark,.18,.58,.055,-E*.36,-.52,-.05,0,0,.055),i(S,n.clothLight,.15,.46,.055,E*.36,-.46,-.05,0,0,-.055),i(S,n.gold,.15,.04,.06,E*.36,-.7,-.05,0,0,-.055)):_===1?(i(S,n.gold,.72,.045,.085,0,-R*.94,-.046),i(S,n.cloth,.34,.14,.05,0,-.33,-.048,-.04,0,0),i(S,n.gold,.34,.03,.055,0,-.4,-.054,-.04,0,0)):(i(S,n.clothDark,E*.3,.18,.08,-E*.29,-R*1.03,-.04),i(S,n.clothDark,E*.22,.12,.08,E*.2,-R*1,-.04),i(S,n.gold,E*.28,.04,.085,-E*.3,-R*.95,-.045),i(S,n.gold,E*.2,.04,.085,E*.28,-R*.95,-.045)),this.capeSegs.push(S),r=S,o=-R*.95,l=0}i(this.torso,n.clothDark,.44,.16,.47,0,.92,-.01),i(this.torso,n.gold,.2,.075,.08,.06,.92,.245);const h=[[-.34,.88,.62,.12],[-.27,.9,.48,-.06],[-.39,.86,.36,-.16]],f=[.13,.13,.12];for(let _=0;_<h.length;_++){const[S,E,R,C]=h[_],b=f[_],y=new te;y.position.set(S,E,-.37),i(y,_===1?n.cloth:n.clothLight,b,R,.065,0,-R*.48,0),i(y,n.clothDark,b+.005,.13,.07,0,-R*1.02,0),i(y,n.gold,b+.005,.035,.075,0,-R*1.09,0),y.rotation.z=C,this.torso.add(y),this.scarfTails.push(y)}const d=this.weaponG.clone(!0);d.name="stowed-greatsword",d.position.set(.48,.9,-.54),d.rotation.set(-.08,0,2.25),d.scale.setScalar(.72),this.torso.add(d),this.backSword=d,this.weaponG.visible=!1,this.weaponOut=!1;const g=document.createElement("canvas");g.width=g.height=64;const x=g.getContext("2d"),p=x.createRadialGradient(32,32,2,32,32,32);p.addColorStop(0,"rgba(0,0,0,0.82)"),p.addColorStop(.42,"rgba(0,0,0,0.5)"),p.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=p,x.fillRect(0,0,64,64);const m=new ir(g),M=new Mn(1.9,1.45);M.rotateX(-Math.PI/2);const v=new oe(M,new rn({map:m,transparent:!0,opacity:.74,depthWrite:!1,color:16777215,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));v.name="hunter-contact-shadow",v.renderOrder=2,v.frustumCulled=!1,e.add(v),this.shadowBlob=v}reset(t,e){this.pos.copy(t);const i=this.world.getHeight(t.x,t.z);this.pos.y=i,this.facingYaw=e,this.root.position.copy(this.pos),this.root.rotation.y=this.facingYaw,this.hp=this.maxHp,this.stamina=this.maxStamina,this.potions=3,this.state="idle",this.stateTime=0,this.heavyPower=0,this.heavyCharging=!1,this.invulnerable=0,this.hurtInvuln=0,this.comboTimer=0,this.comboStep=-1,this.comboQueued=!1,this.knockX=this.knockZ=0,this.stepAcc=0,this.regenDelay=0,this.prevHeavy=!1,this.flinch=0,this.rollG.rotation.set(0,0,0),this.rollG.position.y=1.12,this.modelG.position.y=-1.12,this.cur={...gn},this.attackHeavy=!1,this.attackStep=0,this.attackHitDone=!1,this.trail?.clear(),this.glowRelease=0,this.chargeFxTimer=0,this.chargeRingTimer=0,this.dodgeBuffer=0,this.weaponOut=!1,this.combatGrace=0,this.rollSpin=Mt,this.rollDustTimer=0,this.shadowScale=1,this.shadowOpacity=.82,this.weaponG.visible=!1,this.backSword.visible=!0,this.hatPlume.visible=!0;for(const n of this.capeSegs)n.visible=!0;for(const n of this.scarfTails)n.visible=!0;this.root.visible=!0,this.updateContactShadow(0)}setVictory(){this.state!=="dead"&&(this.state="victory",this.stateTime=0,this.weaponOut=!0,this.combatGrace=1,this.rollG.rotation.set(0,0,0),this.rollG.position.y=1.12)}applyDamage(t,e=0,i=0,n=7){if(this.state==="dead"||this.state==="victory"||this.invulnerable>0||this.hurtInvuln>0)return!1;this.hp=Math.max(0,this.hp-t),this.hurtInvuln=.7;const s=this.pos.x-e,r=this.pos.z-i,o=Math.hypot(s,r)||1;this.knockX=s/o*n,this.knockZ=r/o*n;const l=this.hp<=0;return this.flinch=1,this.callbacks.onDamaged(t,l),l&&(this.state="dead",this.stateTime=0,this.heavyCharging=!1),!0}heal(t){const e=this.hp;return this.hp=Math.min(this.maxHp,this.hp+t),this.hp-e}addStamina(t){this.stamina=ne(this.stamina+t,0,this.maxStamina)}get moveSpeed(){return this.state==="sprint"?9.5:this.state==="run"?6.4:0}get facingX(){return Math.sin(this.facingYaw)}get facingZ(){return Math.cos(this.facingYaw)}get rollInvulnerable(){return this.state==="roll"&&this.stateTime<.36}notice(t){this.callbacks.onNotice(t)}aimAttack(t,e,i){return t.lockOn?t.aimYaw:t.assistYaw!==void 0&&t.assistYaw!==null?t.assistYaw:Math.hypot(e,i)>.25?Math.atan2(e,i):t.aimYaw}startLight(t,e,i,n){this.attackHeavy=!1,this.attackStep=t,this.attackDef=vh[t],this.state="attack",this.stateTime=0,this.attackHitDone=!1,this.comboQueued=!1,this.attackLungeLeft=this.attackDef.lunge,this.facingYaw=this.aimAttack(e,i,n),this.weaponOut=!0,this.combatGrace=.95,this.audio.swish(!1,!1)}startHeavy(t){this.attackHeavy=!0,this.attackDef=Mh,this.state="heavy",this.stateTime=0,this.attackHitDone=!1,this.comboQueued=!1,this.attackLungeLeft=Mh.lunge,this.facingYaw=this.aimAttack(t,0,0),this.weaponOut=!0,this.combatGrace=.95,this.glowRelease=this.heavyPower>=.68?1:.35,this.audio.swish(!0,this.heavyPower>=.68)}startCharge(t,e,i){this.state="charge",this.stateTime=0,this.heavyPower=0,this.heavyCharging=!0,this.chargeTick=0,this.chargeFxTimer=0,this.chargeRingTimer=.08,this.facingYaw=this.aimAttack(t,e,i),this.weaponOut=!0,this.combatGrace=.95,this.audio.chargeTick(0)}tryDodge(t,e,i){if(!["idle","run","sprint","charge","heal"].includes(this.state))return!1;if(this.stamina<22)return this.notice("耐力不足 · 无法闪避"),!1;let n=e,s=i;const r=Math.hypot(n,s);return r<.15?(n=-Math.sin(this.facingYaw),s=-Math.cos(this.facingYaw),this.rollSpin=-Mt):(n/=r,s/=r,this.facingYaw=Math.atan2(n,s),this.rollSpin=Mt),this.stamina-=22,this.regenDelay=.85,this.state="roll",this.stateTime=0,this.heavyCharging=!1,this.rollDir.set(n,s),this.rollDustTimer=.02,this.weaponOut=!1,this.combatGrace=0,this.invulnerable=.36,this.audio.swish(!1,!1),this.effects.dust(new A(this.pos.x,this.pos.y,this.pos.z),6,1,"#c9b794"),this.effects.dustRing(new A(this.pos.x,this.pos.y,this.pos.z),.85,9,"#ccb997"),!0}startHeal(){this.state="heal",this.stateTime=0,this.healApplied=!1,this.potions=Math.max(0,this.potions-1)}update(t,e,i){if(t<=0)return;this.stateTime+=t,this.comboTimer=Math.max(0,this.comboTimer-t),this.combatGrace=Math.max(0,this.combatGrace-t),this.comboTimer<=0&&(this.state==="idle"||this.state==="run"||this.state==="sprint")&&(this.comboStep=-1),this.invulnerable=Math.max(0,this.invulnerable-t),this.hurtInvuln=Math.max(0,this.hurtInvuln-t),this.regenDelay=Math.max(0,this.regenDelay-t),this.dodgeBuffer=Math.max(0,this.dodgeBuffer-t);let n=i.moveX,s=i.moveZ;const r=Math.hypot(n,s);r>.001&&(n/=r,s/=r);const o=r>.08,l=i.allowInput&&this.state!=="dead"&&this.state!=="victory";if(l){i.dodgePressed&&(this.dodgeBuffer=.24,this.stamina<22&&["idle","run","sprint","charge","heal"].includes(this.state)&&this.notice("耐力不足 · 无法闪避"));let g=!1;if(this.dodgeBuffer>0&&this.stamina>=22&&["idle","run","sprint","charge","heal"].includes(this.state)&&(g=this.tryDodge(i,n,s),g&&(this.dodgeBuffer=0)),!g&&this.dodgeBuffer>0&&this.state==="attack"){const x=this.stateTime/this.attackDef.duration;!this.attackHeavy&&x>.5&&this.stamina>=22&&(this.state="idle",g=this.tryDodge(i,n,s),g&&(this.dodgeBuffer=0))}if(!g){if(i.potionPressed&&(this.potions<=0?this.notice("炎晶药剂已用尽"):this.hp>=this.maxHp-.5?this.notice("生命值已满"):(this.state==="idle"||this.state==="run"||this.state==="sprint")&&this.startHeal()),i.lightPressed)if(this.state==="idle"||this.state==="run"||this.state==="sprint"){const x=this.comboTimer>0&&this.comboStep>=0&&this.comboStep<2?this.comboStep+1:0;this.startLight(x,i,n,s)}else this.state==="attack"&&!this.attackHeavy&&this.attackStep<2&&(this.comboQueued=!0);if(i.heavyHeld&&(this.state==="idle"||this.state==="run"||this.state==="sprint")&&(this.stamina>=15?this.startCharge(i,n,s):this.notice("耐力不足 · 无法蓄力")),this.state==="charge"){this.heavyPower=jt(this.stateTime/1.15),this.heavyCharging=!0;const x=[.33,.66,1];for(;this.chargeTick<3&&this.heavyPower>=x[this.chargeTick];)this.chargeTick++,this.audio.chargeTick(this.chargeTick/3),this.chargeTick>=3&&(this.effects.burst(new A(this.pos.x,this.pos.y+1.4,this.pos.z),{count:22,colors:["#8ffff0","#d9fff7","#ffda8d"],speed:[1.8,4.2],up:2.4,size:[.07,.2],life:[.3,.6],gravity:1.5}),this.effects.spawnShockwave(new A(this.pos.x,this.pos.y+.05,this.pos.z),3.1,"#ffe3a8",.5,.55,.17),this.effects.streaks(new A(this.pos.x,this.pos.y+1.1,this.pos.z),new A(0,1,0),12,{colors:["#ffe2a4","#9ffff0","#fff8e4"],speed:[3,7.5],life:[.25,.5],spread:.5,gravity:2.5,stretch:.03}),this.effects.dustRing(new A(this.pos.x,this.pos.y,this.pos.z),1.7,14,"#c7b390"));if(this.chargeFxTimer-=t,this.chargeFxTimer<=0){this.chargeFxTimer=.065;const p=this.heavyPower>=.68;this.effects.gather(new A(this.pos.x,this.pos.y+1.35,this.pos.z),1.25+this.heavyPower*.95,p?["#ffe0a0","#fff3d0","#a4fff2"]:["#9ffff0","#d8fffa","#ffe2a0"],4)}this.chargeRingTimer-=t,this.chargeRingTimer<=0&&(this.chargeRingTimer=.34,this.effects.spawnShockwave(new A(this.pos.x,this.pos.y+.04,this.pos.z),1.05+this.heavyPower*1.15,this.heavyPower>=.68?"#ffd291":"#8ff4e7",.44,.34,.12),this.effects.streaks(new A(this.pos.x,this.pos.y+.22,this.pos.z),new A(0,1,0),this.heavyPower>=.68?9:5,{colors:this.heavyPower>=.68?["#ffd38d","#ffe9c2","#9ffff0"]:["#9ffff0","#d9fffa","#ffe2a0"],speed:[2.4,4.6],life:[.22,.4],spread:.95,stretch:.026,gravity:.8,drag:.6,spreadRadius:.9+this.heavyPower*.45})),(!i.heavyHeld||this.stateTime>2.35)&&(this.stamina>=15?(this.stamina-=15,this.regenDelay=.85,this.heavyCharging=!1,this.startHeavy(i)):(this.heavyCharging=!1,this.state="idle",this.notice("耐力不足 · 蓄力中断")))}}}if(this.prevHeavy=i.heavyHeld,this.state==="attack"||this.state==="heavy"){const g=this.attackDef,x=this.stateTime/g.duration;if(!this.attackHitDone&&this.stateTime>=g.hitTime&&(this.attackHitDone=!0,this.attackHeavy?this.callbacks.onAttack({kind:"heavy",step:0,charged:this.heavyPower>=.68,power:this.heavyPower}):this.callbacks.onAttack({kind:"light",step:this.attackStep,charged:!1,power:1})),!this.attackHeavy&&this.comboQueued&&this.attackStep<2&&x>.55){const p=this.attackStep+1;this.startLight(p,i,n,s)}else x>=1&&(this.attackHeavy||(this.comboStep=this.attackStep,this.comboTimer=.9),this.state="idle",this.stateTime=0,this.comboQueued=!1)}else if(this.state==="roll")this.stateTime>=.48&&(this.effects.dust(new A(this.pos.x,this.pos.y,this.pos.z),5,.95,"#cbb996"),this.effects.dustRing(new A(this.pos.x,this.pos.y,this.pos.z),.9,8,"#c7b592"),this.state="idle",this.stateTime=0,this.rollG.rotation.x=0,this.rollG.position.y=1.12);else if(this.state==="heal"){if(!this.healApplied&&this.stateTime>=.42){this.healApplied=!0;const g=this.heal(52);this.callbacks.onHeal(g)}this.stateTime>=.78&&(this.state="idle",this.stateTime=0)}const c=this.pos.x,u=this.pos.z;let h=0;if(this.state==="idle"||this.state==="run"||this.state==="sprint")if(o){const g=i.runHeld&&l&&this.stamina>.5;let x=g?9.5:6.4;this.world.isWaterAt(this.pos.x,this.pos.z)&&(x*=.74),g?(this.stamina=Math.max(0,this.stamina-13*t),this.regenDelay=.55,this.state="sprint"):this.state="run",this.pos.x+=n*x*t,this.pos.z+=s*x*t,h=x,i.lockOn?this.facingYaw=vi(this.facingYaw,i.aimYaw,11,t):this.facingYaw=vi(this.facingYaw,Math.atan2(n,s),14,t)}else this.state="idle",i.lockOn&&l&&(this.facingYaw=vi(this.facingYaw,i.aimYaw,9,t));else if(this.state==="attack"||this.state==="heavy"){const g=this.attackDef,x=this.stateTime/g.duration;if(this.stateTime<g.duration*.34&&this.attackLungeLeft>0){const M=g.lunge*3.125/g.duration*t;this.pos.x+=Math.sin(this.facingYaw)*M,this.pos.z+=Math.cos(this.facingYaw)*M,this.attackLungeLeft=Math.max(0,this.attackLungeLeft-M)}else if(o&&(this.state==="attack"&&x>.6||this.state==="heavy"&&x>.82)){const m=this.state==="attack"?2.35:1.5;this.pos.x+=n*m*t,this.pos.z+=s*m*t,h=m}}else if(this.state==="charge")l&&(this.facingYaw=vi(this.facingYaw,i.lockOn?i.aimYaw:o?Math.atan2(n,s):i.aimYaw,12,t));else if(this.state==="roll"){const g=jt(this.stateTime/.48),x=11.4*Math.pow(1-g,.6)+.6;this.pos.x+=this.rollDir.x*x*t,this.pos.z+=this.rollDir.y*x*t,h=x,this.rollDustTimer-=t,this.rollDustTimer<=0&&(this.rollDustTimer=.055,this.effects.dust(new A(this.pos.x-this.rollDir.x*.45,this.pos.y,this.pos.z-this.rollDir.y*.45),2,.55,"#cbb996"))}else this.state==="heal"&&(o&&(this.pos.x+=n*2.5*t,this.pos.z+=s*2.5*t,h=2.5),l&&(this.facingYaw=vi(this.facingYaw,(i.lockOn,i.aimYaw),6,t)));if(Math.abs(this.knockX)+Math.abs(this.knockZ)>.01){this.pos.x+=this.knockX*t,this.pos.z+=this.knockZ*t;const g=Math.exp(-7*t);this.knockX*=g,this.knockZ*=g}this.world.resolveCollisions(this.pos,.48),this.world.clampToWorld(this.pos),this.pos.y=Ze(this.pos.y,this.world.getHeight(this.pos.x,this.pos.z),22,t);const f=this.world.getHeight(this.pos.x,this.pos.z);Math.abs(this.pos.y-f)>2.2&&(this.pos.y=f),this.regenDelay<=0&&this.state!=="sprint"&&this.state!=="charge"&&this.state!=="roll"&&this.state!=="dead"&&(this.stamina=Math.min(this.maxStamina,this.stamina+21*t));const d=Math.hypot(this.pos.x-c,this.pos.z-u);if(d>.001&&(this.state==="run"||this.state==="sprint")){this.stepAcc+=d;const g=this.state==="sprint"?2.65:2.15;this.stepAcc>g&&(this.stepAcc-=g,this.callbacks.onFootstep(this.world.isWaterAt(this.pos.x,this.pos.z),this.state==="sprint")),this.runPhase+=t*(this.state==="sprint"?16.6:11.4),this.lastSpeed=h}else this.state==="idle"&&(this.lastSpeed=0);this.speedSmooth=Ze(this.speedSmooth,h,8,t),this.root.position.copy(this.pos),this.root.rotation.y=this.facingYaw,this.updateRig(t,e,o&&l,h)}lastSpeed=0;speedSmooth=0;updateRig(t,e,i,n){const s={...gn},r=this.state==="run"||this.state==="sprint",o=this.state;if(o==="attack"||o==="heavy"){const x=this.attackDef,p=jt(this.stateTime/x.duration);for(const m of Object.keys(gn))s[m]=e1(x.keys,p,m)}else if(o==="charge"){const x=this.heavyPower;s.ty=.6+.1*x,s.tp=-.14-.1*x,s.tr=-.04+(x>.85?Math.sin(e*32)*.008:0),s.arx=-2.38-.1*x,s.arz=-.3-.06*x,s.wx=-1.02-.14*x-s.arx,s.wz=-.1-.03*x,s.alx=-1.15-.12*x,s.alz=.22+.06*x,s.ll=-.28,s.lr=.32,s.by=-.08-.05*x,s.hx=-.06-.04*x,s.hy=-.12}else if(o==="roll")s.tp=.78,s.hx=.32,s.alx=-1.25,s.alz=-.34,s.arx=-.85,s.arz=.28,s.wx=.9,s.wz=.08,s.ll=-1.5,s.lr=-1.15,s.llz=-.08,s.lrz=.08,s.by=-.05;else if(o==="heal"){const x=Math.sin(jt(this.stateTime/.78)*Math.PI);s.alx=-2.2,s.alz=-.58*x-.05,s.arx=-.35,s.arz=.08,s.wx=-1.18,s.wz=.1,s.hx=-.22*x,s.tp=-.05*x,s.by=.01}else if(o==="victory")s.arx=-2.85,s.arz=-.16,s.wx=-.32-s.arx,s.wz=-.06,s.alx=-2.3,s.alz=.24,s.ty=-.12,s.tp=-.08,s.hx=-.22,s.ll=-.12,s.lr=.12;else if(o==="dead")s.tp=.06,s.ll=.25,s.lr=-.3,s.alx=-1,s.alz=-.6,s.arx=-.9,s.arz=.45,s.wx=-.5,s.wz=.4,s.by=0;else{const x=o==="sprint"?1.02:r?.8:0,p=Math.sin(this.runPhase),m=Math.cos(this.runPhase);s.ll=p*x,s.lr=-p*x,s.llz=o==="idle"?-.03:-.015,s.lrz=o==="idle"?.03:.015,s.alx=.06-p*x*.52,s.alz=-.08-x*.05,s.arx=-.3+p*x*.12,s.arz=.14+x*.03,s.wx=.5+p*x*.035,s.wz=.06+p*x*.035,s.tp=(o==="sprint"?.2:r?.105:0)+Math.sin(e*1.55)*(r?.012:.016),s.ty=-p*x*.065,s.tr=p*x*.022,s.by=r?Math.abs(m)*.065*x:Math.sin(e*1.7)*.014,s.hx=.02+Math.sin(e*1.1)*.012,s.hy=Math.sin(e*.37)*.05*(1-x*.6),s.alz+=Math.sin(e*1.4)*.012*(1-x),s.arz+=Math.sin(e*1.3+.7)*.01*(1-x)}if(this.flinch=Math.max(0,this.flinch-t*5.8),this.flinch>0){const x=this.flinch;s.tp-=x*.2,s.tr+=Math.sin(e*46)*x*.045,s.hx-=x*.2,s.by-=x*.04,s.alx-=x*.25,s.arx-=x*.12}const l=o==="attack"||o==="heavy"?28:o==="roll"?22:15;for(const x of Object.keys(gn))this.cur[x]=Ze(this.cur[x],s[x],l,t);if(this.torso.rotation.order="YXZ",this.torso.rotation.set(this.cur.tp,this.cur.ty,this.cur.tr),this.armR.rotation.x=this.cur.arx,this.armR.rotation.z=this.cur.arz,this.armL.rotation.x=this.cur.alx,this.armL.rotation.z=this.cur.alz,this.weaponG.rotation.x=this.cur.wx,this.weaponG.rotation.z=this.cur.wz,this.legL.rotation.x=this.cur.ll,this.legR.rotation.x=this.cur.lr,this.legL.rotation.z=this.cur.llz,this.legR.rotation.z=this.cur.lrz,this.headG.rotation.x=this.cur.hx,this.headG.rotation.y=this.cur.hy,this.modelG.position.y=-1.12+this.cur.by,o==="roll"){const x=jt(this.stateTime/.48),p=hu(x)*this.rollSpin;this.rollG.rotation.x=p;const m=M1(this.rollSpin>=0?_1:v1,Math.abs(p));this.rollG.position.y=1.12-Math.sin(x*Math.PI)*.28+m}else o==="dead"?(this.rollG.rotation.x=Ze(this.rollG.rotation.x,-1.38,5.5,t),this.rollG.position.y=Ze(this.rollG.position.y,.72,5.5,t)):(this.rollG.rotation.x!==0&&(this.rollG.rotation.x=0),this.rollG.position.y=1.12);const c=ne(this.speedSmooth/9.5,0,1),u=o==="charge"?-.12:0,h=.15+c*.58+u+Math.sin(e*2.1)*.055+(o==="attack"||o==="heavy"?-.1:0),f=.1+c*.2+Math.sin(e*2.6+.8)*.07,d=.08+c*.22+Math.sin(e*3+1.6)*.09;this.capeSegs[0].rotation.x=Ze(this.capeSegs[0].rotation.x,h,7,t),this.capeSegs[1].rotation.x=Ze(this.capeSegs[1].rotation.x,f,7,t),this.capeSegs[2].rotation.x=Ze(this.capeSegs[2].rotation.x,d,7,t);for(let x=0;x<this.scarfTails.length;x++){const p=this.scarfTails[x];p.rotation.x=Ze(p.rotation.x,.28+c*.55+Math.sin(e*3.2+x*1.7)*.1,7,t),p.rotation.z=([.12,-.06,-.16][x]??0)+Math.sin(e*2.4+x*1.25)*.07+c*(x===0?.04:-.03)}o==="attack"||o==="heavy"||o==="charge"||o==="victory"?this.weaponOut=!0:o==="roll"||o==="heal"||o==="dead"?this.weaponOut=!1:(o==="idle"||o==="run"||o==="sprint")&&this.combatGrace<=0&&(this.weaponOut=!1),this.weaponG.visible=this.weaponOut;const g=o==="roll"||o==="dead";this.backSword.visible=!this.weaponOut&&!g,this.hatPlume.visible=!g;for(const x of this.capeSegs)x.visible=!g;for(const x of this.scarfTails)x.visible=!g;this.updateWeaponGlow(t,e),this.updateWeaponTrail(e),this.updateContactShadow(t)}updateContactShadow(t){if(!this.shadowBlob)return;const e=this.pos.x,i=this.pos.z,n=.34,s=this.world.getHeight(e,i),r=this.world.getHeight(e-n,i)-this.world.getHeight(e+n,i),o=this.world.getHeight(e,i-n)-this.world.getHeight(e,i+n);this.shadowNormal.set(r,2*n,o).normalize(),this.shadowQuat.setFromUnitVectors(this.upAxis,this.shadowNormal),this.shadowBlob.position.set(e,s+.06,i),this.shadowBlob.quaternion.copy(this.shadowQuat);const l=this.state==="roll"?jt(this.stateTime/.48):0,c=Math.sin(Math.PI*l);let u=this.state==="dead"?.34:.82+c*.1;this.world.isWaterAt(e,i)&&(u*=.55),this.shadowScale=Ze(this.shadowScale,1+c*.16,16,t),this.shadowOpacity=Ze(this.shadowOpacity,u,12,t),this.shadowBlob.scale.set(this.shadowScale,1,this.shadowScale),this.shadowBlob.material.opacity=this.shadowOpacity}updateWeaponGlow(t,e){this.glowRelease=Math.max(0,this.glowRelease-t*3.8);const i=this.state==="charge"?this.heavyPower:0,n=jt(Math.max(i,this.glowRelease));this.trailColor.copy(this.coolColor).lerp(this.warmColor,Ge(.2,.85,n)),this.edgeMat.emissive.copy(this.trailColor),this.gemMat.emissive.copy(this.trailColor);const s=Math.sin(e*2.3)*.06;this.edgeMat.color.setRGB(kt(.84,1,n),kt(.97,.8,n),kt(.93,.46,n)),this.gemMat.color.setRGB(kt(.56,1,n),kt(.98,.91,n),kt(.9,.62,n)),this.edgeMat.emissiveIntensity=.55+s+i*1.05+this.glowRelease*1.55,this.gemMat.emissiveIntensity=1.5+i*1.45+this.glowRelease*1.9}updateWeaponTrail(t){const e=this.state,i=e==="heavy"||this.attackHeavy?.23:.155;if(this.weaponOut&&(e==="attack"||e==="heavy")){const n=this.attackDef,s=this.stateTime/n.duration,r=this.attackHeavy?.15:.14,o=this.attackHeavy?.76:.75;s>r&&s<o&&(this.root.updateMatrixWorld(!0),this.trailTip.set(.25,3.55,0),this.weaponG.localToWorld(this.trailTip),this.trailBase.set(.21,.82,0),this.weaponG.localToWorld(this.trailBase),this.attackHeavy?this.trailColor.copy(this.warmColor).lerp(this.coolColor,1-jt(this.heavyPower)):this.trailColor.copy(this.coolColor).lerp(this.lightTrailColor,.55),this.trail.push(this.trailTip,this.trailBase,t))}else e!=="dead"&&this.trailColor.copy(this.coolColor);this.trail.update(t,i,this.trailColor,e==="heavy"?1.05:.82)}}const S1=new Ai(1,1,1);class w1{root=new te;pos=new A;home;bodyG=new te;aimPoint=new A;rig=new te;neckG=new te;headG=new te;jawG=new te;tailBaseG=new te;tailSegs=[];hornL=new te;hornR=new te;legs=[];eyeMat;moltenMat;maneMat;hornMat;hornTipMat;ivoryMat;flashMats=[];flashState=!1;coreLight;rng=new ei("emberhorn-beast-666");world;effects;audio;callbacks;maxHp=1400;hp=1400;hornMax=200;hornHp=200;phase=1;state="dormant";facingYaw=.65;engaged=!1;attackKind=null;introTime=0;deadTime=0;hornBroken=!1;hitFlash=0;hitRecoil=0;attack=null;hazards=[];deathReported=!1;enrageTime=0;staggerTimer=0;decisionTimer=.6;chargeCd=0;breathCd=0;leavingTimer=0;walkPhase=0;speed=0;anim={bodyY:0,pitch:0,roll:0,neckX:.08,headX:0,jaw:.06,frontLift:0,legAmp:0,lowerBend:0};tailSweep=0;roamAngle=0;constructor(t,e,i,n,s){this.world=e,this.effects=i,this.audio=n,this.callbacks=s,this.home=e.bossSpawn.clone(),this.root.name="emberhorn",this.root.add(this.bodyG),t.add(this.root),this.buildModel(),this.resetHunt()}buildModel(){const t=new re({color:2369070,roughness:.62,metalness:.28}),e=new re({color:5131605,roughness:.58,metalness:.42}),i=new re({color:1185052,roughness:.34,metalness:.4}),n=new re({color:1579810,roughness:.7,metalness:.2});this.flashMats=[t,e,i,n],this.moltenMat=new re({color:2756874,emissive:16730898,emissiveIntensity:2.9,roughness:.42,metalness:.08}),this.eyeMat=new re({color:3808264,emissive:16754235,emissiveIntensity:4.6,roughness:.25,metalness:.1}),this.maneMat=new re({color:3675152,emissive:4919300,emissiveIntensity:.7,roughness:.82}),this.hornMat=new re({color:10259058,roughness:.62,metalness:.14}),this.hornTipMat=new re({color:13482904,roughness:.55,metalness:.08}),this.ivoryMat=new re({color:14274488,roughness:.52,metalness:.04});const s=this.moltenMat;this.eyeMat;const r=this.hornTipMat,o=(d,g,x,p,m,M,v,_,S=0,E=0,R=0)=>{const C=new oe(S1,g);return C.scale.set(x,p,m),C.position.set(M,v,_),C.rotation.set(S,E,R),C.castShadow=!0,C.receiveShadow=!0,d.add(C),C},l=this.bodyG;o(l,t,3.35,2.8,4.7,0,3.55,0),o(l,t,4.15,2.6,2.45,0,3.85,1.5),o(l,t,3.75,2.62,2.5,0,3.25,-1.95),o(l,n,2.6,1.1,3.9,0,2.28,-.15),o(l,i,2.65,2.45,1.2,0,3.38,2.55),o(l,e,3.25,.42,1.4,0,5,1.35),o(l,e,2.75,.4,1.25,0,4.95,-.05),o(l,e,2.9,.42,1.35,0,4.82,-1.55),o(l,e,2.5,.36,.9,0,4.42,2.35,-.25,0,0);for(const d of[-1,1])o(l,e,.78,2.45,2.65,d*1.95,4.15,1.5,0,0,d*.08),o(l,e,.56,1.3,2.2,d*2.18,4.45,1.5,0,0,d*.14),o(l,i,.7,1.9,2,d*1.72,3,-2.15),o(l,e,.3,2.2,1.5,d*2,3.65,1.45,0,0,d*.12),o(l,i,.72,2.1,.95,d*1.82,3.85,-.25),o(l,i,.66,1.55,.74,d*2.3,5.52,1.65,-.25,0,d*.5),o(l,i,.44,1.25,.5,d*2.62,6.08,1.45,-.42,0,d*.35),o(l,s,.18,.62,.2,d*2.78,6.65,1.35,-.42,0,d*.35),o(l,s,.09,1.7,.2,d*1.7,3.65,.85),o(l,s,.09,1.25,.17,d*1.7,3.2,-.35,0,0,d*.22),o(l,s,.09,1.1,.17,d*1.92,3.35,-1.35,0,0,-d*.22),o(l,s,.1,1.55,.18,d*1.35,4.4,-2.1),o(l,s,.1,1.2,.18,d*1.35,4.5,.45,.15,0,0),o(l,e,.3,1.1,.8,d*1.86,4.6,.05,.2,0,d*.1),o(l,e,.3,.85,.7,d*1.78,4.25,-1.1,-.2,0,d*.1);o(l,s,.55,1.4,.12,0,3.32,3.14),o(l,s,.22,.95,.12,-.52,3.18,3.14),o(l,s,.22,.95,.12,.52,3.18,3.14),o(l,e,.24,.95,.17,0,3.42,3.2),o(l,i,1.95,.46,.3,0,4.58,3.02),o(l,i,2.2,.42,.3,0,2.1,2.98);for(let d=0;d<6;d++){const g=2.2-d*.95,x=.95+Math.sin(d/5*Math.PI)*.7;o(l,t,.48,x,.75,0,5.35+x*.3,g,.22,0,d%2?.12:-.1),o(l,s,.2,x*.32,.22,0,5.63+x*.64,g+.08,.22,0,0)}this.coreLight=new tl(16734754,48,26,2),this.coreLight.position.set(0,3.9,3.2),l.add(this.coreLight),this.neckG.position.set(0,4.05,2.3),l.add(this.neckG),o(this.neckG,t,2.35,2.05,1.95,0,.55,.58),o(this.neckG,e,2.62,.34,1.95,0,1.22,.82),o(this.neckG,i,1.65,.42,1.6,0,1.4,.54);const c=[[-1.12,1.05,.35,.58,1.65,.75,.12,0,-.35],[1.12,1.05,.35,.58,1.65,.75,.12,0,.35],[-.86,1.55,.35,.55,2.05,.72,-.08,0,-.22],[.86,1.55,.35,.55,2.05,.72,-.08,0,.22],[-.48,1.86,.32,.6,1.9,.8,.16,0,-.12],[.48,1.86,.32,.6,1.9,.8,.16,0,.12],[0,2.05,.3,.66,1.72,.9,.2,0,0],[-.78,1.2,-.45,.5,1.6,.85,.6,0,-.4],[.78,1.2,-.45,.5,1.6,.85,.6,0,.4],[0,1.55,-.62,.62,1.75,.9,.75,0,0],[-1.5,.65,.2,.45,1.35,.78,.2,0,-.68],[1.5,.65,.2,.45,1.35,.78,.2,0,.68]];for(let d=0;d<c.length;d++){const[g,x,p,m,M,v,_,S,E]=c[d];o(this.neckG,this.maneMat,m,M,v,g,x,p,_,S,E),o(this.neckG,d%2===0?this.moltenMat:this.eyeMat,m*.3,M*.5,v*.28,g+(g>0?.04:g<0?-.04:0),x+M*.42,p,_,S,E)}this.headG.position.set(0,.93,1.55),this.neckG.add(this.headG),o(this.headG,t,2.35,1.78,2.2,0,.14,.55),o(this.headG,e,2.52,.46,1.82,0,.8,.62,.06,0,0),o(this.headG,i,1.76,.98,1.65,0,-.12,1.95),o(this.headG,e,1.52,.44,.55,0,.22,2.62),o(this.headG,i,1.86,.3,1.25,0,-.4,2.46),o(this.headG,n,.34,.2,.25,-.38,.2,2.88),o(this.headG,n,.34,.2,.25,.38,.2,2.88);for(const d of[-1,1])o(this.headG,e,.66,.32,1.05,d*.72,.72,1.33,-.1,0,d*.16),o(this.headG,n,.24,.4,.5,d*1.08,.42,1.3,0,d*.1,0),o(this.headG,this.eyeMat,.2,.23,.28,d*1.12,.44,1.48,0,d*.08,d*.08),o(this.headG,this.eyeMat,.13,.13,.35,d*.86,.48,1.72,0,d*.35,0),o(this.headG,e,.4,.72,1.5,d*1.18,-.02,.45,0,0,d*.08),o(this.headG,this.ivoryMat,.22,.52,.24,d*.72,-.55,2.6,.1,0,0),o(this.headG,this.ivoryMat,.17,.38,.2,d*.42,-.5,2.78,.12,0,0);for(const d of[-1,1])o(this.headG,t,.42,.86,.58,d*1.34,.05,.65,.15,0,d*.55),o(this.headG,r,.2,.55,.28,d*1.6,.36,.45,.1,0,d*.8);this.jawG.position.set(0,-.5,1.05),this.headG.add(this.jawG),o(this.jawG,t,1.62,.44,2,0,-.24,.84),o(this.jawG,i,1.4,.3,1.35,0,-.48,1),o(this.jawG,e,1.34,.24,.42,0,-.15,1.83);for(const d of[-1,1])o(this.jawG,this.ivoryMat,.19,.46,.2,d*.56,.16,1.6,-.08,0,0),o(this.jawG,this.ivoryMat,.15,.34,.18,d*.3,.14,1.82,-.1,0,0),o(this.jawG,t,.26,.56,.65,d*.62,-.4,.95,.1,0,d*.18);o(this.jawG,s,.55,.1,1.1,0,.05,.75);const u=(d,g)=>{const x=[[.1,.38,-.02,.62,1.12,.66,-.1,0,-.42,this.hornMat],[.5,1.05,-.2,.5,1.18,.54,-.24,0,-.62,this.hornMat],[.82,1.83,-.05,.4,.98,.43,.3,0,-.2,this.hornMat],[.82,2.44,.35,.3,.8,.32,.65,0,.32,this.hornTipMat],[.63,2.9,.78,.2,.62,.22,.85,0,.5,this.hornTipMat]];for(const[p,m,M,v,_,S,E,R,C,b]of x)o(d,b,v,_,S,g*p,m,M,E,R,g*C),o(d,this.obsidianOrPlate(),v*1.03,.11,S*1.03,g*p,m-_*.3,M,E,R,g*C);d.position.set(g*.78,.95,.35),this.headG.add(d)};u(this.hornL,-1),u(this.hornR,1),this.tailBaseG.position.set(0,3.9,-2.55),l.add(this.tailBaseG);let h=this.tailBaseG;for(let d=0;d<5;d++){const g=new te;g.position.set(0,d===0?0:.03,d===0?-.35:-1.12),h.add(g);const x=1.12-d*.14,p=1.06-d*.11;o(g,d%2===0?t:e,x,p,1.35,0,0,-.58),o(g,t,x*.86,p*.5,1.1,0,-p*.5,-.6),o(g,e,.4,.62+d*.1,.82,0,p*.62,-.52,.18,0,d%2?.12:-.12),d===3&&o(g,s,x*.62,p*.28,.32,0,.04,-1.15),d===4&&(o(g,i,.62,.58,1,0,-.02,-.95),o(g,s,.43,.43,.9,0,.02,-1.16,0,0,Math.PI/4),o(g,this.eyeMat,.25,.25,.28,0,.06,-1.68,0,0,Math.PI/4)),this.tailSegs.push(g),h=g}const f=[[-1.55,3.28,2,!0,0,-1],[1.55,3.28,2,!0,Math.PI,1],[-1.45,3.02,-2.2,!1,Math.PI,-1],[1.45,3.02,-2.2,!1,0,1]];for(const[d,g,x,p,m,M]of f){const v=new te;v.position.set(d,g,x),l.add(v),o(v,t,1.08,1.74,1.28,0,-.84,0),o(v,e,.4,1.4,1.62,M*.58,-.3,.1,0,0,M*.05),o(v,e,.9,.42,.32,0,-.1,.58,-.2,0,0),o(v,s,.12,1,.16,M*.76,-.78,.12);const _=new te;_.position.set(0,-1.64,.05),v.add(_),o(_,t,.8,1.36,.95,0,-.63,0),o(_,e,.86,.95,.34,0,-.55,.38),o(_,e,.34,1.05,.82,M*.46,-.45,.02),o(_,s,.12,.8,.14,M*.56,-.65,-.12);const S=new te;S.position.set(0,-1.35,.12),_.add(S),o(S,i,1.2,.58,1.5,0,0,.28),o(S,e,1.26,.34,.46,0,.12,.9);for(let E=-1;E<=1;E++)o(S,this.ivoryMat,.27,.29,.58,E*.4,-.12,1.13,.28,0,0);o(S,s,.5,.09,.25,0,.22,.7),this.legs.push({g:v,lower:_,paw:S,offset:m,front:p,side:M})}}obsidianOrPlate(){return this.flashMats[1]}resetHunt(){this.clearAttack(),this.clearHazards(),this.hp=this.maxHp,this.hornHp=this.hornMax,this.hornBroken=!1,this.phase=1,this.state="dormant",this.engaged=!1,this.deathReported=!1,this.deadTime=0,this.introTime=0,this.enrageTime=0,this.staggerTimer=0,this.decisionTimer=.55,this.chargeCd=1.5,this.breathCd=2.2,this.leavingTimer=0,this.facingYaw=.68,this.walkPhase=0,this.speed=0,this.hitFlash=0,this.hitRecoil=0,this.hornL.visible=!0,this.hornR.visible=!0,this.root.visible=!0,this.pos.set(this.home.x,this.world.getHeight(this.home.x,this.home.z),this.home.z),this.root.position.copy(this.pos),this.root.rotation.y=this.facingYaw,this.bodyG.rotation.set(0,0,0),this.bodyG.position.set(0,0,0),this.anim={bodyY:0,pitch:0,roll:0,neckX:.08,headX:0,jaw:.06,frontLift:0,legAmp:0,lowerBend:0},this.world.arenaHeat=0,this.updateAimPoint()}engage(t){this.state==="dormant"&&(this.engaged=!0,this.state="intro",this.introTime=0,this.facingYaw=Math.atan2(t.pos.x-this.pos.x,t.pos.z-this.pos.z),this.callbacks.onEngage(),this.audio.roar(!0),this.effects.spawnShockwave(new A(this.pos.x,this.pos.y,this.pos.z),21,"#ff8a43",.9,1),this.effects.dust(new A(this.pos.x,this.pos.y,this.pos.z),22,7,"#b69978"),this.effects.dustRing(new A(this.pos.x,this.pos.y,this.pos.z),6.4,28,"#b99c7e"),this.callbacks.onShake(.85))}disengage(){this.engaged&&(this.clearAttack(),this.clearHazards(),this.engaged=!1,this.state="return",this.leavingTimer=0,this.callbacks.onDisengage())}clearAttack(){this.attack?.indicator&&this.attack.indicator.remove(),this.attack=null,this.attackKind=null,this.tailSweep=0}clearHazards(){for(const t of this.hazards)t.indicator?.remove();this.hazards=[]}canBeHit(){return this.state==="chase"||this.state==="attack"||this.state==="stagger"}takeDamage(t,e,i){if(!this.canBeHit())return null;this.root.updateMatrixWorld(!0);const n=this.root.worldToLocal(e.clone()),s=n.z>1.85?"head":n.z<-2.9?"tail":"body";let o=t*(s==="head"?1.28:s==="tail"?.82:1)*this.rng.range(.94,1.06);const l=this.rng.chance(i.charged?.35:i.heavy?.18:.1);l&&(o*=1.55),o=Math.max(1,Math.round(o)),this.hp=Math.max(0,this.hp-o),this.hitFlash=.09,this.hitRecoil=Math.max(this.hitRecoil,i.heavy?.8:.38);let c=!1;if(s==="head"&&this.hornHp>0){const f=t*(i.charged?1:i.heavy?.55:.32)+(i.charged?24:0);this.hornHp=Math.max(0,this.hornHp-f),this.hornHp<=0&&(c=!0,this.breakHorns())}const u=this.hp<=0,h={damage:o,zone:s,crit:l,killed:u,hornBroken:c,hitPoint:e.clone(),heavy:i.heavy};return u?this.die():c?this.startStagger():this.checkPhaseThreshold(),this.callbacks.onBossHit(h),h}breakHorns(){this.hornBroken=!0,this.hornL.visible=!1,this.hornR.visible=!1;const t=new A(this.pos.x,this.pos.y+6.6,this.pos.z);this.effects.burst(t,{count:34,colors:["#d8c7a3","#a99276","#ffb055","#ff6a1a"],speed:[3,11],up:4,size:[.16,.5],life:[.5,1.1],gravity:9,grow:.35,spread:1.4}),this.callbacks.onHornBreak()}startStagger(){this.clearAttack(),this.clearHazards(),this.state="stagger",this.staggerTimer=1.55,this.callbacks.onStagger(),this.callbacks.onShake(.4)}checkPhaseThreshold(){return this.state==="dead"?!1:this.phase===1&&this.hp<=this.maxHp*.6||this.phase===2&&this.hp<=this.maxHp*.25?(this.startEnrage(this.phase+1),!0):!1}startEnrage(t){this.clearAttack(),this.clearHazards(),this.phase=t,this.state="enrage",this.enrageTime=0,this.audio.roar(!0),this.callbacks.onPhase(t),this.callbacks.onShake(1),this.effects.spawnShockwave(new A(this.pos.x,this.pos.y,this.pos.z),t===3?24:18,t===3?"#ff4b1d":"#ff7e36",.95,1),this.effects.burst(new A(this.pos.x,this.pos.y+4,this.pos.z),{count:46,colors:["#ff6a1d","#ffc16a","#ff9a3d"],speed:[4,13],up:5,size:[.15,.45],life:[.5,1.2],gravity:5}),this.effects.dustRing(new A(this.pos.x,this.pos.y,this.pos.z),5,26,"#bd9c7c"),this.effects.streaks(new A(this.pos.x,this.pos.y+1.2,this.pos.z),new A(0,1,0),18,{colors:["#ffbb66","#ff7b32","#fff0d0"],speed:[5,14],life:[.32,.75],spread:.85,stretch:.045,gravity:5}),this.decisionTimer=.35}die(){this.clearAttack(),this.clearHazards(),this.state="dead",this.deadTime=0,this.deathReported=!1,this.engaged=!1,this.audio.roar(!0),this.callbacks.onDeathStart(),this.callbacks.onShake(1),this.effects.spawnShockwave(new A(this.pos.x,this.pos.y,this.pos.z),18,"#ff6b2a",1,1.2),this.effects.burst(new A(this.pos.x,this.pos.y+4.2,this.pos.z),{count:70,colors:["#ff6b2a","#ffc56b","#ff8a3d"],speed:[3,12],up:5,size:[.16,.5],life:[.7,1.8],gravity:2.6,spread:2.2}),this.effects.dustRing(new A(this.pos.x,this.pos.y,this.pos.z),7,34,"#c3aa87"),this.effects.streaks(new A(this.pos.x,this.pos.y+1.5,this.pos.z),new A(0,1,0),30,{colors:["#ffd28b","#ff8a3c","#fff2d7"],speed:[6,17],life:[.4,.95],spread:.9,stretch:.05,gravity:6})}update(t,e,i){if(t<=0)return;this.hitFlash=Math.max(0,this.hitFlash-t),this.chargeCd=Math.max(0,this.chargeCd-t),this.breathCd=Math.max(0,this.breathCd-t);const n=i.state!=="dead"&&i.state!=="victory";let s=0;switch(this.state){case"dormant":{const o=Math.hypot(i.pos.x-this.world.arena.x,i.pos.z-this.world.arena.z);n&&o<28&&this.engage(i),this.animIdle(e);break}case"intro":{this.introTime+=t,this.facingYaw=vi(this.facingYaw,Math.atan2(i.pos.x-this.pos.x,i.pos.z-this.pos.z),4,t),this.introTime>=2.15&&(this.state="chase",this.decisionTimer=.45),this.introTime>.55&&this.introTime<1.75&&Math.sin(e*32)>.96&&this.effects.dust(new A(this.pos.x+Math.sin(this.facingYaw)*3.4,this.pos.y,this.pos.z+Math.cos(this.facingYaw)*3.4),2,2.5,"#ccb392");break}case"chase":{n?(s=this.updateChase(t,e,i),this.leavingTimer=Math.hypot(i.pos.x-this.world.arena.x,i.pos.z-this.world.arena.z)>39?this.leavingTimer+t:0,this.leavingTimer>2.4&&this.disengage()):this.animIdle(e);break}case"attack":{s=this.updateAttack(t,e,i,n);break}case"stagger":{this.staggerTimer-=t,this.staggerTimer<=0&&(this.state="chase",this.decisionTimer=.42,this.checkPhaseThreshold());break}case"enrage":{this.enrageTime+=t,this.enrageTime>=1.75&&(this.state="chase",this.decisionTimer=.3);break}case"return":{const o=this.home.x-this.pos.x,l=this.home.z-this.pos.z,c=Math.hypot(o,l);c<1.3?(this.state="dormant",this.hp=this.maxHp,this.hornHp=this.hornMax,this.hornBroken=!1,this.phase=1,this.hornL.visible=!0,this.hornR.visible=!0,this.facingYaw=.68,this.world.arenaHeat=0):(this.pos.x+=o/c*5*t,this.pos.z+=l/c*5*t,this.facingYaw=vi(this.facingYaw,Math.atan2(o,l),5,t),s=5,this.animForWalk(t,e,5)),this.pos.y=this.world.getHeight(this.pos.x,this.pos.z);break}case"dead":{this.deadTime+=t,this.deadTime<1.6&&Math.random()<t*34&&this.effects.burst(new A(this.pos.x+this.rng.range(-2.5,2.5),this.pos.y+2.6+this.rng.range(0,2.5),this.pos.z+this.rng.range(-2.5,3.5)),{count:3,colors:["#ff6a1e","#ffb654","#ff8a3a"],speed:[.8,3.5],up:3.2,size:[.18,.45],life:[.6,1.4],gravity:1.4,spread:.8}),this.deadTime>=2.45&&!this.deathReported&&(this.deathReported=!0,this.callbacks.onDeath());break}}this.updateHazards(t,e,i,n),this.pos.y=this.world.getHeight(this.pos.x,this.pos.z),this.root.position.copy(this.pos),this.root.rotation.y=this.facingYaw,this.updateAimPoint(),this.animate(t,e,s,i);const r=this.state==="dead"||this.state==="dormant"||this.state==="return"?0:this.phase===1?.25:this.phase===2?.65:1;this.world.arenaHeat=Ze(this.world.arenaHeat,r,2.2,t)}updateAimPoint(){this.aimPoint.set(this.pos.x,this.pos.y+3.9,this.pos.z)}updateChase(t,e,i){const n=i.pos.x-this.pos.x,s=i.pos.z-this.pos.z,r=Math.hypot(n,s),o=Math.atan2(n,s),l=this.phase===3?1.18:this.phase===2?1.08:1;(this.phase===3?2.25:1.72)*t,this.facingYaw=vi(this.facingYaw,o,this.phase===3?2.9:2.2,t);const c=Math.abs(Math.atan2(Math.sin(o-this.facingYaw),Math.cos(o-this.facingYaw)));let u=0;if(c<.75&&r>4.4){u=(r>10?4.3:2.9)*l,r<6&&(u*=.65);const h=Math.min(t*u,Math.max(0,r-4.2));this.pos.x+=n/r*h,this.pos.z+=s/r*h}if(this.clampToArena(17.6),this.pos.y=this.world.getHeight(this.pos.x,this.pos.z),this.animForWalk(t,e,u),this.decisionTimer-=t,this.decisionTimer<=0){const h=n*Math.sin(this.facingYaw)+s*Math.cos(this.facingYaw),f=this.chooseAttack(r,h);if(f)return this.startAttack(f,i),0;this.decisionTimer=.28}return u>1&&Math.sin(this.walkPhase)>.94&&Math.random()<t*16&&this.effects.dust(new A(this.pos.x+Math.sin(this.facingYaw)*1.4,this.pos.y,this.pos.z+Math.cos(this.facingYaw)*1.4),1,1.6,"#ab9478"),u}clampToArena(t){const e=this.pos.x-this.world.arena.x,i=this.pos.z-this.world.arena.z,n=Math.hypot(e,i);n>t&&(this.pos.x=this.world.arena.x+e/n*t,this.pos.z=this.world.arena.z+i/n*t)}chooseAttack(t,e){const i=this.rng.next();return t<6.8?e<-1.2?i<.68?"tail":"slam":i<.62?"slam":i<.82?"tail":"breath":t<10.2?i<.36?"slam":i<.63&&this.breathCd<=0?"breath":this.chargeCd<=0?"charge":this.breathCd<=0?"breath":"slam":t<16?this.chargeCd<=0&&i<(this.phase===3?.78:.64)?"charge":this.breathCd<=0?"breath":null:this.chargeCd<=0?"charge":null}chargeReach(t,e,i){const n=this.pos.x-this.world.arena.x,s=this.pos.z-this.world.arena.z,r=18.8,o=n*t+s*e,l=n*n+s*s-r*r,c=o*o-l;return c<=0?0:ne(-o+Math.sqrt(c)-.5,0,i)}startAttack(t,e){this.clearAttack();const i=e.pos.x-this.pos.x,n=e.pos.z-this.pos.z,s=Math.hypot(i,n)||.01,r=i/s,o=n/s;this.phase===3||this.phase;let l=this.pos.x+r*6,c=this.pos.z+o*6,u=this.facingYaw,h=0,f=0,d=0,g=1,x=.1,p=.7,m=0,M=this.pos.x,v=this.pos.z;if(t==="slam"){const E=this.phase===3?8.8:8.2;l=this.pos.x+r*Math.min(s,E),c=this.pos.z+o*Math.min(s,E);const R=l-this.world.arena.x,C=c-this.world.arena.z,b=Math.hypot(R,C);b>18.6&&(l=this.world.arena.x+R/b*18.6,c=this.world.arena.z+C/b*18.6),h=this.phase===3?5.15:4.65,g=this.phase===3?.82:.94,x=.1,p=.78}else if(t==="charge"){if(m=this.chargeReach(r,o,21),m<4.5){this.startAttack("slam",e);return}u=Math.atan2(r,o),M=this.pos.x+r*m,v=this.pos.z+o*m,f=m,d=.105,g=this.phase===3?.68:.83,x=.7,p=.95,this.chargeCd=this.phase===3?4.6:6}else t==="breath"?(u=Math.atan2(r,o),f=15,d=.37,g=.95,x=this.phase===3?2.1:1.85,p=.9,this.breathCd=this.phase===3?5.2:6.8):(h=6.25,g=.58,x=.3,p=.68);t==="slam"&&(this.facingYaw=vi(this.facingYaw,Math.atan2(l-this.pos.x,c-this.pos.z),1e3,1));const _=g+x+p;let S=null;t==="slam"?S=this.effects.spawnTelegraph({shape:"circle",x:l,z:c,y:this.world.arena.y,radius:h,color:16738860}):t==="tail"?S=this.effects.spawnTelegraph({shape:"circle",x:this.pos.x,z:this.pos.z,y:this.world.arena.y,radius:h,color:16747066}):t==="charge"?S=this.effects.spawnTelegraph({shape:"cone",x:this.pos.x,z:this.pos.z,y:this.world.arena.y,yaw:u,length:f,halfAngle:d,color:16735016}):S=this.effects.spawnTelegraph({shape:"cone",x:this.pos.x,z:this.pos.z,y:this.world.arena.y,yaw:u,length:f,halfAngle:d,color:16737323}),this.attack={kind:t,t:0,windup:g,active:x,recovery:p,total:_,targetX:l,targetZ:c,yaw:u,radius:h,length:f,halfAngle:d,indicator:S,hitDone:!1,chargeHit:!1,chargeDist:m,endX:M,endZ:v,dustTimer:0,tickTimer:0,fireTimer:0,soundCue:!1,tailDir:this.rng.chance(.5)?1:-1,started:!1},this.attackKind=t,this.state="attack",this.decisionTimer=0}updateAttack(t,e,i,n){const s=this.attack;if(!s)return this.state="chase",0;s.t+=t;const r=this.phase===3?1.17:this.phase===2?1.09:1;let o=0;const l=i.pos.x,c=i.pos.z;if(s.kind==="slam"){if(s.t<s.windup){if(s.indicator?.setProgress(jt(s.t/s.windup)),s.t<s.windup*.62){const u=s.targetX-this.pos.x,h=s.targetZ-this.pos.z,f=Math.hypot(u,h);if(f>4.3){const d=Math.min(t*8.4,f-4.3);this.pos.x+=u/f*d,this.pos.z+=h/f*d,o=8.4,this.facingYaw=vi(this.facingYaw,Math.atan2(u,h),8,t)}else this.facingYaw=vi(this.facingYaw,Math.atan2(s.targetX-this.pos.x,s.targetZ-this.pos.z),7,t);this.pos.y=this.world.getHeight(this.pos.x,this.pos.z),this.clampToArena(17.6)}!s.soundCue&&s.t>.12&&(s.soundCue=!0,this.audio.roar(!1)),this.animForSlam(s,e)}else if(!s.hitDone){s.hitDone=!0,s.started=!0,s.indicator?.remove(),s.indicator=null;const u=new A(s.targetX,this.world.arena.y,s.targetZ);this.effects.spawnShockwave(u,s.radius+.6,"#ff8a3c",.55,1),this.effects.burst(new A(s.targetX,this.world.arena.y+.5,s.targetZ),{count:46,colors:["#ff7a2c","#ffb452","#d8b083","#8e7e66"],speed:[3,10],up:5,size:[.18,.5],life:[.45,1.15],gravity:8,spread:2.4}),this.effects.dust(u,20,s.radius*.85,"#c0a684"),this.effects.dustRing(u,s.radius*.95,26,"#bfa384"),this.effects.impactFlash(new A(s.targetX,this.world.arena.y+.45,s.targetZ),"#ffd18a",1.7),this.effects.streaks(new A(s.targetX,this.world.arena.y+.3,s.targetZ),new A(0,1,0),20,{colors:["#ffc16b","#ff8a36","#fff0d0"],speed:[5,13],life:[.28,.64],spread:.72,stretch:.04,gravity:8}),this.audio.slam(),this.callbacks.onShake(.95),n&&Math.hypot(l-s.targetX,c-s.targetZ)<s.radius+.15&&this.callbacks.onHitPlayer(27*r,s.targetX,s.targetZ,12),this.phase>=2&&this.spawnSlamHazards(s.targetX,s.targetZ,r)}s.hitDone&&s.t>=s.total&&this.finishAttack()}else if(s.kind==="tail")if(s.t<s.windup)s.indicator?.setProgress(jt(s.t/s.windup)),this.facingYaw=vi(this.facingYaw,Math.atan2(l-this.pos.x,c-this.pos.z),3,t);else{if(!s.hitDone&&s.t>=s.windup){s.hitDone=!0,s.started=!0,s.indicator?.remove(),s.indicator=null;const h=new A(this.pos.x,this.world.arena.y,this.pos.z);this.effects.spawnShockwave(h,s.radius+.5,"#ff9a4e",.45,1.2),this.effects.dust(h,14,s.radius*.7,"#c2a585"),this.effects.dustRing(h,s.radius*.78,18,"#c1a583"),this.effects.streaks(h.clone().setY(h.y+.7),new A(Math.cos(this.facingYaw)*s.tailDir,.25,-Math.sin(this.facingYaw)*s.tailDir),10,{colors:["#ffb56a","#ff8a3d","#ead6b4"],speed:[4,10],life:[.22,.5],spread:.9,stretch:.035,gravity:5}),this.audio.swish(!0,!1),this.audio.slam(),this.callbacks.onShake(.55),n&&Math.hypot(l-this.pos.x,c-this.pos.z)<s.radius+.2&&this.callbacks.onHitPlayer(20*r,this.pos.x,this.pos.z,10)}const u=jt((s.t-s.windup)/s.active);this.tailSweep=-s.tailDir*Mt*hu(u),this.walkPhase+=t*3,s.t>=s.total&&(this.tailSweep=0,this.finishAttack())}else if(s.kind==="charge")if(s.t<s.windup)s.indicator?.setProgress(jt(s.t/s.windup)),!s.soundCue&&s.t>.1&&(s.soundCue=!0,this.audio.roar(!1));else if(s.t<s.windup+s.active){s.started||(s.started=!0,s.indicator?.remove(),s.indicator=null,this.audio.roar(!1),this.callbacks.onShake(.25),this.effects.dustRing(new A(this.pos.x,this.pos.y,this.pos.z),2.5,16,"#bda588"));const u=s.chargeDist/s.active,h=Math.sin(s.yaw),f=Math.cos(s.yaw),d=Math.hypot(s.endX-this.pos.x,s.endZ-this.pos.z),g=Math.min(u*t,d);this.pos.x+=h*g,this.pos.z+=f*g,o=u,this.facingYaw=s.yaw,s.dustTimer-=t,s.dustTimer<=0&&(s.dustTimer=.045,this.effects.dust(new A(this.pos.x-h*2,this.pos.y,this.pos.z-f*2),2,1.8,"#b69e80"),this.effects.burst(new A(this.pos.x+h*2,this.pos.y+.5,this.pos.z+f*2),{count:2,colors:["#ff8a34","#ffc168"],speed:[1,4],up:2,size:[.08,.22],life:[.25,.5],gravity:4,spread:.7}),this.rng.chance(.7)&&this.effects.streaks(new A(this.pos.x-h*2.1,this.pos.y+.8,this.pos.z-f*2.1),new A(-h,.25,-f),2,{colors:["#ffb267","#ff8435","#ffe2bb"],speed:[3,8],life:[.18,.38],spread:.5,stretch:.032,gravity:3.5})),n&&!s.chargeHit&&Math.hypot(l-this.pos.x,c-this.pos.z)<3.35&&(s.chargeHit=!0,this.callbacks.onHitPlayer(31*r,this.pos.x-h,this.pos.z-f,14),this.effects.spawnShockwave(new A(l,this.pos.y,c),3.2,"#ff9f56",.35,.5)),this.pos.y=this.world.getHeight(this.pos.x,this.pos.z),this.walkPhase+=t*17}else s.t>=s.total&&this.finishAttack();else if(s.kind==="breath")if(s.t<s.windup){if(s.indicator?.setProgress(jt(s.t/s.windup)),s.fireTimer-=t,s.fireTimer<=0){s.fireTimer=.07;const u=this.mouthPoint();this.effects.burst(u,{count:2,colors:["#ff7a2c","#ffb654"],speed:[.3,1.4],up:1.2,size:[.08,.22],life:[.25,.55],gravity:-.6,spread:.35})}!s.soundCue&&s.t>.08&&(s.soundCue=!0,this.audio.roar(!1))}else if(s.t<s.windup+s.active){if(s.started||(s.started=!0,s.tickTimer=.12,s.fireTimer=0,this.audio.fire(),this.callbacks.onShake(.35)),s.indicator?.setProgress(1),s.fireTimer-=t,s.fireTimer<=0){s.fireTimer=.035;const u=this.mouthPoint(),h=Math.sin(s.yaw),f=Math.cos(s.yaw),d=new A(h,0,f);this.effects.fireBurst(u,d,.33,4),this.rng.chance(.45)&&this.effects.streaks(u,d,2,{colors:["#ffd18a","#ff8a3d","#fff2d5"],speed:[8,17],life:[.2,.42],spread:.24,stretch:.034,gravity:-.6,drag:.45}),this.rng.chance(.14)&&this.effects.smoke(u,"#544743",1.25)}if(s.tickTimer-=t,s.tickTimer<=0&&(s.tickTimer=.48,this.effects.spawnShockwave(new A(this.pos.x+Math.sin(s.yaw)*5,this.world.arena.y,this.pos.z+Math.cos(s.yaw)*5),4.5,"#ff6e28",.3,1.4),n)){const u=l-this.pos.x,h=c-this.pos.z,f=Math.hypot(u,h),d=Math.abs(Math.atan2(Math.sin(Math.atan2(u,h)-s.yaw),Math.cos(Math.atan2(u,h)-s.yaw)));f<s.length+2&&d<s.halfAngle+.04&&this.callbacks.onHitPlayer(11*r,this.pos.x,this.pos.z,5)}}else s.indicator&&(s.indicator.remove(),s.indicator=null),s.t>=s.total&&this.finishAttack();return this.attack&&(this.pos.y=this.world.getHeight(this.pos.x,this.pos.z)),o}mouthPoint(){const t=Math.sin(this.facingYaw),e=Math.cos(this.facingYaw);return new A(this.pos.x+t*5.3,this.pos.y+5.9,this.pos.z+e*5.3)}spawnSlamHazards(t,e,i){const n=this.phase===3?5:4,s=this.phase===3?5.1:4.4,r=this.rng.range(0,Mt);for(let o=0;o<n;o++){const l=r+o/n*Mt,c=t+Math.cos(l)*s,u=e+Math.sin(l)*s,h=c-this.world.arena.x,f=u-this.world.arena.z,d=Math.hypot(h,f),g=d>18.8?this.world.arena.x+h/d*18.8:c,x=d>18.8?this.world.arena.z+f/d*18.8:u,p=this.phase===3?2.75:2.35,m=.55+o*.08,M=this.effects.spawnTelegraph({shape:"circle",x:g,z:x,y:this.world.arena.y,radius:p,color:16733480});this.hazards.push({x:g,z:x,radius:p,delay:m,timer:0,exploded:!1,indicator:M,delayDone:!1})}}updateHazards(t,e,i,n){if(this.hazards.length===0)return;const s=this.phase===3?1.17:this.phase===2?1.09:1;for(let r=this.hazards.length-1;r>=0;r--){const o=this.hazards[r];if(o.timer+=t,o.exploded)o.timer>=o.delay+.45&&this.hazards.splice(r,1);else if(o.indicator?.setProgress(jt(o.timer/o.delay)),o.timer>=o.delay){o.exploded=!0,o.indicator?.remove(),o.indicator=null;const l=new A(o.x,this.world.arena.y,o.z);this.effects.spawnShockwave(l,o.radius+.45,"#ff5a25",.42,.7),this.effects.burst(new A(o.x,this.world.arena.y+.4,o.z),{count:26,colors:["#ff5d1e","#ffb24d","#ff8c35"],speed:[2.5,8],up:4.5,size:[.16,.45],life:[.4,.9],gravity:5.5,spread:1.8}),this.audio.slam(),this.callbacks.onShake(.35),n&&Math.hypot(i.pos.x-o.x,i.pos.z-o.z)<o.radius+.1&&this.callbacks.onHitPlayer(15*s,o.x,o.z,8)}}}finishAttack(){this.clearAttack(),this.tailBaseG.rotation.y=0,this.state="chase",this.decisionTimer=Math.max(.3,this.rng.range(.62,1.18)-(this.phase-1)*.13)}pushPlayer(t){if(this.state==="dead"||t.state==="dead"||!this.root.visible)return;const e=t.pos.x-this.pos.x,i=t.pos.z-this.pos.z,n=Math.hypot(e,i),s=2.9;if(n<s&&n>1e-4){const r=s-n;t.pos.x+=e/n*r,t.pos.z+=i/n*r}}animIdle(t){this.anim.legAmp=.01,this.anim.bodyY=Math.sin(t*1.15)*.055,this.anim.pitch=Math.sin(t*.75)*.018+.015,this.anim.roll=0,this.anim.neckX=.08+Math.sin(t*.85)*.025,this.anim.headX=Math.sin(t*.6)*.03,this.anim.jaw=.06+Math.max(0,Math.sin(t*.8))*.04,this.anim.frontLift=0,this.anim.lowerBend=0}animForWalk(t,e,i){this.walkPhase+=t*(1.05+i*.55),this.anim.legAmp=ne(i*.115,0,.62),this.anim.bodyY=Math.abs(Math.sin(this.walkPhase*2))*.1*ne(i/4,0,1),this.anim.pitch=.035+ne(i*.004,0,.05),this.anim.roll=Math.sin(this.walkPhase)*.025,this.anim.neckX=.11+Math.sin(e*1.2)*.02,this.anim.headX=-.04,this.anim.jaw=.08+Math.max(0,Math.sin(e*1.3))*.04,this.anim.frontLift=0,this.anim.lowerBend=.12}animForSlam(t,e){const i=jt(t.t/t.windup),n=Ge(0,.34,i)*(1-Ge(.84,1,i));if(!t.hitDone)this.anim.pitch=-.34*n,this.anim.bodyY=.25*n,this.anim.frontLift=-.55*n,this.anim.neckX=-.1*n+.1,this.anim.headX=-.18*n,this.anim.jaw=.08+.36*n+Math.max(0,Math.sin(e*20))*.04*n,this.anim.legAmp=.02,this.anim.lowerBend=.2*n,this.anim.roll=0;else{const s=jt((t.t-t.windup)/(t.recovery+.1));this.anim.pitch=kt(.17,.04,xs(s)),this.anim.bodyY=kt(-.08,0,xs(s)),this.anim.frontLift=0,this.anim.jaw=.16*(1-s)+.06,this.anim.lowerBend=.25*(1-s),this.anim.neckX=.2,this.anim.headX=-.06}}animate(t,e,i,n){const s=this.state,r=this.attack;if(this.anim.legAmp,s==="dormant"||s==="return")s==="dormant"&&this.animIdle(e);else if(s==="intro"){const p=jt(this.introTime/2.15),m=Ge(.08,.25,p)*(1-Ge(.82,1,p));this.anim.pitch=-.11*m+.015,this.anim.bodyY=.07*m,this.anim.neckX=.08-.48*m,this.anim.headX=-.16*m,this.anim.jaw=.06+(.58+Math.sin(e*26)*.07)*m,this.anim.frontLift=-.18*m,this.anim.legAmp=.01,this.anim.roll=Math.sin(e*23)*.006*m,this.anim.lowerBend=.12*m}else if(s==="enrage"){const p=jt(this.enrageTime/1.75),m=Ge(.05,.25,p)*(1-Ge(.82,1,p));this.anim.pitch=-.14*m,this.anim.bodyY=.11*m,this.anim.neckX=.08-.45*m,this.anim.headX=-.2*m,this.anim.jaw=.06+(.62+Math.sin(e*29)*.08)*m,this.anim.frontLift=-.15*m,this.anim.roll=Math.sin(e*34)*.014*m,this.anim.legAmp=.02,this.anim.lowerBend=.15}else if(s==="stagger"){const p=1-jt(this.staggerTimer/1.55),m=Math.sin(e*22)*.025*(1-p);this.anim.pitch=.16,this.anim.bodyY=-.14,this.anim.roll=.1*Math.sin(p*Math.PI)+m,this.anim.neckX=.34,this.anim.headX=.2,this.anim.jaw=.28+Math.sin(e*8)*.06,this.anim.legAmp=.01,this.anim.lowerBend=.35*Math.sin(p*Math.PI),this.anim.frontLift=0}else if(s==="dead"){const p=jt(this.deadTime/1.9);this.anim.pitch=.24*p,this.anim.bodyY=-1.15*p,this.anim.roll=.92*p,this.anim.neckX=.42*p+.08,this.anim.headX=.28*p,this.anim.jaw=.06+.3*p,this.anim.frontLift=.1*p,this.anim.legAmp=.01,this.anim.lowerBend=.45*p}else if(s==="attack"&&r){if(r.kind==="slam")this.animForSlam(r,e);else if(r.kind==="charge"){const p=jt(r.t/r.windup);if(r.t<r.windup)this.anim.pitch=.17*p,this.anim.bodyY=-.14*p,this.anim.roll=0,this.anim.neckX=.28*p+.08,this.anim.headX=.05,this.anim.jaw=.08+.15*p,this.anim.legAmp=.05,this.anim.lowerBend=.46*p,this.anim.frontLift=.05,this.walkPhase+=t*3;else if(r.t<r.windup+r.active)this.anim.pitch=.15,this.anim.bodyY=Math.abs(Math.sin(this.walkPhase*2))*.12,this.anim.neckX=.32,this.anim.headX=.08,this.anim.jaw=.2+.12*Math.sin(e*15),this.anim.legAmp=.92,this.anim.lowerBend=.25,this.anim.frontLift=0,this.anim.roll=Math.sin(this.walkPhase)*.035;else{const m=jt((r.t-r.windup-r.active)/r.recovery);this.anim.pitch=kt(.12,.035,xs(m)),this.anim.bodyY=kt(-.08,0,m),this.anim.neckX=.16,this.anim.headX=-.04,this.anim.jaw=.1,this.anim.legAmp=kt(.4,.05,m),this.anim.lowerBend=kt(.3,.1,m),this.anim.roll=0,this.anim.frontLift=0}}else if(r.kind==="breath"){const p=jt(r.t/r.windup);if(r.t<r.windup)this.anim.pitch=-.08*p,this.anim.bodyY=.06*p,this.anim.roll=Math.sin(e*22)*.008*p,this.anim.neckX=.08-.36*p,this.anim.headX=-.12*p,this.anim.jaw=.06+.28*p+Math.sin(e*25)*.03*p,this.anim.legAmp=.02,this.anim.lowerBend=.15*p,this.anim.frontLift=-.06*p;else if(r.t<r.windup+r.active)this.anim.pitch=-.05,this.anim.bodyY=.03,this.anim.roll=Math.sin(e*17)*.012,this.anim.neckX=-.22+Math.sin(e*6)*.045,this.anim.headX=-.06+Math.sin(e*7.3)*.03,this.anim.jaw=.54+Math.sin(e*18)*.07,this.anim.legAmp=.03,this.anim.lowerBend=.2,this.anim.frontLift=-.05;else{const m=jt((r.t-r.windup-r.active)/r.recovery);this.anim.pitch=kt(-.04,.035,m),this.anim.bodyY=kt(.03,0,m),this.anim.roll=0,this.anim.neckX=kt(-.16,.1,m),this.anim.headX=0,this.anim.jaw=kt(.45,.07,m),this.anim.legAmp=.04,this.anim.lowerBend=.12,this.anim.frontLift=0}}else if(r.kind==="tail"){const p=jt(r.t/r.windup);if(r.t<r.windup)this.anim.pitch=kt(.04,-.045,p*p),this.anim.roll=.055*p,this.anim.bodyY=.035*p,this.anim.neckX=.16,this.anim.headX=-.02,this.anim.jaw=.14+Math.sin(e*14)*.04,this.anim.legAmp=.02,this.anim.lowerBend=.2,this.anim.frontLift=.02;else{const m=jt((r.t-r.windup)/r.active);this.anim.pitch=.015,this.anim.roll=.09*Math.sin(m*Math.PI),this.anim.bodyY=.02,this.anim.neckX=.14,this.anim.headX=0,this.anim.jaw=.18,this.anim.legAmp=.02,this.anim.lowerBend=.22,this.anim.frontLift=0}}}const o=1-Math.exp(-11*t);if(this.bodyG.position.y=kt(this.bodyG.position.y,this.anim.bodyY,o),this.bodyG.rotation.x=kt(this.bodyG.rotation.x,this.anim.pitch,o),this.bodyG.rotation.z=kt(this.bodyG.rotation.z,this.anim.roll,o),this.hitRecoil=Math.max(0,this.hitRecoil-t*4.8),this.hitRecoil>0){const p=this.hitRecoil*this.hitRecoil;this.bodyG.position.z=-p*.48,this.bodyG.rotation.x-=this.hitRecoil*.055,this.bodyG.position.x=Math.sin(e*72)*this.hitRecoil*.06}else this.bodyG.position.z!==0&&(this.bodyG.position.z=0,this.bodyG.position.x=0);this.neckG.rotation.x=kt(this.neckG.rotation.x,this.anim.neckX,1-Math.exp(-9*t)),this.neckG.rotation.z=kt(this.neckG.rotation.z,-this.anim.roll*.35,1-Math.exp(-8*t)),this.headG.rotation.x=kt(this.headG.rotation.x,this.anim.headX,1-Math.exp(-9*t));const l=n.pos.x-this.pos.x,c=n.pos.z-this.pos.z,u=Math.atan2(l*Math.cos(this.facingYaw)-c*Math.sin(this.facingYaw),l*Math.sin(this.facingYaw)+c*Math.cos(this.facingYaw)),h=s==="dormant"||s==="return"||s==="dead"?0:ne(u,-.38,.38);this.headG.rotation.y=kt(this.headG.rotation.y,h,1-Math.exp(-4*t)),this.jawG.rotation.x=kt(this.jawG.rotation.x,this.anim.jaw,1-Math.exp(-12*t));for(const p of this.legs){const m=Math.sin(this.walkPhase+p.offset),M=Math.cos(this.walkPhase+p.offset),v=p.front?this.anim.frontLift:0,_=m*this.anim.legAmp+v,S=Math.max(0,M)*this.anim.legAmp*.55+this.anim.lowerBend+(p.front?-v*.3:0);p.g.rotation.x=kt(p.g.rotation.x,_,1-Math.exp(-11*t)),p.lower.rotation.x=kt(p.lower.rotation.x,S,1-Math.exp(-11*t)),p.paw.rotation.x=kt(p.paw.rotation.x,-S*.25,1-Math.exp(-10*t))}const f=s==="attack"&&this.attack?.kind==="tail"?this.tailSweep:0;s==="attack"&&this.attack?.kind==="tail"?this.tailBaseG.rotation.y=f:this.tailBaseG.rotation.y=kt(this.tailBaseG.rotation.y,Math.sin(e*1.5)*.12,1-Math.exp(-4*t));for(let p=0;p<this.tailSegs.length;p++){const m=Math.sin(e*2-p*.85)*(.08+p*.028)*(s==="attack"&&this.attack?.kind==="tail"?.25:1);this.tailSegs[p].rotation.y=kt(this.tailSegs[p].rotation.y,m,1-Math.exp(-5*t)),this.tailSegs[p].rotation.x=kt(this.tailSegs[p].rotation.x,Math.sin(e*1.3-p*.7)*.04,1-Math.exp(-4*t))}const d=s==="dead"?1-jt(this.deadTime/2):1,g=(this.phase-1)*.7,x=s==="enrage"?1.5:0;if(this.moltenMat.emissiveIntensity=(2.6+g*1.1+x+Math.sin(e*5.2)*.28)*d,this.eyeMat.emissiveIntensity=((this.phase===1?4.4:this.phase===2?5.2:6.2)+Math.sin(e*3.4)*.35)*d,this.coreLight.intensity=(this.phase===1?46:this.phase===2?72:108)*(.86+Math.sin(e*7.1)*.1+(s==="enrage"?.4:0))*d,this.hitFlash>0){const p=this.hitFlash/.09;for(const m of this.flashMats)m.emissive.setRGB(1,.22,.07),m.emissiveIntensity=p*.055;this.flashState=!0}else if(this.flashState){for(const p of this.flashMats)p.emissive.setRGB(0,0,0),p.emissiveIntensity=0;this.flashState=!1}}}class b1{ctx=null;master;sfxBus;musicBus;exploreBus;battleBus;padGain;padFilter;windGain;delay;noiseBuffer;scene="silent";nextPluck=0;nextDrum=0;nextWild=0;nextHeartbeat=0;drumIndex=0;pluckIndex=0;musicVolume=.7;sfxVolume=.8;muted=!1;ready=!1;scale=[293.66,349.23,392,440,523.25,587.33];melody=[0,2,1,3,-1,2,4,3,1,0,-1,2,5,3,2,1];async init(){if(this.ready){this.ctx?.state==="suspended"&&await this.ctx.resume().catch(()=>{});return}try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e;const i=e.createGain();i.gain.value=.82;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=22,n.ratio.value=4,n.attack.value=.006,n.release.value=.24,i.connect(n),n.connect(e.destination),this.master=i,this.sfxBus=e.createGain(),this.sfxBus.gain.value=this.sfxVolume,this.sfxBus.connect(i),this.musicBus=e.createGain(),this.musicBus.gain.value=this.musicVolume,this.musicBus.connect(i);const s=e.createConvolver(),r=Math.floor(e.sampleRate*3.2),o=e.createBuffer(2,r,e.sampleRate);for(let y=0;y<2;y++){const P=o.getChannelData(y);for(let I=0;I<r;I++)P[I]=(Math.random()*2-1)*Math.pow(1-I/r,2.7)}s.buffer=o;const l=e.createGain();l.gain.value=.3,s.connect(l),l.connect(i),this.reverb=s;const c=Math.floor(e.sampleRate*2),u=e.createBuffer(1,c,e.sampleRate),h=u.getChannelData(0);let f=0;for(let y=0;y<c;y++){const P=Math.random()*2-1;f=(f+.02*P)/1.02,h[y]=P*.75+f*2.4}this.noiseBuffer=u;const d=e.createBufferSource();d.buffer=u,d.loop=!0;const g=e.createBiquadFilter();g.type="lowpass",g.frequency.value=460,g.Q.value=.5;const x=e.createGain();x.gain.value=.055,d.connect(g),g.connect(x),x.connect(i);const p=e.createOscillator();p.frequency.value=.08;const m=e.createGain();m.gain.value=180,p.connect(m),m.connect(g.frequency),d.start(),p.start(),this.windGain=x;const M=e.createBiquadFilter();M.type="lowpass",M.frequency.value=520,M.Q.value=.7;const v=e.createGain();v.gain.value=.052,M.connect(v),v.connect(this.musicBus),v.connect(s),this.padGain=v,this.padFilter=M;const _=[[73.42,"sawtooth",.22,1],[110,"triangle",.24,2],[146.83,"sine",.18,3],[220,"triangle",.11,4]];for(const[y,P,I,N]of _){const H=e.createOscillator();H.type=P,H.frequency.value=y,H.detune.value=(N-2.5)*3.2;const G=e.createGain();G.gain.value=I,H.connect(G),G.connect(M),H.start();const Z=e.createOscillator();Z.frequency.value=.035+N*.011;const J=e.createGain();J.gain.value=I*.35,Z.connect(J),J.connect(G.gain),Z.start()}const S=e.createGain();S.gain.value=1,S.connect(this.musicBus),this.exploreBus=S;const E=e.createDelay(1.2);E.delayTime.value=.43;const R=e.createGain();R.gain.value=.28;const C=e.createGain();C.gain.value=.34,E.connect(R),R.connect(E),E.connect(C),C.connect(S),C.connect(s),this.delay=E;const b=e.createGain();b.gain.value=0,b.connect(this.musicBus),this.battleBus=b,this.ready=!0,e.state==="suspended"&&await e.resume().catch(()=>{})}catch{this.ready=!1}}setVolumes(t,e){this.musicVolume=jt(t),this.sfxVolume=jt(e),this.ready&&(this.musicBus.gain.setTargetAtTime(this.muted?0:this.musicVolume,this.ctx.currentTime,.06),this.sfxBus.gain.setTargetAtTime(this.muted?0:this.sfxVolume,this.ctx.currentTime,.06))}setMuted(t){this.muted=t,this.setVolumes(this.musicVolume,this.sfxVolume)}isMuted(){return this.muted}setScene(t){if(this.scene=t,!this.ready)return;const e=this.ctx.currentTime,i=t==="battle",n=t==="paused"||t==="defeat";this.battleBus.gain.setTargetAtTime(i?1:0,e,i?.25:1.2),this.exploreBus.gain.setTargetAtTime(i?.35:n?.25:1,e,.8),this.padGain.gain.setTargetAtTime(n?.022:t==="title"?.07:.052,e,.7),this.windGain.gain.setTargetAtTime(n?.025:.055,e,.8)}getScene(){return this.scene}update(t){if(!this.ready)return;const i=this.ctx.currentTime;this.nextPluck===0&&(this.nextPluck=i+.6,this.nextDrum=i+.3,this.nextWild=i+4,this.nextHeartbeat=i+2);const n=this.scene;if((n==="title"||n==="explore")&&i>=this.nextPluck){const s=this.melody[this.pluckIndex%this.melody.length];if(this.pluckIndex++,s>=0){const r=this.scale[s];n==="title"?(this.bell(r*2,.038,1.6,i,this.exploreBus,!0),Math.random()<.45&&this.bell(r*3,.015,1.2,i+.22,this.exploreBus,!0)):this.pluckNote(r,.06,i,this.exploreBus)}this.nextPluck=i+(n==="title"?1.65:2.05)+Math.random()*.7}if(n==="battle"&&i>=this.nextDrum){const s=this.drumIndex++%16,r=s===0||s===6||s===10;this.drum(r?1:s%4===0?.7:.42,r?79:96,i,r?.3:.16),(s===6||s===14)&&this.drum(.34,136,i+.16,.12),s===0&&this.lowPulse(i,.12),this.nextDrum=i+.38}(n==="explore"||n==="title"||n==="battle")&&i>=this.nextWild&&(this.bird(i),this.nextWild=i+(n==="battle"?9:5)+Math.random()*6)}env(t,e,i,n,s,r=0){t.gain.cancelScheduledValues(e),t.gain.setValueAtTime(1e-4,e),t.gain.linearRampToValueAtTime(i,e+n),t.gain.exponentialRampToValueAtTime(Math.max(1e-4,r||1e-4),e+n+s)}noise(t,e,i,n,s,r=.8,o=0){if(!this.ready)return;const l=this.ctx,c=l.currentTime+o,u=l.createBufferSource();u.buffer=this.noiseBuffer,u.loop=t>1.8;const h=l.createBiquadFilter();h.type=i,h.Q.value=r,h.frequency.setValueAtTime(n,c),h.frequency.exponentialRampToValueAtTime(Math.max(20,s),c+t);const f=l.createGain();this.env(f,c,e,Math.min(.03,t*.15),t),u.connect(h),h.connect(f),f.connect(this.sfxBus),u.start(c),u.stop(c+t+.08)}tone(t,e,i,n,s="sine",r=0,o,l=.01){if(!this.ready)return;const c=this.ctx,u=c.currentTime+r,h=c.createOscillator();h.type=s,h.frequency.setValueAtTime(Math.max(1,t),u),h.frequency.exponentialRampToValueAtTime(Math.max(1,e),u+i);const f=c.createGain();this.env(f,u,n,l,i),h.connect(f),f.connect(o||this.sfxBus),h.start(u),h.stop(u+i+l+.08)}pluckNote(t,e,i,n){const s=this.ctx,r=s.createGain();r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(e,i+.025),r.gain.exponentialRampToValueAtTime(1e-4,i+1.8);const o=s.createOscillator();o.type="triangle",o.frequency.value=t;const l=s.createOscillator();l.type="sine",l.frequency.value=t*2.003;const c=s.createGain();c.gain.value=.2,o.connect(r),l.connect(c),c.connect(r),r.connect(n),r.connect(this.delay),o.start(i),l.start(i),o.stop(i+1.9),l.stop(i+1.9)}bell(t,e,i,n,s,r=!1){const o=this.ctx,l=o.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(e,n+.035),l.gain.exponentialRampToValueAtTime(1e-4,n+i);for(const[u,h,f]of[[1,1,"sine"],[2.01,.32,"sine"],[3.98,.1,"triangle"]]){const d=o.createOscillator();d.type=f,d.frequency.value=t*u;const g=o.createGain();g.gain.value=h,d.connect(g),g.connect(l),d.start(n),d.stop(n+i+.05)}l.connect(s);const c=this.reverb;if(r&&c)l.connect(c);else if(c){const u=o.createGain();u.gain.value=.35,l.connect(u),u.connect(c)}}drum(t,e,i,n){const s=this.ctx,r=s.createOscillator();r.type="sine",r.frequency.setValueAtTime(e,i),r.frequency.exponentialRampToValueAtTime(38,i+.28);const o=s.createGain();o.gain.setValueAtTime(1e-4,i),o.gain.linearRampToValueAtTime(n*t,i+.008),o.gain.exponentialRampToValueAtTime(1e-4,i+.4),r.connect(o),o.connect(this.battleBus),r.start(i),r.stop(i+.45);const l=s.createBufferSource();l.buffer=this.noiseBuffer;const c=s.createBiquadFilter();c.type="lowpass",c.frequency.value=950;const u=s.createGain();u.gain.setValueAtTime(n*.45,i),u.gain.exponentialRampToValueAtTime(1e-4,i+.14),l.connect(c),c.connect(u),u.connect(this.battleBus),l.start(i),l.stop(i+.18)}lowPulse(t,e){const i=this.ctx,n=i.createOscillator();n.type="sawtooth",n.frequency.value=36.71;const s=i.createBiquadFilter();s.type="lowpass",s.frequency.value=180;const r=i.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(e,t+.04),r.gain.exponentialRampToValueAtTime(1e-4,t+.95),n.connect(s),s.connect(r),r.connect(this.battleBus),n.start(t),n.stop(t+1)}bird(t){const e=this.ctx,i=2+Math.floor(Math.random()*3),n=1700+Math.random()*1300;for(let s=0;s<i;s++){const r=t+s*(.11+Math.random()*.05),o=e.createOscillator();o.type="sine";const l=n*(.85+Math.random()*.35);o.frequency.setValueAtTime(l,r),o.frequency.exponentialRampToValueAtTime(l*(1.25+Math.random()*.3),r+.07);const c=e.createGain();c.gain.setValueAtTime(1e-4,r),c.gain.linearRampToValueAtTime(.012,r+.015),c.gain.exponentialRampToValueAtTime(1e-4,r+.12),o.connect(c),c.connect(this.exploreBus),o.start(r),o.stop(r+.14)}}ui(){this.tone(420,620,.06,.035,"triangle")}uiLarge(){this.tone(220,330,.3,.07,"triangle"),setTimeout(()=>this.bell(440,.06,.8,this.ctx.currentTime,this.sfxBus),90)}step(t=!1,e=!1){this.ready&&(t?this.noise(.16,.05,"bandpass",900,1600,.8):this.noise(.075,e?.06:.04,"lowpass",300,110,.7))}swish(t=!1,e=!1){const i=t?.38:.2;this.noise(i,t?.2:.11,"bandpass",340,e?2300:1300,1.1),this.tone(e?720:520,e?180:260,i*.9,.025,"sawtooth")}hit(t=!1,e=!1,i=!1){const n=t?78:112;this.tone(n,36,t?.26:.15,t?.26:.14,"sine"),this.noise(t?.22:.12,t?.18:.1,"bandpass",i?2400:1700,500,.9),this.tone(e?380:290,210,.1,.035,"triangle"),i&&this.tone(940,520,.22,.04,"triangle")}slam(){this.tone(72,25,.6,.38,"sine"),this.noise(.55,.3,"lowpass",900,80,.6),this.noise(.18,.08,"highpass",1200,2400,.5)}roar(t=!0){if(!this.ready)return;const e=this.ctx,i=e.currentTime,n=t?1.55:.7,s=e.createGain();s.gain.setValueAtTime(1e-4,i),s.gain.linearRampToValueAtTime(.26,i+.08),s.gain.setValueAtTime(.24,i+n*.6),s.gain.exponentialRampToValueAtTime(1e-4,i+n);const r=e.createBiquadFilter();r.type="lowpass",r.Q.value=1.2,r.frequency.setValueAtTime(220,i),r.frequency.exponentialRampToValueAtTime(680,i+.34),r.frequency.exponentialRampToValueAtTime(260,i+n);const o=e.createWaveShaper(),l=new Float32Array(512);for(let u=0;u<512;u++){const h=u/255-1;l[u]=Math.tanh(h*2.6)}o.curve=l;for(const[u,h,f,d]of[[48,102,.5,"sawtooth"],[62,134,.32,"sawtooth"],[36,58,.5,"sine"]]){const g=e.createOscillator();g.type=d,g.frequency.setValueAtTime(u,i),g.frequency.exponentialRampToValueAtTime(h,i+n*.28),g.frequency.exponentialRampToValueAtTime(u*.86,i+n);const x=e.createGain();x.gain.value=f,g.connect(x),x.connect(o),g.start(i),g.stop(i+n+.08)}o.connect(r),r.connect(s),s.connect(this.sfxBus);const c=this.reverb;c&&s.connect(c),this.noise(n,.14,"bandpass",520,190,.7),this.tone(30,26,n,.22,"sine")}fire(){this.noise(1.9,.24,"bandpass",700,300,.55),this.noise(1.5,.09,"highpass",2200,700,.5,.12),this.tone(110,56,1.4,.08,"sawtooth")}chargeTick(t){this.tone(440+t*220,660+t*260,.1,.045,"triangle")}hurt(){this.tone(160,62,.22,.22,"sine"),this.noise(.18,.12,"bandpass",1400,420,.7)}heal(){[523.25,659.25,783.99,1046.5].forEach((t,e)=>this.bell(t,.06,.8,(this.ctx?.currentTime??0)+e*.075,this.sfxBus))}pickup(){this.bell(880,.055,.7,this.ctx?.currentTime??0,this.sfxBus),setTimeout(()=>this.bell(1174.66,.045,.7,this.ctx?.currentTime??0,this.sfxBus),100)}notify(){this.ready&&(this.bell(587.33,.055,1.2,this.ctx.currentTime,this.sfxBus),this.bell(880,.035,1.1,this.ctx.currentTime+.15,this.sfxBus))}hornBreak(){this.noise(.3,.24,"highpass",2800,700,.8),this.tone(210,64,.36,.24,"square"),this.tone(90,34,.6,.26,"sine"),setTimeout(()=>this.notify(),240)}damagePlayer(){this.hurt()}defeat(){const t=this.ctx?.currentTime??0;[293.66,261.63,220,146.83].forEach((e,i)=>this.bell(e,.085,2.4,t+i*.28,this.sfxBus)),this.tone(80,32,1.6,.18,"sine",.4)}victory(){if(!this.ready)return;const t=this.ctx.currentTime;[293.66,369.99,440,587.33,739.99,880].forEach((e,i)=>{this.bell(e,.085,2.8,t+i*.14,this.sfxBus),this.bell(e*.5,.045,3.4,t+i*.14,this.sfxBus)}),this.tone(73.42,73.42,3.2,.12,"triangle",.07,void 0,.3)}whooshAir(){this.noise(.6,.1,"bandpass",280,1100,.5)}}class T1{keys=new Set;pressed=new Set;mouseDX=0;mouseDY=0;wheel=0;pointerLocked=!1;pointerSupported="requestPointerLock"in HTMLElement.prototype;lightClick=!1;heavyDown=!1;heavyUp=!1;heavyDownEdge=!1;active=!0;onPointerLockLost=null;hadLock=!1;canvas;touchLook=null;constructor(t){this.canvas=t,window.addEventListener("keydown",this.onKeyDown,{passive:!1}),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),document.addEventListener("visibilitychange",this.onBlur),document.addEventListener("pointerlockchange",this.onLockChange),document.addEventListener("pointerlockerror",()=>{this.pointerLocked=!1}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.addEventListener("mousedown",this.onMouseDown),window.addEventListener("mouseup",this.onMouseUp),window.addEventListener("mousemove",this.onMouseMove),t.addEventListener("wheel",this.onWheel,{passive:!1}),t.addEventListener("pointerdown",this.onTouchDown,{passive:!0}),window.addEventListener("pointermove",this.onTouchMove,{passive:!0}),window.addEventListener("pointerup",this.onTouchUp,{passive:!0})}onKeyDown=t=>{const e=t.target;e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA")||(this.active&&["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault(),this.active&&["KeyW","KeyA","KeyS","KeyD","KeyJ","KeyK","KeyE","KeyQ","KeyF","KeyR"].includes(t.code)&&t.preventDefault(),t.repeat||this.pressed.add(t.code),this.keys.add(t.code))};onKeyUp=t=>this.keys.delete(t.code);onBlur=()=>{this.keys.clear(),this.heavyDown=!1};onLockChange=()=>{const t=document.pointerLockElement===this.canvas,e=this.pointerLocked;this.pointerLocked=t,t&&(this.hadLock=!0),e&&!t&&this.hadLock&&(this.hadLock=!1,this.onPointerLockLost?.()),t||(this.mouseDX=this.mouseDY=0)};onMouseDown=t=>{this.active&&this.pointerLocked&&(t.button===0&&(this.lightClick=!0),t.button===2&&(this.heavyDown||(this.heavyDownEdge=!0),this.heavyDown=!0))};onMouseUp=t=>{t.button===2&&this.heavyDown&&(this.heavyDown=!1,this.heavyUp=!0)};onMouseMove=t=>{document.pointerLockElement===this.canvas&&(this.mouseDX+=t.movementX||0,this.mouseDY+=t.movementY||0)};onWheel=t=>{this.active&&(t.preventDefault(),this.wheel+=Math.sign(t.deltaY))};onTouchDown=t=>{t.pointerType!=="touch"||!this.active||t.clientX<window.innerWidth*.42||this.touchLook===null&&(this.touchLook={id:t.pointerId,x:t.clientX,y:t.clientY})};onTouchMove=t=>{!this.touchLook||t.pointerId!==this.touchLook.id||(this.mouseDX+=(t.clientX-this.touchLook.x)*1.6,this.mouseDY+=(t.clientY-this.touchLook.y)*1.6,this.touchLook.x=t.clientX,this.touchLook.y=t.clientY)};onTouchUp=t=>{this.touchLook&&t.pointerId===this.touchLook.id&&(this.touchLook=null)};requestLock(){if(document.pointerLockElement!==this.canvas)try{const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}exitLock(){document.pointerLockElement===this.canvas&&document.exitPointerLock?.()}down(t){return this.keys.has(t)}wasPressed(t){return this.pressed.has(t)}consume(t){return this.pressed.has(t)?(this.pressed.delete(t),!0):!1}consumeLight(){const t=this.lightClick;return this.lightClick=!1,t}consumeHeavyDown(){return this.heavyDownEdge?(this.heavyDownEdge=!1,!0):!1}consumeHeavyUp(){const t=this.heavyUp;return this.heavyUp=!1,t}clearMouse(){this.mouseDX=0,this.mouseDY=0,this.wheel=0,this.lightClick=!1,this.heavyUp=!1,this.heavyDownEdge=!1}endFrame(){this.pressed.clear(),this.mouseDX=0,this.mouseDY=0,this.wheel=0,this.lightClick=!1,this.heavyUp=!1}reset(){this.keys.clear(),this.pressed.clear(),this.heavyDown=!1,this.heavyDownEdge=!1,this.heavyUp=!1,this.lightClick=!1,this.clearMouse()}setVirtual(t,e,i=!1){e?(this.keys.add(t),i&&this.pressed.add(t)):this.keys.delete(t)}triggerVirtual(t){this.pressed.add(t)}dispose(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onBlur)}}const gt=a=>document.getElementById(a);class E1{world;dmgLayer=gt("numbers-layer");hud=gt("hud");title=gt("title-screen");loading=gt("loading-screen");pause=gt("pause-screen");guide=gt("guide-screen");victory=gt("victory-screen");defeat=gt("defeat-screen");fade=gt("fade-overlay");hurt=gt("hurt-vignette");flashEl=gt("flash-overlay");toastStack=gt("toast-stack");areaBannerEl=gt("area-banner");bossBannerEl=gt("boss-banner");reticle=gt("lock-reticle");reticleDist=gt("reticle-dist");marker=gt("hunt-marker");markerDist=gt("hunt-marker-dist");markerLabel=document.querySelector("#hunt-marker .marker-label");cursorHint=gt("cursor-hint");chargeHud=gt("charge-hud");chargeFill=gt("charge-fill");chargeLabel=gt("charge-label");chargeHint=gt("charge-hint");bossHud=gt("boss-hud");bossFill=gt("boss-hp-fill");bossLag=gt("boss-hp-lag");bossHpText=gt("boss-hp-text");bossPhase=gt("boss-phase-label");bossWarning=gt("boss-warning");hornFill=gt("boss-horn-fill");hornState=gt("horn-state");hpFill=gt("hp-fill");hpLag=gt("hp-lag");hpText=gt("hp-text");staminaFill=gt("stamina-fill");potionCount=gt("potion-count");potionPips=Array.from(document.querySelectorAll(".potion-pip"));questStep=gt("quest-step");questDistance=gt("quest-distance");questTitle=gt("quest-title");areaName=gt("area-name");areaSub=gt("area-sub");huntTimer=gt("hunt-timer");compass=gt("compass");minimap=gt("minimap");compassCtx;minimapCtx;floats=[];numbersClock=0;audioBars=null;titleRecord=gt("title-record");recordBest=gt("record-best");recordKills=gt("record-kills");pauseObjective=gt("pause-objective");sensRange=gt("sens-range");musicRange=gt("music-range");sfxRange=gt("sfx-range");sensVal=gt("sens-val");musicVal=gt("music-val");sfxVal=gt("sfx-val");qualityButtons=Array.from(document.querySelectorAll(".quality-btn"));soundBtn=gt("btn-sound");soundLabel=gt("sound-label");lastBossPct=-1;lastCrit=!1;bannerTimer=0;bossBannerTimer=0;constructor(t){this.world=t,this.compassCtx=this.compass.getContext("2d"),this.minimapCtx=this.minimap.getContext("2d"),this.audioBars=document.querySelector(".sound-bars"),this.setQualityButtons("auto")}showLoading(t){this.loading.classList.toggle("hidden",!t)}setLoading(t,e){const i=Math.round(Math.max(0,Math.min(1,t))*100),n=gt("loading-fill");n.style.width=`${i}%`,gt("loading-percent").textContent=`${i}%`,e&&(gt("loading-label").textContent=e)}showTitle(t){this.title.classList.toggle("hidden",!t)}showPause(t){this.pause.classList.toggle("hidden",!t)}showGuide(t){this.guide.classList.toggle("hidden",!t)}showVictoryScreen(t){this.victory.classList.toggle("hidden",!t)}showDefeatScreen(t){this.defeat.classList.toggle("hidden",!t)}hideAllScreens(){this.showTitle(!1),this.showPause(!1),this.showGuide(!1),this.showVictoryScreen(!1),this.showDefeatScreen(!1)}setHudVisible(t){this.hud.classList.toggle("is-hidden",!t),this.hud.setAttribute("aria-hidden",t?"false":"true")}setFade(t){this.fade.classList.toggle("active",t)}clearTransient(){this.dmgLayer.replaceChildren(),this.floats=[],this.toastStack.replaceChildren(),this.areaBannerEl.classList.remove("show"),this.bossBannerEl.classList.remove("show"),this.setCharge(!1),this.setLockVisible(!1),this.setHuntMarker(!1)}setTitleRecord(t){t.bestTime!==null&&t.kills>0?(this.titleRecord.classList.remove("hidden"),this.recordBest.textContent=Hs(t.bestTime),this.recordKills.textContent=String(t.kills)):this.titleRecord.classList.add("hidden")}updatePlayerHud(t){const e=Math.max(0,Math.min(1,t.hp/t.maxHp)),i=Math.max(0,Math.min(1,t.stamina/t.maxStamina));this.hpFill.style.width=`${e*100}%`,this.hpLag.style.width=`${e*100}%`,this.hpText.textContent=String(Math.ceil(t.hp)),this.staminaFill.style.width=`${i*100}%`,this.potionCount.textContent=String(t.potions);for(let s=0;s<this.potionPips.length;s++)this.potionPips[s].classList.toggle("used",s>=t.potions);const n=e<=.3&&t.state!=="dead"&&t.state!=="victory";n!==this.lastCrit&&(this.lastCrit=n,this.hurt.classList.toggle("critical",n))}setHuntTimer(t){this.huntTimer.textContent=Hs(t)}updateQuest(t,e,i){this.questStep.textContent!==t&&(this.questStep.textContent=t),this.questDistance.textContent!==e&&(this.questDistance.textContent=e),i&&this.questTitle.textContent!==i&&(this.questTitle.textContent=i,this.pauseObjective.textContent=i)}updateArea(t,e){this.areaName.textContent=t,this.areaSub.textContent=e}updateBossHud(t){const e=t.engaged&&t.state!=="dead";if(document.body.classList.toggle("boss-active",e),this.bossHud.classList.toggle("is-hidden",!e),document.querySelectorAll(".boss-hud, .boss-hud *"),!e){this.lastBossPct=-1;return}const i=Math.max(0,t.hp/t.maxHp),n=Math.round(i*100);this.bossFill.style.width=`${i*100}%`,this.bossLag.style.width=`${i*100}%`,n!==this.lastBossPct&&(this.lastBossPct=n,this.bossHpText.textContent=String(n));const s=Math.max(0,t.hornHp/t.hornMax);this.hornFill.style.width=`${s*100}%`,this.hornState.textContent=t.hornBroken?"已崩裂":s<.45?"龟裂":"完好",this.hornState.classList.toggle("broken",t.hornBroken);let r="熔核初醒";t.phase===2&&(r="熔核觉醒"),t.phase===3&&(r="狂怒 · 熔核过载"),t.state==="stagger"&&(r="失衡"),t.state==="intro"&&(r="王庭之主"),this.bossPhase.textContent=r;const o={slam:"撼地重击",charge:"蓄力冲撞",breath:"烬火吐息",tail:"回旋尾扫"};let l="";t.state==="attack"&&t.attackKind?l=`▲ ${o[t.attackKind]}`:t.state==="enrage"?l="▲ 熔核过载":t.state==="stagger"?l="◆ 失衡 · 全力进攻":t.state==="intro"?l="◆ 苍岭霸主":t.phase===3&&(l="狂怒"),this.bossWarning.textContent!==l&&(this.bossWarning.textContent=l)}setCharge(t,e=0){if(this.chargeHud.classList.toggle("is-hidden",!t),this.chargeHud.setAttribute("aria-hidden",t?"false":"true"),!t)return;const i=Math.round(e*100);this.chargeFill.style.width=`${i}%`;const n=e>=.68;this.chargeHud.classList.toggle("is-max",n),this.chargeLabel.textContent=n?"破空斩 · 已就绪":"重斩蓄力",this.chargeHint.textContent=n?"松开 · 释放破空斩":"按住 K / 右键蓄力"}setLockVisible(t){this.reticle.classList.toggle("is-hidden",!t)}setReticle(t,e,i){this.reticle.style.transform=`translate3d(${t.toFixed(1)}px, ${e.toFixed(1)}px, 0)`,this.reticleDist.textContent=`锁定 · ${Math.round(i)} m`}setHuntMarker(t){this.marker.classList.toggle("is-hidden",!t)}setMarkerLabel(t){this.markerLabel.textContent!==t&&(this.markerLabel.textContent=t)}setMarker(t,e,i){this.marker.style.transform=`translate3d(${t.toFixed(1)}px, ${e.toFixed(1)}px, 0) translate(-50%, -50%)`,this.markerDist.textContent=`${Math.round(i)} m`}setCursorHint(t){this.cursorHint.classList.toggle("is-hidden",!t)}spawnNumber(t,e,i,n="",s={}){const r=document.createElement("div");r.className=`dmg ${i}`;const o=document.createElement("span");if(o.textContent=String(e),r.appendChild(o),n){const c=document.createElement("small");c.textContent=n,r.appendChild(c)}this.dmgLayer.appendChild(r);const l=s.life??(i==="info"?1.5:i==="heal"?1.25:.95);if(this.floats.push({el:r,x:t.x,y:t.y,z:t.z,age:0,life:l,drift:s.drift??Math.random()*36-18,phase:Math.random()*Mt}),this.floats.length>48){const c=this.floats.shift();c&&c.el.remove()}}floatText(t,e,i="info",n={}){this.spawnNumber(t,e,i,"",n)}updateNumbers(t,e,i,n){const s=A1;for(let r=this.floats.length-1;r>=0;r--){const o=this.floats[r];if(o.age+=t,o.age>=o.life){o.el.remove(),this.floats.splice(r,1);continue}if(s.set(o.x,o.y,o.z).project(e),s.z<-1||s.z>1){o.el.style.display="none";continue}o.el.style.display="";const c=(s.x*.5+.5)*i,u=(-s.y*.5+.5)*n,h=o.age/o.life,f=.55+.45*Math.min(1,o.age/.1)+Math.max(0,.13-o.age)*1.2,d=o.drift*Math.min(1,o.age/.35)+Math.sin(o.age*5+o.phase)*4,g=-66*h-6,x=h<.7?1:1-(h-.7)/.3;o.el.style.opacity=String(Math.max(0,x)),o.el.style.transform=`translate3d(${c.toFixed(1)}px, ${u.toFixed(1)}px, 0) translate(-50%, -50%) translate(${d.toFixed(1)}px, ${g.toFixed(1)}px) scale(${f.toFixed(3)})`}}hitVignette(){this.hurt.classList.add("hit"),window.setTimeout(()=>this.hurt.classList.remove("hit"),130)}flashScreen(){this.flashEl.classList.add("on"),window.setTimeout(()=>this.flashEl.classList.remove("on"),70)}toast(t,e="",i="gold",n=3200){for(;this.toastStack.children.length>=4;)this.toastStack.firstElementChild?.remove();const s=document.createElement("div");s.className=`toast ${i}`;const r=document.createElement("span");if(r.textContent=t,s.appendChild(r),e){const o=document.createElement("small");o.textContent=e,s.appendChild(o)}this.toastStack.appendChild(s),window.setTimeout(()=>{s.classList.add("out"),window.setTimeout(()=>s.remove(),360)},n)}areaBanner(t,e,i="NOW ENTERING"){const n=this.areaBannerEl;n.querySelector(".area-banner-kicker").textContent=i,n.querySelector(".area-banner-title").textContent=t,n.querySelector(".area-banner-sub").textContent=e,n.classList.remove("show"),n.offsetWidth,n.classList.add("show"),window.clearTimeout(this.bannerTimer),this.bannerTimer=window.setTimeout(()=>n.classList.remove("show"),3800)}bossBanner(t,e,i,n="default"){const s=this.bossBannerEl;s.querySelector(".boss-banner-kicker").textContent=t,s.querySelector(".boss-banner-title").textContent=e,s.querySelector(".boss-banner-sub").textContent=i,s.classList.toggle("ember",n==="ember"),s.classList.remove("show"),s.offsetWidth,s.classList.add("show"),window.clearTimeout(this.bossBannerTimer),this.bossBannerTimer=window.setTimeout(()=>s.classList.remove("show"),3100)}updateCompass(t,e,i){const n=this.compassCtx,s=this.compass.width,r=this.compass.height;n.clearRect(0,0,s,r);const o=s/2,l=-t,c=s/2/(Math.PI*.4),u=s/2-46,h=n.createLinearGradient(0,0,s,0);h.addColorStop(0,"rgba(240,225,200,0)"),h.addColorStop(.16,"rgba(240,225,200,0.75)"),h.addColorStop(.84,"rgba(240,225,200,0.75)"),h.addColorStop(1,"rgba(240,225,200,0)"),n.strokeStyle=h,n.fillStyle=h,n.lineWidth=2;const f=Math.floor((l-1.5)*180/Math.PI/5)*5,d=Math.ceil((l+1.5)*180/Math.PI/5)*5,g={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"};for(let x=f;x<=d;x+=5){const p=(x%360+360)%360,m=(x*Math.PI/180-l+Math.PI*3)%Mt-Math.PI,M=o+m*c;if(Math.abs(M-o)>u+6)continue;const v=1-Math.max(0,(Math.abs(M-o)-u*.72)/(u*.28));n.globalAlpha=Math.max(0,v);const _=p%45===0,S=p%15===0;if(n.lineWidth=_?2.4:S?1.6:1.2,n.beginPath(),n.moveTo(M,_?29:S?34:38),n.lineTo(M,_?42:41),n.stroke(),_){const E=g[p]||"";n.font=`${E.length===1?'700 26px "Cinzel", serif':'600 14px "Oxanium", sans-serif'}`,n.textAlign="center",n.textBaseline="middle",n.fillStyle=E==="N"?"#ffe2b0":"rgba(238,224,200,0.82)",n.fillText(E,M,E.length===1?17:20)}else S&&(n.font='500 11px "Oxanium", sans-serif',n.fillStyle="rgba(230,210,180,0.42)",n.textAlign="center",n.textBaseline="middle",n.fillText(String(p),M,16))}n.globalAlpha=1;for(const x of e){const p=x.x-i.x,m=x.z-i.z;let v=(Math.atan2(p,-m)-l+Math.PI*3)%Mt-Math.PI;const _=Math.max(-1.26,Math.min(1.26,v)),S=o+_*c,E=58;if(n.save(),n.translate(S,E),n.rotate(Math.PI/4),n.fillStyle=x.color,n.shadowColor=x.color,n.shadowBlur=14,n.fillRect(-7,-7,14,14),n.shadowBlur=0,n.strokeStyle="rgba(20,16,12,0.75)",n.lineWidth=2,n.strokeRect(-7,-7,14,14),n.restore(),Math.abs(v)>1.26){n.fillStyle=x.color,n.beginPath();const R=Math.sign(v);n.moveTo(S+R*14,E),n.lineTo(S+R*7,E-6),n.lineTo(S+R*7,E+6),n.closePath(),n.fill()}}n.fillStyle="#f5d79c",n.beginPath(),n.moveTo(o,3),n.lineTo(o-6,12),n.lineTo(o+6,12),n.closePath(),n.fill()}updateMinimap(t,e,i,n){const s=this.minimapCtx,r=this.minimap.width,o=r/2,l=x=>(x/Qi*.5+.5)*r,c=x=>(x/Qi*.5+.5)*r;s.clearRect(0,0,r,r),s.save(),s.beginPath(),s.arc(o,o,o-2,0,Mt),s.clip(),s.drawImage(this.world.minimapBase,0,0,r,r);const u=s.createRadialGradient(o,o,o*.48,o,o,o);u.addColorStop(0,"rgba(7,10,11,0)"),u.addColorStop(1,"rgba(4,8,9,0.72)"),s.fillStyle=u,s.fillRect(0,0,r,r);const h=l(t.pos.x),f=c(t.pos.z);s.save(),s.translate(h,f),s.rotate(-e);const d=s.createRadialGradient(0,0,0,0,0,115);d.addColorStop(0,"rgba(255,231,190,0.24)"),d.addColorStop(1,"rgba(255,231,190,0)"),s.fillStyle=d,s.beginPath(),s.moveTo(0,0),s.arc(0,0,115,-Math.PI/2-.62,-Math.PI/2+.62),s.closePath(),s.fill(),s.restore(),s.strokeStyle="rgba(250,218,158,0.38)",s.lineWidth=1.4,s.setLineDash([4,5]),s.beginPath();for(let x=0;x<this.world.path.length;x+=5){const p=this.world.path[x];x===0?s.moveTo(l(p.x),c(p.z)):s.lineTo(l(p.x),c(p.z))}s.stroke(),s.setLineDash([]),s.fillStyle="#e7c58e",s.fillRect(l(this.world.camp.x)-4,c(this.world.camp.z)-4,8,8),s.strokeStyle="rgba(22,16,10,0.8)",s.lineWidth=1.5,s.strokeRect(l(this.world.camp.x)-4,c(this.world.camp.z)-4,8,8);for(const x of this.world.pickups)x.collected||(s.save(),s.translate(l(x.group.position.x),c(x.group.position.z)),s.rotate(Math.PI/4),s.fillStyle="#ffad58",s.fillRect(-2.6,-2.6,5.2,5.2),s.restore());if(i){const x=l(this.bossPos.x),p=c(this.bossPos.z),m=7+Math.sin(this.numbersClock*3.2)*2;s.strokeStyle=n?"rgba(255,203,128,0.9)":"rgba(255,128,64,0.55)",s.lineWidth=2,s.beginPath(),s.arc(x,p,m+3,0,Mt),s.stroke(),s.save(),s.translate(x,p),s.rotate(Math.PI/4),s.fillStyle=n?"#ffd18a":"#ff8a46",s.shadowColor="#ff7a3a",s.shadowBlur=12,s.fillRect(-6,-6,12,12),s.shadowBlur=0,s.strokeStyle="rgba(25,13,8,0.8)",s.lineWidth=2,s.strokeRect(-6,-6,12,12),s.restore()}const g=Math.atan2(Math.sin(t.facingYaw),-Math.cos(t.facingYaw));s.save(),s.translate(h,f),s.rotate(g),s.shadowColor="rgba(0,0,0,0.8)",s.shadowBlur=6,s.fillStyle="#f9edd5",s.beginPath(),s.moveTo(0,-11),s.lineTo(7,8),s.lineTo(0,4.5),s.lineTo(-7,8),s.closePath(),s.fill(),s.shadowBlur=0,s.strokeStyle="rgba(20,18,14,0.8)",s.lineWidth=1.6,s.stroke(),s.restore(),s.restore()}setBossPos(t){this.bossPos.copy(t)}bossPos=new A;showVictory(t){gt("victory-time").textContent=Hs(t.time),gt("victory-damage").textContent=String(t.damage),gt("victory-maxhit").textContent=String(t.maxHit),gt("victory-horn").textContent=`${t.hornBreaks} / 2`,gt("victory-potions").textContent=String(t.potionsUsed),gt("victory-rank").textContent=t.rank,gt("victory-best").textContent=t.isNewRecord?`新纪录 · 最佳用时 ${Hs(t.bestTime)}`:`最佳用时 ${Hs(t.bestTime)}`,this.showVictoryScreen(!0)}showDefeat(t){const e=["","一","二","三"];gt("defeat-phase").textContent=e[Math.max(1,Math.min(3,t.phase))]||String(t.phase),gt("defeat-progress").textContent=`${Math.round(t.progress*100)}%`,this.showDefeatScreen(!0)}syncSettings(t){this.sensRange.value=String(t.sensitivity),this.musicRange.value=String(t.music),this.sfxRange.value=String(t.sfx),this.sensVal.textContent=t.sensitivity.toFixed(1),this.musicVal.textContent=`${Math.round(t.music*100)}%`,this.sfxVal.textContent=`${Math.round(t.sfx*100)}%`;for(const e of[this.sensRange,this.musicRange,this.sfxRange])this.paintRange(e);this.setQualityButtons(t.quality),this.soundLabel.textContent=t.muted?"音效 关":"音效 开",this.soundBtn.classList.toggle("is-muted",t.muted)}paintRange(t){const e=Number(t.min),i=Number(t.max),n=Number(t.value),s=i===e?0:(n-e)/(i-e)*100;t.style.setProperty("--range-p",`${s}%`)}setQualityButtons(t){for(const e of this.qualityButtons)e.classList.toggle("is-active",e.dataset.quality===t)}setSoundState(t){this.soundLabel.textContent=t?"音效 关":"音效 开",this.soundBtn.classList.toggle("is-muted",t),this.syncSettingsValues()}syncSettingsValues(){}refreshQuality(){this.setQualityButtons("auto")}get ranges(){return{sens:this.sensRange,music:this.musicRange,sfx:this.sfxRange}}get rangeValues(){return{sens:this.sensVal,music:this.musicVal,sfx:this.sfxVal}}get qualityEls(){return this.qualityButtons}get soundElements(){return{button:this.soundBtn,label:this.soundLabel}}}const A1=new A,Re=a=>document.getElementById(a),Il=Re("game-canvas"),uu="voxel-hunt-settings-v1",du="voxel-hunt-save-v1",R1={music:.7,sfx:.8,muted:!1,sensitivity:1,quality:"auto"},C1={bestTime:null,hunts:0,kills:0};function fu(a,t,e){try{const i=localStorage.getItem(a);if(!i)return{...t};const n=JSON.parse(i);if(e(n))return{...t,...n}}catch{}return{...t}}function L1(a){if(!a||typeof a!="object")return!1;const t=a;return typeof t.music=="number"&&typeof t.sfx=="number"&&typeof t.sensitivity=="number"&&typeof t.muted=="boolean"&&["auto","high","performance"].includes(String(t.quality))}function P1(a){if(!a||typeof a!="object")return!1;const t=a;return(t.bestTime===null||typeof t.bestTime=="number")&&typeof t.hunts=="number"&&typeof t.kills=="number"}let pe=fu(uu,R1,L1),Ui=fu(du,C1,P1);function nr(){try{localStorage.setItem(uu,JSON.stringify(pe))}catch{}}function D1(){try{localStorage.setItem(du,JSON.stringify(Ui))}catch{}}let Ut="loading",ci=0,ke=0,nl=performance.now(),sl=!1,io=0,Oa=0,Sh=60,sr=60,Nn=0,ar=0,dr=!1,Vi=null,ni=0,ea=0,$e=!1,Ni=!1,ia="",pu=!1,Za=0,mu=0,rr="start",or=3,al=!1,sa=!1,_s="high";const on=(()=>{try{return window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window&&Math.min(window.innerWidth,window.innerHeight)<900}catch{return!1}})(),Ul=()=>({time:0,totalDamage:0,maxHit:0,hornBreaks:0,damageTaken:0,hits:0});let Fe=Ul(),Gn=[],We,en,bt,nn,Ts,Ot,ee,Bt,_t,k,X,$;const q={yaw:.92,pitch:.2,dist:9.5,fov:55,pos:new A,look:new A,shake:0,lockManual:0,fovKick:0,rollKick:0},zn=new A,Nl=new A;let zl=46;const _i=new A,Vs=new A,Ws=new A,Li=new Pt,Ti=new A,Ln=new A,On=new A,fs=new A,wh=new A,bi=new A,no=()=>new Promise(a=>requestAnimationFrame(()=>a())),bh=a=>new Promise(t=>window.setTimeout(t,a));function Ba(a,t){const e=Math.round(Math.max(0,Math.min(1,a))*100),i=Re("loading-fill");i&&(i.style.width=`${e}%`);const n=Re("loading-percent");if(n&&(n.textContent=`${e}%`),t){const s=Re("loading-label");s&&(s.textContent=t)}}function I1(){We=new Bg({canvas:Il,antialias:!1,powerPreference:"high-performance",stencil:!1}),We.setClearColor(659732,1),We.shadowMap.enabled=!0,We.shadowMap.type=Ch,We.toneMapping=dl,We.toneMappingExposure=1.16,We.outputColorSpace=ii,en=new Fd,bt=new Mi(55,window.innerWidth/Math.max(1,window.innerHeight),.1,1300),bt.position.set(62,30,78),bt.lookAt(24,15,34),en.add(bt);const a=new Ri(window.innerWidth,window.innerHeight,{type:Wi,samples:2});nn=new Yg(We,a),nn.addPass(new qg(en,bt)),Ts=new bs(new Pt(window.innerWidth,window.innerHeight),.42,.55,.78),nn.addPass(Ts),nn.addPass(new Zg)}function rl(){const a=Math.min(window.devicePixelRatio||1,_s==="high"?1.5:1);return Math.max(.75,a)}function fr(){if(!sa)return;if(pe.quality==="auto"){const e=on||(navigator.hardwareConcurrency||8)<=4||window.innerWidth<760;_s=dr||e?"performance":"high"}else _s=pe.quality==="performance"?"performance":"high";const a=_s==="high",t=rl();if(We.setPixelRatio(t),nn.setPixelRatio(t),Ts.enabled=a,Ts.strength=a?.42:0,Ot?.sun){const e=a?2048:1024;Ot.sun.shadow.mapSize.x!==e&&(Ot.sun.shadow.mapSize.set(e,e),Ot.sun.shadow.map&&(Ot.sun.shadow.map.dispose(),Ot.sun.shadow.map=null))}$?.setQualityButtons(pe.quality),U1()}function U1(){if(!We||!bt)return;const a=Math.max(320,window.innerWidth),t=Math.max(240,window.innerHeight);We.setPixelRatio(rl()),We.setSize(a,t,!1),nn.setPixelRatio(rl()),nn.setSize(a,t),bt.aspect=a/t,bt.updateProjectionMatrix(),ee&&sa&&(We.getDrawingBufferSize(Li),ee.resize(Li.y,bt.fov))}function N1(a,t,e){t.set(62+Math.sin(a*.055)*3.2,30.5+Math.sin(a*.037)*1.25,78+Math.cos(a*.047)*2),e.set(24+Math.sin(a*.031)*1.7,14.6+Math.sin(a*.042)*.6,34+Math.cos(a*.034)*1.7)}function Fl(a){bt.fov=46,N1(ke,Ti,On),q.pos.copy(Ti),q.look.copy(On),q.fov=46,bt.position.copy(Ti),bt.lookAt(On),bt.updateProjectionMatrix(),ee&&(We.getDrawingBufferSize(Li),ee.resize(Li.y,bt.fov))}function gu(a,t,e=0){q.pitch=ne(q.pitch,-.12,.92),q.dist=ne(q.dist,5.5,14.5),Ln.set(k.pos.x,k.pos.y+1.9,k.pos.z);const i=q.dist+e,n=Math.cos(q.pitch)*i;a.set(Ln.x+Math.sin(q.yaw)*n,Ln.y+Math.sin(q.pitch)*i+.35,Ln.z+Math.cos(q.yaw)*n);for(let s=.25;s<=1.001;s+=.25){const r=kt(Ln.x,a.x,s),o=kt(Ln.z,a.z,s),l=Ot.getHeight(r,o)+.82;a.y<l+(1-s)*.4&&(a.y=l+(1-s)*.4)}xu(Ln,a),t.set(k.pos.x,k.pos.y+2.04,k.pos.z)}function xu(a,t){const e=t.x-a.x,i=t.z-a.z;let n=1;const s=X&&X.root.visible&&X.state!=="dead"&&X.state!=="dormant"&&X.state!=="return";for(let r=.12;r<=1.0001;r+=.05){const o=a.x+e*r,l=a.z+i*r;let c=!1;for(const u of Ot.colliders){if(u.r<.6)continue;const h=o-u.x,f=l-u.z,d=u.r+.42;if(h*h+f*f<d*d){c=!0;break}}if(!c&&s){const u=o-X.pos.x,h=l-X.pos.z;u*u+h*h<3.2*3.2&&(c=!0)}if(c){n=Math.max(.16,r-.05);break}}n<1&&(t.x=a.x+e*n,t.z=a.z+i*n,t.y=Math.max(a.y+1,a.y+(t.y-a.y)*n+.25),t.y=Math.max(t.y,Ot.getHeight(t.x,t.z)+.7))}function qs(){gu(q.pos,q.look),bt.position.copy(q.pos),bt.lookAt(q.look),bt.fov=55,q.fov=55,bt.updateProjectionMatrix(),We.getDrawingBufferSize(Li),ee.resize(Li.y,bt.fov)}function _u(a,t,e){const i=$e&&X.engaged&&X.state!=="dead"&&k.state!=="dead";if(e)if(q.lockManual=Math.max(0,q.lockManual-a),i){if(q.lockManual<=0){const o=X.pos.x-k.pos.x,l=X.pos.z-k.pos.z;q.yaw=vi(q.yaw,Math.atan2(-o,-l),2.7,a),q.pitch=Ze(q.pitch,.29,1.4,a)}}else q.lockManual=Math.max(0,q.lockManual-a);const n=ne(1.45+(1.35-Math.min(bt.aspect,1.35))*4.2,1.45,3.9);gu(Ti,On,i?n:0),i&&(Ti.y+=.55,On.lerp(_i.set(X.pos.x,X.pos.y+3.7,X.pos.z),.27),On.y+=.3),q.pos.lerp(Ti,1-Math.exp(-12*a)),q.look.lerp(On,1-Math.exp(-14*a)),wh.set(k.pos.x,k.pos.y+1.9,k.pos.z),xu(wh,q.pos),fs.copy(q.pos),Vs.copy(q.look),q.fovKick=Ze(q.fovKick,0,7.5,a),q.rollKick=Ze(q.rollKick,0,10,a);let s=55+(k.state==="sprint"?3.5:0)+(k.state==="attack"||k.state==="heavy"?-.8:0)+q.fovKick;if(Ut==="playing"&&X.state==="intro"&&X.introTime<2.15){const o=X.introTime,l=Ge(0,.3,o)*(1-Ge(1.7,2.15,o)),c=k.pos.x-X.pos.x,u=k.pos.z-X.pos.z,h=Math.hypot(c,u)||1,f=c/h,d=u/h,g=d,x=-f,p=ne(1.55/bt.aspect,1,1.45),m=X.pos.x+(f*10.4+g*5.6)*p,M=X.pos.z+(d*10.4+x*5.6)*p;let v=X.pos.y+3.25+(p-1)*4.2;v=Math.max(v,Ot.getHeight(m,M)+2),Ws.set(m,v,M),fs.lerp(Ws,l),Ws.set(X.pos.x,X.pos.y+4.7,X.pos.z),Ws.lerp(_i.set(k.pos.x,k.pos.y+1.4,k.pos.z),.12),Vs.lerp(Ws,l),s=kt(s,52,l)}const r=q.shake;if(q.shake=Math.max(0,q.shake-a*2.8),r>.001){const o=t*71;fs.x+=Math.sin(o*1.3)*.24*r,fs.y+=Math.sin(o*1.7+1.3)*.2*r,fs.z+=Math.cos(o*1.1)*.24*r,Vs.x+=Math.sin(o*1.9)*.34*r,Vs.y+=Math.cos(o*1.6)*.26*r}bt.position.copy(fs),bt.lookAt(Vs),Math.abs(q.rollKick)>2e-4&&bt.rotateZ(q.rollKick),bt.fov=Ze(bt.fov,s,5,a),q.fov=bt.fov,bt.updateProjectionMatrix(),We.getDrawingBufferSize(Li),ee.resize(Li.y,bt.fov)}function Ga(a,t,e,i,n,s=52){q.yaw+=n*a,Ti.set(t.x+Math.sin(q.yaw)*e,t.y+i,t.z+Math.cos(q.yaw)*e);const r=Ot.getHeight(Ti.x,Ti.z)+1.4;Ti.y<r&&(Ti.y=r),q.pos.lerp(Ti,1-Math.exp(-3.4*a)),q.look.lerp(t,1-Math.exp(-4*a)),bt.position.copy(q.pos),bt.lookAt(q.look),bt.fov=Ze(bt.fov,s,2.6,a),q.fov=bt.fov,bt.updateProjectionMatrix(),We.getDrawingBufferSize(Li),ee.resize(Li.y,bt.fov)}function kl(){for(const a of Ot.pickups){a.collected=!1,a.group.visible=!0;const t=a.group.userData.baseY??a.group.position.y;a.group.userData.baseY=t,a.group.position.y=t}}function Ol(a,t){let e=null,i=1/0;for(const n of Ot.landmarks){const s=Math.hypot(a-n.x,t-n.z);if(s<n.r){const r=s/n.r;r<i&&(i=r,e=n)}}return e}function ol(a){Gn=[],Fe=Ul(),ni=0,ea=0,$e=!1,Ni=!1,ar=0,Nn=0,q.shake=0,q.lockManual=0,q.pitch=.2,q.dist=9.5,q.fovKick=0,q.rollKick=0;let t,e;if(a&&Ot.gate){const n=Ot.gate;q.yaw=Math.atan2(-n.dirX,-n.dirZ),t=new A(n.x-n.dirX*13.5,0,n.z-n.dirZ*13.5),t.y=Ot.getHeight(t.x,t.z),e=Math.atan2(n.dirX,n.dirZ)}else q.yaw=.92,t=Ot.startPos.clone(),t.y=Ot.getHeight(t.x,t.z),e=q.yaw+Math.PI;k.reset(t,e),X.resetHunt(),kl(),$.clearTransient(),$.setHudVisible(!1),$.updatePlayerHud(k),$.updateQuest("跟随引路萤，穿过赤枫谷","距离王庭 146 m"),$.setHuntTimer(0),$.setBossPos(X.pos),$.updateBossHud(X),qs();const i=Ol(t.x,t.z)||Ot.landmarks[0];ia=i.name,$.updateArea(i.name,i.sub),_t.active=!1,_t.reset()}function vu(a){if(a){rr="retry",or=2.05,ol(!0);const t=Ot.gate;zn.set(q.pos.x-t.dirX*5.5,q.pos.y+3,q.pos.z-t.dirZ*5.5),zn.y=Math.max(zn.y,Ot.getHeight(zn.x,zn.z)+1.5),Nl.set(t.x+t.dirX*11,Ot.arenaY+3,t.z+t.dirZ*11),zl=49}else rr="start",or=3,ol(!1);Ut="cinematic",ci=0,al=!1,document.body.dataset.mode="cinematic",document.body.classList.add("cinema"),document.body.classList.remove("pointer-locked"),_t.active=!1,_t.reset(),$.hideAllScreens(),$.setHudVisible(!1),$.clearTransient(),Bt.setScene("explore"),Bt.uiLarge(),yn()}function Mu(){Ut="playing",ci=0,document.body.dataset.mode="playing",document.body.classList.remove("cinema"),_t.active=!0,_t.reset(),_t.clearMouse(),$.setHudVisible(!0),Bt.setScene(X.engaged&&X.state!=="dead"?"battle":"explore"),ar=0,Nn=0,ea=0;const a=Ol(k.pos.x,k.pos.z)||Ot.landmarks[0];ia=a.name,$.updateArea(a.name,a.sub),$.setCursorHint(!1),yn(),rr==="retry"?$.toast("狩猎再启","穿过王庭石门，接近烬角兽","gold",3e3):$.toast("狩猎开始","跟随引路萤，深入赤枫谷","gold",3200)}function yu(){Ut="title",ci=0,Vi=null,document.body.dataset.mode="title",document.body.classList.remove("cinema","pointer-locked","boss-intro","boss-active"),_t.active=!1,Za++,Gn=[],Fe=Ul(),$e=!1,ni=0,X.resetHunt(),k.reset(Ot.startPos,.92+Math.PI),kl(),$.hideAllScreens(),$.showTitle(!0),$.setHudVisible(!1),$.clearTransient(),$.setFade(!1),$.setTitleRecord(Ui),$.updateArea("雾隐营地","HUNTERS’ REST"),Bt.setScene("title"),Fl(),yn()}function so(){Ut="title",ci=0,Vi=null,document.body.dataset.mode="title",document.body.classList.remove("cinema","pointer-locked","boss-intro","boss-active"),_t.active=!1,_t.reset(),_t.exitLock(),yu(),Bt.ui()}function lr(){Ut!=="title"||Vi||(Bt.init(),on||_t.requestLock(),zn.copy(q.pos),Nl.copy(q.look),zl=bt.fov,$.showTitle(!1),$.showGuide(!1),vu(!1))}function ll(){Ut==="playing"&&(Ut="paused",ci=0,mu=performance.now()+380,document.body.dataset.mode="paused",_t.active=!1,_t.reset(),_t.exitLock(),document.body.classList.remove("pointer-locked"),$.setCursorHint(!1),$.setCharge(!1,0),$.showPause(!0),$.showGuide(!1),Bt.setScene("paused"),Bt.ui(),yn())}function Th(){Ut==="paused"&&(Ut="playing",ci=0,document.body.dataset.mode="playing",_t.active=!0,_t.reset(),_t.clearMouse(),$.showPause(!1),$.showGuide(!1),$.setHudVisible(!0),on||_t.requestLock(),Bt.setScene(X.engaged&&X.state!=="dead"?"battle":"explore"),Bt.ui(),yn())}function Ha(){if(!["paused","victory","defeat"].includes(Ut))return;const a=++Za;Bt.init(),Bt.uiLarge(),on||_t.requestLock(),Ut="transition",ci=0,document.body.dataset.mode="transition",document.body.classList.remove("pointer-locked"),_t.active=!1,_t.reset(),$.hideAllScreens(),$.setFade(!0),$.setHudVisible(!1),$.setCharge(!1,0),Bt.setScene("explore"),yn(),window.setTimeout(()=>{a===Za&&(Za++,vu(!0),$.setFade(!1))},440)}function Eh(a){a==="title"&&Ut!=="title"||a==="paused"&&Ut!=="paused"||(Vi=a,a==="title"&&$.showTitle(!1),a==="paused"&&($.showPause(!1),$.setHudVisible(!1)),$.showGuide(!0),Bt.ui())}function Ah(){Vi&&($.showGuide(!1),Vi==="title"?$.showTitle(!0):Vi==="paused"&&($.showPause(!0),Ut==="paused"&&$.setHudVisible(!1)),Vi=null,Bt.ui())}async function z1(){pe.muted=!pe.muted,await Bt.init(),Bt.setVolumes(pe.music,pe.sfx),Bt.setMuted(pe.muted),$.syncSettings(pe),$.setSoundState(pe.muted),nr(),Bt.ui()}function F1(){if(Ut!=="playing")return;Ut="victory",ci=0,document.body.dataset.mode="victory",$e=!1,Ni=!1,_t.active=!1,_t.reset(),_t.exitLock(),document.body.classList.remove("pointer-locked"),k.setVictory();const a=3-k.potions,t=Ui.bestTime===null||Fe.time<Ui.bestTime;t&&(Ui.bestTime=Fe.time),Ui.hunts+=1,Ui.kills+=1,D1(),$.setTitleRecord(Ui);let e="乙";Fe.time<=260&&a<=1?e="甲":(Fe.time>410||a>=3)&&(e="丙"),$.setHudVisible(!1),$.clearTransient(),$.showVictory({time:Fe.time,damage:Fe.totalDamage,maxHit:Fe.maxHit,hornBreaks:Fe.hornBreaks,potionsUsed:a,rank:e,bestTime:Ui.bestTime??Fe.time,isNewRecord:t}),Bt.setScene("victory"),Bt.victory(),yn()}function k1(){Ut==="playing"&&(Ut="defeat",ci=0,document.body.dataset.mode="defeat",$e=!1,Ni=!1,_t.active=!1,_t.reset(),_t.exitLock(),document.body.classList.remove("pointer-locked"),$.setHudVisible(!1),$.clearTransient(),$.showDefeat({phase:X.phase,progress:1-X.hp/X.maxHp,time:Fe.time}),Bt.setScene("defeat"),Bt.defeat(),yn())}function Su(){if($e){$e=!1,$.setLockVisible(!1),$.setHuntMarker(!1),Bt.ui();return}X.engaged&&X.state!=="dead"&&k.state!=="dead"?($e=!0,q.lockManual=0,Bt.ui(),$.toast("已锁定 · 烬角兽","镜头将自动跟随，按 Tab 解除","gold",2e3)):(Bt.ui(),!X.engaged&&X.state==="dormant"&&$.toast("附近没有可锁定的目标","接近盘踞王庭的魔物后再试","gold",2e3))}function O1(a){const t=new A;return a==="head"?t.set(.55,6,4.4):a==="tail"?t.set(.4,3.7,-4.7):t.set(-.4,4.2,2.7),t.x+=Math.random()*1.3-.65,t.y+=Math.random()*.5-.25,X.root.localToWorld(t),t}function B1(a){Fe.totalDamage+=a.damage,Fe.maxHit=Math.max(Fe.maxHit,a.damage),Fe.hits+=1;const t=O1(a.zone),e=a.zone==="head"?a.crit?"弱点 · 会心":"弱点":a.crit?"会心":a.zone==="tail"?"尾部":"",i=a.crit?"crit":a.zone==="head"?"weak":"normal";$.spawnNumber(t,a.damage,i,e),Bt.hit(a.heavy,a.zone==="head",a.crit),ni=Math.max(ni,a.killed?.34:a.heavy?a.crit?.105:.085:a.crit?.065:.045),q.shake=Math.max(q.shake,a.heavy?.44:a.crit?.33:.2),q.fovKick=Math.min(q.fovKick,a.killed?-8:a.heavy?-5.4:a.crit?-3:-1.4),q.rollKick=(Math.random()<.5?-1:1)*(a.heavy?.03:a.crit?.019:.011);const n=new A(Math.sin(k.facingYaw),.28,Math.cos(k.facingYaw)).normalize();ee.impactFlash(t,a.zone==="head"?"#ffe0a4":"#ffc17a",a.heavy?1.45:a.crit?1.1:.8),ee.streaks(t,n,a.heavy?24:a.crit?14:8,{colors:["#ffd48e","#fff1d0","#ff8c3a","#9ffff0"],speed:a.heavy?[6,16]:[4,10],life:a.heavy?[.22,.55]:[.16,.38],spread:a.heavy?.72:.85,stretch:a.heavy?.038:.028,gravity:8,drag:.7,spreadRadius:.3}),ee.burst(t,{count:a.heavy?20:a.crit?13:8,colors:["#ffb55c","#ff7b2f","#fff0c9","#ffd891"],speed:a.heavy?[4,11]:[2.5,7.5],up:3.2,size:[.1,a.heavy?.38:.27],life:[.25,.65],gravity:6,spread:.55}),(a.heavy||a.crit)&&ee.spawnShockwave(new A(X.pos.x,X.pos.y+.06,X.pos.z),a.heavy?3.6:2.5,a.crit?"#ffe0a1":"#8ffff0",a.heavy?.3:.24,.68,a.heavy?.17:.12),a.heavy&&(ee.dustRing(new A(X.pos.x,X.pos.y,X.pos.z),2.6,20,"#bca282"),ee.dust(new A(X.pos.x,X.pos.y,X.pos.z),4,2.2,"#b69f85")),a.killed&&(ee.impactFlash(t,"#fff0c6",2.3),ee.spawnShockwave(new A(X.pos.x,X.pos.y+.08,X.pos.z),7.2,"#ffe2a1",.65,1.1,.2),ee.streaks(t,new A(0,1,0),30,{colors:["#ffe2a4","#fff5da","#ffb358"],speed:[5,15],life:[.4,.9],spread:.9,stretch:.045,gravity:6})),k.addStamina(a.heavy?6:3)}function wu(a,t,e){return X.canBeHit()?X.takeDamage(a,e,t):null}function G1(a){const t=k.facingYaw,e=Math.sin(t),i=Math.cos(t),n=a.kind==="heavy",s=n&&a.charged,r=n?s?4.9:4.4:[3.6,3.6,4][a.step]??3.6,o=n?s?5.3:4.6:r+.45,l=new A(k.pos.x,k.pos.y+.05,k.pos.z);if(n&&(ee.spawnShockwave(l,s?4.4:3.1,s?"#ffe1a5":"#8ffff0",.42,.5,.16),ee.streaks(new A(k.pos.x,k.pos.y+1.2,k.pos.z),new A(e,.22,i),s?18:8,{colors:s?["#ffe2a4","#fff4d1","#ffc16c"]:["#9ffff0","#dcfffa","#ffe2a0"],speed:s?[4,11]:[3,7],life:[.2,.45],spread:.42,stretch:.034,gravity:4.5,drag:.7}),ee.dustRing(l,s?1.9:1.3,s?16:9,"#c9b593"),q.fovKick=Math.min(q.fovKick,s?-7:-3),q.rollKick+=(Math.random()<.5?-1:1)*(s?.024:.012)),ee.spawnSlash(new A(k.pos.x,k.pos.y+1.22,k.pos.z),t,{range:o,heavy:n,dir:a.step===1?-1:1,color:s?"#ffe0a6":n?"#8ffff0":"#c9fff5",tilt:a.step===2?-.43:-.14}),X.canBeHit()){const c=X.pos.x-k.pos.x,u=X.pos.z-k.pos.z,h=Math.hypot(c,u),f=Math.abs(Math.atan2(Math.sin(Math.atan2(c,u)-t),Math.cos(Math.atan2(c,u)-t))),d=n?r+2.85:r+2.7;if(h<=d&&(f<=(n?1.25:1.08)||h<3.5)){const g=n?Math.round(42+68*a.power):[26,29,39][a.step]??26,x=new A(k.pos.x+e*r*.82,k.pos.y+1.9,k.pos.z+i*r*.82);wu(g,{heavy:n,charged:s},x)}}s&&(ee.spawnTravelingSlash(new A(k.pos.x,k.pos.y,k.pos.z),t,13.5,30,"#8ffff0"),Gn.push({x:k.pos.x,z:k.pos.z,y:k.pos.y,dirX:e,dirZ:i,traveled:0,range:13.5,speed:30,power:a.power,hit:!1}))}function H1(a){for(let t=Gn.length-1;t>=0;t--){const e=Gn[t];e.traveled+=e.speed*a;const i=e.x+e.dirX*e.traveled,n=e.z+e.dirZ*e.traveled;if(!e.hit&&X.canBeHit()&&Math.hypot(X.pos.x-i,X.pos.z-n)<5){e.hit=!0;const r=Math.round(44+48*e.power);wu(r,{heavy:!0,charged:!0},new A(i,e.y+1.9,n)),ee.spawnShockwave(new A(i,e.y+.06,n),2.8,"#8ffff0",.32,.4)}e.traveled>=e.range&&Gn.splice(t,1)}}function V1(){if(!(k.state==="dead"||k.state==="victory"))for(const a of Ot.pickups){if(a.collected)continue;if(Math.hypot(k.pos.x-a.pos.x,k.pos.z-a.pos.z)<2.35&&k.hp<k.maxHp-1){a.collected=!0,a.group.visible=!1;const e=k.heal(28);ee.burst(a.pos,{count:22,colors:["#ffd886","#ffa24d","#b8ffcf"],speed:[1.4,4.6],up:3.2,size:[.1,.28],life:[.4,.95],gravity:-1.2,spread:.5}),Bt.pickup(),$.floatText(new A(k.pos.x,k.pos.y+2.5,k.pos.z),`+${Math.round(e)}`,"heal",{drift:8}),$.toast("采集 · 炎晶花",`生命恢复 +${Math.round(e)}`,"jade",2300)}}}const fi={x:0,z:0,active:!1,pointerId:-1};function cl(){return $e&&X.engaged&&X.state!=="dead"&&k.state!=="dead"&&k.state!=="victory"}function W1(a){const t=pe.sensitivity,e=_t.mouseDX,i=_t.mouseDY;Math.abs(e)+Math.abs(i)>.001&&(q.yaw-=e*.0022*t,q.pitch+=i*.0018*t,q.pitch=ne(q.pitch,-.12,92/100),q.lockManual=1.15);const n=1.55*a;_t.down("ArrowLeft")&&(q.yaw+=n,q.lockManual=1.15),_t.down("ArrowRight")&&(q.yaw-=n,q.lockManual=1.15),_t.down("ArrowUp")&&(q.pitch-=n*.65,q.pitch=ne(q.pitch,-.12,.92),q.lockManual=1.15),_t.down("ArrowDown")&&(q.pitch+=n*.65,q.pitch=ne(q.pitch,-.12,.92),q.lockManual=1.15),_t.wheel&&(q.dist=ne(q.dist+_t.wheel*.8,5.5,14.5))}function X1(){if(!X.canBeHit())return null;const a=X.pos.x-k.pos.x,t=X.pos.z-k.pos.z;if(Math.hypot(a,t)>9.2)return null;const i=Math.atan2(a,t),n=q.yaw+Math.PI,s=Math.abs(Math.atan2(Math.sin(i-n),Math.cos(i-n))),r=Math.abs(Math.atan2(Math.sin(i-k.facingYaw),Math.cos(i-k.facingYaw)));return Math.min(s,r)<1.25?i:null}function Y1(a){let t=0,e=0;a&&(_t.down("KeyW")&&(e+=1),_t.down("KeyS")&&(e-=1),_t.down("KeyD")&&(t+=1),_t.down("KeyA")&&(t-=1),t+=fi.x,e+=fi.z);const i=Math.hypot(t,e);i>1&&(t/=i,e/=i);const n=-Math.sin(q.yaw),s=-Math.cos(q.yaw),r=Math.cos(q.yaw),o=-Math.sin(q.yaw),l=n*e+r*t,c=s*e+o*t,u=a&&(_t.consume("KeyJ")||_t.consumeLight()),h=a&&_t.consume("Space"),f=a&&_t.consume("KeyE"),d=a&&(_t.down("KeyK")||_t.heavyDown),g=cl(),x=g?Math.atan2(X.pos.x-k.pos.x,X.pos.z-k.pos.z):q.yaw+Math.PI;return{moveX:l,moveZ:c,runHeld:a&&(_t.down("ShiftLeft")||_t.down("ShiftRight")),lightPressed:u,heavyHeld:d,dodgePressed:h,potionPressed:f,aimYaw:x,lockOn:g,assistYaw:g?null:X1(),allowInput:a}}function bu(){return{moveX:0,moveZ:0,runHeld:!1,lightPressed:!1,heavyHeld:!1,dodgePressed:!1,potionPressed:!1,aimYaw:k.facingYaw,lockOn:!1,allowInput:!1}}function q1(a){const t=Ol(k.pos.x,k.pos.z)||Ot.landmarks[0];$.updateArea(t.name,t.sub),t.name!==ia&&(ia=t.name,Ut==="playing"&&Ni&&X.state!=="intro"&&X.state!=="dead"&&$.areaBanner(t.name,t.sub,"NOW ENTERING"))}function K1(){$.updatePlayerHud(k),$.updateBossHud(X),$.setHuntTimer(Fe.time),$.setBossPos(X.pos);const a=X.state!=="dead";$.updateCompass(q.yaw,a?[{x:X.pos.x,z:X.pos.z,color:X.engaged?"#ff9550":"#e7c78f"}]:[],k.pos),$.updateMinimap(k,q.yaw,a,$e),q1();const t=Math.hypot(X.pos.x-k.pos.x,X.pos.z-k.pos.z);if(cl())if(_i.copy(X.aimPoint).project(bt),_i.z>-1&&_i.z<1){const s=(_i.x*.5+.5)*window.innerWidth,r=(-_i.y*.5+.5)*window.innerHeight,o=s>-30&&s<window.innerWidth+30&&r>-30&&r<window.innerHeight+30;$.setLockVisible(o),o&&$.setReticle(s,r,t)}else $.setLockVisible(!1);else $.setLockVisible(!1);if(a&&Ni&&!cl()){_i.copy(X.aimPoint).project(bt);let s=(_i.x*.5+.5)*window.innerWidth,r=(-_i.y*.5+.5)*window.innerHeight;_i.z>1&&(s=window.innerWidth-s,r=window.innerHeight*.56),s=ne(s,58,window.innerWidth-58),r=ne(r,96,window.innerHeight-178),$.setMarkerLabel(X.engaged?"烬角兽":"王庭"),$.setHuntMarker(!0),$.setMarker(s,r,t)}else $.setHuntMarker(!1);const e=k.state==="charge"&&Ni;$.setCharge(e,k.heavyPower);let i,n;if(X.state==="dead")i="烬角兽已倒下 · 苍岭重归寂静",n="狩猎完成";else if(X.engaged)i=X.hornBroken?"击碎烬角，终结王庭的灾厄":"讨伐烬角兽 · 攻击头部与烬角",n=`烬角兽 ${Math.round(t)} m`;else{const s=Math.hypot(k.pos.x-Ot.arena.x,k.pos.z-Ot.arena.z);i=s<48?"穿过王庭石门，直面烬角兽":"跟随引路萤，穿过赤枫谷",n=`距离王庭 ${Math.round(s)} m`}$.updateQuest(i,n)}function Z1(a){const t=Ut==="playing"&&_t.pointerLocked;document.body.classList.toggle("pointer-locked",t);const e=Ut==="playing"&&a&&!t&&!on&&!document.hidden;$.setCursorHint(e)}function yn(){const a=Re("touch-ui"),t=on&&Ut==="playing";a.classList.toggle("is-visible",t),a.setAttribute("aria-hidden",t?"false":"true"),document.body.classList.toggle("touch-device",on)}const j1={onAttack:a=>G1(a),onFootstep:(a,t)=>{Bt.step(a,t),a?ee.burst(new A(k.pos.x,k.pos.y+.15,k.pos.z),{count:4,colors:["#8ad8d8","#c3f4ea"],speed:[.7,2.2],up:1.6,size:[.05,.14],life:[.25,.5],gravity:7,spread:.4}):t&&ee.dust(new A(k.pos.x,k.pos.y,k.pos.z),2,.75,"#c1ad8b")},onDamaged:(a,t)=>{Fe.damageTaken+=a,$.hitVignette(),$.spawnNumber(new A(k.pos.x,k.pos.y+2.45,k.pos.z),`-${Math.round(a)}`,"player","",{drift:-6,life:1.05}),Bt.damagePlayer(),q.shake=Math.max(q.shake,.62),ni=Math.max(ni,t?.16:.04),ee.burst(new A(k.pos.x,k.pos.y+1.4,k.pos.z),{count:10,colors:["#ff6c4c","#ffb27a","#f4dfbf"],speed:[2,5.5],up:2.5,size:[.08,.22],life:[.25,.5],gravity:7,spread:.4}),t&&(ea=0,$e=!1,$.setLockVisible(!1),$.setCharge(!1,0),$.toast("猎人倒下了","王庭的试炼尚未结束","ember",3e3))},onHeal:a=>{$.floatText(new A(k.pos.x,k.pos.y+2.5,k.pos.z),`+${Math.round(a)}`,"heal",{drift:8}),Bt.heal(),ee.spawnShockwave(new A(k.pos.x,k.pos.y+.05,k.pos.z),1.8,"#a8edc3",.55,.35,.13),ee.streaks(new A(k.pos.x,k.pos.y+1.1,k.pos.z),new A(0,1,0),10,{colors:["#a9ffd0","#ffe3a0","#ffffff"],speed:[1.8,4.2],life:[.42,.8],spread:.5,stretch:.025,gravity:-2.5,drag:.8}),ee.burst(new A(k.pos.x,k.pos.y+1.3,k.pos.z),{count:22,colors:["#b8ffd2","#ffd785","#88efd6"],speed:[.8,2.8],up:3.4,size:[.07,.2],life:[.45,.95],gravity:-.8,spread:.55})},onNotice:a=>{$.toast(a,"","ember",1700)}},$1={onEngage:()=>{$e=!1,$.setLockVisible(!1),$.bossBanner("王庭之主 · 苍岭的灾厄","烬角兽","THE EMBERHORN AWAKENS","default"),$.toast("大型魔物出现","烬角兽 · 苍岭霸主","ember",3400),Bt.setScene("battle"),q.shake=Math.max(q.shake,.8)},onDisengage:()=>{$e=!1,$.setLockVisible(!1),$.setHuntMarker(!1),Bt.setScene("explore"),$.toast("烬角兽退回了王庭深处","它会在你再次靠近时苏醒","gold",2800)},onPhase:a=>{a===2?($.bossBanner("熔核觉醒 · 第二阶段","狂怒苏醒","它的熔核开始过载，攻击将更加凶猛","ember"),$.toast("烬角兽进入狂怒","注意地面的余烬爆裂","ember",3200)):($.bossBanner("熔核过载 · 最终阶段","毁灭降临","在它失衡的间隙，倾尽一切","ember"),$.toast("最终阶段 · 熔核过载","冲撞更快，吐息更久","ember",3200)),$.flashScreen(),ni=Math.max(ni,.12),q.shake=Math.max(q.shake,.9)},onHornBreak:()=>{Fe.hornBreaks=Math.min(2,Fe.hornBreaks+2),$.bossBanner("部位破坏","烬角崩裂","失衡 · 抓住机会倾泻伤害","ember"),$.toast("部位破坏 · 烬角崩裂","烬角兽失衡，攻击头部将不再削减烬角","ember",3200),Bt.hornBreak(),$.flashScreen(),ni=Math.max(ni,.16),q.shake=Math.max(q.shake,.65)},onStagger:()=>{$.toast("烬角兽失衡了","输出窗口 · 约 1.5 秒","gold",2200)},onDeathStart:()=>{$e=!1,$.setLockVisible(!1),ni=Math.max(ni,.4),q.shake=Math.max(q.shake,1),$.bossBanner("HUNT COMPLETE","王庭的灾厄","烬角兽倒下了","ember")},onDeath:()=>F1(),onHitPlayer:(a,t,e,i)=>{pu||k.applyDamage(a,t,e,i)},onShake:a=>{q.shake=Math.max(q.shake,a)},onBossHit:a=>B1(a)};function J1(a){ci+=a,Fl(),k.update(a,ke,bu()),X.update(a,ke,k),ee.update(a,ke,bt,k.pos),ee.updateAmbient(a,ke,Ot,k.pos,!0),Ot.update(a,ke,k.pos,bt.position),Bt.update(ke),(_t.wasPressed("Enter")||_t.wasPressed("NumpadEnter"))&&(Vi||lr())}function Q1(a){ci+=a,k.update(a,ke,bu()),X.update(a,ke,k),ee.update(a,ke,bt,k.pos),ee.updateAmbient(a,ke,Ot,k.pos,!0),_u(a,ke,!1);const t=t1(jt(ci/Math.max(.2,or-.22)));bt.position.lerpVectors(zn,q.pos,t),_i.lerpVectors(Nl,q.look,t),bt.lookAt(_i),bt.fov=kt(zl,q.fov,t),bt.updateProjectionMatrix(),We.getDrawingBufferSize(Li),ee.resize(Li.y,bt.fov),Ot.update(a,ke,k.pos,bt.position),Bt.update(ke),!al&&ci>.42&&(al=!0,rr==="start"?$.areaBanner("雾隐营地","HUNTERS’ REST","第一章 · 烬角王庭"):$.areaBanner("王庭石门","THE EMBERHORN GATE","狩猎 · 再启")),ci>=or&&Mu()}function tx(a,t){const e=Ut==="playing",i=k.state!=="dead"&&k.state!=="victory",n=X.state!=="dead",s=e&&X.state==="intro"&&X.introTime<1.45;Ni=e&&i&&n&&!s,e&&i&&n&&(Fe.time+=t),Ni&&(W1(a),_t.consume("Tab")&&Su());const r=Y1(Ni);k.update(a,ke,r),e&&V1(),X.update(a,ke,k),X.pushPlayer(k),document.body.classList.toggle("boss-intro",X.state==="intro"),k.state!=="dead"&&k.root.position.set(k.pos.x,k.pos.y,k.pos.z),e&&H1(a),Ut==="playing"&&X.state==="dead"?(bi.copy(k.pos).lerp(X.pos,.55),bi.y=k.pos.y+2.6,Ga(a,bi,12.6,5.2,.07)):Ut==="playing"&&k.state==="dead"?(bi.copy(k.pos),bi.y=k.pos.y+1.4,Ga(a,bi,10.5,4.6,.025)):Ut==="victory"?(bi.copy(k.pos).lerp(X.pos,.5),bi.y=k.pos.y+2.7,Ga(a,bi,12.8,5.3,.062,52)):Ut==="defeat"?(bi.copy(k.pos),bi.y=k.pos.y+1.5,Ga(a,bi,10.5,4.8,.022,52)):_u(a,ke,Ni),ee.update(a,ke,bt,k.pos),ee.updateAmbient(a,ke,Ot,k.pos,e&&n),Ot.update(a,ke,k.pos,bt.position),Bt.update(ke),e&&(K1(),Z1(Ni),k.state==="dead"?(ea+=t,ea>=1.25&&k1()):n&&(pe.quality==="auto"&&_s==="high"&&(ar+=t,ar>4.5&&(sr<38?Nn+=t:Nn=Math.max(0,Nn-t*.5),Nn>3&&(dr=!0,Nn=0,fr(),$.toast("已切换至流畅画质","自动优先保证狩猎操作流畅","gold",2600)))),Bt.setScene(X.state==="intro"||X.engaged?"battle":"explore"))),$.updateNumbers(t,bt,window.innerWidth,window.innerHeight)}function Xs(){sa&&nn.render()}function Tu(a){requestAnimationFrame(Tu);const t=Math.min(.05,Math.max(.001,(a-nl)/1e3));if(nl=a,io++,Oa+=t,Oa>=.5&&(Sh=io/Oa,sr=sr*.55+Sh*.45,io=0,Oa=0),!sa)return;if(sl){_t.endFrame(),Xs();return}if(Ut==="paused"){_t.endFrame();return}if(Ut==="transition"){_t.endFrame(),Xs();return}if(ke+=t,Ut==="title"){J1(t),_t.endFrame(),Xs();return}if(Ut==="cinematic"){Q1(t),_t.endFrame(),Xs();return}let e=t;ni>0&&(ni=Math.max(0,ni-t),e*=.12),tx(e,t),_t.endFrame(),Xs()}function ex(){Re("btn-start").addEventListener("click",()=>lr()),Re("btn-guide").addEventListener("click",()=>Eh("title")),Re("btn-sound").addEventListener("click",()=>{z1()}),Re("btn-resume").addEventListener("click",()=>Th()),Re("btn-guide-pause").addEventListener("click",()=>Eh("paused")),Re("btn-restart").addEventListener("click",()=>Ha()),Re("btn-title").addEventListener("click",()=>so()),Re("btn-guide-close").addEventListener("click",()=>Ah()),Re("btn-again").addEventListener("click",()=>Ha()),Re("btn-retry").addEventListener("click",()=>Ha()),Re("btn-victory-title").addEventListener("click",()=>so()),Re("btn-defeat-title").addEventListener("click",()=>so());const a=()=>{pe.sensitivity=Number(Re("sens-range").value),pe.music=Number(Re("music-range").value),pe.sfx=Number(Re("sfx-range").value),Bt.setVolumes(pe.music,pe.sfx),Bt.setMuted(pe.muted),$.syncSettings(pe),nr()};for(const t of["sens-range","music-range","sfx-range"])Re(t).addEventListener("input",a);for(const t of $.qualityEls)t.addEventListener("click",()=>{const e=t.dataset.quality;e!=="auto"&&e!=="high"&&e!=="performance"||(pe.quality=e,dr=!1,fr(),nr(),$.syncSettings(pe),Bt.ui(),$.toast("画质已更新",e==="high"?"电影画质 · 泛光与高分辨率阴影":e==="performance"?"流畅优先 · 降低渲染分辨率":"自动 · 帧率不足时自动优化","gold",2200))});window.addEventListener("keydown",t=>{const e=t.target;if(e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT")||t.repeat)return;const i=t.code;if(Vi!==null){(i==="Escape"||i==="KeyP"||i==="Enter")&&(t.preventDefault(),Ah());return}if(Ut==="playing"){(i==="Escape"||i==="KeyP")&&(t.preventDefault(),ll());return}if(Ut==="paused"){if(i==="Escape"&&performance.now()<mu)return;(i==="Escape"||i==="KeyP"||i==="Enter")&&(t.preventDefault(),Th());return}if(Ut==="title"){(i==="Enter"||i==="NumpadEnter")&&(t.preventDefault(),lr());return}(Ut==="victory"||Ut==="defeat")&&(i==="Enter"||i==="KeyR")&&(t.preventDefault(),Ha())}),Il.addEventListener("click",()=>{Ut==="playing"&&!on&&!_t.pointerLocked&&(Bt.init(),_t.requestLock())}),document.addEventListener("visibilitychange",()=>{document.hidden&&Ut==="playing"&&ll()}),window.addEventListener("blur",()=>{Ut==="playing"&&_t.pointerLocked&&_t.exitLock()})}function ix(){if(!on)return;document.body.classList.add("touch-device");const a=Re("joystick-zone"),t=Re("joystick-knob"),e=l=>{const c=a.getBoundingClientRect(),u=c.left+c.width/2,h=c.top+c.height/2;let f=l.clientX-u,d=l.clientY-h;const g=c.width*.34,x=Math.hypot(f,d);x>g&&(f=f/x*g,d=d/x*g),t.style.transform=`translate(calc(-50% + ${f}px), calc(-50% + ${d}px))`,fi.x=f/g,fi.z=-d/g,fi.active=!0},i=l=>{fi.pointerId!==-1&&l.pointerId!==fi.pointerId||(fi.x=0,fi.z=0,fi.active=!1,fi.pointerId=-1,t.style.transform="translate(-50%, -50%)")};a.addEventListener("pointerdown",l=>{l.preventDefault(),fi.pointerId=l.pointerId;try{a.setPointerCapture(l.pointerId)}catch{}e(l)}),a.addEventListener("pointermove",l=>{fi.active&&l.pointerId===fi.pointerId&&e(l)}),a.addEventListener("pointerup",i),a.addEventListener("pointercancel",i),a.addEventListener("lostpointercapture",i);const n=(l,c)=>{const u=Re(l);u.addEventListener("pointerdown",h=>{h.preventDefault(),h.stopPropagation();try{u.setPointerCapture(h.pointerId)}catch{}_t.triggerVirtual(c)})};n("tbtn-light","KeyJ"),n("tbtn-dodge","Space"),n("tbtn-potion","KeyE"),n("tbtn-lock","Tab");const s=Re("tbtn-heavy"),r=l=>{l.preventDefault(),l.stopPropagation();try{s.setPointerCapture(l.pointerId)}catch{}_t.setVirtual("KeyK",!0)},o=l=>{l.preventDefault(),_t.setVirtual("KeyK",!1)};s.addEventListener("pointerdown",r),s.addEventListener("pointerup",o),s.addEventListener("pointercancel",o),s.addEventListener("lostpointercapture",o)}async function nx(){try{Ba(.01,"点燃引擎"),I1(),await no(),Bt=new b1,Bt.setVolumes(pe.music,pe.sfx),Bt.setMuted(pe.muted),await Promise.race([document.fonts.ready,bh(1200)]),Ot=new c1(en),await Ot.build(async(a,t)=>{Ba(a,t),await no()}),ee=new f1(en),k=new y1(en,Ot,ee,Bt,j1),X=new w1(en,Ot,ee,Bt,$1),$=new E1(Ot),_t=new T1(Il),$.syncSettings(pe),$.setTitleRecord(Ui),sa=!0,fr(),await no(),ol(!1),ex(),ix(),_t.onPointerLockLost=()=>{Ut==="playing"&&ll()},Fl(0),Ba(1,"准备就绪"),await bh(260),$.showLoading(!1),yu(),nl=performance.now(),sx(),requestAnimationFrame(Tu)}catch(a){console.error("[VoxelHunt] boot failed",a);const t=document.getElementById("loading-label");t&&(t.textContent="载入失败 · 请刷新页面，并确认浏览器已启用 WebGL 2"),Ba(.14,"载入失败 · 请刷新页面，并确认浏览器已启用 WebGL 2")}}function sx(){const a={version:"1.0.0",get mode(){return Ut},state(){const t=X.attack;return{mode:Ut,modeTime:ci,quality:_s,fps:Math.round(sr),area:ia,lockOn:$e,pointerLocked:_t.pointerLocked,hitstop:ni,player:{hp:k.hp,maxHp:k.maxHp,stamina:k.stamina,state:k.state,potions:k.potions,x:k.pos.x,y:k.pos.y,z:k.pos.z,yaw:k.facingYaw},boss:{state:X.state,hp:X.hp,maxHp:X.maxHp,hornHp:X.hornHp,phase:X.phase,engaged:X.engaged,introTime:X.introTime,deadTime:X.deadTime,attack:X.attackKind,x:X.pos.x,z:X.pos.z},attackDetail:t?{kind:t.kind,t:Math.round(t.t*100)/100,windup:t.windup,active:t.active,recovery:t.recovery,hitDone:t.hitDone}:null,cam:{yaw:q.yaw,pitch:q.pitch,dist:q.dist},stats:{...Fe},camPos:[Math.round(bt.position.x*10)/10,Math.round(bt.position.y*10)/10,Math.round(bt.position.z*10)/10],camClear:(()=>{let e={name:"",dist:999};for(const n of Ot.colliders){const s=Math.hypot(bt.position.x-n.x,bt.position.z-n.z)-n.r;s<e.dist&&(e={name:"collider",dist:Math.round(s*10)/10})}const i=Math.hypot(bt.position.x-X.pos.x,bt.position.z-X.pos.z);return{nearestCollider:e,bossDist:Math.round(i*10)/10,playerDist:Math.round(bt.position.distanceTo(k.pos)*10)/10}})(),instances:Ot.instanceCount,trees:Ot.treeCount,grass:Ot.grassCount,save:{...Ui}}},start(){Ut==="title"&&(Bt.init(),lr())},skipCinematic(){return Ut==="cinematic"?(Mu(),!0):Ut==="playing"&&X.state==="intro"?(X.introTime=2.2,!0):!1},gotoBoss(){if(Ut!=="playing")return!1;$e=!1,Gn=[],X.resetHunt(),kl();const t=Ot.gate,e=t.x-t.dirX*6,i=t.z-t.dirZ*6;return k.pos.set(e,Ot.getHeight(e,i),i),k.facingYaw=Math.atan2(t.dirX,t.dirZ),q.yaw=Math.atan2(-t.dirX,-t.dirZ),q.pitch=.2,q.dist=9.5,qs(),!0},moveTo(t,e){if(!["playing","title"].includes(Ut))return!1;const i=Ot.getHeight(t,e);return k.pos.set(t,i,e),k.root.position.copy(k.pos),qs(),!0},damageBoss(t){if(!X.canBeHit())return null;const e=new A(X.pos.x+Math.sin(X.facingYaw)*3,X.pos.y+2,X.pos.z+Math.cos(X.facingYaw)*3);return X.takeDamage(t,e,{heavy:!1,charged:!1})},defeatBoss(){if(Ut!=="playing"||!X.canBeHit())return!1;const t=new A(X.pos.x+Math.sin(X.facingYaw)*3,X.pos.y+2,X.pos.z+Math.cos(X.facingYaw)*3);return X.takeDamage(X.hp+80,t,{heavy:!0,charged:!0}),!0},hurtPlayer(t){return Ut!=="playing"?!1:k.applyDamage(t,k.pos.x+1,k.pos.z,0)},setGod(t){pu=t},freeze(t=!0){return sl=t,sl},toggleLock(){Ut==="playing"&&Su()},hidePickups(t=!0){for(const e of Ot.pickups)e.group.visible=!t},_dbg(){return{scene:en,camera:bt,renderer:We,composer:nn,bloomPass:Ts,boss:X,player:k,effects:ee,world:Ot}},audioState(){return{ready:Bt.ready,scene:Bt.getScene(),muted:pe.muted,music:pe.music,sfx:pe.sfx}},inspect(t=q.yaw,e=4.4,i=.1,n=0){return Ut!=="playing"?!1:($e=!1,q.yaw=t,q.pitch=i,q.dist=e,q.lockManual=0,k.facingYaw=t+Math.PI+n,k.root.rotation.y=k.facingYaw,qs(),!0)},setBloom(t){Ts.enabled=t},setQuality(t){pe.quality=t,dr=!1,fr(),nr(),$.syncSettings(pe)},setHud(t){$.setHudVisible(t)},setBossPhase(t){Ut==="playing"&&X.state!=="dead"&&(X.hp=t===3?Math.max(1,X.maxHp*.2):Math.max(1,X.maxHp*.5),X.phase=t)},pick(t,e){const i=new nf;return i.setFromCamera(new Pt(t/window.innerWidth*2-1,-(e/window.innerHeight)*2+1),bt),i.intersectObjects(en.children,!0).slice(0,6).map(s=>{const r=s.object,o=Array.isArray(r.material)?r.material:[r.material];return{name:s.object.name,parent:s.object.parent?.name,type:s.object.type,dist:Math.round(s.distance*10)/10,mat:o.map(l=>`${l?.name||l?.type}`).join(","),instance:s.instanceId??null,point:[Math.round(s.point.x*10)/10,Math.round(s.point.y*10)/10,Math.round(s.point.z*10)/10]}})},skipToGate(){if(Ut!=="playing")return!1;const t=Ot.gate,e=t.x-t.dirX*9,i=t.z-t.dirZ*9;return k.pos.set(e,Ot.getHeight(e,i),i),k.facingYaw=Math.atan2(t.dirX,t.dirZ),q.yaw=Math.atan2(-t.dirX,-t.dirZ),q.pitch=.2,q.dist=9.5,qs(),!0},startAtBossForTest(){return Ut!=="playing"?!1:(this.gotoBoss(),!0)}};window.__voxelHunt=a}nx();
