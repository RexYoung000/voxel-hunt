(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(s){if(s.ep)return;s.ep=!0;const i=e(s);fetch(s.href,i)}})();const el="180",xu=0,kl=1,vu=2,mh=1,gh=2,Qn=3,mi=0,cn=1,Xe=2,ii=0,Fi=1,fn=2,Ol=3,Bl=4,Mu=5,Ci=100,yu=101,Su=102,bu=103,wu=104,Tu=200,Eu=201,Au=202,Ru=203,jr=204,$r=205,Cu=206,Pu=207,Lu=208,Du=209,Iu=210,Uu=211,Nu=212,Fu=213,zu=214,Jr=0,Qr=1,to=2,ms=3,eo=4,no=5,io=6,so=7,nl=0,ku=1,Ou=2,fi=0,_h=1,xh=2,vh=3,il=4,Mh=5,yh=6,Sh=7,bh=300,gs=301,_s=302,ao=303,ro=304,er=306,oo=1e3,Ii=1001,lo=1002,hn=1003,Bu=1004,ea=1005,Gn=1006,lr=1007,Ui=1008,Yn=1009,wh=1010,Th=1011,Vs=1012,sl=1013,Oi=1014,Hn=1015,Xn=1016,al=1017,rl=1018,Ws=1020,Eh=35902,Ah=35899,Rh=1021,Ch=1022,zn=1023,Xs=1026,Ys=1027,ol=1028,ll=1029,Ph=1030,cl=1031,hl=1033,za=33776,ka=33777,Oa=33778,Ba=33779,co=35840,ho=35841,uo=35842,fo=35843,po=36196,mo=37492,go=37496,_o=37808,xo=37809,vo=37810,Mo=37811,yo=37812,So=37813,bo=37814,wo=37815,To=37816,Eo=37817,Ao=37818,Ro=37819,Co=37820,Po=37821,Lo=36492,Do=36494,Io=36495,Uo=36283,No=36284,Fo=36285,zo=36286,Gu=3200,Hu=3201,ul=0,Vu=1,di="",tn="srgb",xs="srgb-linear",Xa="linear",xe="srgb",Vi=7680,Gl=519,Wu=512,Xu=513,Yu=514,Lh=515,qu=516,Ku=517,Zu=518,ju=519,ko=35044,na=35048,Hl="300 es",Vn=2e3,Ya=2001;class Ss{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const i=s.indexOf(e);i!==-1&&s.splice(i,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let i=0,r=s.length;i<r;i++)s[i].call(this,t);t.target=null}}}const $e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cr=Math.PI/180,Oo=180/Math.PI;function pi(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[a&255]+$e[a>>8&255]+$e[a>>16&255]+$e[a>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function ne(a,t,e){return Math.max(t,Math.min(e,a))}function $u(a,t){return(a%t+t)%t}function hr(a,t,e){return(1-e)*a+e*t}function Bn(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function ye(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class Lt{constructor(t=0,e=0){Lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),i=this.x-t.x,r=this.y-t.y;return this.x=i*n-r*s+t.x,this.y=i*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class bs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,i,r,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const f=i[r+0],d=i[r+1],g=i[r+2],_=i[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==f||c!==d||u!==g){let p=1-o;const m=l*f+c*d+u*g+h*_,v=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const T=Math.sqrt(x),E=Math.atan2(T,m*v);p=Math.sin(p*E)/T,o=Math.sin(o*E)/T}const M=o*v;if(l=l*p+f*M,c=c*p+d*M,u=u*p+g*M,h=h*p+_*M,p===1-o){const T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,i,r){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=i[r],f=i[r+1],d=i[r+2],g=i[r+3];return t[e]=o*g+u*h+l*d-c*f,t[e+1]=l*g+u*f+c*h-o*d,t[e+2]=c*g+u*d+o*f-l*h,t[e+3]=u*g-o*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,i=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(i/2),f=l(n/2),d=l(s/2),g=l(i/2);switch(r){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],i=e[8],r=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(i-c)*d,this._z=(r-s)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(i+c)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(i-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(r-s)/d,this._x=(i+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,i=t._z,r=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+r*o+s*c-i*l,this._y=s*u+r*l+i*o-n*c,this._z=i*u+r*c+n*l-s*o,this._w=r*u-n*o-s*l-i*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,i=this._z,r=this._w;let o=r*t._w+n*t._x+s*t._y+i*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=s,this._z=i,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*i+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=r*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=i*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),i*Math.sin(e),i*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6]*s,this.y=i[1]*e+i[4]*n+i[7]*s,this.z=i[2]*e+i[5]*n+i[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,i=t.elements,r=1/(i[3]*e+i[7]*n+i[11]*s+i[15]);return this.x=(i[0]*e+i[4]*n+i[8]*s+i[12])*r,this.y=(i[1]*e+i[5]*n+i[9]*s+i[13])*r,this.z=(i[2]*e+i[6]*n+i[10]*s+i[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,i=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*n),u=2*(o*e-i*s),h=2*(i*n-r*e);return this.x=e+l*c+r*h-o*u,this.y=n+l*u+o*c-i*h,this.z=s+l*h+i*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,i=t.elements;return this.x=i[0]*e+i[4]*n+i[8]*s,this.y=i[1]*e+i[5]*n+i[9]*s,this.z=i[2]*e+i[6]*n+i[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,i=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-i*o,this.y=i*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ur.copy(this).projectOnVector(t),this.sub(ur)}reflect(t){return this.sub(ur.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ur=new R,Vl=new bs;class jt{constructor(t,e,n,s,i,r,o,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,i,r,o,l,c)}set(t,e,n,s,i,r,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=i,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,i=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],_=s[0],p=s[3],m=s[6],v=s[1],x=s[4],M=s[7],T=s[2],E=s[5],A=s[8];return i[0]=r*_+o*v+l*T,i[3]=r*p+o*x+l*E,i[6]=r*m+o*M+l*A,i[1]=c*_+u*v+h*T,i[4]=c*p+u*x+h*E,i[7]=c*m+u*M+h*A,i[2]=f*_+d*v+g*T,i[5]=f*p+d*x+g*E,i[8]=f*m+d*M+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],i=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*o*c-n*i*u+n*o*l+s*i*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],i=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*r-o*c,f=o*l-u*i,d=c*i-r*l,g=e*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(s*c-u*n)*_,t[2]=(o*n-s*r)*_,t[3]=f*_,t[4]=(u*e-s*l)*_,t[5]=(s*i-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(r*e-n*i)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,i,r,o){const l=Math.cos(i),c=Math.sin(i);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(dr.makeScale(t,e)),this}rotate(t){return this.premultiply(dr.makeRotation(-t)),this}translate(t,e){return this.premultiply(dr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const dr=new jt;function Dh(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function qa(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Ju(){const a=qa("canvas");return a.style.display="block",a}const Wl={};function qs(a){a in Wl||(Wl[a]=!0,console.warn(a))}function Qu(a,t,e){return new Promise(function(n,s){function i(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:s();break;case a.TIMEOUT_EXPIRED:setTimeout(i,e);break;default:n()}}setTimeout(i,e)})}const Xl=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yl=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function td(){const a={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(s,i,r){return this.enabled===!1||i===r||!i||!r||(this.spaces[i].transfer===xe&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[i].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[i].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===xe&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b))),s},workingToColorSpace:function(s,i){return this.convert(s,this.workingColorSpace,i)},colorSpaceToWorking:function(s,i){return this.convert(s,i,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?Xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,i=this.workingColorSpace){return s.fromArray(this.spaces[i].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,i,r){return s.copy(this.spaces[i].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,i){return qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(s,i)},toWorkingColorSpace:function(s,i){return qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(s,i)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[xs]:{primaries:t,whitePoint:n,transfer:Xa,toXYZ:Xl,fromXYZ:Yl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:Xl,fromXYZ:Yl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),a}const re=td();function si(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function ds(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let Wi;class ed{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Wi===void 0&&(Wi=qa("canvas")),Wi.width=t.width,Wi.height=t.height;const s=Wi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Wi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=qa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),i=s.data;for(let r=0;r<i.length;r++)i[r]=si(i[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let nd=0;class dl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let i;if(Array.isArray(s)){i=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?i.push(fr(s[r].image)):i.push(fr(s[r]))}else i=fr(s);n.url=i}return e||(t.images[this.uuid]=n),n}}function fr(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?ed.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let id=0;const pr=new R;class nn extends Ss{constructor(t=nn.DEFAULT_IMAGE,e=nn.DEFAULT_MAPPING,n=Ii,s=Ii,i=Gn,r=Ui,o=zn,l=Yn,c=nn.DEFAULT_ANISOTROPY,u=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=pi(),this.name="",this.source=new dl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=i,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(pr).x}get height(){return this.source.getSize(pr).y}get depth(){return this.source.getSize(pr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oo:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oo:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=bh;nn.DEFAULT_ANISOTROPY=1;class Se{constructor(t=0,e=0,n=0,s=1){Se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,i=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*i,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*i,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*i,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*i,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,i;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,M=(d+1)/2,T=(m+1)/2,E=(u+f)/4,A=(h+_)/4,C=(g+p)/4;return x>M&&x>T?x<.01?(n=0,s=.707106781,i=.707106781):(n=Math.sqrt(x),s=E/n,i=A/n):M>T?M<.01?(n=.707106781,s=0,i=.707106781):(s=Math.sqrt(M),n=E/s,i=C/s):T<.01?(n=.707106781,s=.707106781,i=0):(i=Math.sqrt(T),n=A/i,s=C/i),this.set(n,s,i,e),this}let v=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(h-_)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sd extends Ss{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);const s={width:t,height:e,depth:n.depth},i=new nn(s);this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=i.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,i=this.textures.length;s<i;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new dl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cn extends sd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ih extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ad extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gi{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const i=n.getAttribute("position");if(e===!0&&i!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=i.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Dn):Dn.fromBufferAttribute(i,r),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(t.matrixWorld),this.union(ia)}const s=t.children;for(let i=0,r=s.length;i<r;i++)this.expandByObject(s[i],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rs),sa.subVectors(this.max,Rs),Xi.subVectors(t.a,Rs),Yi.subVectors(t.b,Rs),qi.subVectors(t.c,Rs),ri.subVectors(Yi,Xi),oi.subVectors(qi,Yi),Mi.subVectors(Xi,qi);let e=[0,-ri.z,ri.y,0,-oi.z,oi.y,0,-Mi.z,Mi.y,ri.z,0,-ri.x,oi.z,0,-oi.x,Mi.z,0,-Mi.x,-ri.y,ri.x,0,-oi.y,oi.x,0,-Mi.y,Mi.x,0];return!mr(e,Xi,Yi,qi,sa)||(e=[1,0,0,0,1,0,0,0,1],!mr(e,Xi,Yi,qi,sa))?!1:(aa.crossVectors(ri,oi),e=[aa.x,aa.y,aa.z],mr(e,Xi,Yi,qi,sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Kn=[new R,new R,new R,new R,new R,new R,new R,new R],Dn=new R,ia=new Gi,Xi=new R,Yi=new R,qi=new R,ri=new R,oi=new R,Mi=new R,Rs=new R,sa=new R,aa=new R,yi=new R;function mr(a,t,e,n,s){for(let i=0,r=a.length-3;i<=r;i+=3){yi.fromArray(a,i);const o=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),l=t.dot(yi),c=e.dot(yi),u=n.dot(yi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const rd=new Gi,Cs=new R,gr=new R;class ws{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):rd.setFromPoints(t).getCenter(n);let s=0;for(let i=0,r=t.length;i<r;i++)s=Math.max(s,n.distanceToSquared(t[i]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cs.subVectors(t,this.center);const e=Cs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Cs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cs.copy(t.center).add(gr)),this.expandByPoint(Cs.copy(t.center).sub(gr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Zn=new R,_r=new R,ra=new R,li=new R,xr=new R,oa=new R,vr=new R;class fl{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_r.copy(t).add(e).multiplyScalar(.5),ra.copy(e).sub(t).normalize(),li.copy(this.origin).sub(_r);const i=t.distanceTo(e)*.5,r=-this.direction.dot(ra),o=li.dot(this.direction),l=-li.dot(ra),c=li.lengthSq(),u=Math.abs(1-r*r);let h,f,d,g;if(u>0)if(h=r*l-o,f=r*o-l,g=i*u,h>=0)if(f>=-g)if(f<=g){const _=1/u;h*=_,f*=_,d=h*(h+r*f+2*o)+f*(r*h+f+2*l)+c}else f=i,h=Math.max(0,-(r*f+o)),d=-h*h+f*(f+2*l)+c;else f=-i,h=Math.max(0,-(r*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-r*i+o)),f=h>0?-i:Math.min(Math.max(-i,-l),i),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-i,-l),i),d=f*(f+2*l)+c):(h=Math.max(0,-(r*i+o)),f=h>0?i:Math.min(Math.max(-i,-l),i),d=-h*h+f*(f+2*l)+c);else f=r>0?-i:i,h=Math.max(0,-(r*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(_r).addScaledVector(ra,f),d}intersectSphere(t,e){Zn.subVectors(t.center,this.origin);const n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,i=t.radius*t.radius;if(s>i)return null;const r=Math.sqrt(i-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,i,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(i=(t.min.y-f.y)*u,r=(t.max.y-f.y)*u):(i=(t.max.y-f.y)*u,r=(t.min.y-f.y)*u),n>r||i>s||((i>n||isNaN(n))&&(n=i),(r<s||isNaN(s))&&(s=r),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,n,s,i){xr.subVectors(e,t),oa.subVectors(n,t),vr.crossVectors(xr,oa);let r=this.direction.dot(vr),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;li.subVectors(this.origin,t);const l=o*this.direction.dot(oa.crossVectors(li,oa));if(l<0)return null;const c=o*this.direction.dot(xr.cross(li));if(c<0||l+c>r)return null;const u=-o*li.dot(vr);return u<0?null:this.at(u/r,i)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,n,s,i,r,o,l,c,u,h,f,d,g,_,p){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,i,r,o,l,c,u,h,f,d,g,_,p)}set(t,e,n,s,i,r,o,l,c,u,h,f,d,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=i,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ki.setFromMatrixColumn(t,0).length(),i=1/Ki.setFromMatrixColumn(t,1).length(),r=1/Ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*i,e[5]=n[5]*i,e[6]=n[6]*i,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,i=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(i),h=Math.sin(i);if(t.order==="XYZ"){const f=r*u,d=r*h,g=o*u,_=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*u,d=l*h,g=c*u,_=c*h;e[0]=f+_*o,e[4]=g*o-d,e[8]=r*c,e[1]=r*h,e[5]=r*u,e[9]=-o,e[2]=d*o-g,e[6]=_+f*o,e[10]=r*l}else if(t.order==="ZXY"){const f=l*u,d=l*h,g=c*u,_=c*h;e[0]=f-_*o,e[4]=-r*h,e[8]=g+d*o,e[1]=d+g*o,e[5]=r*u,e[9]=_-f*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const f=r*u,d=r*h,g=o*u,_=o*h;e[0]=l*u,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*h,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,d=r*c,g=o*l,_=o*c;e[0]=l*u,e[4]=_-f*h,e[8]=g*h+d,e[1]=h,e[5]=r*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+g,e[10]=f-_*h}else if(t.order==="XZY"){const f=r*l,d=r*c,g=o*l,_=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+_,e[5]=r*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=o*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(od,t,ld)}lookAt(t,e,n){const s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),ci.crossVectors(n,gn),ci.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),ci.crossVectors(n,gn)),ci.normalize(),la.crossVectors(gn,ci),s[0]=ci.x,s[4]=la.x,s[8]=gn.x,s[1]=ci.y,s[5]=la.y,s[9]=gn.y,s[2]=ci.z,s[6]=la.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,i=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],_=n[6],p=n[10],m=n[14],v=n[3],x=n[7],M=n[11],T=n[15],E=s[0],A=s[4],C=s[8],b=s[12],y=s[1],L=s[5],I=s[9],F=s[13],G=s[2],W=s[6],Y=s[10],j=s[14],X=s[3],ct=s[7],mt=s[11],Ut=s[15];return i[0]=r*E+o*y+l*G+c*X,i[4]=r*A+o*L+l*W+c*ct,i[8]=r*C+o*I+l*Y+c*mt,i[12]=r*b+o*F+l*j+c*Ut,i[1]=u*E+h*y+f*G+d*X,i[5]=u*A+h*L+f*W+d*ct,i[9]=u*C+h*I+f*Y+d*mt,i[13]=u*b+h*F+f*j+d*Ut,i[2]=g*E+_*y+p*G+m*X,i[6]=g*A+_*L+p*W+m*ct,i[10]=g*C+_*I+p*Y+m*mt,i[14]=g*b+_*F+p*j+m*Ut,i[3]=v*E+x*y+M*G+T*X,i[7]=v*A+x*L+M*W+T*ct,i[11]=v*C+x*I+M*Y+T*mt,i[15]=v*b+x*F+M*j+T*Ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],i=t[12],r=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+i*l*h-s*c*h-i*o*f+n*c*f+s*o*d-n*l*d)+_*(+e*l*d-e*c*f+i*r*f-s*r*d+s*c*u-i*l*u)+p*(+e*c*h-e*o*d-i*r*h+n*r*d+i*o*u-n*c*u)+m*(-s*o*u-e*l*h+e*o*f+s*r*h-n*r*f+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],i=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],_=t[13],p=t[14],m=t[15],v=h*p*c-_*f*c+_*l*d-o*p*d-h*l*m+o*f*m,x=g*f*c-u*p*c-g*l*d+r*p*d+u*l*m-r*f*m,M=u*_*c-g*h*c+g*o*d-r*_*d-u*o*m+r*h*m,T=g*h*l-u*_*l-g*o*f+r*_*f+u*o*p-r*h*p,E=e*v+n*x+s*M+i*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=v*A,t[1]=(_*f*i-h*p*i-_*s*d+n*p*d+h*s*m-n*f*m)*A,t[2]=(o*p*i-_*l*i+_*s*c-n*p*c-o*s*m+n*l*m)*A,t[3]=(h*l*i-o*f*i-h*s*c+n*f*c+o*s*d-n*l*d)*A,t[4]=x*A,t[5]=(u*p*i-g*f*i+g*s*d-e*p*d-u*s*m+e*f*m)*A,t[6]=(g*l*i-r*p*i-g*s*c+e*p*c+r*s*m-e*l*m)*A,t[7]=(r*f*i-u*l*i+u*s*c-e*f*c-r*s*d+e*l*d)*A,t[8]=M*A,t[9]=(g*h*i-u*_*i-g*n*d+e*_*d+u*n*m-e*h*m)*A,t[10]=(r*_*i-g*o*i+g*n*c-e*_*c-r*n*m+e*o*m)*A,t[11]=(u*o*i-r*h*i-u*n*c+e*h*c+r*n*d-e*o*d)*A,t[12]=T*A,t[13]=(u*_*s-g*h*s+g*n*f-e*_*f-u*n*p+e*h*p)*A,t[14]=(g*o*s-r*_*s-g*n*l+e*_*l+r*n*p-e*o*p)*A,t[15]=(r*h*s-u*o*s+u*n*l-e*h*l-r*n*f+e*o*f)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,i=t.z;return e[0]*=n,e[4]*=s,e[8]*=i,e[1]*=n,e[5]*=s,e[9]*=i,e[2]*=n,e[6]*=s,e[10]*=i,e[3]*=n,e[7]*=s,e[11]*=i,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),i=1-n,r=t.x,o=t.y,l=t.z,c=i*r,u=i*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*r,0,c*l-s*o,u*l+s*r,i*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,i,r){return this.set(1,n,i,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,i=e._x,r=e._y,o=e._z,l=e._w,c=i+i,u=r+r,h=o+o,f=i*c,d=i*u,g=i*h,_=r*u,p=r*h,m=o*h,v=l*c,x=l*u,M=l*h,T=n.x,E=n.y,A=n.z;return s[0]=(1-(_+m))*T,s[1]=(d+M)*T,s[2]=(g-x)*T,s[3]=0,s[4]=(d-M)*E,s[5]=(1-(f+m))*E,s[6]=(p+v)*E,s[7]=0,s[8]=(g+x)*A,s[9]=(p-v)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let i=Ki.set(s[0],s[1],s[2]).length();const r=Ki.set(s[4],s[5],s[6]).length(),o=Ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(i=-i),t.x=s[12],t.y=s[13],t.z=s[14],In.copy(this);const c=1/i,u=1/r,h=1/o;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=u,In.elements[5]*=u,In.elements[6]*=u,In.elements[8]*=h,In.elements[9]*=h,In.elements[10]*=h,e.setFromRotationMatrix(In),n.x=i,n.y=r,n.z=o,this}makePerspective(t,e,n,s,i,r,o=Vn,l=!1){const c=this.elements,u=2*i/(e-t),h=2*i/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let g,_;if(l)g=i/(r-i),_=r*i/(r-i);else if(o===Vn)g=-(r+i)/(r-i),_=-2*r*i/(r-i);else if(o===Ya)g=-r/(r-i),_=-r*i/(r-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,i,r,o=Vn,l=!1){const c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,_;if(l)g=1/(r-i),_=r/(r-i);else if(o===Vn)g=-2/(r-i),_=-(r+i)/(r-i);else if(o===Ya)g=-1/(r-i),_=-i/(r-i);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ki=new R,In=new ge,od=new R(0,0,0),ld=new R(1,1,1),ci=new R,la=new R,gn=new R,ql=new ge,Kl=new bs;class Pn{constructor(t=0,e=0,n=0,s=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,i=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-r,i)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,i),this._z=0);break;case"ZXY":this._x=Math.asin(ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,i));break;case"ZYX":this._y=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,i)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,i)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ne(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ql.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ql,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kl.setFromEuler(this),this.setFromQuaternion(Kl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class pl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let cd=0;const Zl=new R,Zi=new bs,jn=new ge,ca=new R,Ps=new R,hd=new R,ud=new bs,jl=new R(1,0,0),$l=new R(0,1,0),Jl=new R(0,0,1),Ql={type:"added"},dd={type:"removed"},ji={type:"childadded",child:null},Mr={type:"childremoved",child:null};class Oe extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new R,e=new Pn,n=new bs,s=new R(1,1,1);function i(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(i),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new jt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(jl,t)}rotateY(t){return this.rotateOnAxis($l,t)}rotateZ(t){return this.rotateOnAxis(Jl,t)}translateOnAxis(t,e){return Zl.copy(t).applyQuaternion(this.quaternion),this.position.add(Zl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jl,t)}translateY(t){return this.translateOnAxis($l,t)}translateZ(t){return this.translateOnAxis(Jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ca.copy(t):ca.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Ps,ca,this.up):jn.lookAt(ca,Ps,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix(jn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ql),ji.child=t,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dd),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ql),ji.child=t,this.dispatchEvent(ji),ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let i=0,r=s.length;i<r;i++)s[i].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,t,hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let i=0,r=s.length;i<r;i++)s[i].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function i(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=i(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];i(t.shapes,h)}else i(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(i(t.materials,this.material[l]));s.material=o}else s.material=i(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(i(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),h=r(t.shapes),f=r(t.skeletons),d=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Oe.DEFAULT_UP=new R(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Un=new R,$n=new R,yr=new R,Jn=new R,$i=new R,Ji=new R,tc=new R,Sr=new R,br=new R,wr=new R,Tr=new Se,Er=new Se,Ar=new Se;class An{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Un.subVectors(t,e),s.cross(Un);const i=s.lengthSq();return i>0?s.multiplyScalar(1/Math.sqrt(i)):s.set(0,0,0)}static getBarycoord(t,e,n,s,i){Un.subVectors(s,e),$n.subVectors(n,e),yr.subVectors(t,e);const r=Un.dot(Un),o=Un.dot($n),l=Un.dot(yr),c=$n.dot($n),u=$n.dot(yr),h=r*c-o*o;if(h===0)return i.set(0,0,0),null;const f=1/h,d=(c*l-o*u)*f,g=(r*u-o*l)*f;return i.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,s,i,r,o,l){return this.getBarycoord(t,e,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(i,Jn.x),l.addScaledVector(r,Jn.y),l.addScaledVector(o,Jn.z),l)}static getInterpolatedAttribute(t,e,n,s,i,r){return Tr.setScalar(0),Er.setScalar(0),Ar.setScalar(0),Tr.fromBufferAttribute(t,e),Er.fromBufferAttribute(t,n),Ar.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Tr,i.x),r.addScaledVector(Er,i.y),r.addScaledVector(Ar,i.z),r}static isFrontFacing(t,e,n,s){return Un.subVectors(n,e),$n.subVectors(t,e),Un.cross($n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Un.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return An.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return An.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,i){return An.getInterpolation(t,this.a,this.b,this.c,e,n,s,i)}containsPoint(t){return An.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return An.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,i=this.c;let r,o;$i.subVectors(s,n),Ji.subVectors(i,n),Sr.subVectors(t,n);const l=$i.dot(Sr),c=Ji.dot(Sr);if(l<=0&&c<=0)return e.copy(n);br.subVectors(t,s);const u=$i.dot(br),h=Ji.dot(br);if(u>=0&&h<=u)return e.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(n).addScaledVector($i,r);wr.subVectors(t,i);const d=$i.dot(wr),g=Ji.dot(wr);if(g>=0&&d<=g)return e.copy(i);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ji,o);const p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return tc.subVectors(i,s),o=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector(tc,o);const m=1/(p+_+f);return r=_*m,o=f*m,e.copy(n).addScaledVector($i,r).addScaledVector(Ji,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},ha={h:0,s:0,l:0};function Rr(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class J{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=$u(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const i=n<=.5?n*(1+e):n+e-n*e,r=2*n-i;this.r=Rr(r,i,t+1/3),this.g=Rr(r,i,t),this.b=Rr(r,i,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=tn){function n(i){i!==void 0&&parseFloat(i)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let i;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,e);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,e);break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const i=s[1],r=i.length;if(r===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(i,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){const n=Uh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return re.workingToColorSpace(Je.copy(this),t),Math.round(ne(Je.r*255,0,255))*65536+Math.round(ne(Je.g*255,0,255))*256+Math.round(ne(Je.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(Je.copy(this),e);const n=Je.r,s=Je.g,i=Je.b,r=Math.max(n,s,i),o=Math.min(n,s,i);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=u<=.5?h/(r+o):h/(2-r-o),r){case n:l=(s-i)/h+(s<i?6:0);break;case s:l=(i-n)/h+2;break;case i:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=tn){re.workingToColorSpace(Je.copy(this),t);const e=Je.r,n=Je.g,s=Je.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(ha);const n=hr(hi.h,ha.h,e),s=hr(hi.s,ha.s,e),i=hr(hi.l,ha.l,e);return this.setHSL(n,s,i),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,i=t.elements;return this.r=i[0]*e+i[3]*n+i[6]*s,this.g=i[1]*e+i[4]*n+i[7]*s,this.b=i[2]*e+i[5]*n+i[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new J;J.NAMES=Uh;let fd=0;class gi extends Ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=Fi,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jr,this.blendDst=$r,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fi&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jr&&(n.blendSrc=this.blendSrc),this.blendDst!==$r&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(i){const r=[];for(const o in i){const l=i[o];delete l.metadata,r.push(l)}return r}if(e){const i=s(t.textures),r=s(t.images);i.length>0&&(n.textures=i),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let i=0;i!==s;++i)n[i]=e[i].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class zi extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new J(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ge=new R,ua=new Lt;let pd=0;class Ne{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ko,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,i=this.itemSize;s<i;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ua.fromBufferAttribute(this,e),ua.applyMatrix3(t),this.setXY(e,ua.x,ua.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,i){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array),i=ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=i,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ko&&(t.usage=this.usage),t}}class Nh extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Fh extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class de extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}}let md=0;const wn=new ge,Cr=new Oe,Qi=new R,_n=new Gi,Ls=new Gi,Ze=new R;class Be extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dh(t)?Fh:Nh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const i=new jt().getNormalMatrix(t);n.applyNormalMatrix(i),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return Cr.lookAt(t),Cr.updateMatrix(),this.applyMatrix4(Cr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,i=t.length;s<i;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new de(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const i=t[s];e.setXYZ(s,i.x,i.y,i.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const i=e[n];_n.setFromBufferAttribute(i),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const o=e[i];Ls.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(_n.min,Ls.min),_n.expandByPoint(Ze),Ze.addVectors(_n.max,Ls.max),_n.expandByPoint(Ze)):(_n.expandByPoint(Ls.min),_n.expandByPoint(Ls.max))}_n.getCenter(n);let s=0;for(let i=0,r=t.count;i<r;i++)Ze.fromBufferAttribute(t,i),s=Math.max(s,n.distanceToSquared(Ze));if(e)for(let i=0,r=e.length;i<r;i++){const o=e[i],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ze.fromBufferAttribute(o,c),l&&(Qi.fromBufferAttribute(t,c),Ze.add(Qi)),s=Math.max(s,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,i=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ne(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new R,l[C]=new R;const c=new R,u=new R,h=new R,f=new Lt,d=new Lt,g=new Lt,_=new R,p=new R;function m(C,b,y){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,y),f.fromBufferAttribute(i,C),d.fromBufferAttribute(i,b),g.fromBufferAttribute(i,y),u.sub(c),h.sub(c),d.sub(f),g.sub(f);const L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(L),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(L),o[C].add(_),o[b].add(_),o[y].add(_),l[C].add(p),l[b].add(p),l[y].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,b=v.length;C<b;++C){const y=v[C],L=y.start,I=y.count;for(let F=L,G=L+I;F<G;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const x=new R,M=new R,T=new R,E=new R;function A(C){T.fromBufferAttribute(s,C),E.copy(T);const b=o[C];x.copy(b),x.sub(T.multiplyScalar(T.dot(b))).normalize(),M.crossVectors(E,b);const L=M.dot(l[C])<0?-1:1;r.setXYZW(C,x.x,x.y,x.z,L)}for(let C=0,b=v.length;C<b;++C){const y=v[C],L=y.start,I=y.count;for(let F=L,G=L+I;F<G;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new R,i=new R,r=new R,o=new R,l=new R,c=new R,u=new R,h=new R;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),i.fromBufferAttribute(e,_),r.fromBufferAttribute(e,p),u.subVectors(r,i),h.subVectors(s,i),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),i.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),u.subVectors(r,i),h.subVectors(s,i),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let d=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new Ne(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Be,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const i=this.morphAttributes;for(const o in i){const l=[],c=i[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let i=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,i=!0)}i&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const i=t.morphAttributes;for(const c in i){const u=[],h=i[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ec=new ge,Si=new fl,da=new ws,nc=new R,fa=new R,pa=new R,ma=new R,Pr=new R,ga=new R,ic=new R,_a=new R;class ce extends Oe{constructor(t=new Be,e=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=s.length;i<r;i++){const o=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,i=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(i&&o){ga.set(0,0,0);for(let l=0,c=i.length;l<c;l++){const u=o[l],h=i[l];u!==0&&(Pr.fromBufferAttribute(h,t),r?ga.addScaledVector(Pr,u):ga.addScaledVector(Pr.sub(e),u))}e.add(ga)}return e}raycast(t,e){const n=this.geometry,s=this.material,i=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(i),Si.copy(t.ray).recast(t.near),!(da.containsPoint(Si.origin)===!1&&(Si.intersectSphere(da,nc)===null||Si.origin.distanceToSquared(nc)>(t.far-t.near)**2))&&(ec.copy(i).invert(),Si.copy(t.ray).applyMatrix4(ec),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,n){let s;const i=this.geometry,r=this.material,o=i.index,l=i.attributes.position,c=i.attributes.uv,u=i.attributes.uv1,h=i.attributes.normal,f=i.groups,d=i.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){const p=f[g],m=r[p.materialIndex],v=Math.max(p.start,d.start),x=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,T=x;M<T;M+=3){const E=o.getX(M),A=o.getX(M+1),C=o.getX(M+2);s=xa(this,m,t,n,c,u,h,E,A,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){const v=o.getX(p),x=o.getX(p+1),M=o.getX(p+2);s=xa(this,r,t,n,c,u,h,v,x,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){const p=f[g],m=r[p.materialIndex],v=Math.max(p.start,d.start),x=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,T=x;M<T;M+=3){const E=M,A=M+1,C=M+2;s=xa(this,m,t,n,c,u,h,E,A,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){const v=p,x=p+1,M=p+2;s=xa(this,r,t,n,c,u,h,v,x,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function gd(a,t,e,n,s,i,r,o){let l;if(t.side===cn?l=n.intersectTriangle(r,i,s,!0,o):l=n.intersectTriangle(s,i,r,t.side===mi,o),l===null)return null;_a.copy(o),_a.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo(_a);return c<e.near||c>e.far?null:{distance:c,point:_a.clone(),object:a}}function xa(a,t,e,n,s,i,r,o,l,c){a.getVertexPosition(o,fa),a.getVertexPosition(l,pa),a.getVertexPosition(c,ma);const u=gd(a,t,e,n,fa,pa,ma,ic);if(u){const h=new R;An.getBarycoord(ic,fa,pa,ma,h),s&&(u.uv=An.getInterpolatedAttribute(s,o,l,c,h,new Lt)),i&&(u.uv1=An.getInterpolatedAttribute(i,o,l,c,h,new Lt)),r&&(u.normal=An.getInterpolatedAttribute(r,o,l,c,h,new R),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new R,materialIndex:0};An.getNormal(fa,pa,ma,f.normal),u.face=f,u.barycoord=h}return u}class Rn extends Be{constructor(t=1,e=1,n=1,s=1,i=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:i,depthSegments:r};const o=this;s=Math.floor(s),i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,r,i,0),g("z","y","x",1,-1,n,e,-t,r,i,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,i,4),g("x","y","z",-1,-1,t,e,-n,s,i,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(h,2));function g(_,p,m,v,x,M,T,E,A,C,b){const y=M/A,L=T/C,I=M/2,F=T/2,G=E/2,W=A+1,Y=C+1;let j=0,X=0;const ct=new R;for(let mt=0;mt<Y;mt++){const Ut=mt*L-F;for(let Qt=0;Qt<W;Qt++){const we=Qt*y-I;ct[_]=we*v,ct[p]=Ut*x,ct[m]=G,c.push(ct.x,ct.y,ct.z),ct[_]=0,ct[p]=0,ct[m]=E>0?1:-1,u.push(ct.x,ct.y,ct.z),h.push(Qt/A),h.push(1-mt/C),j+=1}}for(let mt=0;mt<C;mt++)for(let Ut=0;Ut<A;Ut++){const Qt=f+Ut+W*mt,we=f+Ut+W*(mt+1),Re=f+(Ut+1)+W*(mt+1),fe=f+(Ut+1)+W*mt;l.push(Qt,we,fe),l.push(we,Re,fe),X+=6}o.addGroup(d,X,b),d+=X,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function vs(a){const t={};for(const e in a){t[e]={};for(const n in a[e]){const s=a[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function on(a){const t={};for(let e=0;e<a.length;e++){const n=vs(a[e]);for(const s in n)t[s]=n[s]}return t}function _d(a){const t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function zh(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const Ks={clone:vs,merge:on};var xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fe extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xd,this.fragmentShader=vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=_d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class kh extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ui=new R,sc=new Lt,ac=new Lt;class yn extends kh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Oo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oo*2*Math.atan(Math.tan(cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,sc,ac),e.subVectors(ac,sc)}setViewOffset(t,e,n,s,i,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(cr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,i=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;i+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(i+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ts=-90,es=1;class Md extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yn(ts,es,t,e);s.layers=this.layers,this.add(s);const i=new yn(ts,es,t,e);i.layers=this.layers,this.add(i);const r=new yn(ts,es,t,e);r.layers=this.layers,this.add(r);const o=new yn(ts,es,t,e);o.layers=this.layers,this.add(o);const l=new yn(ts,es,t,e);l.layers=this.layers,this.add(l);const c=new yn(ts,es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,i,r,o,l]=e;for(const c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[i,r,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,i),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Oh extends nn{constructor(t=[],e=gs,n,s,i,r,o,l,c,u){super(t,e,n,s,i,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yd extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Oh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),i=new Fe({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:ii});i.uniforms.tEquirect.value=e;const r=new ce(s,i),o=e.minFilter;return e.minFilter===Ui&&(e.minFilter=Gn),new Md(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const i=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(i)}}class ee extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sd={type:"move"};class Lr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,i=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(i=e.getPose(t.gripSpace,n),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&i!==null&&(s=i),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=i!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ml{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new J(t),this.density=e}clone(){return new ml(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class bd extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class wd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ko,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,i=this.stride;s<i;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const rn=new R;class Ka{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array),i=ye(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=i,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)e.push(this.data.array[s+i])}return new Ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ka(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)e.push(this.data.array[s+i])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Bo extends gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new J(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ns;const Ds=new R,is=new R,ss=new R,as=new Lt,Is=new Lt,Bh=new ge,va=new R,Us=new R,Ma=new R,rc=new Lt,Dr=new Lt,oc=new Lt;class lc extends Oe{constructor(t=new Bo){if(super(),this.isSprite=!0,this.type="Sprite",ns===void 0){ns=new Be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wd(e,5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute("position",new Ka(n,3,0,!1)),ns.setAttribute("uv",new Ka(n,2,3,!1))}this.geometry=ns,this.material=t,this.center=new Lt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),is.setFromMatrixScale(this.matrixWorld),Bh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-ss.z);const n=this.material.rotation;let s,i;n!==0&&(i=Math.cos(n),s=Math.sin(n));const r=this.center;ya(va.set(-.5,-.5,0),ss,r,is,s,i),ya(Us.set(.5,-.5,0),ss,r,is,s,i),ya(Ma.set(.5,.5,0),ss,r,is,s,i),rc.set(0,0),Dr.set(1,0),oc.set(1,1);let o=t.ray.intersectTriangle(va,Us,Ma,!1,Ds);if(o===null&&(ya(Us.set(-.5,.5,0),ss,r,is,s,i),Dr.set(0,1),o=t.ray.intersectTriangle(va,Ma,Us,!1,Ds),o===null))return;const l=t.ray.origin.distanceTo(Ds);l<t.near||l>t.far||e.push({distance:l,point:Ds.clone(),uv:An.getInterpolation(Ds,va,Us,Ma,rc,Dr,oc,new Lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ya(a,t,e,n,s,i){as.subVectors(a,e).addScalar(.5).multiply(n),s!==void 0?(Is.x=i*as.x-s*as.y,Is.y=s*as.x+i*as.y):Is.copy(as),a.copy(t),a.x+=Is.x,a.y+=Is.y,a.applyMatrix4(Bh)}class Td extends nn{constructor(t=null,e=1,n=1,s,i,r,o,l,c=hn,u=hn,h,f){super(null,r,o,l,c,u,s,i,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cc extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const rs=new ge,hc=new ge,Sa=[],uc=new Gi,Ed=new ge,Ns=new ce,Fs=new ws;class Go extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ed)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),uc.copy(t.boundingBox).applyMatrix4(rs),this.boundingBox.union(uc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ws),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),Fs.copy(t.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(Fs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,i=n.length+1,r=t*i+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ns.geometry=this.geometry,Ns.material=this.material,Ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fs.copy(this.boundingSphere),Fs.applyMatrix4(n),t.ray.intersectsSphere(Fs)!==!1))for(let i=0;i<s;i++){this.getMatrixAt(i,rs),hc.multiplyMatrices(n,rs),Ns.matrixWorld=hc,Ns.raycast(t,Sa);for(let r=0,o=Sa.length;r<o;r++){const l=Sa[r];l.instanceId=i,l.object=this,e.push(l)}Sa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Td(new Float32Array(s*this.count),s,this.count,ol,Hn));const i=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*t;i[l]=o,i.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ir=new R,Ad=new R,Rd=new jt;class Ai{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ir.subVectors(n,e).cross(Ad.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ir),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const i=-(t.start.dot(this.normal)+this.constant)/s;return i<0||i>1?null:e.copy(t.start).addScaledVector(n,i)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Rd.getNormalMatrix(t),s=this.coplanarPoint(Ir).applyMatrix4(t),i=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(i),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const bi=new ws,Cd=new Lt(.5,.5),ba=new R;class gl{constructor(t=new Ai,e=new Ai,n=new Ai,s=new Ai,i=new Ai,r=new Ai){this.planes=[t,e,n,s,i,r]}set(t,e,n,s,i,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(i),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){const s=this.planes,i=t.elements,r=i[0],o=i[1],l=i[2],c=i[3],u=i[4],h=i[5],f=i[6],d=i[7],g=i[8],_=i[9],p=i[10],m=i[11],v=i[12],x=i[13],M=i[14],T=i[15];if(s[0].setComponents(c-r,d-u,m-g,T-v).normalize(),s[1].setComponents(c+r,d+u,m+g,T+v).normalize(),s[2].setComponents(c+o,d+h,m+_,T+x).normalize(),s[3].setComponents(c-o,d-h,m-_,T-x).normalize(),n)s[4].setComponents(l,f,p,M).normalize(),s[5].setComponents(c-l,d-f,m-p,T-M).normalize();else if(s[4].setComponents(c-l,d-f,m-p,T-M).normalize(),e===Vn)s[5].setComponents(c+l,d+f,m+p,T+M).normalize();else if(e===Ya)s[5].setComponents(l,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(t){bi.center.set(0,0,0);const e=Cd.distanceTo(t.center);return bi.radius=.7071067811865476+e,bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let i=0;i<6;i++)if(e[i].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ba.x=s.normal.x>0?t.max.x:t.min.x,ba.y=s.normal.y>0?t.max.y:t.min.y,ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ho extends gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new J(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const dc=new ge,Vo=new fl,wa=new ws,Ta=new R;class Wo extends Oe{constructor(t=new Be,e=new Ho){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,i=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=i,t.ray.intersectsSphere(wa)===!1)return;dc.copy(s).invert(),Vo.copy(t.ray).applyMatrix4(dc);const o=i/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let g=f,_=d;g<_;g++){const p=c.getX(g);Ta.fromBufferAttribute(h,p),fc(Ta,p,l,s,t,e,this)}}else{const f=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let g=f,_=d;g<_;g++)Ta.fromBufferAttribute(h,g),fc(Ta,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=s.length;i<r;i++){const o=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}}function fc(a,t,e,n,s,i,r){const o=Vo.distanceSqToPoint(a);if(o<e){const l=new R;Vo.closestPointToPoint(a,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;i.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Xo extends nn{constructor(t,e,n,s,i,r,o,l,c){super(t,e,n,s,i,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Gh extends nn{constructor(t,e,n=Oi,s,i,r,o=hn,l=hn,c,u=Xs,h=1){if(u!==Xs&&u!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,s,i,r,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Hh extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class _l extends Be{constructor(t=1,e=1,n=1,s=32,i=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),i=Math.floor(i);const u=[],h=[],f=[],d=[];let g=0;const _=[],p=n/2;let m=0;v(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new de(h,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(d,2));function v(){const M=new R,T=new R;let E=0;const A=(e-t)/n;for(let C=0;C<=i;C++){const b=[],y=C/i,L=y*(e-t)+t;for(let I=0;I<=s;I++){const F=I/s,G=F*l+o,W=Math.sin(G),Y=Math.cos(G);T.x=L*W,T.y=-y*n+p,T.z=L*Y,h.push(T.x,T.y,T.z),M.set(W,A,Y).normalize(),f.push(M.x,M.y,M.z),d.push(F,1-y),b.push(g++)}_.push(b)}for(let C=0;C<s;C++)for(let b=0;b<i;b++){const y=_[b][C],L=_[b+1][C],I=_[b+1][C+1],F=_[b][C+1];(t>0||b!==0)&&(u.push(y,L,F),E+=3),(e>0||b!==i-1)&&(u.push(L,I,F),E+=3)}c.addGroup(m,E,0),m+=E}function x(M){const T=g,E=new Lt,A=new R;let C=0;const b=M===!0?t:e,y=M===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,p*y,0),f.push(0,y,0),d.push(.5,.5),g++;const L=g;for(let I=0;I<=s;I++){const G=I/s*l+o,W=Math.cos(G),Y=Math.sin(G);A.x=b*Y,A.y=p*y,A.z=b*W,h.push(A.x,A.y,A.z),f.push(0,y,0),E.x=W*.5+.5,E.y=Y*.5*y+.5,d.push(E.x,E.y),g++}for(let I=0;I<s;I++){const F=T+I,G=L+I;M===!0?u.push(G,G+1,F):u.push(G+1,G,F),C+=3}c.addGroup(m,C,M===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _l(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Pd{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),i=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),i+=n.distanceTo(s),e.push(i),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const i=n.length;let r;e?r=e:r=t*n[i-1];let o=0,l=i-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(i-1);const u=n[s],f=n[s+1]-u,d=(r-u)/f;return(s+d)/(i-1)}getTangent(t,e){let s=t-1e-4,i=t+1e-4;s<0&&(s=0),i>1&&(i=1);const r=this.getPoint(s),o=this.getPoint(i),l=e||(r.isVector2?new Lt:new R);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new R,s=[],i=[],r=[],o=new R,l=new ge;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new R)}i[0]=new R,r[0]=new R;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),i[0].crossVectors(s[0],o),r[0].crossVectors(s[0],i[0]);for(let d=1;d<=t;d++){if(i[d]=i[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ne(s[d-1].dot(s[d]),-1,1));i[d].applyMatrix4(l.makeRotationAxis(o,g))}r[d].crossVectors(s[d],i[d])}if(e===!0){let d=Math.acos(ne(i[0].dot(i[t]),-1,1));d/=t,s[0].dot(o.crossVectors(i[0],i[t]))>0&&(d=-d);for(let g=1;g<=t;g++)i[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),r[g].crossVectors(s[g],i[g])}return{tangents:s,normals:i,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function xl(){let a=0,t=0,e=0,n=0;function s(i,r,o,l){a=i,t=o,e=-3*i+3*r-2*o-l,n=2*i-2*r+o+l}return{initCatmullRom:function(i,r,o,l,c){s(r,o,c*(o-i),c*(l-r))},initNonuniformCatmullRom:function(i,r,o,l,c,u,h){let f=(r-i)/c-(o-i)/(c+u)+(o-r)/u,d=(o-r)/u-(l-r)/(u+h)+(l-o)/h;f*=u,d*=u,s(r,o,f,d)},calc:function(i){const r=i*i,o=r*i;return a+t*i+e*r+n*o}}}const Ea=new R,Ur=new xl,Nr=new xl,Fr=new xl;class Ld extends Pd{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){const n=e,s=this.points,i=s.length,r=(i-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:l===0&&o===i-1&&(o=i-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%i]:(Ea.subVectors(s[0],s[1]).add(s[0]),c=Ea);const h=s[o%i],f=s[(o+1)%i];if(this.closed||o+2<i?u=s[(o+2)%i]:(Ea.subVectors(s[i-1],s[i-2]).add(s[i-1]),u=Ea),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Ur.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,_,p),Nr.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,_,p),Fr.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,_,p)}else this.curveType==="catmullrom"&&(Ur.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Nr.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Fr.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Ur.calc(l),Nr.calc(l),Fr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Bi extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const i=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,f=e/l,d=[],g=[],_=[],p=[];for(let m=0;m<u;m++){const v=m*f-r;for(let x=0;x<c;x++){const M=x*h-i;g.push(M,-v,0),_.push(0,0,1),p.push(x/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const x=v+c*m,M=v+c*(m+1),T=v+1+c*(m+1),E=v+1+c*m;d.push(x,M,E),d.push(M,T,E)}this.setIndex(d),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bi(t.width,t.height,t.widthSegments,t.heightSegments)}}class nr extends Be{constructor(t=.5,e=1,n=32,s=1,i=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:i,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let h=t;const f=(e-t)/s,d=new R,g=new Lt;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){const m=i+p/n*r;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}h+=f}for(let _=0;_<s;_++){const p=_*(n+1);for(let m=0;m<n;m++){const v=m+p,x=v,M=v+n+1,T=v+n+2,E=v+1;o.push(x,M,E),o.push(M,T,E)}}this.setIndex(o),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class vl extends Be{constructor(t=1,e=32,n=16,s=0,i=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:i,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const u=[],h=new R,f=new R,d=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const v=[],x=m/n;let M=0;m===0&&r===0?M=.5/e:m===n&&l===Math.PI&&(M=-.5/e);for(let T=0;T<=e;T++){const E=T/e;h.x=-t*Math.cos(s+E*i)*Math.sin(r+x*o),h.y=t*Math.cos(r+x*o),h.z=t*Math.sin(s+E*i)*Math.sin(r+x*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),p.push(E+M,1-x),v.push(c++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){const x=u[m][v+1],M=u[m][v],T=u[m+1][v],E=u[m+1][v+1];(m!==0||r>0)&&d.push(x,M,E),(m!==n-1||l<Math.PI)&&d.push(M,T,E)}this.setIndex(d),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Dd extends Fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class me extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new J(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class pc extends gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new J(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Id extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ud extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ml extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new J(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Nd extends Ml{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const zr=new ge,mc=new R,gc=new R;class Vh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gl,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;mc.setFromMatrixPosition(t.matrixWorld),e.position.copy(mc),gc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gc),e.updateMatrixWorld(),zr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zr,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const _c=new ge,zs=new R,kr=new R;class Fd extends Vh{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Lt(4,2),this._viewportCount=6,this._viewports=[new Se(2,1,1,1),new Se(0,1,1,1),new Se(3,1,1,1),new Se(1,1,1,1),new Se(3,0,1,1),new Se(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,i=t.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),zs.setFromMatrixPosition(t.matrixWorld),n.position.copy(zs),kr.copy(n.position),kr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(kr),n.updateMatrixWorld(),s.makeTranslation(-zs.x,-zs.y,-zs.z),_c.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_c,n.coordinateSystem,n.reversedDepth)}}class Yo extends Ml{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Fd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class yl extends kh{constructor(t=-1,e=1,n=1,s=-1,i=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=i,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,i,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let i=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=c*this.view.offsetX,r=i+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(i,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class zd extends Vh{constructor(){super(new yl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xc extends Ml{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new zd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class kd extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Od{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const vc=new ge;class Bd{constructor(t,e,n=0,s=1/0){this.ray=new fl(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new pl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vc),this}intersectObject(t,e=!0,n=[]){return qo(t,this,n,e),n.sort(Mc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,i=t.length;s<i;s++)qo(t[s],this,n,e);return n.sort(Mc),n}}function Mc(a,t){return a.distance-t.distance}function qo(a,t,e,n){let s=!0;if(a.layers.test(t.layers)&&a.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const i=a.children;for(let r=0,o=i.length;r<o;r++)qo(i[r],t,e,!0)}}function yc(a,t,e,n){const s=Gd(n);switch(e){case Rh:return a*t;case ol:return a*t/s.components*s.byteLength;case ll:return a*t/s.components*s.byteLength;case Ph:return a*t*2/s.components*s.byteLength;case cl:return a*t*2/s.components*s.byteLength;case Ch:return a*t*3/s.components*s.byteLength;case zn:return a*t*4/s.components*s.byteLength;case hl:return a*t*4/s.components*s.byteLength;case za:case ka:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Oa:case Ba:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case ho:case fo:return Math.max(a,16)*Math.max(t,8)/4;case co:case uo:return Math.max(a,8)*Math.max(t,8)/2;case po:case mo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case go:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case _o:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case xo:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case vo:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case yo:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case So:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case bo:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case wo:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case To:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case Ao:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case Ro:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case Co:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case Po:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case Lo:case Do:case Io:return Math.ceil(a/4)*Math.ceil(t/4)*16;case Uo:case No:return Math.ceil(a/4)*Math.ceil(t/4)*8;case Fo:case zo:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gd(a){switch(a){case Yn:case wh:return{byteLength:1,components:1};case Vs:case Th:case Xn:return{byteLength:2,components:1};case al:case rl:return{byteLength:2,components:4};case Oi:case sl:case Hn:return{byteLength:4,components:1};case Eh:case Ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:el}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=el);function Wh(){let a=null,t=!1,e=null,n=null;function s(i,r){e(i,r),n=a.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=a.requestAnimationFrame(s),t=!0)},stop:function(){a.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(i){e=i},setContext:function(i){a=i}}}function Hd(a){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=a.createBuffer();a.bindBuffer(l,f),a.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=a.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=a.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=a.HALF_FLOAT:d=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=a.SHORT;else if(c instanceof Uint32Array)d=a.UNSIGNED_INT;else if(c instanceof Int32Array)d=a.INT;else if(c instanceof Int8Array)d=a.BYTE;else if(c instanceof Uint8Array)d=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(a.bindBuffer(c,o),h.length===0)a.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const _=h[d];a.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function i(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(a.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:i,update:r}}var Vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wd=`#ifdef USE_ALPHAHASH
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
#endif`,Xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zd=`#ifdef USE_AOMAP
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
#endif`,jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$d=`#ifdef USE_BATCHING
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
#endif`,Jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ef=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nf=`#ifdef USE_IRIDESCENCE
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
#endif`,sf=`#ifdef USE_BUMPMAP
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ff=`#define PI 3.141592653589793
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
} // validated`,pf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mf=`vec3 transformedNormal = objectNormal;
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
#endif`,gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mf="gl_FragColor = linearToOutputTexel( gl_FragColor );",yf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sf=`#ifdef USE_ENVMAP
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
#endif`,bf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lf=`#ifdef USE_GRADIENTMAP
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
}`,Df=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,If=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nf=`uniform bool receiveShadow;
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
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,zf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Of=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gf=`PhysicalMaterial material;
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
#endif`,Hf=`struct PhysicalMaterial {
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
}`,Vf=`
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
#endif`,Wf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qf=`#if defined( USE_POINTS_UV )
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
#endif`,tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,lp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cp=`#ifndef FLAT_SHADED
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
#endif`,up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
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
#endif`,pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_p=`#ifdef OPAQUE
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rp=`float getShadowMask() {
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
}`,Cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Lp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Ip=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zp=`#ifdef USE_TRANSMISSION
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
#endif`,kp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;const Vp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wp=`uniform sampler2D t2D;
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`#include <common>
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
}`,jp=`#if DEPTH_PACKING == 3200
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
}`,$p=`#define DISTANCE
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
}`,Jp=`#define DISTANCE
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`uniform float scale;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 diffuse;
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
}`,a0=`#define LAMBERT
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
}`,r0=`#define LAMBERT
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
}`,o0=`#define MATCAP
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
}`,l0=`#define MATCAP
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
}`,c0=`#define NORMAL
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
}`,h0=`#define NORMAL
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
}`,u0=`#define PHONG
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
}`,d0=`#define PHONG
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
}`,f0=`#define STANDARD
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
}`,p0=`#define STANDARD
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
}`,m0=`#define TOON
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
}`,g0=`#define TOON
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
}`,_0=`uniform float size;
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
}`,x0=`uniform vec3 diffuse;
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
}`,v0=`#include <common>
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
}`,M0=`uniform vec3 color;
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
}`,y0=`uniform float rotation;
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
}`,S0=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Vd,alphahash_pars_fragment:Wd,alphamap_fragment:Xd,alphamap_pars_fragment:Yd,alphatest_fragment:qd,alphatest_pars_fragment:Kd,aomap_fragment:Zd,aomap_pars_fragment:jd,batching_pars_vertex:$d,batching_vertex:Jd,begin_vertex:Qd,beginnormal_vertex:tf,bsdfs:ef,iridescence_fragment:nf,bumpmap_pars_fragment:sf,clipping_planes_fragment:af,clipping_planes_pars_fragment:rf,clipping_planes_pars_vertex:of,clipping_planes_vertex:lf,color_fragment:cf,color_pars_fragment:hf,color_pars_vertex:uf,color_vertex:df,common:ff,cube_uv_reflection_fragment:pf,defaultnormal_vertex:mf,displacementmap_pars_vertex:gf,displacementmap_vertex:_f,emissivemap_fragment:xf,emissivemap_pars_fragment:vf,colorspace_fragment:Mf,colorspace_pars_fragment:yf,envmap_fragment:Sf,envmap_common_pars_fragment:bf,envmap_pars_fragment:wf,envmap_pars_vertex:Tf,envmap_physical_pars_fragment:Ff,envmap_vertex:Ef,fog_vertex:Af,fog_pars_vertex:Rf,fog_fragment:Cf,fog_pars_fragment:Pf,gradientmap_pars_fragment:Lf,lightmap_pars_fragment:Df,lights_lambert_fragment:If,lights_lambert_pars_fragment:Uf,lights_pars_begin:Nf,lights_toon_fragment:zf,lights_toon_pars_fragment:kf,lights_phong_fragment:Of,lights_phong_pars_fragment:Bf,lights_physical_fragment:Gf,lights_physical_pars_fragment:Hf,lights_fragment_begin:Vf,lights_fragment_maps:Wf,lights_fragment_end:Xf,logdepthbuf_fragment:Yf,logdepthbuf_pars_fragment:qf,logdepthbuf_pars_vertex:Kf,logdepthbuf_vertex:Zf,map_fragment:jf,map_pars_fragment:$f,map_particle_fragment:Jf,map_particle_pars_fragment:Qf,metalnessmap_fragment:tp,metalnessmap_pars_fragment:ep,morphinstance_vertex:np,morphcolor_vertex:ip,morphnormal_vertex:sp,morphtarget_pars_vertex:ap,morphtarget_vertex:rp,normal_fragment_begin:op,normal_fragment_maps:lp,normal_pars_fragment:cp,normal_pars_vertex:hp,normal_vertex:up,normalmap_pars_fragment:dp,clearcoat_normal_fragment_begin:fp,clearcoat_normal_fragment_maps:pp,clearcoat_pars_fragment:mp,iridescence_pars_fragment:gp,opaque_fragment:_p,packing:xp,premultiplied_alpha_fragment:vp,project_vertex:Mp,dithering_fragment:yp,dithering_pars_fragment:Sp,roughnessmap_fragment:bp,roughnessmap_pars_fragment:wp,shadowmap_pars_fragment:Tp,shadowmap_pars_vertex:Ep,shadowmap_vertex:Ap,shadowmask_pars_fragment:Rp,skinbase_vertex:Cp,skinning_pars_vertex:Pp,skinning_vertex:Lp,skinnormal_vertex:Dp,specularmap_fragment:Ip,specularmap_pars_fragment:Up,tonemapping_fragment:Np,tonemapping_pars_fragment:Fp,transmission_fragment:zp,transmission_pars_fragment:kp,uv_pars_fragment:Op,uv_pars_vertex:Bp,uv_vertex:Gp,worldpos_vertex:Hp,background_vert:Vp,background_frag:Wp,backgroundCube_vert:Xp,backgroundCube_frag:Yp,cube_vert:qp,cube_frag:Kp,depth_vert:Zp,depth_frag:jp,distanceRGBA_vert:$p,distanceRGBA_frag:Jp,equirect_vert:Qp,equirect_frag:t0,linedashed_vert:e0,linedashed_frag:n0,meshbasic_vert:i0,meshbasic_frag:s0,meshlambert_vert:a0,meshlambert_frag:r0,meshmatcap_vert:o0,meshmatcap_frag:l0,meshnormal_vert:c0,meshnormal_frag:h0,meshphong_vert:u0,meshphong_frag:d0,meshphysical_vert:f0,meshphysical_frag:p0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:_0,points_frag:x0,shadow_vert:v0,shadow_frag:M0,sprite_vert:y0,sprite_frag:S0},ut={common:{diffuse:{value:new J(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new J(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new J(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},On={basic:{uniforms:on([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:on([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new J(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:on([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:on([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:on([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new J(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:on([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:on([ut.points,ut.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:on([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:on([ut.common,ut.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:on([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:on([ut.sprite,ut.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:on([ut.common,ut.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:on([ut.lights,ut.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};On.physical={uniforms:on([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const Aa={r:0,b:0,g:0},wi=new Pn,b0=new ge;function w0(a,t,e,n,s,i,r){const o=new J(0);let l=i===!0?0:1,c,u,h=null,f=0,d=null;function g(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function _(x){let M=!1;const T=g(x);T===null?m(o,l):T&&T.isColor&&(m(T,1),M=!0);const E=a.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(a.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function p(x,M){const T=g(M);T&&(T.isCubeTexture||T.mapping===er)?(u===void 0&&(u=new ce(new Rn(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:vs(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),wi.copy(M.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(b0.makeRotationFromEuler(wi)),u.material.toneMapped=re.getTransfer(T.colorSpace)!==xe,(h!==T||f!==T.version||d!==a.toneMapping)&&(u.material.needsUpdate=!0,h=T,f=T.version,d=a.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ce(new Bi(2,2),new Fe({name:"BackgroundMaterial",uniforms:vs(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=re.getTransfer(T.colorSpace)!==xe,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||d!==a.toneMapping)&&(c.material.needsUpdate=!0,h=T,f=T.version,d=a.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,M){x.getRGB(Aa,zh(a)),n.buffers.color.setClear(Aa.r,Aa.g,Aa.b,M,r)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),l=M,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(o,l)},render:_,addToRenderList:p,dispose:v}}function T0(a,t){const e=a.getParameter(a.MAX_VERTEX_ATTRIBS),n={},s=f(null);let i=s,r=!1;function o(y,L,I,F,G){let W=!1;const Y=h(F,I,L);i!==Y&&(i=Y,c(i.object)),W=d(y,F,I,G),W&&g(y,F,I,G),G!==null&&t.update(G,a.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,M(y,L,I,F),G!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return a.createVertexArray()}function c(y){return a.bindVertexArray(y)}function u(y){return a.deleteVertexArray(y)}function h(y,L,I){const F=I.wireframe===!0;let G=n[y.id];G===void 0&&(G={},n[y.id]=G);let W=G[L.id];W===void 0&&(W={},G[L.id]=W);let Y=W[F];return Y===void 0&&(Y=f(l()),W[F]=Y),Y}function f(y){const L=[],I=[],F=[];for(let G=0;G<e;G++)L[G]=0,I[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:F,object:y,attributes:{},index:null}}function d(y,L,I,F){const G=i.attributes,W=L.attributes;let Y=0;const j=I.getAttributes();for(const X in j)if(j[X].location>=0){const mt=G[X];let Ut=W[X];if(Ut===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(Ut=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(Ut=y.instanceColor)),mt===void 0||mt.attribute!==Ut||Ut&&mt.data!==Ut.data)return!0;Y++}return i.attributesNum!==Y||i.index!==F}function g(y,L,I,F){const G={},W=L.attributes;let Y=0;const j=I.getAttributes();for(const X in j)if(j[X].location>=0){let mt=W[X];mt===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(mt=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(mt=y.instanceColor));const Ut={};Ut.attribute=mt,mt&&mt.data&&(Ut.data=mt.data),G[X]=Ut,Y++}i.attributes=G,i.attributesNum=Y,i.index=F}function _(){const y=i.newAttributes;for(let L=0,I=y.length;L<I;L++)y[L]=0}function p(y){m(y,0)}function m(y,L){const I=i.newAttributes,F=i.enabledAttributes,G=i.attributeDivisors;I[y]=1,F[y]===0&&(a.enableVertexAttribArray(y),F[y]=1),G[y]!==L&&(a.vertexAttribDivisor(y,L),G[y]=L)}function v(){const y=i.newAttributes,L=i.enabledAttributes;for(let I=0,F=L.length;I<F;I++)L[I]!==y[I]&&(a.disableVertexAttribArray(I),L[I]=0)}function x(y,L,I,F,G,W,Y){Y===!0?a.vertexAttribIPointer(y,L,I,G,W):a.vertexAttribPointer(y,L,I,F,G,W)}function M(y,L,I,F){_();const G=F.attributes,W=I.getAttributes(),Y=L.defaultAttributeValues;for(const j in W){const X=W[j];if(X.location>=0){let ct=G[j];if(ct===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor)),ct!==void 0){const mt=ct.normalized,Ut=ct.itemSize,Qt=t.get(ct);if(Qt===void 0)continue;const we=Qt.buffer,Re=Qt.type,fe=Qt.bytesPerElement,Q=Re===a.INT||Re===a.UNSIGNED_INT||ct.gpuType===sl;if(ct.isInterleavedBufferAttribute){const it=ct.data,yt=it.stride,Xt=ct.offset;if(it.isInstancedInterleavedBuffer){for(let It=0;It<X.locationSize;It++)m(X.location+It,it.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let It=0;It<X.locationSize;It++)p(X.location+It);a.bindBuffer(a.ARRAY_BUFFER,we);for(let It=0;It<X.locationSize;It++)x(X.location+It,Ut/X.locationSize,Re,mt,yt*fe,(Xt+Ut/X.locationSize*It)*fe,Q)}else{if(ct.isInstancedBufferAttribute){for(let it=0;it<X.locationSize;it++)m(X.location+it,ct.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let it=0;it<X.locationSize;it++)p(X.location+it);a.bindBuffer(a.ARRAY_BUFFER,we);for(let it=0;it<X.locationSize;it++)x(X.location+it,Ut/X.locationSize,Re,mt,Ut*fe,Ut/X.locationSize*it*fe,Q)}}else if(Y!==void 0){const mt=Y[j];if(mt!==void 0)switch(mt.length){case 2:a.vertexAttrib2fv(X.location,mt);break;case 3:a.vertexAttrib3fv(X.location,mt);break;case 4:a.vertexAttrib4fv(X.location,mt);break;default:a.vertexAttrib1fv(X.location,mt)}}}}v()}function T(){C();for(const y in n){const L=n[y];for(const I in L){const F=L[I];for(const G in F)u(F[G].object),delete F[G];delete L[I]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;const L=n[y.id];for(const I in L){const F=L[I];for(const G in F)u(F[G].object),delete F[G];delete L[I]}delete n[y.id]}function A(y){for(const L in n){const I=n[L];if(I[y.id]===void 0)continue;const F=I[y.id];for(const G in F)u(F[G].object),delete F[G];delete I[y.id]}}function C(){b(),r=!0,i!==s&&(i=s,c(i.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function E0(a,t,e){let n;function s(c){n=c}function i(c,u){a.drawArrays(n,c,u),e.update(u,n,1)}function r(c,u,h){h!==0&&(a.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function l(c,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)r(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=i,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function A0(a,t,e,n){let s;function i(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=a.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(A){return!(A!==zn&&n.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const C=A===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Yn&&n.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Hn&&!C)}function l(A){if(A==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=a.getParameter(a.MAX_TEXTURE_SIZE),p=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),m=a.getParameter(a.MAX_VERTEX_ATTRIBS),v=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),x=a.getParameter(a.MAX_VARYING_VECTORS),M=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:T,maxSamples:E}}function R0(a){const t=this;let e=null,n=0,s=!1,i=!1;const r=new Ai,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){i=!0,u(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,m=a.get(h);if(!s||g===null||g.length===0||i&&!p)i?u(null):c();else{const v=i?0:n,x=v*4;let M=m.clippingState||null;l.value=M,M=u(g,f,x,d);for(let T=0;T!==x;++T)M[T]=e[T];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,g){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const m=d+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,M=d;x!==_;++x,M+=4)r.copy(h[x]).applyMatrix4(v,o),r.normal.toArray(p,M),p[M+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function C0(a){let t=new WeakMap;function e(r,o){return o===ao?r.mapping=gs:o===ro&&(r.mapping=_s),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===ao||o===ro)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new yd(l.height);return c.fromEquirectangularTexture(a,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function i(){t=new WeakMap}return{get:n,dispose:i}}const us=4,Sc=[.125,.215,.35,.446,.526,.582],Pi=20,Or=new yl,bc=new J;let Br=null,Gr=0,Hr=0,Vr=!1;const Ri=(1+Math.sqrt(5))/2,os=1/Ri,wc=[new R(-Ri,os,0),new R(Ri,os,0),new R(-os,0,Ri),new R(os,0,Ri),new R(0,Ri,-os),new R(0,Ri,os),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],P0=new R;class Tc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,i={}){const{size:r=256,position:o=P0}=i;Br=this._renderer.getRenderTarget(),Gr=this._renderer.getActiveCubeFace(),Hr=this._renderer.getActiveMipmapLevel(),Vr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ac(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Br,Gr,Hr),this._renderer.xr.enabled=Vr,t.scissorTest=!1,Ra(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Br=this._renderer.getRenderTarget(),Gr=this._renderer.getActiveCubeFace(),Hr=this._renderer.getActiveMipmapLevel(),Vr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:Xn,format:zn,colorSpace:xs,depthBuffer:!1},s=Ec(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ec(t,e,n);const{_lodMax:i}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=L0(i)),this._blurMaterial=D0(i,t,e)}return s}_compileMaterial(t){const e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,Or)}_sceneToCubeUV(t,e,n,s,i){const l=new yn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(bc),h.toneMapping=fi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const _=new zi({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),p=new ce(new Rn,_);let m=!1;const v=t.background;v?v.isColor&&(_.color.copy(v),t.background=null,m=!0):(_.color.copy(bc),m=!0);for(let x=0;x<6;x++){const M=x%3;M===0?(l.up.set(0,c[x],0),l.position.set(i.x,i.y,i.z),l.lookAt(i.x+u[x],i.y,i.z)):M===1?(l.up.set(0,0,c[x]),l.position.set(i.x,i.y,i.z),l.lookAt(i.x,i.y+u[x],i.z)):(l.up.set(0,c[x],0),l.position.set(i.x,i.y,i.z),l.lookAt(i.x,i.y,i.z+u[x]));const T=this._cubeSize;Ra(s,M*T,x>2?T:0,T,T),h.setRenderTarget(s),m&&h.render(p,l),h.render(t,l)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===gs||t.mapping===_s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ac());const i=s?this._cubemapMaterial:this._equirectMaterial,r=new ce(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=t;const l=this._cubeSize;Ra(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Or)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let i=1;i<s;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=wc[(s-i-1)%wc.length];this._blur(t,i-1,i,r,o)}e.autoClear=n}_blur(t,e,n,s,i){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",i),this._halfBlur(r,t,n,n,s,"longitudinal",i)}_halfBlur(t,e,n,s,i,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new ce(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(i)?Math.PI/(2*d):2*Math.PI/(2*Pi-1),_=i/g,p=isFinite(i)?1+Math.floor(u*_):Pi;p>Pi&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Pi}`);const m=[];let v=0;for(let A=0;A<Pi;++A){const C=A/_,b=Math.exp(-C*C/2);m.push(b),A===0?v+=b:A<p&&(v+=2*b)}for(let A=0;A<m.length;A++)m[A]=m[A]/v;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const M=this._sizeLods[s],T=3*M*(s>x-us?s-x+us:0),E=4*(this._cubeSize-M);Ra(e,T,E,3*M,2*M),l.setRenderTarget(e),l.render(h,Or)}}function L0(a){const t=[],e=[],n=[];let s=a;const i=a-us+1+Sc.length;for(let r=0;r<i;r++){const o=Math.pow(2,s);e.push(o);let l=1/o;r>a-us?l=Sc[r-a+us-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,_=3,p=2,m=1,v=new Float32Array(_*g*d),x=new Float32Array(p*g*d),M=new Float32Array(m*g*d);for(let E=0;E<d;E++){const A=E%3*2/3-1,C=E>2?0:-1,b=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];v.set(b,_*g*E),x.set(f,p*g*E);const y=[E,E,E,E,E,E];M.set(y,m*g*E)}const T=new Be;T.setAttribute("position",new Ne(v,_)),T.setAttribute("uv",new Ne(x,p)),T.setAttribute("faceIndex",new Ne(M,m)),t.push(T),s>us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ec(a,t,e){const n=new Cn(a,t,e);return n.texture.mapping=er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ra(a,t,e,n,s){a.viewport.set(t,e,n,s),a.scissor.set(t,e,n,s)}function D0(a,t,e){const n=new Float32Array(Pi),s=new R(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Ac(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Rc(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Sl(){return`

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
	`}function I0(a){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ao||l===ro,u=l===gs||l===_s;if(c||u){let h=t.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Tc(a)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const d=o.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Tc(a)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",i),h.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function i(o){const l=o.target;l.removeEventListener("dispose",i);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function U0(a){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=a.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function N0(a,t,e,n){const s={},i=new WeakMap;function r(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete s[f.id];const d=i.get(f);d&&(t.remove(d),i.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const d in f)t.update(f[d],a.ARRAY_BUFFER)}function c(h){const f=[],d=h.index,g=h.attributes.position;let _=0;if(d!==null){const v=d.array;_=d.version;for(let x=0,M=v.length;x<M;x+=3){const T=v[x+0],E=v[x+1],A=v[x+2];f.push(T,E,E,A,A,T)}}else if(g!==void 0){const v=g.array;_=g.version;for(let x=0,M=v.length/3-1;x<M;x+=3){const T=x+0,E=x+1,A=x+2;f.push(T,E,E,A,A,T)}}else return;const p=new(Dh(f)?Fh:Nh)(f,1);p.version=_;const m=i.get(h);m&&t.remove(m),i.set(h,p)}function u(h){const f=i.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return i.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function F0(a,t,e){let n;function s(f){n=f}let i,r;function o(f){i=f.type,r=f.bytesPerElement}function l(f,d){a.drawElements(n,d,i,f*r),e.update(d,n,1)}function c(f,d,g){g!==0&&(a.drawElementsInstanced(n,d,i,f*r,g),e.update(d,n,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,i,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function h(f,d,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/r,d[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,i,f,0,_,0,g);let m=0;for(let v=0;v<g;v++)m+=d[v]*_[v];e.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function z0(a){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(i,r,o){switch(e.calls++,r){case a.TRIANGLES:e.triangles+=o*(i/3);break;case a.LINES:e.lines+=o*(i/2);break;case a.LINE_STRIP:e.lines+=o*(i-1);break;case a.LINE_LOOP:e.lines+=o*i;break;case a.POINTS:e.points+=o*i;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function k0(a,t,e){const n=new WeakMap,s=new Se;function i(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let y=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),p===!0&&(M=3);let T=o.attributes.position.count*M,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const A=new Float32Array(T*E*4*h),C=new Ih(A,T,E,h);C.type=Hn,C.needsUpdate=!0;const b=M*4;for(let L=0;L<h;L++){const I=m[L],F=v[L],G=x[L],W=T*E*4*L;for(let Y=0;Y<I.count;Y++){const j=Y*b;g===!0&&(s.fromBufferAttribute(I,Y),A[W+j+0]=s.x,A[W+j+1]=s.y,A[W+j+2]=s.z,A[W+j+3]=0),_===!0&&(s.fromBufferAttribute(F,Y),A[W+j+4]=s.x,A[W+j+5]=s.y,A[W+j+6]=s.z,A[W+j+7]=0),p===!0&&(s.fromBufferAttribute(G,Y),A[W+j+8]=s.x,A[W+j+9]=s.y,A[W+j+10]=s.z,A[W+j+11]=G.itemSize===4?s.w:1)}}f={count:h,texture:C,size:new Lt(T,E)},n.set(o,f),o.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(a,"morphTargetBaseInfluence",_),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(a,"morphTargetsTextureSize",f.size)}return{update:i}}function O0(a,t,e,n){let s=new WeakMap;function i(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,a.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function r(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:i,dispose:r}}const Xh=new nn,Cc=new Gh(1,1),Yh=new Ih,qh=new ad,Kh=new Oh,Pc=[],Lc=[],Dc=new Float32Array(16),Ic=new Float32Array(9),Uc=new Float32Array(4);function Ts(a,t,e){const n=a[0];if(n<=0||n>0)return a;const s=t*e;let i=Pc[s];if(i===void 0&&(i=new Float32Array(s),Pc[s]=i),t!==0){n.toArray(i,0);for(let r=1,o=0;r!==t;++r)o+=e,a[r].toArray(i,o)}return i}function Ye(a,t){if(a.length!==t.length)return!1;for(let e=0,n=a.length;e<n;e++)if(a[e]!==t[e])return!1;return!0}function qe(a,t){for(let e=0,n=t.length;e<n;e++)a[e]=t[e]}function ir(a,t){let e=Lc[t];e===void 0&&(e=new Int32Array(t),Lc[t]=e);for(let n=0;n!==t;++n)e[n]=a.allocateTextureUnit();return e}function B0(a,t){const e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function G0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;a.uniform2fv(this.addr,t),qe(e,t)}}function H0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;a.uniform3fv(this.addr,t),qe(e,t)}}function V0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;a.uniform4fv(this.addr,t),qe(e,t)}}function W0(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,n))return;Uc.set(n),a.uniformMatrix2fv(this.addr,!1,Uc),qe(e,n)}}function X0(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,n))return;Ic.set(n),a.uniformMatrix3fv(this.addr,!1,Ic),qe(e,n)}}function Y0(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,n))return;Dc.set(n),a.uniformMatrix4fv(this.addr,!1,Dc),qe(e,n)}}function q0(a,t){const e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function K0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;a.uniform2iv(this.addr,t),qe(e,t)}}function Z0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;a.uniform3iv(this.addr,t),qe(e,t)}}function j0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;a.uniform4iv(this.addr,t),qe(e,t)}}function $0(a,t){const e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function J0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;a.uniform2uiv(this.addr,t),qe(e,t)}}function Q0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;a.uniform3uiv(this.addr,t),qe(e,t)}}function tm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;a.uniform4uiv(this.addr,t),qe(e,t)}}function em(a,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(a.uniform1i(this.addr,s),n[0]=s);let i;this.type===a.SAMPLER_2D_SHADOW?(Cc.compareFunction=Lh,i=Cc):i=Xh,e.setTexture2D(t||i,s)}function nm(a,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(a.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qh,s)}function im(a,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(a.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Kh,s)}function sm(a,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(a.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yh,s)}function am(a){switch(a){case 5126:return B0;case 35664:return G0;case 35665:return H0;case 35666:return V0;case 35674:return W0;case 35675:return X0;case 35676:return Y0;case 5124:case 35670:return q0;case 35667:case 35671:return K0;case 35668:case 35672:return Z0;case 35669:case 35673:return j0;case 5125:return $0;case 36294:return J0;case 36295:return Q0;case 36296:return tm;case 35678:case 36198:case 36298:case 36306:case 35682:return em;case 35679:case 36299:case 36307:return nm;case 35680:case 36300:case 36308:case 36293:return im;case 36289:case 36303:case 36311:case 36292:return sm}}function rm(a,t){a.uniform1fv(this.addr,t)}function om(a,t){const e=Ts(t,this.size,2);a.uniform2fv(this.addr,e)}function lm(a,t){const e=Ts(t,this.size,3);a.uniform3fv(this.addr,e)}function cm(a,t){const e=Ts(t,this.size,4);a.uniform4fv(this.addr,e)}function hm(a,t){const e=Ts(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function um(a,t){const e=Ts(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function dm(a,t){const e=Ts(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function fm(a,t){a.uniform1iv(this.addr,t)}function pm(a,t){a.uniform2iv(this.addr,t)}function mm(a,t){a.uniform3iv(this.addr,t)}function gm(a,t){a.uniform4iv(this.addr,t)}function _m(a,t){a.uniform1uiv(this.addr,t)}function xm(a,t){a.uniform2uiv(this.addr,t)}function vm(a,t){a.uniform3uiv(this.addr,t)}function Mm(a,t){a.uniform4uiv(this.addr,t)}function ym(a,t,e){const n=this.cache,s=t.length,i=ir(e,s);Ye(n,i)||(a.uniform1iv(this.addr,i),qe(n,i));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Xh,i[r])}function Sm(a,t,e){const n=this.cache,s=t.length,i=ir(e,s);Ye(n,i)||(a.uniform1iv(this.addr,i),qe(n,i));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||qh,i[r])}function bm(a,t,e){const n=this.cache,s=t.length,i=ir(e,s);Ye(n,i)||(a.uniform1iv(this.addr,i),qe(n,i));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Kh,i[r])}function wm(a,t,e){const n=this.cache,s=t.length,i=ir(e,s);Ye(n,i)||(a.uniform1iv(this.addr,i),qe(n,i));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Yh,i[r])}function Tm(a){switch(a){case 5126:return rm;case 35664:return om;case 35665:return lm;case 35666:return cm;case 35674:return hm;case 35675:return um;case 35676:return dm;case 5124:case 35670:return fm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return gm;case 5125:return _m;case 36294:return xm;case 36295:return vm;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return ym;case 35679:case 36299:case 36307:return Sm;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return wm}}class Em{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=am(e.type)}}class Am{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tm(e.type)}}class Rm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let i=0,r=s.length;i!==r;++i){const o=s[i];o.setValue(t,e[o.id],n)}}}const Wr=/(\w+)(\])?(\[|\.)?/g;function Nc(a,t){a.seq.push(t),a.map[t.id]=t}function Cm(a,t,e){const n=a.name,s=n.length;for(Wr.lastIndex=0;;){const i=Wr.exec(n),r=Wr.lastIndex;let o=i[1];const l=i[2]==="]",c=i[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Nc(e,c===void 0?new Em(o,a,t):new Am(o,a,t));break}else{let h=e.map[o];h===void 0&&(h=new Rm(o),Nc(e,h)),e=h}}}class Ga{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const i=t.getActiveUniform(e,s),r=t.getUniformLocation(e,i.name);Cm(i,r,this)}}setValue(t,e,n,s){const i=this.map[e];i!==void 0&&i.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let i=0,r=e.length;i!==r;++i){const o=e[i],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,i=t.length;s!==i;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Fc(a,t,e){const n=a.createShader(t);return a.shaderSource(n,e),a.compileShader(n),n}const Pm=37297;let Lm=0;function Dm(a,t){const e=a.split(`
`),n=[],s=Math.max(t-6,0),i=Math.min(t+6,e.length);for(let r=s;r<i;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const zc=new jt;function Im(a){re._getMatrix(zc,re.workingColorSpace,a);const t=`mat3( ${zc.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(a)){case Xa:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function kc(a,t,e){const n=a.getShaderParameter(t,a.COMPILE_STATUS),i=(a.getShaderInfoLog(t)||"").trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Dm(a.getShaderSource(t),o)}else return i}function Um(a,t){const e=Im(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Nm(a,t){let e;switch(t){case _h:e="Linear";break;case xh:e="Reinhard";break;case vh:e="Cineon";break;case il:e="ACESFilmic";break;case yh:e="AgX";break;case Sh:e="Neutral";break;case Mh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ca=new R;function Fm(){re.getLuminanceCoefficients(Ca);const a=Ca.x.toFixed(4),t=Ca.y.toFixed(4),e=Ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zm(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function km(a){const t=[];for(const e in a){const n=a[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Om(a,t){const e={},n=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const i=a.getActiveAttrib(t,s),r=i.name;let o=1;i.type===a.FLOAT_MAT2&&(o=2),i.type===a.FLOAT_MAT3&&(o=3),i.type===a.FLOAT_MAT4&&(o=4),e[r]={type:i.type,location:a.getAttribLocation(t,r),locationSize:o}}return e}function Hs(a){return a!==""}function Oc(a,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bc(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Bm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ko(a){return a.replace(Bm,Hm)}const Gm=new Map;function Hm(a,t){let e=Jt[t];if(e===void 0){const n=Gm.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ko(e)}const Vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gc(a){return a.replace(Vm,Wm)}function Wm(a,t,e,n){let s="";for(let i=parseInt(t);i<parseInt(e);i++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return s}function Hc(a){let t=`precision ${a.precision} float;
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
#define LOW_PRECISION`),t}function Xm(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===mh?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===gh?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ym(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case gs:case _s:t="ENVMAP_TYPE_CUBE";break;case er:t="ENVMAP_TYPE_CUBE_UV";break}return t}function qm(a){let t="ENVMAP_MODE_REFLECTION";return a.envMap&&a.envMapMode===_s&&(t="ENVMAP_MODE_REFRACTION"),t}function Km(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case nl:t="ENVMAP_BLENDING_MULTIPLY";break;case ku:t="ENVMAP_BLENDING_MIX";break;case Ou:t="ENVMAP_BLENDING_ADD";break}return t}function Zm(a){const t=a.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function jm(a,t,e,n){const s=a.getContext(),i=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Xm(e),c=Ym(e),u=qm(e),h=Km(e),f=Zm(e),d=zm(e),g=km(i),_=s.createProgram();let p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hs).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hs).join(`
`),m.length>0&&(m+=`
`)):(p=[Hc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),m=[Hc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==fi?Nm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Um("linearToOutputTexel",e.outputColorSpace),Fm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hs).join(`
`)),r=Ko(r),r=Oc(r,e),r=Bc(r,e),o=Ko(o),o=Oc(o,e),o=Bc(o,e),r=Gc(r),o=Gc(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=v+p+r,M=v+m+o,T=Fc(s,s.VERTEX_SHADER,x),E=Fc(s,s.FRAGMENT_SHADER,M);s.attachShader(_,T),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(L){if(a.debug.checkShaderErrors){const I=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(T)||"",G=s.getShaderInfoLog(E)||"",W=I.trim(),Y=F.trim(),j=G.trim();let X=!0,ct=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(s,_,T,E);else{const mt=kc(s,T,"vertex"),Ut=kc(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+W+`
`+mt+`
`+Ut)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(Y===""||j==="")&&(ct=!1);ct&&(L.diagnostics={runnable:X,programLog:W,vertexShader:{log:Y,prefix:p},fragmentShader:{log:j,prefix:m}})}s.deleteShader(T),s.deleteShader(E),C=new Ga(s,_),b=Om(s,_)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,Pm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=E,this}let $m=0;class Jm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),i=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Qm(t),e.set(t,n)),n}}class Qm{constructor(t){this.id=$m++,this.code=t,this.usedTimes=0}}function tg(a,t,e,n,s,i,r){const o=new pl,l=new Jm,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,y,L,I,F){const G=I.fog,W=F.geometry,Y=b.isMeshStandardMaterial?I.environment:null,j=(b.isMeshStandardMaterial?e:t).get(b.envMap||Y),X=j&&j.mapping===er?j.image.height:null,ct=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const mt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ut=mt!==void 0?mt.length:0;let Qt=0;W.morphAttributes.position!==void 0&&(Qt=1),W.morphAttributes.normal!==void 0&&(Qt=2),W.morphAttributes.color!==void 0&&(Qt=3);let we,Re,fe,Q;if(ct){const pe=On[ct];we=pe.vertexShader,Re=pe.fragmentShader}else we=b.vertexShader,Re=b.fragmentShader,l.update(b),fe=l.getVertexShaderID(b),Q=l.getFragmentShaderID(b);const it=a.getRenderTarget(),yt=a.state.buffers.depth.getReversed(),Xt=F.isInstancedMesh===!0,It=F.isBatchedMesh===!0,ae=!!b.map,je=!!b.matcap,D=!!j,Ce=!!b.aoMap,Kt=!!b.lightMap,Ht=!!b.bumpMap,Tt=!!b.normalMap,Pe=!!b.displacementMap,Et=!!b.emissiveMap,$t=!!b.metalnessMap,Ke=!!b.roughnessMap,ze=b.anisotropy>0,P=b.clearcoat>0,S=b.dispersion>0,k=b.iridescence>0,$=b.sheen>0,nt=b.transmission>0,K=ze&&!!b.anisotropyMap,Dt=P&&!!b.clearcoatMap,lt=P&&!!b.clearcoatNormalMap,At=P&&!!b.clearcoatRoughnessMap,Rt=k&&!!b.iridescenceMap,rt=k&&!!b.iridescenceThicknessMap,pt=$&&!!b.sheenColorMap,Gt=$&&!!b.sheenRoughnessMap,Ct=!!b.specularMap,dt=!!b.specularColorMap,Zt=!!b.specularIntensityMap,U=nt&&!!b.transmissionMap,ot=nt&&!!b.thicknessMap,ht=!!b.gradientMap,Mt=!!b.alphaMap,st=b.alphaTest>0,tt=!!b.alphaHash,bt=!!b.extensions;let qt=fi;b.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(qt=a.toneMapping);const Te={shaderID:ct,shaderType:b.type,shaderName:b.name,vertexShader:we,fragmentShader:Re,defines:b.defines,customVertexShaderID:fe,customFragmentShaderID:Q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:It,batchingColor:It&&F._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&F.instanceColor!==null,instancingMorph:Xt&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:it===null?a.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:xs,alphaToCoverage:!!b.alphaToCoverage,map:ae,matcap:je,envMap:D,envMapMode:D&&j.mapping,envMapCubeUVHeight:X,aoMap:Ce,lightMap:Kt,bumpMap:Ht,normalMap:Tt,displacementMap:f&&Pe,emissiveMap:Et,normalMapObjectSpace:Tt&&b.normalMapType===Vu,normalMapTangentSpace:Tt&&b.normalMapType===ul,metalnessMap:$t,roughnessMap:Ke,anisotropy:ze,anisotropyMap:K,clearcoat:P,clearcoatMap:Dt,clearcoatNormalMap:lt,clearcoatRoughnessMap:At,dispersion:S,iridescence:k,iridescenceMap:Rt,iridescenceThicknessMap:rt,sheen:$,sheenColorMap:pt,sheenRoughnessMap:Gt,specularMap:Ct,specularColorMap:dt,specularIntensityMap:Zt,transmission:nt,transmissionMap:U,thicknessMap:ot,gradientMap:ht,opaque:b.transparent===!1&&b.blending===Fi&&b.alphaToCoverage===!1,alphaMap:Mt,alphaTest:st,alphaHash:tt,combine:b.combine,mapUv:ae&&_(b.map.channel),aoMapUv:Ce&&_(b.aoMap.channel),lightMapUv:Kt&&_(b.lightMap.channel),bumpMapUv:Ht&&_(b.bumpMap.channel),normalMapUv:Tt&&_(b.normalMap.channel),displacementMapUv:Pe&&_(b.displacementMap.channel),emissiveMapUv:Et&&_(b.emissiveMap.channel),metalnessMapUv:$t&&_(b.metalnessMap.channel),roughnessMapUv:Ke&&_(b.roughnessMap.channel),anisotropyMapUv:K&&_(b.anisotropyMap.channel),clearcoatMapUv:Dt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:lt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&_(b.sheenRoughnessMap.channel),specularMapUv:Ct&&_(b.specularMap.channel),specularColorMapUv:dt&&_(b.specularColorMap.channel),specularIntensityMapUv:Zt&&_(b.specularIntensityMap.channel),transmissionMapUv:U&&_(b.transmissionMap.channel),thicknessMapUv:ot&&_(b.thicknessMap.channel),alphaMapUv:Mt&&_(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Tt||ze),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!W.attributes.uv&&(ae||Mt),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:yt,skinning:F.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:Qt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:a.shadowMap.enabled&&L.length>0,shadowMapType:a.shadowMap.type,toneMapping:qt,decodeVideoTexture:ae&&b.map.isVideoTexture===!0&&re.getTransfer(b.map.colorSpace)===xe,decodeVideoTextureEmissive:Et&&b.emissiveMap.isVideoTexture===!0&&re.getTransfer(b.emissiveMap.colorSpace)===xe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Xe,flipSided:b.side===cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:bt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&b.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function m(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)y.push(L),y.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(v(y,b),x(y,b),y.push(a.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function v(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function x(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function M(b){const y=g[b.type];let L;if(y){const I=On[y];L=Ks.clone(I.uniforms)}else L=b.uniforms;return L}function T(b,y){let L;for(let I=0,F=u.length;I<F;I++){const G=u[I];if(G.cacheKey===y){L=G,++L.usedTimes;break}}return L===void 0&&(L=new jm(a,y,b,i),u.push(L)),L}function E(b){if(--b.usedTimes===0){const y=u.indexOf(b);u[y]=u[u.length-1],u.pop(),b.destroy()}}function A(b){l.remove(b)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:M,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:C}}function eg(){let a=new WeakMap;function t(r){return a.has(r)}function e(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function n(r){a.delete(r)}function s(r,o,l){a.get(r)[o]=l}function i(){a=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:i}}function ng(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function Vc(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function Wc(){const a=[];let t=0;const e=[],n=[],s=[];function i(){t=0,e.length=0,n.length=0,s.length=0}function r(h,f,d,g,_,p){let m=a[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:_,group:p},a[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=_,m.group=p),t++,m}function o(h,f,d,g,_,p){const m=r(h,f,d,g,_,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(h,f,d,g,_,p){const m=r(h,f,d,g,_,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(h,f){e.length>1&&e.sort(h||ng),n.length>1&&n.sort(f||Vc),s.length>1&&s.sort(f||Vc)}function u(){for(let h=t,f=a.length;h<f;h++){const d=a[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:i,push:o,unshift:l,finish:u,sort:c}}function ig(){let a=new WeakMap;function t(n,s){const i=a.get(n);let r;return i===void 0?(r=new Wc,a.set(n,[r])):s>=i.length?(r=new Wc,i.push(r)):r=i[s],r}function e(){a=new WeakMap}return{get:t,dispose:e}}function sg(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new J};break;case"SpotLight":e={position:new R,direction:new R,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new J,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new J,groundColor:new J};break;case"RectAreaLight":e={color:new J,position:new R,halfWidth:new R,halfHeight:new R};break}return a[t.id]=e,e}}}function ag(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}let rg=0;function og(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function lg(a){const t=new sg,e=ag(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const s=new R,i=new ge,r=new ge;function o(c){let u=0,h=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,_=0,p=0,m=0,v=0,x=0,M=0,T=0,E=0,A=0;c.sort(og);for(let b=0,y=c.length;b<y;b++){const L=c[b],I=L.color,F=L.intensity,G=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=I.r*F,h+=I.g*F,f+=I.b*F;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(L.sh.coefficients[Y],F);A++}else if(L.isDirectionalLight){const Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const j=L.shadow,X=e.get(L);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=L.shadow.matrix,v++}n.directional[d]=Y,d++}else if(L.isSpotLight){const Y=t.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(I).multiplyScalar(F),Y.distance=G,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[_]=Y;const j=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,j.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[_]=j.matrix,L.castShadow){const X=e.get(L);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=W,M++}_++}else if(L.isRectAreaLight){const Y=t.get(L);Y.color.copy(I).multiplyScalar(F),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[p]=Y,p++}else if(L.isPointLight){const Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){const j=L.shadow,X=e.get(L);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,X.shadowCameraNear=j.camera.near,X.shadowCameraFar=j.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=L.shadow.matrix,x++}n.point[g]=Y,g++}else if(L.isHemisphereLight){const Y=t.get(L);Y.skyColor.copy(L.color).multiplyScalar(F),Y.groundColor.copy(L.groundColor).multiplyScalar(F),n.hemi[m]=Y,m++}}p>0&&(a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==v||C.numPointShadows!==x||C.numSpotShadows!==M||C.numSpotMaps!==T||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=M+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,C.directionalLength=d,C.pointLength=g,C.spotLength=_,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=v,C.numPointShadows=x,C.numSpotShadows=M,C.numSpotMaps=T,C.numLightProbes=A,n.version=rg++)}function l(c,u){let h=0,f=0,d=0,g=0,_=0;const p=u.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){const x=c[m];if(x.isDirectionalLight){const M=n.directional[h];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),h++}else if(x.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),d++}else if(x.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),r.identity(),i.copy(x.matrixWorld),i.premultiply(p),r.extractRotation(i),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),g++}else if(x.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:n}}function Xc(a){const t=new lg(a),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function i(u){e.push(u)}function r(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:i,pushShadow:r}}function cg(a){let t=new WeakMap;function e(s,i=0){const r=t.get(s);let o;return r===void 0?(o=new Xc(a),t.set(s,[o])):i>=r.length?(o=new Xc(a),r.push(o)):o=r[i],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ug=`uniform sampler2D shadow_pass;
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
}`;function dg(a,t,e){let n=new gl;const s=new Lt,i=new Lt,r=new Se,o=new Id({depthPacking:Hu}),l=new Ud,c={},u=e.maxTextureSize,h={[mi]:cn,[cn]:mi,[Xe]:Xe},f=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:hg,fragmentShader:ug}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Be;g.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ce(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mh;let m=this.type;this.render=function(E,A,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;const b=a.getRenderTarget(),y=a.getActiveCubeFace(),L=a.getActiveMipmapLevel(),I=a.state;I.setBlending(ii),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const F=m!==Qn&&this.type===Qn,G=m===Qn&&this.type!==Qn;for(let W=0,Y=E.length;W<Y;W++){const j=E[W],X=j.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const ct=X.getFrameExtents();if(s.multiply(ct),i.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(i.x=Math.floor(u/ct.x),s.x=i.x*ct.x,X.mapSize.x=i.x),s.y>u&&(i.y=Math.floor(u/ct.y),s.y=i.y*ct.y,X.mapSize.y=i.y)),X.map===null||F===!0||G===!0){const Ut=this.type!==Qn?{minFilter:hn,magFilter:hn}:{};X.map!==null&&X.map.dispose(),X.map=new Cn(s.x,s.y,Ut),X.map.texture.name=j.name+".shadowMap",X.camera.updateProjectionMatrix()}a.setRenderTarget(X.map),a.clear();const mt=X.getViewportCount();for(let Ut=0;Ut<mt;Ut++){const Qt=X.getViewport(Ut);r.set(i.x*Qt.x,i.y*Qt.y,i.x*Qt.z,i.y*Qt.w),I.viewport(r),X.updateMatrices(j,Ut),n=X.getFrustum(),M(A,C,X.camera,j,this.type)}X.isPointLightShadow!==!0&&this.type===Qn&&v(X,C),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,a.setRenderTarget(b,y,L)};function v(E,A){const C=t.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Cn(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,a.setRenderTarget(E.mapPass),a.clear(),a.renderBufferDirect(A,null,C,f,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,a.setRenderTarget(E.map),a.clear(),a.renderBufferDirect(A,null,C,d,_,null)}function x(E,A,C,b){let y=null;const L=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)y=L;else if(y=C.isPointLight===!0?l:o,a.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const I=y.uuid,F=A.uuid;let G=c[I];G===void 0&&(G={},c[I]=G);let W=G[F];W===void 0&&(W=y.clone(),G[F]=W,A.addEventListener("dispose",T)),y=W}if(y.visible=A.visible,y.wireframe=A.wireframe,b===Qn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:h[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const I=a.properties.get(y);I.light=C}return y}function M(E,A,C,b,y){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Qn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const F=t.update(E),G=E.material;if(Array.isArray(G)){const W=F.groups;for(let Y=0,j=W.length;Y<j;Y++){const X=W[Y],ct=G[X.materialIndex];if(ct&&ct.visible){const mt=x(E,ct,b,y);E.onBeforeShadow(a,E,A,C,F,mt,X),a.renderBufferDirect(C,null,F,mt,E,X),E.onAfterShadow(a,E,A,C,F,mt,X)}}}else if(G.visible){const W=x(E,G,b,y);E.onBeforeShadow(a,E,A,C,F,W,null),a.renderBufferDirect(C,null,F,W,E,null),E.onAfterShadow(a,E,A,C,F,W,null)}}const I=E.children;for(let F=0,G=I.length;F<G;F++)M(I[F],A,C,b,y)}function T(E){E.target.removeEventListener("dispose",T);for(const C in c){const b=c[C],y=E.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const fg={[Jr]:Qr,[to]:io,[eo]:so,[ms]:no,[Qr]:Jr,[io]:to,[so]:eo,[no]:ms};function pg(a,t){function e(){let U=!1;const ot=new Se;let ht=null;const Mt=new Se(0,0,0,0);return{setMask:function(st){ht!==st&&!U&&(a.colorMask(st,st,st,st),ht=st)},setLocked:function(st){U=st},setClear:function(st,tt,bt,qt,Te){Te===!0&&(st*=qt,tt*=qt,bt*=qt),ot.set(st,tt,bt,qt),Mt.equals(ot)===!1&&(a.clearColor(st,tt,bt,qt),Mt.copy(ot))},reset:function(){U=!1,ht=null,Mt.set(-1,0,0,0)}}}function n(){let U=!1,ot=!1,ht=null,Mt=null,st=null;return{setReversed:function(tt){if(ot!==tt){const bt=t.get("EXT_clip_control");tt?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),ot=tt;const qt=st;st=null,this.setClear(qt)}},getReversed:function(){return ot},setTest:function(tt){tt?it(a.DEPTH_TEST):yt(a.DEPTH_TEST)},setMask:function(tt){ht!==tt&&!U&&(a.depthMask(tt),ht=tt)},setFunc:function(tt){if(ot&&(tt=fg[tt]),Mt!==tt){switch(tt){case Jr:a.depthFunc(a.NEVER);break;case Qr:a.depthFunc(a.ALWAYS);break;case to:a.depthFunc(a.LESS);break;case ms:a.depthFunc(a.LEQUAL);break;case eo:a.depthFunc(a.EQUAL);break;case no:a.depthFunc(a.GEQUAL);break;case io:a.depthFunc(a.GREATER);break;case so:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}Mt=tt}},setLocked:function(tt){U=tt},setClear:function(tt){st!==tt&&(ot&&(tt=1-tt),a.clearDepth(tt),st=tt)},reset:function(){U=!1,ht=null,Mt=null,st=null,ot=!1}}}function s(){let U=!1,ot=null,ht=null,Mt=null,st=null,tt=null,bt=null,qt=null,Te=null;return{setTest:function(pe){U||(pe?it(a.STENCIL_TEST):yt(a.STENCIL_TEST))},setMask:function(pe){ot!==pe&&!U&&(a.stencilMask(pe),ot=pe)},setFunc:function(pe,qn,kn){(ht!==pe||Mt!==qn||st!==kn)&&(a.stencilFunc(pe,qn,kn),ht=pe,Mt=qn,st=kn)},setOp:function(pe,qn,kn){(tt!==pe||bt!==qn||qt!==kn)&&(a.stencilOp(pe,qn,kn),tt=pe,bt=qn,qt=kn)},setLocked:function(pe){U=pe},setClear:function(pe){Te!==pe&&(a.clearStencil(pe),Te=pe)},reset:function(){U=!1,ot=null,ht=null,Mt=null,st=null,tt=null,bt=null,qt=null,Te=null}}}const i=new e,r=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,d=[],g=null,_=!1,p=null,m=null,v=null,x=null,M=null,T=null,E=null,A=new J(0,0,0),C=0,b=!1,y=null,L=null,I=null,F=null,G=null;const W=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,j=0;const X=a.getParameter(a.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),Y=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Y=j>=2);let ct=null,mt={};const Ut=a.getParameter(a.SCISSOR_BOX),Qt=a.getParameter(a.VIEWPORT),we=new Se().fromArray(Ut),Re=new Se().fromArray(Qt);function fe(U,ot,ht,Mt){const st=new Uint8Array(4),tt=a.createTexture();a.bindTexture(U,tt),a.texParameteri(U,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(U,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let bt=0;bt<ht;bt++)U===a.TEXTURE_3D||U===a.TEXTURE_2D_ARRAY?a.texImage3D(ot,0,a.RGBA,1,1,Mt,0,a.RGBA,a.UNSIGNED_BYTE,st):a.texImage2D(ot+bt,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,st);return tt}const Q={};Q[a.TEXTURE_2D]=fe(a.TEXTURE_2D,a.TEXTURE_2D,1),Q[a.TEXTURE_CUBE_MAP]=fe(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[a.TEXTURE_2D_ARRAY]=fe(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),Q[a.TEXTURE_3D]=fe(a.TEXTURE_3D,a.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),it(a.DEPTH_TEST),r.setFunc(ms),Ht(!1),Tt(kl),it(a.CULL_FACE),Ce(ii);function it(U){u[U]!==!0&&(a.enable(U),u[U]=!0)}function yt(U){u[U]!==!1&&(a.disable(U),u[U]=!1)}function Xt(U,ot){return h[U]!==ot?(a.bindFramebuffer(U,ot),h[U]=ot,U===a.DRAW_FRAMEBUFFER&&(h[a.FRAMEBUFFER]=ot),U===a.FRAMEBUFFER&&(h[a.DRAW_FRAMEBUFFER]=ot),!0):!1}function It(U,ot){let ht=d,Mt=!1;if(U){ht=f.get(ot),ht===void 0&&(ht=[],f.set(ot,ht));const st=U.textures;if(ht.length!==st.length||ht[0]!==a.COLOR_ATTACHMENT0){for(let tt=0,bt=st.length;tt<bt;tt++)ht[tt]=a.COLOR_ATTACHMENT0+tt;ht.length=st.length,Mt=!0}}else ht[0]!==a.BACK&&(ht[0]=a.BACK,Mt=!0);Mt&&a.drawBuffers(ht)}function ae(U){return g!==U?(a.useProgram(U),g=U,!0):!1}const je={[Ci]:a.FUNC_ADD,[yu]:a.FUNC_SUBTRACT,[Su]:a.FUNC_REVERSE_SUBTRACT};je[bu]=a.MIN,je[wu]=a.MAX;const D={[Tu]:a.ZERO,[Eu]:a.ONE,[Au]:a.SRC_COLOR,[jr]:a.SRC_ALPHA,[Iu]:a.SRC_ALPHA_SATURATE,[Lu]:a.DST_COLOR,[Cu]:a.DST_ALPHA,[Ru]:a.ONE_MINUS_SRC_COLOR,[$r]:a.ONE_MINUS_SRC_ALPHA,[Du]:a.ONE_MINUS_DST_COLOR,[Pu]:a.ONE_MINUS_DST_ALPHA,[Uu]:a.CONSTANT_COLOR,[Nu]:a.ONE_MINUS_CONSTANT_COLOR,[Fu]:a.CONSTANT_ALPHA,[zu]:a.ONE_MINUS_CONSTANT_ALPHA};function Ce(U,ot,ht,Mt,st,tt,bt,qt,Te,pe){if(U===ii){_===!0&&(yt(a.BLEND),_=!1);return}if(_===!1&&(it(a.BLEND),_=!0),U!==Mu){if(U!==p||pe!==b){if((m!==Ci||M!==Ci)&&(a.blendEquation(a.FUNC_ADD),m=Ci,M=Ci),pe)switch(U){case Fi:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case fn:a.blendFunc(a.ONE,a.ONE);break;case Ol:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Bl:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Fi:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case fn:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case Ol:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,x=null,T=null,E=null,A.set(0,0,0),C=0,p=U,b=pe}return}st=st||ot,tt=tt||ht,bt=bt||Mt,(ot!==m||st!==M)&&(a.blendEquationSeparate(je[ot],je[st]),m=ot,M=st),(ht!==v||Mt!==x||tt!==T||bt!==E)&&(a.blendFuncSeparate(D[ht],D[Mt],D[tt],D[bt]),v=ht,x=Mt,T=tt,E=bt),(qt.equals(A)===!1||Te!==C)&&(a.blendColor(qt.r,qt.g,qt.b,Te),A.copy(qt),C=Te),p=U,b=!1}function Kt(U,ot){U.side===Xe?yt(a.CULL_FACE):it(a.CULL_FACE);let ht=U.side===cn;ot&&(ht=!ht),Ht(ht),U.blending===Fi&&U.transparent===!1?Ce(ii):Ce(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),i.setMask(U.colorWrite);const Mt=U.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Et(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?it(a.SAMPLE_ALPHA_TO_COVERAGE):yt(a.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(U){y!==U&&(U?a.frontFace(a.CW):a.frontFace(a.CCW),y=U)}function Tt(U){U!==xu?(it(a.CULL_FACE),U!==L&&(U===kl?a.cullFace(a.BACK):U===vu?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):yt(a.CULL_FACE),L=U}function Pe(U){U!==I&&(Y&&a.lineWidth(U),I=U)}function Et(U,ot,ht){U?(it(a.POLYGON_OFFSET_FILL),(F!==ot||G!==ht)&&(a.polygonOffset(ot,ht),F=ot,G=ht)):yt(a.POLYGON_OFFSET_FILL)}function $t(U){U?it(a.SCISSOR_TEST):yt(a.SCISSOR_TEST)}function Ke(U){U===void 0&&(U=a.TEXTURE0+W-1),ct!==U&&(a.activeTexture(U),ct=U)}function ze(U,ot,ht){ht===void 0&&(ct===null?ht=a.TEXTURE0+W-1:ht=ct);let Mt=mt[ht];Mt===void 0&&(Mt={type:void 0,texture:void 0},mt[ht]=Mt),(Mt.type!==U||Mt.texture!==ot)&&(ct!==ht&&(a.activeTexture(ht),ct=ht),a.bindTexture(U,ot||Q[U]),Mt.type=U,Mt.texture=ot)}function P(){const U=mt[ct];U!==void 0&&U.type!==void 0&&(a.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{a.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{a.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{a.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{a.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{a.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{a.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{a.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{a.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{a.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{a.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(U){we.equals(U)===!1&&(a.scissor(U.x,U.y,U.z,U.w),we.copy(U))}function Gt(U){Re.equals(U)===!1&&(a.viewport(U.x,U.y,U.z,U.w),Re.copy(U))}function Ct(U,ot){let ht=c.get(ot);ht===void 0&&(ht=new WeakMap,c.set(ot,ht));let Mt=ht.get(U);Mt===void 0&&(Mt=a.getUniformBlockIndex(ot,U.name),ht.set(U,Mt))}function dt(U,ot){const Mt=c.get(ot).get(U);l.get(ot)!==Mt&&(a.uniformBlockBinding(ot,Mt,U.__bindingPointIndex),l.set(ot,Mt))}function Zt(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),u={},ct=null,mt={},h={},f=new WeakMap,d=[],g=null,_=!1,p=null,m=null,v=null,x=null,M=null,T=null,E=null,A=new J(0,0,0),C=0,b=!1,y=null,L=null,I=null,F=null,G=null,we.set(0,0,a.canvas.width,a.canvas.height),Re.set(0,0,a.canvas.width,a.canvas.height),i.reset(),r.reset(),o.reset()}return{buffers:{color:i,depth:r,stencil:o},enable:it,disable:yt,bindFramebuffer:Xt,drawBuffers:It,useProgram:ae,setBlending:Ce,setMaterial:Kt,setFlipSided:Ht,setCullFace:Tt,setLineWidth:Pe,setPolygonOffset:Et,setScissorTest:$t,activeTexture:Ke,bindTexture:ze,unbindTexture:P,compressedTexImage2D:S,compressedTexImage3D:k,texImage2D:Rt,texImage3D:rt,updateUBOMapping:Ct,uniformBlockBinding:dt,texStorage2D:lt,texStorage3D:At,texSubImage2D:$,texSubImage3D:nt,compressedTexSubImage2D:K,compressedTexSubImage3D:Dt,scissor:pt,viewport:Gt,reset:Zt}}function mg(a,t,e,n,s,i,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Lt,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return d?new OffscreenCanvas(P,S):qa("canvas")}function _(P,S,k){let $=1;const nt=ze(P);if((nt.width>k||nt.height>k)&&($=k/Math.max(nt.width,nt.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const K=Math.floor($*nt.width),Dt=Math.floor($*nt.height);h===void 0&&(h=g(K,Dt));const lt=S?g(K,Dt):h;return lt.width=K,lt.height=Dt,lt.getContext("2d").drawImage(P,0,0,K,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+K+"x"+Dt+")."),lt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){a.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?a.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function x(P,S,k,$,nt=!1){if(P!==null){if(a[P]!==void 0)return a[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=S;if(S===a.RED&&(k===a.FLOAT&&(K=a.R32F),k===a.HALF_FLOAT&&(K=a.R16F),k===a.UNSIGNED_BYTE&&(K=a.R8)),S===a.RED_INTEGER&&(k===a.UNSIGNED_BYTE&&(K=a.R8UI),k===a.UNSIGNED_SHORT&&(K=a.R16UI),k===a.UNSIGNED_INT&&(K=a.R32UI),k===a.BYTE&&(K=a.R8I),k===a.SHORT&&(K=a.R16I),k===a.INT&&(K=a.R32I)),S===a.RG&&(k===a.FLOAT&&(K=a.RG32F),k===a.HALF_FLOAT&&(K=a.RG16F),k===a.UNSIGNED_BYTE&&(K=a.RG8)),S===a.RG_INTEGER&&(k===a.UNSIGNED_BYTE&&(K=a.RG8UI),k===a.UNSIGNED_SHORT&&(K=a.RG16UI),k===a.UNSIGNED_INT&&(K=a.RG32UI),k===a.BYTE&&(K=a.RG8I),k===a.SHORT&&(K=a.RG16I),k===a.INT&&(K=a.RG32I)),S===a.RGB_INTEGER&&(k===a.UNSIGNED_BYTE&&(K=a.RGB8UI),k===a.UNSIGNED_SHORT&&(K=a.RGB16UI),k===a.UNSIGNED_INT&&(K=a.RGB32UI),k===a.BYTE&&(K=a.RGB8I),k===a.SHORT&&(K=a.RGB16I),k===a.INT&&(K=a.RGB32I)),S===a.RGBA_INTEGER&&(k===a.UNSIGNED_BYTE&&(K=a.RGBA8UI),k===a.UNSIGNED_SHORT&&(K=a.RGBA16UI),k===a.UNSIGNED_INT&&(K=a.RGBA32UI),k===a.BYTE&&(K=a.RGBA8I),k===a.SHORT&&(K=a.RGBA16I),k===a.INT&&(K=a.RGBA32I)),S===a.RGB&&(k===a.UNSIGNED_INT_5_9_9_9_REV&&(K=a.RGB9_E5),k===a.UNSIGNED_INT_10F_11F_11F_REV&&(K=a.R11F_G11F_B10F)),S===a.RGBA){const Dt=nt?Xa:re.getTransfer($);k===a.FLOAT&&(K=a.RGBA32F),k===a.HALF_FLOAT&&(K=a.RGBA16F),k===a.UNSIGNED_BYTE&&(K=Dt===xe?a.SRGB8_ALPHA8:a.RGBA8),k===a.UNSIGNED_SHORT_4_4_4_4&&(K=a.RGBA4),k===a.UNSIGNED_SHORT_5_5_5_1&&(K=a.RGB5_A1)}return(K===a.R16F||K===a.R32F||K===a.RG16F||K===a.RG32F||K===a.RGBA16F||K===a.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(P,S){let k;return P?S===null||S===Oi||S===Ws?k=a.DEPTH24_STENCIL8:S===Hn?k=a.DEPTH32F_STENCIL8:S===Vs&&(k=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Oi||S===Ws?k=a.DEPTH_COMPONENT24:S===Hn?k=a.DEPTH_COMPONENT32F:S===Vs&&(k=a.DEPTH_COMPONENT16),k}function T(P,S){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==hn&&P.minFilter!==Gn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function E(P){const S=P.target;S.removeEventListener("dispose",E),C(S),S.isVideoTexture&&u.delete(S)}function A(P){const S=P.target;S.removeEventListener("dispose",A),y(S)}function C(P){const S=n.get(P);if(S.__webglInit===void 0)return;const k=P.source,$=f.get(k);if($){const nt=$[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&b(P),Object.keys($).length===0&&f.delete(k)}n.remove(P)}function b(P){const S=n.get(P);a.deleteTexture(S.__webglTexture);const k=P.source,$=f.get(k);delete $[S.__cacheKey],r.memory.textures--}function y(P){const S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let nt=0;nt<S.__webglFramebuffer[$].length;nt++)a.deleteFramebuffer(S.__webglFramebuffer[$][nt]);else a.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&a.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)a.deleteFramebuffer(S.__webglFramebuffer[$]);else a.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&a.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&a.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&a.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&a.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const k=P.textures;for(let $=0,nt=k.length;$<nt;$++){const K=n.get(k[$]);K.__webglTexture&&(a.deleteTexture(K.__webglTexture),r.memory.textures--),n.remove(k[$])}n.remove(P)}let L=0;function I(){L=0}function F(){const P=L;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),L+=1,P}function G(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function W(P,S){const k=n.get(P);if(P.isVideoTexture&&$t(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){const $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(k,P,S);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(a.TEXTURE_2D,k.__webglTexture,a.TEXTURE0+S)}function Y(P,S){const k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){Q(k,P,S);return}e.bindTexture(a.TEXTURE_2D_ARRAY,k.__webglTexture,a.TEXTURE0+S)}function j(P,S){const k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){Q(k,P,S);return}e.bindTexture(a.TEXTURE_3D,k.__webglTexture,a.TEXTURE0+S)}function X(P,S){const k=n.get(P);if(P.version>0&&k.__version!==P.version){it(k,P,S);return}e.bindTexture(a.TEXTURE_CUBE_MAP,k.__webglTexture,a.TEXTURE0+S)}const ct={[oo]:a.REPEAT,[Ii]:a.CLAMP_TO_EDGE,[lo]:a.MIRRORED_REPEAT},mt={[hn]:a.NEAREST,[Bu]:a.NEAREST_MIPMAP_NEAREST,[ea]:a.NEAREST_MIPMAP_LINEAR,[Gn]:a.LINEAR,[lr]:a.LINEAR_MIPMAP_NEAREST,[Ui]:a.LINEAR_MIPMAP_LINEAR},Ut={[Wu]:a.NEVER,[ju]:a.ALWAYS,[Xu]:a.LESS,[Lh]:a.LEQUAL,[Yu]:a.EQUAL,[Zu]:a.GEQUAL,[qu]:a.GREATER,[Ku]:a.NOTEQUAL};function Qt(P,S){if(S.type===Hn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Gn||S.magFilter===lr||S.magFilter===ea||S.magFilter===Ui||S.minFilter===Gn||S.minFilter===lr||S.minFilter===ea||S.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(P,a.TEXTURE_WRAP_S,ct[S.wrapS]),a.texParameteri(P,a.TEXTURE_WRAP_T,ct[S.wrapT]),(P===a.TEXTURE_3D||P===a.TEXTURE_2D_ARRAY)&&a.texParameteri(P,a.TEXTURE_WRAP_R,ct[S.wrapR]),a.texParameteri(P,a.TEXTURE_MAG_FILTER,mt[S.magFilter]),a.texParameteri(P,a.TEXTURE_MIN_FILTER,mt[S.minFilter]),S.compareFunction&&(a.texParameteri(P,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(P,a.TEXTURE_COMPARE_FUNC,Ut[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===hn||S.minFilter!==ea&&S.minFilter!==Ui||S.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");a.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function we(P,S){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",E));const $=S.source;let nt=f.get($);nt===void 0&&(nt={},f.set($,nt));const K=G(S);if(K!==P.__cacheKey){nt[K]===void 0&&(nt[K]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,k=!0),nt[K].usedTimes++;const Dt=nt[P.__cacheKey];Dt!==void 0&&(nt[P.__cacheKey].usedTimes--,Dt.usedTimes===0&&b(S)),P.__cacheKey=K,P.__webglTexture=nt[K].texture}return k}function Re(P,S,k){return Math.floor(Math.floor(P/k)/S)}function fe(P,S,k,$){const K=P.updateRanges;if(K.length===0)e.texSubImage2D(a.TEXTURE_2D,0,0,0,S.width,S.height,k,$,S.data);else{K.sort((rt,pt)=>rt.start-pt.start);let Dt=0;for(let rt=1;rt<K.length;rt++){const pt=K[Dt],Gt=K[rt],Ct=pt.start+pt.count,dt=Re(Gt.start,S.width,4),Zt=Re(pt.start,S.width,4);Gt.start<=Ct+1&&dt===Zt&&Re(Gt.start+Gt.count-1,S.width,4)===dt?pt.count=Math.max(pt.count,Gt.start+Gt.count-pt.start):(++Dt,K[Dt]=Gt)}K.length=Dt+1;const lt=a.getParameter(a.UNPACK_ROW_LENGTH),At=a.getParameter(a.UNPACK_SKIP_PIXELS),Rt=a.getParameter(a.UNPACK_SKIP_ROWS);a.pixelStorei(a.UNPACK_ROW_LENGTH,S.width);for(let rt=0,pt=K.length;rt<pt;rt++){const Gt=K[rt],Ct=Math.floor(Gt.start/4),dt=Math.ceil(Gt.count/4),Zt=Ct%S.width,U=Math.floor(Ct/S.width),ot=dt,ht=1;a.pixelStorei(a.UNPACK_SKIP_PIXELS,Zt),a.pixelStorei(a.UNPACK_SKIP_ROWS,U),e.texSubImage2D(a.TEXTURE_2D,0,Zt,U,ot,ht,k,$,S.data)}P.clearUpdateRanges(),a.pixelStorei(a.UNPACK_ROW_LENGTH,lt),a.pixelStorei(a.UNPACK_SKIP_PIXELS,At),a.pixelStorei(a.UNPACK_SKIP_ROWS,Rt)}}function Q(P,S,k){let $=a.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=a.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=a.TEXTURE_3D);const nt=we(P,S),K=S.source;e.bindTexture($,P.__webglTexture,a.TEXTURE0+k);const Dt=n.get(K);if(K.version!==Dt.__version||nt===!0){e.activeTexture(a.TEXTURE0+k);const lt=re.getPrimaries(re.workingColorSpace),At=S.colorSpace===di?null:re.getPrimaries(S.colorSpace),Rt=S.colorSpace===di||lt===At?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,S.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,S.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let rt=_(S.image,!1,s.maxTextureSize);rt=Ke(S,rt);const pt=i.convert(S.format,S.colorSpace),Gt=i.convert(S.type);let Ct=x(S.internalFormat,pt,Gt,S.colorSpace,S.isVideoTexture);Qt($,S);let dt;const Zt=S.mipmaps,U=S.isVideoTexture!==!0,ot=Dt.__version===void 0||nt===!0,ht=K.dataReady,Mt=T(S,rt);if(S.isDepthTexture)Ct=M(S.format===Ys,S.type),ot&&(U?e.texStorage2D(a.TEXTURE_2D,1,Ct,rt.width,rt.height):e.texImage2D(a.TEXTURE_2D,0,Ct,rt.width,rt.height,0,pt,Gt,null));else if(S.isDataTexture)if(Zt.length>0){U&&ot&&e.texStorage2D(a.TEXTURE_2D,Mt,Ct,Zt[0].width,Zt[0].height);for(let st=0,tt=Zt.length;st<tt;st++)dt=Zt[st],U?ht&&e.texSubImage2D(a.TEXTURE_2D,st,0,0,dt.width,dt.height,pt,Gt,dt.data):e.texImage2D(a.TEXTURE_2D,st,Ct,dt.width,dt.height,0,pt,Gt,dt.data);S.generateMipmaps=!1}else U?(ot&&e.texStorage2D(a.TEXTURE_2D,Mt,Ct,rt.width,rt.height),ht&&fe(S,rt,pt,Gt)):e.texImage2D(a.TEXTURE_2D,0,Ct,rt.width,rt.height,0,pt,Gt,rt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&ot&&e.texStorage3D(a.TEXTURE_2D_ARRAY,Mt,Ct,Zt[0].width,Zt[0].height,rt.depth);for(let st=0,tt=Zt.length;st<tt;st++)if(dt=Zt[st],S.format!==zn)if(pt!==null)if(U){if(ht)if(S.layerUpdates.size>0){const bt=yc(dt.width,dt.height,S.format,S.type);for(const qt of S.layerUpdates){const Te=dt.data.subarray(qt*bt/dt.data.BYTES_PER_ELEMENT,(qt+1)*bt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,st,0,0,qt,dt.width,dt.height,1,pt,Te)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,st,0,0,0,dt.width,dt.height,rt.depth,pt,dt.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,st,Ct,dt.width,dt.height,rt.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ht&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,st,0,0,0,dt.width,dt.height,rt.depth,pt,Gt,dt.data):e.texImage3D(a.TEXTURE_2D_ARRAY,st,Ct,dt.width,dt.height,rt.depth,0,pt,Gt,dt.data)}else{U&&ot&&e.texStorage2D(a.TEXTURE_2D,Mt,Ct,Zt[0].width,Zt[0].height);for(let st=0,tt=Zt.length;st<tt;st++)dt=Zt[st],S.format!==zn?pt!==null?U?ht&&e.compressedTexSubImage2D(a.TEXTURE_2D,st,0,0,dt.width,dt.height,pt,dt.data):e.compressedTexImage2D(a.TEXTURE_2D,st,Ct,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ht&&e.texSubImage2D(a.TEXTURE_2D,st,0,0,dt.width,dt.height,pt,Gt,dt.data):e.texImage2D(a.TEXTURE_2D,st,Ct,dt.width,dt.height,0,pt,Gt,dt.data)}else if(S.isDataArrayTexture)if(U){if(ot&&e.texStorage3D(a.TEXTURE_2D_ARRAY,Mt,Ct,rt.width,rt.height,rt.depth),ht)if(S.layerUpdates.size>0){const st=yc(rt.width,rt.height,S.format,S.type);for(const tt of S.layerUpdates){const bt=rt.data.subarray(tt*st/rt.data.BYTES_PER_ELEMENT,(tt+1)*st/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,tt,rt.width,rt.height,1,pt,Gt,bt)}S.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,pt,Gt,rt.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,Ct,rt.width,rt.height,rt.depth,0,pt,Gt,rt.data);else if(S.isData3DTexture)U?(ot&&e.texStorage3D(a.TEXTURE_3D,Mt,Ct,rt.width,rt.height,rt.depth),ht&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,pt,Gt,rt.data)):e.texImage3D(a.TEXTURE_3D,0,Ct,rt.width,rt.height,rt.depth,0,pt,Gt,rt.data);else if(S.isFramebufferTexture){if(ot)if(U)e.texStorage2D(a.TEXTURE_2D,Mt,Ct,rt.width,rt.height);else{let st=rt.width,tt=rt.height;for(let bt=0;bt<Mt;bt++)e.texImage2D(a.TEXTURE_2D,bt,Ct,st,tt,0,pt,Gt,null),st>>=1,tt>>=1}}else if(Zt.length>0){if(U&&ot){const st=ze(Zt[0]);e.texStorage2D(a.TEXTURE_2D,Mt,Ct,st.width,st.height)}for(let st=0,tt=Zt.length;st<tt;st++)dt=Zt[st],U?ht&&e.texSubImage2D(a.TEXTURE_2D,st,0,0,pt,Gt,dt):e.texImage2D(a.TEXTURE_2D,st,Ct,pt,Gt,dt);S.generateMipmaps=!1}else if(U){if(ot){const st=ze(rt);e.texStorage2D(a.TEXTURE_2D,Mt,Ct,st.width,st.height)}ht&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,pt,Gt,rt)}else e.texImage2D(a.TEXTURE_2D,0,Ct,pt,Gt,rt);p(S)&&m($),Dt.__version=K.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function it(P,S,k){if(S.image.length!==6)return;const $=we(P,S),nt=S.source;e.bindTexture(a.TEXTURE_CUBE_MAP,P.__webglTexture,a.TEXTURE0+k);const K=n.get(nt);if(nt.version!==K.__version||$===!0){e.activeTexture(a.TEXTURE0+k);const Dt=re.getPrimaries(re.workingColorSpace),lt=S.colorSpace===di?null:re.getPrimaries(S.colorSpace),At=S.colorSpace===di||Dt===lt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,S.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,S.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Rt=S.isCompressedTexture||S.image[0].isCompressedTexture,rt=S.image[0]&&S.image[0].isDataTexture,pt=[];for(let tt=0;tt<6;tt++)!Rt&&!rt?pt[tt]=_(S.image[tt],!0,s.maxCubemapSize):pt[tt]=rt?S.image[tt].image:S.image[tt],pt[tt]=Ke(S,pt[tt]);const Gt=pt[0],Ct=i.convert(S.format,S.colorSpace),dt=i.convert(S.type),Zt=x(S.internalFormat,Ct,dt,S.colorSpace),U=S.isVideoTexture!==!0,ot=K.__version===void 0||$===!0,ht=nt.dataReady;let Mt=T(S,Gt);Qt(a.TEXTURE_CUBE_MAP,S);let st;if(Rt){U&&ot&&e.texStorage2D(a.TEXTURE_CUBE_MAP,Mt,Zt,Gt.width,Gt.height);for(let tt=0;tt<6;tt++){st=pt[tt].mipmaps;for(let bt=0;bt<st.length;bt++){const qt=st[bt];S.format!==zn?Ct!==null?U?ht&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,0,0,qt.width,qt.height,Ct,qt.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,Zt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ht&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,0,0,qt.width,qt.height,Ct,dt,qt.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,Zt,qt.width,qt.height,0,Ct,dt,qt.data)}}}else{if(st=S.mipmaps,U&&ot){st.length>0&&Mt++;const tt=ze(pt[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,Mt,Zt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(rt){U?ht&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,pt[tt].width,pt[tt].height,Ct,dt,pt[tt].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Zt,pt[tt].width,pt[tt].height,0,Ct,dt,pt[tt].data);for(let bt=0;bt<st.length;bt++){const Te=st[bt].image[tt].image;U?ht&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,0,0,Te.width,Te.height,Ct,dt,Te.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,Zt,Te.width,Te.height,0,Ct,dt,Te.data)}}else{U?ht&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ct,dt,pt[tt]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Zt,Ct,dt,pt[tt]);for(let bt=0;bt<st.length;bt++){const qt=st[bt];U?ht&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,0,0,Ct,dt,qt.image[tt]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,Zt,Ct,dt,qt.image[tt])}}}p(S)&&m(a.TEXTURE_CUBE_MAP),K.__version=nt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function yt(P,S,k,$,nt,K){const Dt=i.convert(k.format,k.colorSpace),lt=i.convert(k.type),At=x(k.internalFormat,Dt,lt,k.colorSpace),Rt=n.get(S),rt=n.get(k);if(rt.__renderTarget=S,!Rt.__hasExternalTextures){const pt=Math.max(1,S.width>>K),Gt=Math.max(1,S.height>>K);nt===a.TEXTURE_3D||nt===a.TEXTURE_2D_ARRAY?e.texImage3D(nt,K,At,pt,Gt,S.depth,0,Dt,lt,null):e.texImage2D(nt,K,At,pt,Gt,0,Dt,lt,null)}e.bindFramebuffer(a.FRAMEBUFFER,P),Et(S)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,$,nt,rt.__webglTexture,0,Pe(S)):(nt===a.TEXTURE_2D||nt>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,$,nt,rt.__webglTexture,K),e.bindFramebuffer(a.FRAMEBUFFER,null)}function Xt(P,S,k){if(a.bindRenderbuffer(a.RENDERBUFFER,P),S.depthBuffer){const $=S.depthTexture,nt=$&&$.isDepthTexture?$.type:null,K=M(S.stencilBuffer,nt),Dt=S.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,lt=Pe(S);Et(S)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,lt,K,S.width,S.height):k?a.renderbufferStorageMultisample(a.RENDERBUFFER,lt,K,S.width,S.height):a.renderbufferStorage(a.RENDERBUFFER,K,S.width,S.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Dt,a.RENDERBUFFER,P)}else{const $=S.textures;for(let nt=0;nt<$.length;nt++){const K=$[nt],Dt=i.convert(K.format,K.colorSpace),lt=i.convert(K.type),At=x(K.internalFormat,Dt,lt,K.colorSpace),Rt=Pe(S);k&&Et(S)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,Rt,At,S.width,S.height):Et(S)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Rt,At,S.width,S.height):a.renderbufferStorage(a.RENDERBUFFER,At,S.width,S.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function It(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(a.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);const nt=$.__webglTexture,K=Pe(S);if(S.depthTexture.format===Xs)Et(S)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,nt,0,K):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,nt,0);else if(S.depthTexture.format===Ys)Et(S)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,nt,0,K):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function ae(P){const S=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){const $=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){const nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",nt)};$.addEventListener("dispose",nt),S.__depthDisposeCallback=nt}S.__boundDepthTexture=$}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const $=P.texture.mipmaps;$&&$.length>0?It(S.__webglFramebuffer[0],P):It(S.__webglFramebuffer,P)}else if(k){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(a.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=a.createRenderbuffer(),Xt(S.__webglDepthbuffer[$],P,!1);else{const nt=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer[$];a.bindRenderbuffer(a.RENDERBUFFER,K),a.framebufferRenderbuffer(a.FRAMEBUFFER,nt,a.RENDERBUFFER,K)}}else{const $=P.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(a.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(a.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=a.createRenderbuffer(),Xt(S.__webglDepthbuffer,P,!1);else{const nt=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,K),a.framebufferRenderbuffer(a.FRAMEBUFFER,nt,a.RENDERBUFFER,K)}}e.bindFramebuffer(a.FRAMEBUFFER,null)}function je(P,S,k){const $=n.get(P);S!==void 0&&yt($.__webglFramebuffer,P,P.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),k!==void 0&&ae(P)}function D(P){const S=P.texture,k=n.get(P),$=n.get(S);P.addEventListener("dispose",A);const nt=P.textures,K=P.isWebGLCubeRenderTarget===!0,Dt=nt.length>1;if(Dt||($.__webglTexture===void 0&&($.__webglTexture=a.createTexture()),$.__version=S.version,r.memory.textures++),K){k.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[lt]=[];for(let At=0;At<S.mipmaps.length;At++)k.__webglFramebuffer[lt][At]=a.createFramebuffer()}else k.__webglFramebuffer[lt]=a.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let lt=0;lt<S.mipmaps.length;lt++)k.__webglFramebuffer[lt]=a.createFramebuffer()}else k.__webglFramebuffer=a.createFramebuffer();if(Dt)for(let lt=0,At=nt.length;lt<At;lt++){const Rt=n.get(nt[lt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=a.createTexture(),r.memory.textures++)}if(P.samples>0&&Et(P)===!1){k.__webglMultisampledFramebuffer=a.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let lt=0;lt<nt.length;lt++){const At=nt[lt];k.__webglColorRenderbuffer[lt]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,k.__webglColorRenderbuffer[lt]);const Rt=i.convert(At.format,At.colorSpace),rt=i.convert(At.type),pt=x(At.internalFormat,Rt,rt,At.colorSpace,P.isXRRenderTarget===!0),Gt=Pe(P);a.renderbufferStorageMultisample(a.RENDERBUFFER,Gt,pt,P.width,P.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+lt,a.RENDERBUFFER,k.__webglColorRenderbuffer[lt])}a.bindRenderbuffer(a.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=a.createRenderbuffer(),Xt(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(K){e.bindTexture(a.TEXTURE_CUBE_MAP,$.__webglTexture),Qt(a.TEXTURE_CUBE_MAP,S);for(let lt=0;lt<6;lt++)if(S.mipmaps&&S.mipmaps.length>0)for(let At=0;At<S.mipmaps.length;At++)yt(k.__webglFramebuffer[lt][At],P,S,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+lt,At);else yt(k.__webglFramebuffer[lt],P,S,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);p(S)&&m(a.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let lt=0,At=nt.length;lt<At;lt++){const Rt=nt[lt],rt=n.get(Rt);let pt=a.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pt=P.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(pt,rt.__webglTexture),Qt(pt,Rt),yt(k.__webglFramebuffer,P,Rt,a.COLOR_ATTACHMENT0+lt,pt,0),p(Rt)&&m(pt)}e.unbindTexture()}else{let lt=a.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(lt,$.__webglTexture),Qt(lt,S),S.mipmaps&&S.mipmaps.length>0)for(let At=0;At<S.mipmaps.length;At++)yt(k.__webglFramebuffer[At],P,S,a.COLOR_ATTACHMENT0,lt,At);else yt(k.__webglFramebuffer,P,S,a.COLOR_ATTACHMENT0,lt,0);p(S)&&m(lt),e.unbindTexture()}P.depthBuffer&&ae(P)}function Ce(P){const S=P.textures;for(let k=0,$=S.length;k<$;k++){const nt=S[k];if(p(nt)){const K=v(P),Dt=n.get(nt).__webglTexture;e.bindTexture(K,Dt),m(K),e.unbindTexture()}}}const Kt=[],Ht=[];function Tt(P){if(P.samples>0){if(Et(P)===!1){const S=P.textures,k=P.width,$=P.height;let nt=a.COLOR_BUFFER_BIT;const K=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Dt=n.get(P),lt=S.length>1;if(lt)for(let Rt=0;Rt<S.length;Rt++)e.bindFramebuffer(a.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Rt,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,Dt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Rt,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);const At=P.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Rt=0;Rt<S.length;Rt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=a.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=a.STENCIL_BUFFER_BIT)),lt){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Dt.__webglColorRenderbuffer[Rt]);const rt=n.get(S[Rt]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,rt,0)}a.blitFramebuffer(0,0,k,$,0,0,k,$,nt,a.NEAREST),l===!0&&(Kt.length=0,Ht.length=0,Kt.push(a.COLOR_ATTACHMENT0+Rt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Kt.push(K),Ht.push(K),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,Ht)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),lt)for(let Rt=0;Rt<S.length;Rt++){e.bindFramebuffer(a.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Rt,a.RENDERBUFFER,Dt.__webglColorRenderbuffer[Rt]);const rt=n.get(S[Rt]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,Dt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Rt,a.TEXTURE_2D,rt,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const S=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[S])}}}function Pe(P){return Math.min(s.maxSamples,P.samples)}function Et(P){const S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function $t(P){const S=r.render.frame;u.get(P)!==S&&(u.set(P,S),P.update())}function Ke(P,S){const k=P.colorSpace,$=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==xs&&k!==di&&(re.getTransfer(k)===xe?($!==zn||nt!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function ze(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.setTexture2D=W,this.setTexture2DArray=Y,this.setTexture3D=j,this.setTextureCube=X,this.rebindTextures=je,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Ce,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Et}function gg(a,t){function e(n,s=di){let i;const r=re.getTransfer(s);if(n===Yn)return a.UNSIGNED_BYTE;if(n===al)return a.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return a.UNSIGNED_SHORT_5_5_5_1;if(n===Eh)return a.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return a.UNSIGNED_INT_10F_11F_11F_REV;if(n===wh)return a.BYTE;if(n===Th)return a.SHORT;if(n===Vs)return a.UNSIGNED_SHORT;if(n===sl)return a.INT;if(n===Oi)return a.UNSIGNED_INT;if(n===Hn)return a.FLOAT;if(n===Xn)return a.HALF_FLOAT;if(n===Rh)return a.ALPHA;if(n===Ch)return a.RGB;if(n===zn)return a.RGBA;if(n===Xs)return a.DEPTH_COMPONENT;if(n===Ys)return a.DEPTH_STENCIL;if(n===ol)return a.RED;if(n===ll)return a.RED_INTEGER;if(n===Ph)return a.RG;if(n===cl)return a.RG_INTEGER;if(n===hl)return a.RGBA_INTEGER;if(n===za||n===ka||n===Oa||n===Ba)if(r===xe)if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i!==null){if(n===za)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ka)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oa)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ba)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get("WEBGL_compressed_texture_s3tc"),i!==null){if(n===za)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ka)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oa)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ba)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===co||n===ho||n===uo||n===fo)if(i=t.get("WEBGL_compressed_texture_pvrtc"),i!==null){if(n===co)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ho)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uo)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fo)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===po||n===mo||n===go)if(i=t.get("WEBGL_compressed_texture_etc"),i!==null){if(n===po||n===mo)return r===xe?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===go)return r===xe?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_o||n===xo||n===vo||n===Mo||n===yo||n===So||n===bo||n===wo||n===To||n===Eo||n===Ao||n===Ro||n===Co||n===Po)if(i=t.get("WEBGL_compressed_texture_astc"),i!==null){if(n===_o)return r===xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xo)return r===xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vo)return r===xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mo)return r===xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yo)return r===xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===So)return r===xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bo)return r===xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wo)return r===xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===To)return r===xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eo)return r===xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ao)return r===xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ro)return r===xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Co)return r===xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Po)return r===xe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lo||n===Do||n===Io)if(i=t.get("EXT_texture_compression_bptc"),i!==null){if(n===Lo)return r===xe?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Do)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Io)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uo||n===No||n===Fo||n===zo)if(i=t.get("EXT_texture_compression_rgtc"),i!==null){if(n===Uo)return i.COMPRESSED_RED_RGTC1_EXT;if(n===No)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fo)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zo)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?a.UNSIGNED_INT_24_8:a[n]!==void 0?a[n]:null}return{convert:e}}const _g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xg=`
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

}`;class vg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Hh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Fe({vertexShader:_g,fragmentShader:xg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Mg extends Ss{constructor(t,e){super();const n=this;let s=null,i=1,r=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",p=new vg,m={},v=e.getContextAttributes();let x=null,M=null;const T=[],E=[],A=new Lt;let C=null;const b=new yn;b.viewport=new Se;const y=new yn;y.viewport=new Se;const L=[b,y],I=new kd;let F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let it=T[Q];return it===void 0&&(it=new Lr,T[Q]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Q){let it=T[Q];return it===void 0&&(it=new Lr,T[Q]=it),it.getGripSpace()},this.getHand=function(Q){let it=T[Q];return it===void 0&&(it=new Lr,T[Q]=it),it.getHandSpace()};function W(Q){const it=E.indexOf(Q.inputSource);if(it===-1)return;const yt=T[it];yt!==void 0&&(yt.update(Q.inputSource,Q.frame,c||r),yt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function Y(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",j);for(let Q=0;Q<T.length;Q++){const it=E[Q];it!==null&&(E[Q]=null,T[Q].disconnect(it))}F=null,G=null,p.reset();for(const Q in m)delete m[Q];t.setRenderTarget(x),d=null,f=null,h=null,s=null,M=null,fe.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){i=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Xt=null,It=null;v.depth&&(It=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=v.stencil?Ys:Xs,Xt=v.stencil?Ws:Oi);const ae={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:i};h=this.getBinding(),f=h.createProjectionLayer(ae),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Cn(f.textureWidth,f.textureHeight,{format:zn,type:Yn,depthTexture:new Gh(f.textureWidth,f.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const yt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};d=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Cn(d.framebufferWidth,d.framebufferHeight,{format:zn,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),fe.setContext(s),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(Q){for(let it=0;it<Q.removed.length;it++){const yt=Q.removed[it],Xt=E.indexOf(yt);Xt>=0&&(E[Xt]=null,T[Xt].disconnect(yt))}for(let it=0;it<Q.added.length;it++){const yt=Q.added[it];let Xt=E.indexOf(yt);if(Xt===-1){for(let ae=0;ae<T.length;ae++)if(ae>=E.length){E.push(yt),Xt=ae;break}else if(E[ae]===null){E[ae]=yt,Xt=ae;break}if(Xt===-1)break}const It=T[Xt];It&&It.connect(yt)}}const X=new R,ct=new R;function mt(Q,it,yt){X.setFromMatrixPosition(it.matrixWorld),ct.setFromMatrixPosition(yt.matrixWorld);const Xt=X.distanceTo(ct),It=it.projectionMatrix.elements,ae=yt.projectionMatrix.elements,je=It[14]/(It[10]-1),D=It[14]/(It[10]+1),Ce=(It[9]+1)/It[5],Kt=(It[9]-1)/It[5],Ht=(It[8]-1)/It[0],Tt=(ae[8]+1)/ae[0],Pe=je*Ht,Et=je*Tt,$t=Xt/(-Ht+Tt),Ke=$t*-Ht;if(it.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Ke),Q.translateZ($t),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),It[10]===-1)Q.projectionMatrix.copy(it.projectionMatrix),Q.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const ze=je+$t,P=D+$t,S=Pe-Ke,k=Et+(Xt-Ke),$=Ce*D/P*ze,nt=Kt*D/P*ze;Q.projectionMatrix.makePerspective(S,k,$,nt,ze,P),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Ut(Q,it){it===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(it.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let it=Q.near,yt=Q.far;p.texture!==null&&(p.depthNear>0&&(it=p.depthNear),p.depthFar>0&&(yt=p.depthFar)),I.near=y.near=b.near=it,I.far=y.far=b.far=yt,(F!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,G=I.far),I.layers.mask=Q.layers.mask|6,b.layers.mask=I.layers.mask&3,y.layers.mask=I.layers.mask&5;const Xt=Q.parent,It=I.cameras;Ut(I,Xt);for(let ae=0;ae<It.length;ae++)Ut(It[ae],Xt);It.length===2?mt(I,b,y):I.projectionMatrix.copy(b.projectionMatrix),Qt(Q,I,Xt)};function Qt(Q,it,yt){yt===null?Q.matrix.copy(it.matrixWorld):(Q.matrix.copy(yt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(it.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(it.projectionMatrix),Q.projectionMatrixInverse.copy(it.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Oo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(Q){return m[Q]};let we=null;function Re(Q,it){if(u=it.getViewerPose(c||r),g=it,u!==null){const yt=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Xt=!1;yt.length!==I.cameras.length&&(I.cameras.length=0,Xt=!0);for(let D=0;D<yt.length;D++){const Ce=yt[D];let Kt=null;if(d!==null)Kt=d.getViewport(Ce);else{const Tt=h.getViewSubImage(f,Ce);Kt=Tt.viewport,D===0&&(t.setRenderTargetTextures(M,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(M))}let Ht=L[D];Ht===void 0&&(Ht=new yn,Ht.layers.enable(D),Ht.viewport=new Se,L[D]=Ht),Ht.matrix.fromArray(Ce.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(Ce.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),D===0&&(I.matrix.copy(Ht.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Xt===!0&&I.cameras.push(Ht)}const It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const D=h.getDepthInformation(yt[0]);D&&D.isValid&&D.texture&&p.init(D,s.renderState)}if(It&&It.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let D=0;D<yt.length;D++){const Ce=yt[D].camera;if(Ce){let Kt=m[Ce];Kt||(Kt=new Hh,m[Ce]=Kt);const Ht=h.getCameraImage(Ce);Kt.sourceTexture=Ht}}}}for(let yt=0;yt<T.length;yt++){const Xt=E[yt],It=T[yt];Xt!==null&&It!==void 0&&It.update(Xt,it,c||r)}we&&we(Q,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}const fe=new Wh;fe.setAnimationLoop(Re),this.setAnimationLoop=function(Q){we=Q},this.dispose=function(){}}}const Ti=new Pn,yg=new ge;function Sg(a,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,zh(a)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,x,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?i(p,m):m.isMeshToonMaterial?(i(p,m),h(p,m)):m.isMeshPhongMaterial?(i(p,m),u(p,m)):m.isMeshStandardMaterial?(i(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(i(p,m),g(p,m)):m.isMeshDepthMaterial?i(p,m):m.isMeshDistanceMaterial?(i(p,m),_(p,m)):m.isMeshNormalMaterial?i(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,x):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function i(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===cn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===cn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=t.get(m),x=v.envMap,M=v.envMapRotation;x&&(p.envMap.value=x,Ti.copy(M),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),p.envMapRotation.value.setFromMatrix4(yg.makeRotationFromEuler(Ti)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=x*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bg(a,t,e,n){let s={},i={},r=[];const o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){const M=x.program;n.uniformBlockBinding(v,M)}function c(v,x){let M=s[v.id];M===void 0&&(g(v),M=u(v),s[v.id]=M,v.addEventListener("dispose",p));const T=x.program;n.updateUBOMapping(v,T);const E=t.render.frame;i[v.id]!==E&&(f(v),i[v.id]=E)}function u(v){const x=h();v.__bindingPointIndex=x;const M=a.createBuffer(),T=v.__size,E=v.usage;return a.bindBuffer(a.UNIFORM_BUFFER,M),a.bufferData(a.UNIFORM_BUFFER,T,E),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,x,M),M}function h(){for(let v=0;v<o;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const x=s[v.id],M=v.uniforms,T=v.__cache;a.bindBuffer(a.UNIFORM_BUFFER,x);for(let E=0,A=M.length;E<A;E++){const C=Array.isArray(M[E])?M[E]:[M[E]];for(let b=0,y=C.length;b<y;b++){const L=C[b];if(d(L,E,b,T)===!0){const I=L.__offset,F=Array.isArray(L.value)?L.value:[L.value];let G=0;for(let W=0;W<F.length;W++){const Y=F[W],j=_(Y);typeof Y=="number"||typeof Y=="boolean"?(L.__data[0]=Y,a.bufferSubData(a.UNIFORM_BUFFER,I+G,L.__data)):Y.isMatrix3?(L.__data[0]=Y.elements[0],L.__data[1]=Y.elements[1],L.__data[2]=Y.elements[2],L.__data[3]=0,L.__data[4]=Y.elements[3],L.__data[5]=Y.elements[4],L.__data[6]=Y.elements[5],L.__data[7]=0,L.__data[8]=Y.elements[6],L.__data[9]=Y.elements[7],L.__data[10]=Y.elements[8],L.__data[11]=0):(Y.toArray(L.__data,G),G+=j.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,I,L.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function d(v,x,M,T){const E=v.value,A=x+"_"+M;if(T[A]===void 0)return typeof E=="number"||typeof E=="boolean"?T[A]=E:T[A]=E.clone(),!0;{const C=T[A];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return T[A]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(v){const x=v.uniforms;let M=0;const T=16;for(let A=0,C=x.length;A<C;A++){const b=Array.isArray(x[A])?x[A]:[x[A]];for(let y=0,L=b.length;y<L;y++){const I=b[y],F=Array.isArray(I.value)?I.value:[I.value];for(let G=0,W=F.length;G<W;G++){const Y=F[G],j=_(Y),X=M%T,ct=X%j.boundary,mt=X+ct;M+=ct,mt!==0&&T-mt<j.storage&&(M+=T-mt),I.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=M,M+=j.storage}}}const E=M%T;return E>0&&(M+=T-E),v.__size=M,v.__cache={},this}function _(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function p(v){const x=v.target;x.removeEventListener("dispose",p);const M=r.indexOf(x.__bindingPointIndex);r.splice(M,1),a.deleteBuffer(s[x.id]),delete s[x.id],delete i[x.id]}function m(){for(const v in s)a.deleteBuffer(s[v]);r=[],s={},i={}}return{bind:l,update:c,dispose:m}}class wg{constructor(t={}){const{canvas:e=Ju(),context:n=null,depth:s=!0,stencil:i=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,m=null;const v=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let T=!1;this._outputColorSpace=tn;let E=0,A=0,C=null,b=-1,y=null;const L=new Se,I=new Se;let F=null;const G=new J(0);let W=0,Y=e.width,j=e.height,X=1,ct=null,mt=null;const Ut=new Se(0,0,Y,j),Qt=new Se(0,0,Y,j);let we=!1;const Re=new gl;let fe=!1,Q=!1;const it=new ge,yt=new R,Xt=new Se,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function je(){return C===null?X:1}let D=n;function Ce(w,N){return e.getContext(w,N)}try{const w={alpha:!0,depth:s,stencil:i,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${el}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",st,!1),D===null){const N="webgl2";if(D=Ce(N,w),D===null)throw Ce(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Kt,Ht,Tt,Pe,Et,$t,Ke,ze,P,S,k,$,nt,K,Dt,lt,At,Rt,rt,pt,Gt,Ct,dt,Zt;function U(){Kt=new U0(D),Kt.init(),Ct=new gg(D,Kt),Ht=new A0(D,Kt,t,Ct),Tt=new pg(D,Kt),Ht.reversedDepthBuffer&&f&&Tt.buffers.depth.setReversed(!0),Pe=new z0(D),Et=new eg,$t=new mg(D,Kt,Tt,Et,Ht,Ct,Pe),Ke=new C0(M),ze=new I0(M),P=new Hd(D),dt=new T0(D,P),S=new N0(D,P,Pe,dt),k=new O0(D,S,P,Pe),rt=new k0(D,Ht,$t),lt=new R0(Et),$=new tg(M,Ke,ze,Kt,Ht,dt,lt),nt=new Sg(M,Et),K=new ig,Dt=new cg(Kt),Rt=new w0(M,Ke,ze,Tt,k,d,l),At=new dg(M,k,Ht),Zt=new bg(D,Pe,Ht,Tt),pt=new E0(D,Kt,Pe),Gt=new F0(D,Kt,Pe),Pe.programs=$.programs,M.capabilities=Ht,M.extensions=Kt,M.properties=Et,M.renderLists=K,M.shadowMap=At,M.state=Tt,M.info=Pe}U();const ot=new Mg(M,D);this.xr=ot,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=Kt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Kt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(w){w!==void 0&&(X=w,this.setSize(Y,j,!1))},this.getSize=function(w){return w.set(Y,j)},this.setSize=function(w,N,H=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=w,j=N,e.width=Math.floor(w*X),e.height=Math.floor(N*X),H===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(Y*X,j*X).floor()},this.setDrawingBufferSize=function(w,N,H){Y=w,j=N,X=H,e.width=Math.floor(w*H),e.height=Math.floor(N*H),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(Ut)},this.setViewport=function(w,N,H,V){w.isVector4?Ut.set(w.x,w.y,w.z,w.w):Ut.set(w,N,H,V),Tt.viewport(L.copy(Ut).multiplyScalar(X).round())},this.getScissor=function(w){return w.copy(Qt)},this.setScissor=function(w,N,H,V){w.isVector4?Qt.set(w.x,w.y,w.z,w.w):Qt.set(w,N,H,V),Tt.scissor(I.copy(Qt).multiplyScalar(X).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(w){Tt.setScissorTest(we=w)},this.setOpaqueSort=function(w){ct=w},this.setTransparentSort=function(w){mt=w},this.getClearColor=function(w){return w.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,H=!0){let V=0;if(w){let z=!1;if(C!==null){const at=C.texture.format;z=at===hl||at===cl||at===ll}if(z){const at=C.texture.type,ft=at===Yn||at===Oi||at===Vs||at===Ws||at===al||at===rl,St=Rt.getClearColor(),vt=Rt.getClearAlpha(),Bt=St.r,Vt=St.g,Ft=St.b;ft?(g[0]=Bt,g[1]=Vt,g[2]=Ft,g[3]=vt,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Bt,_[1]=Vt,_[2]=Ft,_[3]=vt,D.clearBufferiv(D.COLOR,0,_))}else V|=D.COLOR_BUFFER_BIT}N&&(V|=D.DEPTH_BUFFER_BIT),H&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Rt.dispose(),K.dispose(),Dt.dispose(),Et.dispose(),Ke.dispose(),ze.dispose(),k.dispose(),dt.dispose(),Zt.dispose(),$.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",kn),ot.removeEventListener("sessionend",Dl),xi.stop()};function ht(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const w=Pe.autoReset,N=At.enabled,H=At.autoUpdate,V=At.needsUpdate,z=At.type;U(),Pe.autoReset=w,At.enabled=N,At.autoUpdate=H,At.needsUpdate=V,At.type=z}function st(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function tt(w){const N=w.target;N.removeEventListener("dispose",tt),bt(N)}function bt(w){qt(w),Et.remove(w)}function qt(w){const N=Et.get(w).programs;N!==void 0&&(N.forEach(function(H){$.releaseProgram(H)}),w.isShaderMaterial&&$.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,H,V,z,at){N===null&&(N=It);const ft=z.isMesh&&z.matrixWorld.determinant()<0,St=du(w,N,H,V,z);Tt.setMaterial(V,ft);let vt=H.index,Bt=1;if(V.wireframe===!0){if(vt=S.getWireframeAttribute(H),vt===void 0)return;Bt=2}const Vt=H.drawRange,Ft=H.attributes.position;let ie=Vt.start*Bt,Me=(Vt.start+Vt.count)*Bt;at!==null&&(ie=Math.max(ie,at.start*Bt),Me=Math.min(Me,(at.start+at.count)*Bt)),vt!==null?(ie=Math.max(ie,0),Me=Math.min(Me,vt.count)):Ft!=null&&(ie=Math.max(ie,0),Me=Math.min(Me,Ft.count));const Ie=Me-ie;if(Ie<0||Ie===1/0)return;dt.setup(z,V,St,H,vt);let Ee,be=pt;if(vt!==null&&(Ee=P.get(vt),be=Gt,be.setIndex(Ee)),z.isMesh)V.wireframe===!0?(Tt.setLineWidth(V.wireframeLinewidth*je()),be.setMode(D.LINES)):be.setMode(D.TRIANGLES);else if(z.isLine){let zt=V.linewidth;zt===void 0&&(zt=1),Tt.setLineWidth(zt*je()),z.isLineSegments?be.setMode(D.LINES):z.isLineLoop?be.setMode(D.LINE_LOOP):be.setMode(D.LINE_STRIP)}else z.isPoints?be.setMode(D.POINTS):z.isSprite&&be.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))be.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const zt=z._multiDrawStarts,Le=z._multiDrawCounts,oe=z._multiDrawCount,pn=vt?P.get(vt).bytesPerElement:1,Hi=Et.get(V).currentProgram.getUniforms();for(let mn=0;mn<oe;mn++)Hi.setValue(D,"_gl_DrawID",mn),be.render(zt[mn]/pn,Le[mn])}else if(z.isInstancedMesh)be.renderInstances(ie,Ie,z.count);else if(H.isInstancedBufferGeometry){const zt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Le=Math.min(H.instanceCount,zt);be.renderInstances(ie,Ie,Le)}else be.render(ie,Ie)};function Te(w,N,H){w.transparent===!0&&w.side===Xe&&w.forceSinglePass===!1?(w.side=cn,w.needsUpdate=!0,ta(w,N,H),w.side=mi,w.needsUpdate=!0,ta(w,N,H),w.side=Xe):ta(w,N,H)}this.compile=function(w,N,H=null){H===null&&(H=w),m=Dt.get(H),m.init(N),x.push(m),H.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),w!==H&&w.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights();const V=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const at=z.material;if(at)if(Array.isArray(at))for(let ft=0;ft<at.length;ft++){const St=at[ft];Te(St,H,z),V.add(St)}else Te(at,H,z),V.add(at)}),m=x.pop(),V},this.compileAsync=function(w,N,H=null){const V=this.compile(w,N,H);return new Promise(z=>{function at(){if(V.forEach(function(ft){Et.get(ft).currentProgram.isReady()&&V.delete(ft)}),V.size===0){z(w);return}setTimeout(at,10)}Kt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let pe=null;function qn(w){pe&&pe(w)}function kn(){xi.stop()}function Dl(){xi.start()}const xi=new Wh;xi.setAnimationLoop(qn),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(w){pe=w,ot.setAnimationLoop(w),w===null?xi.stop():xi.start()},ot.addEventListener("sessionstart",kn),ot.addEventListener("sessionend",Dl),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(N),N=ot.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,N,C),m=Dt.get(w,x.length),m.init(N),x.push(m),it.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Re.setFromProjectionMatrix(it,Vn,N.reversedDepth),Q=this.localClippingEnabled,fe=lt.init(this.clippingPlanes,Q),p=K.get(w,v.length),p.init(),v.push(p),ot.enabled===!0&&ot.isPresenting===!0){const at=M.xr.getDepthSensingMesh();at!==null&&rr(at,N,-1/0,M.sortObjects)}rr(w,N,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(ct,mt),ae=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,ae&&Rt.addToRenderList(p,w),this.info.render.frame++,fe===!0&&lt.beginShadows();const H=m.state.shadowsArray;At.render(H,w,N),fe===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=p.opaque,z=p.transmissive;if(m.setupLights(),N.isArrayCamera){const at=N.cameras;if(z.length>0)for(let ft=0,St=at.length;ft<St;ft++){const vt=at[ft];Ul(V,z,w,vt)}ae&&Rt.render(w);for(let ft=0,St=at.length;ft<St;ft++){const vt=at[ft];Il(p,w,vt,vt.viewport)}}else z.length>0&&Ul(V,z,w,N),ae&&Rt.render(w),Il(p,w,N);C!==null&&A===0&&($t.updateMultisampleRenderTarget(C),$t.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(M,w,N),dt.resetDefaultState(),b=-1,y=null,x.pop(),x.length>0?(m=x[x.length-1],fe===!0&&lt.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function rr(w,N,H,V){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Re.intersectsSprite(w)){V&&Xt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(it);const ft=k.update(w),St=w.material;St.visible&&p.push(w,ft,St,H,Xt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Re.intersectsObject(w))){const ft=k.update(w),St=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Xt.copy(w.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Xt.copy(ft.boundingSphere.center)),Xt.applyMatrix4(w.matrixWorld).applyMatrix4(it)),Array.isArray(St)){const vt=ft.groups;for(let Bt=0,Vt=vt.length;Bt<Vt;Bt++){const Ft=vt[Bt],ie=St[Ft.materialIndex];ie&&ie.visible&&p.push(w,ft,ie,H,Xt.z,Ft)}}else St.visible&&p.push(w,ft,St,H,Xt.z,null)}}const at=w.children;for(let ft=0,St=at.length;ft<St;ft++)rr(at[ft],N,H,V)}function Il(w,N,H,V){const z=w.opaque,at=w.transmissive,ft=w.transparent;m.setupLightsView(H),fe===!0&&lt.setGlobalState(M.clippingPlanes,H),V&&Tt.viewport(L.copy(V)),z.length>0&&Qs(z,N,H),at.length>0&&Qs(at,N,H),ft.length>0&&Qs(ft,N,H),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Ul(w,N,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[V.id]===void 0&&(m.state.transmissionRenderTarget[V.id]=new Cn(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?Xn:Yn,minFilter:Ui,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const at=m.state.transmissionRenderTarget[V.id],ft=V.viewport||L;at.setSize(ft.z*M.transmissionResolutionScale,ft.w*M.transmissionResolutionScale);const St=M.getRenderTarget(),vt=M.getActiveCubeFace(),Bt=M.getActiveMipmapLevel();M.setRenderTarget(at),M.getClearColor(G),W=M.getClearAlpha(),W<1&&M.setClearColor(16777215,.5),M.clear(),ae&&Rt.render(H);const Vt=M.toneMapping;M.toneMapping=fi;const Ft=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),m.setupLightsView(V),fe===!0&&lt.setGlobalState(M.clippingPlanes,V),Qs(w,H,V),$t.updateMultisampleRenderTarget(at),$t.updateRenderTargetMipmap(at),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Me=0,Ie=N.length;Me<Ie;Me++){const Ee=N[Me],be=Ee.object,zt=Ee.geometry,Le=Ee.material,oe=Ee.group;if(Le.side===Xe&&be.layers.test(V.layers)){const pn=Le.side;Le.side=cn,Le.needsUpdate=!0,Nl(be,H,V,zt,Le,oe),Le.side=pn,Le.needsUpdate=!0,ie=!0}}ie===!0&&($t.updateMultisampleRenderTarget(at),$t.updateRenderTargetMipmap(at))}M.setRenderTarget(St,vt,Bt),M.setClearColor(G,W),Ft!==void 0&&(V.viewport=Ft),M.toneMapping=Vt}function Qs(w,N,H){const V=N.isScene===!0?N.overrideMaterial:null;for(let z=0,at=w.length;z<at;z++){const ft=w[z],St=ft.object,vt=ft.geometry,Bt=ft.group;let Vt=ft.material;Vt.allowOverride===!0&&V!==null&&(Vt=V),St.layers.test(H.layers)&&Nl(St,N,H,vt,Vt,Bt)}}function Nl(w,N,H,V,z,at){w.onBeforeRender(M,N,H,V,z,at),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(M,N,H,V,w,at),z.transparent===!0&&z.side===Xe&&z.forceSinglePass===!1?(z.side=cn,z.needsUpdate=!0,M.renderBufferDirect(H,N,V,z,w,at),z.side=mi,z.needsUpdate=!0,M.renderBufferDirect(H,N,V,z,w,at),z.side=Xe):M.renderBufferDirect(H,N,V,z,w,at),w.onAfterRender(M,N,H,V,z,at)}function ta(w,N,H){N.isScene!==!0&&(N=It);const V=Et.get(w),z=m.state.lights,at=m.state.shadowsArray,ft=z.state.version,St=$.getParameters(w,z.state,at,N,H),vt=$.getProgramCacheKey(St);let Bt=V.programs;V.environment=w.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(w.isMeshStandardMaterial?ze:Ke).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Bt===void 0&&(w.addEventListener("dispose",tt),Bt=new Map,V.programs=Bt);let Vt=Bt.get(vt);if(Vt!==void 0){if(V.currentProgram===Vt&&V.lightsStateVersion===ft)return zl(w,St),Vt}else St.uniforms=$.getUniforms(w),w.onBeforeCompile(St,M),Vt=$.acquireProgram(St,vt),Bt.set(vt,Vt),V.uniforms=St.uniforms;const Ft=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ft.clippingPlanes=lt.uniform),zl(w,St),V.needsLights=pu(w),V.lightsStateVersion=ft,V.needsLights&&(Ft.ambientLightColor.value=z.state.ambient,Ft.lightProbe.value=z.state.probe,Ft.directionalLights.value=z.state.directional,Ft.directionalLightShadows.value=z.state.directionalShadow,Ft.spotLights.value=z.state.spot,Ft.spotLightShadows.value=z.state.spotShadow,Ft.rectAreaLights.value=z.state.rectArea,Ft.ltc_1.value=z.state.rectAreaLTC1,Ft.ltc_2.value=z.state.rectAreaLTC2,Ft.pointLights.value=z.state.point,Ft.pointLightShadows.value=z.state.pointShadow,Ft.hemisphereLights.value=z.state.hemi,Ft.directionalShadowMap.value=z.state.directionalShadowMap,Ft.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ft.spotShadowMap.value=z.state.spotShadowMap,Ft.spotLightMatrix.value=z.state.spotLightMatrix,Ft.spotLightMap.value=z.state.spotLightMap,Ft.pointShadowMap.value=z.state.pointShadowMap,Ft.pointShadowMatrix.value=z.state.pointShadowMatrix),V.currentProgram=Vt,V.uniformsList=null,Vt}function Fl(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=Ga.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function zl(w,N){const H=Et.get(w);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function du(w,N,H,V,z){N.isScene!==!0&&(N=It),$t.resetTextureUnits();const at=N.fog,ft=V.isMeshStandardMaterial?N.environment:null,St=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:xs,vt=(V.isMeshStandardMaterial?ze:Ke).get(V.envMap||ft),Bt=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Vt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ft=!!H.morphAttributes.position,ie=!!H.morphAttributes.normal,Me=!!H.morphAttributes.color;let Ie=fi;V.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ie=M.toneMapping);const Ee=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,be=Ee!==void 0?Ee.length:0,zt=Et.get(V),Le=m.state.lights;if(fe===!0&&(Q===!0||w!==y)){const an=w===y&&V.id===b;lt.setState(V,w,an)}let oe=!1;V.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Le.state.version||zt.outputColorSpace!==St||z.isBatchedMesh&&zt.batching===!1||!z.isBatchedMesh&&zt.batching===!0||z.isBatchedMesh&&zt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&zt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&zt.instancing===!1||!z.isInstancedMesh&&zt.instancing===!0||z.isSkinnedMesh&&zt.skinning===!1||!z.isSkinnedMesh&&zt.skinning===!0||z.isInstancedMesh&&zt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&zt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&zt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&zt.instancingMorph===!1&&z.morphTexture!==null||zt.envMap!==vt||V.fog===!0&&zt.fog!==at||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==lt.numPlanes||zt.numIntersection!==lt.numIntersection)||zt.vertexAlphas!==Bt||zt.vertexTangents!==Vt||zt.morphTargets!==Ft||zt.morphNormals!==ie||zt.morphColors!==Me||zt.toneMapping!==Ie||zt.morphTargetsCount!==be)&&(oe=!0):(oe=!0,zt.__version=V.version);let pn=zt.currentProgram;oe===!0&&(pn=ta(V,N,z));let Hi=!1,mn=!1,As=!1;const De=pn.getUniforms(),Sn=zt.uniforms;if(Tt.useProgram(pn.program)&&(Hi=!0,mn=!0,As=!0),V.id!==b&&(b=V.id,mn=!0),Hi||y!==w){Tt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),De.setValue(D,"projectionMatrix",w.projectionMatrix),De.setValue(D,"viewMatrix",w.matrixWorldInverse);const un=De.map.cameraPosition;un!==void 0&&un.setValue(D,yt.setFromMatrixPosition(w.matrixWorld)),Ht.logarithmicDepthBuffer&&De.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&De.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,mn=!0,As=!0)}if(z.isSkinnedMesh){De.setOptional(D,z,"bindMatrix"),De.setOptional(D,z,"bindMatrixInverse");const an=z.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),De.setValue(D,"boneTexture",an.boneTexture,$t))}z.isBatchedMesh&&(De.setOptional(D,z,"batchingTexture"),De.setValue(D,"batchingTexture",z._matricesTexture,$t),De.setOptional(D,z,"batchingIdTexture"),De.setValue(D,"batchingIdTexture",z._indirectTexture,$t),De.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&De.setValue(D,"batchingColorTexture",z._colorsTexture,$t));const bn=H.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&rt.update(z,H,pn),(mn||zt.receiveShadow!==z.receiveShadow)&&(zt.receiveShadow=z.receiveShadow,De.setValue(D,"receiveShadow",z.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Sn.envMap.value=vt,Sn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(Sn.envMapIntensity.value=N.environmentIntensity),mn&&(De.setValue(D,"toneMappingExposure",M.toneMappingExposure),zt.needsLights&&fu(Sn,As),at&&V.fog===!0&&nt.refreshFogUniforms(Sn,at),nt.refreshMaterialUniforms(Sn,V,X,j,m.state.transmissionRenderTarget[w.id]),Ga.upload(D,Fl(zt),Sn,$t)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ga.upload(D,Fl(zt),Sn,$t),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&De.setValue(D,"center",z.center),De.setValue(D,"modelViewMatrix",z.modelViewMatrix),De.setValue(D,"normalMatrix",z.normalMatrix),De.setValue(D,"modelMatrix",z.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const an=V.uniformsGroups;for(let un=0,or=an.length;un<or;un++){const vi=an[un];Zt.update(vi,pn),Zt.bind(vi,pn)}}return pn}function fu(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function pu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,N,H){const V=Et.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Et.get(w.texture).__webglTexture=N,Et.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){const H=Et.get(w);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0};const mu=D.createFramebuffer();this.setRenderTarget=function(w,N=0,H=0){C=w,E=N,A=H;let V=!0,z=null,at=!1,ft=!1;if(w){const vt=Et.get(w);if(vt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(D.FRAMEBUFFER,null),V=!1;else if(vt.__webglFramebuffer===void 0)$t.setupRenderTarget(w);else if(vt.__hasExternalTextures)$t.rebindTextures(w,Et.get(w.texture).__webglTexture,Et.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ft=w.depthTexture;if(vt.__boundDepthTexture!==Ft){if(Ft!==null&&Et.has(Ft)&&(w.width!==Ft.image.width||w.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(w)}}const Bt=w.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(ft=!0);const Vt=Et.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Vt[N])?z=Vt[N][H]:z=Vt[N],at=!0):w.samples>0&&$t.useMultisampledRTT(w)===!1?z=Et.get(w).__webglMultisampledFramebuffer:Array.isArray(Vt)?z=Vt[H]:z=Vt,L.copy(w.viewport),I.copy(w.scissor),F=w.scissorTest}else L.copy(Ut).multiplyScalar(X).floor(),I.copy(Qt).multiplyScalar(X).floor(),F=we;if(H!==0&&(z=mu),Tt.bindFramebuffer(D.FRAMEBUFFER,z)&&V&&Tt.drawBuffers(w,z),Tt.viewport(L),Tt.scissor(I),Tt.setScissorTest(F),at){const vt=Et.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,vt.__webglTexture,H)}else if(ft){const vt=N;for(let Bt=0;Bt<w.textures.length;Bt++){const Vt=Et.get(w.textures[Bt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Bt,Vt.__webglTexture,H,vt)}}else if(w!==null&&H!==0){const vt=Et.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vt.__webglTexture,H)}b=-1},this.readRenderTargetPixels=function(w,N,H,V,z,at,ft,St=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Et.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(vt=vt[ft]),vt){Tt.bindFramebuffer(D.FRAMEBUFFER,vt);try{const Bt=w.textures[St],Vt=Bt.format,Ft=Bt.type;if(!Ht.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-V&&H>=0&&H<=w.height-z&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+St),D.readPixels(N,H,V,z,Ct.convert(Vt),Ct.convert(Ft),at))}finally{const Bt=C!==null?Et.get(C).__webglFramebuffer:null;Tt.bindFramebuffer(D.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(w,N,H,V,z,at,ft,St=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Et.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(vt=vt[ft]),vt)if(N>=0&&N<=w.width-V&&H>=0&&H<=w.height-z){Tt.bindFramebuffer(D.FRAMEBUFFER,vt);const Bt=w.textures[St],Vt=Bt.format,Ft=Bt.type;if(!Ht.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ie=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ie),D.bufferData(D.PIXEL_PACK_BUFFER,at.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+St),D.readPixels(N,H,V,z,Ct.convert(Vt),Ct.convert(Ft),0);const Me=C!==null?Et.get(C).__webglFramebuffer:null;Tt.bindFramebuffer(D.FRAMEBUFFER,Me);const Ie=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Qu(D,Ie,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ie),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,at),D.deleteBuffer(ie),D.deleteSync(Ie),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,H=0){const V=Math.pow(2,-H),z=Math.floor(w.image.width*V),at=Math.floor(w.image.height*V),ft=N!==null?N.x:0,St=N!==null?N.y:0;$t.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,ft,St,z,at),Tt.unbindTexture()};const gu=D.createFramebuffer(),_u=D.createFramebuffer();this.copyTextureToTexture=function(w,N,H=null,V=null,z=0,at=null){at===null&&(z!==0?(qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=z,z=0):at=0);let ft,St,vt,Bt,Vt,Ft,ie,Me,Ie;const Ee=w.isCompressedTexture?w.mipmaps[at]:w.image;if(H!==null)ft=H.max.x-H.min.x,St=H.max.y-H.min.y,vt=H.isBox3?H.max.z-H.min.z:1,Bt=H.min.x,Vt=H.min.y,Ft=H.isBox3?H.min.z:0;else{const bn=Math.pow(2,-z);ft=Math.floor(Ee.width*bn),St=Math.floor(Ee.height*bn),w.isDataArrayTexture?vt=Ee.depth:w.isData3DTexture?vt=Math.floor(Ee.depth*bn):vt=1,Bt=0,Vt=0,Ft=0}V!==null?(ie=V.x,Me=V.y,Ie=V.z):(ie=0,Me=0,Ie=0);const be=Ct.convert(N.format),zt=Ct.convert(N.type);let Le;N.isData3DTexture?($t.setTexture3D(N,0),Le=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?($t.setTexture2DArray(N,0),Le=D.TEXTURE_2D_ARRAY):($t.setTexture2D(N,0),Le=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);const oe=D.getParameter(D.UNPACK_ROW_LENGTH),pn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Hi=D.getParameter(D.UNPACK_SKIP_PIXELS),mn=D.getParameter(D.UNPACK_SKIP_ROWS),As=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ee.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ee.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Bt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Vt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ft);const De=w.isDataArrayTexture||w.isData3DTexture,Sn=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){const bn=Et.get(w),an=Et.get(N),un=Et.get(bn.__renderTarget),or=Et.get(an.__renderTarget);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,un.__webglFramebuffer),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,or.__webglFramebuffer);for(let vi=0;vi<vt;vi++)De&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Et.get(w).__webglTexture,z,Ft+vi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Et.get(N).__webglTexture,at,Ie+vi)),D.blitFramebuffer(Bt,Vt,ft,St,ie,Me,ft,St,D.DEPTH_BUFFER_BIT,D.NEAREST);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||Et.has(w)){const bn=Et.get(w),an=Et.get(N);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,gu),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,_u);for(let un=0;un<vt;un++)De?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bn.__webglTexture,z,Ft+un):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,bn.__webglTexture,z),Sn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,an.__webglTexture,at,Ie+un):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,an.__webglTexture,at),z!==0?D.blitFramebuffer(Bt,Vt,ft,St,ie,Me,ft,St,D.COLOR_BUFFER_BIT,D.NEAREST):Sn?D.copyTexSubImage3D(Le,at,ie,Me,Ie+un,Bt,Vt,ft,St):D.copyTexSubImage2D(Le,at,ie,Me,Bt,Vt,ft,St);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Sn?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Le,at,ie,Me,Ie,ft,St,vt,be,zt,Ee.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(Le,at,ie,Me,Ie,ft,St,vt,be,Ee.data):D.texSubImage3D(Le,at,ie,Me,Ie,ft,St,vt,be,zt,Ee):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,at,ie,Me,ft,St,be,zt,Ee.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,at,ie,Me,Ee.width,Ee.height,be,Ee.data):D.texSubImage2D(D.TEXTURE_2D,at,ie,Me,ft,St,be,zt,Ee);D.pixelStorei(D.UNPACK_ROW_LENGTH,oe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,pn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Hi),D.pixelStorei(D.UNPACK_SKIP_ROWS,mn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,As),at===0&&N.generateMipmaps&&D.generateMipmap(Le),Tt.unbindTexture()},this.initRenderTarget=function(w){Et.get(w).__webglFramebuffer===void 0&&$t.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?$t.setTextureCube(w,0):w.isData3DTexture?$t.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?$t.setTexture2DArray(w,0):$t.setTexture2D(w,0),Tt.unbindTexture()},this.resetState=function(){E=0,A=0,C=null,Tt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}const Ha={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Es{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Tg=new yl(-1,1,1,-1,0,1);class Eg extends Be{constructor(){super(),this.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new de([0,2,0,0,2,0],2))}}const Ag=new Eg;class bl{constructor(t){this._mesh=new ce(Ag,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Tg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Rg extends Es{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Fe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ks.clone(t.uniforms),this.material=new Fe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new bl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Yc extends Es{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),i=t.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),i.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(s.EQUAL,1,4294967295),i.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),i.buffers.stencil.setLocked(!0)}}class Cg extends Es{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Pg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Lt);this._width=n.width,this._height=n.height,e=new Cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Rg(Ha),this.copyPass.material.blending=ii,this.clock=new Od}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,i=this.passes.length;s<i;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Yc!==void 0&&(r instanceof Yc?n=!0:r instanceof Cg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Lg extends Es{constructor(t,e,n=null,s=null,i=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new J}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let i,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(i=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const Dg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new J(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ms extends Es{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Lt(t.x,t.y):new Lt(256,256),this.clearColor=new J(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Cn(i,r,{type:Xn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new Cn(i,r,{type:Xn});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new Cn(i,r,{type:Xn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),i=Math.round(i/2),r=Math.round(r/2)}const o=Dg;this.highPassUniforms=Ks.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Lt(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ks.clone(Ha.uniforms),this.blendMaterial=new Fe({uniforms:this.copyUniforms,vertexShader:Ha.vertexShader,fragmentShader:Ha.fragmentShader,blending:fn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new J,this._oldClearAlpha=1,this._basic=new zi,this._fsQuad=new bl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(n,s),this.renderTargetsVertical[i].setSize(n,s),this.separableBlurMaterials[i].uniforms.invSize.value=new Lt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,i){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),i&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ms.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ms.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Fe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Lt(.5,.5)},direction:{value:new Lt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new Fe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ms.BlurDirectionX=new Lt(1,0);Ms.BlurDirectionY=new Lt(0,1);const Pa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Ig extends Es{constructor(){super(),this.uniforms=Ks.clone(Pa.uniforms),this.material=new Dd({name:Pa.name,uniforms:this.uniforms,vertexShader:Pa.vertexShader,fragmentShader:Pa.fragmentShader}),this._fsQuad=new bl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},re.getTransfer(this._outputColorSpace)===xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===_h?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===il?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===yh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Sh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Mh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Zh=Math.sqrt(3),Ug=.5*(Zh-1),ks=(3-Zh)/6,qc=a=>Math.floor(a)|0,Kc=new Float64Array([1,1,-1,1,1,-1,-1,-1,1,0,-1,0,1,0,-1,0,0,1,0,-1,0,1,0,-1]);function Ng(a=Math.random){const t=Fg(a),e=new Float64Array(t).map(s=>Kc[s%12*2]),n=new Float64Array(t).map(s=>Kc[s%12*2+1]);return function(i,r){let o=0,l=0,c=0;const u=(i+r)*Ug,h=qc(i+u),f=qc(r+u),d=(h+f)*ks,g=h-d,_=f-d,p=i-g,m=r-_;let v,x;p>m?(v=1,x=0):(v=0,x=1);const M=p-v+ks,T=m-x+ks,E=p-1+2*ks,A=m-1+2*ks,C=h&255,b=f&255;let y=.5-p*p-m*m;if(y>=0){const F=C+t[b],G=e[F],W=n[F];y*=y,o=y*y*(G*p+W*m)}let L=.5-M*M-T*T;if(L>=0){const F=C+v+t[b+x],G=e[F],W=n[F];L*=L,l=L*L*(G*M+W*T)}let I=.5-E*E-A*A;if(I>=0){const F=C+1+t[b+1],G=e[F],W=n[F];I*=I,c=I*I*(G*E+W*A)}return 70*(o+l+c)}}function Fg(a){const e=new Uint8Array(512);for(let n=0;n<512/2;n++)e[n]=n;for(let n=0;n<512/2-1;n++){const s=n+~~(a()*(256-n)),i=e[n];e[n]=e[s],e[s]=i}for(let n=256;n<512;n++)e[n]=e[n-256];return e}function zg(a,t=!1){const e=a[0].index!==null,n=new Set(Object.keys(a[0].attributes)),s=new Set(Object.keys(a[0].morphAttributes)),i={},r={},o=a[0].morphTargetsRelative,l=new Be;let c=0;for(let u=0;u<a.length;++u){const h=a[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;i[d]===void 0&&(i[d]=[]),i[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0;const h=[];for(let f=0;f<a.length;++f){const d=a[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=a[f].attributes.position.count}l.setIndex(h)}for(const u in i){const h=Zc(i[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in r){const h=r[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let _=0;_<r[u].length;++_)d.push(r[u][_][f]);const g=Zc(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Zc(a){let t,e,n,s=-1,i=0;for(let c=0;c<a.length;++c){const u=a[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=u.count*e}const r=new t(i),o=new Ne(r,e,n);let l=0;for(let c=0;c<a.length;++c){const u=a[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<e;g++){const _=u.getComponent(f,g);o.setComponent(f+h,g,_)}}else r.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}const Pt=Math.PI*2,te=(a,t,e)=>Math.max(t,Math.min(e,a)),se=a=>te(a,0,1),Yt=(a,t,e)=>a+(t-a)*e,Ve=(a,t,e)=>{const n=se((e-a)/(t-a));return n*n*(3-2*n)},kg=a=>a*a*a*(a*(a*6-15)+10),fs=a=>1-Math.pow(1-se(a),3),jh=a=>{const t=se(a);return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2},xn=(a,t,e,n)=>Yt(a,t,1-Math.exp(-e*n)),Mn=(a,t,e,n)=>{const s=Math.atan2(Math.sin(t-a),Math.cos(t-a));return a+s*(1-Math.exp(-e*n))};class Qe{s;constructor(t){if(typeof t=="string"){let e=2166136261;for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);t=e>>>0}this.s=t>>>0}next(){let t=this.s+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+this.next()*(e-t)}int(t,e){return Math.floor(this.range(t,e+1))}chance(t){return this.next()<t}pick(t){return t[Math.floor(this.next()*t.length)]}sign(){return this.next()<.5?-1:1}}function Og(a,t,e){if(t<=a[0].t)return a[0][e]??0;const n=a[a.length-1];if(t>=n.t)return n[e]??0;for(let s=0;s<a.length-1;s++){const i=a[s],r=a[s+1];if(t>=i.t&&t<=r.t){const o=(t-i.t)/Math.max(1e-4,r.t-i.t),l=o*o*(3-2*o);return Yt(i[e]??0,r[e]??0,l)}}return n[e]??0}function Os(a){const t=Math.max(0,Math.floor(a));return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}const O={GRASS_TOP:0,GRASS_SIDE:1,DIRT:2,STONE:3,SNOW:4,SNOW_SIDE:5,AUTUMN_TOP:6,AUTUMN_SIDE:7,SAND:8,GRAVEL:9,PATH:10,MUD:11,ARENA:12,MOSS:13,BASALT:14,RIVERBED:15,LOG_SIDE:16,LOG_TOP:17,LEAF_GREEN:18,LEAF_RED:19,LEAF_GOLD:20,LEAF_PINE:21,LEAF_PINE_SNOW:22,PLANKS:23,BRICK:24,BLANK:25,CLOTH:26,ROOF:27,BONE:28,BARK_ANCIENT:29,LEAF_ANCIENT:30,RUNE:31,GRASS_BLADE:32,REED:33,FLOWER_GOLD:34,FLOWER_CYAN:35,FLOWER_RED:36,VINE:37,EMBER_BASALT:38,BANNER:39,GOLD:40,STONE_DARK:41,LEAF_AUTUMN_DARK:42},le=(a,t,e,n)=>({top:a,side:t,bottom:e,material:"atlas",tint:n}),Xr={grass:le(O.GRASS_TOP,O.GRASS_SIDE,O.DIRT),dirt:le(O.DIRT,O.DIRT,O.DIRT),stone:le(O.STONE,O.STONE,O.STONE),stone_dark:le(O.STONE_DARK,O.STONE_DARK,O.STONE_DARK),snow:le(O.SNOW,O.SNOW_SIDE,O.STONE),sand:le(O.SAND,O.SAND,O.SAND),path:le(O.PATH,O.DIRT,O.DIRT),gravel:le(O.GRAVEL,O.GRAVEL,O.GRAVEL),mud:le(O.MUD,O.MUD,O.MUD),riverbed:le(O.RIVERBED,O.RIVERBED,O.RIVERBED),autumn:le(O.AUTUMN_TOP,O.AUTUMN_SIDE,O.DIRT),arena:le(O.ARENA,O.BRICK,O.STONE),brick:le(O.BRICK,O.BRICK,O.BRICK),moss:le(O.MOSS,O.STONE,O.STONE),basalt:le(O.BASALT,O.BASALT,O.BASALT),ember:le(O.EMBER_BASALT,O.BASALT,O.BASALT),rune:le(O.RUNE,O.BRICK,O.STONE),log:le(O.LOG_TOP,O.LOG_SIDE,O.LOG_TOP),ancient_log:le(O.LOG_TOP,O.BARK_ANCIENT,O.LOG_TOP),leaf_green:le(O.LEAF_GREEN,O.LEAF_GREEN,O.LEAF_GREEN),leaf_red:le(O.LEAF_RED,O.LEAF_RED,O.LEAF_RED),leaf_gold:le(O.LEAF_GOLD,O.LEAF_GOLD,O.LEAF_GOLD),leaf_dark_red:le(O.LEAF_AUTUMN_DARK,O.LEAF_AUTUMN_DARK,O.LEAF_AUTUMN_DARK),pine:le(O.LEAF_PINE,O.LEAF_PINE,O.LEAF_PINE),pine_snow:le(O.LEAF_PINE_SNOW,O.LEAF_PINE_SNOW,O.LEAF_PINE_SNOW),ancient_leaf:le(O.LEAF_ANCIENT,O.LEAF_ANCIENT,O.LEAF_ANCIENT),planks:le(O.PLANKS,O.PLANKS,O.PLANKS),cloth:le(O.CLOTH,O.CLOTH,O.CLOTH),roof:le(O.ROOF,O.ROOF,O.ROOF),banner:le(O.BANNER,O.BANNER,O.BANNER),bone:le(O.BONE,O.BONE,O.BONE),gold:le(O.GOLD,O.GOLD,O.GOLD),cyan_crystal:{top:0,side:0,bottom:0,material:"cyanCrystal",shadow:!1},ember_crystal:{top:0,side:0,bottom:0,material:"emberCrystal",shadow:!1},lantern:{top:0,side:0,bottom:0,material:"lantern",shadow:!1}};class Bg{d;rng;constructor(t){this.d=new Uint8ClampedArray(256*4),this.rng=new Qe(t)}set(t,e,n,s=0,i=255){if(t<0||e<0||t>=16||e>=16)return;const r=typeof n=="string"?Gg(n):n,o=s?Math.round(this.rng.range(-s,s)):0,l=(e*16+t)*4;this.d[l]=Math.max(0,Math.min(255,r[0]+o)),this.d[l+1]=Math.max(0,Math.min(255,r[1]+o)),this.d[l+2]=Math.max(0,Math.min(255,r[2]+o)),this.d[l+3]=i}fill(t,e,n=5){for(let s=0;s<16;s++)for(let i=0;i<16;i++){let r;if(e){let o=this.rng.next(),l=0;for(;l<t.length-1&&o>e[l];)o-=e[l],l++;r=t[l]}else r=this.rng.pick(t);this.set(i,s,r,n)}}rect(t,e,n,s,i,r=4,o=255){for(let l=e;l<e+s;l++)for(let c=t;c<t+n;c++)this.set(c,l,i,r,o)}speckle(t,e,n=6){for(let s=0;s<e;s++)this.set(this.rng.int(0,15),this.rng.int(0,15),t,n)}clear(){this.d.fill(0)}}const _e={grass:["#628f3e","#6f9d46","#558236","#7ba34d","#4c7734"],dirt:["#6e4c34","#7c583b","#60432f","#8a6544","#54392a"],stone:["#7a807d","#878d89","#6d7472","#929894","#5d6564"],snow:["#eef3f0","#dce7e6","#cbdadb","#f7faf5"],autumn:["#a95a2b","#bf6d30","#914524","#cf8640","#7d3a24"],sand:["#ccb67e","#dcc58d","#bba36e","#a78f60"],gravel:["#8b8c83","#777e77","#9c9788","#666d69","#b1a891"],path:["#89765a","#9a8665","#786a55","#a48d68","#665b4b"],mud:["#4d3b2c","#5c4633","#3e3027","#6a523b"],riverbed:["#506c65","#5d7c70","#435f5b","#6b8677","#3b5552"],arena:["#5f6361","#6f716b","#525a59","#7e7c70","#474f52"],brick:["#777d7a","#888b82","#626b6b","#95968a"],basalt:["#2b2e35","#353942","#20242b","#41444d"],ember:["#2d2a2f","#393238","#221f26"],bark:["#5b3d29","#6e4b31","#493120","#80603e","#3f2b1d"],planks:["#96714b","#a47d53","#84613f","#b18a5d","#755538"],cloth:["#8a2f25","#9e3a2c","#74251f","#b24b35"],roof:["#7a2923","#92392c","#64211f","#a74b36"],arenaDark:["#4a5156","#565d61","#3e464c","#636867"],gold:["#c49a52","#dbb56b","#a47d3d","#f0cf83"],bone:["#cbc2a8","#dfd7bc","#b1a78d","#eee6cf"]};function Gg(a){const t=a.replace("#","");return[parseInt(t.slice(0,2),16),parseInt(t.slice(2,4),16),parseInt(t.slice(4,6),16)]}const Wt={};Wt[O.GRASS_TOP]=a=>{a.fill(_e.grass,[.3,.25,.2,.15,.1],5),a.speckle("#87ad56",18,5),a.speckle("#3d692d",15,4)};Wt[O.GRASS_SIDE]=a=>{a.fill(_e.dirt,[.35,.25,.2,.12,.08],5);const t=[3,4,2,4,3,4,2,3,4,3,5,3,4,2,4,3];for(let e=0;e<16;e++)for(let n=0;n<t[e];n++)a.set(e,n,a.rng.pick(_e.grass),5);a.speckle("#8a6544",12,5)};Wt[O.DIRT]=a=>{a.fill(_e.dirt,[.35,.25,.2,.12,.08],5),a.speckle("#92704e",14,5),a.speckle("#4f3627",12,4)};Wt[O.STONE]=a=>{a.fill(_e.stone,[.3,.25,.2,.15,.1],4);for(let t=2;t<8;t++)a.set(t,4+Math.floor(Math.sin(t*1.4)*1.5),"#4e5655",4);for(let t=5;t<12;t++)a.set(8,t,"#565f5e",4);a.speckle("#a3a8a1",7,4)};Wt[O.SNOW]=a=>{a.fill(_e.snow,[.45,.3,.15,.1],3),a.speckle("#bfd2d8",15,3),a.speckle("#ffffff",10,0)};Wt[O.SNOW_SIDE]=a=>{a.fill(_e.stone,[.4,.25,.2,.15],4);const t=[4,5,3,5,4,6,3,5,4,5,3,4,6,3,5,4];for(let e=0;e<16;e++)for(let n=0;n<t[e];n++)a.set(e,n,a.rng.pick(_e.snow),3)};Wt[O.AUTUMN_TOP]=a=>{a.fill(_e.autumn,[.3,.25,.2,.15,.1],5),a.speckle("#dca052",18,6),a.speckle("#6d3424",16,5)};Wt[O.AUTUMN_SIDE]=a=>{a.fill(_e.dirt,[.25,.2,.2,.2,.15],5);for(let t=0;t<16;t++){const e=2+Math.floor(a.rng.next()*4);for(let n=0;n<e;n++)a.set(t,n,a.rng.pick(_e.autumn),5)}a.speckle("#b98a50",8,4)};Wt[O.SAND]=a=>{a.fill(_e.sand,[.3,.25,.2,.1],5);for(let t=2;t<16;t+=4)for(let e=0;e<16;e++)(e+t)%5!==0&&a.set(e,t,"#b9a26d",3);a.speckle("#efdda8",10,2)};Wt[O.GRAVEL]=a=>{a.fill(_e.gravel,[.28,.24,.2,.15,.13],7);for(let t=0;t<12;t++)a.rect(a.rng.int(0,14),a.rng.int(0,14),2,1,a.rng.pick(["#b9b3a0","#6a716e","#96978a"]),4)};Wt[O.PATH]=a=>{a.fill(_e.path,[.3,.25,.2,.15,.1],5),a.speckle("#b7a37e",12,4),a.speckle("#5d5244",12,4),a.rect(2,11,3,1,"#b4a27d",5),a.rect(10,3,2,2,"#a89673",5)};Wt[O.MUD]=a=>{a.fill(_e.mud,[.35,.25,.2,.2],4);for(let t=1;t<16;t+=5)a.rect(t,5+t%3,3,1,"#2e2720",3);a.speckle("#7d6245",8,4)};Wt[O.ARENA]=a=>{a.fill(_e.arena,[.32,.25,.2,.15,.08],4),a.rect(0,0,16,1,"#3e4648",4),a.rect(0,0,1,16,"#3f484a",4),a.rect(8,1,1,15,"#464e4f",4),a.rect(1,8,14,1,"#474f50",4),a.rect(3,3,3,1,"#8b8879",4),a.speckle("#7e8a74",12,5)};Wt[O.MOSS]=a=>{a.fill(_e.stone,[.35,.25,.2,.1,.1],4);for(let t=0;t<70;t++){const e=a.rng.int(0,15),n=a.rng.int(0,15);(e+n>12||a.rng.chance(.5))&&a.set(e,n,a.rng.pick(["#597540","#6e8a4d","#486137","#849a59"]),5)}a.rect(0,0,16,1,"#68854a",4)};Wt[O.BASALT]=a=>{a.fill(_e.basalt,[.3,.25,.2,.15,.1],4);for(let t=0;t<16;t+=5)a.rect(t,0,1,16,"#1d2027",2);a.speckle("#565a65",10,4),a.speckle("#171a20",10,3)};Wt[O.EMBER_BASALT]=a=>{a.fill(_e.ember,[.35,.25,.25,.15],4);let t=3,e=0;for(let n=0;n<18;n++)a.set(t,e,n%3===0?"#ffd07a":"#ff6b22",0,255),a.rng.chance(.5)?t+=a.rng.sign():e++,t=Math.max(1,Math.min(14,t)),e=Math.min(15,e);a.speckle("#ff9b3d",5,4),a.speckle("#5c5355",10,3)};Wt[O.RIVERBED]=a=>{a.fill(_e.riverbed,[.28,.24,.2,.16,.12],5);for(let t=0;t<10;t++)a.rect(a.rng.int(0,14),a.rng.int(0,14),2,1,"#83948a",4);for(let t=0;t<6;t++)a.rect(a.rng.int(0,14),a.rng.int(0,14),2,1,"#334d4a",4)};Wt[O.LOG_SIDE]=a=>{a.fill(_e.bark,[.3,.25,.2,.15,.1],5);for(const t of[2,5,9,12,14])for(let e=0;e<16;e++)a.rng.chance(.75)&&a.set(t,e,"#3e2b1e",4);a.set(6,5,"#2e2017",0),a.set(7,5,"#2e2017",0),a.set(6,6,"#2e2017",0)};Wt[O.LOG_TOP]=a=>{a.fill(["#b08c60","#c19c6d","#9a7a52"],[.4,.2,.4],4);for(let t=0;t<16;t++)for(let e=0;e<16;e++){const n=Math.hypot(e-7.5,t-7.5);(Math.floor(n)%3===0||n>7)&&a.set(e,t,n>7.4?"#5c3f2b":"#8b6a47",4)}a.rect(7,7,2,2,"#6f5238",3)};function $s(a,t,e=.08){return n=>{n.fill(a,void 0,7);for(let s=0;s<16;s++)for(let i=0;i<16;i++)n.rng.chance(e)?n.set(i,s,n.rng.pick(t),5):n.rng.chance(.08)&&n.set(i,s,"#fff1b8",12,70);n.speckle(t[0],10,5),n.speckle(a[0],10,8)}}Wt[O.LEAF_GREEN]=$s(["#356331","#457a39","#2a502c","#588b43"],["#1d3c24","#23492b"]);Wt[O.LEAF_RED]=$s(["#8c2e20","#ab3b25","#d05a2c","#b34524"],["#5d231d","#76251c"]);Wt[O.LEAF_GOLD]=$s(["#b37b27","#d39b3e","#e3b753","#9a6522"],["#75501d","#8e5c20"],.1);Wt[O.LEAF_AUTUMN_DARK]=$s(["#6b281f","#842f22","#a13d27","#57231c"],["#3e1b1a","#51201b"]);Wt[O.LEAF_PINE]=$s(["#244b3a","#2d5b45","#1a3a31","#3b6c50"],["#112b28","#183a32"],.1);Wt[O.LEAF_PINE_SNOW]=a=>{Wt[O.LEAF_PINE](a);for(let t=0;t<65;t++){const e=a.rng.int(0,15),n=a.rng.int(0,15);a.rng.chance(.55)&&a.set(e,n,a.rng.pick(["#e9f0ec","#d3e1e0","#f7fbf6"]),3)}};Wt[O.LEAF_ANCIENT]=a=>{a.fill(["#2f7665","#398d75","#256355","#4ca088","#72b7a0"],void 0,6),a.speckle("#1c4a44",22,5),a.speckle("#9ad8c4",8,5)};Wt[O.BARK_ANCIENT]=a=>{a.fill(["#4e463b","#5e5545","#403a33","#716550"],[.3,.25,.25,.2],4);for(let t=1;t<16;t+=4)for(let e=0;e<16;e++)a.rng.chance(.6)&&a.set(t,e,"#38332c",3);for(let t=0;t<4;t++)a.set(a.rng.int(3,12),a.rng.int(2,13),"#69d0b4",0)};Wt[O.PLANKS]=a=>{a.fill(_e.planks,[.3,.25,.2,.15,.1],5);for(let t=0;t<16;t+=4){a.rect(0,t,16,1,"#5a412c",4);const e=t/4%2===0?4:11;a.rect(e,t,1,4,"#5f4630",4)}for(let t=1;t<16;t+=4)for(let e=0;e<16;e++)a.rng.chance(.3)&&a.set(e,t+a.rng.int(0,2),"#b79568",5)};Wt[O.BRICK]=a=>{a.fill(_e.brick,[.3,.25,.2,.15],4);for(let t=0;t<4;t++){a.rect(0,t*4,16,1,"#444c4d",3);const e=t%2===0?[0,8]:[4,12];for(const n of e)a.rect(n,t*4,1,4,"#454d4e",3);for(let n=0;n<2;n++)a.rect(a.rng.int(1,12),t*4+1+a.rng.int(0,1),2,1,"#a2a395",4)}a.speckle("#6c815b",12,5)};Wt[O.CLOTH]=a=>{a.fill(_e.cloth,[.3,.25,.2,.15,.1],5);for(let t=0;t<16;t+=4)a.rect(0,t,16,1,"#67211c",3);for(let t=0;t<16;t+=8)a.rect(t,0,1,16,"#6d231d",3);a.speckle("#d2a75e",4,4)};Wt[O.ROOF]=a=>{a.fill(_e.roof,[.3,.25,.2,.15,.1],5);for(let t=0;t<16;t+=5)a.rect(0,t,16,1,"#4c1b1a",3);for(let t=0;t<16;t+=5)a.rect(t,0,1,16,"#55201c",3);a.speckle("#c16346",9,4)};Wt[O.BANNER]=a=>{a.fill(_e.cloth,[.35,.25,.2,.1,.1],5),a.rect(0,0,16,2,"#c8a25c",4),a.rect(0,14,16,2,"#c8a25c",4);for(let t=5;t<11;t++)for(let e=5;e<11;e++)Math.abs(e-7.5)+Math.abs(t-7.5)<3.6&&a.set(e,t,"#d9b56c",5);a.rect(7,6,2,3,"#8a2f25",2)};Wt[O.GOLD]=a=>{a.fill(_e.gold,[.3,.25,.2,.1],5),a.rect(1,1,14,1,"#f2d58f",4),a.rect(1,1,1,14,"#e5c47a",4),a.rect(2,14,13,1,"#8c6a35",4),a.speckle("#fff0bd",5,0)};Wt[O.RUNE]=a=>{a.fill(_e.arenaDark,[.3,.25,.25,.2],4),a.rect(3,3,10,1,"#b97722",4),a.rect(3,12,10,1,"#b97722",4),a.rect(7,4,2,8,"#ff8b2e",4),a.rect(4,6,3,1,"#d49b3a",4),a.rect(9,9,3,1,"#d49b3a",4),a.rect(5,4,1,4,"#6c5b3a",4),a.rect(10,9,1,4,"#6c5b3a",4),a.speckle("#ffb855",4,0),a.speckle("#30373b",8,3)};Wt[O.STONE_DARK]=a=>{a.fill(_e.arenaDark,[.32,.25,.2,.15,.08],4);for(let t=2;t<7;t++)a.set(t,5+Math.floor(Math.sin(t*1.7)*1.2),"#2c3439",4);for(let t=6;t<13;t++)a.set(9,t,"#343d42",4);a.speckle("#8f8f82",7,4)};Wt[O.BONE]=a=>{a.fill(_e.bone,[.35,.3,.2,.15],4);for(let t=0;t<3;t++){const e=3+t*4;a.rect(0,e,16,1,"#9f9279",4),a.rect(a.rng.int(1,10),e-1,2,1,"#f3ecd8",3)}a.speckle("#8e826c",6,4)};Wt[O.GRASS_BLADE]=a=>{a.clear();const t=["#6f9d46","#7cae50","#5d8e3d","#8fbd5b"],e=[[2,10,4],[5,14,8],[8,11,12],[11,15,15],[13,9,6]];for(const[n,s,i]of e)for(let r=s;r>=2;r--){const o=Math.round(n+(i-n)*((s-r)/(s-2)));a.set(o,r,a.rng.pick(t),7),r<7&&a.set(o+1,r,a.rng.pick(t),7,210)}a.rect(0,15,16,1,"#365f31",5,190)};Wt[O.REED]=a=>{a.clear();for(const t of[3,6,9,12]){const e=1+a.rng.int(0,3);for(let n=e;n<16;n++)a.set(t+Math.round((n<7?1:0)*Math.sin(n)),n,"#78904d",6,230);a.rect(t,e,2,4,"#7b5a35",4,255),a.set(t,e-1,"#a68b5f",4,255)}a.rect(0,15,16,1,"#3e5b3a",5,180)};function wl(a,t){return e=>{e.clear();for(let n=7;n<16;n++)e.set(7+Math.round((n-7)*.15),n,"#5d8a42",6);e.set(6,11,"#6e9d4d",5),e.set(5,10,"#7aaa55",5),e.set(9,12,"#6e9d4d",5),e.set(10,11,"#7aaa55",5);for(let n=3;n<=9;n++)for(let s=4;s<=10;s++){const i=s-7,r=n-6,o=Math.abs(i)+Math.abs(r);o<=3&&o>=1&&e.set(s,n,a,7),o===0&&e.set(s,n,t,4)}}}Wt[O.FLOWER_GOLD]=wl("#e7bd4f","#8f5a25");Wt[O.FLOWER_CYAN]=wl("#7bdccc","#f1f5d2");Wt[O.FLOWER_RED]=wl("#d85a45","#ffe08c");Wt[O.VINE]=a=>{a.clear();for(let t=0;t<16;t++){const e=7+Math.round(Math.sin(t*.5)*1.2);a.set(e,t,"#397761",6,240),t%3===0&&(a.set(e-1,t,"#4f9b7e",6,240),a.set(e+1,t+1,"#69b494",6,240))}};Wt[O.BLANK]=a=>a.fill(["#000000"],[1],0);Wt[O.BARK_ANCIENT]=Wt[O.BARK_ANCIENT];function Hg(){const n=document.createElement("canvas");n.width=n.height=512;const s=n.getContext("2d");s.imageSmoothingEnabled=!1;for(let r=0;r<64;r++){const o=new Bg(`voxel-hunt-tile-${r}`),l=Wt[r];l?l(o):o.fill(["#8c6c9b"],[1],5);const c=document.createElement("canvas");c.width=c.height=16;const u=c.getContext("2d"),h=new ImageData(new Uint8ClampedArray(o.d),16,16);u.putImageData(h,0,0);const f=r%8,d=Math.floor(r/8);s.drawImage(c,0,0,16,16,f*64,d*64,64,64)}const i=new Xo(n);return i.colorSpace=tn,i.magFilter=hn,i.minFilter=hn,i.generateMipmaps=!1,i.flipY=!0,i.needsUpdate=!0,{texture:i,canvas:n}}function Vg(a,t,e){const n=new Rn(1,1,1),s=n.getAttribute("uv"),i=[t,t,a,e,t,t];for(let r=0;r<6;r++){const o=i[r],l=o%8,c=Math.floor(o/8),u=l/8,h=(l+1)/8,f=1-c/8,d=1-(c+1)/8;for(let g=0;g<4;g++){const _=r*4+g,p=s.getX(_),m=s.getY(_);s.setXY(_,u+p*(h-u),d+m*(f-d))}}return s.needsUpdate=!0,n}function Wg(a,t=.28,e=.86){const n=a%8,s=Math.floor(a/8),i=n/8,r=(n+1)/8,o=1-s/8,l=1-(s+1)/8,c=t/2,u=[],h=[],f=[];let d=0;for(const _ of[0,Math.PI/2]){const p=Math.cos(_),m=Math.sin(_),v=[[-c,0],[c,0],[c,e],[-c,e]];for(const[x,M]of v)u.push(x*p,M,x*m);h.push(i,l,r,l,r,o,i,o),f.push(d,d+1,d+2,d,d+2,d+3),d+=4}const g=new Be;return g.setAttribute("position",new de(u,3)),g.setAttribute("uv",new de(h,2)),g.setAttribute("normal",new de(Array.from({length:8},()=>[0,1,0]).flat(),3)),g.setIndex(f),g}const jc=new R,$c=new R,Jc=new bs,Qc=new Pn,th=new ge;class eh{buckets=new Map;geoCache=new Map;white=new J(1,1,1);add(t,e,n,s,i,r,o,l=0,c=0,u=0,h,f="main"){if(!Xr[t])throw new Error(`Unknown block: ${t}`);const d=`${f}|${t}`;let g=this.buckets.get(d);g||(g={defKey:t,matrices:[],colors:[]},this.buckets.set(d,g)),jc.set(e,n,s),Qc.set(l,c,u,"YXZ"),Jc.setFromEuler(Qc),$c.set(i,r,o),th.compose(jc,Jc,$c),g.matrices.push(th.clone()),g.colors.push(h===void 0?this.white:new J(h))}addBottom(t,e,n,s,i,r,o,l=0,c=0,u=0,h,f="main"){this.add(t,e,n+r/2,s,i,r,o,l,c,u,h,f)}geometry(t){let e=this.geoCache.get(t);if(!e){const n=Xr[t];e=Vg(n.top,n.side,n.bottom),this.geoCache.set(t,e)}return e}build(t,e){let n=0,s=0;for(const[,i]of this.buckets){const r=Xr[i.defKey],o=i.matrices.length;if(o===0)continue;const l=e[r.material]||e.atlas,c=new Go(this.geometry(i.defKey),l,o);c.name=`vx-${i.defKey}`;for(let u=0;u<o;u++)c.setMatrixAt(u,i.matrices[u]),c.setColorAt(u,i.colors[u]);c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.castShadow=r.material==="atlas"&&r.shadow!==!1,c.receiveShadow=r.material==="atlas",c.matrixAutoUpdate=!1,c.computeBoundingSphere(),t.add(c),n+=o,s++}return{instances:n,meshes:s}}}function Xg(a){const t=new me({map:a,roughness:.94,metalness:.015});t.name="block-atlas";const e=(n,s,i)=>new me({color:n,emissive:s,emissiveIntensity:i,roughness:.34,metalness:.12});return{atlas:t,cyan:e(9437156,5832672,2.7),ember:e(16747066,16733460,3.4),lantern:e(16767124,16753995,2.8),pale:e(15854294,10394499,.28),cyanCrystal:e(10221026,4052929,1.15),emberCrystal:e(16753237,16736288,1.1)}}const _t=112,he=1.6,ti=(_t-1)/2*he,La=5.65,Yg=[[52,62],[42,54],[31,46],[24,41],[20,36],[11,28],[2,17],[-7,7],[-17,-7],[-29,-23],[-39,-35],[-46,-46]];new J("#ffffff");function Yr(a){return 6+16*Math.sin(a*.033+.6)+4*Math.sin(a*.09+.2)}function ls(a){return 5.1+.8*Math.sin(a*.07+.4)}class qg{scene;atlas;materials;sunDir=new R(-.58,.36,.43).normalize();camp=new R(52,0,62);arena=new R(-46,0,-46);ancientTree=new R(-3,0,-12);arenaRadius=20;campY;arenaY;startPos=new R(58,0,67.5);bossSpawn=new R(-46,0,-49);landmarks=[{name:"雾隐营地",sub:"HUNTERS’ REST",x:52,z:62,r:16},{name:"翠风原",sub:"THE EMERALD DOWNS",x:26,z:45,r:20},{name:"镜溪古桥",sub:"MIRROR CREEK BRIDGE",x:20,z:35,r:14},{name:"古树岭",sub:"ELDERWOOD RISE",x:-6,z:-5,r:21},{name:"赤枫谷",sub:"EMBER MAPLE VALE",x:-29,z:-24,r:23},{name:"烬角王庭",sub:"COURT OF THE EMBERHORN",x:-46,z:-46,r:31}];levels=new Int16Array(_t*_t);topKeys=new Array(_t*_t).fill("grass");pathDist=new Float32Array(_t*_t);riverDist=new Float32Array(_t*_t);path=[];bridge=null;landmarksReady=!1;terrainBuilder=new eh;decorBuilder=new eh;sun;fill;hemi;sky;skyMat;sunSprite;water;waterMat;cloudMesh;farGroup=new ee;grassMat;windUniform={value:0};birds=[];fireflies;fireflyData=[];scoutflies;scoutflyData=[];runeMats=[];runeRings=[];campfire;pickups=[];colliders=[];grassCount=0;treeCount=0;instanceCount=0;drawCallsBefore=0;minimapBase;scoutTexture;arenaGlow;arenaGlowBase=75;arenaHeat=0;gate=null;pathCurve;noise2D;rng=new Qe("cang-ling-2026");timeAcc=0;decorFinalized=!1;lastPlayerPos=new R;constructor(t){this.scene=t,this.atlas=Hg(),this.materials=Xg(this.atlas.texture);const e=new Qe("height-field-77");this.noise2D=Ng(()=>e.next()),this.campY=13*he,this.arenaY=8*he,this.startPos.y=this.campY,this.bossSpawn.y=this.arenaY,this.camp.y=this.campY,this.arena.y=this.arenaY,this.scene.fog=new ml(13158838,.0034),this.scoutTexture=this.makeGlowTexture(),this.ensureWindMaterial()}async build(t){await t(.08,"勘测苍岭地貌"),this.generatePath(),this.generateHeights(),await t(.2,"铺开河谷与山脊"),this.classifyTerrain(),this.buildTerrain(),await t(.4,"种下赤枫与千年古树"),this.buildFeatures(),await t(.58,"搭起雾隐营地与镜溪古桥"),this.buildCamp(),this.buildBridge(),await t(.7,"点亮烬角王庭"),this.buildArena(),this.buildSigns(),this.buildPickups(),await t(.8,"卷起流云与风"),this.buildEnvironment(),await t(.9,"校准引路萤与猎人地图"),this.finalizeDecor(),this.buildMinimap(),this.landmarksReady=!0,await t(.97,"唤醒烬角兽")}fbm(t,e,n=4,s=2,i=.5){let r=1,o=1,l=0,c=0;for(let u=0;u<n;u++)l+=this.noise2D(t*o,e*o)*r,c+=r,r*=i,o*=s;return l/c}ridged(t,e,n=3){let s=1,i=1,r=0,o=0;for(let l=0;l<n;l++){const c=1-Math.abs(this.noise2D(t*i+31.4,e*i-17.2));r+=c*c*s,o+=s,s*=.5,i*=2.1}return r/o}worldX(t){return(t-(_t-1)/2)*he}worldZ(t){return(t-(_t-1)/2)*he}cellIndex(t,e){const n=te(Math.round(t/he+(_t-1)/2),0,_t-1);return te(Math.round(e/he+(_t-1)/2),0,_t-1)*_t+n}hash(t,e,n=0){let s=Math.imul(t+101,374761393)+Math.imul(e+53,668265263)+Math.imul(n+7,1447);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967295}generatePath(){const t=Yg.map(([i,r])=>new R(i,0,r));this.pathCurve=new Ld(t,!1,"catmullrom",.5);const e=this.pathCurve.getSpacedPoints(208);this.path=e.map((i,r)=>{const o=r/(e.length-1),l=.8*Math.sin(o*Math.PI*2.1+.3)+.32*Math.sin(o*Math.PI*5.2),c=te(Math.round(12-5*o+l),7,12);return{x:i.x,z:i.z,level:c,y:(c+1)*he,t:o}});let n=-1,s=-1;for(let i=0;i<this.path.length;i++){const r=this.path[i],o=ls(r.z);if(Math.abs(r.x-Yr(r.z))<o+5.3)n<0&&(n=i),s=i;else if(n>=0&&s>=0&&i-s>5)break}if(n>=0){const i=this.path[Math.max(0,n-2)],r=this.path[Math.min(this.path.length-1,s+2)];let o=7;for(let h=Math.max(0,n-2);h<=Math.min(this.path.length-1,s+2);h++)o=Math.max(o,this.path[h].level);const l=r.x-i.x,c=r.z-i.z,u=Math.hypot(l,c);this.bridge={x:i.x,z:i.z,dirX:l/u,dirZ:c/u,length:u,deckY:(o+1)*he+.28,halfWidth:2.7}}}generateHeights(){const t=this.camp.x,e=this.camp.z,n=this.arena.x,s=this.arena.z;for(let i=0;i<_t;i++)for(let r=0;r<_t;r++){const o=this.worldX(r),l=this.worldZ(i);let c=8.4+this.fbm(o*.014,l*.014,4)*4.9+(1-Math.abs(this.fbm(o*.0055+7.3,l*.0055-2.1,3)))*2;const u=Ve(51,86,-o);c+=u*(8+10*this.ridged(o*.016,l*.016,3));const h=Ve(52,86,-l);c+=h*(7+9*this.ridged(o*.015+11.1,l*.015-3.2,3)),c+=Ve(78,94,o)*4.5,c+=Ve(78,94,l)*4.5,c=te(c,4.6,37.5);const f=Math.abs(o-Yr(l)),d=ls(l),g=1-Ve(d,d+6.2,f);c=Yt(c,2,g),this.riverDist[i*_t+r]=f;let _=1/0,p=this.path[0];for(let A=0;A<this.path.length;A++){const C=this.path[A],b=(C.x-o)*(C.x-o)+(C.z-l)*(C.z-l);b<_&&(_=b,p=C)}const m=Math.sqrt(_);this.pathDist[i*_t+r]=m;const v=(1-Ve(3.3,9.5,m))*(1-g);c=Yt(c,p.level,v);const x=Math.hypot(o-t,l-e),M=1-Ve(11.5,19,x);c=Yt(c,12,M);const T=Math.hypot(o-n,l-s),E=1-Ve(20,33,T);c=Yt(c,7,E),this.levels[i*_t+r]=te(Math.round(c),2,38)}}classifyTerrain(){const t=this.arena.x,e=this.arena.z,n=this.camp.x,s=this.camp.z;for(let i=0;i<_t;i++)for(let r=0;r<_t;r++){const o=i*_t+r,l=this.worldX(r),c=this.worldZ(i),u=this.levels[o],h=this.pathDist[o],f=this.riverDist[o],d=ls(c),g=Math.hypot(l-t,c-e),_=Math.hypot(l-n,c-s),p=this.hash(r,i,2);let m;if(f<d+.2||u<=2)m="riverbed";else if(g<19.8)g<3.8||g>9.6&&g<11&&p>.32?m="rune":p<.16?m="moss":p<.27?m="ember":m="arena";else if(_<11.2)_<2.7||p<.2?m="path":p>.82?m="moss":m="grass";else if(h<3.25)m=p>.88?"gravel":"path";else if(f<d+2.3&&u<=5)m=p>.55?"sand":"gravel";else{const v=Ve(60,41,g+this.fbm(l*.05,c*.05,2)*9);u>=25?m="snow":u>=20||(l<-63||c<-61)&&u>=14?m="stone":v>.42?m=p>.9?"moss":"autumn":p>.9?m="moss":m="grass"}this.topKeys[o]=m}}subKey(t,e){return e===0?t:t==="riverbed"?e===1?"mud":"gravel":t==="sand"||t==="gravel"?e===1?"sand":"stone":t==="grass"||t==="autumn"||t==="moss"||t==="path"?e<=2?"dirt":"stone":(t==="arena"||t==="rune"||t==="ember")&&e<=2?"stone_dark":"stone"}buildTerrain(){const t=this.terrainBuilder,e=new J;for(let n=0;n<_t;n++)for(let s=0;s<_t;s++){const i=n*_t+s,r=this.levels[i];let o=r;s>0&&(o=Math.min(o,this.levels[i-1])),s<_t-1&&(o=Math.min(o,this.levels[i+1])),n>0&&(o=Math.min(o,this.levels[i-_t])),n<_t-1&&(o=Math.min(o,this.levels[i+_t]));const l=Math.max(0,Math.min(r,o)-1),c=this.worldX(s),u=this.worldZ(n),h=this.topKeys[i],f=`t${Math.floor(s/38)}_${Math.floor(n/38)}`;for(let d=l;d<=r;d++){const g=d===r?h:this.subKey(h,r-d),_=.9+this.hash(s,n,d+11)*.16;e.setRGB(_,_,_*.97),t.add(g,c,(d+.5)*he,u,he,he,he,0,0,0,e,f)}}}cellTop(t,e){return(this.levels[e*_t+t]+1)*he}rawHeight(t,e){const n=te(t/he+(_t-1)/2,0,_t-1.001),s=te(e/he+(_t-1)/2,0,_t-1.001),i=Math.floor(n),r=Math.floor(s),o=n-i,l=s-r,c=this.cellTop(i,r),u=this.cellTop(i+1,r),h=this.cellTop(i,r+1),f=this.cellTop(i+1,r+1);return Yt(Yt(c,u,o),Yt(h,f,o),l)}getHeight(t,e){const n=this.rawHeight(t,e),s=this.bridge;if(s){const i=t-s.x,r=e-s.z,o=i*s.dirX+r*s.dirZ,l=-i*s.dirZ+r*s.dirX;if(Math.abs(l)<=s.halfWidth+.15){if(o>=0&&o<=s.length)return s.deckY;if(o>=-1.7&&o<0)return Yt(n,s.deckY,Ve(0,1,(o+1.7)/1.7));if(o>s.length&&o<=s.length+1.7)return Yt(s.deckY,Math.max(s.deckY,n),(o-s.length)/1.7)}if(o>-1.7&&o<s.length+1.7&&Math.abs(l)<s.halfWidth)return Math.max(n,s.deckY)}return n}isOnBridge(t,e){const n=this.bridge;if(!n)return!1;const s=t-n.x,i=e-n.z,r=s*n.dirX+i*n.dirZ,o=-s*n.dirZ+i*n.dirX;return r>=-.2&&r<=n.length+.2&&Math.abs(o)<=n.halfWidth}isWaterAt(t,e){return this.isOnBridge(t,e)?!1:this.rawHeight(t,e)<La-.15}surfaceAt(t,e){return this.topKeys[this.cellIndex(t,e)]}clampToWorld(t){t.x=te(t.x,-81,81),t.z=te(t.z,-81,81)}pathPointAt(t){const e=se(t)*(this.path.length-1),n=Math.min(this.path.length-1,Math.floor(e));return this.path[n]}bridgeCenter(){if(!this.bridge)return new R(20,15,36);const t=this.bridge;return new R(t.x+t.dirX*t.length*.5,t.deckY+2.2,t.z+t.dirZ*t.length*.5)}buildMinimap(){const e=document.createElement("canvas");e.width=e.height=320;const n=e.getContext("2d"),s=n.createImageData(320,320),i={grass:[93,125,65],moss:[81,111,72],autumn:[147,80,46],stone:[112,118,114],snow:[212,220,215],sand:[178,157,111],gravel:[125,126,113],path:[160,139,100],dirt:[106,76,52],mud:[72,58,44],riverbed:[41,84,86],arena:[87,89,83],rune:[129,104,66],ember:[78,65,60],brick:[95,99,96],basalt:[49,52,57],planks:[141,107,71],gravel2:[120,120,110]},r=(c,u,h)=>Math.max(u,Math.min(h,c));for(let c=0;c<320;c++)for(let u=0;u<320;u++){const h=(u/319*2-1)*ti,f=(c/319*2-1)*ti,d=r(Math.round(h/he+(_t-1)/2),0,_t-1),g=r(Math.round(f/he+(_t-1)/2),0,_t-1),_=this.topKeys[g*_t+d];let p=i[_]||[84,108,65];const m=this.levels[g*_t+d],v=this.levels[g*_t+r(d-1,0,_t-1)],x=this.levels[r(g-1,0,_t-1)*_t+d],M=r((m-v+(m-x))*16,-38,45);let T=p[0]+M,E=p[1]+M,A=p[2]+M;_==="riverbed"&&(T=44,E=104+(m===2?18:0),A=113),Math.max(Math.abs(h),Math.abs(f))>83&&(T*=.68,E*=.68,A*=.68);const C=this.hash(d,g,31)*12-6,b=(c*320+u)*4;s.data[b]=r(T+C,0,255),s.data[b+1]=r(E+C,0,255),s.data[b+2]=r(A+C,0,255),s.data[b+3]=255}n.putImageData(s,0,0),n.lineCap="round",n.lineJoin="round",n.strokeStyle="rgba(245, 218, 159, 0.82)",n.lineWidth=2.2,n.beginPath();for(let c=0;c<this.path.length;c+=2){const u=this.path[c],h=(u.x/ti*.5+.5)*320,f=(u.z/ti*.5+.5)*320;c===0?n.moveTo(h,f):n.lineTo(h,f)}n.stroke(),n.strokeStyle="rgba(30, 25, 20, 0.45)",n.lineWidth=4.5,n.globalCompositeOperation="destination-over",n.stroke(),n.globalCompositeOperation="source-over";const o=(this.arena.x/ti*.5+.5)*320,l=(this.arena.z/ti*.5+.5)*320;n.strokeStyle="rgba(255, 168, 87, 0.7)",n.lineWidth=1.5,n.beginPath(),n.arc(o,l,this.arenaRadius/ti*.5*320,0,Pt),n.stroke(),this.minimapBase=e}makeGlowTexture(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.18,"rgba(255,255,255,0.95)"),n.addColorStop(.45,"rgba(255,255,255,0.32)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const s=new Xo(t);return s.colorSpace=tn,s}ensureWindMaterial(){const t=this.materials.atlas.clone();t.alphaTest=.46,t.side=Xe,t.name="windy-foliage-cards",t.onBeforeCompile=e=>{e.uniforms.uWindTime=this.windUniform,e.vertexShader=`uniform float uWindTime;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 windOrigin = instanceMatrix[3].xyz;
          float windSway = sin(uWindTime * 1.65 + windOrigin.x * 0.37 + windOrigin.z * 0.29)
            + 0.35 * sin(uWindTime * 3.3 + windOrigin.x * 0.81);
          transformed.x += windSway * 0.085 * uv.y * uv.y;
          transformed.z += windSway * 0.032 * uv.y * uv.y;
        #endif`)},t.customProgramCacheKey=()=>"voxel-wind-cards",this.grassMat=t}localPoint(t,e,n,s,i){const r=Math.cos(n),o=Math.sin(n);return[t+s*r+i*o,e-s*o+i*r]}addLocal(t,e,n,s,i,r,o,l,c,u,h,f,d=0,g=0,_=0,p,m="structures"){const[v,x]=this.localPoint(n,i,r,o,c);t.add(e,v,s+l,x,u,h,f,d,r+g,_,p,m)}addCollider(t,e,n){this.colliders.push({x:t,z:e,r:n})}resolveCollisions(t,e,n=!1){for(let s=0;s<2;s++)for(const i of this.colliders){if(n&&Math.hypot(i.x-this.arena.x,i.z-this.arena.z)<19)continue;const r=t.x-i.x,o=t.z-i.z,l=e+i.r,c=r*r+o*o;if(c<l*l&&c>1e-6){const u=Math.sqrt(c),h=l-u;t.x+=r/u*h,t.z+=o/u*h}}}cellCenter(t,e){const n=te(Math.round(t/he+(_t-1)/2),0,_t-1),s=te(Math.round(e/he+(_t-1)/2),0,_t-1),i=s*_t+n;return{i:n,j:s,idx:i,x:this.worldX(n),z:this.worldZ(s),level:this.levels[i],top:this.cellTop(n,s),key:this.topKeys[i]}}validNature(t,e,n=5.5,s=27,i=14,r=3){const o=this.cellCenter(t,e);return o.key==="path"||o.key==="riverbed"||o.key==="arena"||o.key==="rune"||o.key==="ember"||this.pathDist[o.idx]<n||this.riverDist[o.idx]<ls(o.z)+r||Math.hypot(o.x-this.camp.x,o.z-this.camp.z)<i||Math.hypot(o.x-this.arena.x,o.z-this.arena.z)<s||Math.hypot(o.x-this.ancientTree.x,o.z-this.ancientTree.z)<12||this.isOnBridge(o.x,o.z)||Math.abs(o.x)>81||Math.abs(o.z)>81?null:o}buildFeatures(){const t=this.decorBuilder,e=new Qe("cang-ling-flora-52");this.buildAncientTree();const n=new Map,s=5.5,i=(l,c)=>`${Math.floor((l+100)/s)}_${Math.floor((c+100)/s)}`,r=(l,c,u)=>{const h=Math.floor((l+100)/s),f=Math.floor((c+100)/s);for(let d=-1;d<=1;d++)for(let g=-1;g<=1;g++){const _=n.get(`${h+d}_${f+g}`);if(_){for(const[p,m]of _)if((p-l)**2+(m-c)**2<u*u)return!1}}return!0},o=238;for(let l=0;l<4200&&this.treeCount<o;l++){const c=e.range(-81,81),u=e.range(-81,81),h=this.cellCenter(c,u),f=h.x,d=h.z,g=h.key==="snow";if(!["grass","moss","autumn","snow","stone"].includes(h.key)||g===!1&&h.level>=25||this.pathDist[h.idx]<6.2||this.riverDist[h.idx]<ls(d)+3.5||Math.hypot(f-this.camp.x,d-this.camp.z)<17||Math.hypot(f-this.arena.x,d-this.arena.z)<28.5||Math.hypot(f-this.ancientTree.x,d-this.ancientTree.z)<13||Math.abs(f)>82||Math.abs(d)>82||Math.max(Math.abs(h.level-this.levels[h.idx-1]),Math.abs(h.level-this.levels[h.idx+1]),Math.abs(h.level-this.levels[h.idx-_t]),Math.abs(h.level-this.levels[h.idx+_t]))>3||!r(f,d,g?3.6:4.3))continue;const m=Ve(61,41,Math.hypot(f-this.arena.x,d-this.arena.z)+this.fbm(f*.05,d*.05,2)*9);let v;g||h.level>=19&&e.chance(.8)?v="pineSnow":m>.4?v=e.chance(.72)?"maple":e.chance(.55)?"gold":"maple":h.level>=15||d<-26&&e.chance(.62)?v="pine":v=e.chance(.16)?"maple":e.chance(.08)?"gold":"oak";const x=e.range(.84,1.22)*(v==="oak"||v==="maple"?1.05:1),M=`f${Math.floor((f+100)/45)}_${Math.floor((d+100)/45)}`;this.buildTree(v,f,h.top,d,x,e,M);const T=n.get(i(f,d));T?T.push([f,d]):n.set(i(f,d),[[f,d]]),this.addCollider(f,d,.72*x),this.treeCount++}for(let l=0;l<260;l++){const c=e.range(-78,78),u=e.range(-78,78),h=this.validNature(c,u,4.6,27,12,2.6);if(!h||!["grass","moss","autumn"].includes(h.key))continue;const d=Ve(58,42,Math.hypot(c-this.arena.x,u-this.arena.z))>.35?["leaf_red","leaf_gold","leaf_dark_red"]:["leaf_green","leaf_green","leaf_gold"],g=e.int(3,6);for(let _=0;_<g;_++){const p=e.range(.75,1.25),m=e.range(.84,1.06);t.add(e.pick(d),h.x+e.range(-.8,.8),h.top+p*.36+e.range(0,.5),h.z+e.range(-.8,.8),p,p*.8,p,0,e.range(0,Pt),0,new J(m,m,m*.94),"bushes")}}for(let l=0;l<170;l++){const c=e.range(-78,78),u=e.range(-78,78),h=this.validNature(c,u,4.2,27,12,2.2);if(!h)continue;const f=e.int(3,7);let d=0;for(let g=0;g<f;g++){const _=e.range(.9,2.1),p=e.range(-1.3,1.3),m=e.range(-1.3,1.3);d=Math.max(d,Math.hypot(p,m)+_*.4);const v=["stone","stone_dark","moss","stone","basalt"];t.add(e.pick(v),h.x+p,h.top+_*.38+e.range(0,.45),h.z+m,_*e.range(.85,1.1),_*.8,_*e.range(.85,1.1),0,e.range(0,Pt),0,new J().setScalar(e.range(.82,1.04)),"rocks")}d>1.8&&this.addCollider(h.x,h.z,d*.72)}for(let l=0;l<80;l++){const c=e.range(-78,78),u=e.range(-78,78),h=this.validNature(c,u,4.6,27,12,3);if(!h||!["grass","moss","autumn"].includes(h.key))continue;const f=e.range(0,Pt),d=e.range(2.6,4.2);t.add("log",h.x,h.top+.42,h.z,.72,.72,d,0,f,0,new J(.82,.8,.76),"fallenlogs");for(let g=0;g<3;g++){const _=e.range(.16,.3);t.add(e.chance(.5)?"moss":"leaf_green",h.x+e.range(-1.2,1.2),h.top+.74,h.z+e.range(-1.4,1.4),_,.3,_,0,e.range(0,Pt),0,new J(.8,1,.8),"fallenlogs")}this.addCollider(h.x,h.z,.65)}for(let l=0;l<80;l++){const c=e.range(0,Pt),u=e.range(22,35),h=this.arena.x+Math.cos(c)*u,f=this.arena.z+Math.sin(c)*u,d=this.validNature(h,f,4.2,20.5,14,2.4);if(!d||d.level<4||!e.chance(.6))continue;const g=e.int(2,3);for(let _=0;_<g;_++){const p=e.range(.45,1.15);t.add("ember_crystal",d.x+e.range(-.8,.8),d.top+p*.44,d.z+e.range(-.8,.8),e.range(.19,.31),p,e.range(.19,.31),e.range(-.28,.28),e.range(0,Pt),e.range(-.3,.3),new J(1,.85+_*.03,.72),"crystals")}this.addCollider(d.x,d.z,.62)}for(let l=0;l<40;l++){const c=e.range(0,Pt),u=e.range(7.3,11.5),h=this.ancientTree.x+Math.cos(c)*u,f=this.ancientTree.z+Math.sin(c)*u,d=this.validNature(h,f,4.5,27,14,2.4);if(d)for(let g=0;g<e.int(3,4);g++){const _=e.range(.55,1.4);t.add("cyan_crystal",d.x+e.range(-.6,.6),d.top+_*.44,d.z+e.range(-.6,.6),e.range(.18,.3),_,e.range(.18,.3),e.range(-.3,.3),e.range(0,Pt),e.range(-.3,.3),new J(.82,1,.94),"crystals")}}this.buildGroundCards()}buildTree(t,e,n,s,i,r,o){const l=this.decorBuilder,c=t==="pine"||t==="pineSnow",u=c?r.int(8,11):r.int(5,7),h=he*i,f=he*(c?.48:.62)*i,d=new J(.82+r.range(-.05,.08),.8,.78);for(let x=0;x<u;x++)l.add("log",e,n-.05+x*h+h*.5,s,f,h*1.01,f,0,r.range(-.08,.08),0,d,o);const g=c?3:4;for(let x=0;x<g;x++){const M=x/g*Pt+r.range(-.4,.4),T=r.range(.9,1.3)*i;l.add("log",e+Math.cos(M)*T*.55,n+.27,s+Math.sin(M)*T*.55,f*.72,.3,T,0,-M,0,d,o)}const _=n+u*h-.2;let p;if(t==="maple"?p=["leaf_red","leaf_red","leaf_red","leaf_gold","leaf_dark_red"]:t==="gold"?p=["leaf_gold","leaf_gold","leaf_red","leaf_gold","leaf_dark_red"]:t==="pine"?p=["pine","pine","pine","pine_snow"]:t==="pineSnow"?p=["pine_snow","pine_snow","pine","pine_snow"]:p=["leaf_green","leaf_green","leaf_green","leaf_green","leaf_gold"],c){for(let T=0;T<5;T++){const E=(2.55-T*.45)*i*(.92+r.next()*.16),A=_+(.2+T*1.45)*i,C=1.25*i;for(let b=-E;b<=E+.01;b+=C)for(let y=-E;y<=E+.01;y+=C){const L=Math.hypot(b,y);if(L>E+.2||L>E*.65&&(Math.round(b/C)+Math.round(y/C)&1)!==0||r.chance(.08))continue;const I=r.range(1.35,1.7)*i,F=r.range(.82,1.05);l.add(r.pick(p),e+b+r.range(-.12,.12),A+r.range(-.2,.2),s+y+r.range(-.12,.12),I,I*.8,I,0,r.range(0,Pt),0,new J(F,F,F*.96),o)}}const M=1.15*i;l.add(p[0],e,_+(.2+5*1.45)*i,s,M,M*1.35,M,0,0,0,void 0,o);return}const m=[{dy:.65,r:2.45},{dy:2.15,r:3.06},{dy:3.65,r:2.75},{dy:4.95,r:1.65}];for(let x=0;x<m.length;x++){const M=m[x],T=M.r*i,E=1.52*i,A=_+M.dy*i+.7;for(let C=-T;C<=T+.01;C+=E)for(let b=-T;b<=T+.01;b+=E){const y=Math.hypot(C,b);if(y>T+.15||y>T*.74&&r.chance(.42)||r.chance(.1+x*.025))continue;const I=r.range(1.5,2)*i,F=r.range(.8,1.08);l.add(r.pick(p),e+C+r.range(-.18,.18),A+r.range(-.22,.22),s+b+r.range(-.18,.18),I,I*r.range(.72,.9),I,0,r.range(0,Pt),0,new J(F,F,F*.93),o)}}const v=1.55*i;l.add(p[0],e,_+6.1*i+.6,s,v,v*.9,v,0,r.range(0,Pt),0,void 0,o)}buildAncientTree(){const t=this.decorBuilder,e=new Qe("elderwood-heart-1"),n=this.cellCenter(this.ancientTree.x,this.ancientTree.z),s=n.x,i=n.z,r=n.top;this.ancientTree.set(s,r,i),this.addCollider(s,i,3.1);const o="elderwood",l=new J(.9,.88,.83);for(let h=0;h<15;h++)for(const f of[-.86,.86])for(const d of[-.86,.86])t.add("ancient_log",s+f,r-.2+h*he+he*.5,i+d,1.78,he*1.015,1.78,0,h%3*.05,0,l,o);for(let h=0;h<10;h++){const f=h/10*Pt+e.range(-.25,.25);for(let d=0;d<3;d++){const g=2.4+d*1.5,_=1.5-d*.35,p=s+Math.cos(f)*g,m=i+Math.sin(f)*g,v=this.rawHeight(p,m);t.add("ancient_log",p,v+_*.35,m,2.1-d*.25,_,1.9-d*.2,0,-f,.12,new J(.84,.86,.78),o)}}for(let h=0;h<12;h++){const f=e.range(0,Pt),d=r+e.range(3.5,18),g=2.15;t.add("ancient_log",s+Math.cos(f)*g,d,i+Math.sin(f)*g,e.range(1.3,2.2),e.range(1.4,2.6),e.range(1.2,1.9),e.range(-.2,.2),f,0,l,o),h%2===0&&t.add("cyan_crystal",s+Math.cos(f)*2.9,d+.2,i+Math.sin(f)*2.9,.3,e.range(.8,1.6),.3,0,f,e.range(-.3,.3),new J(.8,1,.95),o)}const c=[{dy:20,r:7},{dy:23.3,r:9.2},{dy:26.8,r:8.4},{dy:30,r:6.2},{dy:32.8,r:3.6}],u=["ancient_leaf","ancient_leaf","leaf_green","ancient_leaf","leaf_green"];for(let h=0;h<c.length;h++){const f=c[h],d=2.55;for(let g=-f.r;g<=f.r+.01;g+=d)for(let _=-f.r;_<=f.r+.01;_+=d){const p=Math.hypot(g,_);if(p>f.r+.4||p>f.r*.72&&e.chance(.4)||e.chance(.12))continue;const m=e.range(2.6,3.5)*(.9+(f.r-p)/f.r*.22),v=e.range(.82,1.06);t.add(e.pick(u),s+g+e.range(-.45,.45),r+f.dy+e.range(-.55,.55),i+_+e.range(-.45,.45),m,m*e.range(.55,.75),m,0,e.range(0,Pt),0,new J(v,v*1.02,v*.96),o)}}for(let h=0;h<34;h++){const f=e.range(0,Pt),d=e.range(4,8.4),g=s+Math.cos(f)*d,_=i+Math.sin(f)*d,p=r+e.range(21,26.5),m=e.int(2,5),v=h%3===0;for(let x=0;x<m;x++)v?t.add("cyan_crystal",g+e.range(-.15,.15),p-x*.65,_+e.range(-.15,.15),.16,.62,.16,0,0,0,new J(.72,1,.92),o):t.add("leaf_green",g,p-x*.72,_,.42,.68,.42,0,e.range(0,Pt),0,new J(.62,.92,.78),o)}for(let h=0;h<26;h++){const f=e.range(0,Pt),d=e.range(3.8,7.2),g=s+Math.cos(f)*d,_=i+Math.sin(f)*d,p=this.rawHeight(g,_);h%3===0?t.add("cyan_crystal",g,p+e.range(.45,.9),_,.24,e.range(.5,1.2),.24,0,e.range(0,Pt),e.range(-.2,.2),new J(.8,1,.95),o):t.add("moss",g,p+.07,_,e.range(1,1.7),.11,e.range(1,1.7),0,e.range(0,Pt),0,new J(.78,.98,.88),o)}}buildGroundCards(){const t=new Qe("meadow-cards-9"),e=new Map,n=(h,f)=>{let d=e.get(h);d||(d=[],e.set(h,d)),d.push(f)},s={green:[new J(.86,1,.76),new J(.96,.98,.78),new J(.74,.93,.72)],autumn:[new J(1.02,.8,.55),new J(.92,.7,.48),new J(1.04,.9,.63)],reed:[new J(.9,.95,.68),new J(.82,.84,.62),new J(1,.9,.68)]};let i=0,r=0,o=0,l=0;for(let h=0;h<1e4&&i+r<3900;h++){const f=t.range(-81,81),d=t.range(-81,81),g=te(Math.round(f/he+(_t-1)/2),0,_t-1),_=te(Math.round(d/he+(_t-1)/2),0,_t-1),p=_*_t+g,m=this.topKeys[p];if(m!=="grass"&&m!=="moss"&&m!=="autumn"||this.pathDist[p]<2.25)continue;const v=this.cellTop(g,_),x=this.worldX(g)+t.range(-.62,.62),M=this.worldZ(_)+t.range(-.62,.62);if(Math.hypot(x-this.arena.x,M-this.arena.z)<21.5||Math.hypot(x-this.camp.x,M-this.camp.z)<7.5||this.isOnBridge(x,M))continue;const T=m==="autumn",E=t.range(.75,1.35);n(O.GRASS_BLADE,{x,y:v,z:M,s:E,h:t.range(.75,1.45),ry:t.range(0,Pt),col:t.pick(T?s.autumn:s.green).clone().multiplyScalar(t.range(.86,1.05))}),T?r++:i++}for(let h=0;h<4200&&o<360;h++){const f=t.range(-80,80),d=t.range(-80,80),g=te(Math.round(d/he+(_t-1)/2),0,_t-1),_=te(Math.round(f/he+(_t-1)/2),0,_t-1),p=_*_t+g,m=ls(this.worldZ(_));if(this.riverDist[p]<m+.3||this.riverDist[p]>m+2.9||this.pathDist[p]<4.2)continue;const v=this.worldX(g)+t.range(-.6,.6),x=this.worldZ(_)+t.range(-.6,.6);this.isOnBridge(v,x)||(n(O.REED,{x:v,y:this.cellTop(g,_),z:x,s:t.range(.8,1.25),h:t.range(1,1.65),ry:t.range(0,Pt),col:t.pick(s.reed).clone().multiplyScalar(t.range(.85,1.05))}),o++)}for(let h=0;h<5e3&&l<470;h++){const f=t.range(-80,80),d=t.range(-80,80),g=te(Math.round(f/he+(_t-1)/2),0,_t-1),_=te(Math.round(d/he+(_t-1)/2),0,_t-1),p=_*_t+g,m=this.topKeys[p];if(m!=="grass"&&m!=="moss"&&m!=="autumn"||this.pathDist[p]<2.7)continue;const v=this.worldX(g)+t.range(-.55,.55),x=this.worldZ(_)+t.range(-.55,.55);if(Math.hypot(v-this.arena.x,x-this.arena.z)<22||Math.hypot(v-this.camp.x,x-this.camp.z)<8.5)continue;const M=t.chance(.62)?O.FLOWER_CYAN:t.chance(.5)?O.FLOWER_GOLD:O.FLOWER_RED;n(M,{x:v,y:this.cellTop(g,_),z:x,s:t.range(.72,1.15),h:t.range(.8,1.2),ry:t.range(0,Pt),col:new J(1,1,1)}),l++}const c={[O.GRASS_BLADE]:[.46,.82],[O.REED]:[.57,1.22],[O.FLOWER_GOLD]:[.5,.62],[O.FLOWER_CYAN]:[.5,.62],[O.FLOWER_RED]:[.5,.62]},u=new Oe;for(const[h,f]of e){const[d,g]=c[h],_=Wg(h,d,g),p=new Go(_,this.grassMat,f.length);p.name=`cards-${h}`;for(let m=0;m<f.length;m++){const v=f[m];u.position.set(v.x,v.y+.01,v.z),u.rotation.set(0,v.ry,0),u.scale.set(v.s,v.s*v.h,v.s),u.updateMatrix(),p.setMatrixAt(m,u.matrix),p.setColorAt(m,v.col)}p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),p.castShadow=!1,p.receiveShadow=!1,p.computeBoundingSphere(),this.scene.add(p),this.grassCount+=f.length}}buildCamp(){const t=this.decorBuilder,e=new Qe("mist-camp-31"),n=this.campY,s="camp",i=new J(.76,.72,.66),r=new J(1.02,.9,.8),o=45.5,l=66,c=Math.atan2(55.2-o,60.8-l),u=n;this.addLocal(t,"planks",o,u,l,c,0,.09,0,7.2,.14,7,0,0,0,r,s),this.addLocal(t,"cloth",o,u,l,c,0,1.65,-3.55,6.7,3.2,.2,0,0,0,r,s),this.addLocal(t,"roof",o,u,l,c,1.86,2.08,0,4.75,.24,7.5,0,0,-.75,r,s),this.addLocal(t,"roof",o,u,l,c,-1.86,2.08,0,4.75,.24,7.5,0,0,.75,r,s);for(const y of[-2.35,0,2.35])this.addLocal(t,"cloth",o,u,l,c,1.77,2.14,y,4.65,.27,.34,0,0,-.75,r,s),this.addLocal(t,"cloth",o,u,l,c,-1.77,2.14,y,4.65,.27,.34,0,0,.75,r,s);this.addLocal(t,"log",o,u,l,c,0,3.78,0,.26,.26,7.85,0,0,0,i,s);for(const y of[-3.25,3.25])for(const L of[-3.35,3.35])this.addLocal(t,"log",o,u,l,c,y,1.62,L,.28,3.3,.28,0,0,0,i,s);this.addLocal(t,"cloth",o,u,l,c,-2.45,1.72,3.48,1.85,2.7,.16,0,0,.12,r,s),this.addLocal(t,"cloth",o,u,l,c,2.45,1.72,3.48,1.85,2.7,.16,0,0,-.12,r,s),this.addLocal(t,"cloth",o,u,l,c,1.25,.34,-1.45,1.6,.26,3.1,0,0,0,new J(.86,.86,.88),s),this.addLocal(t,"roof",o,u,l,c,1.3,.53,-.2,1.55,.16,1.45,0,0,0,r,s),this.addLocal(t,"gold",o,u,l,c,1.35,.66,-2.55,.75,.2,.48,0,0,0,void 0,s),this.addLocal(t,"planks",o,u,l,c,-1.55,.58,-2.2,1.45,.9,.9,0,0,0,i,s),this.addLocal(t,"gold",o,u,l,c,-1.55,1.06,-2.2,1.5,.08,.95,0,0,0,void 0,s),this.addLocal(t,"lantern",o,u,l,c,0,2.95,2.6,.32,.44,.32,0,0,0,void 0,s),this.addLocal(t,"log",o,u,l,c,0,3.2,2.6,.06,.55,.06,0,0,0,i,s),this.addCollider(o,l,3.55);const h=55.2,f=60.8,d=this.getHeight(h,f);for(let y=0;y<9;y++){const L=y/9*Pt;t.add("stone",h+Math.cos(L)*1.22,d+.25,f+Math.sin(L)*1.22,.62,.44,.56,e.range(-.1,.1),L,0,new J().setScalar(e.range(.8,1.02)),s)}t.add("log",h,d+.36,f,.28,.28,1.65,.5,.6,0,i,s),t.add("log",h,d+.4,f,.28,.28,1.65,-.5,2.2,0,i,s);for(let y=0;y<4;y++)t.add("ember",h+e.range(-.4,.4),d+.36,f+e.range(-.4,.4),.42,.24,.4,0,e.range(0,Pt),0,void 0,s);const g=new ee;g.position.set(h,d+.5,f),this.scene.add(g);const _=[],p=new Rn(1,1,1);for(let y=0;y<7;y++){const L=new ce(p,y%3===0?this.materials.lantern:this.materials.ember);L.position.set(e.range(-.3,.3),.12+y*.05,e.range(-.3,.3)),L.scale.setScalar(e.range(.16,.34)),L.userData.base=L.scale.x,L.userData.phase=e.range(0,Pt),L.castShadow=!1,g.add(L),_.push(L)}const m=new Yo(16751442,54,25,2);m.position.set(h,d+1.65,f),this.scene.add(m),this.campfire={pos:new R(h,d,f),flames:_,light:m,baseY:d},this.addCollider(h,f,1);for(const[y,L,I]of[[-2.7,.8,.5],[2.4,2.1,-.3],[-.4,-3,1.2]]){const F=h+y,G=f+L;t.add("log",F,this.getHeight(F,G)+.42,G,.55,.55,2.25,0,I,0,i,s)}const v=57.7,x=64.5,M=this.getHeight(v,x);t.add("planks",v,M+.68,x,1.38,1.36,1.38,0,.12,0,r,s),t.add("planks",v+.35,M+1.68,x-.15,.94,.94,.94,0,.5,0,i,s),t.add("planks",v-1.35,M+.46,x+.25,.9,.92,.9,0,-.2,0,r,s),t.add("gold",v-1.35,M+.95,x+.25,.92,.08,.92,0,-.2,0,void 0,s),t.add("log",v+.02,M+.68,x+.71,1.38,.18,.1,0,.12,0,i,s),t.add("gold",v+.06,M+.66,x+.79,.25,.3,.1,0,.12,0,void 0,s),this.addCollider(v,x,1.25),t.add("basalt",h+1.9,d+.55,f-.8,.8,.8,.8,0,.3,0,new J(.8,.8,.85),s),t.add("gold",h+1.9,d+.99,f-.8,.86,.1,.86,0,.3,0,void 0,s);const T=48.4,E=58.6,A=this.getHeight(T,E),C=Math.atan2(55.2-T,60.8-E);for(const y of[-1.15,1.15])this.addLocal(t,"log",T,A,E,C,y,1.15,0,.26,2.3,.26,0,0,0,i,s);this.addLocal(t,"log",T,A,E,C,0,2.2,0,2.8,.22,.22,0,0,0,i,s);for(let y=-1;y<=1;y++)this.addLocal(t,"stone_dark",T,A,E,C,y*.78,1.42,.14,.2,1.45,.1,0,0,.05,new J(.86,.9,.95),s),this.addLocal(t,"gold",T,A,E,C,y*.78,.72,.14,.54,.12,.16,0,0,.05,void 0,s),this.addLocal(t,"log",T,A,E,C,y*.78,.42,.14,.13,.52,.13,0,0,.05,i,s);this.addCollider(T,E,1.2);const b=[[60.1,62.9,-.4],[48.1,54.5,.35],[42.3,68.8,-.6]];for(const[y,L,I]of b){const F=this.getHeight(y,L);t.add("log",y,F+3.2,L,.24,6.4,.24,0,0,0,i,s),t.add("gold",y,F+6.52,L,.42,.3,.42,0,0,0,void 0,s),t.add("gold",y,F+6.2,L,2.1,.14,.14,0,I,0,void 0,s);const G=Math.cos(I),W=Math.sin(I),Y=y+.88*G,j=L-.88*W;t.add("banner",Y,F+5,j,1.65,2.25,.1,0,I,0,r,s),this.addCollider(y,L,.35)}}buildBridge(){const t=this.bridge;if(!t)return;const e=this.decorBuilder,n=new Qe("mirror-bridge-11"),s=Math.atan2(t.dirX,t.dirZ),i="bridge",r=new J(.74,.68,.6),o=Math.ceil(t.length/.98),l=t.length/o;for(let u=0;u<o;u++){const h=(u+.5)*l,f=t.x+t.dirX*h,d=t.z+t.dirZ*h,g=n.range(.82,1.04);e.add(u%6===3?"log":"planks",f,t.deckY-.11,d,t.halfWidth*2+n.range(-.1,.12),.22,l+.06,0,s+n.range(-.012,.012),0,new J(g,g*.96,g*.88),i)}for(const u of[-1,1])this.addLocal(e,"log",t.x,t.deckY,t.z,s,u*(t.halfWidth-.42),-.35,t.length/2,.34,.42,t.length,0,0,0,r,i);const c=[.35,t.length*.34,t.length*.67,t.length-.35];for(const u of[-1,1]){for(const h of c){const f=u*(t.halfWidth-.18),[d,g]=this.localPoint(t.x,t.z,s,f,h),_=t.deckY+1.55,p=Math.min(this.rawHeight(d,g)-.2,t.deckY-.25),m=Math.ceil((_-p)/1.5),v=(_-p)/m;for(let x=0;x<m;x++)e.add("log",d,p+(x+.5)*v,g,.23,v+.02,.23,0,0,0,r,i);e.add("lantern",d,_+.25,g,.36,.44,.36,0,0,0,void 0,i),this.addCollider(d,g,.34)}for(let h=0;h<c.length-1;h++){const f=c[h],d=c[h+1],g=Math.ceil((d-f)/1.4);for(let _=0;_<g;_++){const p=f+(_+.5)*(d-f)/g,m=u*(t.halfWidth-.18),[v,x]=this.localPoint(t.x,t.z,s,m,p);e.add("log",v,t.deckY+1.25,x,.17,.17,(d-f)/g+.05,0,s,0,r,i),_%2===0&&e.add("log",v,t.deckY+.55,x,.16,.16,(d-f)/g+.05,0,s,0,r,i),_%2===0&&this.addCollider(v,x,.3)}}}for(const u of[-1.25,t.length+1.25])for(const h of[-1,0,1]){const[f,d]=this.localPoint(t.x,t.z,s,h*1.45,u),g=this.getHeight(f,d);e.add("brick",f,g+.07,d,1.36,.16,1.2,0,s,0,new J(.88,.88,.8),i)}for(const u of[-2.9,t.length+2.9])for(const h of[-1,1]){const[f,d]=this.localPoint(t.x,t.z,s,h*3.15,u),g=this.getHeight(f,d);e.add("log",f,g+1,d,.24,2,.24,0,0,0,r,i),e.add("lantern",f,g+2.2,d,.42,.5,.42,0,0,0,void 0,i),this.addCollider(f,d,.3)}}addRuneRing(t,e,n,s,i=.07){const r=new nr(t,e,96,1),o=new zi({color:n,transparent:!0,opacity:s,blending:fn,depthWrite:!1,side:Xe,toneMapped:!0}),l=new ce(r,o);return l.rotation.x=-Math.PI/2,l.position.set(this.arena.x,this.arenaY+i,this.arena.z),l.renderOrder=3,l.userData.baseOpacity=s,this.scene.add(l),this.runeMats.push(o),this.runeRings.push(l),l}buildArena(){const t=this.decorBuilder,e=new Qe("emberhorn-court-88"),n=this.arena.x,s=this.arena.z,i=this.arenaY,r=new J(.9,.9,.86),o=new J(.8,.82,.85),l="court";this.addRuneRing(8.25,8.72,16748354,.62),this.addRuneRing(13.2,13.44,16743738,.32),this.addRuneRing(2.25,2.5,16752720,.4);for(let A=0;A<8;A++){const C=A/8*Pt+Math.PI/8;t.add("lantern",n+Math.cos(C)*10.55,i+.07,s+Math.sin(C)*10.55,.88,.06,.88,0,C+Math.PI/4,0,new J(1,.5,.28),l)}for(let A=0;A<18;A++){const C=e.range(0,Pt),b=e.range(6,19),y=n+Math.cos(C)*b,L=s+Math.sin(C)*b,I=e.range(.28,.9);t.add(e.chance(.5)?"stone_dark":"basalt",y,i+I*.25,L,I*e.range(.8,1.6),I*.55,I,e.range(-.3,.3),e.range(0,Pt),e.range(-.25,.25),new J().setScalar(e.range(.78,1.02)),l)}this.arenaGlow=new Yo(16744250,this.arenaGlowBase,40,2),this.arenaGlow.position.set(n,i+4.2,s),this.scene.add(this.arenaGlow),this.path[this.path.length-1];let c=this.path.length-1;for(let A=this.path.length-1;A>=0;A--){const C=this.path[A];if(Math.hypot(C.x-n,C.z-s)>=16.2){c=A;break}}const u=this.path[c],h=n-u.x,f=s-u.z,d=Math.hypot(h,f)||1,g=h/d,_=f/d,p=Math.atan2(g,_),m=i,v=u.x,x=u.z;this.gate={x:v,z:x,y:m,yaw:p,dirX:g,dirZ:_};const M=5;for(const A of[-1,1]){const C=A*M;this.addLocal(t,"stone_dark",v,m,x,p,C,.62,0,3.25,1.24,3.4,0,0,0,r,l);for(let F=0;F<4;F++){const G=1.24+(F+.5)*3.35;this.addLocal(t,F===2?"brick":"stone_dark",v,m,x,p,C,G,0,2.18,3.36,2.72,0,0,0,r,l)}this.addLocal(t,"rune",v,m,x,p,C,5.65,0,2.28,.95,2.84,0,0,0,void 0,l),this.addLocal(t,"rune",v,m,x,p,C,12.15,0,2.28,.85,2.84,0,0,0,void 0,l),this.addLocal(t,"stone_dark",v,m,x,p,C+A*1.3,1.4,0,1.3,2.8,3.25,0,0,0,o,l),this.addLocal(t,"stone_dark",v,m,x,p,C+A*1.15,3.7,0,.9,1.8,2.95,0,0,0,o,l),this.addLocal(t,"brick",v,m,x,p,C,14.86,0,2.9,.88,3.35,0,0,0,r,l),this.addLocal(t,"gold",v,m,x,p,C,15.48,0,.72,.35,.72,0,0,0,void 0,l);const[b,y]=this.localPoint(v,x,p,C,0);this.addCollider(b,y,1.75);const[L,I]=this.localPoint(v,x,p,C+A*1.2,0);this.addCollider(L,I,1.2)}this.addLocal(t,"stone_dark",v,m,x,p,0,17.42,0,12.3,2.1,2.95,0,0,0,r,l),this.addLocal(t,"brick",v,m,x,p,0,18.65,0,13.7,.56,3.4,0,0,0,r,l),this.addLocal(t,"stone_dark",v,m,x,p,4.9,19.48,0,1.9,1.2,2.6,0,0,.1,o,l),this.addLocal(t,"stone_dark",v,m,x,p,-5.9,19.25,.2,1.25,.65,2.1,.2,0,-.25,o,l),this.addLocal(t,"gold",v,m,x,p,0,19.05,0,5.4,.26,3,0,0,0,void 0,l),this.addLocal(t,"rune",v,m,x,p,0,17.42,1.55,3.8,1.25,.16,0,0,0,void 0,l),this.addLocal(t,"rune",v,m,x,p,0,17.42,-1.55,3.8,1.25,.16,0,0,0,void 0,l);for(const A of[-1,1])this.addLocal(t,"gold",v,m,x,p,A*3.55,16.42,.2,1.4,.14,.14,0,0,0,void 0,l),this.addLocal(t,"banner",v,m,x,p,A*3.55,14.8,.18,1.22,3.1,.12,0,0,0,void 0,l),this.addLocal(t,"banner",v,m,x,p,A*3.55,14.8,-.18,1.22,3.1,.12,0,0,0,void 0,l);for(const A of[-1,1])for(const C of[2,-1.6]){const[b,y]=this.localPoint(v,x,p,A*7.6,C),L=this.getHeight(b,y);t.add("stone_dark",b,L+.55,y,.9,1.1,.9,0,.2,0,r,l),t.add("basalt",b,L+1.3,y,1.25,.5,1.25,0,.2,0,o,l),t.add("ember",b,L+1.62,y,.75,.25,.75,0,.2,0,void 0,l),this.addCollider(b,y,.65)}const T=Math.atan2(x-s,v-n),E=[11.8,8.4,13.6,6.6,10.4,9,12.8,7.3];for(let A=0;A<8;A++){const C=T+Math.PI/8+A/8*Pt,b=17.9,y=n+Math.cos(C)*b,L=s+Math.sin(C)*b,I=E[A],F=C+Math.PI/4;t.add("stone_dark",y,i+.65,L,3,1.3,3,0,F,0,r,l);const G=I-1.6,W=Math.max(2,Math.round(G/2.6)),Y=G/W;for(let j=0;j<W;j++){const X=1.3+(j+.5)*Y,ct=1-j*.035,mt=j===Math.floor(W*.55);t.add(mt?"rune":j===W-1&&I>9?"stone_dark":"basalt",y,i+X,L,1.92*ct,Y+.02,2.12*ct,0,F,0,r,l)}if(I>9)t.add("gold",y,i+I+.16,L,1.35,.26,1.5,0,F,0,void 0,l),t.add("lantern",y,i+I+.66,L,.45,.62,.45,0,F,0,new J(1,.58,.32),l);else{t.add("basalt",y+.5,i+I+.25,L-.35,1.25,.95,1.4,.26,F,.34,o,l);for(let j=0;j<3;j++){const X=y+1.6+j*.35,ct=L+.5-j*.55;t.add("basalt",X,i+.28,ct,.8-j*.15,.55,.75-j*.12,.2,F+j,.2,o,l)}}this.addCollider(y,L,1.45)}this.buildDragonGraveyard(n-20.5,s+9.5,.72)}buildDragonGraveyard(t,e,n){const s=this.decorBuilder,i="graveyard",r=this.getHeight(t,e),o=new J(.98,.93,.82),l=new J(.22,.2,.18),c=4.6,u=r+1.25;for(let f=0;f<6;f++){const d=-5.6+f*2.05,g=.86+Math.sin(f/5*Math.PI)*.25,_=c*g;this.addLocal(s,"bone",t,u,e,n,0,_,d,1.7,.46,.52,0,0,0,o,i);for(const p of[-1,1])for(let m=0;m<4;m++){const v=(m+.5)*.41,x=p*_*Math.sin(v),M=_*Math.cos(v);this.addLocal(s,"bone",t,u,e,n,x,M,d,_*.43,.44,.5,0,0,-p*v,o,i)}this.addLocal(s,"bone",t,u,e,n,0,_+.6,d+.8,.55,1.1,.62,.2,0,0,o,i)}for(let f=0;f<8;f++)this.addLocal(s,"bone",t,u,e,n,0,.1,-6.2+f*1.7,.7,.66,1.8,0,0,0,o,i);const h=7.2;this.addLocal(s,"bone",t,u,e,n,0,1,h,3.4,2.3,3.1,.05,0,0,o,i),this.addLocal(s,"bone",t,u,e,n,0,.35,h+2.15,2.2,1.15,2.3,.1,0,0,o,i),this.addLocal(s,"stone_dark",t,u,e,n,0,.32,h+2.3,2.35,.3,1.9,0,0,0,l,i);for(const f of[-1,1])this.addLocal(s,"basalt",t,u,e,n,f*.88,1.42,h+1.55,.62,.4,.26,0,0,0,l,i),this.addLocal(s,"bone",t,u,e,n,f*1.65,2.35,h-.4,.64,2.2,.64,0,0,f*.72,o,i),this.addLocal(s,"bone",t,u,e,n,f*2.4,3.6,h-.9,.46,2,.46,.2,0,f*.2,o,i),this.addLocal(s,"bone",t,u,e,n,f*2.8,4.75,h-1.35,.3,1.3,.3,.3,0,-f*.45,o,i);for(let f=0;f<9;f++){const d=f/9*Pt,g=6.4+f%3*.8,_=t+Math.cos(d)*g,p=e+Math.sin(d)*g,m=this.getHeight(_,p);s.add(f%2?"stone_dark":"bone",_,m+.2,p,.7+f%3*.22,.42,.8,.2,d,.2,f%2?l:o,i)}}makeSignTexture(t,e){const n=document.createElement("canvas");n.width=1024,n.height=300;const s=n.getContext("2d");s.clearRect(0,0,1024,300),s.textAlign="center",s.textBaseline="middle";const i=s.createLinearGradient(0,0,0,300);i.addColorStop(0,"rgba(14, 17, 18, 0.86)"),i.addColorStop(1,"rgba(10, 12, 13, 0.92)"),s.fillStyle=i,s.fillRect(18,22,988,256),s.strokeStyle="rgba(215, 177, 108, 0.82)",s.lineWidth=3,s.strokeRect(28,32,968,236),s.strokeStyle="rgba(215, 177, 108, 0.35)",s.lineWidth=1,s.strokeRect(38,42,948,216),s.fillStyle="#d7b16c";for(const[o,l]of[[28,32],[996,32],[28,268],[996,268]])s.beginPath(),s.arc(o,l,5,0,Pt),s.fill();s.font='900 124px "Songti SC", "STSong", "Noto Serif SC", "SimSun", serif',s.letterSpacing="12px",s.shadowColor="rgba(0,0,0,0.75)",s.shadowBlur=12,s.shadowOffsetY=5,s.fillStyle="#f5e9d2",s.fillText(t,512,137),s.shadowBlur=0,s.shadowOffsetY=0,s.font='600 30px "Cinzel", "Times New Roman", serif',s.letterSpacing="6px",s.fillStyle="#d2ab6a",s.fillText(e.toUpperCase(),512,228);const r=new Xo(n);return r.colorSpace=tn,r.anisotropy=4,r}placeSign(t,e,n,s,i,r,o=4.6,l=!0){const c=this.decorBuilder,u=o/3.4,h="signs",f=new J(.72,.67,.58);c.add("log",n,r,s,o+.55,u+.34,.32,0,i,0,f,h),c.add("gold",n,r+u/2+.27,s,o+.76,.14,.42,0,i,0,void 0,h),c.add("gold",n,r-u/2-.27,s,o+.76,.14,.42,0,i,0,void 0,h);for(const m of l?[-1,1]:[]){const[v,x]=this.localPoint(n,s,i,m*o*.34,0),M=this.getHeight(v,x),T=r+u*.28,E=Math.max(1,Math.ceil((T-M)/1.55));for(let A=0;A<E;A++){const C=(T-M)/E;c.add("log",v,M+(A+.5)*C,x,.28,C+.03,.28,0,0,0,f,h)}this.addCollider(v,x,.32)}const d=new zi({map:this.makeSignTexture(t,e),transparent:!0,side:Xe,toneMapped:!1,depthWrite:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),g=new ce(new Bi(o*.98,o*.98/1024*300),d),_=Math.sin(i),p=Math.cos(i);g.position.set(n+_*.19,r,s+p*.19),g.rotation.y=i,g.renderOrder=2,this.scene.add(g)}buildSigns(){const t=[["赤枫谷","Ember Maple Vale",.7,-4.3,4.4],["古树岭","Elderwood Rise",.48,4.3,4.6],["雾隐营地","Hunters’ Rest",.045,-4.7,4.4]];for(const[e,n,s,i,r]of t){const o=te(Math.round(s*(this.path.length-1)),2,this.path.length-3),l=this.path[o],c=this.path[o-2],u=this.path[o+2];let h=u.x-c.x,f=u.z-c.z;const d=Math.hypot(h,f)||1;h/=d,f/=d;const g=f,_=-h,p=l.x+g*i,m=l.z+_*i,v=this.getHeight(p,m)+3.55,x=Math.atan2(l.x-p,l.z-m);this.placeSign(e,n,p,m,x,v,r)}if(this.gate){const e=this.gate,n=1.62,s=e.x-e.dirX*n,i=e.z-e.dirZ*n;this.placeSign("烬角王庭","Court of the Emberhorn",s,i,e.yaw+Math.PI,e.y+17.42,6.6,!1)}}buildPickups(){const t=new me({color:5209409,roughness:.85}),e=new me({color:7315538,roughness:.85}),n=new me({color:16756828,emissive:12077590,emissiveIntensity:.65,roughness:.42,metalness:.05}),s=new me({color:16768924,emissive:16753214,emissiveIntensity:1.35,roughness:.3,metalness:.05}),i=new Bo({map:this.scoutTexture,color:16757339,transparent:!0,opacity:.2,blending:fn,depthWrite:!1,fog:!1}),r=new Rn(1,1,1),o=[.235,.47,.655,.815];for(let l=0;l<o.length;l++){let c=o[l],u=this.pathPointAt(c),h=l%2===0?1:-1,f=0,d=0,g=0;for(let x=0;x<8;x++){const M=te(Math.round(c*(this.path.length-1)),3,this.path.length-4);u=this.path[M];const T=this.path[M+2].x-this.path[M-2].x,E=this.path[M+2].z-this.path[M-2].z,A=Math.hypot(T,E)||1;if(f=u.x+E/A*3.9*h,d=u.z+-T/A*3.9*h,g=this.getHeight(f,d),g>La+.8&&!this.isOnBridge(f,d))break;c+=.025,h=-h}const _=new ee;_.position.set(f,g,d),_.userData.baseY=g;const p=new ce(r,t);p.scale.set(.13,1.05,.13),p.position.y=.54,_.add(p);for(const[x,M,T,E,A]of[[-.3,.45,0,.85,.2],[.3,.58,.05,-.85,.4],[.05,.36,-.28,.6,1.5]]){const C=new ce(r,e);C.scale.set(.62,.11,.24),C.position.set(x,M,T),C.rotation.set(0,A,E),_.add(C)}for(let x=0;x<6;x++){const M=x/6*Pt,T=new ce(r,n);T.scale.set(.2,.36,.18),T.position.set(Math.cos(M)*.3,1.04+.06*Math.cos(x*2),Math.sin(M)*.3),T.rotation.set(.42*Math.sin(M),M,.62*Math.cos(M)),_.add(T)}const m=new ce(r,s);m.scale.setScalar(.22),m.position.y=1.12,_.add(m);const v=new lc(i);v.scale.set(1.35,1.35,1),v.position.y=1.05,_.add(v);for(let x=0;x<5;x++){const M=x/5*Pt,T=new ce(r,s);T.scale.set(.1,.07,.1),T.position.set(Math.cos(M)*.82,.1,Math.sin(M)*.82),_.add(T)}this.scene.add(_),this.pickups.push({kind:"flower",name:"炎晶花",pos:new R(f,g+1.2,d),group:_,collected:!1,phase:l*1.7})}}buildEnvironment(){this.hemi=new Nd(13034226,5526079,1.12),this.scene.add(this.hemi),this.sun=new xc(16765602,3.6),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.left=-58,this.sun.shadow.camera.right=58,this.sun.shadow.camera.top=58,this.sun.shadow.camera.bottom=-58,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=230,this.sun.shadow.bias=-35e-5,this.sun.shadow.normalBias=.045,this.scene.add(this.sun),this.scene.add(this.sun.target),this.fill=new xc(8826326,.68),this.fill.position.set(55,38,-42),this.scene.add(this.fill);const t=`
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
      }`;this.skyMat=new Fe({uniforms:{uZenith:{value:new J("#17486f")},uMid:{value:new J("#4f8aa8")},uHorizon:{value:new J("#ffb172")},uGround:{value:new J("#66776d")},uSunColor:{value:new J("#ffd79a")},uSunDir:{value:this.sunDir.clone()},uTime:{value:0}},vertexShader:t,fragmentShader:e,side:cn,depthWrite:!1,depthTest:!1,fog:!1}),this.sky=new ce(new vl(1,40,24),this.skyMat),this.sky.frustumCulled=!1,this.sky.renderOrder=-1e3,this.scene.add(this.sky);const n=new Bo({map:this.scoutTexture,color:16761731,transparent:!0,opacity:.62,blending:fn,depthWrite:!1,depthTest:!0,fog:!1});this.sunSprite=new lc(n),this.sunSprite.scale.set(120,120,1),this.scene.add(this.sunSprite);const s=`
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,i=`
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
      }`;this.waterMat=new Fe({uniforms:{uTime:{value:0},uDeep:{value:new J("#0b3741")},uShallow:{value:new J("#23868b")},uSkyLow:{value:new J("#f3b480")},uSkyHigh:{value:new J("#5b93b4")},uSunColor:{value:new J("#ffd59a")},uSunDir:{value:this.sunDir.clone()},uFogColor:{value:this.scene.fog.color.clone()},uFogDensity:{value:this.scene.fog.density}},vertexShader:s,fragmentShader:i,transparent:!0,depthWrite:!1,side:Xe}),this.water=new ce(new Bi(440,440,1,1),this.waterMat),this.water.rotation.x=-Math.PI/2,this.water.position.set(0,La,0),this.water.renderOrder=1,this.water.frustumCulled=!1,this.scene.add(this.water),this.buildFarMountains(),this.buildClouds(),this.buildBirds(),this.buildAtmosphere()}buildFarMountains(){const t=new Qe("far-ridges-14"),e=[],n=new J("#496870"),s=new J("#668286"),i=new J("#8b9f9c"),r=new J("#e4e7dc"),o=21;for(let h=0;h<o;h++){const f=h/o*Pt+t.range(-.12,.12),d=t.range(142,215),g=Math.cos(f)*d,_=Math.sin(f)*d,p=Math.max(0,Math.cos(f)*-.7+Math.sin(f)*-.7),m=t.range(46,86)+p*32,v=m*t.range(.52,.72),x=5,M=[.3,.25,.2,.15,.1];let T=-12,E=v;for(let A=0;A<x;A++){const C=m*M[A],b=E*(A===x-1?.12:.76),y=new _l(b,E,C,4,1,!1);y.rotateY(Math.PI/4+t.range(-.16,.16)),y.translate(g+t.range(-3.5,3.5),T+C/2,_+t.range(-3.5,3.5));const L=y.getAttribute("position"),I=new Float32Array(L.count*3),F=A<2?n:A<4?s:m>92?r:i;for(let G=0;G<L.count;G++){const W=(L.getY(G)-T)/C,Y=F.clone().lerp(A>=3&&m>100?r:i,se(W*.35+A*.09));I[G*3]=Y.r,I[G*3+1]=Y.g,I[G*3+2]=Y.b}y.setAttribute("color",new Ne(I,3)),e.push(y),T+=C,E=b}}const l=zg(e,!1);for(const h of e)h.dispose();if(!l)return;const c=new pc({vertexColors:!0,flatShading:!0}),u=new ce(l,c);u.name="far-mountains",u.frustumCulled=!1,this.farGroup.add(u),this.scene.add(this.farGroup)}buildClouds(){const t=new Qe("chunky-clouds-3"),e=220,n=new Rn(1,1,1),s=new pc({color:16777215,emissive:7692622,emissiveIntensity:.4,transparent:!0,opacity:.9,depthWrite:!1,fog:!1}),i=new Go(n,s,e);i.name="voxel-clouds",i.frustumCulled=!1,i.renderOrder=-30;const r=new Oe,o=new J;let l=0;for(let c=0;c<32&&l<e-6;c++){const u=t.range(0,Pt),h=t.range(110,270),f=Math.cos(u)*h,d=Math.sin(u)*h,g=t.range(62,105)+h*.08,_=t.int(4,6);for(let p=0;p<_&&l<e;p++){const m=t.range(13,26),v=t.range(2.4,4.8),x=t.range(8,17);r.position.set(f+t.range(-18,18),g+t.range(-2.4,2.4),d+t.range(-10,10)),r.scale.set(m,v,x),r.rotation.set(0,t.range(-.4,.4),0),r.updateMatrix(),i.setMatrixAt(l,r.matrix);const M=.9+Math.sin(u-2.3)*.06+t.range(-.03,.03);o.setRGB(M,M*.9,M*.8),i.setColorAt(l,o),l++}}i.count=l,i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),this.cloudMesh=i,this.scene.add(i)}buildBirds(){const t=new Qe("crag-birds-2"),e=new zi({color:2569263,side:Xe}),n=new Rn(1,1,1);for(let s=0;s<8;s++){const i=new ee,r=new ee,o=new ee,l=new ce(n,e),c=new ce(n,e);l.scale.set(1.25,.055,.34),l.position.x=-.625,c.scale.set(1.25,.055,.34),c.position.x=.625,r.add(l),o.add(c),i.add(r,o),i.scale.setScalar(t.range(.75,1.3)),this.scene.add(i),this.birds.push({group:i,wingL:r,wingR:o,a:t.range(0,Pt),r:t.range(36,86),y:t.range(32,58),speed:t.range(.055,.1)*(t.chance(.5)?1:-1),phase:t.range(0,Pt)})}}buildAtmosphere(){const t=new Qe("spirit-lights-77"),e=[],n=(p,m,v,x,M,T)=>{for(let E=0;E<x;E++){const A=t.range(0,Pt),C=t.range(M,T);e.push({x0:p+Math.cos(A)*C,z0:m+Math.sin(A)*C,y0:v+t.range(.8,6),r:t.range(.5,2.6),speed:t.range(.3,1),phase:t.range(0,Pt)})}};n(this.ancientTree.x,this.ancientTree.z,this.ancientTree.y,44,4,12),n(this.arena.x,this.arena.z,this.arenaY,34,8,25),n(this.camp.x,this.camp.z,this.campY,12,3,10);for(let p=0;p<38;p++){const m=t.range(-78,78),v=Yr(m)+t.range(-9,9);e.push({x0:v,z0:m,y0:Math.max(La+.4,this.rawHeight(v,m)+.7),r:t.range(.5,2.3),speed:t.range(.25,.8),phase:t.range(0,Pt)})}for(let p=0;p<44;p++){const m=t.range(-75,75),v=t.range(-75,75);e.push({x0:m,z0:v,y0:this.rawHeight(m,v)+t.range(.8,3.4),r:t.range(.5,2.2),speed:t.range(.25,.75),phase:t.range(0,Pt)})}const s=new Float32Array(e.length*3),i=new Float32Array(e.length*3),r=[new J("#ffe6a4"),new J("#bfffc6"),new J("#9df5e1"),new J("#ffd07a")];for(let p=0;p<e.length;p++){s[p*3]=e[p].x0,s[p*3+1]=e[p].y0,s[p*3+2]=e[p].z0;const m=r[p%r.length];i[p*3]=m.r,i[p*3+1]=m.g,i[p*3+2]=m.b}const o=new Be;o.setAttribute("position",new Ne(s,3)),o.setAttribute("color",new Ne(i,3));const l=new Ho({size:.48,map:this.scoutTexture,transparent:!0,opacity:.82,blending:fn,depthWrite:!1,vertexColors:!0,sizeAttenuation:!0,fog:!1});this.fireflies=new Wo(o,l),this.fireflies.frustumCulled=!1,this.fireflies.renderOrder=5,this.scene.add(this.fireflies),this.fireflyData=e;const c=34;this.scoutflyData=[];for(let p=0;p<c;p++)this.scoutflyData.push({t:.045+p/c*.92,offset:(p%2===0?1:-1)*(.9+p%5*.38),lift:2.1+p%4*.38,speed:.007+p%3*.002,phase:t.range(0,Pt)});const u=new Float32Array(c*3),h=new Float32Array(c*3),f=new J("#ffe096"),d=new J("#8cf4df");for(let p=0;p<c;p++){const m=p%3===0?d:f;h[p*3]=m.r,h[p*3+1]=m.g,h[p*3+2]=m.b}const g=new Be;g.setAttribute("position",new Ne(u,3)),g.setAttribute("color",new Ne(h,3));const _=new Ho({size:.62,map:this.scoutTexture,transparent:!0,opacity:.9,blending:fn,depthWrite:!1,vertexColors:!0,sizeAttenuation:!0,fog:!1});this.scoutflies=new Wo(g,_),this.scoutflies.frustumCulled=!1,this.scoutflies.renderOrder=5,this.scene.add(this.scoutflies)}finalizeDecor(){if(this.decorFinalized)return;const t=this.terrainBuilder.build(this.scene,this.materials),e=this.decorBuilder.build(this.scene,this.materials);this.instanceCount=t.instances+e.instances+this.grassCount,this.drawCallsBefore=t.meshes+e.meshes,this.decorFinalized=!0}update(t,e,n,s){if(this.timeAcc=e,this.lastPlayerPos.copy(n),this.windUniform.value=e,this.skyMat&&(this.skyMat.uniforms.uTime.value=e,this.sky.position.copy(s),this.sunSprite.position.copy(s).addScaledVector(this.sunDir,520),this.waterMat.uniforms.uTime.value=e,this.cloudMesh&&(this.cloudMesh.rotation.y=e*.0022)),this.sun){const i=Math.round(n.x/2)*2,r=Math.round(n.z/2)*2;this.sun.position.set(i+this.sunDir.x*95,this.sunDir.y*95,r+this.sunDir.z*95),this.sun.target.position.set(i,0,r),this.sun.target.updateMatrixWorld()}if(this.campfire){const i=this.campfire;i.light.intensity=50+Math.sin(e*11.3)*8+Math.sin(e*19.7)*4;for(let r=0;r<i.flames.length;r++){const o=i.flames[r],l=o.userData.phase,c=o.userData.base;o.position.y=.18+Math.abs(Math.sin(e*5.2+l))*.62+r*.045,o.scale.set(c*(.6+.35*Math.sin(e*7.5+l)),c*(.8+1.15*Math.abs(Math.sin(e*5.5+l))),c*(.6+.35*Math.cos(e*6.1+l))),o.rotation.y=e*1.2+l}}this.arenaGlow&&(this.arenaGlow.intensity=this.arenaGlowBase*(.82+.18*Math.sin(e*2.1))+this.arenaHeat*95);for(let i=0;i<this.runeMats.length;i++){const r=this.runeMats[i],o=r.userData.baseOpacity??r.opacity;r.userData.baseOpacity===void 0&&(r.userData.baseOpacity=r.opacity),r.opacity=o*(.76+.24*Math.sin(e*1.8+i*1.3))+this.arenaHeat*.18}for(const i of this.birds){i.a+=i.speed*t,i.group.position.set(Math.cos(i.a)*i.r,i.y+Math.sin(i.a*2+i.phase)*3.2,-8+Math.sin(i.a)*i.r),i.group.rotation.y=-i.a+(i.speed<0?Math.PI:0);const r=Math.sin(e*4.6+i.phase)*.42;i.wingL.rotation.z=.16+r,i.wingR.rotation.z=-.16-r}if(this.fireflies){const i=this.fireflies.geometry.getAttribute("position");for(let r=0;r<this.fireflyData.length;r++){const o=this.fireflyData[r];i.setXYZ(r,o.x0+Math.cos(e*o.speed+o.phase)*o.r+Math.sin(e*.7+o.phase)*.7,o.y0+Math.sin(e*1.15+o.phase*2)*.62,o.z0+Math.sin(e*o.speed*.83+o.phase)*o.r)}i.needsUpdate=!0}if(this.scoutflies){const i=this.scoutflies.geometry.getAttribute("position");for(let r=0;r<this.scoutflyData.length;r++){const o=this.scoutflyData[r],c=(.035+((o.t-.035+e*o.speed)%.94+.94)%.94)*(this.path.length-1),u=Math.floor(c),h=Math.min(this.path.length-1,u+1),f=this.path[u],d=this.path[h],g=c-u,_=Yt(f.x,d.x,g),p=Yt(f.z,d.z,g),m=d.x-f.x,v=d.z-f.z,x=Math.hypot(m,v)||1,M=o.offset+Math.sin(e*.8+o.phase)*.5;i.setXYZ(r,_+v/x*M+Math.cos(e*.5+o.phase)*.35,Yt(f.y,d.y,g)+o.lift+Math.sin(e*1.6+o.phase)*.42,p+-m/x*M+Math.sin(e*.45+o.phase)*.35)}i.needsUpdate=!0}for(const i of this.pickups){if(i.collected)continue;const r=i.group.userData.baseY??i.group.position.y;i.group.userData.baseY===void 0&&(i.group.userData.baseY=r),i.group.position.y=r+Math.sin(e*1.5+i.phase)*.07,i.group.rotation.y+=t*.35}}}class nh{points;geo;mat;particles=[];max;pos;col;size;alpha;scaleUniform={value:800};constructor(t,e,n,s){this.max=e,this.geo=new Be,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.geo.setAttribute("position",new Ne(this.pos,3).setUsage(na)),this.geo.setAttribute("aColor",new Ne(this.col,3).setUsage(na)),this.geo.setAttribute("aSize",new Ne(this.size,1).setUsage(na)),this.geo.setAttribute("aAlpha",new Ne(this.alpha,1).setUsage(na)),this.geo.setDrawRange(0,0),this.mat=new Fe({uniforms:{uScale:this.scaleUniform,uSoft:{value:n?.25:.55}},vertexShader:`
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
        }`,transparent:!0,depthWrite:!1,blending:n?fn:Fi}),this.points=new Wo(this.geo,this.mat),this.points.name=s,this.points.frustumCulled=!1,this.points.renderOrder=n?8:7,t.add(this.points)}setScale(t){this.scaleUniform.value=t}emit(t){this.particles.length>=this.max&&this.particles.shift(),this.particles.push(t)}update(t){const e=this.particles;let n=0;for(let s=0;s<e.length&&n<this.max;s++){const i=e[s];if(i.life-=t,i.life<=0)continue;i.vy-=i.gravity*t;const r=Math.max(0,1-i.drag*t);i.vx*=r,i.vz*=r,i.vy*=r,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,e[n++]=i;const o=1-i.life/i.maxLife,l=n-1;this.pos[l*3]=i.x,this.pos[l*3+1]=i.y,this.pos[l*3+2]=i.z;const c=Yt(1,i.grow,o);this.size[l]=i.size*c,this.col[l*3]=i.r,this.col[l*3+1]=i.g,this.col[l*3+2]=i.b;const u=o<.12?o/.12:Math.pow(1-(o-.12)/.88,1.35);this.alpha[l]=Math.max(0,u)*i.alpha}e.length=n,this.geo.setDrawRange(0,n),this.geo.getAttribute("position").needsUpdate=!0,this.geo.getAttribute("aColor").needsUpdate=!0,this.geo.getAttribute("aSize").needsUpdate=!0,this.geo.getAttribute("aAlpha").needsUpdate=!0}}const ih=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,sh=`
  precision highp float;
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    float edge = sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265);
    edge = pow(max(edge, 0.0), 0.65);
    float radial = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
    float core = smoothstep(0.45, 0.8, vUv.y) * edge;
    float a = (radial * edge * 0.7 + core * 0.6) * uOpacity;
    gl_FragColor = vec4(uColor * (1.2 + core * 1.4), a);
  }`;function Kg(){const e=[],n=[],s=[];for(let r=0;r<=30;r++){const o=r/30,l=(o-.5)*2.3,c=.5+.14*Math.abs(Math.cos(l*1.15));for(const u of[c,1])e.push(Math.sin(l)*u,0,Math.cos(l)*u),n.push(o,u===c?0:1);if(r<30){const u=r*2;s.push(u,u+1,u+2,u+1,u+3,u+2)}}const i=new Be;return i.setAttribute("position",new de(e,3)),i.setAttribute("uv",new de(n,2)),i.setIndex(s),i.computeVertexNormals(),i}function Zg(a=28){const t=[0,0,0],e=[0],n=[0],s=[];for(let r=0;r<=a;r++){const l=(r/a-.5)*2;t.push(Math.sin(l)*1,0,Math.cos(l)*1),e.push(1),n.push(l)}for(let r=1;r<=a;r++)s.push(0,r,r+1);const i=new Be;return i.setAttribute("position",new de(t,3)),i.setAttribute("aRad",new de(e,1)),i.setAttribute("aSide",new de(n,1)),i.setIndex(s),i}const ah=`
  attribute float aRad;
  attribute float aSide;
  varying float vRad;
  varying float vSide;
  varying vec2 vUv2;
  void main() {
    vRad = aRad; vSide = aSide; vUv2 = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`,rh=`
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
  }`;class jg{scene;hot;soft;rng=new Qe("combat-fx-3");slashGeo=Kg();sectorGeos={};circleGeo=(()=>{const t=new Bi(2,2);return t.rotateX(-Math.PI/2),t.setAttribute("aRad",new de(new Float32Array(t.attributes.position.count),1)),t.setAttribute("aSide",new de(new Float32Array(t.attributes.position.count),1)),t})();slashes=[];travels=[];waves=[];teleHandles=new Set;ambientClock=0;smokeClock=0;leafClock=0;worldRef=null;scale=800;constructor(t){this.scene=t,this.hot=new nh(t,1e3,!0,"hot-particles"),this.soft=new nh(t,520,!1,"soft-particles")}resize(t,e){this.scale=t*.5/Math.tan(e*Math.PI/180/2),this.hot.setScale(this.scale),this.soft.setScale(this.scale)}burst(t,e={}){const{count:n=16,colors:s=["#ffb347","#ff7a2e","#ffe2a0"],speed:i=[2,7],up:r=2.5,size:o=[.12,.32],life:l=[.35,.8],gravity:c=5,drag:u=1.2,grow:h=.5,alpha:f=1,spread:d=.3,variance:g=.55}=e,_=s.map(p=>new J(p));for(let p=0;p<n;p++){const m=this.rng.range(0,Pt),v=this.rng.range(-.3,1.2),x=this.rng.range(i[0],i[1]),M=_[p%_.length],T=1+this.rng.range(0,g);this.hot.emit({x:t.x+this.rng.range(-d,d),y:t.y+this.rng.range(-d*.5,d),z:t.z+this.rng.range(-d,d),vx:Math.cos(m)*Math.cos(v)*x,vy:Math.sin(v)*x+r*.35,vz:Math.sin(m)*Math.cos(v)*x,life:this.rng.range(l[0],l[1]),maxLife:l[1],size:this.rng.range(o[0],o[1]),grow:h,r:M.r*T,g:M.g*T,b:M.b*T,alpha:f,gravity:c,drag:u})}}dust(t,e=10,n=2.5,s="#b6a17f"){const i=new J(s);for(let r=0;r<e;r++){const o=this.rng.range(0,Pt),l=this.rng.range(0,n),c=this.rng.range(.8,1.7);this.soft.emit({x:t.x+Math.cos(o)*l,y:t.y+this.rng.range(.1,.7),z:t.z+Math.sin(o)*l,vx:Math.cos(o)*this.rng.range(.4,1.5),vy:this.rng.range(.5,1.6),vz:Math.sin(o)*this.rng.range(.4,1.5),life:c,maxLife:c,size:this.rng.range(.7,1.45),grow:1.8,r:i.r,g:i.g,b:i.b,alpha:this.rng.range(.2,.4),gravity:-.15,drag:1.3})}}smoke(t,e="#8d8580",n=1){const s=new J(e),i=this.rng.range(2.2,3.6);this.soft.emit({x:t.x+this.rng.range(-.25,.25),y:t.y,z:t.z+this.rng.range(-.25,.25),vx:this.rng.range(-.25,.25)+.25,vy:this.rng.range(.65,1.15)*n,vz:this.rng.range(-.2,.3),life:i,maxLife:i,size:this.rng.range(.5,.8),grow:2.7,r:s.r,g:s.g,b:s.b,alpha:this.rng.range(.14,.26),gravity:-.12,drag:.4})}fireBurst(t,e,n=.38,s=6){for(let i=0;i<s;i++){const r=this.rng.range(-n,n),o=this.rng.range(5.5,9.5),l=e.x*Math.cos(r)-e.z*Math.sin(r),c=e.x*Math.sin(r)+e.z*Math.cos(r),u=this.rng.range(.3,.62),h=this.rng.chance(.4);this.hot.emit({x:t.x+this.rng.range(-.3,.3),y:t.y+this.rng.range(-.2,.5),z:t.z+this.rng.range(-.3,.3),vx:l*o,vy:this.rng.range(.2,1.4),vz:c*o,life:u,maxLife:u,size:this.rng.range(.3,h?.72:.5),grow:1.7,r:h?2.1:1.7,g:h?1.05:.42,b:h?.36:.1,alpha:.95,gravity:-.9,drag:1})}}spawnSlash(t,e,n={}){const{range:s=3.4,heavy:i=!1,dir:r=1,color:o=i?"#89fff0":"#c9fff3",tilt:l=-.2}=n,c=new ee,u=[],h=i?2:1;for(let f=0;f<h;f++){const d=new Fe({uniforms:{uColor:{value:new J(o)},uOpacity:{value:.9}},vertexShader:ih,fragmentShader:sh,transparent:!0,depthWrite:!1,blending:fn,side:Xe}),g=new ce(this.slashGeo,d);g.scale.setScalar(f===0?1:.72),g.rotation.x=f===0?-.08:.1,g.position.y=f===0?0:.12,g.renderOrder=9,c.add(g),u.push(d)}c.position.set(t.x,t.y,t.z),c.rotation.y=e+r*.55,c.rotation.x=l,c.scale.setScalar(s*.82),this.scene.add(c),this.slashes.push({group:c,mats:u,t:0,life:i?.42:.27,range:s,sweep:r*-1.5,yaw:e+r*.55,tilt:l})}spawnShockwave(t,e,n="#ff9145",s=.55,i=.6,r=.16){const o=new nr(1-r,1,72,1),l=new zi({color:n,transparent:!0,opacity:.86,blending:fn,depthWrite:!1,side:Xe}),c=new ce(o,l);c.rotation.x=-Math.PI/2,c.position.copy(t),c.position.y+=.12,c.scale.setScalar(i),c.renderOrder=6,this.scene.add(c),this.waves.push({mesh:c,mat:l,t:0,life:s,from:i,to:e,baseOpacity:.86})}spawnTravelingSlash(t,e,n=13.5,s=30,i="#8ffff0"){const r=new ee,o=[];for(let l=0;l<2;l++){const c=new Fe({uniforms:{uColor:{value:new J(l===0?i:"#ffe2a1")},uOpacity:{value:.92}},vertexShader:ih,fragmentShader:sh,transparent:!0,depthWrite:!1,blending:fn,side:Xe}),u=new ce(this.slashGeo,c);u.rotation.x=-Math.PI/2,u.scale.setScalar(l===0?1:.7),u.position.y=l===0?0:.35,u.renderOrder=9,r.add(u),o.push(c)}r.position.set(t.x,t.y+.75,t.z),r.rotation.y=e,r.scale.set(2.3,2.8,2.3),this.scene.add(r),this.travels.push({group:r,mats:o,t:0,life:n/s,speed:s,dirX:Math.sin(e),dirZ:Math.cos(e)})}spawnTelegraph(t){const e=t.color??16739117,n={uColor:{value:new J(e)},uProgress:{value:0},uTime:{value:0},uOpacity:{value:.9}};let s;if(t.shape==="circle"){const r=new Fe({uniforms:n,vertexShader:ah,fragmentShader:rh,transparent:!0,depthWrite:!1,blending:fn,side:Xe});s=new ce(this.circleGeo,r),s.rotation.x=-Math.PI/2,s.position.set(t.x,t.y+.085,t.z),s.scale.set(t.radius??4.5,1,t.radius??4.5)}else{const r=new Fe({uniforms:n,vertexShader:ah,fragmentShader:rh,transparent:!0,depthWrite:!1,blending:fn,side:Xe});if(r.defines={CONE_MODE:1},s=new ce(this.sectorGeos.sector??(this.sectorGeos.sector=Zg(30)),r),s.position.set(t.x,t.y+.09,t.z),s.rotation.y=t.yaw??0,s.scale.set(t.length??10,1,t.length??10),s.userData.halfAngle=t.halfAngle??.35,t.halfAngle!==void 0){const o=t.halfAngle.toFixed(3);this.sectorGeos[o]||(this.sectorGeos[o]=$g(t.halfAngle)),s.geometry=this.sectorGeos[o]}}s.renderOrder=4,s.frustumCulled=!1,this.scene.add(s);const i={mesh:s,setProgress:r=>{n.uProgress.value=se(r)},remove:()=>{this.scene.remove(s),s.material.dispose(),this.teleHandles.delete(i)}};return this.teleHandles.add(i),i}update(t,e,n,s){for(const i of this.teleHandles){const r=i.mesh.material.uniforms;r.uTime.value=e}for(let i=this.slashes.length-1;i>=0;i--){const r=this.slashes[i];r.t+=t;const o=se(r.t/r.life),l=r.range*(.82+fs(o)*.36);r.group.scale.setScalar(l),r.group.rotation.y=r.yaw+r.sweep*fs(o);const c=Math.pow(1-o,1.35);for(let u=0;u<r.mats.length;u++)r.mats[u].uniforms.uOpacity.value=c*(u===0?.92:.55);if(o>=1){this.scene.remove(r.group);for(const u of r.mats)u.dispose();this.slashes.splice(i,1)}}for(let i=this.waves.length-1;i>=0;i--){const r=this.waves[i];r.t+=t;const o=se(r.t/r.life),l=Yt(r.from,r.to,fs(o));r.mesh.scale.set(l,l,1),r.mat.opacity=r.baseOpacity*Math.pow(1-o,1.6),o>=1&&(this.scene.remove(r.mesh),r.mesh.geometry.dispose(),r.mat.dispose(),this.waves.splice(i,1))}for(let i=this.travels.length-1;i>=0;i--){const r=this.travels[i];r.t+=t;const o=se(r.t/r.life);r.group.position.x+=r.dirX*r.speed*t,r.group.position.z+=r.dirZ*r.speed*t;const l=(1-Math.pow(o,2.5))*.96;for(let c=0;c<r.mats.length;c++)r.mats[c].uniforms.uOpacity.value=l*(c===0?.95:.55);if(r.group.scale.set(2.3+o*.3,2.8+o*.2,2.3+o*.3),o>=1){this.scene.remove(r.group);for(const c of r.mats)c.dispose();this.travels.splice(i,1)}}this.hot.update(t),this.soft.update(t)}updateAmbient(t,e,n,s,i){if(this.worldRef=n,!i)return;if(this.ambientClock+=t,this.ambientClock>.16){this.ambientClock=0;const l=this.rng.range(0,Pt),c=this.rng.range(3,15),u=s.x+Math.cos(l)*c,h=s.z+Math.sin(l)*c,f=s.y+this.rng.range(.8,4.5),d=this.rng.range(2.2,4),g=this.rng.chance(.55);this.hot.emit({x:u,y:f,z:h,vx:this.rng.range(-.25,.25),vy:this.rng.range(.05,.3),vz:this.rng.range(-.25,.25),life:d,maxLife:d,size:this.rng.range(.035,.08),grow:.7,r:g?1.5:.72,g:g?1.05:1.25,b:g?.52:1,alpha:this.rng.range(.25,.6),gravity:-.02,drag:.2})}const r=n.campfire;if(r&&Math.hypot(s.x-r.pos.x,s.z-r.pos.z)<55&&(this.smokeClock+=t,this.smokeClock>.16&&(this.smokeClock=0,this.smoke(new R(r.pos.x,r.pos.y+1.3,r.pos.z),"#786f6c",1))),Math.hypot(s.x-n.arena.x,s.z-n.arena.z)<64&&(this.leafClock+=t,this.leafClock>.11)){this.leafClock=0;const l=this.rng.range(0,Pt),c=this.rng.range(4,17),u=this.rng.pick(["#a94b25","#c36a33","#d99048","#89361f"]),h=new J(u),f=this.rng.range(3.2,5.5);this.soft.emit({x:s.x+Math.cos(l)*c,y:s.y+this.rng.range(4,8),z:s.z+Math.sin(l)*c,vx:this.rng.range(-.6,.3),vy:this.rng.range(-.65,-.35),vz:this.rng.range(.2,.8),life:f,maxLife:f,size:this.rng.range(.13,.26),grow:1,r:h.r*1.15,g:h.g*1.15,b:h.b*1.15,alpha:.85,gravity:.05,drag:.1})}}}function $g(a,t=20){const e=[0,0,0],n=[0],s=[0],i=[];for(let o=0;o<=t;o++){const l=(o/t-.5)*2,c=l*a;e.push(Math.sin(c)*1,0,Math.cos(c)*1),n.push(1),s.push(l)}for(let o=1;o<=t;o++)i.push(0,o,o+1);const r=new Be;return r.setAttribute("position",new de(e,3)),r.setAttribute("aRad",new de(n,1)),r.setAttribute("aSide",new de(s,1)),r.setIndex(i),r}const hs={ty:0,tp:0,tr:0,arx:-.45,arz:.12,alx:.06,alz:-.08,wx:-1.12,wz:.12,ll:0,lr:0,llz:0,lrz:0,hx:.02,hy:0,by:0},He=(a,t={})=>({t:a,...hs,...t}),oh=[{duration:.5,hitTime:.235,lunge:.72,keys:[He(0),He(.28,{ty:.95,tp:-.06,tr:-.04,arx:-1.5,arz:.86,wx:-.55,wz:-.18,alx:.55,alz:-.25,ll:-.26,lr:.24,by:-.06,hy:-.3}),He(.53,{ty:-.92,tp:.1,tr:.06,arx:-1.45,arz:-.38,wx:.18,wz:.12,alx:-.32,alz:-.4,ll:-.2,lr:.34,by:-.08,hy:-.15}),He(.76,{ty:-.45,tp:.04,arx:-1.2,arz:-.1,wx:-.25,wz:.1,ll:-.1,lr:.15,by:-.03}),He(1)]},{duration:.47,hitTime:.215,lunge:.62,keys:[He(0,{ty:-.3,tp:.03,arx:-1.2,arz:-.1,wx:-.4,wz:.1}),He(.27,{ty:-1,tp:.05,arx:-1.45,arz:-.52,wx:-.1,wz:-.15,alx:.25,alz:.12,ll:.2,lr:-.2,hy:.3,by:-.04}),He(.52,{ty:1,tp:-.06,arx:-1.4,arz:.86,wx:.15,wz:.12,alx:-.42,alz:-.3,ll:.14,lr:.26,hy:.15,by:-.07}),He(.76,{ty:.42,tp:.03,arx:-1.15,arz:.22,wx:-.3,wz:.1,ll:.08,lr:.1,by:-.03}),He(1)]},{duration:.67,hitTime:.32,lunge:1.05,keys:[He(0,{ty:.2,tp:.02,arx:-1.1,arz:.2,wx:-.35}),He(.33,{ty:.62,tp:-.32,arx:-2.66,arz:.42,wx:.45,wz:.12,alx:-.9,alz:-.35,ll:-.24,lr:.3,by:.28,hx:-.2}),He(.54,{ty:-.35,tp:.35,arx:-.72,arz:-.2,wx:.78,wz:.04,alx:.22,alz:-.2,ll:-.4,lr:.45,by:-.14,hx:.1}),He(.78,{ty:-.15,tp:.1,arx:-.8,arz:-.05,wx:.1,wz:.1,ll:-.18,lr:.2,by:-.04}),He(1)]}],lh={duration:.86,hitTime:.34,lunge:1.35,keys:[He(0,{ty:.7,tp:-.14,tr:-.04,arx:-2.5,arz:.47,wx:.52,wz:.1,alx:-1.1,alz:.1,ll:-.28,lr:.3,hx:-.08,hy:-.15,by:-.1}),He(.25,{ty:1,tp:-.27,tr:-.08,arx:-2.55,arz:.58,wx:.55,wz:.12,alx:-1.3,alz:.2,ll:-.3,lr:.32,by:.12,hx:-.12,hy:-.2}),He(.45,{ty:-.95,tp:.33,tr:.08,arx:-.78,arz:-.34,wx:.78,wz:.03,alx:.3,alz:-.25,ll:-.38,lr:.45,by:-.18,hy:.1}),He(.7,{ty:-.48,tp:.12,arx:-1,arz:-.1,wx:.1,wz:.1,ll:-.2,lr:.24,by:-.06}),He(1)]},Jg=new Rn(1,1,1);class Qg{root=new ee;pos=new R;rollG=new ee;modelG=new ee;torso=new ee;headG=new ee;armL=new ee;armR=new ee;weaponG=new ee;legL=new ee;legR=new ee;capeSegs=[];scarfTails=[];emblem;rng=new Qe("hunter-rig-17");maxHp=120;hp=120;maxStamina=100;stamina=100;potions=3;state="idle";stateTime=0;heavyPower=0;heavyCharging=!1;facingYaw=Math.PI;invulnerable=0;hurtInvuln=0;comboTimer=0;comboStep=-1;comboQueued=!1;attackStep=0;attackHitDone=!1;attackPower=0;attackDef=oh[0];attackHeavy=!1;attackLungeLeft=0;lungeDoneTime=.3;rollDir=new Lt;rollDistance=0;healApplied=!1;regenDelay=0;prevHeavy=!1;stepAcc=0;cur={...hs};runPhase=0;knockX=0;knockZ=0;chargeTick=0;world;effects;audio;callbacks;bodyMats;constructor(t,e,n,s,i){this.world=e,this.effects=n,this.audio=s,this.callbacks=i,this.root.name="hunter",this.root.add(this.rollG),this.rollG.position.y=1.12,this.rollG.add(this.modelG),this.modelG.position.y=-1.12;const r={armor:new me({color:3029829,roughness:.4,metalness:.68}),armorDark:new me({color:1778732,roughness:.46,metalness:.6}),armorLight:new me({color:6320506,roughness:.36,metalness:.72}),gold:new me({color:13081941,roughness:.3,metalness:.88}),leather:new me({color:5913128,roughness:.82,metalness:.04}),cloth:new me({color:9317412,roughness:.86,metalness:.02}),clothDark:new me({color:6430748,roughness:.9}),clothLight:new me({color:11813937,roughness:.82}),fur:new me({color:13286819,roughness:.95}),skin:new me({color:12157538,roughness:.78}),blade:new me({color:12965079,roughness:.22,metalness:.95}),edge:new me({color:13630711,emissive:4970951,emissiveIntensity:.55,roughness:.22,metalness:.7}),gem:new me({color:9436392,emissive:4581584,emissiveIntensity:1.7,roughness:.25}),eye:new me({color:1381139,roughness:.4})};this.bodyMats={cloth:r.cloth,gold:r.gold};const o=(h,f,d,g,_,p,m,v,x=0,M=0,T=0)=>{const E=new ce(Jg,f);return E.scale.set(d,g,_),E.position.set(p,m,v),E.rotation.set(x,M,T),E.castShadow=!0,E.receiveShadow=!0,h.add(E),E};this.torso.position.y=1.02,this.modelG.add(this.torso),o(this.torso,r.leather,.62,.3,.41,0,.1,0),o(this.torso,r.armor,.78,.68,.46,0,.46,0),o(this.torso,r.armorLight,.52,.3,.09,0,.55,.26),o(this.torso,r.gold,.3,.06,.11,0,.66,.275),o(this.torso,r.gem,.1,.14,.06,0,.51,.315),o(this.torso,r.leather,.74,.1,.49,0,.16,0),o(this.torso,r.gold,.18,.16,.07,0,.16,.255),o(this.torso,r.fur,.96,.2,.58,0,.84,0),o(this.torso,r.fur,.36,.16,.24,-.32,.92,.1,.05,.2,-.1),o(this.torso,r.fur,.3,.13,.22,.36,.93,.08,-.05,-.25,.12),o(this.torso,r.cloth,.3,.42,.07,0,-.12,.225,.08,0,0),o(this.torso,r.gold,.3,.05,.085,0,-.33,.245,.08,0,0),o(this.torso,r.cloth,.26,.42,.31,-.31,-.09,.02,0,0,.12),o(this.torso,r.cloth,.26,.42,.31,.31,-.09,.02,0,0,-.12),o(this.torso,r.armorDark,.28,.12,.34,-.31,.08,.02),o(this.torso,r.armorDark,.28,.12,.34,.31,.08,.02);for(const h of[-1,1])o(this.torso,r.armorDark,.38,.34,.56,h*.6,.83,0),o(this.torso,r.armorLight,.3,.14,.62,h*.62,.98,0),o(this.torso,r.gold,.07,.36,.58,h*.8,.83,0),o(this.torso,r.fur,.32,.1,.55,h*.57,.68,0),o(this.torso,r.armorLight,.09,.22,.09,h*.82,1.06,-.05,0,0,h*-.25);this.headG.position.set(0,1.02,0),this.torso.add(this.headG),o(this.headG,r.skin,.4,.4,.4,0,.16,0),o(this.headG,r.armorDark,.48,.2,.48,0,.42,-.02),o(this.headG,r.armor,.52,.12,.52,0,.3,-.04),o(this.headG,r.armorDark,.1,.34,.42,-.25,.26,-.01),o(this.headG,r.armorDark,.1,.34,.42,.25,.26,-.01),o(this.headG,r.armor,.44,.1,.1,0,.34,.2),o(this.headG,r.gold,.47,.055,.5,0,.385,-.03),o(this.headG,r.gem,.11,.13,.07,0,.43,.235),o(this.headG,r.eye,.085,.045,.03,-.105,.235,.207),o(this.headG,r.eye,.085,.045,.03,.105,.235,.207),o(this.headG,r.clothDark,.43,.12,.07,0,.035,.205),o(this.headG,r.skin,.31,.095,.05,0,.095,.215),o(this.headG,r.gold,.085,.3,.14,0,.55,-.04,-.35,0,0),o(this.headG,r.armorLight,.07,.32,.22,0,.7,-.16,-.6,0,0),o(this.headG,r.fur,.12,.08,.13,0,.52,.04),o(this.headG,r.gold,.1,.19,.1,-.29,.57,-.05,-.25,0,-.55),o(this.headG,r.clothLight,.08,.26,.07,.29,.56,-.08,-.35,0,.6),this.armL.position.set(-.55,.77,0),this.armR.position.set(.55,.77,0),this.torso.add(this.armL,this.armR);for(const[h,f,d]of[[this.armL,-1,r.armorDark],[this.armR,1,r.armorDark]])o(h,d,.25,.5,.28,0,-.3,0),o(h,r.armor,.3,.3,.35,0,-.67,.03),o(h,r.gold,.315,.07,.37,0,-.52,.025),o(h,r.leather,.21,.14,.24,0,-.85,.07),o(h,r.armorLight,.12,.18,.42,f*.11,-.27,0);this.weaponG.position.set(0,-.86,.08),this.armR.add(this.weaponG),o(this.weaponG,r.leather,.11,.62,.11,0,.06,0),o(this.weaponG,r.gold,.11,.07,.13,0,.32,0),o(this.weaponG,r.gold,.11,.07,.13,0,-.2,0),o(this.weaponG,r.armorDark,.28,.24,.26,0,-.4,0),o(this.weaponG,r.gold,.76,.13,.22,0,.41,0),o(this.weaponG,r.gold,.22,.19,.27,-.37,.41,0),o(this.weaponG,r.gold,.22,.19,.27,.37,.41,0),o(this.weaponG,r.gem,.16,.16,.28,0,.43,0),o(this.weaponG,r.blade,.46,1.55,.15,0,1.25,0),o(this.weaponG,r.blade,.36,1.05,.15,0,2.45,0),o(this.weaponG,r.blade,.22,.36,.15,0,3.05,0),o(this.weaponG,r.armorLight,.54,.12,.2,0,.52,0),o(this.weaponG,r.edge,.065,2.3,.17,.235,1.65,0),o(this.weaponG,r.edge,.055,1,.17,.185,2.45,0),o(this.weaponG,r.edge,.05,.34,.17,.115,3.04,0),o(this.weaponG,r.gem,.07,1.2,.04,-.04,1.36,.09),o(this.weaponG,r.gold,.11,.34,.18,-.15,.62,0),o(this.weaponG,r.gold,.09,.24,.18,.16,.64,0),this.legL.position.set(-.23,1.02,0),this.legR.position.set(.23,1.02,0),this.modelG.add(this.legL,this.legR);for(const[h,f]of[[this.legL,-1],[this.legR,1]])o(h,r.armorDark,.27,.44,.31,0,-.22,0),o(h,r.armor,.31,.3,.37,0,-.5,.035),o(h,r.gold,.33,.065,.39,0,-.37,.035),o(h,r.armorDark,.27,.26,.3,0,-.72,0),o(h,r.leather,.33,.27,.46,0,-.865,.07),o(h,r.armorLight,.35,.1,.48,0,-.975,.075),o(h,r.leather,.33,.13,.14,0,-.54,.21,.3,0,0),o(h,r.gold,.09,.12,.07,f*.18,-.48,.04);let l=this.torso,c=.79,u=-.27;for(let h=0;h<3;h++){const f=new ee;f.position.set(0,c,u);const d=.64-h*.055,g=h===2?.46:.5;o(f,h===1?r.clothDark:r.cloth,d,g,.075,0,-g*.48,0),o(f,r.gold,d*.96,.045,.085,0,-g*.94,0),h===2&&(o(f,r.clothDark,d*.32,.17,.078,-d*.27,-g*1.04,0),o(f,r.clothDark,d*.22,.12,.078,d*.22,-g*1,0)),l.add(f),this.capeSegs.push(f),l=f,c=-g*.95,u=0}this.emblem=o(this.capeSegs[0],r.gold,.22,.22,.04,0,-.28,.055,0,0,Math.PI/4),o(this.torso,r.clothDark,.42,.15,.46,0,.92,-.01);for(const[h,f]of[[.16,.12],[-.15,-.1]]){const d=new ee;d.position.set(h,.88,-.26),o(d,r.clothLight,.17,.58,.065,0,-.29,0),o(d,r.clothDark,.17,.14,.07,0,-.65,0),d.rotation.z=f,this.torso.add(d),this.scarfTails.push(d)}t.add(this.root)}reset(t,e){this.pos.copy(t);const n=this.world.getHeight(t.x,t.z);this.pos.y=n,this.facingYaw=e,this.root.position.copy(this.pos),this.root.rotation.y=this.facingYaw,this.hp=this.maxHp,this.stamina=this.maxStamina,this.potions=3,this.state="idle",this.stateTime=0,this.heavyPower=0,this.heavyCharging=!1,this.invulnerable=0,this.hurtInvuln=0,this.comboTimer=0,this.comboStep=-1,this.comboQueued=!1,this.knockX=this.knockZ=0,this.stepAcc=0,this.regenDelay=0,this.prevHeavy=!1,this.rollG.rotation.set(0,0,0),this.rollG.position.y=1.12,this.modelG.position.y=-1.12,this.cur={...hs},this.attackHeavy=!1,this.attackStep=0,this.attackHitDone=!1,this.root.visible=!0}setVictory(){this.state!=="dead"&&(this.state="victory",this.stateTime=0,this.rollG.rotation.set(0,0,0),this.rollG.position.y=1.12)}applyDamage(t,e=0,n=0,s=7){if(this.state==="dead"||this.state==="victory"||this.invulnerable>0||this.hurtInvuln>0)return!1;this.hp=Math.max(0,this.hp-t),this.hurtInvuln=.7;const i=this.pos.x-e,r=this.pos.z-n,o=Math.hypot(i,r)||1;this.knockX=i/o*s,this.knockZ=r/o*s;const l=this.hp<=0;return this.callbacks.onDamaged(t,l),l&&(this.state="dead",this.stateTime=0,this.heavyCharging=!1),!0}heal(t){const e=this.hp;return this.hp=Math.min(this.maxHp,this.hp+t),this.hp-e}addStamina(t){this.stamina=te(this.stamina+t,0,this.maxStamina)}get moveSpeed(){return this.state==="sprint"?9.5:this.state==="run"?6.4:0}get facingX(){return Math.sin(this.facingYaw)}get facingZ(){return Math.cos(this.facingYaw)}get rollInvulnerable(){return this.state==="roll"&&this.stateTime<.4}notice(t){this.callbacks.onNotice(t)}aimAttack(t,e,n){return t.lockOn?t.aimYaw:Math.hypot(e,n)>.25?Math.atan2(e,n):t.aimYaw}startLight(t,e,n,s){this.attackHeavy=!1,this.attackStep=t,this.attackDef=oh[t],this.state="attack",this.stateTime=0,this.attackHitDone=!1,this.comboQueued=!1,this.attackLungeLeft=this.attackDef.lunge,this.facingYaw=this.aimAttack(e,n,s),this.audio.swish(!1,!1)}startHeavy(t){this.attackHeavy=!0,this.attackDef=lh,this.state="heavy",this.stateTime=0,this.attackHitDone=!1,this.comboQueued=!1,this.attackLungeLeft=lh.lunge,this.facingYaw=this.aimAttack(t,0,0),this.audio.swish(!0,this.heavyPower>=.68)}startCharge(t,e,n){this.state="charge",this.stateTime=0,this.heavyPower=0,this.heavyCharging=!0,this.chargeTick=0,this.facingYaw=this.aimAttack(t,e,n),this.audio.chargeTick(0)}tryDodge(t,e,n){if(!["idle","run","sprint","charge","heal"].includes(this.state))return!1;if(this.stamina<22)return this.notice("耐力不足 · 无法闪避"),!1;let s=e,i=n;const r=Math.hypot(s,i);return r<.15?(s=-Math.sin(this.facingYaw),i=-Math.cos(this.facingYaw)):(s/=r,i/=r),this.stamina-=22,this.regenDelay=.85,this.state="roll",this.stateTime=0,this.heavyCharging=!1,this.rollDir.set(s,i),this.invulnerable=.4,this.audio.swish(!1,!1),this.effects.dust(new R(this.pos.x,this.pos.y,this.pos.z),4,.9,"#c5b28f"),!0}startHeal(){this.state="heal",this.stateTime=0,this.healApplied=!1,this.potions=Math.max(0,this.potions-1)}update(t,e,n){if(t<=0)return;this.stateTime+=t,this.comboTimer=Math.max(0,this.comboTimer-t),this.comboTimer<=0&&(this.state==="idle"||this.state==="run"||this.state==="sprint")&&(this.comboStep=-1),this.invulnerable=Math.max(0,this.invulnerable-t),this.hurtInvuln=Math.max(0,this.hurtInvuln-t),this.regenDelay=Math.max(0,this.regenDelay-t);let s=n.moveX,i=n.moveZ;const r=Math.hypot(s,i);r>.001&&(s/=r,i/=r);const o=r>.08,l=n.allowInput&&this.state!=="dead"&&this.state!=="victory";if(l){let g=!1;if(n.dodgePressed&&(g=this.tryDodge(n,s,i)),!g&&this.state==="attack"){const _=this.stateTime/this.attackDef.duration;n.dodgePressed&&!this.attackHeavy&&_>.78&&this.stamina>=22&&(this.state="idle",g=this.tryDodge(n,s,i))}if(!g){if(n.potionPressed&&(this.potions<=0?this.notice("炎晶药剂已用尽"):this.hp>=this.maxHp-.5?this.notice("生命值已满"):(this.state==="idle"||this.state==="run"||this.state==="sprint")&&this.startHeal()),n.lightPressed)if(this.state==="idle"||this.state==="run"||this.state==="sprint"){const _=this.comboTimer>0&&this.comboStep>=0&&this.comboStep<2?this.comboStep+1:0;this.startLight(_,n,s,i)}else this.state==="attack"&&!this.attackHeavy&&this.attackStep<2&&this.stateTime/this.attackDef.duration>.28&&(this.comboQueued=!0);if(n.heavyHeld&&(this.state==="idle"||this.state==="run"||this.state==="sprint")&&(this.stamina>=15?this.startCharge(n,s,i):this.notice("耐力不足 · 无法蓄力")),this.state==="charge"){this.heavyPower=se(this.stateTime/1.15),this.heavyCharging=!0;const _=[.33,.66,1];for(;this.chargeTick<3&&this.heavyPower>=_[this.chargeTick];)this.chargeTick++,this.audio.chargeTick(this.chargeTick/3),this.chargeTick>=3&&this.effects.burst(new R(this.pos.x,this.pos.y+1.4,this.pos.z),{count:14,colors:["#8ffff0","#d9fff7","#ffda8d"],speed:[1.5,3.5],up:2,size:[.07,.18],life:[.25,.5],gravity:1.5});(!n.heavyHeld||this.stateTime>2.35)&&(this.stamina>=15?(this.stamina-=15,this.regenDelay=.85,this.heavyCharging=!1,this.startHeavy(n)):(this.heavyCharging=!1,this.state="idle",this.notice("耐力不足 · 蓄力中断")))}}}if(this.prevHeavy=n.heavyHeld,this.state==="attack"||this.state==="heavy"){const g=this.attackDef,_=this.stateTime/g.duration;if(!this.attackHitDone&&this.stateTime>=g.hitTime&&(this.attackHitDone=!0,this.attackHeavy?this.callbacks.onAttack({kind:"heavy",step:0,charged:this.heavyPower>=.68,power:this.heavyPower}):this.callbacks.onAttack({kind:"light",step:this.attackStep,charged:!1,power:1})),!this.attackHeavy&&this.comboQueued&&this.attackStep<2&&_>.7){const p=this.attackStep+1;this.startLight(p,n,s,i)}else _>=1&&(this.attackHeavy||(this.comboStep=this.attackStep,this.comboTimer=.74),this.state="idle",this.stateTime=0,this.comboQueued=!1)}else if(this.state==="roll")this.stateTime>=.54&&(this.state="idle",this.stateTime=0,this.rollG.rotation.x=0,this.rollG.position.y=1.12);else if(this.state==="heal"){if(!this.healApplied&&this.stateTime>=.42){this.healApplied=!0;const g=this.heal(52);this.callbacks.onHeal(g)}this.stateTime>=.78&&(this.state="idle",this.stateTime=0)}const c=this.pos.x,u=this.pos.z;let h=0;if(this.state==="idle"||this.state==="run"||this.state==="sprint")if(o){const g=n.runHeld&&l&&this.stamina>.5;let _=g?9.5:6.4;this.world.isWaterAt(this.pos.x,this.pos.z)&&(_*=.74),g?(this.stamina=Math.max(0,this.stamina-13*t),this.regenDelay=.55,this.state="sprint"):this.state="run",this.pos.x+=s*_*t,this.pos.z+=i*_*t,h=_,n.lockOn?this.facingYaw=Mn(this.facingYaw,n.aimYaw,11,t):this.facingYaw=Mn(this.facingYaw,Math.atan2(s,i),14,t)}else this.state="idle",n.lockOn&&l&&(this.facingYaw=Mn(this.facingYaw,n.aimYaw,9,t));else if(this.state==="attack"||this.state==="heavy"){const g=this.attackDef;if(this.stateTime/g.duration,this.stateTime<g.duration*.34&&this.attackLungeLeft>0){const m=g.lunge*3.125/g.duration*t;this.pos.x+=Math.sin(this.facingYaw)*m,this.pos.z+=Math.cos(this.facingYaw)*m,this.attackLungeLeft=Math.max(0,this.attackLungeLeft-m)}}else if(this.state==="charge")l&&(this.facingYaw=Mn(this.facingYaw,n.lockOn?n.aimYaw:o?Math.atan2(s,i):n.aimYaw,12,t));else if(this.state==="roll"){const g=se(this.stateTime/.54),_=9.4*Math.pow(1-g,.55)+1;this.pos.x+=this.rollDir.x*_*t,this.pos.z+=this.rollDir.y*_*t}else this.state==="heal"&&(o&&(this.pos.x+=s*2.5*t,this.pos.z+=i*2.5*t,h=2.5),l&&(this.facingYaw=Mn(this.facingYaw,(n.lockOn,n.aimYaw),6,t)));if(Math.abs(this.knockX)+Math.abs(this.knockZ)>.01){this.pos.x+=this.knockX*t,this.pos.z+=this.knockZ*t;const g=Math.exp(-7*t);this.knockX*=g,this.knockZ*=g}this.world.resolveCollisions(this.pos,.48),this.world.clampToWorld(this.pos),this.pos.y=xn(this.pos.y,this.world.getHeight(this.pos.x,this.pos.z),22,t);const f=this.world.getHeight(this.pos.x,this.pos.z);Math.abs(this.pos.y-f)>2.2&&(this.pos.y=f),this.regenDelay<=0&&this.state!=="sprint"&&this.state!=="charge"&&this.state!=="roll"&&this.state!=="dead"&&(this.stamina=Math.min(this.maxStamina,this.stamina+21*t));const d=Math.hypot(this.pos.x-c,this.pos.z-u);if(d>.001&&(this.state==="run"||this.state==="sprint")){this.stepAcc+=d;const g=this.state==="sprint"?2.65:2.15;this.stepAcc>g&&(this.stepAcc-=g,this.callbacks.onFootstep(this.world.isWaterAt(this.pos.x,this.pos.z),this.state==="sprint")),this.runPhase+=t*(this.state==="sprint"?16.6:11.4),this.lastSpeed=h}else this.state==="idle"&&(this.lastSpeed=0);this.speedSmooth=xn(this.speedSmooth,h,8,t),this.root.position.copy(this.pos),this.root.rotation.y=this.facingYaw,this.updateRig(t,e,o&&l,h)}lastSpeed=0;speedSmooth=0;updateRig(t,e,n,s){const i={...hs},r=this.state==="run"||this.state==="sprint",o=this.state;if(o==="attack"||o==="heavy"){const g=this.attackDef,_=se(this.stateTime/g.duration);for(const p of Object.keys(hs))i[p]=Og(g.keys,_,p)}else if(o==="charge"){const g=this.heavyPower;i.ty=.66+.14*g,i.tp=-.1-.14*g,i.tr=-.04+(g>.85?Math.sin(e*32)*.008:0),i.arx=-2.36-.16*g,i.arz=.46,i.wx=.43+.18*g,i.wz=.1,i.alx=-1.05-.15*g,i.alz=.12,i.ll=-.28,i.lr=.3,i.by=-.08-.05*g,i.hx=-.06-.05*g,i.hy=-.14}else if(o==="roll")i.tp=.42,i.ll=-1.1,i.lr=.8,i.arx=-1.1,i.arz=.3,i.alx=-.8,i.alz=-.25,i.wx=-.65,i.wz=.05,i.by=-.05;else if(o==="heal"){const g=Math.sin(se(this.stateTime/.78)*Math.PI);i.alx=-2.2,i.alz=-.58*g-.05,i.arx=-.35,i.arz=.08,i.wx=-1.18,i.wz=.1,i.hx=-.22*g,i.tp=-.05*g,i.by=.01}else if(o==="victory")i.arx=-2.95,i.arz=.12,i.wx=.15,i.wz=0,i.alx=-2.68,i.alz=-.32,i.ty=-.12,i.tp=-.08,i.hx=-.22,i.ll=-.12,i.lr=.12;else if(o==="dead")i.tp=.06,i.ll=.25,i.lr=-.3,i.alx=-1,i.alz=-.6,i.arx=-.9,i.arz=.45,i.wx=-.5,i.wz=.4,i.by=0;else{const g=o==="sprint"?1.02:r?.8:0,_=Math.sin(this.runPhase),p=Math.cos(this.runPhase);i.ll=_*g,i.lr=-_*g,i.llz=o==="idle"?-.03:-.015,i.lrz=o==="idle"?.03:.015,i.alx=.06-_*g*.52,i.alz=-.08-g*.05,i.arx=-.45+_*g*.14,i.arz=.12+g*.03,i.wx=-1.12+_*.035,i.wz=.12+_*g*.05,i.tp=(o==="sprint"?.2:r?.105:0)+Math.sin(e*1.55)*(r?.012:.016),i.ty=-_*g*.065,i.tr=_*g*.022,i.by=r?Math.abs(p)*.065*g:Math.sin(e*1.7)*.014,i.hx=.02+Math.sin(e*1.1)*.012,i.hy=Math.sin(e*.37)*.05*(1-g*.6),i.alz+=Math.sin(e*1.4)*.012*(1-g),i.arz+=Math.sin(e*1.3+.7)*.01*(1-g)}const l=o==="attack"||o==="heavy"?28:o==="roll"?22:15;for(const g of Object.keys(hs))this.cur[g]=xn(this.cur[g],i[g],l,t);if(this.torso.rotation.order="YXZ",this.torso.rotation.set(this.cur.tp,this.cur.ty,this.cur.tr),this.armR.rotation.x=this.cur.arx,this.armR.rotation.z=this.cur.arz,this.armL.rotation.x=this.cur.alx,this.armL.rotation.z=this.cur.alz,this.weaponG.rotation.x=this.cur.wx,this.weaponG.rotation.z=this.cur.wz,this.legL.rotation.x=this.cur.ll,this.legR.rotation.x=this.cur.lr,this.legL.rotation.z=this.cur.llz,this.legR.rotation.z=this.cur.lrz,this.headG.rotation.x=this.cur.hx,this.headG.rotation.y=this.cur.hy,this.modelG.position.y=-1.12+this.cur.by,o==="roll"){const g=se(this.stateTime/.54);this.rollG.rotation.x=jh(g)*Pt,this.rollG.position.y=1.12+Math.sin(g*Math.PI)*.24}else o==="dead"?(this.rollG.rotation.x=xn(this.rollG.rotation.x,-1.38,5.5,t),this.rollG.position.y=xn(this.rollG.position.y,.72,5.5,t)):(this.rollG.rotation.x!==0&&(this.rollG.rotation.x=0),this.rollG.position.y=1.12);const c=te(this.speedSmooth/9.5,0,1),u=o==="charge"?-.12:0,h=.15+c*.58+u+Math.sin(e*2.1)*.055+(o==="attack"||o==="heavy"?-.1:0),f=.1+c*.2+Math.sin(e*2.6+.8)*.07,d=.08+c*.22+Math.sin(e*3+1.6)*.09;this.capeSegs[0].rotation.x=xn(this.capeSegs[0].rotation.x,h,7,t),this.capeSegs[1].rotation.x=xn(this.capeSegs[1].rotation.x,f,7,t),this.capeSegs[2].rotation.x=xn(this.capeSegs[2].rotation.x,d,7,t);for(let g=0;g<this.scarfTails.length;g++){const _=this.scarfTails[g];_.rotation.x=xn(_.rotation.x,.28+c*.55+Math.sin(e*3.2+g*1.7)*.1,7,t),_.rotation.z=(g===0?.12:-.1)+Math.sin(e*2.4+g)*.09}}}const t_=new Rn(1,1,1);class e_{root=new ee;pos=new R;home;bodyG=new ee;aimPoint=new R;rig=new ee;neckG=new ee;headG=new ee;jawG=new ee;tailBaseG=new ee;tailSegs=[];hornL=new ee;hornR=new ee;legs=[];eyeMat;moltenMat;maneMat;hornMat;hornTipMat;ivoryMat;flashMats=[];flashState=!1;coreLight;rng=new Qe("emberhorn-beast-666");world;effects;audio;callbacks;maxHp=1400;hp=1400;hornMax=200;hornHp=200;phase=1;state="dormant";facingYaw=.65;engaged=!1;attackKind=null;introTime=0;deadTime=0;hornBroken=!1;hitFlash=0;attack=null;hazards=[];deathReported=!1;enrageTime=0;staggerTimer=0;decisionTimer=.6;chargeCd=0;breathCd=0;leavingTimer=0;walkPhase=0;speed=0;anim={bodyY:0,pitch:0,roll:0,neckX:.08,headX:0,jaw:.06,frontLift:0,legAmp:0,lowerBend:0};tailSweep=0;roamAngle=0;constructor(t,e,n,s,i){this.world=e,this.effects=n,this.audio=s,this.callbacks=i,this.home=e.bossSpawn.clone(),this.root.name="emberhorn",this.root.add(this.bodyG),t.add(this.root),this.buildModel(),this.resetHunt()}buildModel(){const t=new me({color:2369070,roughness:.62,metalness:.28}),e=new me({color:5131605,roughness:.58,metalness:.42}),n=new me({color:1185052,roughness:.34,metalness:.4}),s=new me({color:1579810,roughness:.7,metalness:.2});this.flashMats=[t,e,n,s],this.moltenMat=new me({color:2756874,emissive:16730898,emissiveIntensity:2.9,roughness:.42,metalness:.08}),this.eyeMat=new me({color:3808264,emissive:16754235,emissiveIntensity:4.6,roughness:.25,metalness:.1}),this.maneMat=new me({color:3675152,emissive:4919300,emissiveIntensity:.7,roughness:.82}),this.hornMat=new me({color:10259058,roughness:.62,metalness:.14}),this.hornTipMat=new me({color:13482904,roughness:.55,metalness:.08}),this.ivoryMat=new me({color:14274488,roughness:.52,metalness:.04});const i=this.moltenMat;this.eyeMat;const r=this.hornTipMat,o=(d,g,_,p,m,v,x,M,T=0,E=0,A=0)=>{const C=new ce(t_,g);return C.scale.set(_,p,m),C.position.set(v,x,M),C.rotation.set(T,E,A),C.castShadow=!0,C.receiveShadow=!0,d.add(C),C},l=this.bodyG;o(l,t,3.35,2.8,4.7,0,3.55,0),o(l,t,4.15,2.6,2.45,0,3.85,1.5),o(l,t,3.75,2.62,2.5,0,3.25,-1.95),o(l,s,2.6,1.1,3.9,0,2.28,-.15),o(l,n,2.65,2.45,1.2,0,3.38,2.55),o(l,e,3.25,.42,1.4,0,5,1.35),o(l,e,2.75,.4,1.25,0,4.95,-.05),o(l,e,2.9,.42,1.35,0,4.82,-1.55),o(l,e,2.5,.36,.9,0,4.42,2.35,-.25,0,0);for(const d of[-1,1])o(l,e,.78,2.45,2.65,d*1.95,4.15,1.5,0,0,d*.08),o(l,e,.56,1.3,2.2,d*2.18,4.45,1.5,0,0,d*.14),o(l,n,.7,1.9,2,d*1.72,3,-2.15),o(l,e,.3,2.2,1.5,d*2,3.65,1.45,0,0,d*.12),o(l,n,.72,2.1,.95,d*1.82,3.85,-.25),o(l,n,.66,1.55,.74,d*2.3,5.52,1.65,-.25,0,d*.5),o(l,n,.44,1.25,.5,d*2.62,6.08,1.45,-.42,0,d*.35),o(l,i,.18,.62,.2,d*2.78,6.65,1.35,-.42,0,d*.35),o(l,i,.09,1.7,.2,d*1.7,3.65,.85),o(l,i,.09,1.25,.17,d*1.7,3.2,-.35,0,0,d*.22),o(l,i,.09,1.1,.17,d*1.92,3.35,-1.35,0,0,-d*.22),o(l,i,.1,1.55,.18,d*1.35,4.4,-2.1),o(l,i,.1,1.2,.18,d*1.35,4.5,.45,.15,0,0),o(l,e,.3,1.1,.8,d*1.86,4.6,.05,.2,0,d*.1),o(l,e,.3,.85,.7,d*1.78,4.25,-1.1,-.2,0,d*.1);o(l,i,.55,1.4,.12,0,3.32,3.14),o(l,i,.22,.95,.12,-.52,3.18,3.14),o(l,i,.22,.95,.12,.52,3.18,3.14),o(l,e,.24,.95,.17,0,3.42,3.2),o(l,n,1.95,.46,.3,0,4.58,3.02),o(l,n,2.2,.42,.3,0,2.1,2.98);for(let d=0;d<6;d++){const g=2.2-d*.95,_=.95+Math.sin(d/5*Math.PI)*.7;o(l,t,.48,_,.75,0,5.35+_*.3,g,.22,0,d%2?.12:-.1),o(l,i,.2,_*.32,.22,0,5.63+_*.64,g+.08,.22,0,0)}this.coreLight=new Yo(16734754,48,26,2),this.coreLight.position.set(0,3.9,3.2),l.add(this.coreLight),this.neckG.position.set(0,4.05,2.3),l.add(this.neckG),o(this.neckG,t,2.35,2.05,1.95,0,.55,.58),o(this.neckG,e,2.62,.34,1.95,0,1.22,.82),o(this.neckG,n,1.65,.42,1.6,0,1.4,.54);const c=[[-1.12,1.05,.35,.58,1.65,.75,.12,0,-.35],[1.12,1.05,.35,.58,1.65,.75,.12,0,.35],[-.86,1.55,.35,.55,2.05,.72,-.08,0,-.22],[.86,1.55,.35,.55,2.05,.72,-.08,0,.22],[-.48,1.86,.32,.6,1.9,.8,.16,0,-.12],[.48,1.86,.32,.6,1.9,.8,.16,0,.12],[0,2.05,.3,.66,1.72,.9,.2,0,0],[-.78,1.2,-.45,.5,1.6,.85,.6,0,-.4],[.78,1.2,-.45,.5,1.6,.85,.6,0,.4],[0,1.55,-.62,.62,1.75,.9,.75,0,0],[-1.5,.65,.2,.45,1.35,.78,.2,0,-.68],[1.5,.65,.2,.45,1.35,.78,.2,0,.68]];for(let d=0;d<c.length;d++){const[g,_,p,m,v,x,M,T,E]=c[d];o(this.neckG,this.maneMat,m,v,x,g,_,p,M,T,E),o(this.neckG,d%2===0?this.moltenMat:this.eyeMat,m*.3,v*.5,x*.28,g+(g>0?.04:g<0?-.04:0),_+v*.42,p,M,T,E)}this.headG.position.set(0,.93,1.55),this.neckG.add(this.headG),o(this.headG,t,2.35,1.78,2.2,0,.14,.55),o(this.headG,e,2.52,.46,1.82,0,.8,.62,.06,0,0),o(this.headG,n,1.76,.98,1.65,0,-.12,1.95),o(this.headG,e,1.52,.44,.55,0,.22,2.62),o(this.headG,n,1.86,.3,1.25,0,-.4,2.46),o(this.headG,s,.34,.2,.25,-.38,.2,2.88),o(this.headG,s,.34,.2,.25,.38,.2,2.88);for(const d of[-1,1])o(this.headG,e,.66,.32,1.05,d*.72,.72,1.33,-.1,0,d*.16),o(this.headG,s,.24,.4,.5,d*1.08,.42,1.3,0,d*.1,0),o(this.headG,this.eyeMat,.2,.23,.28,d*1.12,.44,1.48,0,d*.08,d*.08),o(this.headG,this.eyeMat,.13,.13,.35,d*.86,.48,1.72,0,d*.35,0),o(this.headG,e,.4,.72,1.5,d*1.18,-.02,.45,0,0,d*.08),o(this.headG,this.ivoryMat,.22,.52,.24,d*.72,-.55,2.6,.1,0,0),o(this.headG,this.ivoryMat,.17,.38,.2,d*.42,-.5,2.78,.12,0,0);for(const d of[-1,1])o(this.headG,t,.42,.86,.58,d*1.34,.05,.65,.15,0,d*.55),o(this.headG,r,.2,.55,.28,d*1.6,.36,.45,.1,0,d*.8);this.jawG.position.set(0,-.5,1.05),this.headG.add(this.jawG),o(this.jawG,t,1.62,.44,2,0,-.24,.84),o(this.jawG,n,1.4,.3,1.35,0,-.48,1),o(this.jawG,e,1.34,.24,.42,0,-.15,1.83);for(const d of[-1,1])o(this.jawG,this.ivoryMat,.19,.46,.2,d*.56,.16,1.6,-.08,0,0),o(this.jawG,this.ivoryMat,.15,.34,.18,d*.3,.14,1.82,-.1,0,0),o(this.jawG,t,.26,.56,.65,d*.62,-.4,.95,.1,0,d*.18);o(this.jawG,i,.55,.1,1.1,0,.05,.75);const u=(d,g)=>{const _=[[.1,.38,-.02,.62,1.12,.66,-.1,0,-.42,this.hornMat],[.5,1.05,-.2,.5,1.18,.54,-.24,0,-.62,this.hornMat],[.82,1.83,-.05,.4,.98,.43,.3,0,-.2,this.hornMat],[.82,2.44,.35,.3,.8,.32,.65,0,.32,this.hornTipMat],[.63,2.9,.78,.2,.62,.22,.85,0,.5,this.hornTipMat]];for(const[p,m,v,x,M,T,E,A,C,b]of _)o(d,b,x,M,T,g*p,m,v,E,A,g*C),o(d,this.obsidianOrPlate(),x*1.03,.11,T*1.03,g*p,m-M*.3,v,E,A,g*C);d.position.set(g*.78,.95,.35),this.headG.add(d)};u(this.hornL,-1),u(this.hornR,1),this.tailBaseG.position.set(0,3.9,-2.55),l.add(this.tailBaseG);let h=this.tailBaseG;for(let d=0;d<5;d++){const g=new ee;g.position.set(0,d===0?0:.03,d===0?-.35:-1.12),h.add(g);const _=1.12-d*.14,p=1.06-d*.11;o(g,d%2===0?t:e,_,p,1.35,0,0,-.58),o(g,t,_*.86,p*.5,1.1,0,-p*.5,-.6),o(g,e,.4,.62+d*.1,.82,0,p*.62,-.52,.18,0,d%2?.12:-.12),d===3&&o(g,i,_*.62,p*.28,.32,0,.04,-1.15),d===4&&(o(g,n,.62,.58,1,0,-.02,-.95),o(g,i,.43,.43,.9,0,.02,-1.16,0,0,Math.PI/4),o(g,this.eyeMat,.25,.25,.28,0,.06,-1.68,0,0,Math.PI/4)),this.tailSegs.push(g),h=g}const f=[[-1.55,3.28,2,!0,0,-1],[1.55,3.28,2,!0,Math.PI,1],[-1.45,3.02,-2.2,!1,Math.PI,-1],[1.45,3.02,-2.2,!1,0,1]];for(const[d,g,_,p,m,v]of f){const x=new ee;x.position.set(d,g,_),l.add(x),o(x,t,1.08,1.74,1.28,0,-.84,0),o(x,e,.4,1.4,1.62,v*.58,-.3,.1,0,0,v*.05),o(x,e,.9,.42,.32,0,-.1,.58,-.2,0,0),o(x,i,.12,1,.16,v*.76,-.78,.12);const M=new ee;M.position.set(0,-1.64,.05),x.add(M),o(M,t,.8,1.36,.95,0,-.63,0),o(M,e,.86,.95,.34,0,-.55,.38),o(M,e,.34,1.05,.82,v*.46,-.45,.02),o(M,i,.12,.8,.14,v*.56,-.65,-.12);const T=new ee;T.position.set(0,-1.35,.12),M.add(T),o(T,n,1.2,.58,1.5,0,0,.28),o(T,e,1.26,.34,.46,0,.12,.9);for(let E=-1;E<=1;E++)o(T,this.ivoryMat,.27,.29,.58,E*.4,-.12,1.13,.28,0,0);o(T,i,.5,.09,.25,0,.22,.7),this.legs.push({g:x,lower:M,paw:T,offset:m,front:p,side:v})}}obsidianOrPlate(){return this.flashMats[1]}resetHunt(){this.clearAttack(),this.clearHazards(),this.hp=this.maxHp,this.hornHp=this.hornMax,this.hornBroken=!1,this.phase=1,this.state="dormant",this.engaged=!1,this.deathReported=!1,this.deadTime=0,this.introTime=0,this.enrageTime=0,this.staggerTimer=0,this.decisionTimer=.55,this.chargeCd=1.5,this.breathCd=2.2,this.leavingTimer=0,this.facingYaw=.68,this.walkPhase=0,this.speed=0,this.hitFlash=0,this.hornL.visible=!0,this.hornR.visible=!0,this.root.visible=!0,this.pos.set(this.home.x,this.world.getHeight(this.home.x,this.home.z),this.home.z),this.root.position.copy(this.pos),this.root.rotation.y=this.facingYaw,this.bodyG.rotation.set(0,0,0),this.bodyG.position.set(0,0,0),this.anim={bodyY:0,pitch:0,roll:0,neckX:.08,headX:0,jaw:.06,frontLift:0,legAmp:0,lowerBend:0},this.world.arenaHeat=0,this.updateAimPoint()}engage(t){this.state==="dormant"&&(this.engaged=!0,this.state="intro",this.introTime=0,this.facingYaw=Math.atan2(t.pos.x-this.pos.x,t.pos.z-this.pos.z),this.callbacks.onEngage(),this.audio.roar(!0),this.effects.spawnShockwave(new R(this.pos.x,this.pos.y,this.pos.z),21,"#ff8a43",.9,1),this.effects.dust(new R(this.pos.x,this.pos.y,this.pos.z),22,7,"#b69978"),this.callbacks.onShake(.85))}disengage(){this.engaged&&(this.clearAttack(),this.clearHazards(),this.engaged=!1,this.state="return",this.leavingTimer=0,this.callbacks.onDisengage())}clearAttack(){this.attack?.indicator&&this.attack.indicator.remove(),this.attack=null,this.attackKind=null,this.tailSweep=0}clearHazards(){for(const t of this.hazards)t.indicator?.remove();this.hazards=[]}canBeHit(){return this.state==="chase"||this.state==="attack"||this.state==="stagger"}takeDamage(t,e,n){if(!this.canBeHit())return null;this.root.updateMatrixWorld(!0);const s=this.root.worldToLocal(e.clone()),i=s.z>1.85?"head":s.z<-2.9?"tail":"body";let o=t*(i==="head"?1.28:i==="tail"?.82:1)*this.rng.range(.94,1.06);const l=this.rng.chance(n.charged?.35:n.heavy?.18:.1);l&&(o*=1.55),o=Math.max(1,Math.round(o)),this.hp=Math.max(0,this.hp-o),this.hitFlash=.11;let c=!1;if(i==="head"&&this.hornHp>0){const f=t*(n.charged?1:n.heavy?.55:.32)+(n.charged?24:0);this.hornHp=Math.max(0,this.hornHp-f),this.hornHp<=0&&(c=!0,this.breakHorns())}const u=this.hp<=0,h={damage:o,zone:i,crit:l,killed:u,hornBroken:c,hitPoint:e.clone(),heavy:n.heavy};return u?this.die():c?this.startStagger():this.checkPhaseThreshold(),this.callbacks.onBossHit(h),h}breakHorns(){this.hornBroken=!0,this.hornL.visible=!1,this.hornR.visible=!1;const t=new R(this.pos.x,this.pos.y+6.6,this.pos.z);this.effects.burst(t,{count:34,colors:["#d8c7a3","#a99276","#ffb055","#ff6a1a"],speed:[3,11],up:4,size:[.16,.5],life:[.5,1.1],gravity:9,grow:.35,spread:1.4}),this.callbacks.onHornBreak()}startStagger(){this.clearAttack(),this.clearHazards(),this.state="stagger",this.staggerTimer=1.55,this.callbacks.onStagger(),this.callbacks.onShake(.4)}checkPhaseThreshold(){return this.state==="dead"?!1:this.phase===1&&this.hp<=this.maxHp*.6||this.phase===2&&this.hp<=this.maxHp*.25?(this.startEnrage(this.phase+1),!0):!1}startEnrage(t){this.clearAttack(),this.clearHazards(),this.phase=t,this.state="enrage",this.enrageTime=0,this.audio.roar(!0),this.callbacks.onPhase(t),this.callbacks.onShake(1),this.effects.spawnShockwave(new R(this.pos.x,this.pos.y,this.pos.z),t===3?24:18,t===3?"#ff4b1d":"#ff7e36",.95,1),this.effects.burst(new R(this.pos.x,this.pos.y+4,this.pos.z),{count:46,colors:["#ff6a1d","#ffc16a","#ff9a3d"],speed:[4,13],up:5,size:[.15,.45],life:[.5,1.2],gravity:5}),this.decisionTimer=.35}die(){this.clearAttack(),this.clearHazards(),this.state="dead",this.deadTime=0,this.deathReported=!1,this.engaged=!1,this.audio.roar(!0),this.callbacks.onDeathStart(),this.callbacks.onShake(1),this.effects.spawnShockwave(new R(this.pos.x,this.pos.y,this.pos.z),18,"#ff6b2a",1,1.2),this.effects.burst(new R(this.pos.x,this.pos.y+4.2,this.pos.z),{count:70,colors:["#ff6b2a","#ffc56b","#ff8a3d"],speed:[3,12],up:5,size:[.16,.5],life:[.7,1.8],gravity:2.6,spread:2.2})}update(t,e,n){if(t<=0)return;this.hitFlash=Math.max(0,this.hitFlash-t),this.chargeCd=Math.max(0,this.chargeCd-t),this.breathCd=Math.max(0,this.breathCd-t);const s=n.state!=="dead"&&n.state!=="victory";let i=0;switch(this.state){case"dormant":{const o=Math.hypot(n.pos.x-this.world.arena.x,n.pos.z-this.world.arena.z);s&&o<28&&this.engage(n),this.animIdle(e);break}case"intro":{this.introTime+=t,this.facingYaw=Mn(this.facingYaw,Math.atan2(n.pos.x-this.pos.x,n.pos.z-this.pos.z),4,t),this.introTime>=2.15&&(this.state="chase",this.decisionTimer=.45),this.introTime>.55&&this.introTime<1.75&&Math.sin(e*32)>.96&&this.effects.dust(new R(this.pos.x+Math.sin(this.facingYaw)*3.4,this.pos.y,this.pos.z+Math.cos(this.facingYaw)*3.4),2,2.5,"#ccb392");break}case"chase":{s?(i=this.updateChase(t,e,n),this.leavingTimer=Math.hypot(n.pos.x-this.world.arena.x,n.pos.z-this.world.arena.z)>39?this.leavingTimer+t:0,this.leavingTimer>2.4&&this.disengage()):this.animIdle(e);break}case"attack":{i=this.updateAttack(t,e,n,s);break}case"stagger":{this.staggerTimer-=t,this.staggerTimer<=0&&(this.state="chase",this.decisionTimer=.42,this.checkPhaseThreshold());break}case"enrage":{this.enrageTime+=t,this.enrageTime>=1.75&&(this.state="chase",this.decisionTimer=.3);break}case"return":{const o=this.home.x-this.pos.x,l=this.home.z-this.pos.z,c=Math.hypot(o,l);c<1.3?(this.state="dormant",this.hp=this.maxHp,this.hornHp=this.hornMax,this.hornBroken=!1,this.phase=1,this.hornL.visible=!0,this.hornR.visible=!0,this.facingYaw=.68,this.world.arenaHeat=0):(this.pos.x+=o/c*5*t,this.pos.z+=l/c*5*t,this.facingYaw=Mn(this.facingYaw,Math.atan2(o,l),5,t),i=5,this.animForWalk(t,e,5)),this.pos.y=this.world.getHeight(this.pos.x,this.pos.z);break}case"dead":{this.deadTime+=t,this.deadTime<1.6&&Math.random()<t*34&&this.effects.burst(new R(this.pos.x+this.rng.range(-2.5,2.5),this.pos.y+2.6+this.rng.range(0,2.5),this.pos.z+this.rng.range(-2.5,3.5)),{count:3,colors:["#ff6a1e","#ffb654","#ff8a3a"],speed:[.8,3.5],up:3.2,size:[.18,.45],life:[.6,1.4],gravity:1.4,spread:.8}),this.deadTime>=2.45&&!this.deathReported&&(this.deathReported=!0,this.callbacks.onDeath());break}}this.updateHazards(t,e,n,s),this.pos.y=this.world.getHeight(this.pos.x,this.pos.z),this.root.position.copy(this.pos),this.root.rotation.y=this.facingYaw,this.updateAimPoint(),this.animate(t,e,i,n);const r=this.state==="dead"||this.state==="dormant"||this.state==="return"?0:this.phase===1?.25:this.phase===2?.65:1;this.world.arenaHeat=xn(this.world.arenaHeat,r,2.2,t)}updateAimPoint(){this.aimPoint.set(this.pos.x,this.pos.y+3.9,this.pos.z)}updateChase(t,e,n){const s=n.pos.x-this.pos.x,i=n.pos.z-this.pos.z,r=Math.hypot(s,i),o=Math.atan2(s,i),l=this.phase===3?1.18:this.phase===2?1.08:1;(this.phase===3?2.25:1.72)*t,this.facingYaw=Mn(this.facingYaw,o,this.phase===3?2.9:2.2,t);const c=Math.abs(Math.atan2(Math.sin(o-this.facingYaw),Math.cos(o-this.facingYaw)));let u=0;if(c<.75&&r>4.4){u=(r>10?4.3:2.9)*l,r<6&&(u*=.65);const h=Math.min(t*u,Math.max(0,r-4.2));this.pos.x+=s/r*h,this.pos.z+=i/r*h}if(this.clampToArena(17.6),this.pos.y=this.world.getHeight(this.pos.x,this.pos.z),this.animForWalk(t,e,u),this.decisionTimer-=t,this.decisionTimer<=0){const h=s*Math.sin(this.facingYaw)+i*Math.cos(this.facingYaw),f=this.chooseAttack(r,h);if(f)return this.startAttack(f,n),0;this.decisionTimer=.28}return u>1&&Math.sin(this.walkPhase)>.94&&Math.random()<t*16&&this.effects.dust(new R(this.pos.x+Math.sin(this.facingYaw)*1.4,this.pos.y,this.pos.z+Math.cos(this.facingYaw)*1.4),1,1.6,"#ab9478"),u}clampToArena(t){const e=this.pos.x-this.world.arena.x,n=this.pos.z-this.world.arena.z,s=Math.hypot(e,n);s>t&&(this.pos.x=this.world.arena.x+e/s*t,this.pos.z=this.world.arena.z+n/s*t)}chooseAttack(t,e){const n=this.rng.next();return t<6.8?e<-1.2?n<.68?"tail":"slam":n<.62?"slam":n<.82?"tail":"breath":t<10.2?n<.36?"slam":n<.63&&this.breathCd<=0?"breath":this.chargeCd<=0?"charge":this.breathCd<=0?"breath":"slam":t<16?this.chargeCd<=0&&n<(this.phase===3?.78:.64)?"charge":this.breathCd<=0?"breath":null:this.chargeCd<=0?"charge":null}chargeReach(t,e,n){const s=this.pos.x-this.world.arena.x,i=this.pos.z-this.world.arena.z,r=18.8,o=s*t+i*e,l=s*s+i*i-r*r,c=o*o-l;return c<=0?0:te(-o+Math.sqrt(c)-.5,0,n)}startAttack(t,e){this.clearAttack();const n=e.pos.x-this.pos.x,s=e.pos.z-this.pos.z,i=Math.hypot(n,s)||.01,r=n/i,o=s/i;this.phase===3||this.phase;let l=this.pos.x+r*6,c=this.pos.z+o*6,u=this.facingYaw,h=0,f=0,d=0,g=1,_=.1,p=.7,m=0,v=this.pos.x,x=this.pos.z;if(t==="slam"){const E=this.phase===3?8.8:8.2;l=this.pos.x+r*Math.min(i,E),c=this.pos.z+o*Math.min(i,E);const A=l-this.world.arena.x,C=c-this.world.arena.z,b=Math.hypot(A,C);b>18.6&&(l=this.world.arena.x+A/b*18.6,c=this.world.arena.z+C/b*18.6),h=this.phase===3?5.15:4.65,g=this.phase===3?.82:.94,_=.1,p=.78}else if(t==="charge"){if(m=this.chargeReach(r,o,21),m<4.5){this.startAttack("slam",e);return}u=Math.atan2(r,o),v=this.pos.x+r*m,x=this.pos.z+o*m,f=m,d=.105,g=this.phase===3?.68:.83,_=.7,p=.95,this.chargeCd=this.phase===3?4.6:6}else t==="breath"?(u=Math.atan2(r,o),f=15,d=.37,g=.95,_=this.phase===3?2.1:1.85,p=.9,this.breathCd=this.phase===3?5.2:6.8):(h=6.25,g=.58,_=.3,p=.68);t==="slam"&&(this.facingYaw=Mn(this.facingYaw,Math.atan2(l-this.pos.x,c-this.pos.z),1e3,1));const M=g+_+p;let T=null;t==="slam"?T=this.effects.spawnTelegraph({shape:"circle",x:l,z:c,y:this.world.arena.y,radius:h,color:16738860}):t==="tail"?T=this.effects.spawnTelegraph({shape:"circle",x:this.pos.x,z:this.pos.z,y:this.world.arena.y,radius:h,color:16747066}):t==="charge"?T=this.effects.spawnTelegraph({shape:"cone",x:this.pos.x,z:this.pos.z,y:this.world.arena.y,yaw:u,length:f,halfAngle:d,color:16735016}):T=this.effects.spawnTelegraph({shape:"cone",x:this.pos.x,z:this.pos.z,y:this.world.arena.y,yaw:u,length:f,halfAngle:d,color:16737323}),this.attack={kind:t,t:0,windup:g,active:_,recovery:p,total:M,targetX:l,targetZ:c,yaw:u,radius:h,length:f,halfAngle:d,indicator:T,hitDone:!1,chargeHit:!1,chargeDist:m,endX:v,endZ:x,dustTimer:0,tickTimer:0,fireTimer:0,soundCue:!1,tailDir:this.rng.chance(.5)?1:-1,started:!1},this.attackKind=t,this.state="attack",this.decisionTimer=0}updateAttack(t,e,n,s){const i=this.attack;if(!i)return this.state="chase",0;i.t+=t;const r=this.phase===3?1.17:this.phase===2?1.09:1;let o=0;const l=n.pos.x,c=n.pos.z;if(i.kind==="slam"){if(i.t<i.windup){if(i.indicator?.setProgress(se(i.t/i.windup)),i.t<i.windup*.62){const u=i.targetX-this.pos.x,h=i.targetZ-this.pos.z,f=Math.hypot(u,h);if(f>4.3){const d=Math.min(t*8.4,f-4.3);this.pos.x+=u/f*d,this.pos.z+=h/f*d,o=8.4,this.facingYaw=Mn(this.facingYaw,Math.atan2(u,h),8,t)}else this.facingYaw=Mn(this.facingYaw,Math.atan2(i.targetX-this.pos.x,i.targetZ-this.pos.z),7,t);this.pos.y=this.world.getHeight(this.pos.x,this.pos.z),this.clampToArena(17.6)}!i.soundCue&&i.t>.12&&(i.soundCue=!0,this.audio.roar(!1)),this.animForSlam(i,e)}else if(!i.hitDone){i.hitDone=!0,i.started=!0,i.indicator?.remove(),i.indicator=null;const u=new R(i.targetX,this.world.arena.y,i.targetZ);this.effects.spawnShockwave(u,i.radius+.6,"#ff8a3c",.55,1),this.effects.burst(new R(i.targetX,this.world.arena.y+.5,i.targetZ),{count:46,colors:["#ff7a2c","#ffb452","#d8b083","#8e7e66"],speed:[3,10],up:5,size:[.18,.5],life:[.45,1.15],gravity:8,spread:2.4}),this.effects.dust(u,20,i.radius*.85,"#c0a684"),this.audio.slam(),this.callbacks.onShake(.95),s&&Math.hypot(l-i.targetX,c-i.targetZ)<i.radius+.15&&this.callbacks.onHitPlayer(27*r,i.targetX,i.targetZ,12),this.phase>=2&&this.spawnSlamHazards(i.targetX,i.targetZ,r)}i.hitDone&&i.t>=i.total&&this.finishAttack()}else if(i.kind==="tail")if(i.t<i.windup)i.indicator?.setProgress(se(i.t/i.windup)),this.facingYaw=Mn(this.facingYaw,Math.atan2(l-this.pos.x,c-this.pos.z),3,t);else{if(!i.hitDone&&i.t>=i.windup){i.hitDone=!0,i.started=!0,i.indicator?.remove(),i.indicator=null;const h=new R(this.pos.x,this.world.arena.y,this.pos.z);this.effects.spawnShockwave(h,i.radius+.5,"#ff9a4e",.45,1.2),this.effects.dust(h,14,i.radius*.7,"#c2a585"),this.audio.swish(!0,!1),this.audio.slam(),this.callbacks.onShake(.55),s&&Math.hypot(l-this.pos.x,c-this.pos.z)<i.radius+.2&&this.callbacks.onHitPlayer(20*r,this.pos.x,this.pos.z,10)}const u=se((i.t-i.windup)/i.active);this.tailSweep=-i.tailDir*Pt*jh(u),this.walkPhase+=t*3,i.t>=i.total&&(this.tailSweep=0,this.finishAttack())}else if(i.kind==="charge")if(i.t<i.windup)i.indicator?.setProgress(se(i.t/i.windup)),!i.soundCue&&i.t>.1&&(i.soundCue=!0,this.audio.roar(!1));else if(i.t<i.windup+i.active){i.started||(i.started=!0,i.indicator?.remove(),i.indicator=null,this.audio.roar(!1),this.callbacks.onShake(.25));const u=i.chargeDist/i.active,h=Math.sin(i.yaw),f=Math.cos(i.yaw),d=Math.hypot(i.endX-this.pos.x,i.endZ-this.pos.z),g=Math.min(u*t,d);this.pos.x+=h*g,this.pos.z+=f*g,o=u,this.facingYaw=i.yaw,i.dustTimer-=t,i.dustTimer<=0&&(i.dustTimer=.045,this.effects.dust(new R(this.pos.x-h*2,this.pos.y,this.pos.z-f*2),2,1.8,"#b69e80"),this.effects.burst(new R(this.pos.x+h*2,this.pos.y+.5,this.pos.z+f*2),{count:2,colors:["#ff8a34","#ffc168"],speed:[1,4],up:2,size:[.08,.22],life:[.25,.5],gravity:4,spread:.7})),s&&!i.chargeHit&&Math.hypot(l-this.pos.x,c-this.pos.z)<3.35&&(i.chargeHit=!0,this.callbacks.onHitPlayer(31*r,this.pos.x-h,this.pos.z-f,14),this.effects.spawnShockwave(new R(l,this.pos.y,c),3.2,"#ff9f56",.35,.5)),this.pos.y=this.world.getHeight(this.pos.x,this.pos.z),this.walkPhase+=t*17}else i.t>=i.total&&this.finishAttack();else if(i.kind==="breath")if(i.t<i.windup){if(i.indicator?.setProgress(se(i.t/i.windup)),i.fireTimer-=t,i.fireTimer<=0){i.fireTimer=.07;const u=this.mouthPoint();this.effects.burst(u,{count:2,colors:["#ff7a2c","#ffb654"],speed:[.3,1.4],up:1.2,size:[.08,.22],life:[.25,.55],gravity:-.6,spread:.35})}!i.soundCue&&i.t>.08&&(i.soundCue=!0,this.audio.roar(!1))}else if(i.t<i.windup+i.active){if(i.started||(i.started=!0,i.tickTimer=.12,i.fireTimer=0,this.audio.fire(),this.callbacks.onShake(.35)),i.indicator?.setProgress(1),i.fireTimer-=t,i.fireTimer<=0){i.fireTimer=.035;const u=this.mouthPoint(),h=Math.sin(i.yaw),f=Math.cos(i.yaw),d=new R(h,0,f);this.effects.fireBurst(u,d,.33,4)}if(i.tickTimer-=t,i.tickTimer<=0&&(i.tickTimer=.48,this.effects.spawnShockwave(new R(this.pos.x+Math.sin(i.yaw)*5,this.world.arena.y,this.pos.z+Math.cos(i.yaw)*5),4.5,"#ff6e28",.3,1.4),s)){const u=l-this.pos.x,h=c-this.pos.z,f=Math.hypot(u,h),d=Math.abs(Math.atan2(Math.sin(Math.atan2(u,h)-i.yaw),Math.cos(Math.atan2(u,h)-i.yaw)));f<i.length+2&&d<i.halfAngle+.04&&this.callbacks.onHitPlayer(11*r,this.pos.x,this.pos.z,5)}}else i.indicator&&(i.indicator.remove(),i.indicator=null),i.t>=i.total&&this.finishAttack();return this.attack&&(this.pos.y=this.world.getHeight(this.pos.x,this.pos.z)),o}mouthPoint(){const t=Math.sin(this.facingYaw),e=Math.cos(this.facingYaw);return new R(this.pos.x+t*5.3,this.pos.y+5.9,this.pos.z+e*5.3)}spawnSlamHazards(t,e,n){const s=this.phase===3?5:4,i=this.phase===3?5.1:4.4,r=this.rng.range(0,Pt);for(let o=0;o<s;o++){const l=r+o/s*Pt,c=t+Math.cos(l)*i,u=e+Math.sin(l)*i,h=c-this.world.arena.x,f=u-this.world.arena.z,d=Math.hypot(h,f),g=d>18.8?this.world.arena.x+h/d*18.8:c,_=d>18.8?this.world.arena.z+f/d*18.8:u,p=this.phase===3?2.75:2.35,m=.55+o*.08,v=this.effects.spawnTelegraph({shape:"circle",x:g,z:_,y:this.world.arena.y,radius:p,color:16733480});this.hazards.push({x:g,z:_,radius:p,delay:m,timer:0,exploded:!1,indicator:v,delayDone:!1})}}updateHazards(t,e,n,s){if(this.hazards.length===0)return;const i=this.phase===3?1.17:this.phase===2?1.09:1;for(let r=this.hazards.length-1;r>=0;r--){const o=this.hazards[r];if(o.timer+=t,o.exploded)o.timer>=o.delay+.45&&this.hazards.splice(r,1);else if(o.indicator?.setProgress(se(o.timer/o.delay)),o.timer>=o.delay){o.exploded=!0,o.indicator?.remove(),o.indicator=null;const l=new R(o.x,this.world.arena.y,o.z);this.effects.spawnShockwave(l,o.radius+.45,"#ff5a25",.42,.7),this.effects.burst(new R(o.x,this.world.arena.y+.4,o.z),{count:26,colors:["#ff5d1e","#ffb24d","#ff8c35"],speed:[2.5,8],up:4.5,size:[.16,.45],life:[.4,.9],gravity:5.5,spread:1.8}),this.audio.slam(),this.callbacks.onShake(.35),s&&Math.hypot(n.pos.x-o.x,n.pos.z-o.z)<o.radius+.1&&this.callbacks.onHitPlayer(15*i,o.x,o.z,8)}}}finishAttack(){this.clearAttack(),this.tailBaseG.rotation.y=0,this.state="chase",this.decisionTimer=Math.max(.3,this.rng.range(.62,1.18)-(this.phase-1)*.13)}pushPlayer(t){if(this.state==="dead"||t.state==="dead"||!this.root.visible)return;const e=t.pos.x-this.pos.x,n=t.pos.z-this.pos.z,s=Math.hypot(e,n),i=2.9;if(s<i&&s>1e-4){const r=i-s;t.pos.x+=e/s*r,t.pos.z+=n/s*r}}animIdle(t){this.anim.legAmp=.01,this.anim.bodyY=Math.sin(t*1.15)*.055,this.anim.pitch=Math.sin(t*.75)*.018+.015,this.anim.roll=0,this.anim.neckX=.08+Math.sin(t*.85)*.025,this.anim.headX=Math.sin(t*.6)*.03,this.anim.jaw=.06+Math.max(0,Math.sin(t*.8))*.04,this.anim.frontLift=0,this.anim.lowerBend=0}animForWalk(t,e,n){this.walkPhase+=t*(1.05+n*.55),this.anim.legAmp=te(n*.115,0,.62),this.anim.bodyY=Math.abs(Math.sin(this.walkPhase*2))*.1*te(n/4,0,1),this.anim.pitch=.035+te(n*.004,0,.05),this.anim.roll=Math.sin(this.walkPhase)*.025,this.anim.neckX=.11+Math.sin(e*1.2)*.02,this.anim.headX=-.04,this.anim.jaw=.08+Math.max(0,Math.sin(e*1.3))*.04,this.anim.frontLift=0,this.anim.lowerBend=.12}animForSlam(t,e){const n=se(t.t/t.windup),s=Ve(0,.34,n)*(1-Ve(.84,1,n));if(!t.hitDone)this.anim.pitch=-.34*s,this.anim.bodyY=.25*s,this.anim.frontLift=-.55*s,this.anim.neckX=-.1*s+.1,this.anim.headX=-.18*s,this.anim.jaw=.08+.36*s+Math.max(0,Math.sin(e*20))*.04*s,this.anim.legAmp=.02,this.anim.lowerBend=.2*s,this.anim.roll=0;else{const i=se((t.t-t.windup)/(t.recovery+.1));this.anim.pitch=Yt(.17,.04,fs(i)),this.anim.bodyY=Yt(-.08,0,fs(i)),this.anim.frontLift=0,this.anim.jaw=.16*(1-i)+.06,this.anim.lowerBend=.25*(1-i),this.anim.neckX=.2,this.anim.headX=-.06}}animate(t,e,n,s){const i=this.state,r=this.attack;if(this.anim.legAmp,i==="dormant"||i==="return")i==="dormant"&&this.animIdle(e);else if(i==="intro"){const p=se(this.introTime/2.15),m=Ve(.08,.25,p)*(1-Ve(.82,1,p));this.anim.pitch=-.11*m+.015,this.anim.bodyY=.07*m,this.anim.neckX=.08-.48*m,this.anim.headX=-.16*m,this.anim.jaw=.06+(.58+Math.sin(e*26)*.07)*m,this.anim.frontLift=-.18*m,this.anim.legAmp=.01,this.anim.roll=Math.sin(e*23)*.006*m,this.anim.lowerBend=.12*m}else if(i==="enrage"){const p=se(this.enrageTime/1.75),m=Ve(.05,.25,p)*(1-Ve(.82,1,p));this.anim.pitch=-.14*m,this.anim.bodyY=.11*m,this.anim.neckX=.08-.45*m,this.anim.headX=-.2*m,this.anim.jaw=.06+(.62+Math.sin(e*29)*.08)*m,this.anim.frontLift=-.15*m,this.anim.roll=Math.sin(e*34)*.014*m,this.anim.legAmp=.02,this.anim.lowerBend=.15}else if(i==="stagger"){const p=1-se(this.staggerTimer/1.55),m=Math.sin(e*22)*.025*(1-p);this.anim.pitch=.16,this.anim.bodyY=-.14,this.anim.roll=.1*Math.sin(p*Math.PI)+m,this.anim.neckX=.34,this.anim.headX=.2,this.anim.jaw=.28+Math.sin(e*8)*.06,this.anim.legAmp=.01,this.anim.lowerBend=.35*Math.sin(p*Math.PI),this.anim.frontLift=0}else if(i==="dead"){const p=se(this.deadTime/1.9);this.anim.pitch=.24*p,this.anim.bodyY=-1.15*p,this.anim.roll=.92*p,this.anim.neckX=.42*p+.08,this.anim.headX=.28*p,this.anim.jaw=.06+.3*p,this.anim.frontLift=.1*p,this.anim.legAmp=.01,this.anim.lowerBend=.45*p}else if(i==="attack"&&r){if(r.kind==="slam")this.animForSlam(r,e);else if(r.kind==="charge"){const p=se(r.t/r.windup);if(r.t<r.windup)this.anim.pitch=.17*p,this.anim.bodyY=-.14*p,this.anim.roll=0,this.anim.neckX=.28*p+.08,this.anim.headX=.05,this.anim.jaw=.08+.15*p,this.anim.legAmp=.05,this.anim.lowerBend=.46*p,this.anim.frontLift=.05,this.walkPhase+=t*3;else if(r.t<r.windup+r.active)this.anim.pitch=.15,this.anim.bodyY=Math.abs(Math.sin(this.walkPhase*2))*.12,this.anim.neckX=.32,this.anim.headX=.08,this.anim.jaw=.2+.12*Math.sin(e*15),this.anim.legAmp=.92,this.anim.lowerBend=.25,this.anim.frontLift=0,this.anim.roll=Math.sin(this.walkPhase)*.035;else{const m=se((r.t-r.windup-r.active)/r.recovery);this.anim.pitch=Yt(.12,.035,fs(m)),this.anim.bodyY=Yt(-.08,0,m),this.anim.neckX=.16,this.anim.headX=-.04,this.anim.jaw=.1,this.anim.legAmp=Yt(.4,.05,m),this.anim.lowerBend=Yt(.3,.1,m),this.anim.roll=0,this.anim.frontLift=0}}else if(r.kind==="breath"){const p=se(r.t/r.windup);if(r.t<r.windup)this.anim.pitch=-.08*p,this.anim.bodyY=.06*p,this.anim.roll=Math.sin(e*22)*.008*p,this.anim.neckX=.08-.36*p,this.anim.headX=-.12*p,this.anim.jaw=.06+.28*p+Math.sin(e*25)*.03*p,this.anim.legAmp=.02,this.anim.lowerBend=.15*p,this.anim.frontLift=-.06*p;else if(r.t<r.windup+r.active)this.anim.pitch=-.05,this.anim.bodyY=.03,this.anim.roll=Math.sin(e*17)*.012,this.anim.neckX=-.22+Math.sin(e*6)*.045,this.anim.headX=-.06+Math.sin(e*7.3)*.03,this.anim.jaw=.54+Math.sin(e*18)*.07,this.anim.legAmp=.03,this.anim.lowerBend=.2,this.anim.frontLift=-.05;else{const m=se((r.t-r.windup-r.active)/r.recovery);this.anim.pitch=Yt(-.04,.035,m),this.anim.bodyY=Yt(.03,0,m),this.anim.roll=0,this.anim.neckX=Yt(-.16,.1,m),this.anim.headX=0,this.anim.jaw=Yt(.45,.07,m),this.anim.legAmp=.04,this.anim.lowerBend=.12,this.anim.frontLift=0}}else if(r.kind==="tail"){const p=se(r.t/r.windup);if(r.t<r.windup)this.anim.pitch=Yt(.04,-.045,p*p),this.anim.roll=.055*p,this.anim.bodyY=.035*p,this.anim.neckX=.16,this.anim.headX=-.02,this.anim.jaw=.14+Math.sin(e*14)*.04,this.anim.legAmp=.02,this.anim.lowerBend=.2,this.anim.frontLift=.02;else{const m=se((r.t-r.windup)/r.active);this.anim.pitch=.015,this.anim.roll=.09*Math.sin(m*Math.PI),this.anim.bodyY=.02,this.anim.neckX=.14,this.anim.headX=0,this.anim.jaw=.18,this.anim.legAmp=.02,this.anim.lowerBend=.22,this.anim.frontLift=0}}}const o=1-Math.exp(-11*t);this.bodyG.position.y=Yt(this.bodyG.position.y,this.anim.bodyY,o),this.bodyG.rotation.x=Yt(this.bodyG.rotation.x,this.anim.pitch,o),this.bodyG.rotation.z=Yt(this.bodyG.rotation.z,this.anim.roll,o),this.neckG.rotation.x=Yt(this.neckG.rotation.x,this.anim.neckX,1-Math.exp(-9*t)),this.neckG.rotation.z=Yt(this.neckG.rotation.z,-this.anim.roll*.35,1-Math.exp(-8*t)),this.headG.rotation.x=Yt(this.headG.rotation.x,this.anim.headX,1-Math.exp(-9*t));const l=s.pos.x-this.pos.x,c=s.pos.z-this.pos.z,u=Math.atan2(l*Math.cos(this.facingYaw)-c*Math.sin(this.facingYaw),l*Math.sin(this.facingYaw)+c*Math.cos(this.facingYaw)),h=i==="dormant"||i==="return"||i==="dead"?0:te(u,-.38,.38);this.headG.rotation.y=Yt(this.headG.rotation.y,h,1-Math.exp(-4*t)),this.jawG.rotation.x=Yt(this.jawG.rotation.x,this.anim.jaw,1-Math.exp(-12*t));for(const p of this.legs){const m=Math.sin(this.walkPhase+p.offset),v=Math.cos(this.walkPhase+p.offset),x=p.front?this.anim.frontLift:0,M=m*this.anim.legAmp+x,T=Math.max(0,v)*this.anim.legAmp*.55+this.anim.lowerBend+(p.front?-x*.3:0);p.g.rotation.x=Yt(p.g.rotation.x,M,1-Math.exp(-11*t)),p.lower.rotation.x=Yt(p.lower.rotation.x,T,1-Math.exp(-11*t)),p.paw.rotation.x=Yt(p.paw.rotation.x,-T*.25,1-Math.exp(-10*t))}const f=i==="attack"&&this.attack?.kind==="tail"?this.tailSweep:0;i==="attack"&&this.attack?.kind==="tail"?this.tailBaseG.rotation.y=f:this.tailBaseG.rotation.y=Yt(this.tailBaseG.rotation.y,Math.sin(e*1.5)*.12,1-Math.exp(-4*t));for(let p=0;p<this.tailSegs.length;p++){const m=Math.sin(e*2-p*.85)*(.08+p*.028)*(i==="attack"&&this.attack?.kind==="tail"?.25:1);this.tailSegs[p].rotation.y=Yt(this.tailSegs[p].rotation.y,m,1-Math.exp(-5*t)),this.tailSegs[p].rotation.x=Yt(this.tailSegs[p].rotation.x,Math.sin(e*1.3-p*.7)*.04,1-Math.exp(-4*t))}const d=i==="dead"?1-se(this.deadTime/2):1,g=(this.phase-1)*.7,_=i==="enrage"?1.5:0;if(this.moltenMat.emissiveIntensity=(2.6+g*1.1+_+Math.sin(e*5.2)*.28)*d,this.eyeMat.emissiveIntensity=((this.phase===1?4.4:this.phase===2?5.2:6.2)+Math.sin(e*3.4)*.35)*d,this.coreLight.intensity=(this.phase===1?46:this.phase===2?72:108)*(.86+Math.sin(e*7.1)*.1+(i==="enrage"?.4:0))*d,this.hitFlash>0){const p=this.hitFlash/.11;for(const m of this.flashMats)m.emissive.setRGB(1,.24,.08),m.emissiveIntensity=p*.3;this.flashState=!0}else if(this.flashState){for(const p of this.flashMats)p.emissive.setRGB(0,0,0),p.emissiveIntensity=0;this.flashState=!1}}}class n_{ctx=null;master;sfxBus;musicBus;exploreBus;battleBus;padGain;padFilter;windGain;delay;noiseBuffer;scene="silent";nextPluck=0;nextDrum=0;nextWild=0;nextHeartbeat=0;drumIndex=0;pluckIndex=0;musicVolume=.7;sfxVolume=.8;muted=!1;ready=!1;scale=[293.66,349.23,392,440,523.25,587.33];melody=[0,2,1,3,-1,2,4,3,1,0,-1,2,5,3,2,1];async init(){if(this.ready){this.ctx?.state==="suspended"&&await this.ctx.resume().catch(()=>{});return}try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e;const n=e.createGain();n.gain.value=.82;const s=e.createDynamicsCompressor();s.threshold.value=-16,s.knee.value=22,s.ratio.value=4,s.attack.value=.006,s.release.value=.24,n.connect(s),s.connect(e.destination),this.master=n,this.sfxBus=e.createGain(),this.sfxBus.gain.value=this.sfxVolume,this.sfxBus.connect(n),this.musicBus=e.createGain(),this.musicBus.gain.value=this.musicVolume,this.musicBus.connect(n);const i=e.createConvolver(),r=Math.floor(e.sampleRate*3.2),o=e.createBuffer(2,r,e.sampleRate);for(let y=0;y<2;y++){const L=o.getChannelData(y);for(let I=0;I<r;I++)L[I]=(Math.random()*2-1)*Math.pow(1-I/r,2.7)}i.buffer=o;const l=e.createGain();l.gain.value=.3,i.connect(l),l.connect(n),this.reverb=i;const c=Math.floor(e.sampleRate*2),u=e.createBuffer(1,c,e.sampleRate),h=u.getChannelData(0);let f=0;for(let y=0;y<c;y++){const L=Math.random()*2-1;f=(f+.02*L)/1.02,h[y]=L*.75+f*2.4}this.noiseBuffer=u;const d=e.createBufferSource();d.buffer=u,d.loop=!0;const g=e.createBiquadFilter();g.type="lowpass",g.frequency.value=460,g.Q.value=.5;const _=e.createGain();_.gain.value=.055,d.connect(g),g.connect(_),_.connect(n);const p=e.createOscillator();p.frequency.value=.08;const m=e.createGain();m.gain.value=180,p.connect(m),m.connect(g.frequency),d.start(),p.start(),this.windGain=_;const v=e.createBiquadFilter();v.type="lowpass",v.frequency.value=520,v.Q.value=.7;const x=e.createGain();x.gain.value=.052,v.connect(x),x.connect(this.musicBus),x.connect(i),this.padGain=x,this.padFilter=v;const M=[[73.42,"sawtooth",.22,1],[110,"triangle",.24,2],[146.83,"sine",.18,3],[220,"triangle",.11,4]];for(const[y,L,I,F]of M){const G=e.createOscillator();G.type=L,G.frequency.value=y,G.detune.value=(F-2.5)*3.2;const W=e.createGain();W.gain.value=I,G.connect(W),W.connect(v),G.start();const Y=e.createOscillator();Y.frequency.value=.035+F*.011;const j=e.createGain();j.gain.value=I*.35,Y.connect(j),j.connect(W.gain),Y.start()}const T=e.createGain();T.gain.value=1,T.connect(this.musicBus),this.exploreBus=T;const E=e.createDelay(1.2);E.delayTime.value=.43;const A=e.createGain();A.gain.value=.28;const C=e.createGain();C.gain.value=.34,E.connect(A),A.connect(E),E.connect(C),C.connect(T),C.connect(i),this.delay=E;const b=e.createGain();b.gain.value=0,b.connect(this.musicBus),this.battleBus=b,this.ready=!0,e.state==="suspended"&&await e.resume().catch(()=>{})}catch{this.ready=!1}}setVolumes(t,e){this.musicVolume=se(t),this.sfxVolume=se(e),this.ready&&(this.musicBus.gain.setTargetAtTime(this.muted?0:this.musicVolume,this.ctx.currentTime,.06),this.sfxBus.gain.setTargetAtTime(this.muted?0:this.sfxVolume,this.ctx.currentTime,.06))}setMuted(t){this.muted=t,this.setVolumes(this.musicVolume,this.sfxVolume)}isMuted(){return this.muted}setScene(t){if(this.scene=t,!this.ready)return;const e=this.ctx.currentTime,n=t==="battle",s=t==="paused"||t==="defeat";this.battleBus.gain.setTargetAtTime(n?1:0,e,n?.25:1.2),this.exploreBus.gain.setTargetAtTime(n?.35:s?.25:1,e,.8),this.padGain.gain.setTargetAtTime(s?.022:t==="title"?.07:.052,e,.7),this.windGain.gain.setTargetAtTime(s?.025:.055,e,.8)}getScene(){return this.scene}update(t){if(!this.ready)return;const n=this.ctx.currentTime;this.nextPluck===0&&(this.nextPluck=n+.6,this.nextDrum=n+.3,this.nextWild=n+4,this.nextHeartbeat=n+2);const s=this.scene;if((s==="title"||s==="explore")&&n>=this.nextPluck){const i=this.melody[this.pluckIndex%this.melody.length];if(this.pluckIndex++,i>=0){const r=this.scale[i];s==="title"?(this.bell(r*2,.038,1.6,n,this.exploreBus,!0),Math.random()<.45&&this.bell(r*3,.015,1.2,n+.22,this.exploreBus,!0)):this.pluckNote(r,.06,n,this.exploreBus)}this.nextPluck=n+(s==="title"?1.65:2.05)+Math.random()*.7}if(s==="battle"&&n>=this.nextDrum){const i=this.drumIndex++%16,r=i===0||i===6||i===10;this.drum(r?1:i%4===0?.7:.42,r?79:96,n,r?.3:.16),(i===6||i===14)&&this.drum(.34,136,n+.16,.12),i===0&&this.lowPulse(n,.12),this.nextDrum=n+.38}(s==="explore"||s==="title"||s==="battle")&&n>=this.nextWild&&(this.bird(n),this.nextWild=n+(s==="battle"?9:5)+Math.random()*6)}env(t,e,n,s,i,r=0){t.gain.cancelScheduledValues(e),t.gain.setValueAtTime(1e-4,e),t.gain.linearRampToValueAtTime(n,e+s),t.gain.exponentialRampToValueAtTime(Math.max(1e-4,r||1e-4),e+s+i)}noise(t,e,n,s,i,r=.8,o=0){if(!this.ready)return;const l=this.ctx,c=l.currentTime+o,u=l.createBufferSource();u.buffer=this.noiseBuffer,u.loop=t>1.8;const h=l.createBiquadFilter();h.type=n,h.Q.value=r,h.frequency.setValueAtTime(s,c),h.frequency.exponentialRampToValueAtTime(Math.max(20,i),c+t);const f=l.createGain();this.env(f,c,e,Math.min(.03,t*.15),t),u.connect(h),h.connect(f),f.connect(this.sfxBus),u.start(c),u.stop(c+t+.08)}tone(t,e,n,s,i="sine",r=0,o,l=.01){if(!this.ready)return;const c=this.ctx,u=c.currentTime+r,h=c.createOscillator();h.type=i,h.frequency.setValueAtTime(Math.max(1,t),u),h.frequency.exponentialRampToValueAtTime(Math.max(1,e),u+n);const f=c.createGain();this.env(f,u,s,l,n),h.connect(f),f.connect(o||this.sfxBus),h.start(u),h.stop(u+n+l+.08)}pluckNote(t,e,n,s){const i=this.ctx,r=i.createGain();r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(e,n+.025),r.gain.exponentialRampToValueAtTime(1e-4,n+1.8);const o=i.createOscillator();o.type="triangle",o.frequency.value=t;const l=i.createOscillator();l.type="sine",l.frequency.value=t*2.003;const c=i.createGain();c.gain.value=.2,o.connect(r),l.connect(c),c.connect(r),r.connect(s),r.connect(this.delay),o.start(n),l.start(n),o.stop(n+1.9),l.stop(n+1.9)}bell(t,e,n,s,i,r=!1){const o=this.ctx,l=o.createGain();l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(e,s+.035),l.gain.exponentialRampToValueAtTime(1e-4,s+n);for(const[u,h,f]of[[1,1,"sine"],[2.01,.32,"sine"],[3.98,.1,"triangle"]]){const d=o.createOscillator();d.type=f,d.frequency.value=t*u;const g=o.createGain();g.gain.value=h,d.connect(g),g.connect(l),d.start(s),d.stop(s+n+.05)}l.connect(i);const c=this.reverb;if(r&&c)l.connect(c);else if(c){const u=o.createGain();u.gain.value=.35,l.connect(u),u.connect(c)}}drum(t,e,n,s){const i=this.ctx,r=i.createOscillator();r.type="sine",r.frequency.setValueAtTime(e,n),r.frequency.exponentialRampToValueAtTime(38,n+.28);const o=i.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(s*t,n+.008),o.gain.exponentialRampToValueAtTime(1e-4,n+.4),r.connect(o),o.connect(this.battleBus),r.start(n),r.stop(n+.45);const l=i.createBufferSource();l.buffer=this.noiseBuffer;const c=i.createBiquadFilter();c.type="lowpass",c.frequency.value=950;const u=i.createGain();u.gain.setValueAtTime(s*.45,n),u.gain.exponentialRampToValueAtTime(1e-4,n+.14),l.connect(c),c.connect(u),u.connect(this.battleBus),l.start(n),l.stop(n+.18)}lowPulse(t,e){const n=this.ctx,s=n.createOscillator();s.type="sawtooth",s.frequency.value=36.71;const i=n.createBiquadFilter();i.type="lowpass",i.frequency.value=180;const r=n.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(e,t+.04),r.gain.exponentialRampToValueAtTime(1e-4,t+.95),s.connect(i),i.connect(r),r.connect(this.battleBus),s.start(t),s.stop(t+1)}bird(t){const e=this.ctx,n=2+Math.floor(Math.random()*3),s=1700+Math.random()*1300;for(let i=0;i<n;i++){const r=t+i*(.11+Math.random()*.05),o=e.createOscillator();o.type="sine";const l=s*(.85+Math.random()*.35);o.frequency.setValueAtTime(l,r),o.frequency.exponentialRampToValueAtTime(l*(1.25+Math.random()*.3),r+.07);const c=e.createGain();c.gain.setValueAtTime(1e-4,r),c.gain.linearRampToValueAtTime(.012,r+.015),c.gain.exponentialRampToValueAtTime(1e-4,r+.12),o.connect(c),c.connect(this.exploreBus),o.start(r),o.stop(r+.14)}}ui(){this.tone(420,620,.06,.035,"triangle")}uiLarge(){this.tone(220,330,.3,.07,"triangle"),setTimeout(()=>this.bell(440,.06,.8,this.ctx.currentTime,this.sfxBus),90)}step(t=!1,e=!1){this.ready&&(t?this.noise(.16,.05,"bandpass",900,1600,.8):this.noise(.075,e?.06:.04,"lowpass",300,110,.7))}swish(t=!1,e=!1){const n=t?.38:.2;this.noise(n,t?.2:.11,"bandpass",340,e?2300:1300,1.1),this.tone(e?720:520,e?180:260,n*.9,.025,"sawtooth")}hit(t=!1,e=!1,n=!1){const s=t?78:112;this.tone(s,36,t?.26:.15,t?.26:.14,"sine"),this.noise(t?.22:.12,t?.18:.1,"bandpass",n?2400:1700,500,.9),this.tone(e?380:290,210,.1,.035,"triangle"),n&&this.tone(940,520,.22,.04,"triangle")}slam(){this.tone(72,25,.6,.38,"sine"),this.noise(.55,.3,"lowpass",900,80,.6),this.noise(.18,.08,"highpass",1200,2400,.5)}roar(t=!0){if(!this.ready)return;const e=this.ctx,n=e.currentTime,s=t?1.55:.7,i=e.createGain();i.gain.setValueAtTime(1e-4,n),i.gain.linearRampToValueAtTime(.26,n+.08),i.gain.setValueAtTime(.24,n+s*.6),i.gain.exponentialRampToValueAtTime(1e-4,n+s);const r=e.createBiquadFilter();r.type="lowpass",r.Q.value=1.2,r.frequency.setValueAtTime(220,n),r.frequency.exponentialRampToValueAtTime(680,n+.34),r.frequency.exponentialRampToValueAtTime(260,n+s);const o=e.createWaveShaper(),l=new Float32Array(512);for(let u=0;u<512;u++){const h=u/255-1;l[u]=Math.tanh(h*2.6)}o.curve=l;for(const[u,h,f,d]of[[48,102,.5,"sawtooth"],[62,134,.32,"sawtooth"],[36,58,.5,"sine"]]){const g=e.createOscillator();g.type=d,g.frequency.setValueAtTime(u,n),g.frequency.exponentialRampToValueAtTime(h,n+s*.28),g.frequency.exponentialRampToValueAtTime(u*.86,n+s);const _=e.createGain();_.gain.value=f,g.connect(_),_.connect(o),g.start(n),g.stop(n+s+.08)}o.connect(r),r.connect(i),i.connect(this.sfxBus);const c=this.reverb;c&&i.connect(c),this.noise(s,.14,"bandpass",520,190,.7),this.tone(30,26,s,.22,"sine")}fire(){this.noise(1.9,.24,"bandpass",700,300,.55),this.noise(1.5,.09,"highpass",2200,700,.5,.12),this.tone(110,56,1.4,.08,"sawtooth")}chargeTick(t){this.tone(440+t*220,660+t*260,.1,.045,"triangle")}hurt(){this.tone(160,62,.22,.22,"sine"),this.noise(.18,.12,"bandpass",1400,420,.7)}heal(){[523.25,659.25,783.99,1046.5].forEach((t,e)=>this.bell(t,.06,.8,(this.ctx?.currentTime??0)+e*.075,this.sfxBus))}pickup(){this.bell(880,.055,.7,this.ctx?.currentTime??0,this.sfxBus),setTimeout(()=>this.bell(1174.66,.045,.7,this.ctx?.currentTime??0,this.sfxBus),100)}notify(){this.ready&&(this.bell(587.33,.055,1.2,this.ctx.currentTime,this.sfxBus),this.bell(880,.035,1.1,this.ctx.currentTime+.15,this.sfxBus))}hornBreak(){this.noise(.3,.24,"highpass",2800,700,.8),this.tone(210,64,.36,.24,"square"),this.tone(90,34,.6,.26,"sine"),setTimeout(()=>this.notify(),240)}damagePlayer(){this.hurt()}defeat(){const t=this.ctx?.currentTime??0;[293.66,261.63,220,146.83].forEach((e,n)=>this.bell(e,.085,2.4,t+n*.28,this.sfxBus)),this.tone(80,32,1.6,.18,"sine",.4)}victory(){if(!this.ready)return;const t=this.ctx.currentTime;[293.66,369.99,440,587.33,739.99,880].forEach((e,n)=>{this.bell(e,.085,2.8,t+n*.14,this.sfxBus),this.bell(e*.5,.045,3.4,t+n*.14,this.sfxBus)}),this.tone(73.42,73.42,3.2,.12,"triangle",.07,void 0,.3)}whooshAir(){this.noise(.6,.1,"bandpass",280,1100,.5)}}class i_{keys=new Set;pressed=new Set;mouseDX=0;mouseDY=0;wheel=0;pointerLocked=!1;pointerSupported="requestPointerLock"in HTMLElement.prototype;lightClick=!1;heavyDown=!1;heavyUp=!1;heavyDownEdge=!1;active=!0;onPointerLockLost=null;hadLock=!1;canvas;touchLook=null;constructor(t){this.canvas=t,window.addEventListener("keydown",this.onKeyDown,{passive:!1}),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),document.addEventListener("visibilitychange",this.onBlur),document.addEventListener("pointerlockchange",this.onLockChange),document.addEventListener("pointerlockerror",()=>{this.pointerLocked=!1}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.addEventListener("mousedown",this.onMouseDown),window.addEventListener("mouseup",this.onMouseUp),window.addEventListener("mousemove",this.onMouseMove),t.addEventListener("wheel",this.onWheel,{passive:!1}),t.addEventListener("pointerdown",this.onTouchDown,{passive:!0}),window.addEventListener("pointermove",this.onTouchMove,{passive:!0}),window.addEventListener("pointerup",this.onTouchUp,{passive:!0})}onKeyDown=t=>{const e=t.target;e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA")||(this.active&&["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault(),this.active&&["KeyW","KeyA","KeyS","KeyD","KeyJ","KeyK","KeyE","KeyQ","KeyF","KeyR"].includes(t.code)&&t.preventDefault(),t.repeat||this.pressed.add(t.code),this.keys.add(t.code))};onKeyUp=t=>this.keys.delete(t.code);onBlur=()=>{this.keys.clear(),this.heavyDown=!1};onLockChange=()=>{const t=document.pointerLockElement===this.canvas,e=this.pointerLocked;this.pointerLocked=t,t&&(this.hadLock=!0),e&&!t&&this.hadLock&&(this.hadLock=!1,this.onPointerLockLost?.()),t||(this.mouseDX=this.mouseDY=0)};onMouseDown=t=>{this.active&&this.pointerLocked&&(t.button===0&&(this.lightClick=!0),t.button===2&&(this.heavyDown||(this.heavyDownEdge=!0),this.heavyDown=!0))};onMouseUp=t=>{t.button===2&&this.heavyDown&&(this.heavyDown=!1,this.heavyUp=!0)};onMouseMove=t=>{document.pointerLockElement===this.canvas&&(this.mouseDX+=t.movementX||0,this.mouseDY+=t.movementY||0)};onWheel=t=>{this.active&&(t.preventDefault(),this.wheel+=Math.sign(t.deltaY))};onTouchDown=t=>{t.pointerType!=="touch"||!this.active||t.clientX<window.innerWidth*.42||this.touchLook===null&&(this.touchLook={id:t.pointerId,x:t.clientX,y:t.clientY})};onTouchMove=t=>{!this.touchLook||t.pointerId!==this.touchLook.id||(this.mouseDX+=(t.clientX-this.touchLook.x)*1.6,this.mouseDY+=(t.clientY-this.touchLook.y)*1.6,this.touchLook.x=t.clientX,this.touchLook.y=t.clientY)};onTouchUp=t=>{this.touchLook&&t.pointerId===this.touchLook.id&&(this.touchLook=null)};requestLock(){if(document.pointerLockElement!==this.canvas)try{const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}exitLock(){document.pointerLockElement===this.canvas&&document.exitPointerLock?.()}down(t){return this.keys.has(t)}wasPressed(t){return this.pressed.has(t)}consume(t){return this.pressed.has(t)?(this.pressed.delete(t),!0):!1}consumeLight(){const t=this.lightClick;return this.lightClick=!1,t}consumeHeavyDown(){return this.heavyDownEdge?(this.heavyDownEdge=!1,!0):!1}consumeHeavyUp(){const t=this.heavyUp;return this.heavyUp=!1,t}clearMouse(){this.mouseDX=0,this.mouseDY=0,this.wheel=0,this.lightClick=!1,this.heavyUp=!1,this.heavyDownEdge=!1}endFrame(){this.pressed.clear(),this.mouseDX=0,this.mouseDY=0,this.wheel=0,this.lightClick=!1,this.heavyUp=!1}reset(){this.keys.clear(),this.pressed.clear(),this.heavyDown=!1,this.heavyDownEdge=!1,this.heavyUp=!1,this.lightClick=!1,this.clearMouse()}setVirtual(t,e,n=!1){e?(this.keys.add(t),n&&this.pressed.add(t)):this.keys.delete(t)}triggerVirtual(t){this.pressed.add(t)}dispose(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onBlur)}}const gt=a=>document.getElementById(a);class s_{world;dmgLayer=gt("numbers-layer");hud=gt("hud");title=gt("title-screen");loading=gt("loading-screen");pause=gt("pause-screen");guide=gt("guide-screen");victory=gt("victory-screen");defeat=gt("defeat-screen");fade=gt("fade-overlay");hurt=gt("hurt-vignette");flashEl=gt("flash-overlay");toastStack=gt("toast-stack");areaBannerEl=gt("area-banner");bossBannerEl=gt("boss-banner");reticle=gt("lock-reticle");reticleDist=gt("reticle-dist");marker=gt("hunt-marker");markerDist=gt("hunt-marker-dist");markerLabel=document.querySelector("#hunt-marker .marker-label");cursorHint=gt("cursor-hint");chargeHud=gt("charge-hud");chargeFill=gt("charge-fill");chargeLabel=gt("charge-label");chargeHint=gt("charge-hint");bossHud=gt("boss-hud");bossFill=gt("boss-hp-fill");bossLag=gt("boss-hp-lag");bossHpText=gt("boss-hp-text");bossPhase=gt("boss-phase-label");bossWarning=gt("boss-warning");hornFill=gt("boss-horn-fill");hornState=gt("horn-state");hpFill=gt("hp-fill");hpLag=gt("hp-lag");hpText=gt("hp-text");staminaFill=gt("stamina-fill");potionCount=gt("potion-count");potionPips=Array.from(document.querySelectorAll(".potion-pip"));questStep=gt("quest-step");questDistance=gt("quest-distance");questTitle=gt("quest-title");areaName=gt("area-name");areaSub=gt("area-sub");huntTimer=gt("hunt-timer");compass=gt("compass");minimap=gt("minimap");compassCtx;minimapCtx;floats=[];numbersClock=0;audioBars=null;titleRecord=gt("title-record");recordBest=gt("record-best");recordKills=gt("record-kills");pauseObjective=gt("pause-objective");sensRange=gt("sens-range");musicRange=gt("music-range");sfxRange=gt("sfx-range");sensVal=gt("sens-val");musicVal=gt("music-val");sfxVal=gt("sfx-val");qualityButtons=Array.from(document.querySelectorAll(".quality-btn"));soundBtn=gt("btn-sound");soundLabel=gt("sound-label");lastBossPct=-1;lastCrit=!1;bannerTimer=0;bossBannerTimer=0;constructor(t){this.world=t,this.compassCtx=this.compass.getContext("2d"),this.minimapCtx=this.minimap.getContext("2d"),this.audioBars=document.querySelector(".sound-bars"),this.setQualityButtons("auto")}showLoading(t){this.loading.classList.toggle("hidden",!t)}setLoading(t,e){const n=Math.round(Math.max(0,Math.min(1,t))*100),s=gt("loading-fill");s.style.width=`${n}%`,gt("loading-percent").textContent=`${n}%`,e&&(gt("loading-label").textContent=e)}showTitle(t){this.title.classList.toggle("hidden",!t)}showPause(t){this.pause.classList.toggle("hidden",!t)}showGuide(t){this.guide.classList.toggle("hidden",!t)}showVictoryScreen(t){this.victory.classList.toggle("hidden",!t)}showDefeatScreen(t){this.defeat.classList.toggle("hidden",!t)}hideAllScreens(){this.showTitle(!1),this.showPause(!1),this.showGuide(!1),this.showVictoryScreen(!1),this.showDefeatScreen(!1)}setHudVisible(t){this.hud.classList.toggle("is-hidden",!t),this.hud.setAttribute("aria-hidden",t?"false":"true")}setFade(t){this.fade.classList.toggle("active",t)}clearTransient(){this.dmgLayer.replaceChildren(),this.floats=[],this.toastStack.replaceChildren(),this.areaBannerEl.classList.remove("show"),this.bossBannerEl.classList.remove("show"),this.setCharge(!1),this.setLockVisible(!1),this.setHuntMarker(!1)}setTitleRecord(t){t.bestTime!==null&&t.kills>0?(this.titleRecord.classList.remove("hidden"),this.recordBest.textContent=Os(t.bestTime),this.recordKills.textContent=String(t.kills)):this.titleRecord.classList.add("hidden")}updatePlayerHud(t){const e=Math.max(0,Math.min(1,t.hp/t.maxHp)),n=Math.max(0,Math.min(1,t.stamina/t.maxStamina));this.hpFill.style.width=`${e*100}%`,this.hpLag.style.width=`${e*100}%`,this.hpText.textContent=String(Math.ceil(t.hp)),this.staminaFill.style.width=`${n*100}%`,this.potionCount.textContent=String(t.potions);for(let i=0;i<this.potionPips.length;i++)this.potionPips[i].classList.toggle("used",i>=t.potions);const s=e<=.3&&t.state!=="dead"&&t.state!=="victory";s!==this.lastCrit&&(this.lastCrit=s,this.hurt.classList.toggle("critical",s))}setHuntTimer(t){this.huntTimer.textContent=Os(t)}updateQuest(t,e,n){this.questStep.textContent!==t&&(this.questStep.textContent=t),this.questDistance.textContent!==e&&(this.questDistance.textContent=e),n&&this.questTitle.textContent!==n&&(this.questTitle.textContent=n,this.pauseObjective.textContent=n)}updateArea(t,e){this.areaName.textContent=t,this.areaSub.textContent=e}updateBossHud(t){const e=t.engaged&&t.state!=="dead";if(document.body.classList.toggle("boss-active",e),this.bossHud.classList.toggle("is-hidden",!e),document.querySelectorAll(".boss-hud, .boss-hud *"),!e){this.lastBossPct=-1;return}const n=Math.max(0,t.hp/t.maxHp),s=Math.round(n*100);this.bossFill.style.width=`${n*100}%`,this.bossLag.style.width=`${n*100}%`,s!==this.lastBossPct&&(this.lastBossPct=s,this.bossHpText.textContent=String(s));const i=Math.max(0,t.hornHp/t.hornMax);this.hornFill.style.width=`${i*100}%`,this.hornState.textContent=t.hornBroken?"已崩裂":i<.45?"龟裂":"完好",this.hornState.classList.toggle("broken",t.hornBroken);let r="熔核初醒";t.phase===2&&(r="熔核觉醒"),t.phase===3&&(r="狂怒 · 熔核过载"),t.state==="stagger"&&(r="失衡"),t.state==="intro"&&(r="王庭之主"),this.bossPhase.textContent=r;const o={slam:"撼地重击",charge:"蓄力冲撞",breath:"烬火吐息",tail:"回旋尾扫"};let l="";t.state==="attack"&&t.attackKind?l=`▲ ${o[t.attackKind]}`:t.state==="enrage"?l="▲ 熔核过载":t.state==="stagger"?l="◆ 失衡 · 全力进攻":t.state==="intro"?l="◆ 苍岭霸主":t.phase===3&&(l="狂怒"),this.bossWarning.textContent!==l&&(this.bossWarning.textContent=l)}setCharge(t,e=0){if(this.chargeHud.classList.toggle("is-hidden",!t),this.chargeHud.setAttribute("aria-hidden",t?"false":"true"),!t)return;const n=Math.round(e*100);this.chargeFill.style.width=`${n}%`;const s=e>=.68;this.chargeHud.classList.toggle("is-max",s),this.chargeLabel.textContent=s?"破空斩 · 已就绪":"重斩蓄力",this.chargeHint.textContent=s?"松开 · 释放破空斩":"按住 K / 右键蓄力"}setLockVisible(t){this.reticle.classList.toggle("is-hidden",!t)}setReticle(t,e,n){this.reticle.style.transform=`translate3d(${t.toFixed(1)}px, ${e.toFixed(1)}px, 0)`,this.reticleDist.textContent=`锁定 · ${Math.round(n)} m`}setHuntMarker(t){this.marker.classList.toggle("is-hidden",!t)}setMarkerLabel(t){this.markerLabel.textContent!==t&&(this.markerLabel.textContent=t)}setMarker(t,e,n){this.marker.style.transform=`translate3d(${t.toFixed(1)}px, ${e.toFixed(1)}px, 0) translate(-50%, -50%)`,this.markerDist.textContent=`${Math.round(n)} m`}setCursorHint(t){this.cursorHint.classList.toggle("is-hidden",!t)}spawnNumber(t,e,n,s="",i={}){const r=document.createElement("div");r.className=`dmg ${n}`;const o=document.createElement("span");if(o.textContent=String(e),r.appendChild(o),s){const c=document.createElement("small");c.textContent=s,r.appendChild(c)}this.dmgLayer.appendChild(r);const l=i.life??(n==="info"?1.5:n==="heal"?1.25:.95);if(this.floats.push({el:r,x:t.x,y:t.y,z:t.z,age:0,life:l,drift:i.drift??Math.random()*36-18,phase:Math.random()*Pt}),this.floats.length>48){const c=this.floats.shift();c&&c.el.remove()}}floatText(t,e,n="info",s={}){this.spawnNumber(t,e,n,"",s)}updateNumbers(t,e,n,s){const i=a_;for(let r=this.floats.length-1;r>=0;r--){const o=this.floats[r];if(o.age+=t,o.age>=o.life){o.el.remove(),this.floats.splice(r,1);continue}if(i.set(o.x,o.y,o.z).project(e),i.z<-1||i.z>1){o.el.style.display="none";continue}o.el.style.display="";const c=(i.x*.5+.5)*n,u=(-i.y*.5+.5)*s,h=o.age/o.life,f=.55+.45*Math.min(1,o.age/.1)+Math.max(0,.13-o.age)*1.2,d=o.drift*Math.min(1,o.age/.35)+Math.sin(o.age*5+o.phase)*4,g=-66*h-6,_=h<.7?1:1-(h-.7)/.3;o.el.style.opacity=String(Math.max(0,_)),o.el.style.transform=`translate3d(${c.toFixed(1)}px, ${u.toFixed(1)}px, 0) translate(-50%, -50%) translate(${d.toFixed(1)}px, ${g.toFixed(1)}px) scale(${f.toFixed(3)})`}}hitVignette(){this.hurt.classList.add("hit"),window.setTimeout(()=>this.hurt.classList.remove("hit"),130)}flashScreen(){this.flashEl.classList.add("on"),window.setTimeout(()=>this.flashEl.classList.remove("on"),70)}toast(t,e="",n="gold",s=3200){for(;this.toastStack.children.length>=4;)this.toastStack.firstElementChild?.remove();const i=document.createElement("div");i.className=`toast ${n}`;const r=document.createElement("span");if(r.textContent=t,i.appendChild(r),e){const o=document.createElement("small");o.textContent=e,i.appendChild(o)}this.toastStack.appendChild(i),window.setTimeout(()=>{i.classList.add("out"),window.setTimeout(()=>i.remove(),360)},s)}areaBanner(t,e,n="NOW ENTERING"){const s=this.areaBannerEl;s.querySelector(".area-banner-kicker").textContent=n,s.querySelector(".area-banner-title").textContent=t,s.querySelector(".area-banner-sub").textContent=e,s.classList.remove("show"),s.offsetWidth,s.classList.add("show"),window.clearTimeout(this.bannerTimer),this.bannerTimer=window.setTimeout(()=>s.classList.remove("show"),3800)}bossBanner(t,e,n,s="default"){const i=this.bossBannerEl;i.querySelector(".boss-banner-kicker").textContent=t,i.querySelector(".boss-banner-title").textContent=e,i.querySelector(".boss-banner-sub").textContent=n,i.classList.toggle("ember",s==="ember"),i.classList.remove("show"),i.offsetWidth,i.classList.add("show"),window.clearTimeout(this.bossBannerTimer),this.bossBannerTimer=window.setTimeout(()=>i.classList.remove("show"),3100)}updateCompass(t,e,n){const s=this.compassCtx,i=this.compass.width,r=this.compass.height;s.clearRect(0,0,i,r);const o=i/2,l=-t,c=i/2/(Math.PI*.4),u=i/2-46,h=s.createLinearGradient(0,0,i,0);h.addColorStop(0,"rgba(240,225,200,0)"),h.addColorStop(.16,"rgba(240,225,200,0.75)"),h.addColorStop(.84,"rgba(240,225,200,0.75)"),h.addColorStop(1,"rgba(240,225,200,0)"),s.strokeStyle=h,s.fillStyle=h,s.lineWidth=2;const f=Math.floor((l-1.5)*180/Math.PI/5)*5,d=Math.ceil((l+1.5)*180/Math.PI/5)*5,g={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"};for(let _=f;_<=d;_+=5){const p=(_%360+360)%360,m=(_*Math.PI/180-l+Math.PI*3)%Pt-Math.PI,v=o+m*c;if(Math.abs(v-o)>u+6)continue;const x=1-Math.max(0,(Math.abs(v-o)-u*.72)/(u*.28));s.globalAlpha=Math.max(0,x);const M=p%45===0,T=p%15===0;if(s.lineWidth=M?2.4:T?1.6:1.2,s.beginPath(),s.moveTo(v,M?29:T?34:38),s.lineTo(v,M?42:41),s.stroke(),M){const E=g[p]||"";s.font=`${E.length===1?'700 26px "Cinzel", serif':'600 14px "Oxanium", sans-serif'}`,s.textAlign="center",s.textBaseline="middle",s.fillStyle=E==="N"?"#ffe2b0":"rgba(238,224,200,0.82)",s.fillText(E,v,E.length===1?17:20)}else T&&(s.font='500 11px "Oxanium", sans-serif',s.fillStyle="rgba(230,210,180,0.42)",s.textAlign="center",s.textBaseline="middle",s.fillText(String(p),v,16))}s.globalAlpha=1;for(const _ of e){const p=_.x-n.x,m=_.z-n.z;let x=(Math.atan2(p,-m)-l+Math.PI*3)%Pt-Math.PI;const M=Math.max(-1.26,Math.min(1.26,x)),T=o+M*c,E=58;if(s.save(),s.translate(T,E),s.rotate(Math.PI/4),s.fillStyle=_.color,s.shadowColor=_.color,s.shadowBlur=14,s.fillRect(-7,-7,14,14),s.shadowBlur=0,s.strokeStyle="rgba(20,16,12,0.75)",s.lineWidth=2,s.strokeRect(-7,-7,14,14),s.restore(),Math.abs(x)>1.26){s.fillStyle=_.color,s.beginPath();const A=Math.sign(x);s.moveTo(T+A*14,E),s.lineTo(T+A*7,E-6),s.lineTo(T+A*7,E+6),s.closePath(),s.fill()}}s.fillStyle="#f5d79c",s.beginPath(),s.moveTo(o,3),s.lineTo(o-6,12),s.lineTo(o+6,12),s.closePath(),s.fill()}updateMinimap(t,e,n,s){const i=this.minimapCtx,r=this.minimap.width,o=r/2,l=_=>(_/ti*.5+.5)*r,c=_=>(_/ti*.5+.5)*r;i.clearRect(0,0,r,r),i.save(),i.beginPath(),i.arc(o,o,o-2,0,Pt),i.clip(),i.drawImage(this.world.minimapBase,0,0,r,r);const u=i.createRadialGradient(o,o,o*.48,o,o,o);u.addColorStop(0,"rgba(7,10,11,0)"),u.addColorStop(1,"rgba(4,8,9,0.72)"),i.fillStyle=u,i.fillRect(0,0,r,r);const h=l(t.pos.x),f=c(t.pos.z);i.save(),i.translate(h,f),i.rotate(-e);const d=i.createRadialGradient(0,0,0,0,0,115);d.addColorStop(0,"rgba(255,231,190,0.24)"),d.addColorStop(1,"rgba(255,231,190,0)"),i.fillStyle=d,i.beginPath(),i.moveTo(0,0),i.arc(0,0,115,-Math.PI/2-.62,-Math.PI/2+.62),i.closePath(),i.fill(),i.restore(),i.strokeStyle="rgba(250,218,158,0.38)",i.lineWidth=1.4,i.setLineDash([4,5]),i.beginPath();for(let _=0;_<this.world.path.length;_+=5){const p=this.world.path[_];_===0?i.moveTo(l(p.x),c(p.z)):i.lineTo(l(p.x),c(p.z))}i.stroke(),i.setLineDash([]),i.fillStyle="#e7c58e",i.fillRect(l(this.world.camp.x)-4,c(this.world.camp.z)-4,8,8),i.strokeStyle="rgba(22,16,10,0.8)",i.lineWidth=1.5,i.strokeRect(l(this.world.camp.x)-4,c(this.world.camp.z)-4,8,8);for(const _ of this.world.pickups)_.collected||(i.save(),i.translate(l(_.group.position.x),c(_.group.position.z)),i.rotate(Math.PI/4),i.fillStyle="#ffad58",i.fillRect(-2.6,-2.6,5.2,5.2),i.restore());if(n){const _=l(this.bossPos.x),p=c(this.bossPos.z),m=7+Math.sin(this.numbersClock*3.2)*2;i.strokeStyle=s?"rgba(255,203,128,0.9)":"rgba(255,128,64,0.55)",i.lineWidth=2,i.beginPath(),i.arc(_,p,m+3,0,Pt),i.stroke(),i.save(),i.translate(_,p),i.rotate(Math.PI/4),i.fillStyle=s?"#ffd18a":"#ff8a46",i.shadowColor="#ff7a3a",i.shadowBlur=12,i.fillRect(-6,-6,12,12),i.shadowBlur=0,i.strokeStyle="rgba(25,13,8,0.8)",i.lineWidth=2,i.strokeRect(-6,-6,12,12),i.restore()}const g=Math.atan2(Math.sin(t.facingYaw),-Math.cos(t.facingYaw));i.save(),i.translate(h,f),i.rotate(g),i.shadowColor="rgba(0,0,0,0.8)",i.shadowBlur=6,i.fillStyle="#f9edd5",i.beginPath(),i.moveTo(0,-11),i.lineTo(7,8),i.lineTo(0,4.5),i.lineTo(-7,8),i.closePath(),i.fill(),i.shadowBlur=0,i.strokeStyle="rgba(20,18,14,0.8)",i.lineWidth=1.6,i.stroke(),i.restore(),i.restore()}setBossPos(t){this.bossPos.copy(t)}bossPos=new R;showVictory(t){gt("victory-time").textContent=Os(t.time),gt("victory-damage").textContent=String(t.damage),gt("victory-maxhit").textContent=String(t.maxHit),gt("victory-horn").textContent=`${t.hornBreaks} / 2`,gt("victory-potions").textContent=String(t.potionsUsed),gt("victory-rank").textContent=t.rank,gt("victory-best").textContent=t.isNewRecord?`新纪录 · 最佳用时 ${Os(t.bestTime)}`:`最佳用时 ${Os(t.bestTime)}`,this.showVictoryScreen(!0)}showDefeat(t){const e=["","一","二","三"];gt("defeat-phase").textContent=e[Math.max(1,Math.min(3,t.phase))]||String(t.phase),gt("defeat-progress").textContent=`${Math.round(t.progress*100)}%`,this.showDefeatScreen(!0)}syncSettings(t){this.sensRange.value=String(t.sensitivity),this.musicRange.value=String(t.music),this.sfxRange.value=String(t.sfx),this.sensVal.textContent=t.sensitivity.toFixed(1),this.musicVal.textContent=`${Math.round(t.music*100)}%`,this.sfxVal.textContent=`${Math.round(t.sfx*100)}%`;for(const e of[this.sensRange,this.musicRange,this.sfxRange])this.paintRange(e);this.setQualityButtons(t.quality),this.soundLabel.textContent=t.muted?"音效 关":"音效 开",this.soundBtn.classList.toggle("is-muted",t.muted)}paintRange(t){const e=Number(t.min),n=Number(t.max),s=Number(t.value),i=n===e?0:(s-e)/(n-e)*100;t.style.setProperty("--range-p",`${i}%`)}setQualityButtons(t){for(const e of this.qualityButtons)e.classList.toggle("is-active",e.dataset.quality===t)}setSoundState(t){this.soundLabel.textContent=t?"音效 关":"音效 开",this.soundBtn.classList.toggle("is-muted",t),this.syncSettingsValues()}syncSettingsValues(){}refreshQuality(){this.setQualityButtons("auto")}get ranges(){return{sens:this.sensRange,music:this.musicRange,sfx:this.sfxRange}}get rangeValues(){return{sens:this.sensVal,music:this.musicVal,sfx:this.sfxVal}}get qualityEls(){return this.qualityButtons}get soundElements(){return{button:this.soundBtn,label:this.soundLabel}}}const a_=new R,Ae=a=>document.getElementById(a),Tl=Ae("game-canvas"),$h="voxel-hunt-settings-v1",Jh="voxel-hunt-save-v1",r_={music:.7,sfx:.8,muted:!1,sensitivity:1,quality:"auto"},o_={bestTime:null,hunts:0,kills:0};function Qh(a,t,e){try{const n=localStorage.getItem(a);if(!n)return{...t};const s=JSON.parse(n);if(e(s))return{...t,...s}}catch{}return{...t}}function l_(a){if(!a||typeof a!="object")return!1;const t=a;return typeof t.music=="number"&&typeof t.sfx=="number"&&typeof t.sensitivity=="number"&&typeof t.muted=="boolean"&&["auto","high","performance"].includes(String(t.quality))}function c_(a){if(!a||typeof a!="object")return!1;const t=a;return(t.bestTime===null||typeof t.bestTime=="number")&&typeof t.hunts=="number"&&typeof t.kills=="number"}let ue=Qh($h,r_,l_),Nn=Qh(Jh,o_,c_);function Za(){try{localStorage.setItem($h,JSON.stringify(ue))}catch{}}function h_(){try{localStorage.setItem(Jh,JSON.stringify(Nn))}catch{}}let Nt="loading",ln=0,Ue=0,Zo=performance.now(),qr=0,Da=0,ch=60,ja=60,Li=0,$a=0,sr=!1,Wn=null,en=0,Zs=0,sn=!1,Fn=!1,js="",tu=!1,Va=0,eu=0,Ja="start",Qa=3,jo=!1,Js=!1,ps="high";const ai=(()=>{try{return window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window&&Math.min(window.innerWidth,window.innerHeight)<900}catch{return!1}})(),El=()=>({time:0,totalDamage:0,maxHit:0,hornBreaks:0,damageTaken:0});let ke=El(),ki=[],We,ei,wt,ni,ys,kt,ve,Ot,xt,B,q,Z;const et={yaw:.92,pitch:.2,dist:10.6,fov:55,pos:new R,look:new R,shake:0,lockManual:0},Di=new R,Al=new R;let Rl=46;const vn=new R,Bs=new R,Gs=new R,Ln=new Lt,En=new R,Ei=new R,Ni=new R,cs=new R,hh=new R,Tn=new R,Kr=()=>new Promise(a=>requestAnimationFrame(()=>a())),uh=a=>new Promise(t=>window.setTimeout(t,a));function Ia(a,t){const e=Math.round(Math.max(0,Math.min(1,a))*100),n=Ae("loading-fill");n&&(n.style.width=`${e}%`);const s=Ae("loading-percent");if(s&&(s.textContent=`${e}%`),t){const i=Ae("loading-label");i&&(i.textContent=t)}}function u_(){We=new wg({canvas:Tl,antialias:!1,powerPreference:"high-performance",stencil:!1}),We.setClearColor(659732,1),We.shadowMap.enabled=!0,We.shadowMap.type=gh,We.toneMapping=il,We.toneMappingExposure=1.16,We.outputColorSpace=tn,ei=new bd,wt=new yn(55,window.innerWidth/Math.max(1,window.innerHeight),.1,1300),wt.position.set(62,30,78),wt.lookAt(24,15,34),ei.add(wt);const a=new Cn(window.innerWidth,window.innerHeight,{type:Xn,samples:2});ni=new Pg(We,a),ni.addPass(new Lg(ei,wt)),ys=new Ms(new Lt(window.innerWidth,window.innerHeight),.42,.55,.78),ni.addPass(ys),ni.addPass(new Ig)}function $o(){const a=Math.min(window.devicePixelRatio||1,ps==="high"?1.5:1);return Math.max(.75,a)}function ar(){if(!Js)return;if(ue.quality==="auto"){const e=ai||(navigator.hardwareConcurrency||8)<=4||window.innerWidth<760;ps=sr||e?"performance":"high"}else ps=ue.quality==="performance"?"performance":"high";const a=ps==="high",t=$o();if(We.setPixelRatio(t),ni.setPixelRatio(t),ys.enabled=a,ys.strength=a?.42:0,kt?.sun){const e=a?2048:1024;kt.sun.shadow.mapSize.x!==e&&(kt.sun.shadow.mapSize.set(e,e),kt.sun.shadow.map&&(kt.sun.shadow.map.dispose(),kt.sun.shadow.map=null))}Z?.setQualityButtons(ue.quality),d_()}function d_(){if(!We||!wt)return;const a=Math.max(320,window.innerWidth),t=Math.max(240,window.innerHeight);We.setPixelRatio($o()),We.setSize(a,t,!1),ni.setPixelRatio($o()),ni.setSize(a,t),wt.aspect=a/t,wt.updateProjectionMatrix(),ve&&Js&&(We.getDrawingBufferSize(Ln),ve.resize(Ln.y,wt.fov))}function f_(a,t,e){t.set(62+Math.sin(a*.055)*3.2,30.5+Math.sin(a*.037)*1.25,78+Math.cos(a*.047)*2),e.set(24+Math.sin(a*.031)*1.7,14.6+Math.sin(a*.042)*.6,34+Math.cos(a*.034)*1.7)}function Cl(a){wt.fov=46,f_(Ue,En,Ni),et.pos.copy(En),et.look.copy(Ni),et.fov=46,wt.position.copy(En),wt.lookAt(Ni),wt.updateProjectionMatrix(),ve&&(We.getDrawingBufferSize(Ln),ve.resize(Ln.y,wt.fov))}function nu(a,t,e=0){et.pitch=te(et.pitch,-.12,.92),et.dist=te(et.dist,5.5,14.5),Ei.set(B.pos.x,B.pos.y+1.8,B.pos.z);const n=et.dist+e,s=Math.cos(et.pitch)*n;a.set(Ei.x+Math.sin(et.yaw)*s,Ei.y+Math.sin(et.pitch)*n+.35,Ei.z+Math.cos(et.yaw)*s);for(let i=.25;i<=1.001;i+=.25){const r=Yt(Ei.x,a.x,i),o=Yt(Ei.z,a.z,i),l=kt.getHeight(r,o)+.82;a.y<l+(1-i)*.4&&(a.y=l+(1-i)*.4)}iu(Ei,a),t.set(B.pos.x,B.pos.y+1.92,B.pos.z)}function iu(a,t){const e=t.x-a.x,n=t.z-a.z;let s=1;const i=q&&q.root.visible&&q.state!=="dead"&&q.state!=="dormant"&&q.state!=="return";for(let r=.12;r<=1.0001;r+=.05){const o=a.x+e*r,l=a.z+n*r;let c=!1;for(const u of kt.colliders){if(u.r<.6)continue;const h=o-u.x,f=l-u.z,d=u.r+.42;if(h*h+f*f<d*d){c=!0;break}}if(!c&&i){const u=o-q.pos.x,h=l-q.pos.z;u*u+h*h<3.2*3.2&&(c=!0)}if(c){s=Math.max(.16,r-.05);break}}s<1&&(t.x=a.x+e*s,t.z=a.z+n*s,t.y=Math.max(a.y+1,a.y+(t.y-a.y)*s+.25),t.y=Math.max(t.y,kt.getHeight(t.x,t.z)+.7))}function Wa(){nu(et.pos,et.look),wt.position.copy(et.pos),wt.lookAt(et.look),wt.fov=55,et.fov=55,wt.updateProjectionMatrix(),We.getDrawingBufferSize(Ln),ve.resize(Ln.y,wt.fov)}function su(a,t,e){const n=sn&&q.engaged&&q.state!=="dead"&&B.state!=="dead";if(e)if(et.lockManual=Math.max(0,et.lockManual-a),n){if(et.lockManual<=0){const o=q.pos.x-B.pos.x,l=q.pos.z-B.pos.z;et.yaw=Mn(et.yaw,Math.atan2(-o,-l),2.7,a),et.pitch=xn(et.pitch,.29,1.4,a)}}else et.lockManual=Math.max(0,et.lockManual-a);const s=te(1.45+(1.35-Math.min(wt.aspect,1.35))*4.2,1.45,3.9);nu(En,Ni,n?s:0),n&&(En.y+=.55,Ni.lerp(vn.set(q.pos.x,q.pos.y+3.7,q.pos.z),.27),Ni.y+=.3),et.pos.lerp(En,1-Math.exp(-12*a)),et.look.lerp(Ni,1-Math.exp(-14*a)),hh.set(B.pos.x,B.pos.y+1.8,B.pos.z),iu(hh,et.pos),cs.copy(et.pos),Bs.copy(et.look);let i=55+(B.state==="sprint"?3.5:0)+(B.state==="attack"||B.state==="heavy"?-.8:0);if(Nt==="playing"&&q.state==="intro"&&q.introTime<2.15){const o=q.introTime,l=Ve(0,.3,o)*(1-Ve(1.7,2.15,o)),c=B.pos.x-q.pos.x,u=B.pos.z-q.pos.z,h=Math.hypot(c,u)||1,f=c/h,d=u/h,g=d,_=-f,p=te(1.55/wt.aspect,1,1.45),m=q.pos.x+(f*10.4+g*5.6)*p,v=q.pos.z+(d*10.4+_*5.6)*p;let x=q.pos.y+3.25+(p-1)*4.2;x=Math.max(x,kt.getHeight(m,v)+2),Gs.set(m,x,v),cs.lerp(Gs,l),Gs.set(q.pos.x,q.pos.y+4.7,q.pos.z),Gs.lerp(vn.set(B.pos.x,B.pos.y+1.4,B.pos.z),.12),Bs.lerp(Gs,l),i=Yt(i,52,l)}const r=et.shake;if(et.shake=Math.max(0,et.shake-a*2.8),r>.001){const o=t*71;cs.x+=Math.sin(o*1.3)*.24*r,cs.y+=Math.sin(o*1.7+1.3)*.2*r,cs.z+=Math.cos(o*1.1)*.24*r,Bs.x+=Math.sin(o*1.9)*.34*r,Bs.y+=Math.cos(o*1.6)*.26*r}wt.position.copy(cs),wt.lookAt(Bs),wt.fov=xn(wt.fov,i,5,a),et.fov=wt.fov,wt.updateProjectionMatrix(),We.getDrawingBufferSize(Ln),ve.resize(Ln.y,wt.fov)}function Ua(a,t,e,n,s,i=52){et.yaw+=s*a,En.set(t.x+Math.sin(et.yaw)*e,t.y+n,t.z+Math.cos(et.yaw)*e);const r=kt.getHeight(En.x,En.z)+1.4;En.y<r&&(En.y=r),et.pos.lerp(En,1-Math.exp(-3.4*a)),et.look.lerp(t,1-Math.exp(-4*a)),wt.position.copy(et.pos),wt.lookAt(et.look),wt.fov=xn(wt.fov,i,2.6,a),et.fov=wt.fov,wt.updateProjectionMatrix(),We.getDrawingBufferSize(Ln),ve.resize(Ln.y,wt.fov)}function Pl(){for(const a of kt.pickups){a.collected=!1,a.group.visible=!0;const t=a.group.userData.baseY??a.group.position.y;a.group.userData.baseY=t,a.group.position.y=t}}function Ll(a,t){let e=null,n=1/0;for(const s of kt.landmarks){const i=Math.hypot(a-s.x,t-s.z);if(i<s.r){const r=i/s.r;r<n&&(n=r,e=s)}}return e}function Jo(a){ki=[],ke=El(),en=0,Zs=0,sn=!1,Fn=!1,$a=0,Li=0,et.shake=0,et.lockManual=0,et.pitch=.2,et.dist=10.6;let t,e;if(a&&kt.gate){const s=kt.gate;et.yaw=Math.atan2(-s.dirX,-s.dirZ),t=new R(s.x-s.dirX*13.5,0,s.z-s.dirZ*13.5),t.y=kt.getHeight(t.x,t.z),e=Math.atan2(s.dirX,s.dirZ)}else et.yaw=.92,t=kt.startPos.clone(),t.y=kt.getHeight(t.x,t.z),e=et.yaw+Math.PI;B.reset(t,e),q.resetHunt(),Pl(),Z.clearTransient(),Z.setHudVisible(!1),Z.updatePlayerHud(B),Z.updateQuest("跟随引路萤，穿过赤枫谷","距离王庭 146 m"),Z.setHuntTimer(0),Z.setBossPos(q.pos),Z.updateBossHud(q),Wa();const n=Ll(t.x,t.z)||kt.landmarks[0];js=n.name,Z.updateArea(n.name,n.sub),xt.active=!1,xt.reset()}function au(a){if(a){Ja="retry",Qa=2.05,Jo(!0);const t=kt.gate;Di.set(et.pos.x-t.dirX*5.5,et.pos.y+3,et.pos.z-t.dirZ*5.5),Di.y=Math.max(Di.y,kt.getHeight(Di.x,Di.z)+1.5),Al.set(t.x+t.dirX*11,kt.arenaY+3,t.z+t.dirZ*11),Rl=49}else Ja="start",Qa=3,Jo(!1);Nt="cinematic",ln=0,jo=!1,document.body.dataset.mode="cinematic",document.body.classList.add("cinema"),document.body.classList.remove("pointer-locked"),xt.active=!1,xt.reset(),Z.hideAllScreens(),Z.setHudVisible(!1),Z.clearTransient(),Ot.setScene("explore"),Ot.uiLarge(),_i()}function ru(){Nt="playing",ln=0,document.body.dataset.mode="playing",document.body.classList.remove("cinema"),xt.active=!0,xt.reset(),xt.clearMouse(),Z.setHudVisible(!0),Ot.setScene(q.engaged&&q.state!=="dead"?"battle":"explore"),$a=0,Li=0,Zs=0;const a=Ll(B.pos.x,B.pos.z)||kt.landmarks[0];js=a.name,Z.updateArea(a.name,a.sub),Z.setCursorHint(!1),_i(),Ja==="retry"?Z.toast("狩猎再启","穿过王庭石门，接近烬角兽","gold",3e3):Z.toast("狩猎开始","跟随引路萤，深入赤枫谷","gold",3200)}function ou(){Nt="title",ln=0,Wn=null,document.body.dataset.mode="title",document.body.classList.remove("cinema","pointer-locked","boss-intro","boss-active"),xt.active=!1,Va++,ki=[],ke=El(),sn=!1,en=0,q.resetHunt(),B.reset(kt.startPos,.92+Math.PI),Pl(),Z.hideAllScreens(),Z.showTitle(!0),Z.setHudVisible(!1),Z.clearTransient(),Z.setFade(!1),Z.setTitleRecord(Nn),Z.updateArea("雾隐营地","HUNTERS’ REST"),Ot.setScene("title"),Cl(),_i()}function Zr(){Nt="title",ln=0,Wn=null,document.body.dataset.mode="title",document.body.classList.remove("cinema","pointer-locked","boss-intro","boss-active"),xt.active=!1,xt.reset(),xt.exitLock(),ou(),Ot.ui()}function tr(){Nt!=="title"||Wn||(Ot.init(),ai||xt.requestLock(),Di.copy(et.pos),Al.copy(et.look),Rl=wt.fov,Z.showTitle(!1),Z.showGuide(!1),au(!1))}function Qo(){Nt==="playing"&&(Nt="paused",ln=0,eu=performance.now()+380,document.body.dataset.mode="paused",xt.active=!1,xt.reset(),xt.exitLock(),document.body.classList.remove("pointer-locked"),Z.setCursorHint(!1),Z.setCharge(!1,0),Z.showPause(!0),Z.showGuide(!1),Ot.setScene("paused"),Ot.ui(),_i())}function dh(){Nt==="paused"&&(Nt="playing",ln=0,document.body.dataset.mode="playing",xt.active=!0,xt.reset(),xt.clearMouse(),Z.showPause(!1),Z.showGuide(!1),Z.setHudVisible(!0),ai||xt.requestLock(),Ot.setScene(q.engaged&&q.state!=="dead"?"battle":"explore"),Ot.ui(),_i())}function Na(){if(!["paused","victory","defeat"].includes(Nt))return;const a=++Va;Ot.init(),Ot.uiLarge(),ai||xt.requestLock(),Nt="transition",ln=0,document.body.dataset.mode="transition",document.body.classList.remove("pointer-locked"),xt.active=!1,xt.reset(),Z.hideAllScreens(),Z.setFade(!0),Z.setHudVisible(!1),Z.setCharge(!1,0),Ot.setScene("explore"),_i(),window.setTimeout(()=>{a===Va&&(Va++,au(!0),Z.setFade(!1))},440)}function fh(a){a==="title"&&Nt!=="title"||a==="paused"&&Nt!=="paused"||(Wn=a,a==="title"&&Z.showTitle(!1),a==="paused"&&(Z.showPause(!1),Z.setHudVisible(!1)),Z.showGuide(!0),Ot.ui())}function ph(){Wn&&(Z.showGuide(!1),Wn==="title"?Z.showTitle(!0):Wn==="paused"&&(Z.showPause(!0),Nt==="paused"&&Z.setHudVisible(!1)),Wn=null,Ot.ui())}async function p_(){ue.muted=!ue.muted,await Ot.init(),Ot.setVolumes(ue.music,ue.sfx),Ot.setMuted(ue.muted),Z.syncSettings(ue),Z.setSoundState(ue.muted),Za(),Ot.ui()}function m_(){if(Nt!=="playing")return;Nt="victory",ln=0,document.body.dataset.mode="victory",sn=!1,Fn=!1,xt.active=!1,xt.reset(),xt.exitLock(),document.body.classList.remove("pointer-locked"),B.setVictory();const a=3-B.potions,t=Nn.bestTime===null||ke.time<Nn.bestTime;t&&(Nn.bestTime=ke.time),Nn.hunts+=1,Nn.kills+=1,h_(),Z.setTitleRecord(Nn);let e="乙";ke.time<=260&&a<=1?e="甲":(ke.time>410||a>=3)&&(e="丙"),Z.setHudVisible(!1),Z.clearTransient(),Z.showVictory({time:ke.time,damage:ke.totalDamage,maxHit:ke.maxHit,hornBreaks:ke.hornBreaks,potionsUsed:a,rank:e,bestTime:Nn.bestTime??ke.time,isNewRecord:t}),Ot.setScene("victory"),Ot.victory(),_i()}function g_(){Nt==="playing"&&(Nt="defeat",ln=0,document.body.dataset.mode="defeat",sn=!1,Fn=!1,xt.active=!1,xt.reset(),xt.exitLock(),document.body.classList.remove("pointer-locked"),Z.setHudVisible(!1),Z.clearTransient(),Z.showDefeat({phase:q.phase,progress:1-q.hp/q.maxHp,time:ke.time}),Ot.setScene("defeat"),Ot.defeat(),_i())}function lu(){if(sn){sn=!1,Z.setLockVisible(!1),Z.setHuntMarker(!1),Ot.ui();return}q.engaged&&q.state!=="dead"&&B.state!=="dead"?(sn=!0,et.lockManual=0,Ot.ui(),Z.toast("已锁定 · 烬角兽","镜头将自动跟随，按 Tab 解除","gold",2e3)):(Ot.ui(),!q.engaged&&q.state==="dormant"&&Z.toast("附近没有可锁定的目标","接近盘踞王庭的魔物后再试","gold",2e3))}function __(a){const t=new R;return a==="head"?t.set(.55,6,4.4):a==="tail"?t.set(.4,3.7,-4.7):t.set(-.4,4.2,2.7),t.x+=Math.random()*1.3-.65,t.y+=Math.random()*.5-.25,q.root.localToWorld(t),t}function x_(a){ke.totalDamage+=a.damage,ke.maxHit=Math.max(ke.maxHit,a.damage);const t=__(a.zone),e=a.zone==="head"?a.crit?"弱点 · 会心":"弱点":a.crit?"会心":a.zone==="tail"?"尾部":"",n=a.crit?"crit":a.zone==="head"?"weak":"normal";Z.spawnNumber(t,a.damage,n,e),Ot.hit(a.heavy,a.zone==="head",a.crit),en=Math.max(en,a.killed?.34:a.heavy?a.crit?.1:.08:a.crit?.06:.04),et.shake=Math.max(et.shake,a.heavy?.44:a.crit?.33:.2),ve.burst(t,{count:a.heavy?26:a.crit?16:10,colors:["#ffb55c","#ff7b2f","#fff0c9","#ffd891"],speed:a.heavy?[4,11]:[2.5,7.5],up:3.2,size:[.1,a.heavy?.38:.27],life:[.25,.65],gravity:6,spread:.55}),a.heavy&&(ve.spawnShockwave(new R(q.pos.x,q.pos.y+.06,q.pos.z),3.4,a.crit?"#ffe0a1":"#8ffff0",.28,.7),ve.dust(new R(q.pos.x,q.pos.y,q.pos.z),5,2.4,"#b69f85")),B.addStamina(a.heavy?6:3)}function cu(a,t,e){return q.canBeHit()?q.takeDamage(a,e,t):null}function v_(a){const t=B.facingYaw,e=Math.sin(t),n=Math.cos(t),s=a.kind==="heavy",i=s&&a.charged,r=s?i?4.9:4.4:[3.6,3.6,4][a.step]??3.6,o=s?i?5.3:4.6:r+.45;if(ve.spawnSlash(new R(B.pos.x,B.pos.y+1.22,B.pos.z),t,{range:o,heavy:s,dir:a.step===1?-1:1,color:i?"#ffe0a6":s?"#8ffff0":"#c9fff5",tilt:a.step===2?-.43:-.14}),q.canBeHit()){const l=q.pos.x-B.pos.x,c=q.pos.z-B.pos.z,u=Math.hypot(l,c),h=Math.abs(Math.atan2(Math.sin(Math.atan2(l,c)-t),Math.cos(Math.atan2(l,c)-t))),f=s?r+2.85:r+2.7;if(u<=f&&(h<=(s?1.25:1.08)||u<3.5)){const d=s?Math.round(42+68*a.power):[26,29,39][a.step]??26,g=new R(B.pos.x+e*r*.82,B.pos.y+1.9,B.pos.z+n*r*.82);cu(d,{heavy:s,charged:i},g)}}i&&(ve.spawnTravelingSlash(new R(B.pos.x,B.pos.y,B.pos.z),t,13.5,30,"#8ffff0"),ki.push({x:B.pos.x,z:B.pos.z,y:B.pos.y,dirX:e,dirZ:n,traveled:0,range:13.5,speed:30,power:a.power,hit:!1}))}function M_(a){for(let t=ki.length-1;t>=0;t--){const e=ki[t];e.traveled+=e.speed*a;const n=e.x+e.dirX*e.traveled,s=e.z+e.dirZ*e.traveled;if(!e.hit&&q.canBeHit()&&Math.hypot(q.pos.x-n,q.pos.z-s)<5){e.hit=!0;const r=Math.round(44+48*e.power);cu(r,{heavy:!0,charged:!0},new R(n,e.y+1.9,s)),ve.spawnShockwave(new R(n,e.y+.06,s),2.8,"#8ffff0",.32,.4)}e.traveled>=e.range&&ki.splice(t,1)}}function y_(){if(!(B.state==="dead"||B.state==="victory"))for(const a of kt.pickups){if(a.collected)continue;if(Math.hypot(B.pos.x-a.pos.x,B.pos.z-a.pos.z)<2.35&&B.hp<B.maxHp-1){a.collected=!0,a.group.visible=!1;const e=B.heal(28);ve.burst(a.pos,{count:22,colors:["#ffd886","#ffa24d","#b8ffcf"],speed:[1.4,4.6],up:3.2,size:[.1,.28],life:[.4,.95],gravity:-1.2,spread:.5}),Ot.pickup(),Z.floatText(new R(B.pos.x,B.pos.y+2.5,B.pos.z),`+${Math.round(e)}`,"heal",{drift:8}),Z.toast("采集 · 炎晶花",`生命恢复 +${Math.round(e)}`,"jade",2300)}}}const dn={x:0,z:0,active:!1,pointerId:-1};function tl(){return sn&&q.engaged&&q.state!=="dead"&&B.state!=="dead"&&B.state!=="victory"}function S_(a){const t=ue.sensitivity,e=xt.mouseDX,n=xt.mouseDY;Math.abs(e)+Math.abs(n)>.001&&(et.yaw-=e*.0022*t,et.pitch+=n*.0018*t,et.pitch=te(et.pitch,-.12,92/100),et.lockManual=1.15);const s=1.55*a;xt.down("ArrowLeft")&&(et.yaw+=s,et.lockManual=1.15),xt.down("ArrowRight")&&(et.yaw-=s,et.lockManual=1.15),xt.down("ArrowUp")&&(et.pitch-=s*.65,et.pitch=te(et.pitch,-.12,.92),et.lockManual=1.15),xt.down("ArrowDown")&&(et.pitch+=s*.65,et.pitch=te(et.pitch,-.12,.92),et.lockManual=1.15),xt.wheel&&(et.dist=te(et.dist+xt.wheel*.8,5.5,14.5))}function b_(a){let t=0,e=0;a&&(xt.down("KeyW")&&(e+=1),xt.down("KeyS")&&(e-=1),xt.down("KeyD")&&(t+=1),xt.down("KeyA")&&(t-=1),t+=dn.x,e+=dn.z);const n=Math.hypot(t,e);n>1&&(t/=n,e/=n);const s=-Math.sin(et.yaw),i=-Math.cos(et.yaw),r=Math.cos(et.yaw),o=-Math.sin(et.yaw),l=s*e+r*t,c=i*e+o*t,u=a&&(xt.consume("KeyJ")||xt.consumeLight()),h=a&&xt.consume("Space"),f=a&&xt.consume("KeyE"),d=a&&(xt.down("KeyK")||xt.heavyDown),g=tl(),_=g?Math.atan2(q.pos.x-B.pos.x,q.pos.z-B.pos.z):et.yaw+Math.PI;return{moveX:l,moveZ:c,runHeld:a&&(xt.down("ShiftLeft")||xt.down("ShiftRight")),lightPressed:u,heavyHeld:d,dodgePressed:h,potionPressed:f,aimYaw:_,lockOn:g,allowInput:a}}function hu(){return{moveX:0,moveZ:0,runHeld:!1,lightPressed:!1,heavyHeld:!1,dodgePressed:!1,potionPressed:!1,aimYaw:B.facingYaw,lockOn:!1,allowInput:!1}}function w_(a){const t=Ll(B.pos.x,B.pos.z)||kt.landmarks[0];Z.updateArea(t.name,t.sub),t.name!==js&&(js=t.name,Nt==="playing"&&Fn&&q.state!=="intro"&&q.state!=="dead"&&Z.areaBanner(t.name,t.sub,"NOW ENTERING"))}function T_(){Z.updatePlayerHud(B),Z.updateBossHud(q),Z.setHuntTimer(ke.time),Z.setBossPos(q.pos);const a=q.state!=="dead";Z.updateCompass(et.yaw,a?[{x:q.pos.x,z:q.pos.z,color:q.engaged?"#ff9550":"#e7c78f"}]:[],B.pos),Z.updateMinimap(B,et.yaw,a,sn),w_();const t=Math.hypot(q.pos.x-B.pos.x,q.pos.z-B.pos.z);if(tl())if(vn.copy(q.aimPoint).project(wt),vn.z>-1&&vn.z<1){const i=(vn.x*.5+.5)*window.innerWidth,r=(-vn.y*.5+.5)*window.innerHeight,o=i>-30&&i<window.innerWidth+30&&r>-30&&r<window.innerHeight+30;Z.setLockVisible(o),o&&Z.setReticle(i,r,t)}else Z.setLockVisible(!1);else Z.setLockVisible(!1);if(a&&Fn&&!tl()){vn.copy(q.aimPoint).project(wt);let i=(vn.x*.5+.5)*window.innerWidth,r=(-vn.y*.5+.5)*window.innerHeight;vn.z>1&&(i=window.innerWidth-i,r=window.innerHeight*.56),i=te(i,58,window.innerWidth-58),r=te(r,96,window.innerHeight-178),Z.setMarkerLabel(q.engaged?"烬角兽":"王庭"),Z.setHuntMarker(!0),Z.setMarker(i,r,t)}else Z.setHuntMarker(!1);const e=B.state==="charge"&&Fn;Z.setCharge(e,B.heavyPower);let n,s;if(q.state==="dead")n="烬角兽已倒下 · 苍岭重归寂静",s="狩猎完成";else if(q.engaged)n=q.hornBroken?"击碎烬角，终结王庭的灾厄":"讨伐烬角兽 · 攻击头部与烬角",s=`烬角兽 ${Math.round(t)} m`;else{const i=Math.hypot(B.pos.x-kt.arena.x,B.pos.z-kt.arena.z);n=i<48?"穿过王庭石门，直面烬角兽":"跟随引路萤，穿过赤枫谷",s=`距离王庭 ${Math.round(i)} m`}Z.updateQuest(n,s)}function E_(a){const t=Nt==="playing"&&xt.pointerLocked;document.body.classList.toggle("pointer-locked",t);const e=Nt==="playing"&&a&&!t&&!ai&&!document.hidden;Z.setCursorHint(e)}function _i(){const a=Ae("touch-ui"),t=ai&&Nt==="playing";a.classList.toggle("is-visible",t),a.setAttribute("aria-hidden",t?"false":"true"),document.body.classList.toggle("touch-device",ai)}const A_={onAttack:a=>v_(a),onFootstep:(a,t)=>{Ot.step(a,t),a?ve.burst(new R(B.pos.x,B.pos.y+.15,B.pos.z),{count:4,colors:["#8ad8d8","#c3f4ea"],speed:[.7,2.2],up:1.6,size:[.05,.14],life:[.25,.5],gravity:7,spread:.4}):t&&ve.dust(new R(B.pos.x,B.pos.y,B.pos.z),1,.7,"#c1ad8b")},onDamaged:(a,t)=>{ke.damageTaken+=a,Z.hitVignette(),Z.spawnNumber(new R(B.pos.x,B.pos.y+2.45,B.pos.z),`-${Math.round(a)}`,"player","",{drift:-6,life:1.05}),Ot.damagePlayer(),et.shake=Math.max(et.shake,.62),en=Math.max(en,t?.16:.04),ve.burst(new R(B.pos.x,B.pos.y+1.4,B.pos.z),{count:10,colors:["#ff6c4c","#ffb27a","#f4dfbf"],speed:[2,5.5],up:2.5,size:[.08,.22],life:[.25,.5],gravity:7,spread:.4}),t&&(Zs=0,sn=!1,Z.setLockVisible(!1),Z.setCharge(!1,0),Z.toast("猎人倒下了","王庭的试炼尚未结束","ember",3e3))},onHeal:a=>{Z.floatText(new R(B.pos.x,B.pos.y+2.5,B.pos.z),`+${Math.round(a)}`,"heal",{drift:8}),Ot.heal(),ve.burst(new R(B.pos.x,B.pos.y+1.3,B.pos.z),{count:22,colors:["#b8ffd2","#ffd785","#88efd6"],speed:[.8,2.8],up:3.4,size:[.07,.2],life:[.45,.95],gravity:-.8,spread:.55})},onNotice:a=>{Z.toast(a,"","ember",1700)}},R_={onEngage:()=>{sn=!1,Z.setLockVisible(!1),Z.bossBanner("王庭之主 · 苍岭的灾厄","烬角兽","THE EMBERHORN AWAKENS","default"),Z.toast("大型魔物出现","烬角兽 · 苍岭霸主","ember",3400),Ot.setScene("battle"),et.shake=Math.max(et.shake,.8)},onDisengage:()=>{sn=!1,Z.setLockVisible(!1),Z.setHuntMarker(!1),Ot.setScene("explore"),Z.toast("烬角兽退回了王庭深处","它会在你再次靠近时苏醒","gold",2800)},onPhase:a=>{a===2?(Z.bossBanner("熔核觉醒 · 第二阶段","狂怒苏醒","它的熔核开始过载，攻击将更加凶猛","ember"),Z.toast("烬角兽进入狂怒","注意地面的余烬爆裂","ember",3200)):(Z.bossBanner("熔核过载 · 最终阶段","毁灭降临","在它失衡的间隙，倾尽一切","ember"),Z.toast("最终阶段 · 熔核过载","冲撞更快，吐息更久","ember",3200)),Z.flashScreen(),en=Math.max(en,.12),et.shake=Math.max(et.shake,.9)},onHornBreak:()=>{ke.hornBreaks=Math.min(2,ke.hornBreaks+2),Z.bossBanner("部位破坏","烬角崩裂","失衡 · 抓住机会倾泻伤害","ember"),Z.toast("部位破坏 · 烬角崩裂","烬角兽失衡，攻击头部将不再削减烬角","ember",3200),Ot.hornBreak(),Z.flashScreen(),en=Math.max(en,.16),et.shake=Math.max(et.shake,.65)},onStagger:()=>{Z.toast("烬角兽失衡了","输出窗口 · 约 1.5 秒","gold",2200)},onDeathStart:()=>{sn=!1,Z.setLockVisible(!1),en=Math.max(en,.4),et.shake=Math.max(et.shake,1),Z.bossBanner("HUNT COMPLETE","王庭的灾厄","烬角兽倒下了","ember")},onDeath:()=>m_(),onHitPlayer:(a,t,e,n)=>{tu||B.applyDamage(a,t,e,n)},onShake:a=>{et.shake=Math.max(et.shake,a)},onBossHit:a=>x_(a)};function C_(a){ln+=a,Cl(),B.update(a,Ue,hu()),q.update(a,Ue,B),ve.update(a,Ue,wt,B.pos),ve.updateAmbient(a,Ue,kt,B.pos,!0),kt.update(a,Ue,B.pos,wt.position),Ot.update(Ue),(xt.wasPressed("Enter")||xt.wasPressed("NumpadEnter"))&&(Wn||tr())}function P_(a){ln+=a,B.update(a,Ue,hu()),q.update(a,Ue,B),ve.update(a,Ue,wt,B.pos),ve.updateAmbient(a,Ue,kt,B.pos,!0),su(a,Ue,!1);const t=kg(se(ln/Math.max(.2,Qa-.22)));wt.position.lerpVectors(Di,et.pos,t),vn.lerpVectors(Al,et.look,t),wt.lookAt(vn),wt.fov=Yt(Rl,et.fov,t),wt.updateProjectionMatrix(),We.getDrawingBufferSize(Ln),ve.resize(Ln.y,wt.fov),kt.update(a,Ue,B.pos,wt.position),Ot.update(Ue),!jo&&ln>.42&&(jo=!0,Ja==="start"?Z.areaBanner("雾隐营地","HUNTERS’ REST","第一章 · 烬角王庭"):Z.areaBanner("王庭石门","THE EMBERHORN GATE","狩猎 · 再启")),ln>=Qa&&ru()}function L_(a,t){const e=Nt==="playing",n=B.state!=="dead"&&B.state!=="victory",s=q.state!=="dead",i=e&&q.state==="intro"&&q.introTime<1.45;Fn=e&&n&&s&&!i,e&&n&&s&&(ke.time+=t),Fn&&(S_(a),xt.consume("Tab")&&lu());const r=b_(Fn);B.update(a,Ue,r),e&&y_(),q.update(a,Ue,B),q.pushPlayer(B),document.body.classList.toggle("boss-intro",q.state==="intro"),B.state!=="dead"&&B.root.position.set(B.pos.x,B.pos.y,B.pos.z),e&&M_(a),Nt==="playing"&&q.state==="dead"?(Tn.copy(B.pos).lerp(q.pos,.55),Tn.y=B.pos.y+2.6,Ua(a,Tn,12.6,5.2,.07)):Nt==="playing"&&B.state==="dead"?(Tn.copy(B.pos),Tn.y=B.pos.y+1.4,Ua(a,Tn,10.5,4.6,.025)):Nt==="victory"?(Tn.copy(B.pos).lerp(q.pos,.5),Tn.y=B.pos.y+2.7,Ua(a,Tn,12.8,5.3,.062,52)):Nt==="defeat"?(Tn.copy(B.pos),Tn.y=B.pos.y+1.5,Ua(a,Tn,10.5,4.8,.022,52)):su(a,Ue,Fn),ve.update(a,Ue,wt,B.pos),ve.updateAmbient(a,Ue,kt,B.pos,e&&s),kt.update(a,Ue,B.pos,wt.position),Ot.update(Ue),e&&(T_(),E_(Fn),B.state==="dead"?(Zs+=t,Zs>=1.25&&g_()):s&&(ue.quality==="auto"&&ps==="high"&&($a+=t,$a>4.5&&(ja<38?Li+=t:Li=Math.max(0,Li-t*.5),Li>3&&(sr=!0,Li=0,ar(),Z.toast("已切换至流畅画质","自动优先保证狩猎操作流畅","gold",2600)))),Ot.setScene(q.state==="intro"||q.engaged?"battle":"explore"))),Z.updateNumbers(t,wt,window.innerWidth,window.innerHeight)}function Fa(){Js&&ni.render()}function uu(a){requestAnimationFrame(uu);const t=Math.min(.05,Math.max(.001,(a-Zo)/1e3));if(Zo=a,qr++,Da+=t,Da>=.5&&(ch=qr/Da,ja=ja*.55+ch*.45,qr=0,Da=0),!Js)return;if(Nt==="paused"){xt.endFrame();return}if(Nt==="transition"){xt.endFrame(),Fa();return}if(Ue+=t,Nt==="title"){C_(t),xt.endFrame(),Fa();return}if(Nt==="cinematic"){P_(t),xt.endFrame(),Fa();return}let e=t;en>0&&(en=Math.max(0,en-t),e*=.12),L_(e,t),xt.endFrame(),Fa()}function D_(){Ae("btn-start").addEventListener("click",()=>tr()),Ae("btn-guide").addEventListener("click",()=>fh("title")),Ae("btn-sound").addEventListener("click",()=>{p_()}),Ae("btn-resume").addEventListener("click",()=>dh()),Ae("btn-guide-pause").addEventListener("click",()=>fh("paused")),Ae("btn-restart").addEventListener("click",()=>Na()),Ae("btn-title").addEventListener("click",()=>Zr()),Ae("btn-guide-close").addEventListener("click",()=>ph()),Ae("btn-again").addEventListener("click",()=>Na()),Ae("btn-retry").addEventListener("click",()=>Na()),Ae("btn-victory-title").addEventListener("click",()=>Zr()),Ae("btn-defeat-title").addEventListener("click",()=>Zr());const a=()=>{ue.sensitivity=Number(Ae("sens-range").value),ue.music=Number(Ae("music-range").value),ue.sfx=Number(Ae("sfx-range").value),Ot.setVolumes(ue.music,ue.sfx),Ot.setMuted(ue.muted),Z.syncSettings(ue),Za()};for(const t of["sens-range","music-range","sfx-range"])Ae(t).addEventListener("input",a);for(const t of Z.qualityEls)t.addEventListener("click",()=>{const e=t.dataset.quality;e!=="auto"&&e!=="high"&&e!=="performance"||(ue.quality=e,sr=!1,ar(),Za(),Z.syncSettings(ue),Ot.ui(),Z.toast("画质已更新",e==="high"?"电影画质 · 泛光与高分辨率阴影":e==="performance"?"流畅优先 · 降低渲染分辨率":"自动 · 帧率不足时自动优化","gold",2200))});window.addEventListener("keydown",t=>{const e=t.target;if(e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT")||t.repeat)return;const n=t.code;if(Wn!==null){(n==="Escape"||n==="KeyP"||n==="Enter")&&(t.preventDefault(),ph());return}if(Nt==="playing"){(n==="Escape"||n==="KeyP")&&(t.preventDefault(),Qo());return}if(Nt==="paused"){if(n==="Escape"&&performance.now()<eu)return;(n==="Escape"||n==="KeyP"||n==="Enter")&&(t.preventDefault(),dh());return}if(Nt==="title"){(n==="Enter"||n==="NumpadEnter")&&(t.preventDefault(),tr());return}(Nt==="victory"||Nt==="defeat")&&(n==="Enter"||n==="KeyR")&&(t.preventDefault(),Na())}),Tl.addEventListener("click",()=>{Nt==="playing"&&!ai&&!xt.pointerLocked&&(Ot.init(),xt.requestLock())}),document.addEventListener("visibilitychange",()=>{document.hidden&&Nt==="playing"&&Qo()}),window.addEventListener("blur",()=>{Nt==="playing"&&xt.pointerLocked&&xt.exitLock()})}function I_(){if(!ai)return;document.body.classList.add("touch-device");const a=Ae("joystick-zone"),t=Ae("joystick-knob"),e=l=>{const c=a.getBoundingClientRect(),u=c.left+c.width/2,h=c.top+c.height/2;let f=l.clientX-u,d=l.clientY-h;const g=c.width*.34,_=Math.hypot(f,d);_>g&&(f=f/_*g,d=d/_*g),t.style.transform=`translate(calc(-50% + ${f}px), calc(-50% + ${d}px))`,dn.x=f/g,dn.z=-d/g,dn.active=!0},n=l=>{dn.pointerId!==-1&&l.pointerId!==dn.pointerId||(dn.x=0,dn.z=0,dn.active=!1,dn.pointerId=-1,t.style.transform="translate(-50%, -50%)")};a.addEventListener("pointerdown",l=>{l.preventDefault(),dn.pointerId=l.pointerId;try{a.setPointerCapture(l.pointerId)}catch{}e(l)}),a.addEventListener("pointermove",l=>{dn.active&&l.pointerId===dn.pointerId&&e(l)}),a.addEventListener("pointerup",n),a.addEventListener("pointercancel",n),a.addEventListener("lostpointercapture",n);const s=(l,c)=>{const u=Ae(l);u.addEventListener("pointerdown",h=>{h.preventDefault(),h.stopPropagation();try{u.setPointerCapture(h.pointerId)}catch{}xt.triggerVirtual(c)})};s("tbtn-light","KeyJ"),s("tbtn-dodge","Space"),s("tbtn-potion","KeyE"),s("tbtn-lock","Tab");const i=Ae("tbtn-heavy"),r=l=>{l.preventDefault(),l.stopPropagation();try{i.setPointerCapture(l.pointerId)}catch{}xt.setVirtual("KeyK",!0)},o=l=>{l.preventDefault(),xt.setVirtual("KeyK",!1)};i.addEventListener("pointerdown",r),i.addEventListener("pointerup",o),i.addEventListener("pointercancel",o),i.addEventListener("lostpointercapture",o)}async function U_(){try{Ia(.01,"点燃引擎"),u_(),await Kr(),Ot=new n_,Ot.setVolumes(ue.music,ue.sfx),Ot.setMuted(ue.muted),await Promise.race([document.fonts.ready,uh(1200)]),kt=new qg(ei),await kt.build(async(a,t)=>{Ia(a,t),await Kr()}),ve=new jg(ei),B=new Qg(ei,kt,ve,Ot,A_),q=new e_(ei,kt,ve,Ot,R_),Z=new s_(kt),xt=new i_(Tl),Z.syncSettings(ue),Z.setTitleRecord(Nn),Js=!0,ar(),await Kr(),Jo(!1),D_(),I_(),xt.onPointerLockLost=()=>{Nt==="playing"&&Qo()},Cl(0),Ia(1,"准备就绪"),await uh(260),Z.showLoading(!1),ou(),Zo=performance.now(),N_(),requestAnimationFrame(uu)}catch(a){console.error("[VoxelHunt] boot failed",a);const t=document.getElementById("loading-label");t&&(t.textContent="载入失败 · 请刷新页面，并确认浏览器已启用 WebGL 2"),Ia(.14,"载入失败 · 请刷新页面，并确认浏览器已启用 WebGL 2")}}function N_(){const a={version:"1.0.0",get mode(){return Nt},state(){const t=q.attack;return{mode:Nt,modeTime:ln,quality:ps,fps:Math.round(ja),area:js,lockOn:sn,pointerLocked:xt.pointerLocked,hitstop:en,player:{hp:B.hp,maxHp:B.maxHp,stamina:B.stamina,state:B.state,potions:B.potions,x:B.pos.x,y:B.pos.y,z:B.pos.z,yaw:B.facingYaw},boss:{state:q.state,hp:q.hp,maxHp:q.maxHp,hornHp:q.hornHp,phase:q.phase,engaged:q.engaged,introTime:q.introTime,deadTime:q.deadTime,attack:q.attackKind,x:q.pos.x,z:q.pos.z},attackDetail:t?{kind:t.kind,t:Math.round(t.t*100)/100,windup:t.windup,active:t.active,recovery:t.recovery,hitDone:t.hitDone}:null,cam:{yaw:et.yaw,pitch:et.pitch,dist:et.dist},stats:{...ke},camPos:[Math.round(wt.position.x*10)/10,Math.round(wt.position.y*10)/10,Math.round(wt.position.z*10)/10],camClear:(()=>{let e={name:"",dist:999};for(const s of kt.colliders){const i=Math.hypot(wt.position.x-s.x,wt.position.z-s.z)-s.r;i<e.dist&&(e={name:"collider",dist:Math.round(i*10)/10})}const n=Math.hypot(wt.position.x-q.pos.x,wt.position.z-q.pos.z);return{nearestCollider:e,bossDist:Math.round(n*10)/10,playerDist:Math.round(wt.position.distanceTo(B.pos)*10)/10}})(),instances:kt.instanceCount,trees:kt.treeCount,grass:kt.grassCount,save:{...Nn}}},start(){Nt==="title"&&(Ot.init(),tr())},skipCinematic(){return Nt==="cinematic"?(ru(),!0):Nt==="playing"&&q.state==="intro"?(q.introTime=2.2,!0):!1},gotoBoss(){if(Nt!=="playing")return!1;sn=!1,ki=[],q.resetHunt(),Pl();const t=kt.gate,e=t.x-t.dirX*6,n=t.z-t.dirZ*6;return B.pos.set(e,kt.getHeight(e,n),n),B.facingYaw=Math.atan2(t.dirX,t.dirZ),et.yaw=Math.atan2(-t.dirX,-t.dirZ),et.pitch=.2,et.dist=10.6,Wa(),!0},moveTo(t,e){if(!["playing","title"].includes(Nt))return!1;const n=kt.getHeight(t,e);return B.pos.set(t,n,e),B.root.position.copy(B.pos),Wa(),!0},damageBoss(t){if(!q.canBeHit())return null;const e=new R(q.pos.x+Math.sin(q.facingYaw)*3,q.pos.y+2,q.pos.z+Math.cos(q.facingYaw)*3);return q.takeDamage(t,e,{heavy:!1,charged:!1})},defeatBoss(){if(Nt!=="playing"||!q.canBeHit())return!1;const t=new R(q.pos.x+Math.sin(q.facingYaw)*3,q.pos.y+2,q.pos.z+Math.cos(q.facingYaw)*3);return q.takeDamage(q.hp+80,t,{heavy:!0,charged:!0}),!0},hurtPlayer(t){return Nt!=="playing"?!1:B.applyDamage(t,B.pos.x+1,B.pos.z,0)},setGod(t){tu=t},toggleLock(){Nt==="playing"&&lu()},hidePickups(t=!0){for(const e of kt.pickups)e.group.visible=!t},_dbg(){return{scene:ei,camera:wt,renderer:We,composer:ni,bloomPass:ys,boss:q,player:B,effects:ve,world:kt}},audioState(){return{ready:Ot.ready,scene:Ot.getScene(),muted:ue.muted,music:ue.music,sfx:ue.sfx}},setBloom(t){ys.enabled=t},setQuality(t){ue.quality=t,sr=!1,ar(),Za(),Z.syncSettings(ue)},setHud(t){Z.setHudVisible(t)},setBossPhase(t){Nt==="playing"&&q.state!=="dead"&&(q.hp=t===3?Math.max(1,q.maxHp*.2):Math.max(1,q.maxHp*.5),q.phase=t)},pick(t,e){const n=new Bd;return n.setFromCamera(new Lt(t/window.innerWidth*2-1,-(e/window.innerHeight)*2+1),wt),n.intersectObjects(ei.children,!0).slice(0,6).map(i=>{const r=i.object,o=Array.isArray(r.material)?r.material:[r.material];return{name:i.object.name,parent:i.object.parent?.name,type:i.object.type,dist:Math.round(i.distance*10)/10,mat:o.map(l=>`${l?.name||l?.type}`).join(","),instance:i.instanceId??null,point:[Math.round(i.point.x*10)/10,Math.round(i.point.y*10)/10,Math.round(i.point.z*10)/10]}})},skipToGate(){if(Nt!=="playing")return!1;const t=kt.gate,e=t.x-t.dirX*9,n=t.z-t.dirZ*9;return B.pos.set(e,kt.getHeight(e,n),n),B.facingYaw=Math.atan2(t.dirX,t.dirZ),et.yaw=Math.atan2(-t.dirX,-t.dirZ),et.pitch=.2,et.dist=10.6,Wa(),!0},startAtBossForTest(){return Nt!=="playing"?!1:(this.gotoBoss(),!0)}};window.__voxelHunt=a}U_();
