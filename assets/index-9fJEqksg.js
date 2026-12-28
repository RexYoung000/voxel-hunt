(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(s){if(s.ep)return;s.ep=!0;const i=e(s);fetch(s.href,i)}})();const ll="180",Lu=0,Wl=1,Pu=2,Eh=1,Ah=2,Qn=3,_i=0,un=1,He=2,si=0,Bi=1,je=2,Xl=3,Yl=4,Du=5,Di=100,Iu=101,Uu=102,Nu=103,zu=104,Fu=200,ku=201,Bu=202,Ou=203,so=204,ao=205,Gu=206,Hu=207,Vu=208,Wu=209,Xu=210,Yu=211,qu=212,Ku=213,Zu=214,ro=0,oo=1,lo=2,xs=3,co=4,ho=5,uo=6,fo=7,cl=0,ju=1,$u=2,gi=0,Rh=1,Ch=2,Lh=3,hl=4,Ph=5,Dh=6,Ih=7,Uh=300,_s=301,vs=302,po=303,mo=304,lr=306,go=1e3,zi=1001,xo=1002,dn=1003,Ju=1004,aa=1005,Gn=1006,mr=1007,Fi=1008,Yn=1009,Nh=1010,zh=1011,Ys=1012,ul=1013,Gi=1014,Hn=1015,Xn=1016,dl=1017,fl=1018,qs=1020,Fh=35902,kh=35899,Bh=1021,Oh=1022,Fn=1023,Ks=1026,Zs=1027,pl=1028,ml=1029,Gh=1030,gl=1031,xl=1033,Ha=33776,Va=33777,Wa=33778,Xa=33779,_o=35840,vo=35841,Mo=35842,yo=35843,So=36196,wo=37492,bo=37496,To=37808,Eo=37809,Ao=37810,Ro=37811,Co=37812,Lo=37813,Po=37814,Do=37815,Io=37816,Uo=37817,No=37818,zo=37819,Fo=37820,ko=37821,Bo=36492,Oo=36494,Go=36495,Ho=36283,Vo=36284,Wo=36285,Xo=36286,Qu=3200,td=3201,_l=0,ed=1,mi="",nn="srgb",Ms="srgb-linear",Za="linear",ve="srgb",Xi=7680,ql=519,nd=512,id=513,sd=514,Hh=515,ad=516,rd=517,od=518,ld=519,Yo=35044,ei=35048,Kl="300 es",Vn=2e3,ja=2001;class bs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const i=s.indexOf(e);i!==-1&&s.splice(i,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let i=0,r=s.length;i<r;i++)s[i].call(this,t);t.target=null}}}const Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gr=Math.PI/180,qo=180/Math.PI;function xi(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[a&255]+Qe[a>>8&255]+Qe[a>>16&255]+Qe[a>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function se(a,t,e){return Math.max(t,Math.min(e,a))}function cd(a,t){return(a%t+t)%t}function xr(a,t,e){return(1-e)*a+e*t}function On(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function ye(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class Pt{constructor(t=0,e=0){Pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),i=this.x-t.x,r=this.y-t.y;return this.x=i*n-r*s+t.x,this.y=i*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ts{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,i,r,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const p=i[r+0],d=i[r+1],g=i[r+2],x=i[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=p,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==p||c!==d||u!==g){let m=1-o;const f=l*p+c*d+u*g+h*x,_=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){const T=Math.sqrt(v),A=Math.atan2(T,f*_);m=Math.sin(m*A)/T,o=Math.sin(o*A)/T}const M=o*_;if(l=l*m+p*M,c=c*m+d*M,u=u*m+g*M,h=h*m+x*M,m===1-o){const T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,i,r){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=i[r],p=i[r+1],d=i[r+2],g=i[r+3];return t[e]=o*g+u*h+l*d-c*p,t[e+1]=l*g+u*p+c*h-o*d,t[e+2]=c*g+u*d+o*p-l*h,t[e+3]=u*g-o*h-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,i=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(i/2),p=l(n/2),d=l(s/2),g=l(i/2);switch(r){case"XYZ":this._x=p*u*h+c*d*g,this._y=c*d*h-p*u*g,this._z=c*u*g+p*d*h,this._w=c*u*h-p*d*g;break;case"YXZ":this._x=p*u*h+c*d*g,this._y=c*d*h-p*u*g,this._z=c*u*g-p*d*h,this._w=c*u*h+p*d*g;break;case"ZXY":this._x=p*u*h-c*d*g,this._y=c*d*h+p*u*g,this._z=c*u*g+p*d*h,this._w=c*u*h-p*d*g;break;case"ZYX":this._x=p*u*h-c*d*g,this._y=c*d*h+p*u*g,this._z=c*u*g-p*d*h,this._w=c*u*h+p*d*g;break;case"YZX":this._x=p*u*h+c*d*g,this._y=c*d*h+p*u*g,this._z=c*u*g-p*d*h,this._w=c*u*h-p*d*g;break;case"XZY":this._x=p*u*h-c*d*g,this._y=c*d*h-p*u*g,this._z=c*u*g+p*d*h,this._w=c*u*h+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],i=e[8],r=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],p=n+o+h;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-l)*d,this._y=(i-c)*d,this._z=(r-s)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(i+c)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(i-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(r-s)/d,this._x=(i+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,i=t._z,r=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+r*o+s*c-i*l,this._y=s*u+r*l+i*o-n*c,this._z=i*u+r*c+n*l-s*o,this._w=r*u-n*o-s*l-i*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,i=this._z,r=this._w;let o=r*t._w+n*t._x+s*t._y+i*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=s,this._z=i,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*i+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,p=Math.sin(e*u)/c;return this._w=r*h+this._w*p,this._x=n*h+this._x*p,this._y=s*h+this._y*p,this._z=i*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),i*Math.sin(e),i*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(t=0,e=0,n=0){E.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6]*s,this.y=i[1]*e+i[4]*n+i[7]*s,this.z=i[2]*e+i[5]*n+i[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,i=t.elements,r=1/(i[3]*e+i[7]*n+i[11]*s+i[15]);return this.x=(i[0]*e+i[4]*n+i[8]*s+i[12])*r,this.y=(i[1]*e+i[5]*n+i[9]*s+i[13])*r,this.z=(i[2]*e+i[6]*n+i[10]*s+i[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,i=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*n),u=2*(o*e-i*s),h=2*(i*n-r*e);return this.x=e+l*c+r*h-o*u,this.y=n+l*u+o*c-i*h,this.z=s+l*h+i*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,i=t.elements;return this.x=i[0]*e+i[4]*n+i[8]*s,this.y=i[1]*e+i[5]*n+i[9]*s,this.z=i[2]*e+i[6]*n+i[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,i=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-i*o,this.y=i*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _r.copy(this).projectOnVector(t),this.sub(_r)}reflect(t){return this.sub(_r.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _r=new E,Zl=new Ts;class jt{constructor(t,e,n,s,i,r,o,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,i,r,o,l,c)}set(t,e,n,s,i,r,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=i,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,i=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],p=n[2],d=n[5],g=n[8],x=s[0],m=s[3],f=s[6],_=s[1],v=s[4],M=s[7],T=s[2],A=s[5],R=s[8];return i[0]=r*x+o*_+l*T,i[3]=r*m+o*v+l*A,i[6]=r*f+o*M+l*R,i[1]=c*x+u*_+h*T,i[4]=c*m+u*v+h*A,i[7]=c*f+u*M+h*R,i[2]=p*x+d*_+g*T,i[5]=p*m+d*v+g*A,i[8]=p*f+d*M+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],i=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*o*c-n*i*u+n*o*l+s*i*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],i=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*r-o*c,p=o*l-u*i,d=c*i-r*l,g=e*h+n*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(o*n-s*r)*x,t[3]=p*x,t[4]=(u*e-s*l)*x,t[5]=(s*i-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(r*e-n*i)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,i,r,o){const l=Math.cos(i),c=Math.sin(i);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(vr.makeScale(t,e)),this}rotate(t){return this.premultiply(vr.makeRotation(-t)),this}translate(t,e){return this.premultiply(vr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const vr=new jt;function Vh(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function $a(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function hd(){const a=$a("canvas");return a.style.display="block",a}const jl={};function js(a){a in jl||(jl[a]=!0,console.warn(a))}function ud(a,t,e){return new Promise(function(n,s){function i(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:s();break;case a.TIMEOUT_EXPIRED:setTimeout(i,e);break;default:n()}}setTimeout(i,e)})}const $l=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jl=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dd(){const a={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(s,i,r){return this.enabled===!1||i===r||!i||!r||(this.spaces[i].transfer===ve&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[i].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[i].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ve&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b))),s},workingToColorSpace:function(s,i){return this.convert(s,this.workingColorSpace,i)},colorSpaceToWorking:function(s,i){return this.convert(s,i,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?Za:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,i=this.workingColorSpace){return s.fromArray(this.spaces[i].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,i,r){return s.copy(this.spaces[i].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,i){return js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(s,i)},toWorkingColorSpace:function(s,i){return js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(s,i)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[Ms]:{primaries:t,whitePoint:n,transfer:Za,toXYZ:$l,fromXYZ:Jl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:$l,fromXYZ:Jl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),a}const ce=dd();function ai(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function ps(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let Yi;class fd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Yi===void 0&&(Yi=$a("canvas")),Yi.width=t.width,Yi.height=t.height;const s=Yi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Yi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=$a("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),i=s.data;for(let r=0;r<i.length;r++)i[r]=ai(i[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let pd=0;class vl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let i;if(Array.isArray(s)){i=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?i.push(Mr(s[r].image)):i.push(Mr(s[r]))}else i=Mr(s);n.url=i}return e||(t.images[this.uuid]=n),n}}function Mr(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?fd.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let md=0;const yr=new E;class an extends bs{constructor(t=an.DEFAULT_IMAGE,e=an.DEFAULT_MAPPING,n=zi,s=zi,i=Gn,r=Fi,o=Fn,l=Yn,c=an.DEFAULT_ANISOTROPY,u=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=xi(),this.name="",this.source=new vl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=i,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yr).x}get height(){return this.source.getSize(yr).y}get depth(){return this.source.getSize(yr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case go:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case go:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Uh;an.DEFAULT_ANISOTROPY=1;class Se{constructor(t=0,e=0,n=0,s=1){Se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,i=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*i,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*i,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*i,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*i,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,i;const l=t.elements,c=l[0],u=l[4],h=l[8],p=l[1],d=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(u-p)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,M=(d+1)/2,T=(f+1)/2,A=(u+p)/4,R=(h+x)/4,C=(g+m)/4;return v>M&&v>T?v<.01?(n=0,s=.707106781,i=.707106781):(n=Math.sqrt(v),s=A/n,i=R/n):M>T?M<.01?(n=.707106781,s=0,i=.707106781):(s=Math.sqrt(M),n=A/s,i=C/s):T<.01?(n=.707106781,s=.707106781,i=0):(i=Math.sqrt(T),n=R/i,s=C/i),this.set(n,s,i,e),this}let _=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(p-u)*(p-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-x)/_,this.z=(p-u)/_,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gd extends bs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);const s={width:t,height:e,depth:n.depth},i=new an(s);this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=i.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,i=this.textures.length;s<i;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new vl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cn extends gd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Wh extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class xd extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hi{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const i=n.getAttribute("position");if(e===!0&&i!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=i.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Dn):Dn.fromBufferAttribute(i,r),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ra.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)),ra.applyMatrix4(t.matrixWorld),this.union(ra)}const s=t.children;for(let i=0,r=s.length;i<r;i++)this.expandByObject(s[i],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cs),oa.subVectors(this.max,Cs),qi.subVectors(t.a,Cs),Ki.subVectors(t.b,Cs),Zi.subVectors(t.c,Cs),ci.subVectors(Ki,qi),hi.subVectors(Zi,Ki),wi.subVectors(qi,Zi);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-wi.z,wi.y,ci.z,0,-ci.x,hi.z,0,-hi.x,wi.z,0,-wi.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-wi.y,wi.x,0];return!Sr(e,qi,Ki,Zi,oa)||(e=[1,0,0,0,1,0,0,0,1],!Sr(e,qi,Ki,Zi,oa))?!1:(la.crossVectors(ci,hi),e=[la.x,la.y,la.z],Sr(e,qi,Ki,Zi,oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Kn=[new E,new E,new E,new E,new E,new E,new E,new E],Dn=new E,ra=new Hi,qi=new E,Ki=new E,Zi=new E,ci=new E,hi=new E,wi=new E,Cs=new E,oa=new E,la=new E,bi=new E;function Sr(a,t,e,n,s){for(let i=0,r=a.length-3;i<=r;i+=3){bi.fromArray(a,i);const o=s.x*Math.abs(bi.x)+s.y*Math.abs(bi.y)+s.z*Math.abs(bi.z),l=t.dot(bi),c=e.dot(bi),u=n.dot(bi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const _d=new Hi,Ls=new E,wr=new E;class Vi{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):_d.setFromPoints(t).getCenter(n);let s=0;for(let i=0,r=t.length;i<r;i++)s=Math.max(s,n.distanceToSquared(t[i]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ls.subVectors(t,this.center);const e=Ls.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ls,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ls.copy(t.center).add(wr)),this.expandByPoint(Ls.copy(t.center).sub(wr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Zn=new E,br=new E,ca=new E,ui=new E,Tr=new E,ha=new E,Er=new E;class cr{constructor(t=new E,e=new E(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){br.copy(t).add(e).multiplyScalar(.5),ca.copy(e).sub(t).normalize(),ui.copy(this.origin).sub(br);const i=t.distanceTo(e)*.5,r=-this.direction.dot(ca),o=ui.dot(this.direction),l=-ui.dot(ca),c=ui.lengthSq(),u=Math.abs(1-r*r);let h,p,d,g;if(u>0)if(h=r*l-o,p=r*o-l,g=i*u,h>=0)if(p>=-g)if(p<=g){const x=1/u;h*=x,p*=x,d=h*(h+r*p+2*o)+p*(r*h+p+2*l)+c}else p=i,h=Math.max(0,-(r*p+o)),d=-h*h+p*(p+2*l)+c;else p=-i,h=Math.max(0,-(r*p+o)),d=-h*h+p*(p+2*l)+c;else p<=-g?(h=Math.max(0,-(-r*i+o)),p=h>0?-i:Math.min(Math.max(-i,-l),i),d=-h*h+p*(p+2*l)+c):p<=g?(h=0,p=Math.min(Math.max(-i,-l),i),d=p*(p+2*l)+c):(h=Math.max(0,-(r*i+o)),p=h>0?i:Math.min(Math.max(-i,-l),i),d=-h*h+p*(p+2*l)+c);else p=r>0?-i:i,h=Math.max(0,-(r*p+o)),d=-h*h+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(br).addScaledVector(ca,p),d}intersectSphere(t,e){Zn.subVectors(t.center,this.origin);const n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,i=t.radius*t.radius;if(s>i)return null;const r=Math.sqrt(i-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,i,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),u>=0?(i=(t.min.y-p.y)*u,r=(t.max.y-p.y)*u):(i=(t.max.y-p.y)*u,r=(t.min.y-p.y)*u),n>r||i>s||((i>n||isNaN(n))&&(n=i),(r<s||isNaN(s))&&(s=r),h>=0?(o=(t.min.z-p.z)*h,l=(t.max.z-p.z)*h):(o=(t.max.z-p.z)*h,l=(t.min.z-p.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,n,s,i){Tr.subVectors(e,t),ha.subVectors(n,t),Er.crossVectors(Tr,ha);let r=this.direction.dot(Er),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;ui.subVectors(this.origin,t);const l=o*this.direction.dot(ha.crossVectors(ui,ha));if(l<0)return null;const c=o*this.direction.dot(Tr.cross(ui));if(c<0||l+c>r)return null;const u=-o*ui.dot(Er);return u<0?null:this.at(u/r,i)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,n,s,i,r,o,l,c,u,h,p,d,g,x,m){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,i,r,o,l,c,u,h,p,d,g,x,m)}set(t,e,n,s,i,r,o,l,c,u,h,p,d,g,x,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=i,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=p,f[3]=d,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ji.setFromMatrixColumn(t,0).length(),i=1/ji.setFromMatrixColumn(t,1).length(),r=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*i,e[5]=n[5]*i,e[6]=n[6]*i,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,i=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(i),h=Math.sin(i);if(t.order==="XYZ"){const p=r*u,d=r*h,g=o*u,x=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=p-x*c,e[9]=-o*l,e[2]=x-p*c,e[6]=g+d*c,e[10]=r*l}else if(t.order==="YXZ"){const p=l*u,d=l*h,g=c*u,x=c*h;e[0]=p+x*o,e[4]=g*o-d,e[8]=r*c,e[1]=r*h,e[5]=r*u,e[9]=-o,e[2]=d*o-g,e[6]=x+p*o,e[10]=r*l}else if(t.order==="ZXY"){const p=l*u,d=l*h,g=c*u,x=c*h;e[0]=p-x*o,e[4]=-r*h,e[8]=g+d*o,e[1]=d+g*o,e[5]=r*u,e[9]=x-p*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const p=r*u,d=r*h,g=o*u,x=o*h;e[0]=l*u,e[4]=g*c-d,e[8]=p*c+x,e[1]=l*h,e[5]=x*c+p,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const p=r*l,d=r*c,g=o*l,x=o*c;e[0]=l*u,e[4]=x-p*h,e[8]=g*h+d,e[1]=h,e[5]=r*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+g,e[10]=p-x*h}else if(t.order==="XZY"){const p=r*l,d=r*c,g=o*l,x=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=p*h+x,e[5]=r*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=o*u,e[10]=x*h+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vd,t,Md)}lookAt(t,e,n){const s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),di.crossVectors(n,xn),di.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),di.crossVectors(n,xn)),di.normalize(),ua.crossVectors(xn,di),s[0]=di.x,s[4]=ua.x,s[8]=xn.x,s[1]=di.y,s[5]=ua.y,s[9]=xn.y,s[2]=di.z,s[6]=ua.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,i=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],p=n[9],d=n[13],g=n[2],x=n[6],m=n[10],f=n[14],_=n[3],v=n[7],M=n[11],T=n[15],A=s[0],R=s[4],C=s[8],w=s[12],y=s[1],P=s[5],I=s[9],z=s[13],G=s[2],W=s[6],Z=s[10],J=s[14],Y=s[3],ct=s[7],mt=s[11],Nt=s[15];return i[0]=r*A+o*y+l*G+c*Y,i[4]=r*R+o*P+l*W+c*ct,i[8]=r*C+o*I+l*Z+c*mt,i[12]=r*w+o*z+l*J+c*Nt,i[1]=u*A+h*y+p*G+d*Y,i[5]=u*R+h*P+p*W+d*ct,i[9]=u*C+h*I+p*Z+d*mt,i[13]=u*w+h*z+p*J+d*Nt,i[2]=g*A+x*y+m*G+f*Y,i[6]=g*R+x*P+m*W+f*ct,i[10]=g*C+x*I+m*Z+f*mt,i[14]=g*w+x*z+m*J+f*Nt,i[3]=_*A+v*y+M*G+T*Y,i[7]=_*R+v*P+M*W+T*ct,i[11]=_*C+v*I+M*Z+T*mt,i[15]=_*w+v*z+M*J+T*Nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],i=t[12],r=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],p=t[10],d=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+i*l*h-s*c*h-i*o*p+n*c*p+s*o*d-n*l*d)+x*(+e*l*d-e*c*p+i*r*p-s*r*d+s*c*u-i*l*u)+m*(+e*c*h-e*o*d-i*r*h+n*r*d+i*o*u-n*c*u)+f*(-s*o*u-e*l*h+e*o*p+s*r*h-n*r*p+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],i=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],p=t[10],d=t[11],g=t[12],x=t[13],m=t[14],f=t[15],_=h*m*c-x*p*c+x*l*d-o*m*d-h*l*f+o*p*f,v=g*p*c-u*m*c-g*l*d+r*m*d+u*l*f-r*p*f,M=u*x*c-g*h*c+g*o*d-r*x*d-u*o*f+r*h*f,T=g*h*l-u*x*l-g*o*p+r*x*p+u*o*m-r*h*m,A=e*_+n*v+s*M+i*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=_*R,t[1]=(x*p*i-h*m*i-x*s*d+n*m*d+h*s*f-n*p*f)*R,t[2]=(o*m*i-x*l*i+x*s*c-n*m*c-o*s*f+n*l*f)*R,t[3]=(h*l*i-o*p*i-h*s*c+n*p*c+o*s*d-n*l*d)*R,t[4]=v*R,t[5]=(u*m*i-g*p*i+g*s*d-e*m*d-u*s*f+e*p*f)*R,t[6]=(g*l*i-r*m*i-g*s*c+e*m*c+r*s*f-e*l*f)*R,t[7]=(r*p*i-u*l*i+u*s*c-e*p*c-r*s*d+e*l*d)*R,t[8]=M*R,t[9]=(g*h*i-u*x*i-g*n*d+e*x*d+u*n*f-e*h*f)*R,t[10]=(r*x*i-g*o*i+g*n*c-e*x*c-r*n*f+e*o*f)*R,t[11]=(u*o*i-r*h*i-u*n*c+e*h*c+r*n*d-e*o*d)*R,t[12]=T*R,t[13]=(u*x*s-g*h*s+g*n*p-e*x*p-u*n*m+e*h*m)*R,t[14]=(g*o*s-r*x*s-g*n*l+e*x*l+r*n*m-e*o*m)*R,t[15]=(r*h*s-u*o*s+u*n*l-e*h*l-r*n*p+e*o*p)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,i=t.z;return e[0]*=n,e[4]*=s,e[8]*=i,e[1]*=n,e[5]*=s,e[9]*=i,e[2]*=n,e[6]*=s,e[10]*=i,e[3]*=n,e[7]*=s,e[11]*=i,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),i=1-n,r=t.x,o=t.y,l=t.z,c=i*r,u=i*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*r,0,c*l-s*o,u*l+s*r,i*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,i,r){return this.set(1,n,i,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,i=e._x,r=e._y,o=e._z,l=e._w,c=i+i,u=r+r,h=o+o,p=i*c,d=i*u,g=i*h,x=r*u,m=r*h,f=o*h,_=l*c,v=l*u,M=l*h,T=n.x,A=n.y,R=n.z;return s[0]=(1-(x+f))*T,s[1]=(d+M)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(d-M)*A,s[5]=(1-(p+f))*A,s[6]=(m+_)*A,s[7]=0,s[8]=(g+v)*R,s[9]=(m-_)*R,s[10]=(1-(p+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let i=ji.set(s[0],s[1],s[2]).length();const r=ji.set(s[4],s[5],s[6]).length(),o=ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(i=-i),t.x=s[12],t.y=s[13],t.z=s[14],In.copy(this);const c=1/i,u=1/r,h=1/o;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=u,In.elements[5]*=u,In.elements[6]*=u,In.elements[8]*=h,In.elements[9]*=h,In.elements[10]*=h,e.setFromRotationMatrix(In),n.x=i,n.y=r,n.z=o,this}makePerspective(t,e,n,s,i,r,o=Vn,l=!1){const c=this.elements,u=2*i/(e-t),h=2*i/(n-s),p=(e+t)/(e-t),d=(n+s)/(n-s);let g,x;if(l)g=i/(r-i),x=r*i/(r-i);else if(o===Vn)g=-(r+i)/(r-i),x=-2*r*i/(r-i);else if(o===ja)g=-r/(r-i),x=-r*i/(r-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,i,r,o=Vn,l=!1){const c=this.elements,u=2/(e-t),h=2/(n-s),p=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,x;if(l)g=1/(r-i),x=r/(r-i);else if(o===Vn)g=-2/(r-i),x=-(r+i)/(r-i);else if(o===ja)g=-1/(r-i),x=-i/(r-i);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ji=new E,In=new me,vd=new E(0,0,0),Md=new E(1,1,1),di=new E,ua=new E,xn=new E,Ql=new me,tc=new Ts;class Ln{constructor(t=0,e=0,n=0,s=Ln.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,i=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-r,i)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,i),this._z=0);break;case"ZXY":this._x=Math.asin(se(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,i));break;case"ZYX":this._y=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,i)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,i)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-se(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ql.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ql,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tc.setFromEuler(this),this.setFromQuaternion(tc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ln.DEFAULT_ORDER="XYZ";class Ml{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let yd=0;const ec=new E,$i=new Ts,jn=new me,da=new E,Ps=new E,Sd=new E,wd=new Ts,nc=new E(1,0,0),ic=new E(0,1,0),sc=new E(0,0,1),ac={type:"added"},bd={type:"removed"},Ji={type:"childadded",child:null},Ar={type:"childremoved",child:null};class Be extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Be.DEFAULT_UP.clone();const t=new E,e=new Ln,n=new Ts,s=new E(1,1,1);function i(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(i),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new jt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ml,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.multiply($i),this}rotateOnWorldAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.premultiply($i),this}rotateX(t){return this.rotateOnAxis(nc,t)}rotateY(t){return this.rotateOnAxis(ic,t)}rotateZ(t){return this.rotateOnAxis(sc,t)}translateOnAxis(t,e){return ec.copy(t).applyQuaternion(this.quaternion),this.position.add(ec.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nc,t)}translateY(t){return this.translateOnAxis(ic,t)}translateZ(t){return this.translateOnAxis(sc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?da.copy(t):da.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Ps,da,this.up):jn.lookAt(da,Ps,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(jn),this.quaternion.premultiply($i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ac),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bd),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ac),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let i=0,r=s.length;i<r;i++)s[i].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,t,Sd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let i=0,r=s.length;i<r;i++)s[i].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function i(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=i(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];i(t.shapes,h)}else i(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(i(t.materials,this.material[l]));s.material=o}else s.material=i(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(i(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),h=r(t.shapes),p=r(t.skeletons),d=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Be.DEFAULT_UP=new E(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Un=new E,$n=new E,Rr=new E,Jn=new E,Qi=new E,ts=new E,rc=new E,Cr=new E,Lr=new E,Pr=new E,Dr=new Se,Ir=new Se,Ur=new Se;class An{constructor(t=new E,e=new E,n=new E){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Un.subVectors(t,e),s.cross(Un);const i=s.lengthSq();return i>0?s.multiplyScalar(1/Math.sqrt(i)):s.set(0,0,0)}static getBarycoord(t,e,n,s,i){Un.subVectors(s,e),$n.subVectors(n,e),Rr.subVectors(t,e);const r=Un.dot(Un),o=Un.dot($n),l=Un.dot(Rr),c=$n.dot($n),u=$n.dot(Rr),h=r*c-o*o;if(h===0)return i.set(0,0,0),null;const p=1/h,d=(c*l-o*u)*p,g=(r*u-o*l)*p;return i.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,s,i,r,o,l){return this.getBarycoord(t,e,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(i,Jn.x),l.addScaledVector(r,Jn.y),l.addScaledVector(o,Jn.z),l)}static getInterpolatedAttribute(t,e,n,s,i,r){return Dr.setScalar(0),Ir.setScalar(0),Ur.setScalar(0),Dr.fromBufferAttribute(t,e),Ir.fromBufferAttribute(t,n),Ur.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Dr,i.x),r.addScaledVector(Ir,i.y),r.addScaledVector(Ur,i.z),r}static isFrontFacing(t,e,n,s){return Un.subVectors(n,e),$n.subVectors(t,e),Un.cross($n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Un.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return An.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return An.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,i){return An.getInterpolation(t,this.a,this.b,this.c,e,n,s,i)}containsPoint(t){return An.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return An.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,i=this.c;let r,o;Qi.subVectors(s,n),ts.subVectors(i,n),Cr.subVectors(t,n);const l=Qi.dot(Cr),c=ts.dot(Cr);if(l<=0&&c<=0)return e.copy(n);Lr.subVectors(t,s);const u=Qi.dot(Lr),h=ts.dot(Lr);if(u>=0&&h<=u)return e.copy(s);const p=l*h-u*c;if(p<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(n).addScaledVector(Qi,r);Pr.subVectors(t,i);const d=Qi.dot(Pr),g=ts.dot(Pr);if(g>=0&&d<=g)return e.copy(i);const x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ts,o);const m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return rc.subVectors(i,s),o=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector(rc,o);const f=1/(m+x+p);return r=x*f,o=p*f,e.copy(n).addScaledVector(Qi,r).addScaledVector(ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},fa={h:0,s:0,l:0};function Nr(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class K{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=cd(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const i=n<=.5?n*(1+e):n+e-n*e,r=2*n-i;this.r=Nr(r,i,t+1/3),this.g=Nr(r,i,t),this.b=Nr(r,i,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function n(i){i!==void 0&&parseFloat(i)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let i;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,e);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,e);break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const i=s[1],r=i.length;if(r===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(i,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){const n=Xh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return ce.workingToColorSpace(tn.copy(this),t),Math.round(se(tn.r*255,0,255))*65536+Math.round(se(tn.g*255,0,255))*256+Math.round(se(tn.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(tn.copy(this),e);const n=tn.r,s=tn.g,i=tn.b,r=Math.max(n,s,i),o=Math.min(n,s,i);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=u<=.5?h/(r+o):h/(2-r-o),r){case n:l=(s-i)/h+(s<i?6:0);break;case s:l=(i-n)/h+2;break;case i:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=nn){ce.workingToColorSpace(tn.copy(this),t);const e=tn.r,n=tn.g,s=tn.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(fa);const n=xr(fi.h,fa.h,e),s=xr(fi.s,fa.s,e),i=xr(fi.l,fa.l,e);return this.setHSL(n,s,i),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,i=t.elements;return this.r=i[0]*e+i[3]*n+i[6]*s,this.g=i[1]*e+i[4]*n+i[7]*s,this.b=i[2]*e+i[5]*n+i[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new K;K.NAMES=Xh;let Td=0;class li extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=Bi,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=so,this.blendDst=ao,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==_i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==so&&(n.blendSrc=this.blendSrc),this.blendDst!==ao&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(i){const r=[];for(const o in i){const l=i[o];delete l.metadata,r.push(l)}return r}if(e){const i=s(t.textures),r=s(t.images);i.length>0&&(n.textures=i),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let i=0;i!==s;++i)n[i]=e[i].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ri extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new K(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ve=new E,pa=new Pt;let Ed=0;class be{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ed++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yo,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,i=this.itemSize;s<i;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=On(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,i){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array),i=ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=i,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yo&&(t.usage=this.usage),t}}class Yh extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class qh extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class he extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ad=0;const bn=new me,zr=new Be,es=new E,_n=new Hi,Ds=new Hi,Ze=new E;class De extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vh(t)?qh:Yh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const i=new jt().getNormalMatrix(t);n.applyNormalMatrix(i),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return zr.lookAt(t),zr.updateMatrix(),this.applyMatrix4(zr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,i=t.length;s<i;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new he(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const i=t[s];e.setXYZ(s,i.x,i.y,i.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const i=e[n];_n.setFromBufferAttribute(i),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){const n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const o=e[i];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(_n.min,Ds.min),_n.expandByPoint(Ze),Ze.addVectors(_n.max,Ds.max),_n.expandByPoint(Ze)):(_n.expandByPoint(Ds.min),_n.expandByPoint(Ds.max))}_n.getCenter(n);let s=0;for(let i=0,r=t.count;i<r;i++)Ze.fromBufferAttribute(t,i),s=Math.max(s,n.distanceToSquared(Ze));if(e)for(let i=0,r=e.length;i<r;i++){const o=e[i],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ze.fromBufferAttribute(o,c),l&&(es.fromBufferAttribute(t,c),Ze.add(es)),s=Math.max(s,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,i=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new E,l[C]=new E;const c=new E,u=new E,h=new E,p=new Pt,d=new Pt,g=new Pt,x=new E,m=new E;function f(C,w,y){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,y),p.fromBufferAttribute(i,C),d.fromBufferAttribute(i,w),g.fromBufferAttribute(i,y),u.sub(c),h.sub(c),d.sub(p),g.sub(p);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(P),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(P),o[C].add(x),o[w].add(x),o[y].add(x),l[C].add(m),l[w].add(m),l[y].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,w=_.length;C<w;++C){const y=_[C],P=y.start,I=y.count;for(let z=P,G=P+I;z<G;z+=3)f(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const v=new E,M=new E,T=new E,A=new E;function R(C){T.fromBufferAttribute(s,C),A.copy(T);const w=o[C];v.copy(w),v.sub(T.multiplyScalar(T.dot(w))).normalize(),M.crossVectors(A,w);const P=M.dot(l[C])<0?-1:1;r.setXYZW(C,v.x,v.y,v.z,P)}for(let C=0,w=_.length;C<w;++C){const y=_[C],P=y.start,I=y.count;for(let z=P,G=P+I;z<G;z+=3)R(t.getX(z+0)),R(t.getX(z+1)),R(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);const s=new E,i=new E,r=new E,o=new E,l=new E,c=new E,u=new E,h=new E;if(t)for(let p=0,d=t.count;p<d;p+=3){const g=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),i.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),u.subVectors(r,i),h.subVectors(s,i),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),i.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),u.subVectors(r,i),h.subVectors(s,i),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,p=new c.constructor(l.length*u);let d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let f=0;f<u;f++)p[g++]=c[d++]}return new be(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const i=this.morphAttributes;for(const o in i){const l=[],c=i[o];for(let u=0,h=c.length;u<h;u++){const p=c[u],d=t(p,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let i=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,p=c.length;h<p;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,i=!0)}i&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const i=t.morphAttributes;for(const c in i){const u=[],h=i[c];for(let p=0,d=h.length;p<d;p++)u.push(h[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const oc=new me,Ti=new cr,ma=new Vi,lc=new E,ga=new E,xa=new E,_a=new E,Fr=new E,va=new E,cc=new E,Ma=new E;class oe extends Be{constructor(t=new De,e=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=s.length;i<r;i++){const o=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,i=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(i&&o){va.set(0,0,0);for(let l=0,c=i.length;l<c;l++){const u=o[l],h=i[l];u!==0&&(Fr.fromBufferAttribute(h,t),r?va.addScaledVector(Fr,u):va.addScaledVector(Fr.sub(e),u))}e.add(va)}return e}raycast(t,e){const n=this.geometry,s=this.material,i=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(i),Ti.copy(t.ray).recast(t.near),!(ma.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(ma,lc)===null||Ti.origin.distanceToSquared(lc)>(t.far-t.near)**2))&&(oc.copy(i).invert(),Ti.copy(t.ray).applyMatrix4(oc),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,n){let s;const i=this.geometry,r=this.material,o=i.index,l=i.attributes.position,c=i.attributes.uv,u=i.attributes.uv1,h=i.attributes.normal,p=i.groups,d=i.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,x=p.length;g<x;g++){const m=p[g],f=r[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,T=v;M<T;M+=3){const A=o.getX(M),R=o.getX(M+1),C=o.getX(M+2);s=ya(this,f,t,n,c,u,h,A,R,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,f=x;m<f;m+=3){const _=o.getX(m),v=o.getX(m+1),M=o.getX(m+2);s=ya(this,r,t,n,c,u,h,_,v,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=p.length;g<x;g++){const m=p[g],f=r[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,T=v;M<T;M+=3){const A=M,R=M+1,C=M+2;s=ya(this,f,t,n,c,u,h,A,R,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,f=x;m<f;m+=3){const _=m,v=m+1,M=m+2;s=ya(this,r,t,n,c,u,h,_,v,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Rd(a,t,e,n,s,i,r,o){let l;if(t.side===un?l=n.intersectTriangle(r,i,s,!0,o):l=n.intersectTriangle(s,i,r,t.side===_i,o),l===null)return null;Ma.copy(o),Ma.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo(Ma);return c<e.near||c>e.far?null:{distance:c,point:Ma.clone(),object:a}}function ya(a,t,e,n,s,i,r,o,l,c){a.getVertexPosition(o,ga),a.getVertexPosition(l,xa),a.getVertexPosition(c,_a);const u=Rd(a,t,e,n,ga,xa,_a,cc);if(u){const h=new E;An.getBarycoord(cc,ga,xa,_a,h),s&&(u.uv=An.getInterpolatedAttribute(s,o,l,c,h,new Pt)),i&&(u.uv1=An.getInterpolatedAttribute(i,o,l,c,h,new Pt)),r&&(u.normal=An.getInterpolatedAttribute(r,o,l,c,h,new E),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new E,materialIndex:0};An.getNormal(ga,xa,_a,p.normal),u.face=p,u.barycoord=h}return u}class Rn extends De{constructor(t=1,e=1,n=1,s=1,i=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:i,depthSegments:r};const o=this;s=Math.floor(s),i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],h=[];let p=0,d=0;g("z","y","x",-1,-1,n,e,t,r,i,0),g("z","y","x",1,-1,n,e,-t,r,i,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,i,4),g("x","y","z",-1,-1,t,e,-n,s,i,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(h,2));function g(x,m,f,_,v,M,T,A,R,C,w){const y=M/R,P=T/C,I=M/2,z=T/2,G=A/2,W=R+1,Z=C+1;let J=0,Y=0;const ct=new E;for(let mt=0;mt<Z;mt++){const Nt=mt*P-z;for(let ne=0;ne<W;ne++){const Te=ne*y-I;ct[x]=Te*_,ct[m]=Nt*v,ct[f]=G,c.push(ct.x,ct.y,ct.z),ct[x]=0,ct[m]=0,ct[f]=A>0?1:-1,u.push(ct.x,ct.y,ct.z),h.push(ne/R),h.push(1-mt/C),J+=1}}for(let mt=0;mt<C;mt++)for(let Nt=0;Nt<R;Nt++){const ne=p+Nt+W*mt,Te=p+Nt+W*(mt+1),Ce=p+(Nt+1)+W*(mt+1),ge=p+(Nt+1)+W*mt;l.push(ne,Te,ge),l.push(Te,Ce,ge),Y+=6}o.addGroup(d,Y,w),d+=Y,p+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ys(a){const t={};for(const e in a){t[e]={};for(const n in a[e]){const s=a[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ln(a){const t={};for(let e=0;e<a.length;e++){const n=ys(a[e]);for(const s in n)t[s]=n[s]}return t}function Cd(a){const t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function Kh(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const $s={clone:ys,merge:ln};var Ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ne extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ld,this.fragmentShader=Pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=Cd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Zh extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const pi=new E,hc=new Pt,uc=new Pt;class yn extends Zh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,hc,uc),e.subVectors(uc,hc)}setViewOffset(t,e,n,s,i,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(gr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,i=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;i+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(i+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ns=-90,is=1;class Dd extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yn(ns,is,t,e);s.layers=this.layers,this.add(s);const i=new yn(ns,is,t,e);i.layers=this.layers,this.add(i);const r=new yn(ns,is,t,e);r.layers=this.layers,this.add(r);const o=new yn(ns,is,t,e);o.layers=this.layers,this.add(o);const l=new yn(ns,is,t,e);l.layers=this.layers,this.add(l);const c=new yn(ns,is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,i,r,o,l]=e;for(const c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ja)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[i,r,o,l,c,u]=this.children,h=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,i),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,p,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class jh extends an{constructor(t=[],e=_s,n,s,i,r,o,l,c,u){super(t,e,n,s,i,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Id extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),i=new Ne({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:si});i.uniforms.tEquirect.value=e;const r=new oe(s,i),o=e.minFilter;return e.minFilter===Fi&&(e.minFilter=Gn),new Dd(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const i=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(i)}}class Qt extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ud={type:"move"};class kr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,i=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(i=e.getPose(t.gripSpace,n),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&i!==null&&(s=i),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ud)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=i!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class yl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new K(t),this.density=e}clone(){return new yl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Nd extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class zd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Yo,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,i=this.stride;s<i;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const on=new E;class Ja{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=On(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=On(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=On(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=On(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=On(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array),i=ye(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=i,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)e.push(this.data.array[s+i])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ja(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)e.push(this.data.array[s+i])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ko extends li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new K(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ss;const Is=new E,as=new E,rs=new E,os=new Pt,Us=new Pt,$h=new me,Sa=new E,Ns=new E,wa=new E,dc=new Pt,Br=new Pt,fc=new Pt;class pc extends Be{constructor(t=new Ko){if(super(),this.isSprite=!0,this.type="Sprite",ss===void 0){ss=new De;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zd(e,5);ss.setIndex([0,1,2,0,2,3]),ss.setAttribute("position",new Ja(n,3,0,!1)),ss.setAttribute("uv",new Ja(n,2,3,!1))}this.geometry=ss,this.material=t,this.center=new Pt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),as.setFromMatrixScale(this.matrixWorld),$h.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&as.multiplyScalar(-rs.z);const n=this.material.rotation;let s,i;n!==0&&(i=Math.cos(n),s=Math.sin(n));const r=this.center;ba(Sa.set(-.5,-.5,0),rs,r,as,s,i),ba(Ns.set(.5,-.5,0),rs,r,as,s,i),ba(wa.set(.5,.5,0),rs,r,as,s,i),dc.set(0,0),Br.set(1,0),fc.set(1,1);let o=t.ray.intersectTriangle(Sa,Ns,wa,!1,Is);if(o===null&&(ba(Ns.set(-.5,.5,0),rs,r,as,s,i),Br.set(0,1),o=t.ray.intersectTriangle(Sa,wa,Ns,!1,Is),o===null))return;const l=t.ray.origin.distanceTo(Is);l<t.near||l>t.far||e.push({distance:l,point:Is.clone(),uv:An.getInterpolation(Is,Sa,Ns,wa,dc,Br,fc,new Pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ba(a,t,e,n,s,i){os.subVectors(a,e).addScalar(.5).multiply(n),s!==void 0?(Us.x=i*os.x-s*os.y,Us.y=s*os.x+i*os.y):Us.copy(os),a.copy(t),a.x+=Us.x,a.y+=Us.y,a.applyMatrix4($h)}class Fd extends an{constructor(t=null,e=1,n=1,s,i,r,o,l,c=dn,u=dn,h,p){super(null,r,o,l,c,u,s,i,h,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mc extends be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ls=new me,gc=new me,Ta=[],xc=new Hi,kd=new me,zs=new oe,Fs=new Vi;class Zo extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),xc.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(xc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Fs.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Fs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,i=n.length+1,r=t*i+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fs.copy(this.boundingSphere),Fs.applyMatrix4(n),t.ray.intersectsSphere(Fs)!==!1))for(let i=0;i<s;i++){this.getMatrixAt(i,ls),gc.multiplyMatrices(n,ls),zs.matrixWorld=gc,zs.raycast(t,Ta);for(let r=0,o=Ta.length;r<o;r++){const l=Ta[r];l.instanceId=i,l.object=this,e.push(l)}Ta.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fd(new Float32Array(s*this.count),s,this.count,pl,Hn));const i=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*t;i[l]=o,i.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Or=new E,Bd=new E,Od=new jt;class Li{constructor(t=new E(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Or.subVectors(n,e).cross(Bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Or),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const i=-(t.start.dot(this.normal)+this.constant)/s;return i<0||i>1?null:e.copy(t.start).addScaledVector(n,i)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Od.getNormalMatrix(t),s=this.coplanarPoint(Or).applyMatrix4(t),i=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(i),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ei=new Vi,Gd=new Pt(.5,.5),Ea=new E;class Sl{constructor(t=new Li,e=new Li,n=new Li,s=new Li,i=new Li,r=new Li){this.planes=[t,e,n,s,i,r]}set(t,e,n,s,i,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(i),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){const s=this.planes,i=t.elements,r=i[0],o=i[1],l=i[2],c=i[3],u=i[4],h=i[5],p=i[6],d=i[7],g=i[8],x=i[9],m=i[10],f=i[11],_=i[12],v=i[13],M=i[14],T=i[15];if(s[0].setComponents(c-r,d-u,f-g,T-_).normalize(),s[1].setComponents(c+r,d+u,f+g,T+_).normalize(),s[2].setComponents(c+o,d+h,f+x,T+v).normalize(),s[3].setComponents(c-o,d-h,f-x,T-v).normalize(),n)s[4].setComponents(l,p,m,M).normalize(),s[5].setComponents(c-l,d-p,f-m,T-M).normalize();else if(s[4].setComponents(c-l,d-p,f-m,T-M).normalize(),e===Vn)s[5].setComponents(c+l,d+p,f+m,T+M).normalize();else if(e===ja)s[5].setComponents(l,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){Ei.center.set(0,0,0);const e=Gd.distanceTo(t.center);return Ei.radius=.7071067811865476+e,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let i=0;i<6;i++)if(e[i].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ea.x=s.normal.x>0?t.max.x:t.min.x,Ea.y=s.normal.y>0?t.max.y:t.min.y,Ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Jh extends li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new K(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Qa=new E,tr=new E,_c=new me,ks=new cr,Aa=new Vi,Gr=new E,vc=new E;class Hd extends Be{constructor(t=new De,e=new Jh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,i=e.count;s<i;s++)Qa.fromBufferAttribute(e,s-1),tr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Qa.distanceTo(tr);t.setAttribute("lineDistance",new he(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,i=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=i,t.ray.intersectsSphere(Aa)===!1)return;_c.copy(s).invert(),ks.copy(t.ray).applyMatrix4(_c);const o=i/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){const d=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let x=d,m=g-1;x<m;x+=c){const f=u.getX(x),_=u.getX(x+1),v=Ra(this,t,ks,l,f,_,x);v&&e.push(v)}if(this.isLineLoop){const x=u.getX(g-1),m=u.getX(d),f=Ra(this,t,ks,l,x,m,g-1);f&&e.push(f)}}else{const d=Math.max(0,r.start),g=Math.min(p.count,r.start+r.count);for(let x=d,m=g-1;x<m;x+=c){const f=Ra(this,t,ks,l,x,x+1,x);f&&e.push(f)}if(this.isLineLoop){const x=Ra(this,t,ks,l,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=s.length;i<r;i++){const o=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}}function Ra(a,t,e,n,s,i,r){const o=a.geometry.attributes.position;if(Qa.fromBufferAttribute(o,s),tr.fromBufferAttribute(o,i),e.distanceSqToSegment(Qa,tr,Gr,vc)>n)return;Gr.applyMatrix4(a.matrixWorld);const c=t.ray.origin.distanceTo(Gr);if(!(c<t.near||c>t.far))return{distance:c,point:vc.clone().applyMatrix4(a.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:a}}const Mc=new E,yc=new E;class Vd extends Hd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,i=e.count;s<i;s+=2)Mc.fromBufferAttribute(e,s),yc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Mc.distanceTo(yc);t.setAttribute("lineDistance",new he(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class jo extends li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new K(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Sc=new me,$o=new cr,Ca=new Vi,La=new E;class Jo extends Be{constructor(t=new De,e=new jo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,i=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=i,t.ray.intersectsSphere(Ca)===!1)return;Sc.copy(s).invert(),$o.copy(t.ray).applyMatrix4(Sc);const o=i/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const p=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let g=p,x=d;g<x;g++){const m=c.getX(g);La.fromBufferAttribute(h,m),wc(La,m,l,s,t,e,this)}}else{const p=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let g=p,x=d;g<x;g++)La.fromBufferAttribute(h,g),wc(La,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=s.length;i<r;i++){const o=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}}function wc(a,t,e,n,s,i,r){const o=$o.distanceSqToPoint(a);if(o<e){const l=new E;$o.closestPointToPoint(a,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;i.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class er extends an{constructor(t,e,n,s,i,r,o,l,c){super(t,e,n,s,i,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qh extends an{constructor(t,e,n=Gi,s,i,r,o=dn,l=dn,c,u=Ks,h=1){if(u!==Ks&&u!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:h};super(p,s,i,r,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class tu extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class wl extends De{constructor(t=1,e=1,n=1,s=32,i=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),i=Math.floor(i);const u=[],h=[],p=[],d=[];let g=0;const x=[],m=n/2;let f=0;_(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new he(h,3)),this.setAttribute("normal",new he(p,3)),this.setAttribute("uv",new he(d,2));function _(){const M=new E,T=new E;let A=0;const R=(e-t)/n;for(let C=0;C<=i;C++){const w=[],y=C/i,P=y*(e-t)+t;for(let I=0;I<=s;I++){const z=I/s,G=z*l+o,W=Math.sin(G),Z=Math.cos(G);T.x=P*W,T.y=-y*n+m,T.z=P*Z,h.push(T.x,T.y,T.z),M.set(W,R,Z).normalize(),p.push(M.x,M.y,M.z),d.push(z,1-y),w.push(g++)}x.push(w)}for(let C=0;C<s;C++)for(let w=0;w<i;w++){const y=x[w][C],P=x[w+1][C],I=x[w+1][C+1],z=x[w][C+1];(t>0||w!==0)&&(u.push(y,P,z),A+=3),(e>0||w!==i-1)&&(u.push(P,I,z),A+=3)}c.addGroup(f,A,0),f+=A}function v(M){const T=g,A=new Pt,R=new E;let C=0;const w=M===!0?t:e,y=M===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,m*y,0),p.push(0,y,0),d.push(.5,.5),g++;const P=g;for(let I=0;I<=s;I++){const G=I/s*l+o,W=Math.cos(G),Z=Math.sin(G);R.x=w*Z,R.y=m*y,R.z=w*W,h.push(R.x,R.y,R.z),p.push(0,y,0),A.x=W*.5+.5,A.y=Z*.5*y+.5,d.push(A.x,A.y),g++}for(let I=0;I<s;I++){const z=T+I,G=P+I;M===!0?u.push(G,G+1,z):u.push(G+1,G,z),C+=3}c.addGroup(f,C,M===!0?1:2),f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wl(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wd{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),i=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),i+=n.distanceTo(s),e.push(i),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const i=n.length;let r;e?r=e:r=t*n[i-1];let o=0,l=i-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(i-1);const u=n[s],p=n[s+1]-u,d=(r-u)/p;return(s+d)/(i-1)}getTangent(t,e){let s=t-1e-4,i=t+1e-4;s<0&&(s=0),i>1&&(i=1);const r=this.getPoint(s),o=this.getPoint(i),l=e||(r.isVector2?new Pt:new E);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new E,s=[],i=[],r=[],o=new E,l=new me;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new E)}i[0]=new E,r[0]=new E;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),i[0].crossVectors(s[0],o),r[0].crossVectors(s[0],i[0]);for(let d=1;d<=t;d++){if(i[d]=i[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(se(s[d-1].dot(s[d]),-1,1));i[d].applyMatrix4(l.makeRotationAxis(o,g))}r[d].crossVectors(s[d],i[d])}if(e===!0){let d=Math.acos(se(i[0].dot(i[t]),-1,1));d/=t,s[0].dot(o.crossVectors(i[0],i[t]))>0&&(d=-d);for(let g=1;g<=t;g++)i[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),r[g].crossVectors(s[g],i[g])}return{tangents:s,normals:i,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function bl(){let a=0,t=0,e=0,n=0;function s(i,r,o,l){a=i,t=o,e=-3*i+3*r-2*o-l,n=2*i-2*r+o+l}return{initCatmullRom:function(i,r,o,l,c){s(r,o,c*(o-i),c*(l-r))},initNonuniformCatmullRom:function(i,r,o,l,c,u,h){let p=(r-i)/c-(o-i)/(c+u)+(o-r)/u,d=(o-r)/u-(l-r)/(u+h)+(l-o)/h;p*=u,d*=u,s(r,o,p,d)},calc:function(i){const r=i*i,o=r*i;return a+t*i+e*r+n*o}}}const Pa=new E,Hr=new bl,Vr=new bl,Wr=new bl;class Xd extends Wd{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new E){const n=e,s=this.points,i=s.length,r=(i-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:l===0&&o===i-1&&(o=i-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%i]:(Pa.subVectors(s[0],s[1]).add(s[0]),c=Pa);const h=s[o%i],p=s[(o+1)%i];if(this.closed||o+2<i?u=s[(o+2)%i]:(Pa.subVectors(s[i-1],s[i-2]).add(s[i-1]),u=Pa),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Hr.initNonuniformCatmullRom(c.x,h.x,p.x,u.x,g,x,m),Vr.initNonuniformCatmullRom(c.y,h.y,p.y,u.y,g,x,m),Wr.initNonuniformCatmullRom(c.z,h.z,p.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Hr.initCatmullRom(c.x,h.x,p.x,u.x,this.tension),Vr.initCatmullRom(c.y,h.y,p.y,u.y,this.tension),Wr.initCatmullRom(c.z,h.z,p.z,u.z,this.tension));return n.set(Hr.calc(l),Vr.calc(l),Wr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new E().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class vi extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const i=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,p=e/l,d=[],g=[],x=[],m=[];for(let f=0;f<u;f++){const _=f*p-r;for(let v=0;v<c;v++){const M=v*h-i;g.push(M,-_,0),x.push(0,0,1),m.push(v/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<o;_++){const v=_+c*f,M=_+c*(f+1),T=_+1+c*(f+1),A=_+1+c*f;d.push(v,M,A),d.push(M,T,A)}this.setIndex(d),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Js extends De{constructor(t=.5,e=1,n=32,s=1,i=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:i,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let h=t;const p=(e-t)/s,d=new E,g=new Pt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const f=i+m/n*r;d.x=h*Math.cos(f),d.y=h*Math.sin(f),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}h+=p}for(let x=0;x<s;x++){const m=x*(n+1);for(let f=0;f<n;f++){const _=f+m,v=_,M=_+n+1,T=_+n+2,A=_+1;o.push(v,M,A),o.push(M,T,A)}}this.setIndex(o),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Js(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Tl extends De{constructor(t=1,e=32,n=16,s=0,i=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:i,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const u=[],h=new E,p=new E,d=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){const _=[],v=f/n;let M=0;f===0&&r===0?M=.5/e:f===n&&l===Math.PI&&(M=-.5/e);for(let T=0;T<=e;T++){const A=T/e;h.x=-t*Math.cos(s+A*i)*Math.sin(r+v*o),h.y=t*Math.cos(r+v*o),h.z=t*Math.sin(s+A*i)*Math.sin(r+v*o),g.push(h.x,h.y,h.z),p.copy(h).normalize(),x.push(p.x,p.y,p.z),m.push(A+M,1-v),_.push(c++)}u.push(_)}for(let f=0;f<n;f++)for(let _=0;_<e;_++){const v=u[f][_+1],M=u[f][_],T=u[f+1][_],A=u[f+1][_+1];(f!==0||r>0)&&d.push(v,M,A),(f!==n-1||l<Math.PI)&&d.push(M,T,A)}this.setIndex(d),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Yd extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class re extends li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new K(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class bc extends li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new K(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qd extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Kd extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class El extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new K(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Zd extends El{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Xr=new me,Tc=new E,Ec=new E;class eu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sl,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Tc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tc),Ec.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ec),e.updateMatrixWorld(),Xr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xr,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ac=new me,Bs=new E,Yr=new E;class jd extends eu{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Pt(4,2),this._viewportCount=6,this._viewports=[new Se(2,1,1,1),new Se(0,1,1,1),new Se(3,1,1,1),new Se(1,1,1,1),new Se(3,0,1,1),new Se(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,i=t.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),Bs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Bs),Yr.copy(n.position),Yr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Yr),n.updateMatrixWorld(),s.makeTranslation(-Bs.x,-Bs.y,-Bs.z),Ac.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ac,n.coordinateSystem,n.reversedDepth)}}class Qo extends El{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Al extends Zh{constructor(t=-1,e=1,n=1,s=-1,i=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=i,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,i,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let i=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=c*this.view.offsetX,r=i+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(i,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class $d extends eu{constructor(){super(new Al(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rc extends El{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new $d}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Jd extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Qd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Cc=new me;class tf{constructor(t,e,n=0,s=1/0){this.ray=new cr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ml,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Cc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cc),this}intersectObject(t,e=!0,n=[]){return tl(t,this,n,e),n.sort(Lc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,i=t.length;s<i;s++)tl(t[s],this,n,e);return n.sort(Lc),n}}function Lc(a,t){return a.distance-t.distance}function tl(a,t,e,n){let s=!0;if(a.layers.test(t.layers)&&a.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const i=a.children;for(let r=0,o=i.length;r<o;r++)tl(i[r],t,e,!0)}}function Pc(a,t,e,n){const s=ef(n);switch(e){case Bh:return a*t;case pl:return a*t/s.components*s.byteLength;case ml:return a*t/s.components*s.byteLength;case Gh:return a*t*2/s.components*s.byteLength;case gl:return a*t*2/s.components*s.byteLength;case Oh:return a*t*3/s.components*s.byteLength;case Fn:return a*t*4/s.components*s.byteLength;case xl:return a*t*4/s.components*s.byteLength;case Ha:case Va:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Wa:case Xa:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case vo:case yo:return Math.max(a,16)*Math.max(t,8)/4;case _o:case Mo:return Math.max(a,8)*Math.max(t,8)/2;case So:case wo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case bo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case To:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case Co:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case Po:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case Do:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case Io:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case No:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case zo:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case Fo:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case ko:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case Bo:case Oo:case Go:return Math.ceil(a/4)*Math.ceil(t/4)*16;case Ho:case Vo:return Math.ceil(a/4)*Math.ceil(t/4)*8;case Wo:case Xo:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ef(a){switch(a){case Yn:case Nh:return{byteLength:1,components:1};case Ys:case zh:case Xn:return{byteLength:2,components:1};case dl:case fl:return{byteLength:2,components:4};case Gi:case ul:case Hn:return{byteLength:4,components:1};case Fh:case kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ll}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ll);function nu(){let a=null,t=!1,e=null,n=null;function s(i,r){e(i,r),n=a.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=a.requestAnimationFrame(s),t=!0)},stop:function(){a.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(i){e=i},setContext:function(i){a=i}}}function nf(a){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,p=a.createBuffer();a.bindBuffer(l,p),a.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=a.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=a.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=a.HALF_FLOAT:d=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=a.SHORT;else if(c instanceof Uint32Array)d=a.UNSIGNED_INT;else if(c instanceof Int32Array)d=a.INT;else if(c instanceof Int8Array)d=a.BYTE;else if(c instanceof Uint8Array)d=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(a.bindBuffer(c,o),h.length===0)a.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<h.length;d++){const g=h[p],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,h[p]=x)}h.length=p+1;for(let d=0,g=h.length;d<g;d++){const x=h[d];a.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function i(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(a.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:i,update:r}}var sf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,af=`#ifdef USE_ALPHAHASH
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
#endif`,rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hf=`#ifdef USE_AOMAP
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
#endif`,uf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,df=`#ifdef USE_BATCHING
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
#endif`,ff=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xf=`#ifdef USE_IRIDESCENCE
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
#endif`,_f=`#ifdef USE_BUMPMAP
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
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Af=`#define PI 3.141592653589793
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
} // validated`,Rf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cf=`vec3 transformedNormal = objectNormal;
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
#endif`,Lf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,If=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Gf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xf=`#ifdef USE_GRADIENTMAP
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
}`,Yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zf=`uniform bool receiveShadow;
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
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,$f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e0=`PhysicalMaterial material;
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
#endif`,n0=`struct PhysicalMaterial {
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
}`,i0=`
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f0=`#if defined( USE_POINTS_UV )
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
#endif`,p0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`#ifdef USE_MORPHTARGETS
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
#endif`,M0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,E0=`#ifdef USE_NORMALMAP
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
#endif`,A0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H0=`float getShadowMask() {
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
}`,V0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ip=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sp=`uniform sampler2D t2D;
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cp=`#include <common>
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
}`,hp=`#if DEPTH_PACKING == 3200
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
}`,up=`#define DISTANCE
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
}`,dp=`#define DISTANCE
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`uniform float scale;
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
}`,gp=`uniform vec3 diffuse;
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
}`,xp=`#include <common>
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
}`,_p=`uniform vec3 diffuse;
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
}`,vp=`#define LAMBERT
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
}`,Mp=`#define LAMBERT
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
}`,yp=`#define MATCAP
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
}`,Sp=`#define MATCAP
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
}`,wp=`#define NORMAL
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
}`,bp=`#define NORMAL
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
}`,Tp=`#define PHONG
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
}`,Ep=`#define PHONG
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
}`,Ap=`#define STANDARD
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
}`,Rp=`#define STANDARD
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
}`,Cp=`#define TOON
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
}`,Lp=`#define TOON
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
}`,Pp=`uniform float size;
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Ip=`#include <common>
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
}`,Up=`uniform vec3 color;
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
}`,Np=`uniform float rotation;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:sf,alphahash_pars_fragment:af,alphamap_fragment:rf,alphamap_pars_fragment:of,alphatest_fragment:lf,alphatest_pars_fragment:cf,aomap_fragment:hf,aomap_pars_fragment:uf,batching_pars_vertex:df,batching_vertex:ff,begin_vertex:pf,beginnormal_vertex:mf,bsdfs:gf,iridescence_fragment:xf,bumpmap_pars_fragment:_f,clipping_planes_fragment:vf,clipping_planes_pars_fragment:Mf,clipping_planes_pars_vertex:yf,clipping_planes_vertex:Sf,color_fragment:wf,color_pars_fragment:bf,color_pars_vertex:Tf,color_vertex:Ef,common:Af,cube_uv_reflection_fragment:Rf,defaultnormal_vertex:Cf,displacementmap_pars_vertex:Lf,displacementmap_vertex:Pf,emissivemap_fragment:Df,emissivemap_pars_fragment:If,colorspace_fragment:Uf,colorspace_pars_fragment:Nf,envmap_fragment:zf,envmap_common_pars_fragment:Ff,envmap_pars_fragment:kf,envmap_pars_vertex:Bf,envmap_physical_pars_fragment:jf,envmap_vertex:Of,fog_vertex:Gf,fog_pars_vertex:Hf,fog_fragment:Vf,fog_pars_fragment:Wf,gradientmap_pars_fragment:Xf,lightmap_pars_fragment:Yf,lights_lambert_fragment:qf,lights_lambert_pars_fragment:Kf,lights_pars_begin:Zf,lights_toon_fragment:$f,lights_toon_pars_fragment:Jf,lights_phong_fragment:Qf,lights_phong_pars_fragment:t0,lights_physical_fragment:e0,lights_physical_pars_fragment:n0,lights_fragment_begin:i0,lights_fragment_maps:s0,lights_fragment_end:a0,logdepthbuf_fragment:r0,logdepthbuf_pars_fragment:o0,logdepthbuf_pars_vertex:l0,logdepthbuf_vertex:c0,map_fragment:h0,map_pars_fragment:u0,map_particle_fragment:d0,map_particle_pars_fragment:f0,metalnessmap_fragment:p0,metalnessmap_pars_fragment:m0,morphinstance_vertex:g0,morphcolor_vertex:x0,morphnormal_vertex:_0,morphtarget_pars_vertex:v0,morphtarget_vertex:M0,normal_fragment_begin:y0,normal_fragment_maps:S0,normal_pars_fragment:w0,normal_pars_vertex:b0,normal_vertex:T0,normalmap_pars_fragment:E0,clearcoat_normal_fragment_begin:A0,clearcoat_normal_fragment_maps:R0,clearcoat_pars_fragment:C0,iridescence_pars_fragment:L0,opaque_fragment:P0,packing:D0,premultiplied_alpha_fragment:I0,project_vertex:U0,dithering_fragment:N0,dithering_pars_fragment:z0,roughnessmap_fragment:F0,roughnessmap_pars_fragment:k0,shadowmap_pars_fragment:B0,shadowmap_pars_vertex:O0,shadowmap_vertex:G0,shadowmask_pars_fragment:H0,skinbase_vertex:V0,skinning_pars_vertex:W0,skinning_vertex:X0,skinnormal_vertex:Y0,specularmap_fragment:q0,specularmap_pars_fragment:K0,tonemapping_fragment:Z0,tonemapping_pars_fragment:j0,transmission_fragment:$0,transmission_pars_fragment:J0,uv_pars_fragment:Q0,uv_pars_vertex:tp,uv_vertex:ep,worldpos_vertex:np,background_vert:ip,background_frag:sp,backgroundCube_vert:ap,backgroundCube_frag:rp,cube_vert:op,cube_frag:lp,depth_vert:cp,depth_frag:hp,distanceRGBA_vert:up,distanceRGBA_frag:dp,equirect_vert:fp,equirect_frag:pp,linedashed_vert:mp,linedashed_frag:gp,meshbasic_vert:xp,meshbasic_frag:_p,meshlambert_vert:vp,meshlambert_frag:Mp,meshmatcap_vert:yp,meshmatcap_frag:Sp,meshnormal_vert:wp,meshnormal_frag:bp,meshphong_vert:Tp,meshphong_frag:Ep,meshphysical_vert:Ap,meshphysical_frag:Rp,meshtoon_vert:Cp,meshtoon_frag:Lp,points_vert:Pp,points_frag:Dp,shadow_vert:Ip,shadow_frag:Up,sprite_vert:Np,sprite_frag:zp},ut={common:{diffuse:{value:new K(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new K(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new K(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Bn={basic:{uniforms:ln([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:ln([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new K(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:ln([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:ln([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:ln([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new K(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:ln([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:ln([ut.points,ut.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:ln([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:ln([ut.common,ut.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:ln([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:ln([ut.sprite,ut.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:ln([ut.common,ut.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:ln([ut.lights,ut.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Bn.physical={uniforms:ln([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const Da={r:0,b:0,g:0},Ai=new Ln,Fp=new me;function kp(a,t,e,n,s,i,r){const o=new K(0);let l=i===!0?0:1,c,u,h=null,p=0,d=null;function g(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?e:t).get(M)),M}function x(v){let M=!1;const T=g(v);T===null?f(o,l):T&&T.isColor&&(f(T,1),M=!0);const A=a.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(a.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(v,M){const T=g(M);T&&(T.isCubeTexture||T.mapping===lr)?(u===void 0&&(u=new oe(new Rn(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:ys(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ai.copy(M.backgroundRotation),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Fp.makeRotationFromEuler(Ai)),u.material.toneMapped=ce.getTransfer(T.colorSpace)!==ve,(h!==T||p!==T.version||d!==a.toneMapping)&&(u.material.needsUpdate=!0,h=T,p=T.version,d=a.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new oe(new vi(2,2),new Ne({name:"BackgroundMaterial",uniforms:ys(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ce.getTransfer(T.colorSpace)!==ve,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||p!==T.version||d!==a.toneMapping)&&(c.material.needsUpdate=!0,h=T,p=T.version,d=a.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function f(v,M){v.getRGB(Da,Kh(a)),n.buffers.color.setClear(Da.r,Da.g,Da.b,M,r)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),l=M,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,f(o,l)},render:x,addToRenderList:m,dispose:_}}function Bp(a,t){const e=a.getParameter(a.MAX_VERTEX_ATTRIBS),n={},s=p(null);let i=s,r=!1;function o(y,P,I,z,G){let W=!1;const Z=h(z,I,P);i!==Z&&(i=Z,c(i.object)),W=d(y,z,I,G),W&&g(y,z,I,G),G!==null&&t.update(G,a.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,M(y,P,I,z),G!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return a.createVertexArray()}function c(y){return a.bindVertexArray(y)}function u(y){return a.deleteVertexArray(y)}function h(y,P,I){const z=I.wireframe===!0;let G=n[y.id];G===void 0&&(G={},n[y.id]=G);let W=G[P.id];W===void 0&&(W={},G[P.id]=W);let Z=W[z];return Z===void 0&&(Z=p(l()),W[z]=Z),Z}function p(y){const P=[],I=[],z=[];for(let G=0;G<e;G++)P[G]=0,I[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:z,object:y,attributes:{},index:null}}function d(y,P,I,z){const G=i.attributes,W=P.attributes;let Z=0;const J=I.getAttributes();for(const Y in J)if(J[Y].location>=0){const mt=G[Y];let Nt=W[Y];if(Nt===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(Nt=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(Nt=y.instanceColor)),mt===void 0||mt.attribute!==Nt||Nt&&mt.data!==Nt.data)return!0;Z++}return i.attributesNum!==Z||i.index!==z}function g(y,P,I,z){const G={},W=P.attributes;let Z=0;const J=I.getAttributes();for(const Y in J)if(J[Y].location>=0){let mt=W[Y];mt===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(mt=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(mt=y.instanceColor));const Nt={};Nt.attribute=mt,mt&&mt.data&&(Nt.data=mt.data),G[Y]=Nt,Z++}i.attributes=G,i.attributesNum=Z,i.index=z}function x(){const y=i.newAttributes;for(let P=0,I=y.length;P<I;P++)y[P]=0}function m(y){f(y,0)}function f(y,P){const I=i.newAttributes,z=i.enabledAttributes,G=i.attributeDivisors;I[y]=1,z[y]===0&&(a.enableVertexAttribArray(y),z[y]=1),G[y]!==P&&(a.vertexAttribDivisor(y,P),G[y]=P)}function _(){const y=i.newAttributes,P=i.enabledAttributes;for(let I=0,z=P.length;I<z;I++)P[I]!==y[I]&&(a.disableVertexAttribArray(I),P[I]=0)}function v(y,P,I,z,G,W,Z){Z===!0?a.vertexAttribIPointer(y,P,I,G,W):a.vertexAttribPointer(y,P,I,z,G,W)}function M(y,P,I,z){x();const G=z.attributes,W=I.getAttributes(),Z=P.defaultAttributeValues;for(const J in W){const Y=W[J];if(Y.location>=0){let ct=G[J];if(ct===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor)),ct!==void 0){const mt=ct.normalized,Nt=ct.itemSize,ne=t.get(ct);if(ne===void 0)continue;const Te=ne.buffer,Ce=ne.type,ge=ne.bytesPerElement,tt=Ce===a.INT||Ce===a.UNSIGNED_INT||ct.gpuType===ul;if(ct.isInterleavedBufferAttribute){const it=ct.data,yt=it.stride,Yt=ct.offset;if(it.isInstancedInterleavedBuffer){for(let It=0;It<Y.locationSize;It++)f(Y.location+It,it.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let It=0;It<Y.locationSize;It++)m(Y.location+It);a.bindBuffer(a.ARRAY_BUFFER,Te);for(let It=0;It<Y.locationSize;It++)v(Y.location+It,Nt/Y.locationSize,Ce,mt,yt*ge,(Yt+Nt/Y.locationSize*It)*ge,tt)}else{if(ct.isInstancedBufferAttribute){for(let it=0;it<Y.locationSize;it++)f(Y.location+it,ct.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let it=0;it<Y.locationSize;it++)m(Y.location+it);a.bindBuffer(a.ARRAY_BUFFER,Te);for(let it=0;it<Y.locationSize;it++)v(Y.location+it,Nt/Y.locationSize,Ce,mt,Nt*ge,Nt/Y.locationSize*it*ge,tt)}}else if(Z!==void 0){const mt=Z[J];if(mt!==void 0)switch(mt.length){case 2:a.vertexAttrib2fv(Y.location,mt);break;case 3:a.vertexAttrib3fv(Y.location,mt);break;case 4:a.vertexAttrib4fv(Y.location,mt);break;default:a.vertexAttrib1fv(Y.location,mt)}}}}_()}function T(){C();for(const y in n){const P=n[y];for(const I in P){const z=P[I];for(const G in z)u(z[G].object),delete z[G];delete P[I]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const I in P){const z=P[I];for(const G in z)u(z[G].object),delete z[G];delete P[I]}delete n[y.id]}function R(y){for(const P in n){const I=n[P];if(I[y.id]===void 0)continue;const z=I[y.id];for(const G in z)u(z[G].object),delete z[G];delete I[y.id]}}function C(){w(),r=!0,i!==s&&(i=s,c(i.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Op(a,t,e){let n;function s(c){n=c}function i(c,u){a.drawArrays(n,c,u),e.update(u,n,1)}function r(c,u,h){h!==0&&(a.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function l(c,u,h,p){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)r(c[g],u[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*p[x];e.update(g,n,1)}}this.setMode=s,this.render=i,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Gp(a,t,e,n){let s;function i(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=a.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(R){return!(R!==Fn&&n.convert(R)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const C=R===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Yn&&n.convert(R)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Hn&&!C)}function l(R){if(R==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),f=a.getParameter(a.MAX_VERTEX_ATTRIBS),_=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),v=a.getParameter(a.MAX_VARYING_VECTORS),M=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:T,maxSamples:A}}function Hp(a){const t=this;let e=null,n=0,s=!1,i=!1;const r=new Li,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const d=h.length!==0||p||n!==0||s;return s=p,n=h.length,d},this.beginShadows=function(){i=!0,u(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(h,p){e=u(h,p,0)},this.setState=function(h,p,d){const g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,f=a.get(h);if(!s||g===null||g.length===0||i&&!m)i?u(null):c();else{const _=i?0:n,v=_*4;let M=f.clippingState||null;l.value=M,M=u(g,p,v,d);for(let T=0;T!==v;++T)M[T]=e[T];f.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,p,d,g){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const f=d+x*4,_=p.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,M=d;v!==x;++v,M+=4)r.copy(h[v]).applyMatrix4(_,o),r.normal.toArray(m,M),m[M+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Vp(a){let t=new WeakMap;function e(r,o){return o===po?r.mapping=_s:o===mo&&(r.mapping=vs),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===po||o===mo)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Id(l.height);return c.fromEquirectangularTexture(a,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function i(){t=new WeakMap}return{get:n,dispose:i}}const fs=4,Dc=[.125,.215,.35,.446,.526,.582],Ii=20,qr=new Al,Ic=new K;let Kr=null,Zr=0,jr=0,$r=!1;const Pi=(1+Math.sqrt(5))/2,cs=1/Pi,Uc=[new E(-Pi,cs,0),new E(Pi,cs,0),new E(-cs,0,Pi),new E(cs,0,Pi),new E(0,Pi,-cs),new E(0,Pi,cs),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],Wp=new E;class Nc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,i={}){const{size:r=256,position:o=Wp}=i;Kr=this._renderer.getRenderTarget(),Zr=this._renderer.getActiveCubeFace(),jr=this._renderer.getActiveMipmapLevel(),$r=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Kr,Zr,jr),this._renderer.xr.enabled=$r,t.scissorTest=!1,Ia(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_s||t.mapping===vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Kr=this._renderer.getRenderTarget(),Zr=this._renderer.getActiveCubeFace(),jr=this._renderer.getActiveMipmapLevel(),$r=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:Xn,format:Fn,colorSpace:Ms,depthBuffer:!1},s=zc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zc(t,e,n);const{_lodMax:i}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xp(i)),this._blurMaterial=Yp(i,t,e)}return s}_compileMaterial(t){const e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,qr)}_sceneToCubeUV(t,e,n,s,i){const l=new yn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,d=h.toneMapping;h.getClearColor(Ic),h.toneMapping=gi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const x=new ri({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),m=new oe(new Rn,x);let f=!1;const _=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,f=!0):(x.color.copy(Ic),f=!0);for(let v=0;v<6;v++){const M=v%3;M===0?(l.up.set(0,c[v],0),l.position.set(i.x,i.y,i.z),l.lookAt(i.x+u[v],i.y,i.z)):M===1?(l.up.set(0,0,c[v]),l.position.set(i.x,i.y,i.z),l.lookAt(i.x,i.y+u[v],i.z)):(l.up.set(0,c[v],0),l.position.set(i.x,i.y,i.z),l.lookAt(i.x,i.y,i.z+u[v]));const T=this._cubeSize;Ia(s,M*T,v>2?T:0,T,T),h.setRenderTarget(s),f&&h.render(m,l),h.render(t,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=p,t.background=_}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===_s||t.mapping===vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fc());const i=s?this._cubemapMaterial:this._equirectMaterial,r=new oe(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=t;const l=this._cubeSize;Ia(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,qr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let i=1;i<s;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=Uc[(s-i-1)%Uc.length];this._blur(t,i-1,i,r,o)}e.autoClear=n}_blur(t,e,n,s,i){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",i),this._halfBlur(r,t,n,n,s,"longitudinal",i)}_halfBlur(t,e,n,s,i,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new oe(this._lodPlanes[s],c),p=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(i)?Math.PI/(2*d):2*Math.PI/(2*Ii-1),x=i/g,m=isFinite(i)?1+Math.floor(u*x):Ii;m>Ii&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ii}`);const f=[];let _=0;for(let R=0;R<Ii;++R){const C=R/x,w=Math.exp(-C*C/2);f.push(w),R===0?_+=w:R<m&&(_+=2*w)}for(let R=0;R<f.length;R++)f[R]=f[R]/_;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=r==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:v}=this;p.dTheta.value=g,p.mipInt.value=v-n;const M=this._sizeLods[s],T=3*M*(s>v-fs?s-v+fs:0),A=4*(this._cubeSize-M);Ia(e,T,A,3*M,2*M),l.setRenderTarget(e),l.render(h,qr)}}function Xp(a){const t=[],e=[],n=[];let s=a;const i=a-fs+1+Dc.length;for(let r=0;r<i;r++){const o=Math.pow(2,s);e.push(o);let l=1/o;r>a-fs?l=Dc[r-a+fs-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,p=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,f=1,_=new Float32Array(x*g*d),v=new Float32Array(m*g*d),M=new Float32Array(f*g*d);for(let A=0;A<d;A++){const R=A%3*2/3-1,C=A>2?0:-1,w=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];_.set(w,x*g*A),v.set(p,m*g*A);const y=[A,A,A,A,A,A];M.set(y,f*g*A)}const T=new De;T.setAttribute("position",new be(_,x)),T.setAttribute("uv",new be(v,m)),T.setAttribute("faceIndex",new be(M,f)),t.push(T),s>fs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function zc(a,t,e){const n=new Cn(a,t,e);return n.texture.mapping=lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ia(a,t,e,n,s){a.viewport.set(t,e,n,s),a.scissor.set(t,e,n,s)}function Yp(a,t,e){const n=new Float32Array(Ii),s=new E(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:Ii,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Fc(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function kc(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Rl(){return`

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
	`}function qp(a){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===po||l===mo,u=l===_s||l===vs;if(c||u){let h=t.get(o);const p=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new Nc(a)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const d=o.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Nc(a)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",i),h.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function i(o){const l=o.target;l.removeEventListener("dispose",i);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Kp(a){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=a.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&js("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Zp(a,t,e,n){const s={},i=new WeakMap;function r(h){const p=h.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",r),delete s[p.id];const d=i.get(p);d&&(t.remove(d),i.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(h,p){return s[p.id]===!0||(p.addEventListener("dispose",r),s[p.id]=!0,e.memory.geometries++),p}function l(h){const p=h.attributes;for(const d in p)t.update(p[d],a.ARRAY_BUFFER)}function c(h){const p=[],d=h.index,g=h.attributes.position;let x=0;if(d!==null){const _=d.array;x=d.version;for(let v=0,M=_.length;v<M;v+=3){const T=_[v+0],A=_[v+1],R=_[v+2];p.push(T,A,A,R,R,T)}}else if(g!==void 0){const _=g.array;x=g.version;for(let v=0,M=_.length/3-1;v<M;v+=3){const T=v+0,A=v+1,R=v+2;p.push(T,A,A,R,R,T)}}else return;const m=new(Vh(p)?qh:Yh)(p,1);m.version=x;const f=i.get(h);f&&t.remove(f),i.set(h,m)}function u(h){const p=i.get(h);if(p){const d=h.index;d!==null&&p.version<d.version&&c(h)}else c(h);return i.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function jp(a,t,e){let n;function s(p){n=p}let i,r;function o(p){i=p.type,r=p.bytesPerElement}function l(p,d){a.drawElements(n,d,i,p*r),e.update(d,n,1)}function c(p,d,g){g!==0&&(a.drawElementsInstanced(n,d,i,p*r,g),e.update(d,n,g))}function u(p,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,i,p,0,g);let m=0;for(let f=0;f<g;f++)m+=d[f];e.update(m,n,1)}function h(p,d,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)c(p[f]/r,d[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,i,p,0,x,0,g);let f=0;for(let _=0;_<g;_++)f+=d[_]*x[_];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function $p(a){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(i,r,o){switch(e.calls++,r){case a.TRIANGLES:e.triangles+=o*(i/3);break;case a.LINES:e.lines+=o*(i/2);break;case a.LINE_STRIP:e.lines+=o*(i-1);break;case a.LINE_LOOP:e.lines+=o*i;break;case a.POINTS:e.points+=o*i;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Jp(a,t,e){const n=new WeakMap,s=new Se;function i(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let p=n.get(o);if(p===void 0||p.count!==h){let y=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var d=y;p!==void 0&&p.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),x===!0&&(M=2),m===!0&&(M=3);let T=o.attributes.position.count*M,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const R=new Float32Array(T*A*4*h),C=new Wh(R,T,A,h);C.type=Hn,C.needsUpdate=!0;const w=M*4;for(let P=0;P<h;P++){const I=f[P],z=_[P],G=v[P],W=T*A*4*P;for(let Z=0;Z<I.count;Z++){const J=Z*w;g===!0&&(s.fromBufferAttribute(I,Z),R[W+J+0]=s.x,R[W+J+1]=s.y,R[W+J+2]=s.z,R[W+J+3]=0),x===!0&&(s.fromBufferAttribute(z,Z),R[W+J+4]=s.x,R[W+J+5]=s.y,R[W+J+6]=s.z,R[W+J+7]=0),m===!0&&(s.fromBufferAttribute(G,Z),R[W+J+8]=s.x,R[W+J+9]=s.y,R[W+J+10]=s.z,R[W+J+11]=G.itemSize===4?s.w:1)}}p={count:h,texture:C,size:new Pt(T,A)},n.set(o,p),o.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(a,"morphTargetBaseInfluence",x),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(a,"morphTargetsTextureSize",p.size)}return{update:i}}function Qp(a,t,e,n){let s=new WeakMap;function i(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,a.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return h}function r(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:i,dispose:r}}const iu=new an,Bc=new Qh(1,1),su=new Wh,au=new xd,ru=new jh,Oc=[],Gc=[],Hc=new Float32Array(16),Vc=new Float32Array(9),Wc=new Float32Array(4);function Es(a,t,e){const n=a[0];if(n<=0||n>0)return a;const s=t*e;let i=Oc[s];if(i===void 0&&(i=new Float32Array(s),Oc[s]=i),t!==0){n.toArray(i,0);for(let r=1,o=0;r!==t;++r)o+=e,a[r].toArray(i,o)}return i}function Ye(a,t){if(a.length!==t.length)return!1;for(let e=0,n=a.length;e<n;e++)if(a[e]!==t[e])return!1;return!0}function qe(a,t){for(let e=0,n=t.length;e<n;e++)a[e]=t[e]}function hr(a,t){let e=Gc[t];e===void 0&&(e=new Int32Array(t),Gc[t]=e);for(let n=0;n!==t;++n)e[n]=a.allocateTextureUnit();return e}function tm(a,t){const e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function em(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;a.uniform2fv(this.addr,t),qe(e,t)}}function nm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;a.uniform3fv(this.addr,t),qe(e,t)}}function im(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;a.uniform4fv(this.addr,t),qe(e,t)}}function sm(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,n))return;Wc.set(n),a.uniformMatrix2fv(this.addr,!1,Wc),qe(e,n)}}function am(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,n))return;Vc.set(n),a.uniformMatrix3fv(this.addr,!1,Vc),qe(e,n)}}function rm(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,n))return;Hc.set(n),a.uniformMatrix4fv(this.addr,!1,Hc),qe(e,n)}}function om(a,t){const e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function lm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;a.uniform2iv(this.addr,t),qe(e,t)}}function cm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;a.uniform3iv(this.addr,t),qe(e,t)}}function hm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;a.uniform4iv(this.addr,t),qe(e,t)}}function um(a,t){const e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function dm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;a.uniform2uiv(this.addr,t),qe(e,t)}}function fm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;a.uniform3uiv(this.addr,t),qe(e,t)}}function pm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;a.uniform4uiv(this.addr,t),qe(e,t)}}function mm(a,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(a.uniform1i(this.addr,s),n[0]=s);let i;this.type===a.SAMPLER_2D_SHADOW?(Bc.compareFunction=Hh,i=Bc):i=iu,e.setTexture2D(t||i,s)}function gm(a,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(a.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||au,s)}function xm(a,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(a.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ru,s)}function _m(a,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(a.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||su,s)}function vm(a){switch(a){case 5126:return tm;case 35664:return em;case 35665:return nm;case 35666:return im;case 35674:return sm;case 35675:return am;case 35676:return rm;case 5124:case 35670:return om;case 35667:case 35671:return lm;case 35668:case 35672:return cm;case 35669:case 35673:return hm;case 5125:return um;case 36294:return dm;case 36295:return fm;case 36296:return pm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return gm;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return _m}}function Mm(a,t){a.uniform1fv(this.addr,t)}function ym(a,t){const e=Es(t,this.size,2);a.uniform2fv(this.addr,e)}function Sm(a,t){const e=Es(t,this.size,3);a.uniform3fv(this.addr,e)}function wm(a,t){const e=Es(t,this.size,4);a.uniform4fv(this.addr,e)}function bm(a,t){const e=Es(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function Tm(a,t){const e=Es(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function Em(a,t){const e=Es(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function Am(a,t){a.uniform1iv(this.addr,t)}function Rm(a,t){a.uniform2iv(this.addr,t)}function Cm(a,t){a.uniform3iv(this.addr,t)}function Lm(a,t){a.uniform4iv(this.addr,t)}function Pm(a,t){a.uniform1uiv(this.addr,t)}function Dm(a,t){a.uniform2uiv(this.addr,t)}function Im(a,t){a.uniform3uiv(this.addr,t)}function Um(a,t){a.uniform4uiv(this.addr,t)}function Nm(a,t,e){const n=this.cache,s=t.length,i=hr(e,s);Ye(n,i)||(a.uniform1iv(this.addr,i),qe(n,i));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||iu,i[r])}function zm(a,t,e){const n=this.cache,s=t.length,i=hr(e,s);Ye(n,i)||(a.uniform1iv(this.addr,i),qe(n,i));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||au,i[r])}function Fm(a,t,e){const n=this.cache,s=t.length,i=hr(e,s);Ye(n,i)||(a.uniform1iv(this.addr,i),qe(n,i));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||ru,i[r])}function km(a,t,e){const n=this.cache,s=t.length,i=hr(e,s);Ye(n,i)||(a.uniform1iv(this.addr,i),qe(n,i));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||su,i[r])}function Bm(a){switch(a){case 5126:return Mm;case 35664:return ym;case 35665:return Sm;case 35666:return wm;case 35674:return bm;case 35675:return Tm;case 35676:return Em;case 5124:case 35670:return Am;case 35667:case 35671:return Rm;case 35668:case 35672:return Cm;case 35669:case 35673:return Lm;case 5125:return Pm;case 36294:return Dm;case 36295:return Im;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return km}}class Om{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vm(e.type)}}class Gm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bm(e.type)}}class Hm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let i=0,r=s.length;i!==r;++i){const o=s[i];o.setValue(t,e[o.id],n)}}}const Jr=/(\w+)(\])?(\[|\.)?/g;function Xc(a,t){a.seq.push(t),a.map[t.id]=t}function Vm(a,t,e){const n=a.name,s=n.length;for(Jr.lastIndex=0;;){const i=Jr.exec(n),r=Jr.lastIndex;let o=i[1];const l=i[2]==="]",c=i[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Xc(e,c===void 0?new Om(o,a,t):new Gm(o,a,t));break}else{let h=e.map[o];h===void 0&&(h=new Hm(o),Xc(e,h)),e=h}}}class Ya{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const i=t.getActiveUniform(e,s),r=t.getUniformLocation(e,i.name);Vm(i,r,this)}}setValue(t,e,n,s){const i=this.map[e];i!==void 0&&i.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let i=0,r=e.length;i!==r;++i){const o=e[i],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,i=t.length;s!==i;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Yc(a,t,e){const n=a.createShader(t);return a.shaderSource(n,e),a.compileShader(n),n}const Wm=37297;let Xm=0;function Ym(a,t){const e=a.split(`
`),n=[],s=Math.max(t-6,0),i=Math.min(t+6,e.length);for(let r=s;r<i;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const qc=new jt;function qm(a){ce._getMatrix(qc,ce.workingColorSpace,a);const t=`mat3( ${qc.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(a)){case Za:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function Kc(a,t,e){const n=a.getShaderParameter(t,a.COMPILE_STATUS),i=(a.getShaderInfoLog(t)||"").trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Ym(a.getShaderSource(t),o)}else return i}function Km(a,t){const e=qm(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Zm(a,t){let e;switch(t){case Rh:e="Linear";break;case Ch:e="Reinhard";break;case Lh:e="Cineon";break;case hl:e="ACESFilmic";break;case Dh:e="AgX";break;case Ih:e="Neutral";break;case Ph:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ua=new E;function jm(){ce.getLuminanceCoefficients(Ua);const a=Ua.x.toFixed(4),t=Ua.y.toFixed(4),e=Ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $m(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function Jm(a){const t=[];for(const e in a){const n=a[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Qm(a,t){const e={},n=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const i=a.getActiveAttrib(t,s),r=i.name;let o=1;i.type===a.FLOAT_MAT2&&(o=2),i.type===a.FLOAT_MAT3&&(o=3),i.type===a.FLOAT_MAT4&&(o=4),e[r]={type:i.type,location:a.getAttribLocation(t,r),locationSize:o}}return e}function Ws(a){return a!==""}function Zc(a,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jc(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function el(a){return a.replace(tg,ng)}const eg=new Map;function ng(a,t){let e=Jt[t];if(e===void 0){const n=eg.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return el(e)}const ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $c(a){return a.replace(ig,sg)}function sg(a,t,e,n){let s="";for(let i=parseInt(t);i<parseInt(e);i++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return s}function Jc(a){let t=`precision ${a.precision} float;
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
#define LOW_PRECISION`),t}function ag(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===Eh?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===Ah?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function rg(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case _s:case vs:t="ENVMAP_TYPE_CUBE";break;case lr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function og(a){let t="ENVMAP_MODE_REFLECTION";return a.envMap&&a.envMapMode===vs&&(t="ENVMAP_MODE_REFRACTION"),t}function lg(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case cl:t="ENVMAP_BLENDING_MULTIPLY";break;case ju:t="ENVMAP_BLENDING_MIX";break;case $u:t="ENVMAP_BLENDING_ADD";break}return t}function cg(a){const t=a.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function hg(a,t,e,n){const s=a.getContext(),i=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=ag(e),c=rg(e),u=og(e),h=lg(e),p=cg(e),d=$m(e),g=Jm(i),x=s.createProgram();let m,f,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ws).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ws).join(`
`),f.length>0&&(f+=`
`)):(m=[Jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),f=[Jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==gi?Zm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Km("linearToOutputTexel",e.outputColorSpace),jm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ws).join(`
`)),r=el(r),r=Zc(r,e),r=jc(r,e),o=el(o),o=Zc(o,e),o=jc(o,e),r=$c(r),o=$c(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const v=_+m+r,M=_+f+o,T=Yc(s,s.VERTEX_SHADER,v),A=Yc(s,s.FRAGMENT_SHADER,M);s.attachShader(x,T),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(P){if(a.debug.checkShaderErrors){const I=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(T)||"",G=s.getShaderInfoLog(A)||"",W=I.trim(),Z=z.trim(),J=G.trim();let Y=!0,ct=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Y=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(s,x,T,A);else{const mt=Kc(s,T,"vertex"),Nt=Kc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+mt+`
`+Nt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(Z===""||J==="")&&(ct=!1);ct&&(P.diagnostics={runnable:Y,programLog:W,vertexShader:{log:Z,prefix:m},fragmentShader:{log:J,prefix:f}})}s.deleteShader(T),s.deleteShader(A),C=new Ya(s,x),w=Qm(s,x)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Wm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=A,this}let ug=0;class dg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),i=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new fg(t),e.set(t,n)),n}}class fg{constructor(t){this.id=ug++,this.code=t,this.usedTimes=0}}function pg(a,t,e,n,s,i,r){const o=new Ml,l=new dg,c=new Set,u=[],h=s.logarithmicDepthBuffer,p=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,y,P,I,z){const G=I.fog,W=z.geometry,Z=w.isMeshStandardMaterial?I.environment:null,J=(w.isMeshStandardMaterial?e:t).get(w.envMap||Z),Y=J&&J.mapping===lr?J.image.height:null,ct=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const mt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Nt=mt!==void 0?mt.length:0;let ne=0;W.morphAttributes.position!==void 0&&(ne=1),W.morphAttributes.normal!==void 0&&(ne=2),W.morphAttributes.color!==void 0&&(ne=3);let Te,Ce,ge,tt;if(ct){const xe=Bn[ct];Te=xe.vertexShader,Ce=xe.fragmentShader}else Te=w.vertexShader,Ce=w.fragmentShader,l.update(w),ge=l.getVertexShaderID(w),tt=l.getFragmentShaderID(w);const it=a.getRenderTarget(),yt=a.state.buffers.depth.getReversed(),Yt=z.isInstancedMesh===!0,It=z.isBatchedMesh===!0,le=!!w.map,Je=!!w.matcap,D=!!J,Le=!!w.aoMap,Kt=!!w.lightMap,Vt=!!w.bumpMap,Et=!!w.normalMap,Pe=!!w.displacementMap,At=!!w.emissiveMap,$t=!!w.metalnessMap,Ke=!!w.roughnessMap,Oe=w.anisotropy>0,L=w.clearcoat>0,S=w.dispersion>0,B=w.iridescence>0,Q=w.sheen>0,nt=w.transmission>0,j=Oe&&!!w.anisotropyMap,Dt=L&&!!w.clearcoatMap,lt=L&&!!w.clearcoatNormalMap,Rt=L&&!!w.clearcoatRoughnessMap,Ct=B&&!!w.iridescenceMap,rt=B&&!!w.iridescenceThicknessMap,pt=Q&&!!w.sheenColorMap,Ht=Q&&!!w.sheenRoughnessMap,Lt=!!w.specularMap,dt=!!w.specularColorMap,Zt=!!w.specularIntensityMap,U=nt&&!!w.transmissionMap,ot=nt&&!!w.thicknessMap,ht=!!w.gradientMap,Mt=!!w.alphaMap,st=w.alphaTest>0,et=!!w.alphaHash,bt=!!w.extensions;let qt=gi;w.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(qt=a.toneMapping);const Ee={shaderID:ct,shaderType:w.type,shaderName:w.name,vertexShader:Te,fragmentShader:Ce,defines:w.defines,customVertexShaderID:ge,customFragmentShaderID:tt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:It,batchingColor:It&&z._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&z.instanceColor!==null,instancingMorph:Yt&&z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:it===null?a.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ms,alphaToCoverage:!!w.alphaToCoverage,map:le,matcap:Je,envMap:D,envMapMode:D&&J.mapping,envMapCubeUVHeight:Y,aoMap:Le,lightMap:Kt,bumpMap:Vt,normalMap:Et,displacementMap:p&&Pe,emissiveMap:At,normalMapObjectSpace:Et&&w.normalMapType===ed,normalMapTangentSpace:Et&&w.normalMapType===_l,metalnessMap:$t,roughnessMap:Ke,anisotropy:Oe,anisotropyMap:j,clearcoat:L,clearcoatMap:Dt,clearcoatNormalMap:lt,clearcoatRoughnessMap:Rt,dispersion:S,iridescence:B,iridescenceMap:Ct,iridescenceThicknessMap:rt,sheen:Q,sheenColorMap:pt,sheenRoughnessMap:Ht,specularMap:Lt,specularColorMap:dt,specularIntensityMap:Zt,transmission:nt,transmissionMap:U,thicknessMap:ot,gradientMap:ht,opaque:w.transparent===!1&&w.blending===Bi&&w.alphaToCoverage===!1,alphaMap:Mt,alphaTest:st,alphaHash:et,combine:w.combine,mapUv:le&&x(w.map.channel),aoMapUv:Le&&x(w.aoMap.channel),lightMapUv:Kt&&x(w.lightMap.channel),bumpMapUv:Vt&&x(w.bumpMap.channel),normalMapUv:Et&&x(w.normalMap.channel),displacementMapUv:Pe&&x(w.displacementMap.channel),emissiveMapUv:At&&x(w.emissiveMap.channel),metalnessMapUv:$t&&x(w.metalnessMap.channel),roughnessMapUv:Ke&&x(w.roughnessMap.channel),anisotropyMapUv:j&&x(w.anisotropyMap.channel),clearcoatMapUv:Dt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:lt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(w.sheenRoughnessMap.channel),specularMapUv:Lt&&x(w.specularMap.channel),specularColorMapUv:dt&&x(w.specularColorMap.channel),specularIntensityMapUv:Zt&&x(w.specularIntensityMap.channel),transmissionMapUv:U&&x(w.transmissionMap.channel),thicknessMapUv:ot&&x(w.thicknessMap.channel),alphaMapUv:Mt&&x(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Et||Oe),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!W.attributes.uv&&(le||Mt),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:yt,skinning:z.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:ne,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:a.shadowMap.enabled&&P.length>0,shadowMapType:a.shadowMap.type,toneMapping:qt,decodeVideoTexture:le&&w.map.isVideoTexture===!0&&ce.getTransfer(w.map.colorSpace)===ve,decodeVideoTextureEmissive:At&&w.emissiveMap.isVideoTexture===!0&&ce.getTransfer(w.emissiveMap.colorSpace)===ve,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===He,flipSided:w.side===un,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:bt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&w.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function f(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)y.push(P),y.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(_(y,w),v(y,w),y.push(a.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function _(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function v(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function M(w){const y=g[w.type];let P;if(y){const I=Bn[y];P=$s.clone(I.uniforms)}else P=w.uniforms;return P}function T(w,y){let P;for(let I=0,z=u.length;I<z;I++){const G=u[I];if(G.cacheKey===y){P=G,++P.usedTimes;break}}return P===void 0&&(P=new hg(a,y,w,i),u.push(P)),P}function A(w){if(--w.usedTimes===0){const y=u.indexOf(w);u[y]=u[u.length-1],u.pop(),w.destroy()}}function R(w){l.remove(w)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:T,releaseProgram:A,releaseShaderCache:R,programs:u,dispose:C}}function mg(){let a=new WeakMap;function t(r){return a.has(r)}function e(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function n(r){a.delete(r)}function s(r,o,l){a.get(r)[o]=l}function i(){a=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:i}}function gg(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function Qc(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function th(){const a=[];let t=0;const e=[],n=[],s=[];function i(){t=0,e.length=0,n.length=0,s.length=0}function r(h,p,d,g,x,m){let f=a[t];return f===void 0?(f={id:h.id,object:h,geometry:p,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},a[t]=f):(f.id=h.id,f.object=h,f.geometry=p,f.material=d,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=x,f.group=m),t++,f}function o(h,p,d,g,x,m){const f=r(h,p,d,g,x,m);d.transmission>0?n.push(f):d.transparent===!0?s.push(f):e.push(f)}function l(h,p,d,g,x,m){const f=r(h,p,d,g,x,m);d.transmission>0?n.unshift(f):d.transparent===!0?s.unshift(f):e.unshift(f)}function c(h,p){e.length>1&&e.sort(h||gg),n.length>1&&n.sort(p||Qc),s.length>1&&s.sort(p||Qc)}function u(){for(let h=t,p=a.length;h<p;h++){const d=a[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:i,push:o,unshift:l,finish:u,sort:c}}function xg(){let a=new WeakMap;function t(n,s){const i=a.get(n);let r;return i===void 0?(r=new th,a.set(n,[r])):s>=i.length?(r=new th,i.push(r)):r=i[s],r}function e(){a=new WeakMap}return{get:t,dispose:e}}function _g(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new E,color:new K};break;case"SpotLight":e={position:new E,direction:new E,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new K,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new K,groundColor:new K};break;case"RectAreaLight":e={color:new K,position:new E,halfWidth:new E,halfHeight:new E};break}return a[t.id]=e,e}}}function vg(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}let Mg=0;function yg(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function Sg(a){const t=new _g,e=vg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new E);const s=new E,i=new me,r=new me;function o(c){let u=0,h=0,p=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,x=0,m=0,f=0,_=0,v=0,M=0,T=0,A=0,R=0;c.sort(yg);for(let w=0,y=c.length;w<y;w++){const P=c[w],I=P.color,z=P.intensity,G=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=I.r*z,h+=I.g*z,p+=I.b*z;else if(P.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(P.sh.coefficients[Z],z);R++}else if(P.isDirectionalLight){const Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,Y=e.get(P);Y.shadowIntensity=J.intensity,Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,n.directionalShadow[d]=Y,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=P.shadow.matrix,_++}n.directional[d]=Z,d++}else if(P.isSpotLight){const Z=t.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(I).multiplyScalar(z),Z.distance=G,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,n.spot[x]=Z;const J=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,J.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[x]=J.matrix,P.castShadow){const Y=e.get(P);Y.shadowIntensity=J.intensity,Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,n.spotShadow[x]=Y,n.spotShadowMap[x]=W,M++}x++}else if(P.isRectAreaLight){const Z=t.get(P);Z.color.copy(I).multiplyScalar(z),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=Z,m++}else if(P.isPointLight){const Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){const J=P.shadow,Y=e.get(P);Y.shadowIntensity=J.intensity,Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,Y.shadowCameraNear=J.camera.near,Y.shadowCameraFar=J.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=Z,g++}else if(P.isHemisphereLight){const Z=t.get(P);Z.skyColor.copy(P.color).multiplyScalar(z),Z.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[f]=Z,f++}}m>0&&(a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;const C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==_||C.numPointShadows!==v||C.numSpotShadows!==M||C.numSpotMaps!==T||C.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=_,C.numPointShadows=v,C.numSpotShadows=M,C.numSpotMaps=T,C.numLightProbes=R,n.version=Mg++)}function l(c,u){let h=0,p=0,d=0,g=0,x=0;const m=u.matrixWorldInverse;for(let f=0,_=c.length;f<_;f++){const v=c[f];if(v.isDirectionalLight){const M=n.directional[h];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),h++}else if(v.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(v.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),r.identity(),i.copy(v.matrixWorld),i.premultiply(m),r.extractRotation(i),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),g++}else if(v.isPointLight){const M=n.point[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){const M=n.hemi[x];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function eh(a){const t=new Sg(a),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function i(u){e.push(u)}function r(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:i,pushShadow:r}}function wg(a){let t=new WeakMap;function e(s,i=0){const r=t.get(s);let o;return r===void 0?(o=new eh(a),t.set(s,[o])):i>=r.length?(o=new eh(a),r.push(o)):o=r[i],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tg=`uniform sampler2D shadow_pass;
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
}`;function Eg(a,t,e){let n=new Sl;const s=new Pt,i=new Pt,r=new Se,o=new qd({depthPacking:td}),l=new Kd,c={},u=e.maxTextureSize,h={[_i]:un,[un]:_i,[He]:He},p=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:bg,fragmentShader:Tg}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const g=new De;g.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new oe(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eh;let f=this.type;this.render=function(A,R,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const w=a.getRenderTarget(),y=a.getActiveCubeFace(),P=a.getActiveMipmapLevel(),I=a.state;I.setBlending(si),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const z=f!==Qn&&this.type===Qn,G=f===Qn&&this.type!==Qn;for(let W=0,Z=A.length;W<Z;W++){const J=A[W],Y=J.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const ct=Y.getFrameExtents();if(s.multiply(ct),i.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(i.x=Math.floor(u/ct.x),s.x=i.x*ct.x,Y.mapSize.x=i.x),s.y>u&&(i.y=Math.floor(u/ct.y),s.y=i.y*ct.y,Y.mapSize.y=i.y)),Y.map===null||z===!0||G===!0){const Nt=this.type!==Qn?{minFilter:dn,magFilter:dn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Cn(s.x,s.y,Nt),Y.map.texture.name=J.name+".shadowMap",Y.camera.updateProjectionMatrix()}a.setRenderTarget(Y.map),a.clear();const mt=Y.getViewportCount();for(let Nt=0;Nt<mt;Nt++){const ne=Y.getViewport(Nt);r.set(i.x*ne.x,i.y*ne.y,i.x*ne.z,i.y*ne.w),I.viewport(r),Y.updateMatrices(J,Nt),n=Y.getFrustum(),M(R,C,Y.camera,J,this.type)}Y.isPointLightShadow!==!0&&this.type===Qn&&_(Y,C),Y.needsUpdate=!1}f=this.type,m.needsUpdate=!1,a.setRenderTarget(w,y,P)};function _(A,R){const C=t.update(x);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Cn(s.x,s.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,a.setRenderTarget(A.mapPass),a.clear(),a.renderBufferDirect(R,null,C,p,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,a.setRenderTarget(A.map),a.clear(),a.renderBufferDirect(R,null,C,d,x,null)}function v(A,R,C,w){let y=null;const P=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)y=P;else if(y=C.isPointLight===!0?l:o,a.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const I=y.uuid,z=R.uuid;let G=c[I];G===void 0&&(G={},c[I]=G);let W=G[z];W===void 0&&(W=y.clone(),G[z]=W,R.addEventListener("dispose",T)),y=W}if(y.visible=R.visible,y.wireframe=R.wireframe,w===Qn?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:h[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const I=a.properties.get(y);I.light=C}return y}function M(A,R,C,w,y){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Qn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const z=t.update(A),G=A.material;if(Array.isArray(G)){const W=z.groups;for(let Z=0,J=W.length;Z<J;Z++){const Y=W[Z],ct=G[Y.materialIndex];if(ct&&ct.visible){const mt=v(A,ct,w,y);A.onBeforeShadow(a,A,R,C,z,mt,Y),a.renderBufferDirect(C,null,z,mt,A,Y),A.onAfterShadow(a,A,R,C,z,mt,Y)}}}else if(G.visible){const W=v(A,G,w,y);A.onBeforeShadow(a,A,R,C,z,W,null),a.renderBufferDirect(C,null,z,W,A,null),A.onAfterShadow(a,A,R,C,z,W,null)}}const I=A.children;for(let z=0,G=I.length;z<G;z++)M(I[z],R,C,w,y)}function T(A){A.target.removeEventListener("dispose",T);for(const C in c){const w=c[C],y=A.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const Ag={[ro]:oo,[lo]:uo,[co]:fo,[xs]:ho,[oo]:ro,[uo]:lo,[fo]:co,[ho]:xs};function Rg(a,t){function e(){let U=!1;const ot=new Se;let ht=null;const Mt=new Se(0,0,0,0);return{setMask:function(st){ht!==st&&!U&&(a.colorMask(st,st,st,st),ht=st)},setLocked:function(st){U=st},setClear:function(st,et,bt,qt,Ee){Ee===!0&&(st*=qt,et*=qt,bt*=qt),ot.set(st,et,bt,qt),Mt.equals(ot)===!1&&(a.clearColor(st,et,bt,qt),Mt.copy(ot))},reset:function(){U=!1,ht=null,Mt.set(-1,0,0,0)}}}function n(){let U=!1,ot=!1,ht=null,Mt=null,st=null;return{setReversed:function(et){if(ot!==et){const bt=t.get("EXT_clip_control");et?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),ot=et;const qt=st;st=null,this.setClear(qt)}},getReversed:function(){return ot},setTest:function(et){et?it(a.DEPTH_TEST):yt(a.DEPTH_TEST)},setMask:function(et){ht!==et&&!U&&(a.depthMask(et),ht=et)},setFunc:function(et){if(ot&&(et=Ag[et]),Mt!==et){switch(et){case ro:a.depthFunc(a.NEVER);break;case oo:a.depthFunc(a.ALWAYS);break;case lo:a.depthFunc(a.LESS);break;case xs:a.depthFunc(a.LEQUAL);break;case co:a.depthFunc(a.EQUAL);break;case ho:a.depthFunc(a.GEQUAL);break;case uo:a.depthFunc(a.GREATER);break;case fo:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}Mt=et}},setLocked:function(et){U=et},setClear:function(et){st!==et&&(ot&&(et=1-et),a.clearDepth(et),st=et)},reset:function(){U=!1,ht=null,Mt=null,st=null,ot=!1}}}function s(){let U=!1,ot=null,ht=null,Mt=null,st=null,et=null,bt=null,qt=null,Ee=null;return{setTest:function(xe){U||(xe?it(a.STENCIL_TEST):yt(a.STENCIL_TEST))},setMask:function(xe){ot!==xe&&!U&&(a.stencilMask(xe),ot=xe)},setFunc:function(xe,qn,kn){(ht!==xe||Mt!==qn||st!==kn)&&(a.stencilFunc(xe,qn,kn),ht=xe,Mt=qn,st=kn)},setOp:function(xe,qn,kn){(et!==xe||bt!==qn||qt!==kn)&&(a.stencilOp(xe,qn,kn),et=xe,bt=qn,qt=kn)},setLocked:function(xe){U=xe},setClear:function(xe){Ee!==xe&&(a.clearStencil(xe),Ee=xe)},reset:function(){U=!1,ot=null,ht=null,Mt=null,st=null,et=null,bt=null,qt=null,Ee=null}}}const i=new e,r=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},h={},p=new WeakMap,d=[],g=null,x=!1,m=null,f=null,_=null,v=null,M=null,T=null,A=null,R=new K(0,0,0),C=0,w=!1,y=null,P=null,I=null,z=null,G=null;const W=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,J=0;const Y=a.getParameter(a.VERSION);Y.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Y)[1]),Z=J>=1):Y.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),Z=J>=2);let ct=null,mt={};const Nt=a.getParameter(a.SCISSOR_BOX),ne=a.getParameter(a.VIEWPORT),Te=new Se().fromArray(Nt),Ce=new Se().fromArray(ne);function ge(U,ot,ht,Mt){const st=new Uint8Array(4),et=a.createTexture();a.bindTexture(U,et),a.texParameteri(U,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(U,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let bt=0;bt<ht;bt++)U===a.TEXTURE_3D||U===a.TEXTURE_2D_ARRAY?a.texImage3D(ot,0,a.RGBA,1,1,Mt,0,a.RGBA,a.UNSIGNED_BYTE,st):a.texImage2D(ot+bt,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,st);return et}const tt={};tt[a.TEXTURE_2D]=ge(a.TEXTURE_2D,a.TEXTURE_2D,1),tt[a.TEXTURE_CUBE_MAP]=ge(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[a.TEXTURE_2D_ARRAY]=ge(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),tt[a.TEXTURE_3D]=ge(a.TEXTURE_3D,a.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),it(a.DEPTH_TEST),r.setFunc(xs),Vt(!1),Et(Wl),it(a.CULL_FACE),Le(si);function it(U){u[U]!==!0&&(a.enable(U),u[U]=!0)}function yt(U){u[U]!==!1&&(a.disable(U),u[U]=!1)}function Yt(U,ot){return h[U]!==ot?(a.bindFramebuffer(U,ot),h[U]=ot,U===a.DRAW_FRAMEBUFFER&&(h[a.FRAMEBUFFER]=ot),U===a.FRAMEBUFFER&&(h[a.DRAW_FRAMEBUFFER]=ot),!0):!1}function It(U,ot){let ht=d,Mt=!1;if(U){ht=p.get(ot),ht===void 0&&(ht=[],p.set(ot,ht));const st=U.textures;if(ht.length!==st.length||ht[0]!==a.COLOR_ATTACHMENT0){for(let et=0,bt=st.length;et<bt;et++)ht[et]=a.COLOR_ATTACHMENT0+et;ht.length=st.length,Mt=!0}}else ht[0]!==a.BACK&&(ht[0]=a.BACK,Mt=!0);Mt&&a.drawBuffers(ht)}function le(U){return g!==U?(a.useProgram(U),g=U,!0):!1}const Je={[Di]:a.FUNC_ADD,[Iu]:a.FUNC_SUBTRACT,[Uu]:a.FUNC_REVERSE_SUBTRACT};Je[Nu]=a.MIN,Je[zu]=a.MAX;const D={[Fu]:a.ZERO,[ku]:a.ONE,[Bu]:a.SRC_COLOR,[so]:a.SRC_ALPHA,[Xu]:a.SRC_ALPHA_SATURATE,[Vu]:a.DST_COLOR,[Gu]:a.DST_ALPHA,[Ou]:a.ONE_MINUS_SRC_COLOR,[ao]:a.ONE_MINUS_SRC_ALPHA,[Wu]:a.ONE_MINUS_DST_COLOR,[Hu]:a.ONE_MINUS_DST_ALPHA,[Yu]:a.CONSTANT_COLOR,[qu]:a.ONE_MINUS_CONSTANT_COLOR,[Ku]:a.CONSTANT_ALPHA,[Zu]:a.ONE_MINUS_CONSTANT_ALPHA};function Le(U,ot,ht,Mt,st,et,bt,qt,Ee,xe){if(U===si){x===!0&&(yt(a.BLEND),x=!1);return}if(x===!1&&(it(a.BLEND),x=!0),U!==Du){if(U!==m||xe!==w){if((f!==Di||M!==Di)&&(a.blendEquation(a.FUNC_ADD),f=Di,M=Di),xe)switch(U){case Bi:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case je:a.blendFunc(a.ONE,a.ONE);break;case Xl:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Yl:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Bi:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case je:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case Xl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,v=null,T=null,A=null,R.set(0,0,0),C=0,m=U,w=xe}return}st=st||ot,et=et||ht,bt=bt||Mt,(ot!==f||st!==M)&&(a.blendEquationSeparate(Je[ot],Je[st]),f=ot,M=st),(ht!==_||Mt!==v||et!==T||bt!==A)&&(a.blendFuncSeparate(D[ht],D[Mt],D[et],D[bt]),_=ht,v=Mt,T=et,A=bt),(qt.equals(R)===!1||Ee!==C)&&(a.blendColor(qt.r,qt.g,qt.b,Ee),R.copy(qt),C=Ee),m=U,w=!1}function Kt(U,ot){U.side===He?yt(a.CULL_FACE):it(a.CULL_FACE);let ht=U.side===un;ot&&(ht=!ht),Vt(ht),U.blending===Bi&&U.transparent===!1?Le(si):Le(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),i.setMask(U.colorWrite);const Mt=U.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),At(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?it(a.SAMPLE_ALPHA_TO_COVERAGE):yt(a.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(U){y!==U&&(U?a.frontFace(a.CW):a.frontFace(a.CCW),y=U)}function Et(U){U!==Lu?(it(a.CULL_FACE),U!==P&&(U===Wl?a.cullFace(a.BACK):U===Pu?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):yt(a.CULL_FACE),P=U}function Pe(U){U!==I&&(Z&&a.lineWidth(U),I=U)}function At(U,ot,ht){U?(it(a.POLYGON_OFFSET_FILL),(z!==ot||G!==ht)&&(a.polygonOffset(ot,ht),z=ot,G=ht)):yt(a.POLYGON_OFFSET_FILL)}function $t(U){U?it(a.SCISSOR_TEST):yt(a.SCISSOR_TEST)}function Ke(U){U===void 0&&(U=a.TEXTURE0+W-1),ct!==U&&(a.activeTexture(U),ct=U)}function Oe(U,ot,ht){ht===void 0&&(ct===null?ht=a.TEXTURE0+W-1:ht=ct);let Mt=mt[ht];Mt===void 0&&(Mt={type:void 0,texture:void 0},mt[ht]=Mt),(Mt.type!==U||Mt.texture!==ot)&&(ct!==ht&&(a.activeTexture(ht),ct=ht),a.bindTexture(U,ot||tt[U]),Mt.type=U,Mt.texture=ot)}function L(){const U=mt[ct];U!==void 0&&U.type!==void 0&&(a.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{a.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function B(){try{a.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{a.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{a.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{a.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{a.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{a.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{a.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{a.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{a.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(U){Te.equals(U)===!1&&(a.scissor(U.x,U.y,U.z,U.w),Te.copy(U))}function Ht(U){Ce.equals(U)===!1&&(a.viewport(U.x,U.y,U.z,U.w),Ce.copy(U))}function Lt(U,ot){let ht=c.get(ot);ht===void 0&&(ht=new WeakMap,c.set(ot,ht));let Mt=ht.get(U);Mt===void 0&&(Mt=a.getUniformBlockIndex(ot,U.name),ht.set(U,Mt))}function dt(U,ot){const Mt=c.get(ot).get(U);l.get(ot)!==Mt&&(a.uniformBlockBinding(ot,Mt,U.__bindingPointIndex),l.set(ot,Mt))}function Zt(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),u={},ct=null,mt={},h={},p=new WeakMap,d=[],g=null,x=!1,m=null,f=null,_=null,v=null,M=null,T=null,A=null,R=new K(0,0,0),C=0,w=!1,y=null,P=null,I=null,z=null,G=null,Te.set(0,0,a.canvas.width,a.canvas.height),Ce.set(0,0,a.canvas.width,a.canvas.height),i.reset(),r.reset(),o.reset()}return{buffers:{color:i,depth:r,stencil:o},enable:it,disable:yt,bindFramebuffer:Yt,drawBuffers:It,useProgram:le,setBlending:Le,setMaterial:Kt,setFlipSided:Vt,setCullFace:Et,setLineWidth:Pe,setPolygonOffset:At,setScissorTest:$t,activeTexture:Ke,bindTexture:Oe,unbindTexture:L,compressedTexImage2D:S,compressedTexImage3D:B,texImage2D:Ct,texImage3D:rt,updateUBOMapping:Lt,uniformBlockBinding:dt,texStorage2D:lt,texStorage3D:Rt,texSubImage2D:Q,texSubImage3D:nt,compressedTexSubImage2D:j,compressedTexSubImage3D:Dt,scissor:pt,viewport:Ht,reset:Zt}}function Cg(a,t,e,n,s,i,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,u=new WeakMap;let h;const p=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,S){return d?new OffscreenCanvas(L,S):$a("canvas")}function x(L,S,B){let Q=1;const nt=Oe(L);if((nt.width>B||nt.height>B)&&(Q=B/Math.max(nt.width,nt.height)),Q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const j=Math.floor(Q*nt.width),Dt=Math.floor(Q*nt.height);h===void 0&&(h=g(j,Dt));const lt=S?g(j,Dt):h;return lt.width=j,lt.height=Dt,lt.getContext("2d").drawImage(L,0,0,j,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+j+"x"+Dt+")."),lt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),L;return L}function m(L){return L.generateMipmaps}function f(L){a.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?a.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function v(L,S,B,Q,nt=!1){if(L!==null){if(a[L]!==void 0)return a[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let j=S;if(S===a.RED&&(B===a.FLOAT&&(j=a.R32F),B===a.HALF_FLOAT&&(j=a.R16F),B===a.UNSIGNED_BYTE&&(j=a.R8)),S===a.RED_INTEGER&&(B===a.UNSIGNED_BYTE&&(j=a.R8UI),B===a.UNSIGNED_SHORT&&(j=a.R16UI),B===a.UNSIGNED_INT&&(j=a.R32UI),B===a.BYTE&&(j=a.R8I),B===a.SHORT&&(j=a.R16I),B===a.INT&&(j=a.R32I)),S===a.RG&&(B===a.FLOAT&&(j=a.RG32F),B===a.HALF_FLOAT&&(j=a.RG16F),B===a.UNSIGNED_BYTE&&(j=a.RG8)),S===a.RG_INTEGER&&(B===a.UNSIGNED_BYTE&&(j=a.RG8UI),B===a.UNSIGNED_SHORT&&(j=a.RG16UI),B===a.UNSIGNED_INT&&(j=a.RG32UI),B===a.BYTE&&(j=a.RG8I),B===a.SHORT&&(j=a.RG16I),B===a.INT&&(j=a.RG32I)),S===a.RGB_INTEGER&&(B===a.UNSIGNED_BYTE&&(j=a.RGB8UI),B===a.UNSIGNED_SHORT&&(j=a.RGB16UI),B===a.UNSIGNED_INT&&(j=a.RGB32UI),B===a.BYTE&&(j=a.RGB8I),B===a.SHORT&&(j=a.RGB16I),B===a.INT&&(j=a.RGB32I)),S===a.RGBA_INTEGER&&(B===a.UNSIGNED_BYTE&&(j=a.RGBA8UI),B===a.UNSIGNED_SHORT&&(j=a.RGBA16UI),B===a.UNSIGNED_INT&&(j=a.RGBA32UI),B===a.BYTE&&(j=a.RGBA8I),B===a.SHORT&&(j=a.RGBA16I),B===a.INT&&(j=a.RGBA32I)),S===a.RGB&&(B===a.UNSIGNED_INT_5_9_9_9_REV&&(j=a.RGB9_E5),B===a.UNSIGNED_INT_10F_11F_11F_REV&&(j=a.R11F_G11F_B10F)),S===a.RGBA){const Dt=nt?Za:ce.getTransfer(Q);B===a.FLOAT&&(j=a.RGBA32F),B===a.HALF_FLOAT&&(j=a.RGBA16F),B===a.UNSIGNED_BYTE&&(j=Dt===ve?a.SRGB8_ALPHA8:a.RGBA8),B===a.UNSIGNED_SHORT_4_4_4_4&&(j=a.RGBA4),B===a.UNSIGNED_SHORT_5_5_5_1&&(j=a.RGB5_A1)}return(j===a.R16F||j===a.R32F||j===a.RG16F||j===a.RG32F||j===a.RGBA16F||j===a.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function M(L,S){let B;return L?S===null||S===Gi||S===qs?B=a.DEPTH24_STENCIL8:S===Hn?B=a.DEPTH32F_STENCIL8:S===Ys&&(B=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Gi||S===qs?B=a.DEPTH_COMPONENT24:S===Hn?B=a.DEPTH_COMPONENT32F:S===Ys&&(B=a.DEPTH_COMPONENT16),B}function T(L,S){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==dn&&L.minFilter!==Gn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function A(L){const S=L.target;S.removeEventListener("dispose",A),C(S),S.isVideoTexture&&u.delete(S)}function R(L){const S=L.target;S.removeEventListener("dispose",R),y(S)}function C(L){const S=n.get(L);if(S.__webglInit===void 0)return;const B=L.source,Q=p.get(B);if(Q){const nt=Q[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&w(L),Object.keys(Q).length===0&&p.delete(B)}n.remove(L)}function w(L){const S=n.get(L);a.deleteTexture(S.__webglTexture);const B=L.source,Q=p.get(B);delete Q[S.__cacheKey],r.memory.textures--}function y(L){const S=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let nt=0;nt<S.__webglFramebuffer[Q].length;nt++)a.deleteFramebuffer(S.__webglFramebuffer[Q][nt]);else a.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&a.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)a.deleteFramebuffer(S.__webglFramebuffer[Q]);else a.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&a.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&a.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&a.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&a.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const B=L.textures;for(let Q=0,nt=B.length;Q<nt;Q++){const j=n.get(B[Q]);j.__webglTexture&&(a.deleteTexture(j.__webglTexture),r.memory.textures--),n.remove(B[Q])}n.remove(L)}let P=0;function I(){P=0}function z(){const L=P;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),P+=1,L}function G(L){const S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function W(L,S){const B=n.get(L);if(L.isVideoTexture&&$t(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&B.__version!==L.version){const Q=L.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(B,L,S);return}}else L.isExternalTexture&&(B.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(a.TEXTURE_2D,B.__webglTexture,a.TEXTURE0+S)}function Z(L,S){const B=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&B.__version!==L.version){tt(B,L,S);return}e.bindTexture(a.TEXTURE_2D_ARRAY,B.__webglTexture,a.TEXTURE0+S)}function J(L,S){const B=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&B.__version!==L.version){tt(B,L,S);return}e.bindTexture(a.TEXTURE_3D,B.__webglTexture,a.TEXTURE0+S)}function Y(L,S){const B=n.get(L);if(L.version>0&&B.__version!==L.version){it(B,L,S);return}e.bindTexture(a.TEXTURE_CUBE_MAP,B.__webglTexture,a.TEXTURE0+S)}const ct={[go]:a.REPEAT,[zi]:a.CLAMP_TO_EDGE,[xo]:a.MIRRORED_REPEAT},mt={[dn]:a.NEAREST,[Ju]:a.NEAREST_MIPMAP_NEAREST,[aa]:a.NEAREST_MIPMAP_LINEAR,[Gn]:a.LINEAR,[mr]:a.LINEAR_MIPMAP_NEAREST,[Fi]:a.LINEAR_MIPMAP_LINEAR},Nt={[nd]:a.NEVER,[ld]:a.ALWAYS,[id]:a.LESS,[Hh]:a.LEQUAL,[sd]:a.EQUAL,[od]:a.GEQUAL,[ad]:a.GREATER,[rd]:a.NOTEQUAL};function ne(L,S){if(S.type===Hn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Gn||S.magFilter===mr||S.magFilter===aa||S.magFilter===Fi||S.minFilter===Gn||S.minFilter===mr||S.minFilter===aa||S.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(L,a.TEXTURE_WRAP_S,ct[S.wrapS]),a.texParameteri(L,a.TEXTURE_WRAP_T,ct[S.wrapT]),(L===a.TEXTURE_3D||L===a.TEXTURE_2D_ARRAY)&&a.texParameteri(L,a.TEXTURE_WRAP_R,ct[S.wrapR]),a.texParameteri(L,a.TEXTURE_MAG_FILTER,mt[S.magFilter]),a.texParameteri(L,a.TEXTURE_MIN_FILTER,mt[S.minFilter]),S.compareFunction&&(a.texParameteri(L,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(L,a.TEXTURE_COMPARE_FUNC,Nt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===dn||S.minFilter!==aa&&S.minFilter!==Fi||S.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");a.texParameterf(L,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Te(L,S){let B=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",A));const Q=S.source;let nt=p.get(Q);nt===void 0&&(nt={},p.set(Q,nt));const j=G(S);if(j!==L.__cacheKey){nt[j]===void 0&&(nt[j]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,B=!0),nt[j].usedTimes++;const Dt=nt[L.__cacheKey];Dt!==void 0&&(nt[L.__cacheKey].usedTimes--,Dt.usedTimes===0&&w(S)),L.__cacheKey=j,L.__webglTexture=nt[j].texture}return B}function Ce(L,S,B){return Math.floor(Math.floor(L/B)/S)}function ge(L,S,B,Q){const j=L.updateRanges;if(j.length===0)e.texSubImage2D(a.TEXTURE_2D,0,0,0,S.width,S.height,B,Q,S.data);else{j.sort((rt,pt)=>rt.start-pt.start);let Dt=0;for(let rt=1;rt<j.length;rt++){const pt=j[Dt],Ht=j[rt],Lt=pt.start+pt.count,dt=Ce(Ht.start,S.width,4),Zt=Ce(pt.start,S.width,4);Ht.start<=Lt+1&&dt===Zt&&Ce(Ht.start+Ht.count-1,S.width,4)===dt?pt.count=Math.max(pt.count,Ht.start+Ht.count-pt.start):(++Dt,j[Dt]=Ht)}j.length=Dt+1;const lt=a.getParameter(a.UNPACK_ROW_LENGTH),Rt=a.getParameter(a.UNPACK_SKIP_PIXELS),Ct=a.getParameter(a.UNPACK_SKIP_ROWS);a.pixelStorei(a.UNPACK_ROW_LENGTH,S.width);for(let rt=0,pt=j.length;rt<pt;rt++){const Ht=j[rt],Lt=Math.floor(Ht.start/4),dt=Math.ceil(Ht.count/4),Zt=Lt%S.width,U=Math.floor(Lt/S.width),ot=dt,ht=1;a.pixelStorei(a.UNPACK_SKIP_PIXELS,Zt),a.pixelStorei(a.UNPACK_SKIP_ROWS,U),e.texSubImage2D(a.TEXTURE_2D,0,Zt,U,ot,ht,B,Q,S.data)}L.clearUpdateRanges(),a.pixelStorei(a.UNPACK_ROW_LENGTH,lt),a.pixelStorei(a.UNPACK_SKIP_PIXELS,Rt),a.pixelStorei(a.UNPACK_SKIP_ROWS,Ct)}}function tt(L,S,B){let Q=a.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=a.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=a.TEXTURE_3D);const nt=Te(L,S),j=S.source;e.bindTexture(Q,L.__webglTexture,a.TEXTURE0+B);const Dt=n.get(j);if(j.version!==Dt.__version||nt===!0){e.activeTexture(a.TEXTURE0+B);const lt=ce.getPrimaries(ce.workingColorSpace),Rt=S.colorSpace===mi?null:ce.getPrimaries(S.colorSpace),Ct=S.colorSpace===mi||lt===Rt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,S.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,S.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let rt=x(S.image,!1,s.maxTextureSize);rt=Ke(S,rt);const pt=i.convert(S.format,S.colorSpace),Ht=i.convert(S.type);let Lt=v(S.internalFormat,pt,Ht,S.colorSpace,S.isVideoTexture);ne(Q,S);let dt;const Zt=S.mipmaps,U=S.isVideoTexture!==!0,ot=Dt.__version===void 0||nt===!0,ht=j.dataReady,Mt=T(S,rt);if(S.isDepthTexture)Lt=M(S.format===Zs,S.type),ot&&(U?e.texStorage2D(a.TEXTURE_2D,1,Lt,rt.width,rt.height):e.texImage2D(a.TEXTURE_2D,0,Lt,rt.width,rt.height,0,pt,Ht,null));else if(S.isDataTexture)if(Zt.length>0){U&&ot&&e.texStorage2D(a.TEXTURE_2D,Mt,Lt,Zt[0].width,Zt[0].height);for(let st=0,et=Zt.length;st<et;st++)dt=Zt[st],U?ht&&e.texSubImage2D(a.TEXTURE_2D,st,0,0,dt.width,dt.height,pt,Ht,dt.data):e.texImage2D(a.TEXTURE_2D,st,Lt,dt.width,dt.height,0,pt,Ht,dt.data);S.generateMipmaps=!1}else U?(ot&&e.texStorage2D(a.TEXTURE_2D,Mt,Lt,rt.width,rt.height),ht&&ge(S,rt,pt,Ht)):e.texImage2D(a.TEXTURE_2D,0,Lt,rt.width,rt.height,0,pt,Ht,rt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&ot&&e.texStorage3D(a.TEXTURE_2D_ARRAY,Mt,Lt,Zt[0].width,Zt[0].height,rt.depth);for(let st=0,et=Zt.length;st<et;st++)if(dt=Zt[st],S.format!==Fn)if(pt!==null)if(U){if(ht)if(S.layerUpdates.size>0){const bt=Pc(dt.width,dt.height,S.format,S.type);for(const qt of S.layerUpdates){const Ee=dt.data.subarray(qt*bt/dt.data.BYTES_PER_ELEMENT,(qt+1)*bt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,st,0,0,qt,dt.width,dt.height,1,pt,Ee)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,st,0,0,0,dt.width,dt.height,rt.depth,pt,dt.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,st,Lt,dt.width,dt.height,rt.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ht&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,st,0,0,0,dt.width,dt.height,rt.depth,pt,Ht,dt.data):e.texImage3D(a.TEXTURE_2D_ARRAY,st,Lt,dt.width,dt.height,rt.depth,0,pt,Ht,dt.data)}else{U&&ot&&e.texStorage2D(a.TEXTURE_2D,Mt,Lt,Zt[0].width,Zt[0].height);for(let st=0,et=Zt.length;st<et;st++)dt=Zt[st],S.format!==Fn?pt!==null?U?ht&&e.compressedTexSubImage2D(a.TEXTURE_2D,st,0,0,dt.width,dt.height,pt,dt.data):e.compressedTexImage2D(a.TEXTURE_2D,st,Lt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ht&&e.texSubImage2D(a.TEXTURE_2D,st,0,0,dt.width,dt.height,pt,Ht,dt.data):e.texImage2D(a.TEXTURE_2D,st,Lt,dt.width,dt.height,0,pt,Ht,dt.data)}else if(S.isDataArrayTexture)if(U){if(ot&&e.texStorage3D(a.TEXTURE_2D_ARRAY,Mt,Lt,rt.width,rt.height,rt.depth),ht)if(S.layerUpdates.size>0){const st=Pc(rt.width,rt.height,S.format,S.type);for(const et of S.layerUpdates){const bt=rt.data.subarray(et*st/rt.data.BYTES_PER_ELEMENT,(et+1)*st/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,et,rt.width,rt.height,1,pt,Ht,bt)}S.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,pt,Ht,rt.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,Lt,rt.width,rt.height,rt.depth,0,pt,Ht,rt.data);else if(S.isData3DTexture)U?(ot&&e.texStorage3D(a.TEXTURE_3D,Mt,Lt,rt.width,rt.height,rt.depth),ht&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,pt,Ht,rt.data)):e.texImage3D(a.TEXTURE_3D,0,Lt,rt.width,rt.height,rt.depth,0,pt,Ht,rt.data);else if(S.isFramebufferTexture){if(ot)if(U)e.texStorage2D(a.TEXTURE_2D,Mt,Lt,rt.width,rt.height);else{let st=rt.width,et=rt.height;for(let bt=0;bt<Mt;bt++)e.texImage2D(a.TEXTURE_2D,bt,Lt,st,et,0,pt,Ht,null),st>>=1,et>>=1}}else if(Zt.length>0){if(U&&ot){const st=Oe(Zt[0]);e.texStorage2D(a.TEXTURE_2D,Mt,Lt,st.width,st.height)}for(let st=0,et=Zt.length;st<et;st++)dt=Zt[st],U?ht&&e.texSubImage2D(a.TEXTURE_2D,st,0,0,pt,Ht,dt):e.texImage2D(a.TEXTURE_2D,st,Lt,pt,Ht,dt);S.generateMipmaps=!1}else if(U){if(ot){const st=Oe(rt);e.texStorage2D(a.TEXTURE_2D,Mt,Lt,st.width,st.height)}ht&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,pt,Ht,rt)}else e.texImage2D(a.TEXTURE_2D,0,Lt,pt,Ht,rt);m(S)&&f(Q),Dt.__version=j.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function it(L,S,B){if(S.image.length!==6)return;const Q=Te(L,S),nt=S.source;e.bindTexture(a.TEXTURE_CUBE_MAP,L.__webglTexture,a.TEXTURE0+B);const j=n.get(nt);if(nt.version!==j.__version||Q===!0){e.activeTexture(a.TEXTURE0+B);const Dt=ce.getPrimaries(ce.workingColorSpace),lt=S.colorSpace===mi?null:ce.getPrimaries(S.colorSpace),Rt=S.colorSpace===mi||Dt===lt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,S.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,S.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const Ct=S.isCompressedTexture||S.image[0].isCompressedTexture,rt=S.image[0]&&S.image[0].isDataTexture,pt=[];for(let et=0;et<6;et++)!Ct&&!rt?pt[et]=x(S.image[et],!0,s.maxCubemapSize):pt[et]=rt?S.image[et].image:S.image[et],pt[et]=Ke(S,pt[et]);const Ht=pt[0],Lt=i.convert(S.format,S.colorSpace),dt=i.convert(S.type),Zt=v(S.internalFormat,Lt,dt,S.colorSpace),U=S.isVideoTexture!==!0,ot=j.__version===void 0||Q===!0,ht=nt.dataReady;let Mt=T(S,Ht);ne(a.TEXTURE_CUBE_MAP,S);let st;if(Ct){U&&ot&&e.texStorage2D(a.TEXTURE_CUBE_MAP,Mt,Zt,Ht.width,Ht.height);for(let et=0;et<6;et++){st=pt[et].mipmaps;for(let bt=0;bt<st.length;bt++){const qt=st[bt];S.format!==Fn?Lt!==null?U?ht&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,0,0,qt.width,qt.height,Lt,qt.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,Zt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ht&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,0,0,qt.width,qt.height,Lt,dt,qt.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,Zt,qt.width,qt.height,0,Lt,dt,qt.data)}}}else{if(st=S.mipmaps,U&&ot){st.length>0&&Mt++;const et=Oe(pt[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,Mt,Zt,et.width,et.height)}for(let et=0;et<6;et++)if(rt){U?ht&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,pt[et].width,pt[et].height,Lt,dt,pt[et].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Zt,pt[et].width,pt[et].height,0,Lt,dt,pt[et].data);for(let bt=0;bt<st.length;bt++){const Ee=st[bt].image[et].image;U?ht&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,0,0,Ee.width,Ee.height,Lt,dt,Ee.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,Zt,Ee.width,Ee.height,0,Lt,dt,Ee.data)}}else{U?ht&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Lt,dt,pt[et]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Zt,Lt,dt,pt[et]);for(let bt=0;bt<st.length;bt++){const qt=st[bt];U?ht&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,0,0,Lt,dt,qt.image[et]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,Zt,Lt,dt,qt.image[et])}}}m(S)&&f(a.TEXTURE_CUBE_MAP),j.__version=nt.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function yt(L,S,B,Q,nt,j){const Dt=i.convert(B.format,B.colorSpace),lt=i.convert(B.type),Rt=v(B.internalFormat,Dt,lt,B.colorSpace),Ct=n.get(S),rt=n.get(B);if(rt.__renderTarget=S,!Ct.__hasExternalTextures){const pt=Math.max(1,S.width>>j),Ht=Math.max(1,S.height>>j);nt===a.TEXTURE_3D||nt===a.TEXTURE_2D_ARRAY?e.texImage3D(nt,j,Rt,pt,Ht,S.depth,0,Dt,lt,null):e.texImage2D(nt,j,Rt,pt,Ht,0,Dt,lt,null)}e.bindFramebuffer(a.FRAMEBUFFER,L),At(S)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Q,nt,rt.__webglTexture,0,Pe(S)):(nt===a.TEXTURE_2D||nt>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,Q,nt,rt.__webglTexture,j),e.bindFramebuffer(a.FRAMEBUFFER,null)}function Yt(L,S,B){if(a.bindRenderbuffer(a.RENDERBUFFER,L),S.depthBuffer){const Q=S.depthTexture,nt=Q&&Q.isDepthTexture?Q.type:null,j=M(S.stencilBuffer,nt),Dt=S.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,lt=Pe(S);At(S)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,lt,j,S.width,S.height):B?a.renderbufferStorageMultisample(a.RENDERBUFFER,lt,j,S.width,S.height):a.renderbufferStorage(a.RENDERBUFFER,j,S.width,S.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Dt,a.RENDERBUFFER,L)}else{const Q=S.textures;for(let nt=0;nt<Q.length;nt++){const j=Q[nt],Dt=i.convert(j.format,j.colorSpace),lt=i.convert(j.type),Rt=v(j.internalFormat,Dt,lt,j.colorSpace),Ct=Pe(S);B&&At(S)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,Ct,Rt,S.width,S.height):At(S)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Ct,Rt,S.width,S.height):a.renderbufferStorage(a.RENDERBUFFER,Rt,S.width,S.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function It(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(a.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(S.depthTexture);Q.__renderTarget=S,(!Q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);const nt=Q.__webglTexture,j=Pe(S);if(S.depthTexture.format===Ks)At(S)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,nt,0,j):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,nt,0);else if(S.depthTexture.format===Zs)At(S)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,nt,0,j):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function le(L){const S=n.get(L),B=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){const Q=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Q){const nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Q.removeEventListener("dispose",nt)};Q.addEventListener("dispose",nt),S.__depthDisposeCallback=nt}S.__boundDepthTexture=Q}if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const Q=L.texture.mipmaps;Q&&Q.length>0?It(S.__webglFramebuffer[0],L):It(S.__webglFramebuffer,L)}else if(B){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(a.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]===void 0)S.__webglDepthbuffer[Q]=a.createRenderbuffer(),Yt(S.__webglDepthbuffer[Q],L,!1);else{const nt=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[Q];a.bindRenderbuffer(a.RENDERBUFFER,j),a.framebufferRenderbuffer(a.FRAMEBUFFER,nt,a.RENDERBUFFER,j)}}else{const Q=L.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(a.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(a.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=a.createRenderbuffer(),Yt(S.__webglDepthbuffer,L,!1);else{const nt=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,j),a.framebufferRenderbuffer(a.FRAMEBUFFER,nt,a.RENDERBUFFER,j)}}e.bindFramebuffer(a.FRAMEBUFFER,null)}function Je(L,S,B){const Q=n.get(L);S!==void 0&&yt(Q.__webglFramebuffer,L,L.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),B!==void 0&&le(L)}function D(L){const S=L.texture,B=n.get(L),Q=n.get(S);L.addEventListener("dispose",R);const nt=L.textures,j=L.isWebGLCubeRenderTarget===!0,Dt=nt.length>1;if(Dt||(Q.__webglTexture===void 0&&(Q.__webglTexture=a.createTexture()),Q.__version=S.version,r.memory.textures++),j){B.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[lt]=[];for(let Rt=0;Rt<S.mipmaps.length;Rt++)B.__webglFramebuffer[lt][Rt]=a.createFramebuffer()}else B.__webglFramebuffer[lt]=a.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let lt=0;lt<S.mipmaps.length;lt++)B.__webglFramebuffer[lt]=a.createFramebuffer()}else B.__webglFramebuffer=a.createFramebuffer();if(Dt)for(let lt=0,Rt=nt.length;lt<Rt;lt++){const Ct=n.get(nt[lt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=a.createTexture(),r.memory.textures++)}if(L.samples>0&&At(L)===!1){B.__webglMultisampledFramebuffer=a.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let lt=0;lt<nt.length;lt++){const Rt=nt[lt];B.__webglColorRenderbuffer[lt]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,B.__webglColorRenderbuffer[lt]);const Ct=i.convert(Rt.format,Rt.colorSpace),rt=i.convert(Rt.type),pt=v(Rt.internalFormat,Ct,rt,Rt.colorSpace,L.isXRRenderTarget===!0),Ht=Pe(L);a.renderbufferStorageMultisample(a.RENDERBUFFER,Ht,pt,L.width,L.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+lt,a.RENDERBUFFER,B.__webglColorRenderbuffer[lt])}a.bindRenderbuffer(a.RENDERBUFFER,null),L.depthBuffer&&(B.__webglDepthRenderbuffer=a.createRenderbuffer(),Yt(B.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(j){e.bindTexture(a.TEXTURE_CUBE_MAP,Q.__webglTexture),ne(a.TEXTURE_CUBE_MAP,S);for(let lt=0;lt<6;lt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)yt(B.__webglFramebuffer[lt][Rt],L,S,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Rt);else yt(B.__webglFramebuffer[lt],L,S,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(S)&&f(a.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let lt=0,Rt=nt.length;lt<Rt;lt++){const Ct=nt[lt],rt=n.get(Ct);let pt=a.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pt=L.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(pt,rt.__webglTexture),ne(pt,Ct),yt(B.__webglFramebuffer,L,Ct,a.COLOR_ATTACHMENT0+lt,pt,0),m(Ct)&&f(pt)}e.unbindTexture()}else{let lt=a.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(lt=L.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(lt,Q.__webglTexture),ne(lt,S),S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)yt(B.__webglFramebuffer[Rt],L,S,a.COLOR_ATTACHMENT0,lt,Rt);else yt(B.__webglFramebuffer,L,S,a.COLOR_ATTACHMENT0,lt,0);m(S)&&f(lt),e.unbindTexture()}L.depthBuffer&&le(L)}function Le(L){const S=L.textures;for(let B=0,Q=S.length;B<Q;B++){const nt=S[B];if(m(nt)){const j=_(L),Dt=n.get(nt).__webglTexture;e.bindTexture(j,Dt),f(j),e.unbindTexture()}}}const Kt=[],Vt=[];function Et(L){if(L.samples>0){if(At(L)===!1){const S=L.textures,B=L.width,Q=L.height;let nt=a.COLOR_BUFFER_BIT;const j=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Dt=n.get(L),lt=S.length>1;if(lt)for(let Ct=0;Ct<S.length;Ct++)e.bindFramebuffer(a.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ct,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,Dt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ct,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);const Rt=L.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ct=0;Ct<S.length;Ct++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(nt|=a.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(nt|=a.STENCIL_BUFFER_BIT)),lt){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const rt=n.get(S[Ct]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,rt,0)}a.blitFramebuffer(0,0,B,Q,0,0,B,Q,nt,a.NEAREST),l===!0&&(Kt.length=0,Vt.length=0,Kt.push(a.COLOR_ATTACHMENT0+Ct),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Kt.push(j),Vt.push(j),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,Vt)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),lt)for(let Ct=0;Ct<S.length;Ct++){e.bindFramebuffer(a.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ct,a.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const rt=n.get(S[Ct]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,Dt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ct,a.TEXTURE_2D,rt,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const S=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[S])}}}function Pe(L){return Math.min(s.maxSamples,L.samples)}function At(L){const S=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function $t(L){const S=r.render.frame;u.get(L)!==S&&(u.set(L,S),L.update())}function Ke(L,S){const B=L.colorSpace,Q=L.format,nt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||B!==Ms&&B!==mi&&(ce.getTransfer(B)===ve?(Q!==Fn||nt!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function Oe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=I,this.setTexture2D=W,this.setTexture2DArray=Z,this.setTexture3D=J,this.setTextureCube=Y,this.rebindTextures=Je,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=At}function Lg(a,t){function e(n,s=mi){let i;const r=ce.getTransfer(s);if(n===Yn)return a.UNSIGNED_BYTE;if(n===dl)return a.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return a.UNSIGNED_SHORT_5_5_5_1;if(n===Fh)return a.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return a.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nh)return a.BYTE;if(n===zh)return a.SHORT;if(n===Ys)return a.UNSIGNED_SHORT;if(n===ul)return a.INT;if(n===Gi)return a.UNSIGNED_INT;if(n===Hn)return a.FLOAT;if(n===Xn)return a.HALF_FLOAT;if(n===Bh)return a.ALPHA;if(n===Oh)return a.RGB;if(n===Fn)return a.RGBA;if(n===Ks)return a.DEPTH_COMPONENT;if(n===Zs)return a.DEPTH_STENCIL;if(n===pl)return a.RED;if(n===ml)return a.RED_INTEGER;if(n===Gh)return a.RG;if(n===gl)return a.RG_INTEGER;if(n===xl)return a.RGBA_INTEGER;if(n===Ha||n===Va||n===Wa||n===Xa)if(r===ve)if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i!==null){if(n===Ha)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Va)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wa)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get("WEBGL_compressed_texture_s3tc"),i!==null){if(n===Ha)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Va)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wa)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_o||n===vo||n===Mo||n===yo)if(i=t.get("WEBGL_compressed_texture_pvrtc"),i!==null){if(n===_o)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vo)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mo)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yo)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===So||n===wo||n===bo)if(i=t.get("WEBGL_compressed_texture_etc"),i!==null){if(n===So||n===wo)return r===ve?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===bo)return r===ve?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===To||n===Eo||n===Ao||n===Ro||n===Co||n===Lo||n===Po||n===Do||n===Io||n===Uo||n===No||n===zo||n===Fo||n===ko)if(i=t.get("WEBGL_compressed_texture_astc"),i!==null){if(n===To)return r===ve?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eo)return r===ve?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ao)return r===ve?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return r===ve?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Co)return r===ve?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lo)return r===ve?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Po)return r===ve?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Do)return r===ve?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Io)return r===ve?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uo)return r===ve?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===No)return r===ve?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zo)return r===ve?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fo)return r===ve?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ko)return r===ve?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bo||n===Oo||n===Go)if(i=t.get("EXT_texture_compression_bptc"),i!==null){if(n===Bo)return r===ve?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oo)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Go)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ho||n===Vo||n===Wo||n===Xo)if(i=t.get("EXT_texture_compression_rgtc"),i!==null){if(n===Ho)return i.COMPRESSED_RED_RGTC1_EXT;if(n===Vo)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wo)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xo)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?a.UNSIGNED_INT_24_8:a[n]!==void 0?a[n]:null}return{convert:e}}const Pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dg=`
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

}`;class Ig{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new tu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ne({vertexShader:Pg,fragmentShader:Dg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ug extends bs{constructor(t,e){super();const n=this;let s=null,i=1,r=null,o="local-floor",l=1,c=null,u=null,h=null,p=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",m=new Ig,f={},_=e.getContextAttributes();let v=null,M=null;const T=[],A=[],R=new Pt;let C=null;const w=new yn;w.viewport=new Se;const y=new yn;y.viewport=new Se;const P=[w,y],I=new Jd;let z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let it=T[tt];return it===void 0&&(it=new kr,T[tt]=it),it.getTargetRaySpace()},this.getControllerGrip=function(tt){let it=T[tt];return it===void 0&&(it=new kr,T[tt]=it),it.getGripSpace()},this.getHand=function(tt){let it=T[tt];return it===void 0&&(it=new kr,T[tt]=it),it.getHandSpace()};function W(tt){const it=A.indexOf(tt.inputSource);if(it===-1)return;const yt=T[it];yt!==void 0&&(yt.update(tt.inputSource,tt.frame,c||r),yt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function Z(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",J);for(let tt=0;tt<T.length;tt++){const it=A[tt];it!==null&&(A[tt]=null,T[tt].disconnect(it))}z=null,G=null,m.reset();for(const tt in f)delete f[tt];t.setRenderTarget(v),d=null,p=null,h=null,s=null,M=null,ge.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){i=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Yt=null,It=null;_.depth&&(It=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=_.stencil?Zs:Ks,Yt=_.stencil?qs:Gi);const le={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:i};h=this.getBinding(),p=h.createProjectionLayer(le),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new Cn(p.textureWidth,p.textureHeight,{format:Fn,type:Yn,depthTexture:new Qh(p.textureWidth,p.textureHeight,Yt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const yt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};d=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Cn(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),ge.setContext(s),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(tt){for(let it=0;it<tt.removed.length;it++){const yt=tt.removed[it],Yt=A.indexOf(yt);Yt>=0&&(A[Yt]=null,T[Yt].disconnect(yt))}for(let it=0;it<tt.added.length;it++){const yt=tt.added[it];let Yt=A.indexOf(yt);if(Yt===-1){for(let le=0;le<T.length;le++)if(le>=A.length){A.push(yt),Yt=le;break}else if(A[le]===null){A[le]=yt,Yt=le;break}if(Yt===-1)break}const It=T[Yt];It&&It.connect(yt)}}const Y=new E,ct=new E;function mt(tt,it,yt){Y.setFromMatrixPosition(it.matrixWorld),ct.setFromMatrixPosition(yt.matrixWorld);const Yt=Y.distanceTo(ct),It=it.projectionMatrix.elements,le=yt.projectionMatrix.elements,Je=It[14]/(It[10]-1),D=It[14]/(It[10]+1),Le=(It[9]+1)/It[5],Kt=(It[9]-1)/It[5],Vt=(It[8]-1)/It[0],Et=(le[8]+1)/le[0],Pe=Je*Vt,At=Je*Et,$t=Yt/(-Vt+Et),Ke=$t*-Vt;if(it.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Ke),tt.translateZ($t),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),It[10]===-1)tt.projectionMatrix.copy(it.projectionMatrix),tt.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Oe=Je+$t,L=D+$t,S=Pe-Ke,B=At+(Yt-Ke),Q=Le*D/L*Oe,nt=Kt*D/L*Oe;tt.projectionMatrix.makePerspective(S,B,Q,nt,Oe,L),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function Nt(tt,it){it===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(it.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let it=tt.near,yt=tt.far;m.texture!==null&&(m.depthNear>0&&(it=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),I.near=y.near=w.near=it,I.far=y.far=w.far=yt,(z!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),z=I.near,G=I.far),I.layers.mask=tt.layers.mask|6,w.layers.mask=I.layers.mask&3,y.layers.mask=I.layers.mask&5;const Yt=tt.parent,It=I.cameras;Nt(I,Yt);for(let le=0;le<It.length;le++)Nt(It[le],Yt);It.length===2?mt(I,w,y):I.projectionMatrix.copy(w.projectionMatrix),ne(tt,I,Yt)};function ne(tt,it,yt){yt===null?tt.matrix.copy(it.matrixWorld):(tt.matrix.copy(yt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(it.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(it.projectionMatrix),tt.projectionMatrixInverse.copy(it.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=qo*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(tt){l=tt,p!==null&&(p.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(tt){return f[tt]};let Te=null;function Ce(tt,it){if(u=it.getViewerPose(c||r),g=it,u!==null){const yt=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Yt=!1;yt.length!==I.cameras.length&&(I.cameras.length=0,Yt=!0);for(let D=0;D<yt.length;D++){const Le=yt[D];let Kt=null;if(d!==null)Kt=d.getViewport(Le);else{const Et=h.getViewSubImage(p,Le);Kt=Et.viewport,D===0&&(t.setRenderTargetTextures(M,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(M))}let Vt=P[D];Vt===void 0&&(Vt=new yn,Vt.layers.enable(D),Vt.viewport=new Se,P[D]=Vt),Vt.matrix.fromArray(Le.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Le.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),D===0&&(I.matrix.copy(Vt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Yt===!0&&I.cameras.push(Vt)}const It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();const D=h.getDepthInformation(yt[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(It&&It.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let D=0;D<yt.length;D++){const Le=yt[D].camera;if(Le){let Kt=f[Le];Kt||(Kt=new tu,f[Le]=Kt);const Vt=h.getCameraImage(Le);Kt.sourceTexture=Vt}}}}for(let yt=0;yt<T.length;yt++){const Yt=A[yt],It=T[yt];Yt!==null&&It!==void 0&&It.update(Yt,it,c||r)}Te&&Te(tt,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}const ge=new nu;ge.setAnimationLoop(Ce),this.setAnimationLoop=function(tt){Te=tt},this.dispose=function(){}}}const Ri=new Ln,Ng=new me;function zg(a,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Kh(a)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,_,v,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?i(m,f):f.isMeshToonMaterial?(i(m,f),h(m,f)):f.isMeshPhongMaterial?(i(m,f),u(m,f)):f.isMeshStandardMaterial?(i(m,f),p(m,f),f.isMeshPhysicalMaterial&&d(m,f,M)):f.isMeshMatcapMaterial?(i(m,f),g(m,f)):f.isMeshDepthMaterial?i(m,f):f.isMeshDistanceMaterial?(i(m,f),x(m,f)):f.isMeshNormalMaterial?i(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,_,v):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function i(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===un&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===un&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const _=t.get(f),v=_.envMap,M=_.envMapRotation;v&&(m.envMap.value=v,Ri.copy(M),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),m.envMapRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(Ri)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,_,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*_,m.scale.value=v*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,_){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===un&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const _=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fg(a,t,e,n){let s={},i={},r=[];const o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){const M=v.program;n.uniformBlockBinding(_,M)}function c(_,v){let M=s[_.id];M===void 0&&(g(_),M=u(_),s[_.id]=M,_.addEventListener("dispose",m));const T=v.program;n.updateUBOMapping(_,T);const A=t.render.frame;i[_.id]!==A&&(p(_),i[_.id]=A)}function u(_){const v=h();_.__bindingPointIndex=v;const M=a.createBuffer(),T=_.__size,A=_.usage;return a.bindBuffer(a.UNIFORM_BUFFER,M),a.bufferData(a.UNIFORM_BUFFER,T,A),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,v,M),M}function h(){for(let _=0;_<o;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){const v=s[_.id],M=_.uniforms,T=_.__cache;a.bindBuffer(a.UNIFORM_BUFFER,v);for(let A=0,R=M.length;A<R;A++){const C=Array.isArray(M[A])?M[A]:[M[A]];for(let w=0,y=C.length;w<y;w++){const P=C[w];if(d(P,A,w,T)===!0){const I=P.__offset,z=Array.isArray(P.value)?P.value:[P.value];let G=0;for(let W=0;W<z.length;W++){const Z=z[W],J=x(Z);typeof Z=="number"||typeof Z=="boolean"?(P.__data[0]=Z,a.bufferSubData(a.UNIFORM_BUFFER,I+G,P.__data)):Z.isMatrix3?(P.__data[0]=Z.elements[0],P.__data[1]=Z.elements[1],P.__data[2]=Z.elements[2],P.__data[3]=0,P.__data[4]=Z.elements[3],P.__data[5]=Z.elements[4],P.__data[6]=Z.elements[5],P.__data[7]=0,P.__data[8]=Z.elements[6],P.__data[9]=Z.elements[7],P.__data[10]=Z.elements[8],P.__data[11]=0):(Z.toArray(P.__data,G),G+=J.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,I,P.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function d(_,v,M,T){const A=_.value,R=v+"_"+M;if(T[R]===void 0)return typeof A=="number"||typeof A=="boolean"?T[R]=A:T[R]=A.clone(),!0;{const C=T[R];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return T[R]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(_){const v=_.uniforms;let M=0;const T=16;for(let R=0,C=v.length;R<C;R++){const w=Array.isArray(v[R])?v[R]:[v[R]];for(let y=0,P=w.length;y<P;y++){const I=w[y],z=Array.isArray(I.value)?I.value:[I.value];for(let G=0,W=z.length;G<W;G++){const Z=z[G],J=x(Z),Y=M%T,ct=Y%J.boundary,mt=Y+ct;M+=ct,mt!==0&&T-mt<J.storage&&(M+=T-mt),I.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=M,M+=J.storage}}}const A=M%T;return A>0&&(M+=T-A),_.__size=M,_.__cache={},this}function x(_){const v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){const v=_.target;v.removeEventListener("dispose",m);const M=r.indexOf(v.__bindingPointIndex);r.splice(M,1),a.deleteBuffer(s[v.id]),delete s[v.id],delete i[v.id]}function f(){for(const _ in s)a.deleteBuffer(s[_]);r=[],s={},i={}}return{bind:l,update:c,dispose:f}}class kg{constructor(t={}){const{canvas:e=hd(),context:n=null,depth:s=!0,stencil:i=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,f=null;const _=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let T=!1;this._outputColorSpace=nn;let A=0,R=0,C=null,w=-1,y=null;const P=new Se,I=new Se;let z=null;const G=new K(0);let W=0,Z=e.width,J=e.height,Y=1,ct=null,mt=null;const Nt=new Se(0,0,Z,J),ne=new Se(0,0,Z,J);let Te=!1;const Ce=new Sl;let ge=!1,tt=!1;const it=new me,yt=new E,Yt=new Se,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function Je(){return C===null?Y:1}let D=n;function Le(b,N){return e.getContext(b,N)}try{const b={alpha:!0,depth:s,stencil:i,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ll}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",st,!1),D===null){const N="webgl2";if(D=Le(N,b),D===null)throw Le(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Kt,Vt,Et,Pe,At,$t,Ke,Oe,L,S,B,Q,nt,j,Dt,lt,Rt,Ct,rt,pt,Ht,Lt,dt,Zt;function U(){Kt=new Kp(D),Kt.init(),Lt=new Lg(D,Kt),Vt=new Gp(D,Kt,t,Lt),Et=new Rg(D,Kt),Vt.reversedDepthBuffer&&p&&Et.buffers.depth.setReversed(!0),Pe=new $p(D),At=new mg,$t=new Cg(D,Kt,Et,At,Vt,Lt,Pe),Ke=new Vp(M),Oe=new qp(M),L=new nf(D),dt=new Bp(D,L),S=new Zp(D,L,Pe,dt),B=new Qp(D,S,L,Pe),rt=new Jp(D,Vt,$t),lt=new Hp(At),Q=new pg(M,Ke,Oe,Kt,Vt,dt,lt),nt=new zg(M,At),j=new xg,Dt=new wg(Kt),Ct=new kp(M,Ke,Oe,Et,B,d,l),Rt=new Eg(M,B,Vt),Zt=new Fg(D,Pe,Vt,Et),pt=new Op(D,Kt,Pe),Ht=new jp(D,Kt,Pe),Pe.programs=Q.programs,M.capabilities=Vt,M.extensions=Kt,M.properties=At,M.renderLists=j,M.shadowMap=Rt,M.state=Et,M.info=Pe}U();const ot=new Ug(M,D);this.xr=ot,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const b=Kt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Kt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(b){b!==void 0&&(Y=b,this.setSize(Z,J,!1))},this.getSize=function(b){return b.set(Z,J)},this.setSize=function(b,N,H=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=b,J=N,e.width=Math.floor(b*Y),e.height=Math.floor(N*Y),H===!0&&(e.style.width=b+"px",e.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(Z*Y,J*Y).floor()},this.setDrawingBufferSize=function(b,N,H){Z=b,J=N,Y=H,e.width=Math.floor(b*H),e.height=Math.floor(N*H),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(Nt)},this.setViewport=function(b,N,H,V){b.isVector4?Nt.set(b.x,b.y,b.z,b.w):Nt.set(b,N,H,V),Et.viewport(P.copy(Nt).multiplyScalar(Y).round())},this.getScissor=function(b){return b.copy(ne)},this.setScissor=function(b,N,H,V){b.isVector4?ne.set(b.x,b.y,b.z,b.w):ne.set(b,N,H,V),Et.scissor(I.copy(ne).multiplyScalar(Y).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(b){Et.setScissorTest(Te=b)},this.setOpaqueSort=function(b){ct=b},this.setTransparentSort=function(b){mt=b},this.getClearColor=function(b){return b.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,H=!0){let V=0;if(b){let F=!1;if(C!==null){const at=C.texture.format;F=at===xl||at===gl||at===ml}if(F){const at=C.texture.type,ft=at===Yn||at===Gi||at===Ys||at===qs||at===dl||at===fl,St=Ct.getClearColor(),vt=Ct.getClearAlpha(),Gt=St.r,Wt=St.g,zt=St.b;ft?(g[0]=Gt,g[1]=Wt,g[2]=zt,g[3]=vt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Gt,x[1]=Wt,x[2]=zt,x[3]=vt,D.clearBufferiv(D.COLOR,0,x))}else V|=D.COLOR_BUFFER_BIT}N&&(V|=D.DEPTH_BUFFER_BIT),H&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Ct.dispose(),j.dispose(),Dt.dispose(),At.dispose(),Ke.dispose(),Oe.dispose(),B.dispose(),dt.dispose(),Zt.dispose(),Q.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",kn),ot.removeEventListener("sessionend",kl),yi.stop()};function ht(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const b=Pe.autoReset,N=Rt.enabled,H=Rt.autoUpdate,V=Rt.needsUpdate,F=Rt.type;U(),Pe.autoReset=b,Rt.enabled=N,Rt.autoUpdate=H,Rt.needsUpdate=V,Rt.type=F}function st(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function et(b){const N=b.target;N.removeEventListener("dispose",et),bt(N)}function bt(b){qt(b),At.remove(b)}function qt(b){const N=At.get(b).programs;N!==void 0&&(N.forEach(function(H){Q.releaseProgram(H)}),b.isShaderMaterial&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,H,V,F,at){N===null&&(N=It);const ft=F.isMesh&&F.matrixWorld.determinant()<0,St=bu(b,N,H,V,F);Et.setMaterial(V,ft);let vt=H.index,Gt=1;if(V.wireframe===!0){if(vt=S.getWireframeAttribute(H),vt===void 0)return;Gt=2}const Wt=H.drawRange,zt=H.attributes.position;let ae=Wt.start*Gt,Me=(Wt.start+Wt.count)*Gt;at!==null&&(ae=Math.max(ae,at.start*Gt),Me=Math.min(Me,(at.start+at.count)*Gt)),vt!==null?(ae=Math.max(ae,0),Me=Math.min(Me,vt.count)):zt!=null&&(ae=Math.max(ae,0),Me=Math.min(Me,zt.count));const ze=Me-ae;if(ze<0||ze===1/0)return;dt.setup(F,V,St,H,vt);let Ae,we=pt;if(vt!==null&&(Ae=L.get(vt),we=Ht,we.setIndex(Ae)),F.isMesh)V.wireframe===!0?(Et.setLineWidth(V.wireframeLinewidth*Je()),we.setMode(D.LINES)):we.setMode(D.TRIANGLES);else if(F.isLine){let Ft=V.linewidth;Ft===void 0&&(Ft=1),Et.setLineWidth(Ft*Je()),F.isLineSegments?we.setMode(D.LINES):F.isLineLoop?we.setMode(D.LINE_LOOP):we.setMode(D.LINE_STRIP)}else F.isPoints?we.setMode(D.POINTS):F.isSprite&&we.setMode(D.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))we.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Ft=F._multiDrawStarts,Ie=F._multiDrawCounts,ue=F._multiDrawCount,mn=vt?L.get(vt).bytesPerElement:1,Wi=At.get(V).currentProgram.getUniforms();for(let gn=0;gn<ue;gn++)Wi.setValue(D,"_gl_DrawID",gn),we.render(Ft[gn]/mn,Ie[gn])}else if(F.isInstancedMesh)we.renderInstances(ae,ze,F.count);else if(H.isInstancedBufferGeometry){const Ft=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ie=Math.min(H.instanceCount,Ft);we.renderInstances(ae,ze,Ie)}else we.render(ae,ze)};function Ee(b,N,H){b.transparent===!0&&b.side===He&&b.forceSinglePass===!1?(b.side=un,b.needsUpdate=!0,sa(b,N,H),b.side=_i,b.needsUpdate=!0,sa(b,N,H),b.side=He):sa(b,N,H)}this.compile=function(b,N,H=null){H===null&&(H=b),f=Dt.get(H),f.init(N),v.push(f),H.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),b!==H&&b.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();const V=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const at=F.material;if(at)if(Array.isArray(at))for(let ft=0;ft<at.length;ft++){const St=at[ft];Ee(St,H,F),V.add(St)}else Ee(at,H,F),V.add(at)}),f=v.pop(),V},this.compileAsync=function(b,N,H=null){const V=this.compile(b,N,H);return new Promise(F=>{function at(){if(V.forEach(function(ft){At.get(ft).currentProgram.isReady()&&V.delete(ft)}),V.size===0){F(b);return}setTimeout(at,10)}Kt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let xe=null;function qn(b){xe&&xe(b)}function kn(){yi.stop()}function kl(){yi.start()}const yi=new nu;yi.setAnimationLoop(qn),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(b){xe=b,ot.setAnimationLoop(b),b===null?yi.stop():yi.start()},ot.addEventListener("sessionstart",kn),ot.addEventListener("sessionend",kl),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(N),N=ot.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,N,C),f=Dt.get(b,v.length),f.init(N),v.push(f),it.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Ce.setFromProjectionMatrix(it,Vn,N.reversedDepth),tt=this.localClippingEnabled,ge=lt.init(this.clippingPlanes,tt),m=j.get(b,_.length),m.init(),_.push(m),ot.enabled===!0&&ot.isPresenting===!0){const at=M.xr.getDepthSensingMesh();at!==null&&fr(at,N,-1/0,M.sortObjects)}fr(b,N,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ct,mt),le=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,le&&Ct.addToRenderList(m,b),this.info.render.frame++,ge===!0&&lt.beginShadows();const H=f.state.shadowsArray;Rt.render(H,b,N),ge===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,F=m.transmissive;if(f.setupLights(),N.isArrayCamera){const at=N.cameras;if(F.length>0)for(let ft=0,St=at.length;ft<St;ft++){const vt=at[ft];Ol(V,F,b,vt)}le&&Ct.render(b);for(let ft=0,St=at.length;ft<St;ft++){const vt=at[ft];Bl(m,b,vt,vt.viewport)}}else F.length>0&&Ol(V,F,b,N),le&&Ct.render(b),Bl(m,b,N);C!==null&&R===0&&($t.updateMultisampleRenderTarget(C),$t.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(M,b,N),dt.resetDefaultState(),w=-1,y=null,v.pop(),v.length>0?(f=v[v.length-1],ge===!0&&lt.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function fr(b,N,H,V){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Ce.intersectsSprite(b)){V&&Yt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(it);const ft=B.update(b),St=b.material;St.visible&&m.push(b,ft,St,H,Yt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Ce.intersectsObject(b))){const ft=B.update(b),St=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Yt.copy(b.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Yt.copy(ft.boundingSphere.center)),Yt.applyMatrix4(b.matrixWorld).applyMatrix4(it)),Array.isArray(St)){const vt=ft.groups;for(let Gt=0,Wt=vt.length;Gt<Wt;Gt++){const zt=vt[Gt],ae=St[zt.materialIndex];ae&&ae.visible&&m.push(b,ft,ae,H,Yt.z,zt)}}else St.visible&&m.push(b,ft,St,H,Yt.z,null)}}const at=b.children;for(let ft=0,St=at.length;ft<St;ft++)fr(at[ft],N,H,V)}function Bl(b,N,H,V){const F=b.opaque,at=b.transmissive,ft=b.transparent;f.setupLightsView(H),ge===!0&&lt.setGlobalState(M.clippingPlanes,H),V&&Et.viewport(P.copy(V)),F.length>0&&ia(F,N,H),at.length>0&&ia(at,N,H),ft.length>0&&ia(ft,N,H),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Ol(b,N,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new Cn(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?Xn:Yn,minFilter:Fi,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const at=f.state.transmissionRenderTarget[V.id],ft=V.viewport||P;at.setSize(ft.z*M.transmissionResolutionScale,ft.w*M.transmissionResolutionScale);const St=M.getRenderTarget(),vt=M.getActiveCubeFace(),Gt=M.getActiveMipmapLevel();M.setRenderTarget(at),M.getClearColor(G),W=M.getClearAlpha(),W<1&&M.setClearColor(16777215,.5),M.clear(),le&&Ct.render(H);const Wt=M.toneMapping;M.toneMapping=gi;const zt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),ge===!0&&lt.setGlobalState(M.clippingPlanes,V),ia(b,H,V),$t.updateMultisampleRenderTarget(at),$t.updateRenderTargetMipmap(at),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Me=0,ze=N.length;Me<ze;Me++){const Ae=N[Me],we=Ae.object,Ft=Ae.geometry,Ie=Ae.material,ue=Ae.group;if(Ie.side===He&&we.layers.test(V.layers)){const mn=Ie.side;Ie.side=un,Ie.needsUpdate=!0,Gl(we,H,V,Ft,Ie,ue),Ie.side=mn,Ie.needsUpdate=!0,ae=!0}}ae===!0&&($t.updateMultisampleRenderTarget(at),$t.updateRenderTargetMipmap(at))}M.setRenderTarget(St,vt,Gt),M.setClearColor(G,W),zt!==void 0&&(V.viewport=zt),M.toneMapping=Wt}function ia(b,N,H){const V=N.isScene===!0?N.overrideMaterial:null;for(let F=0,at=b.length;F<at;F++){const ft=b[F],St=ft.object,vt=ft.geometry,Gt=ft.group;let Wt=ft.material;Wt.allowOverride===!0&&V!==null&&(Wt=V),St.layers.test(H.layers)&&Gl(St,N,H,vt,Wt,Gt)}}function Gl(b,N,H,V,F,at){b.onBeforeRender(M,N,H,V,F,at),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(M,N,H,V,b,at),F.transparent===!0&&F.side===He&&F.forceSinglePass===!1?(F.side=un,F.needsUpdate=!0,M.renderBufferDirect(H,N,V,F,b,at),F.side=_i,F.needsUpdate=!0,M.renderBufferDirect(H,N,V,F,b,at),F.side=He):M.renderBufferDirect(H,N,V,F,b,at),b.onAfterRender(M,N,H,V,F,at)}function sa(b,N,H){N.isScene!==!0&&(N=It);const V=At.get(b),F=f.state.lights,at=f.state.shadowsArray,ft=F.state.version,St=Q.getParameters(b,F.state,at,N,H),vt=Q.getProgramCacheKey(St);let Gt=V.programs;V.environment=b.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(b.isMeshStandardMaterial?Oe:Ke).get(b.envMap||V.environment),V.envMapRotation=V.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Gt===void 0&&(b.addEventListener("dispose",et),Gt=new Map,V.programs=Gt);let Wt=Gt.get(vt);if(Wt!==void 0){if(V.currentProgram===Wt&&V.lightsStateVersion===ft)return Vl(b,St),Wt}else St.uniforms=Q.getUniforms(b),b.onBeforeCompile(St,M),Wt=Q.acquireProgram(St,vt),Gt.set(vt,Wt),V.uniforms=St.uniforms;const zt=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(zt.clippingPlanes=lt.uniform),Vl(b,St),V.needsLights=Eu(b),V.lightsStateVersion=ft,V.needsLights&&(zt.ambientLightColor.value=F.state.ambient,zt.lightProbe.value=F.state.probe,zt.directionalLights.value=F.state.directional,zt.directionalLightShadows.value=F.state.directionalShadow,zt.spotLights.value=F.state.spot,zt.spotLightShadows.value=F.state.spotShadow,zt.rectAreaLights.value=F.state.rectArea,zt.ltc_1.value=F.state.rectAreaLTC1,zt.ltc_2.value=F.state.rectAreaLTC2,zt.pointLights.value=F.state.point,zt.pointLightShadows.value=F.state.pointShadow,zt.hemisphereLights.value=F.state.hemi,zt.directionalShadowMap.value=F.state.directionalShadowMap,zt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,zt.spotShadowMap.value=F.state.spotShadowMap,zt.spotLightMatrix.value=F.state.spotLightMatrix,zt.spotLightMap.value=F.state.spotLightMap,zt.pointShadowMap.value=F.state.pointShadowMap,zt.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=Wt,V.uniformsList=null,Wt}function Hl(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=Ya.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Vl(b,N){const H=At.get(b);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function bu(b,N,H,V,F){N.isScene!==!0&&(N=It),$t.resetTextureUnits();const at=N.fog,ft=V.isMeshStandardMaterial?N.environment:null,St=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ms,vt=(V.isMeshStandardMaterial?Oe:Ke).get(V.envMap||ft),Gt=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Wt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),zt=!!H.morphAttributes.position,ae=!!H.morphAttributes.normal,Me=!!H.morphAttributes.color;let ze=gi;V.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ze=M.toneMapping);const Ae=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,we=Ae!==void 0?Ae.length:0,Ft=At.get(V),Ie=f.state.lights;if(ge===!0&&(tt===!0||b!==y)){const rn=b===y&&V.id===w;lt.setState(V,b,rn)}let ue=!1;V.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Ie.state.version||Ft.outputColorSpace!==St||F.isBatchedMesh&&Ft.batching===!1||!F.isBatchedMesh&&Ft.batching===!0||F.isBatchedMesh&&Ft.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ft.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ft.instancing===!1||!F.isInstancedMesh&&Ft.instancing===!0||F.isSkinnedMesh&&Ft.skinning===!1||!F.isSkinnedMesh&&Ft.skinning===!0||F.isInstancedMesh&&Ft.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ft.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ft.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ft.instancingMorph===!1&&F.morphTexture!==null||Ft.envMap!==vt||V.fog===!0&&Ft.fog!==at||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==lt.numPlanes||Ft.numIntersection!==lt.numIntersection)||Ft.vertexAlphas!==Gt||Ft.vertexTangents!==Wt||Ft.morphTargets!==zt||Ft.morphNormals!==ae||Ft.morphColors!==Me||Ft.toneMapping!==ze||Ft.morphTargetsCount!==we)&&(ue=!0):(ue=!0,Ft.__version=V.version);let mn=Ft.currentProgram;ue===!0&&(mn=sa(V,N,F));let Wi=!1,gn=!1,Rs=!1;const Ue=mn.getUniforms(),Sn=Ft.uniforms;if(Et.useProgram(mn.program)&&(Wi=!0,gn=!0,Rs=!0),V.id!==w&&(w=V.id,gn=!0),Wi||y!==b){Et.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ue.setValue(D,"projectionMatrix",b.projectionMatrix),Ue.setValue(D,"viewMatrix",b.matrixWorldInverse);const fn=Ue.map.cameraPosition;fn!==void 0&&fn.setValue(D,yt.setFromMatrixPosition(b.matrixWorld)),Vt.logarithmicDepthBuffer&&Ue.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ue.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,gn=!0,Rs=!0)}if(F.isSkinnedMesh){Ue.setOptional(D,F,"bindMatrix"),Ue.setOptional(D,F,"bindMatrixInverse");const rn=F.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Ue.setValue(D,"boneTexture",rn.boneTexture,$t))}F.isBatchedMesh&&(Ue.setOptional(D,F,"batchingTexture"),Ue.setValue(D,"batchingTexture",F._matricesTexture,$t),Ue.setOptional(D,F,"batchingIdTexture"),Ue.setValue(D,"batchingIdTexture",F._indirectTexture,$t),Ue.setOptional(D,F,"batchingColorTexture"),F._colorsTexture!==null&&Ue.setValue(D,"batchingColorTexture",F._colorsTexture,$t));const wn=H.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&rt.update(F,H,mn),(gn||Ft.receiveShadow!==F.receiveShadow)&&(Ft.receiveShadow=F.receiveShadow,Ue.setValue(D,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Sn.envMap.value=vt,Sn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(Sn.envMapIntensity.value=N.environmentIntensity),gn&&(Ue.setValue(D,"toneMappingExposure",M.toneMappingExposure),Ft.needsLights&&Tu(Sn,Rs),at&&V.fog===!0&&nt.refreshFogUniforms(Sn,at),nt.refreshMaterialUniforms(Sn,V,Y,J,f.state.transmissionRenderTarget[b.id]),Ya.upload(D,Hl(Ft),Sn,$t)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ya.upload(D,Hl(Ft),Sn,$t),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ue.setValue(D,"center",F.center),Ue.setValue(D,"modelViewMatrix",F.modelViewMatrix),Ue.setValue(D,"normalMatrix",F.normalMatrix),Ue.setValue(D,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const rn=V.uniformsGroups;for(let fn=0,pr=rn.length;fn<pr;fn++){const Si=rn[fn];Zt.update(Si,mn),Zt.bind(Si,mn)}}return mn}function Tu(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Eu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,N,H){const V=At.get(b);V.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),At.get(b.texture).__webglTexture=N,At.get(b.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){const H=At.get(b);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0};const Au=D.createFramebuffer();this.setRenderTarget=function(b,N=0,H=0){C=b,A=N,R=H;let V=!0,F=null,at=!1,ft=!1;if(b){const vt=At.get(b);if(vt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(D.FRAMEBUFFER,null),V=!1;else if(vt.__webglFramebuffer===void 0)$t.setupRenderTarget(b);else if(vt.__hasExternalTextures)$t.rebindTextures(b,At.get(b.texture).__webglTexture,At.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const zt=b.depthTexture;if(vt.__boundDepthTexture!==zt){if(zt!==null&&At.has(zt)&&(b.width!==zt.image.width||b.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(b)}}const Gt=b.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(ft=!0);const Wt=At.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Wt[N])?F=Wt[N][H]:F=Wt[N],at=!0):b.samples>0&&$t.useMultisampledRTT(b)===!1?F=At.get(b).__webglMultisampledFramebuffer:Array.isArray(Wt)?F=Wt[H]:F=Wt,P.copy(b.viewport),I.copy(b.scissor),z=b.scissorTest}else P.copy(Nt).multiplyScalar(Y).floor(),I.copy(ne).multiplyScalar(Y).floor(),z=Te;if(H!==0&&(F=Au),Et.bindFramebuffer(D.FRAMEBUFFER,F)&&V&&Et.drawBuffers(b,F),Et.viewport(P),Et.scissor(I),Et.setScissorTest(z),at){const vt=At.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,vt.__webglTexture,H)}else if(ft){const vt=N;for(let Gt=0;Gt<b.textures.length;Gt++){const Wt=At.get(b.textures[Gt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Gt,Wt.__webglTexture,H,vt)}}else if(b!==null&&H!==0){const vt=At.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vt.__webglTexture,H)}w=-1},this.readRenderTargetPixels=function(b,N,H,V,F,at,ft,St=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=At.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ft!==void 0&&(vt=vt[ft]),vt){Et.bindFramebuffer(D.FRAMEBUFFER,vt);try{const Gt=b.textures[St],Wt=Gt.format,zt=Gt.type;if(!Vt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-V&&H>=0&&H<=b.height-F&&(b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+St),D.readPixels(N,H,V,F,Lt.convert(Wt),Lt.convert(zt),at))}finally{const Gt=C!==null?At.get(C).__webglFramebuffer:null;Et.bindFramebuffer(D.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(b,N,H,V,F,at,ft,St=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=At.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ft!==void 0&&(vt=vt[ft]),vt)if(N>=0&&N<=b.width-V&&H>=0&&H<=b.height-F){Et.bindFramebuffer(D.FRAMEBUFFER,vt);const Gt=b.textures[St],Wt=Gt.format,zt=Gt.type;if(!Vt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ae=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ae),D.bufferData(D.PIXEL_PACK_BUFFER,at.byteLength,D.STREAM_READ),b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+St),D.readPixels(N,H,V,F,Lt.convert(Wt),Lt.convert(zt),0);const Me=C!==null?At.get(C).__webglFramebuffer:null;Et.bindFramebuffer(D.FRAMEBUFFER,Me);const ze=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ud(D,ze,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ae),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,at),D.deleteBuffer(ae),D.deleteSync(ze),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,H=0){const V=Math.pow(2,-H),F=Math.floor(b.image.width*V),at=Math.floor(b.image.height*V),ft=N!==null?N.x:0,St=N!==null?N.y:0;$t.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,ft,St,F,at),Et.unbindTexture()};const Ru=D.createFramebuffer(),Cu=D.createFramebuffer();this.copyTextureToTexture=function(b,N,H=null,V=null,F=0,at=null){at===null&&(F!==0?(js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=F,F=0):at=0);let ft,St,vt,Gt,Wt,zt,ae,Me,ze;const Ae=b.isCompressedTexture?b.mipmaps[at]:b.image;if(H!==null)ft=H.max.x-H.min.x,St=H.max.y-H.min.y,vt=H.isBox3?H.max.z-H.min.z:1,Gt=H.min.x,Wt=H.min.y,zt=H.isBox3?H.min.z:0;else{const wn=Math.pow(2,-F);ft=Math.floor(Ae.width*wn),St=Math.floor(Ae.height*wn),b.isDataArrayTexture?vt=Ae.depth:b.isData3DTexture?vt=Math.floor(Ae.depth*wn):vt=1,Gt=0,Wt=0,zt=0}V!==null?(ae=V.x,Me=V.y,ze=V.z):(ae=0,Me=0,ze=0);const we=Lt.convert(N.format),Ft=Lt.convert(N.type);let Ie;N.isData3DTexture?($t.setTexture3D(N,0),Ie=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?($t.setTexture2DArray(N,0),Ie=D.TEXTURE_2D_ARRAY):($t.setTexture2D(N,0),Ie=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);const ue=D.getParameter(D.UNPACK_ROW_LENGTH),mn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Wi=D.getParameter(D.UNPACK_SKIP_PIXELS),gn=D.getParameter(D.UNPACK_SKIP_ROWS),Rs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ae.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ae.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Gt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Wt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zt);const Ue=b.isDataArrayTexture||b.isData3DTexture,Sn=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){const wn=At.get(b),rn=At.get(N),fn=At.get(wn.__renderTarget),pr=At.get(rn.__renderTarget);Et.bindFramebuffer(D.READ_FRAMEBUFFER,fn.__webglFramebuffer),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,pr.__webglFramebuffer);for(let Si=0;Si<vt;Si++)Ue&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,At.get(b).__webglTexture,F,zt+Si),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,At.get(N).__webglTexture,at,ze+Si)),D.blitFramebuffer(Gt,Wt,ft,St,ae,Me,ft,St,D.DEPTH_BUFFER_BIT,D.NEAREST);Et.bindFramebuffer(D.READ_FRAMEBUFFER,null),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(F!==0||b.isRenderTargetTexture||At.has(b)){const wn=At.get(b),rn=At.get(N);Et.bindFramebuffer(D.READ_FRAMEBUFFER,Ru),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,Cu);for(let fn=0;fn<vt;fn++)Ue?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wn.__webglTexture,F,zt+fn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,wn.__webglTexture,F),Sn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,rn.__webglTexture,at,ze+fn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,rn.__webglTexture,at),F!==0?D.blitFramebuffer(Gt,Wt,ft,St,ae,Me,ft,St,D.COLOR_BUFFER_BIT,D.NEAREST):Sn?D.copyTexSubImage3D(Ie,at,ae,Me,ze+fn,Gt,Wt,ft,St):D.copyTexSubImage2D(Ie,at,ae,Me,Gt,Wt,ft,St);Et.bindFramebuffer(D.READ_FRAMEBUFFER,null),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Sn?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(Ie,at,ae,Me,ze,ft,St,vt,we,Ft,Ae.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(Ie,at,ae,Me,ze,ft,St,vt,we,Ae.data):D.texSubImage3D(Ie,at,ae,Me,ze,ft,St,vt,we,Ft,Ae):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,at,ae,Me,ft,St,we,Ft,Ae.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,at,ae,Me,Ae.width,Ae.height,we,Ae.data):D.texSubImage2D(D.TEXTURE_2D,at,ae,Me,ft,St,we,Ft,Ae);D.pixelStorei(D.UNPACK_ROW_LENGTH,ue),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,mn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Wi),D.pixelStorei(D.UNPACK_SKIP_ROWS,gn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Rs),at===0&&N.generateMipmaps&&D.generateMipmap(Ie),Et.unbindTexture()},this.initRenderTarget=function(b){At.get(b).__webglFramebuffer===void 0&&$t.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?$t.setTextureCube(b,0):b.isData3DTexture?$t.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?$t.setTexture2DArray(b,0):$t.setTexture2D(b,0),Et.unbindTexture()},this.resetState=function(){A=0,R=0,C=null,Et.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}const qa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class As{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Bg=new Al(-1,1,1,-1,0,1);class Og extends De{constructor(){super(),this.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new he([0,2,0,0,2,0],2))}}const Gg=new Og;class Cl{constructor(t){this._mesh=new oe(Gg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Bg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Hg extends As{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ne?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=$s.clone(t.uniforms),this.material=new Ne({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Cl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class nh extends As{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),i=t.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),i.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(s.EQUAL,1,4294967295),i.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),i.buffers.stencil.setLocked(!0)}}class Vg extends As{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Wg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Pt);this._width=n.width,this._height=n.height,e=new Cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Hg(qa),this.copyPass.material.blending=si,this.clock=new Qd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,i=this.passes.length;s<i;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}nh!==void 0&&(r instanceof nh?n=!0:r instanceof Vg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Pt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Xg extends As{constructor(t,e,n=null,s=null,i=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new K}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let i,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(i=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const Yg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new K(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ss extends As{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Pt(t.x,t.y):new Pt(256,256),this.clearColor=new K(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Cn(i,r,{type:Xn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new Cn(i,r,{type:Xn});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const p=new Cn(i,r,{type:Xn});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),i=Math.round(i/2),r=Math.round(r/2)}const o=Yg;this.highPassUniforms=$s.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ne({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Pt(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=$s.clone(qa.uniforms),this.blendMaterial=new Ne({uniforms:this.copyUniforms,vertexShader:qa.vertexShader,fragmentShader:qa.fragmentShader,blending:je,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new K,this._oldClearAlpha=1,this._basic=new ri,this._fsQuad=new Cl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(n,s),this.renderTargetsVertical[i].setSize(n,s),this.separableBlurMaterials[i].uniforms.invSize.value=new Pt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,i){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),i&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ss.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ss.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ne({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Pt(.5,.5)},direction:{value:new Pt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ss.BlurDirectionX=new Pt(1,0);Ss.BlurDirectionY=new Pt(0,1);const Na={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class qg extends As{constructor(){super(),this.uniforms=$s.clone(Na.uniforms),this.material=new Yd({name:Na.name,uniforms:this.uniforms,vertexShader:Na.vertexShader,fragmentShader:Na.fragmentShader}),this._fsQuad=new Cl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===ve&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Rh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ch?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Lh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===hl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Dh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ih?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ph&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const ou=Math.sqrt(3),Kg=.5*(ou-1),Os=(3-ou)/6,ih=a=>Math.floor(a)|0,sh=new Float64Array([1,1,-1,1,1,-1,-1,-1,1,0,-1,0,1,0,-1,0,0,1,0,-1,0,1,0,-1]);function Zg(a=Math.random){const t=jg(a),e=new Float64Array(t).map(s=>sh[s%12*2]),n=new Float64Array(t).map(s=>sh[s%12*2+1]);return function(i,r){let o=0,l=0,c=0;const u=(i+r)*Kg,h=ih(i+u),p=ih(r+u),d=(h+p)*Os,g=h-d,x=p-d,m=i-g,f=r-x;let _,v;m>f?(_=1,v=0):(_=0,v=1);const M=m-_+Os,T=f-v+Os,A=m-1+2*Os,R=f-1+2*Os,C=h&255,w=p&255;let y=.5-m*m-f*f;if(y>=0){const z=C+t[w],G=e[z],W=n[z];y*=y,o=y*y*(G*m+W*f)}let P=.5-M*M-T*T;if(P>=0){const z=C+_+t[w+v],G=e[z],W=n[z];P*=P,l=P*P*(G*M+W*T)}let I=.5-A*A-R*R;if(I>=0){const z=C+1+t[w+1],G=e[z],W=n[z];I*=I,c=I*I*(G*A+W*R)}return 70*(o+l+c)}}function jg(a){const e=new Uint8Array(512);for(let n=0;n<512/2;n++)e[n]=n;for(let n=0;n<512/2-1;n++){const s=n+~~(a()*(256-n)),i=e[n];e[n]=e[s],e[s]=i}for(let n=256;n<512;n++)e[n]=e[n-256];return e}function $g(a,t=!1){const e=a[0].index!==null,n=new Set(Object.keys(a[0].attributes)),s=new Set(Object.keys(a[0].morphAttributes)),i={},r={},o=a[0].morphTargetsRelative,l=new De;let c=0;for(let u=0;u<a.length;++u){const h=a[u];let p=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;i[d]===void 0&&(i[d]=[]),i[d].push(h.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0;const h=[];for(let p=0;p<a.length;++p){const d=a[p].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=a[p].attributes.position.count}l.setIndex(h)}for(const u in i){const h=ah(i[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in r){const h=r[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<h;++p){const d=[];for(let x=0;x<r[u].length;++x)d.push(r[u][x][p]);const g=ah(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function ah(a){let t,e,n,s=-1,i=0;for(let c=0;c<a.length;++c){const u=a[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=u.count*e}const r=new t(i),o=new be(r,e,n);let l=0;for(let c=0;c<a.length;++c){const u=a[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let p=0,d=u.count;p<d;p++)for(let g=0;g<e;g++){const x=u.getComponent(p,g);o.setComponent(p+h,g,x)}}else r.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}const Tt=Math.PI*2,ie=(a,t,e)=>Math.max(t,Math.min(e,a)),ee=a=>ie(a,0,1),kt=(a,t,e)=>a+(t-a)*e,Ge=(a,t,e)=>{const n=ee((e-a)/(t-a));return n*n*(3-2*n)},Jg=a=>a*a*a*(a*(a*6-15)+10),ms=a=>1-Math.pow(1-ee(a),3),lu=a=>{const t=ee(a);return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2},cn=(a,t,e,n)=>kt(a,t,1-Math.exp(-e*n)),Mn=(a,t,e,n)=>{const s=Math.atan2(Math.sin(t-a),Math.cos(t-a));return a+s*(1-Math.exp(-e*n))};class en{s;constructor(t){if(typeof t=="string"){let e=2166136261;for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);t=e>>>0}this.s=t>>>0}next(){let t=this.s+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+this.next()*(e-t)}int(t,e){return Math.floor(this.range(t,e+1))}chance(t){return this.next()<t}pick(t){return t[Math.floor(this.next()*t.length)]}sign(){return this.next()<.5?-1:1}}function Qg(a,t,e){if(t<=a[0].t)return a[0][e]??0;const n=a[a.length-1];if(t>=n.t)return n[e]??0;for(let s=0;s<a.length-1;s++){const i=a[s],r=a[s+1];if(t>=i.t&&t<=r.t){const o=(t-i.t)/Math.max(1e-4,r.t-i.t),l=o*o*(3-2*o);return kt(i[e]??0,r[e]??0,l)}}return n[e]??0}function Gs(a){const t=Math.max(0,Math.floor(a));return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}const O={GRASS_TOP:0,GRASS_SIDE:1,DIRT:2,STONE:3,SNOW:4,SNOW_SIDE:5,AUTUMN_TOP:6,AUTUMN_SIDE:7,SAND:8,GRAVEL:9,PATH:10,MUD:11,ARENA:12,MOSS:13,BASALT:14,RIVERBED:15,LOG_SIDE:16,LOG_TOP:17,LEAF_GREEN:18,LEAF_RED:19,LEAF_GOLD:20,LEAF_PINE:21,LEAF_PINE_SNOW:22,PLANKS:23,BRICK:24,BLANK:25,CLOTH:26,ROOF:27,BONE:28,BARK_ANCIENT:29,LEAF_ANCIENT:30,RUNE:31,GRASS_BLADE:32,REED:33,FLOWER_GOLD:34,FLOWER_CYAN:35,FLOWER_RED:36,VINE:37,EMBER_BASALT:38,BANNER:39,GOLD:40,STONE_DARK:41,LEAF_AUTUMN_DARK:42},de=(a,t,e,n)=>({top:a,side:t,bottom:e,material:"atlas",tint:n}),Qr={grass:de(O.GRASS_TOP,O.GRASS_SIDE,O.DIRT),dirt:de(O.DIRT,O.DIRT,O.DIRT),stone:de(O.STONE,O.STONE,O.STONE),stone_dark:de(O.STONE_DARK,O.STONE_DARK,O.STONE_DARK),snow:de(O.SNOW,O.SNOW_SIDE,O.STONE),sand:de(O.SAND,O.SAND,O.SAND),path:de(O.PATH,O.DIRT,O.DIRT),gravel:de(O.GRAVEL,O.GRAVEL,O.GRAVEL),mud:de(O.MUD,O.MUD,O.MUD),riverbed:de(O.RIVERBED,O.RIVERBED,O.RIVERBED),autumn:de(O.AUTUMN_TOP,O.AUTUMN_SIDE,O.DIRT),arena:de(O.ARENA,O.BRICK,O.STONE),brick:de(O.BRICK,O.BRICK,O.BRICK),moss:de(O.MOSS,O.STONE,O.STONE),basalt:de(O.BASALT,O.BASALT,O.BASALT),ember:de(O.EMBER_BASALT,O.BASALT,O.BASALT),rune:de(O.RUNE,O.BRICK,O.STONE),log:de(O.LOG_TOP,O.LOG_SIDE,O.LOG_TOP),ancient_log:de(O.LOG_TOP,O.BARK_ANCIENT,O.LOG_TOP),leaf_green:de(O.LEAF_GREEN,O.LEAF_GREEN,O.LEAF_GREEN),leaf_red:de(O.LEAF_RED,O.LEAF_RED,O.LEAF_RED),leaf_gold:de(O.LEAF_GOLD,O.LEAF_GOLD,O.LEAF_GOLD),leaf_dark_red:de(O.LEAF_AUTUMN_DARK,O.LEAF_AUTUMN_DARK,O.LEAF_AUTUMN_DARK),pine:de(O.LEAF_PINE,O.LEAF_PINE,O.LEAF_PINE),pine_snow:de(O.LEAF_PINE_SNOW,O.LEAF_PINE_SNOW,O.LEAF_PINE_SNOW),ancient_leaf:de(O.LEAF_ANCIENT,O.LEAF_ANCIENT,O.LEAF_ANCIENT),planks:de(O.PLANKS,O.PLANKS,O.PLANKS),cloth:de(O.CLOTH,O.CLOTH,O.CLOTH),roof:de(O.ROOF,O.ROOF,O.ROOF),banner:de(O.BANNER,O.BANNER,O.BANNER),bone:de(O.BONE,O.BONE,O.BONE),gold:de(O.GOLD,O.GOLD,O.GOLD),cyan_crystal:{top:0,side:0,bottom:0,material:"cyanCrystal",shadow:!1},ember_crystal:{top:0,side:0,bottom:0,material:"emberCrystal",shadow:!1},lantern:{top:0,side:0,bottom:0,material:"lantern",shadow:!1}};class t1{d;rng;constructor(t){this.d=new Uint8ClampedArray(256*4),this.rng=new en(t)}set(t,e,n,s=0,i=255){if(t<0||e<0||t>=16||e>=16)return;const r=typeof n=="string"?e1(n):n,o=s?Math.round(this.rng.range(-s,s)):0,l=(e*16+t)*4;this.d[l]=Math.max(0,Math.min(255,r[0]+o)),this.d[l+1]=Math.max(0,Math.min(255,r[1]+o)),this.d[l+2]=Math.max(0,Math.min(255,r[2]+o)),this.d[l+3]=i}fill(t,e,n=5){for(let s=0;s<16;s++)for(let i=0;i<16;i++){let r;if(e){let o=this.rng.next(),l=0;for(;l<t.length-1&&o>e[l];)o-=e[l],l++;r=t[l]}else r=this.rng.pick(t);this.set(i,s,r,n)}}rect(t,e,n,s,i,r=4,o=255){for(let l=e;l<e+s;l++)for(let c=t;c<t+n;c++)this.set(c,l,i,r,o)}speckle(t,e,n=6){for(let s=0;s<e;s++)this.set(this.rng.int(0,15),this.rng.int(0,15),t,n)}clear(){this.d.fill(0)}}const _e={grass:["#628f3e","#6f9d46","#558236","#7ba34d","#4c7734"],dirt:["#6e4c34","#7c583b","#60432f","#8a6544","#54392a"],stone:["#7a807d","#878d89","#6d7472","#929894","#5d6564"],snow:["#eef3f0","#dce7e6","#cbdadb","#f7faf5"],autumn:["#a95a2b","#bf6d30","#914524","#cf8640","#7d3a24"],sand:["#ccb67e","#dcc58d","#bba36e","#a78f60"],gravel:["#8b8c83","#777e77","#9c9788","#666d69","#b1a891"],path:["#89765a","#9a8665","#786a55","#a48d68","#665b4b"],mud:["#4d3b2c","#5c4633","#3e3027","#6a523b"],riverbed:["#506c65","#5d7c70","#435f5b","#6b8677","#3b5552"],arena:["#5f6361","#6f716b","#525a59","#7e7c70","#474f52"],brick:["#777d7a","#888b82","#626b6b","#95968a"],basalt:["#2b2e35","#353942","#20242b","#41444d"],ember:["#2d2a2f","#393238","#221f26"],bark:["#5b3d29","#6e4b31","#493120","#80603e","#3f2b1d"],planks:["#96714b","#a47d53","#84613f","#b18a5d","#755538"],cloth:["#8a2f25","#9e3a2c","#74251f","#b24b35"],roof:["#7a2923","#92392c","#64211f","#a74b36"],arenaDark:["#4a5156","#565d61","#3e464c","#636867"],gold:["#c49a52","#dbb56b","#a47d3d","#f0cf83"],bone:["#cbc2a8","#dfd7bc","#b1a78d","#eee6cf"]};function e1(a){const t=a.replace("#","");return[parseInt(t.slice(0,2),16),parseInt(t.slice(2,4),16),parseInt(t.slice(4,6),16)]}const Xt={};Xt[O.GRASS_TOP]=a=>{a.fill(_e.grass,[.3,.25,.2,.15,.1],5),a.speckle("#87ad56",18,5),a.speckle("#3d692d",15,4)};Xt[O.GRASS_SIDE]=a=>{a.fill(_e.dirt,[.35,.25,.2,.12,.08],5);const t=[3,4,2,4,3,4,2,3,4,3,5,3,4,2,4,3];for(let e=0;e<16;e++)for(let n=0;n<t[e];n++)a.set(e,n,a.rng.pick(_e.grass),5);a.speckle("#8a6544",12,5)};Xt[O.DIRT]=a=>{a.fill(_e.dirt,[.35,.25,.2,.12,.08],5),a.speckle("#92704e",14,5),a.speckle("#4f3627",12,4)};Xt[O.STONE]=a=>{a.fill(_e.stone,[.3,.25,.2,.15,.1],4);for(let t=2;t<8;t++)a.set(t,4+Math.floor(Math.sin(t*1.4)*1.5),"#4e5655",4);for(let t=5;t<12;t++)a.set(8,t,"#565f5e",4);a.speckle("#a3a8a1",7,4)};Xt[O.SNOW]=a=>{a.fill(_e.snow,[.45,.3,.15,.1],3),a.speckle("#bfd2d8",15,3),a.speckle("#ffffff",10,0)};Xt[O.SNOW_SIDE]=a=>{a.fill(_e.stone,[.4,.25,.2,.15],4);const t=[4,5,3,5,4,6,3,5,4,5,3,4,6,3,5,4];for(let e=0;e<16;e++)for(let n=0;n<t[e];n++)a.set(e,n,a.rng.pick(_e.snow),3)};Xt[O.AUTUMN_TOP]=a=>{a.fill(_e.autumn,[.3,.25,.2,.15,.1],5),a.speckle("#dca052",18,6),a.speckle("#6d3424",16,5)};Xt[O.AUTUMN_SIDE]=a=>{a.fill(_e.dirt,[.25,.2,.2,.2,.15],5);for(let t=0;t<16;t++){const e=2+Math.floor(a.rng.next()*4);for(let n=0;n<e;n++)a.set(t,n,a.rng.pick(_e.autumn),5)}a.speckle("#b98a50",8,4)};Xt[O.SAND]=a=>{a.fill(_e.sand,[.3,.25,.2,.1],5);for(let t=2;t<16;t+=4)for(let e=0;e<16;e++)(e+t)%5!==0&&a.set(e,t,"#b9a26d",3);a.speckle("#efdda8",10,2)};Xt[O.GRAVEL]=a=>{a.fill(_e.gravel,[.28,.24,.2,.15,.13],7);for(let t=0;t<12;t++)a.rect(a.rng.int(0,14),a.rng.int(0,14),2,1,a.rng.pick(["#b9b3a0","#6a716e","#96978a"]),4)};Xt[O.PATH]=a=>{a.fill(_e.path,[.3,.25,.2,.15,.1],5),a.speckle("#b7a37e",12,4),a.speckle("#5d5244",12,4),a.rect(2,11,3,1,"#b4a27d",5),a.rect(10,3,2,2,"#a89673",5)};Xt[O.MUD]=a=>{a.fill(_e.mud,[.35,.25,.2,.2],4);for(let t=1;t<16;t+=5)a.rect(t,5+t%3,3,1,"#2e2720",3);a.speckle("#7d6245",8,4)};Xt[O.ARENA]=a=>{a.fill(_e.arena,[.32,.25,.2,.15,.08],4),a.rect(0,0,16,1,"#3e4648",4),a.rect(0,0,1,16,"#3f484a",4),a.rect(8,1,1,15,"#464e4f",4),a.rect(1,8,14,1,"#474f50",4),a.rect(3,3,3,1,"#8b8879",4),a.speckle("#7e8a74",12,5)};Xt[O.MOSS]=a=>{a.fill(_e.stone,[.35,.25,.2,.1,.1],4);for(let t=0;t<70;t++){const e=a.rng.int(0,15),n=a.rng.int(0,15);(e+n>12||a.rng.chance(.5))&&a.set(e,n,a.rng.pick(["#597540","#6e8a4d","#486137","#849a59"]),5)}a.rect(0,0,16,1,"#68854a",4)};Xt[O.BASALT]=a=>{a.fill(_e.basalt,[.3,.25,.2,.15,.1],4);for(let t=0;t<16;t+=5)a.rect(t,0,1,16,"#1d2027",2);a.speckle("#565a65",10,4),a.speckle("#171a20",10,3)};Xt[O.EMBER_BASALT]=a=>{a.fill(_e.ember,[.35,.25,.25,.15],4);let t=3,e=0;for(let n=0;n<18;n++)a.set(t,e,n%3===0?"#ffd07a":"#ff6b22",0,255),a.rng.chance(.5)?t+=a.rng.sign():e++,t=Math.max(1,Math.min(14,t)),e=Math.min(15,e);a.speckle("#ff9b3d",5,4),a.speckle("#5c5355",10,3)};Xt[O.RIVERBED]=a=>{a.fill(_e.riverbed,[.28,.24,.2,.16,.12],5);for(let t=0;t<10;t++)a.rect(a.rng.int(0,14),a.rng.int(0,14),2,1,"#83948a",4);for(let t=0;t<6;t++)a.rect(a.rng.int(0,14),a.rng.int(0,14),2,1,"#334d4a",4)};Xt[O.LOG_SIDE]=a=>{a.fill(_e.bark,[.3,.25,.2,.15,.1],5);for(const t of[2,5,9,12,14])for(let e=0;e<16;e++)a.rng.chance(.75)&&a.set(t,e,"#3e2b1e",4);a.set(6,5,"#2e2017",0),a.set(7,5,"#2e2017",0),a.set(6,6,"#2e2017",0)};Xt[O.LOG_TOP]=a=>{a.fill(["#b08c60","#c19c6d","#9a7a52"],[.4,.2,.4],4);for(let t=0;t<16;t++)for(let e=0;e<16;e++){const n=Math.hypot(e-7.5,t-7.5);(Math.floor(n)%3===0||n>7)&&a.set(e,t,n>7.4?"#5c3f2b":"#8b6a47",4)}a.rect(7,7,2,2,"#6f5238",3)};function ea(a,t,e=.08){return n=>{n.fill(a,void 0,7);for(let s=0;s<16;s++)for(let i=0;i<16;i++)n.rng.chance(e)?n.set(i,s,n.rng.pick(t),5):n.rng.chance(.08)&&n.set(i,s,"#fff1b8",12,70);n.speckle(t[0],10,5),n.speckle(a[0],10,8)}}Xt[O.LEAF_GREEN]=ea(["#356331","#457a39","#2a502c","#588b43"],["#1d3c24","#23492b"]);Xt[O.LEAF_RED]=ea(["#8c2e20","#ab3b25","#d05a2c","#b34524"],["#5d231d","#76251c"]);Xt[O.LEAF_GOLD]=ea(["#b37b27","#d39b3e","#e3b753","#9a6522"],["#75501d","#8e5c20"],.1);Xt[O.LEAF_AUTUMN_DARK]=ea(["#6b281f","#842f22","#a13d27","#57231c"],["#3e1b1a","#51201b"]);Xt[O.LEAF_PINE]=ea(["#244b3a","#2d5b45","#1a3a31","#3b6c50"],["#112b28","#183a32"],.1);Xt[O.LEAF_PINE_SNOW]=a=>{Xt[O.LEAF_PINE](a);for(let t=0;t<65;t++){const e=a.rng.int(0,15),n=a.rng.int(0,15);a.rng.chance(.55)&&a.set(e,n,a.rng.pick(["#e9f0ec","#d3e1e0","#f7fbf6"]),3)}};Xt[O.LEAF_ANCIENT]=a=>{a.fill(["#2f7665","#398d75","#256355","#4ca088","#72b7a0"],void 0,6),a.speckle("#1c4a44",22,5),a.speckle("#9ad8c4",8,5)};Xt[O.BARK_ANCIENT]=a=>{a.fill(["#4e463b","#5e5545","#403a33","#716550"],[.3,.25,.25,.2],4);for(let t=1;t<16;t+=4)for(let e=0;e<16;e++)a.rng.chance(.6)&&a.set(t,e,"#38332c",3);for(let t=0;t<4;t++)a.set(a.rng.int(3,12),a.rng.int(2,13),"#69d0b4",0)};Xt[O.PLANKS]=a=>{a.fill(_e.planks,[.3,.25,.2,.15,.1],5);for(let t=0;t<16;t+=4){a.rect(0,t,16,1,"#5a412c",4);const e=t/4%2===0?4:11;a.rect(e,t,1,4,"#5f4630",4)}for(let t=1;t<16;t+=4)for(let e=0;e<16;e++)a.rng.chance(.3)&&a.set(e,t+a.rng.int(0,2),"#b79568",5)};Xt[O.BRICK]=a=>{a.fill(_e.brick,[.3,.25,.2,.15],4);for(let t=0;t<4;t++){a.rect(0,t*4,16,1,"#444c4d",3);const e=t%2===0?[0,8]:[4,12];for(const n of e)a.rect(n,t*4,1,4,"#454d4e",3);for(let n=0;n<2;n++)a.rect(a.rng.int(1,12),t*4+1+a.rng.int(0,1),2,1,"#a2a395",4)}a.speckle("#6c815b",12,5)};Xt[O.CLOTH]=a=>{a.fill(_e.cloth,[.3,.25,.2,.15,.1],5);for(let t=0;t<16;t+=4)a.rect(0,t,16,1,"#67211c",3);for(let t=0;t<16;t+=8)a.rect(t,0,1,16,"#6d231d",3);a.speckle("#d2a75e",4,4)};Xt[O.ROOF]=a=>{a.fill(_e.roof,[.3,.25,.2,.15,.1],5);for(let t=0;t<16;t+=5)a.rect(0,t,16,1,"#4c1b1a",3);for(let t=0;t<16;t+=5)a.rect(t,0,1,16,"#55201c",3);a.speckle("#c16346",9,4)};Xt[O.BANNER]=a=>{a.fill(_e.cloth,[.35,.25,.2,.1,.1],5),a.rect(0,0,16,2,"#c8a25c",4),a.rect(0,14,16,2,"#c8a25c",4);for(let t=5;t<11;t++)for(let e=5;e<11;e++)Math.abs(e-7.5)+Math.abs(t-7.5)<3.6&&a.set(e,t,"#d9b56c",5);a.rect(7,6,2,3,"#8a2f25",2)};Xt[O.GOLD]=a=>{a.fill(_e.gold,[.3,.25,.2,.1],5),a.rect(1,1,14,1,"#f2d58f",4),a.rect(1,1,1,14,"#e5c47a",4),a.rect(2,14,13,1,"#8c6a35",4),a.speckle("#fff0bd",5,0)};Xt[O.RUNE]=a=>{a.fill(_e.arenaDark,[.3,.25,.25,.2],4),a.rect(3,3,10,1,"#b97722",4),a.rect(3,12,10,1,"#b97722",4),a.rect(7,4,2,8,"#ff8b2e",4),a.rect(4,6,3,1,"#d49b3a",4),a.rect(9,9,3,1,"#d49b3a",4),a.rect(5,4,1,4,"#6c5b3a",4),a.rect(10,9,1,4,"#6c5b3a",4),a.speckle("#ffb855",4,0),a.speckle("#30373b",8,3)};Xt[O.STONE_DARK]=a=>{a.fill(_e.arenaDark,[.32,.25,.2,.15,.08],4);for(let t=2;t<7;t++)a.set(t,5+Math.floor(Math.sin(t*1.7)*1.2),"#2c3439",4);for(let t=6;t<13;t++)a.set(9,t,"#343d42",4);a.speckle("#8f8f82",7,4)};Xt[O.BONE]=a=>{a.fill(_e.bone,[.35,.3,.2,.15],4);for(let t=0;t<3;t++){const e=3+t*4;a.rect(0,e,16,1,"#9f9279",4),a.rect(a.rng.int(1,10),e-1,2,1,"#f3ecd8",3)}a.speckle("#8e826c",6,4)};Xt[O.GRASS_BLADE]=a=>{a.clear();const t=["#6f9d46","#7cae50","#5d8e3d","#8fbd5b"],e=[[2,10,4],[5,14,8],[8,11,12],[11,15,15],[13,9,6]];for(const[n,s,i]of e)for(let r=s;r>=2;r--){const o=Math.round(n+(i-n)*((s-r)/(s-2)));a.set(o,r,a.rng.pick(t),7),r<7&&a.set(o+1,r,a.rng.pick(t),7,210)}a.rect(0,15,16,1,"#365f31",5,190)};Xt[O.REED]=a=>{a.clear();for(const t of[3,6,9,12]){const e=1+a.rng.int(0,3);for(let n=e;n<16;n++)a.set(t+Math.round((n<7?1:0)*Math.sin(n)),n,"#78904d",6,230);a.rect(t,e,2,4,"#7b5a35",4,255),a.set(t,e-1,"#a68b5f",4,255)}a.rect(0,15,16,1,"#3e5b3a",5,180)};function Ll(a,t){return e=>{e.clear();for(let n=7;n<16;n++)e.set(7+Math.round((n-7)*.15),n,"#5d8a42",6);e.set(6,11,"#6e9d4d",5),e.set(5,10,"#7aaa55",5),e.set(9,12,"#6e9d4d",5),e.set(10,11,"#7aaa55",5);for(let n=3;n<=9;n++)for(let s=4;s<=10;s++){const i=s-7,r=n-6,o=Math.abs(i)+Math.abs(r);o<=3&&o>=1&&e.set(s,n,a,7),o===0&&e.set(s,n,t,4)}}}Xt[O.FLOWER_GOLD]=Ll("#e7bd4f","#8f5a25");Xt[O.FLOWER_CYAN]=Ll("#7bdccc","#f1f5d2");Xt[O.FLOWER_RED]=Ll("#d85a45","#ffe08c");Xt[O.VINE]=a=>{a.clear();for(let t=0;t<16;t++){const e=7+Math.round(Math.sin(t*.5)*1.2);a.set(e,t,"#397761",6,240),t%3===0&&(a.set(e-1,t,"#4f9b7e",6,240),a.set(e+1,t+1,"#69b494",6,240))}};Xt[O.BLANK]=a=>a.fill(["#000000"],[1],0);Xt[O.BARK_ANCIENT]=Xt[O.BARK_ANCIENT];function n1(){const n=document.createElement("canvas");n.width=n.height=512;const s=n.getContext("2d");s.imageSmoothingEnabled=!1;for(let r=0;r<64;r++){const o=new t1(`voxel-hunt-tile-${r}`),l=Xt[r];l?l(o):o.fill(["#8c6c9b"],[1],5);const c=document.createElement("canvas");c.width=c.height=16;const u=c.getContext("2d"),h=new ImageData(new Uint8ClampedArray(o.d),16,16);u.putImageData(h,0,0);const p=r%8,d=Math.floor(r/8);s.drawImage(c,0,0,16,16,p*64,d*64,64,64)}const i=new er(n);return i.colorSpace=nn,i.magFilter=dn,i.minFilter=dn,i.generateMipmaps=!1,i.flipY=!0,i.needsUpdate=!0,{texture:i,canvas:n}}function i1(a,t,e){const n=new Rn(1,1,1),s=n.getAttribute("uv"),i=[t,t,a,e,t,t];for(let r=0;r<6;r++){const o=i[r],l=o%8,c=Math.floor(o/8),u=l/8,h=(l+1)/8,p=1-c/8,d=1-(c+1)/8;for(let g=0;g<4;g++){const x=r*4+g,m=s.getX(x),f=s.getY(x);s.setXY(x,u+m*(h-u),d+f*(p-d))}}return s.needsUpdate=!0,n}function s1(a,t=.28,e=.86){const n=a%8,s=Math.floor(a/8),i=n/8,r=(n+1)/8,o=1-s/8,l=1-(s+1)/8,c=t/2,u=[],h=[],p=[];let d=0;for(const x of[0,Math.PI/2]){const m=Math.cos(x),f=Math.sin(x),_=[[-c,0],[c,0],[c,e],[-c,e]];for(const[v,M]of _)u.push(v*m,M,v*f);h.push(i,l,r,l,r,o,i,o),p.push(d,d+1,d+2,d,d+2,d+3),d+=4}const g=new De;return g.setAttribute("position",new he(u,3)),g.setAttribute("uv",new he(h,2)),g.setAttribute("normal",new he(Array.from({length:8},()=>[0,1,0]).flat(),3)),g.setIndex(p),g}const rh=new E,oh=new E,lh=new Ts,ch=new Ln,hh=new me;class uh{buckets=new Map;geoCache=new Map;white=new K(1,1,1);add(t,e,n,s,i,r,o,l=0,c=0,u=0,h,p="main"){if(!Qr[t])throw new Error(`Unknown block: ${t}`);const d=`${p}|${t}`;let g=this.buckets.get(d);g||(g={defKey:t,matrices:[],colors:[]},this.buckets.set(d,g)),rh.set(e,n,s),ch.set(l,c,u,"YXZ"),lh.setFromEuler(ch),oh.set(i,r,o),hh.compose(rh,lh,oh),g.matrices.push(hh.clone()),g.colors.push(h===void 0?this.white:new K(h))}addBottom(t,e,n,s,i,r,o,l=0,c=0,u=0,h,p="main"){this.add(t,e,n+r/2,s,i,r,o,l,c,u,h,p)}geometry(t){let e=this.geoCache.get(t);if(!e){const n=Qr[t];e=i1(n.top,n.side,n.bottom),this.geoCache.set(t,e)}return e}build(t,e){let n=0,s=0;for(const[,i]of this.buckets){const r=Qr[i.defKey],o=i.matrices.length;if(o===0)continue;const l=e[r.material]||e.atlas,c=new Zo(this.geometry(i.defKey),l,o);c.name=`vx-${i.defKey}`;for(let u=0;u<o;u++)c.setMatrixAt(u,i.matrices[u]),c.setColorAt(u,i.colors[u]);c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.castShadow=r.material==="atlas"&&r.shadow!==!1,c.receiveShadow=r.material==="atlas",c.matrixAutoUpdate=!1,c.computeBoundingSphere(),t.add(c),n+=o,s++}return{instances:n,meshes:s}}}function a1(a){const t=new re({map:a,roughness:.94,metalness:.015});t.name="block-atlas";const e=(n,s,i)=>new re({color:n,emissive:s,emissiveIntensity:i,roughness:.34,metalness:.12});return{atlas:t,cyan:e(9437156,5832672,2.7),ember:e(16747066,16733460,3.4),lantern:e(16767124,16753995,2.8),pale:e(15854294,10394499,.28),cyanCrystal:e(10221026,4052929,1.15),emberCrystal:e(16753237,16736288,1.1)}}const xt=112,fe=1.6,ti=(xt-1)/2*fe,za=5.65,r1=[[52,62],[42,54],[31,46],[24,41],[20,36],[11,28],[2,17],[-7,7],[-17,-7],[-29,-23],[-39,-35],[-46,-46]];new K("#ffffff");function to(a){return 6+16*Math.sin(a*.033+.6)+4*Math.sin(a*.09+.2)}function hs(a){return 5.1+.8*Math.sin(a*.07+.4)}class o1{scene;atlas;materials;sunDir=new E(-.58,.36,.43).normalize();camp=new E(52,0,62);arena=new E(-46,0,-46);ancientTree=new E(-3,0,-12);arenaRadius=20;campY;arenaY;startPos=new E(58,0,67.5);bossSpawn=new E(-46,0,-49);landmarks=[{name:"雾隐营地",sub:"HUNTERS’ REST",x:52,z:62,r:16},{name:"翠风原",sub:"THE EMERALD DOWNS",x:26,z:45,r:20},{name:"镜溪古桥",sub:"MIRROR CREEK BRIDGE",x:20,z:35,r:14},{name:"古树岭",sub:"ELDERWOOD RISE",x:-6,z:-5,r:21},{name:"赤枫谷",sub:"EMBER MAPLE VALE",x:-29,z:-24,r:23},{name:"烬角王庭",sub:"COURT OF THE EMBERHORN",x:-46,z:-46,r:31}];levels=new Int16Array(xt*xt);topKeys=new Array(xt*xt).fill("grass");pathDist=new Float32Array(xt*xt);riverDist=new Float32Array(xt*xt);path=[];bridge=null;landmarksReady=!1;terrainBuilder=new uh;decorBuilder=new uh;sun;fill;hemi;sky;skyMat;sunSprite;water;waterMat;cloudMesh;farGroup=new Qt;grassMat;windUniform={value:0};birds=[];fireflies;fireflyData=[];scoutflies;scoutflyData=[];runeMats=[];runeRings=[];campfire;pickups=[];colliders=[];grassCount=0;treeCount=0;instanceCount=0;drawCallsBefore=0;minimapBase;scoutTexture;arenaGlow;arenaGlowBase=75;arenaHeat=0;gate=null;pathCurve;noise2D;rng=new en("cang-ling-2026");timeAcc=0;decorFinalized=!1;lastPlayerPos=new E;constructor(t){this.scene=t,this.atlas=n1(),this.materials=a1(this.atlas.texture);const e=new en("height-field-77");this.noise2D=Zg(()=>e.next()),this.campY=13*fe,this.arenaY=8*fe,this.startPos.y=this.campY,this.bossSpawn.y=this.arenaY,this.camp.y=this.campY,this.arena.y=this.arenaY,this.scene.fog=new yl(13158838,.0034),this.scoutTexture=this.makeGlowTexture(),this.ensureWindMaterial()}async build(t){await t(.08,"勘测苍岭地貌"),this.generatePath(),this.generateHeights(),await t(.2,"铺开河谷与山脊"),this.classifyTerrain(),this.buildTerrain(),await t(.4,"种下赤枫与千年古树"),this.buildFeatures(),await t(.58,"搭起雾隐营地与镜溪古桥"),this.buildCamp(),this.buildBridge(),await t(.7,"点亮烬角王庭"),this.buildArena(),this.buildSigns(),this.buildPickups(),await t(.8,"卷起流云与风"),this.buildEnvironment(),await t(.9,"校准引路萤与猎人地图"),this.finalizeDecor(),this.buildMinimap(),this.landmarksReady=!0,await t(.97,"唤醒烬角兽")}fbm(t,e,n=4,s=2,i=.5){let r=1,o=1,l=0,c=0;for(let u=0;u<n;u++)l+=this.noise2D(t*o,e*o)*r,c+=r,r*=i,o*=s;return l/c}ridged(t,e,n=3){let s=1,i=1,r=0,o=0;for(let l=0;l<n;l++){const c=1-Math.abs(this.noise2D(t*i+31.4,e*i-17.2));r+=c*c*s,o+=s,s*=.5,i*=2.1}return r/o}worldX(t){return(t-(xt-1)/2)*fe}worldZ(t){return(t-(xt-1)/2)*fe}cellIndex(t,e){const n=ie(Math.round(t/fe+(xt-1)/2),0,xt-1);return ie(Math.round(e/fe+(xt-1)/2),0,xt-1)*xt+n}hash(t,e,n=0){let s=Math.imul(t+101,374761393)+Math.imul(e+53,668265263)+Math.imul(n+7,1447);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967295}generatePath(){const t=r1.map(([i,r])=>new E(i,0,r));this.pathCurve=new Xd(t,!1,"catmullrom",.5);const e=this.pathCurve.getSpacedPoints(208);this.path=e.map((i,r)=>{const o=r/(e.length-1),l=.8*Math.sin(o*Math.PI*2.1+.3)+.32*Math.sin(o*Math.PI*5.2),c=ie(Math.round(12-5*o+l),7,12);return{x:i.x,z:i.z,level:c,y:(c+1)*fe,t:o}});let n=-1,s=-1;for(let i=0;i<this.path.length;i++){const r=this.path[i],o=hs(r.z);if(Math.abs(r.x-to(r.z))<o+5.3)n<0&&(n=i),s=i;else if(n>=0&&s>=0&&i-s>5)break}if(n>=0){const i=this.path[Math.max(0,n-2)],r=this.path[Math.min(this.path.length-1,s+2)];let o=7;for(let h=Math.max(0,n-2);h<=Math.min(this.path.length-1,s+2);h++)o=Math.max(o,this.path[h].level);const l=r.x-i.x,c=r.z-i.z,u=Math.hypot(l,c);this.bridge={x:i.x,z:i.z,dirX:l/u,dirZ:c/u,length:u,deckY:(o+1)*fe+.28,halfWidth:2.7}}}generateHeights(){const t=this.camp.x,e=this.camp.z,n=this.arena.x,s=this.arena.z;for(let i=0;i<xt;i++)for(let r=0;r<xt;r++){const o=this.worldX(r),l=this.worldZ(i);let c=8.4+this.fbm(o*.014,l*.014,4)*4.9+(1-Math.abs(this.fbm(o*.0055+7.3,l*.0055-2.1,3)))*2;const u=Ge(51,86,-o);c+=u*(8+10*this.ridged(o*.016,l*.016,3));const h=Ge(52,86,-l);c+=h*(7+9*this.ridged(o*.015+11.1,l*.015-3.2,3)),c+=Ge(78,94,o)*4.5,c+=Ge(78,94,l)*4.5,c=ie(c,4.6,37.5);const p=Math.abs(o-to(l)),d=hs(l),g=1-Ge(d,d+6.2,p);c=kt(c,2,g),this.riverDist[i*xt+r]=p;let x=1/0,m=this.path[0];for(let R=0;R<this.path.length;R++){const C=this.path[R],w=(C.x-o)*(C.x-o)+(C.z-l)*(C.z-l);w<x&&(x=w,m=C)}const f=Math.sqrt(x);this.pathDist[i*xt+r]=f;const _=(1-Ge(3.3,9.5,f))*(1-g);c=kt(c,m.level,_);const v=Math.hypot(o-t,l-e),M=1-Ge(11.5,19,v);c=kt(c,12,M);const T=Math.hypot(o-n,l-s),A=1-Ge(20,33,T);c=kt(c,7,A),this.levels[i*xt+r]=ie(Math.round(c),2,38)}}classifyTerrain(){const t=this.arena.x,e=this.arena.z,n=this.camp.x,s=this.camp.z;for(let i=0;i<xt;i++)for(let r=0;r<xt;r++){const o=i*xt+r,l=this.worldX(r),c=this.worldZ(i),u=this.levels[o],h=this.pathDist[o],p=this.riverDist[o],d=hs(c),g=Math.hypot(l-t,c-e),x=Math.hypot(l-n,c-s),m=this.hash(r,i,2);let f;if(p<d+.2||u<=2)f="riverbed";else if(g<19.8)g<3.8||g>9.6&&g<11&&m>.32?f="rune":m<.16?f="moss":m<.27?f="ember":f="arena";else if(x<11.2)x<2.7||m<.2?f="path":m>.82?f="moss":f="grass";else if(h<3.25)f=m>.88?"gravel":"path";else if(p<d+2.3&&u<=5)f=m>.55?"sand":"gravel";else{const _=Ge(60,41,g+this.fbm(l*.05,c*.05,2)*9);u>=25?f="snow":u>=20||(l<-63||c<-61)&&u>=14?f="stone":_>.42?f=m>.9?"moss":"autumn":m>.9?f="moss":f="grass"}this.topKeys[o]=f}}subKey(t,e){return e===0?t:t==="riverbed"?e===1?"mud":"gravel":t==="sand"||t==="gravel"?e===1?"sand":"stone":t==="grass"||t==="autumn"||t==="moss"||t==="path"?e<=2?"dirt":"stone":(t==="arena"||t==="rune"||t==="ember")&&e<=2?"stone_dark":"stone"}buildTerrain(){const t=this.terrainBuilder,e=new K;for(let n=0;n<xt;n++)for(let s=0;s<xt;s++){const i=n*xt+s,r=this.levels[i];let o=r;s>0&&(o=Math.min(o,this.levels[i-1])),s<xt-1&&(o=Math.min(o,this.levels[i+1])),n>0&&(o=Math.min(o,this.levels[i-xt])),n<xt-1&&(o=Math.min(o,this.levels[i+xt]));const l=Math.max(0,Math.min(r,o)-1),c=this.worldX(s),u=this.worldZ(n),h=this.topKeys[i],p=`t${Math.floor(s/38)}_${Math.floor(n/38)}`;for(let d=l;d<=r;d++){const g=d===r?h:this.subKey(h,r-d),x=.9+this.hash(s,n,d+11)*.16;e.setRGB(x,x,x*.97),t.add(g,c,(d+.5)*fe,u,fe,fe,fe,0,0,0,e,p)}}}cellTop(t,e){return(this.levels[e*xt+t]+1)*fe}rawHeight(t,e){const n=ie(t/fe+(xt-1)/2,0,xt-1.001),s=ie(e/fe+(xt-1)/2,0,xt-1.001),i=Math.floor(n),r=Math.floor(s),o=n-i,l=s-r,c=this.cellTop(i,r),u=this.cellTop(i+1,r),h=this.cellTop(i,r+1),p=this.cellTop(i+1,r+1);return kt(kt(c,u,o),kt(h,p,o),l)}getHeight(t,e){const n=this.rawHeight(t,e),s=this.bridge;if(s){const i=t-s.x,r=e-s.z,o=i*s.dirX+r*s.dirZ,l=-i*s.dirZ+r*s.dirX;if(Math.abs(l)<=s.halfWidth+.15){if(o>=0&&o<=s.length)return s.deckY;if(o>=-1.7&&o<0)return kt(n,s.deckY,Ge(0,1,(o+1.7)/1.7));if(o>s.length&&o<=s.length+1.7)return kt(s.deckY,Math.max(s.deckY,n),(o-s.length)/1.7)}if(o>-1.7&&o<s.length+1.7&&Math.abs(l)<s.halfWidth)return Math.max(n,s.deckY)}return n}isOnBridge(t,e){const n=this.bridge;if(!n)return!1;const s=t-n.x,i=e-n.z,r=s*n.dirX+i*n.dirZ,o=-s*n.dirZ+i*n.dirX;return r>=-.2&&r<=n.length+.2&&Math.abs(o)<=n.halfWidth}isWaterAt(t,e){return this.isOnBridge(t,e)?!1:this.rawHeight(t,e)<za-.15}surfaceAt(t,e){return this.topKeys[this.cellIndex(t,e)]}clampToWorld(t){t.x=ie(t.x,-81,81),t.z=ie(t.z,-81,81)}pathPointAt(t){const e=ee(t)*(this.path.length-1),n=Math.min(this.path.length-1,Math.floor(e));return this.path[n]}bridgeCenter(){if(!this.bridge)return new E(20,15,36);const t=this.bridge;return new E(t.x+t.dirX*t.length*.5,t.deckY+2.2,t.z+t.dirZ*t.length*.5)}buildMinimap(){const e=document.createElement("canvas");e.width=e.height=320;const n=e.getContext("2d"),s=n.createImageData(320,320),i={grass:[93,125,65],moss:[81,111,72],autumn:[147,80,46],stone:[112,118,114],snow:[212,220,215],sand:[178,157,111],gravel:[125,126,113],path:[160,139,100],dirt:[106,76,52],mud:[72,58,44],riverbed:[41,84,86],arena:[87,89,83],rune:[129,104,66],ember:[78,65,60],brick:[95,99,96],basalt:[49,52,57],planks:[141,107,71],gravel2:[120,120,110]},r=(c,u,h)=>Math.max(u,Math.min(h,c));for(let c=0;c<320;c++)for(let u=0;u<320;u++){const h=(u/319*2-1)*ti,p=(c/319*2-1)*ti,d=r(Math.round(h/fe+(xt-1)/2),0,xt-1),g=r(Math.round(p/fe+(xt-1)/2),0,xt-1),x=this.topKeys[g*xt+d];let m=i[x]||[84,108,65];const f=this.levels[g*xt+d],_=this.levels[g*xt+r(d-1,0,xt-1)],v=this.levels[r(g-1,0,xt-1)*xt+d],M=r((f-_+(f-v))*16,-38,45);let T=m[0]+M,A=m[1]+M,R=m[2]+M;x==="riverbed"&&(T=44,A=104+(f===2?18:0),R=113),Math.max(Math.abs(h),Math.abs(p))>83&&(T*=.68,A*=.68,R*=.68);const C=this.hash(d,g,31)*12-6,w=(c*320+u)*4;s.data[w]=r(T+C,0,255),s.data[w+1]=r(A+C,0,255),s.data[w+2]=r(R+C,0,255),s.data[w+3]=255}n.putImageData(s,0,0),n.lineCap="round",n.lineJoin="round",n.strokeStyle="rgba(245, 218, 159, 0.82)",n.lineWidth=2.2,n.beginPath();for(let c=0;c<this.path.length;c+=2){const u=this.path[c],h=(u.x/ti*.5+.5)*320,p=(u.z/ti*.5+.5)*320;c===0?n.moveTo(h,p):n.lineTo(h,p)}n.stroke(),n.strokeStyle="rgba(30, 25, 20, 0.45)",n.lineWidth=4.5,n.globalCompositeOperation="destination-over",n.stroke(),n.globalCompositeOperation="source-over";const o=(this.arena.x/ti*.5+.5)*320,l=(this.arena.z/ti*.5+.5)*320;n.strokeStyle="rgba(255, 168, 87, 0.7)",n.lineWidth=1.5,n.beginPath(),n.arc(o,l,this.arenaRadius/ti*.5*320,0,Tt),n.stroke(),this.minimapBase=e}makeGlowTexture(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.18,"rgba(255,255,255,0.95)"),n.addColorStop(.45,"rgba(255,255,255,0.32)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const s=new er(t);return s.colorSpace=nn,s}ensureWindMaterial(){const t=this.materials.atlas.clone();t.alphaTest=.46,t.side=He,t.name="windy-foliage-cards",t.onBeforeCompile=e=>{e.uniforms.uWindTime=this.windUniform,e.vertexShader=`uniform float uWindTime;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 windOrigin = instanceMatrix[3].xyz;
          float windSway = sin(uWindTime * 1.65 + windOrigin.x * 0.37 + windOrigin.z * 0.29)
            + 0.35 * sin(uWindTime * 3.3 + windOrigin.x * 0.81);
          transformed.x += windSway * 0.085 * uv.y * uv.y;
          transformed.z += windSway * 0.032 * uv.y * uv.y;
        #endif`)},t.customProgramCacheKey=()=>"voxel-wind-cards",this.grassMat=t}localPoint(t,e,n,s,i){const r=Math.cos(n),o=Math.sin(n);return[t+s*r+i*o,e-s*o+i*r]}addLocal(t,e,n,s,i,r,o,l,c,u,h,p,d=0,g=0,x=0,m,f="structures"){const[_,v]=this.localPoint(n,i,r,o,c);t.add(e,_,s+l,v,u,h,p,d,r+g,x,m,f)}addCollider(t,e,n){this.colliders.push({x:t,z:e,r:n})}resolveCollisions(t,e,n=!1){for(let s=0;s<2;s++)for(const i of this.colliders){if(n&&Math.hypot(i.x-this.arena.x,i.z-this.arena.z)<19)continue;const r=t.x-i.x,o=t.z-i.z,l=e+i.r,c=r*r+o*o;if(c<l*l&&c>1e-6){const u=Math.sqrt(c),h=l-u;t.x+=r/u*h,t.z+=o/u*h}}}cellCenter(t,e){const n=ie(Math.round(t/fe+(xt-1)/2),0,xt-1),s=ie(Math.round(e/fe+(xt-1)/2),0,xt-1),i=s*xt+n;return{i:n,j:s,idx:i,x:this.worldX(n),z:this.worldZ(s),level:this.levels[i],top:this.cellTop(n,s),key:this.topKeys[i]}}validNature(t,e,n=5.5,s=27,i=14,r=3){const o=this.cellCenter(t,e);return o.key==="path"||o.key==="riverbed"||o.key==="arena"||o.key==="rune"||o.key==="ember"||this.pathDist[o.idx]<n||this.riverDist[o.idx]<hs(o.z)+r||Math.hypot(o.x-this.camp.x,o.z-this.camp.z)<i||Math.hypot(o.x-this.arena.x,o.z-this.arena.z)<s||Math.hypot(o.x-this.ancientTree.x,o.z-this.ancientTree.z)<12||this.isOnBridge(o.x,o.z)||Math.abs(o.x)>81||Math.abs(o.z)>81?null:o}buildFeatures(){const t=this.decorBuilder,e=new en("cang-ling-flora-52");this.buildAncientTree();const n=new Map,s=5.5,i=(l,c)=>`${Math.floor((l+100)/s)}_${Math.floor((c+100)/s)}`,r=(l,c,u)=>{const h=Math.floor((l+100)/s),p=Math.floor((c+100)/s);for(let d=-1;d<=1;d++)for(let g=-1;g<=1;g++){const x=n.get(`${h+d}_${p+g}`);if(x){for(const[m,f]of x)if((m-l)**2+(f-c)**2<u*u)return!1}}return!0},o=238;for(let l=0;l<4200&&this.treeCount<o;l++){const c=e.range(-81,81),u=e.range(-81,81),h=this.cellCenter(c,u),p=h.x,d=h.z,g=h.key==="snow";if(!["grass","moss","autumn","snow","stone"].includes(h.key)||g===!1&&h.level>=25||this.pathDist[h.idx]<6.2||this.riverDist[h.idx]<hs(d)+3.5||Math.hypot(p-this.camp.x,d-this.camp.z)<17||Math.hypot(p-this.arena.x,d-this.arena.z)<28.5||Math.hypot(p-this.ancientTree.x,d-this.ancientTree.z)<13||Math.abs(p)>82||Math.abs(d)>82||Math.max(Math.abs(h.level-this.levels[h.idx-1]),Math.abs(h.level-this.levels[h.idx+1]),Math.abs(h.level-this.levels[h.idx-xt]),Math.abs(h.level-this.levels[h.idx+xt]))>3||!r(p,d,g?3.6:4.3))continue;const f=Ge(61,41,Math.hypot(p-this.arena.x,d-this.arena.z)+this.fbm(p*.05,d*.05,2)*9);let _;g||h.level>=19&&e.chance(.8)?_="pineSnow":f>.4?_=e.chance(.72)?"maple":e.chance(.55)?"gold":"maple":h.level>=15||d<-26&&e.chance(.62)?_="pine":_=e.chance(.16)?"maple":e.chance(.08)?"gold":"oak";const v=e.range(.84,1.22)*(_==="oak"||_==="maple"?1.05:1),M=`f${Math.floor((p+100)/45)}_${Math.floor((d+100)/45)}`;this.buildTree(_,p,h.top,d,v,e,M);const T=n.get(i(p,d));T?T.push([p,d]):n.set(i(p,d),[[p,d]]),this.addCollider(p,d,.72*v),this.treeCount++}for(let l=0;l<260;l++){const c=e.range(-78,78),u=e.range(-78,78),h=this.validNature(c,u,4.6,27,12,2.6);if(!h||!["grass","moss","autumn"].includes(h.key))continue;const d=Ge(58,42,Math.hypot(c-this.arena.x,u-this.arena.z))>.35?["leaf_red","leaf_gold","leaf_dark_red"]:["leaf_green","leaf_green","leaf_gold"],g=e.int(3,6);for(let x=0;x<g;x++){const m=e.range(.75,1.25),f=e.range(.84,1.06);t.add(e.pick(d),h.x+e.range(-.8,.8),h.top+m*.36+e.range(0,.5),h.z+e.range(-.8,.8),m,m*.8,m,0,e.range(0,Tt),0,new K(f,f,f*.94),"bushes")}}for(let l=0;l<170;l++){const c=e.range(-78,78),u=e.range(-78,78),h=this.validNature(c,u,4.2,27,12,2.2);if(!h)continue;const p=e.int(3,7);let d=0;for(let g=0;g<p;g++){const x=e.range(.9,2.1),m=e.range(-1.3,1.3),f=e.range(-1.3,1.3);d=Math.max(d,Math.hypot(m,f)+x*.4);const _=["stone","stone_dark","moss","stone","basalt"];t.add(e.pick(_),h.x+m,h.top+x*.38+e.range(0,.45),h.z+f,x*e.range(.85,1.1),x*.8,x*e.range(.85,1.1),0,e.range(0,Tt),0,new K().setScalar(e.range(.82,1.04)),"rocks")}d>1.8&&this.addCollider(h.x,h.z,d*.72)}for(let l=0;l<80;l++){const c=e.range(-78,78),u=e.range(-78,78),h=this.validNature(c,u,4.6,27,12,3);if(!h||!["grass","moss","autumn"].includes(h.key))continue;const p=e.range(0,Tt),d=e.range(2.6,4.2);t.add("log",h.x,h.top+.42,h.z,.72,.72,d,0,p,0,new K(.82,.8,.76),"fallenlogs");for(let g=0;g<3;g++){const x=e.range(.16,.3);t.add(e.chance(.5)?"moss":"leaf_green",h.x+e.range(-1.2,1.2),h.top+.74,h.z+e.range(-1.4,1.4),x,.3,x,0,e.range(0,Tt),0,new K(.8,1,.8),"fallenlogs")}this.addCollider(h.x,h.z,.65)}for(let l=0;l<80;l++){const c=e.range(0,Tt),u=e.range(22,35),h=this.arena.x+Math.cos(c)*u,p=this.arena.z+Math.sin(c)*u,d=this.validNature(h,p,4.2,20.5,14,2.4);if(!d||d.level<4||!e.chance(.6))continue;const g=e.int(2,3);for(let x=0;x<g;x++){const m=e.range(.45,1.15);t.add("ember_crystal",d.x+e.range(-.8,.8),d.top+m*.44,d.z+e.range(-.8,.8),e.range(.19,.31),m,e.range(.19,.31),e.range(-.28,.28),e.range(0,Tt),e.range(-.3,.3),new K(1,.85+x*.03,.72),"crystals")}this.addCollider(d.x,d.z,.62)}for(let l=0;l<40;l++){const c=e.range(0,Tt),u=e.range(7.3,11.5),h=this.ancientTree.x+Math.cos(c)*u,p=this.ancientTree.z+Math.sin(c)*u,d=this.validNature(h,p,4.5,27,14,2.4);if(d)for(let g=0;g<e.int(3,4);g++){const x=e.range(.55,1.4);t.add("cyan_crystal",d.x+e.range(-.6,.6),d.top+x*.44,d.z+e.range(-.6,.6),e.range(.18,.3),x,e.range(.18,.3),e.range(-.3,.3),e.range(0,Tt),e.range(-.3,.3),new K(.82,1,.94),"crystals")}}this.buildGroundCards()}buildTree(t,e,n,s,i,r,o){const l=this.decorBuilder,c=t==="pine"||t==="pineSnow",u=c?r.int(8,11):r.int(5,7),h=fe*i,p=fe*(c?.48:.62)*i,d=new K(.82+r.range(-.05,.08),.8,.78);for(let v=0;v<u;v++)l.add("log",e,n-.05+v*h+h*.5,s,p,h*1.01,p,0,r.range(-.08,.08),0,d,o);const g=c?3:4;for(let v=0;v<g;v++){const M=v/g*Tt+r.range(-.4,.4),T=r.range(.9,1.3)*i;l.add("log",e+Math.cos(M)*T*.55,n+.27,s+Math.sin(M)*T*.55,p*.72,.3,T,0,-M,0,d,o)}const x=n+u*h-.2;let m;if(t==="maple"?m=["leaf_red","leaf_red","leaf_red","leaf_gold","leaf_dark_red"]:t==="gold"?m=["leaf_gold","leaf_gold","leaf_red","leaf_gold","leaf_dark_red"]:t==="pine"?m=["pine","pine","pine","pine_snow"]:t==="pineSnow"?m=["pine_snow","pine_snow","pine","pine_snow"]:m=["leaf_green","leaf_green","leaf_green","leaf_green","leaf_gold"],c){for(let T=0;T<5;T++){const A=(2.55-T*.45)*i*(.92+r.next()*.16),R=x+(.2+T*1.45)*i,C=1.25*i;for(let w=-A;w<=A+.01;w+=C)for(let y=-A;y<=A+.01;y+=C){const P=Math.hypot(w,y);if(P>A+.2||P>A*.65&&(Math.round(w/C)+Math.round(y/C)&1)!==0||r.chance(.08))continue;const I=r.range(1.35,1.7)*i,z=r.range(.82,1.05);l.add(r.pick(m),e+w+r.range(-.12,.12),R+r.range(-.2,.2),s+y+r.range(-.12,.12),I,I*.8,I,0,r.range(0,Tt),0,new K(z,z,z*.96),o)}}const M=1.15*i;l.add(m[0],e,x+(.2+5*1.45)*i,s,M,M*1.35,M,0,0,0,void 0,o);return}const f=[{dy:.65,r:2.45},{dy:2.15,r:3.06},{dy:3.65,r:2.75},{dy:4.95,r:1.65}];for(let v=0;v<f.length;v++){const M=f[v],T=M.r*i,A=1.52*i,R=x+M.dy*i+.7;for(let C=-T;C<=T+.01;C+=A)for(let w=-T;w<=T+.01;w+=A){const y=Math.hypot(C,w);if(y>T+.15||y>T*.74&&r.chance(.42)||r.chance(.1+v*.025))continue;const I=r.range(1.5,2)*i,z=r.range(.8,1.08);l.add(r.pick(m),e+C+r.range(-.18,.18),R+r.range(-.22,.22),s+w+r.range(-.18,.18),I,I*r.range(.72,.9),I,0,r.range(0,Tt),0,new K(z,z,z*.93),o)}}const _=1.55*i;l.add(m[0],e,x+6.1*i+.6,s,_,_*.9,_,0,r.range(0,Tt),0,void 0,o)}buildAncientTree(){const t=this.decorBuilder,e=new en("elderwood-heart-1"),n=this.cellCenter(this.ancientTree.x,this.ancientTree.z),s=n.x,i=n.z,r=n.top;this.ancientTree.set(s,r,i),this.addCollider(s,i,3.1);const o="elderwood",l=new K(.9,.88,.83);for(let h=0;h<15;h++)for(const p of[-.86,.86])for(const d of[-.86,.86])t.add("ancient_log",s+p,r-.2+h*fe+fe*.5,i+d,1.78,fe*1.015,1.78,0,h%3*.05,0,l,o);for(let h=0;h<10;h++){const p=h/10*Tt+e.range(-.25,.25);for(let d=0;d<3;d++){const g=2.4+d*1.5,x=1.5-d*.35,m=s+Math.cos(p)*g,f=i+Math.sin(p)*g,_=this.rawHeight(m,f);t.add("ancient_log",m,_+x*.35,f,2.1-d*.25,x,1.9-d*.2,0,-p,.12,new K(.84,.86,.78),o)}}for(let h=0;h<12;h++){const p=e.range(0,Tt),d=r+e.range(3.5,18),g=2.15;t.add("ancient_log",s+Math.cos(p)*g,d,i+Math.sin(p)*g,e.range(1.3,2.2),e.range(1.4,2.6),e.range(1.2,1.9),e.range(-.2,.2),p,0,l,o),h%2===0&&t.add("cyan_crystal",s+Math.cos(p)*2.9,d+.2,i+Math.sin(p)*2.9,.3,e.range(.8,1.6),.3,0,p,e.range(-.3,.3),new K(.8,1,.95),o)}const c=[{dy:20,r:7},{dy:23.3,r:9.2},{dy:26.8,r:8.4},{dy:30,r:6.2},{dy:32.8,r:3.6}],u=["ancient_leaf","ancient_leaf","leaf_green","ancient_leaf","leaf_green"];for(let h=0;h<c.length;h++){const p=c[h],d=2.55;for(let g=-p.r;g<=p.r+.01;g+=d)for(let x=-p.r;x<=p.r+.01;x+=d){const m=Math.hypot(g,x);if(m>p.r+.4||m>p.r*.72&&e.chance(.4)||e.chance(.12))continue;const f=e.range(2.6,3.5)*(.9+(p.r-m)/p.r*.22),_=e.range(.82,1.06);t.add(e.pick(u),s+g+e.range(-.45,.45),r+p.dy+e.range(-.55,.55),i+x+e.range(-.45,.45),f,f*e.range(.55,.75),f,0,e.range(0,Tt),0,new K(_,_*1.02,_*.96),o)}}for(let h=0;h<34;h++){const p=e.range(0,Tt),d=e.range(4,8.4),g=s+Math.cos(p)*d,x=i+Math.sin(p)*d,m=r+e.range(21,26.5),f=e.int(2,5),_=h%3===0;for(let v=0;v<f;v++)_?t.add("cyan_crystal",g+e.range(-.15,.15),m-v*.65,x+e.range(-.15,.15),.16,.62,.16,0,0,0,new K(.72,1,.92),o):t.add("leaf_green",g,m-v*.72,x,.42,.68,.42,0,e.range(0,Tt),0,new K(.62,.92,.78),o)}for(let h=0;h<26;h++){const p=e.range(0,Tt),d=e.range(3.8,7.2),g=s+Math.cos(p)*d,x=i+Math.sin(p)*d,m=this.rawHeight(g,x);h%3===0?t.add("cyan_crystal",g,m+e.range(.45,.9),x,.24,e.range(.5,1.2),.24,0,e.range(0,Tt),e.range(-.2,.2),new K(.8,1,.95),o):t.add("moss",g,m+.07,x,e.range(1,1.7),.11,e.range(1,1.7),0,e.range(0,Tt),0,new K(.78,.98,.88),o)}}buildGroundCards(){const t=new en("meadow-cards-9"),e=new Map,n=(h,p)=>{let d=e.get(h);d||(d=[],e.set(h,d)),d.push(p)},s={green:[new K(.86,1,.76),new K(.96,.98,.78),new K(.74,.93,.72)],autumn:[new K(1.02,.8,.55),new K(.92,.7,.48),new K(1.04,.9,.63)],reed:[new K(.9,.95,.68),new K(.82,.84,.62),new K(1,.9,.68)]};let i=0,r=0,o=0,l=0;for(let h=0;h<1e4&&i+r<3900;h++){const p=t.range(-81,81),d=t.range(-81,81),g=ie(Math.round(p/fe+(xt-1)/2),0,xt-1),x=ie(Math.round(d/fe+(xt-1)/2),0,xt-1),m=x*xt+g,f=this.topKeys[m];if(f!=="grass"&&f!=="moss"&&f!=="autumn"||this.pathDist[m]<2.25)continue;const _=this.cellTop(g,x),v=this.worldX(g)+t.range(-.62,.62),M=this.worldZ(x)+t.range(-.62,.62);if(Math.hypot(v-this.arena.x,M-this.arena.z)<21.5||Math.hypot(v-this.camp.x,M-this.camp.z)<7.5||this.isOnBridge(v,M))continue;const T=f==="autumn",A=t.range(.75,1.35);n(O.GRASS_BLADE,{x:v,y:_,z:M,s:A,h:t.range(.75,1.45),ry:t.range(0,Tt),col:t.pick(T?s.autumn:s.green).clone().multiplyScalar(t.range(.86,1.05))}),T?r++:i++}for(let h=0;h<4200&&o<360;h++){const p=t.range(-80,80),d=t.range(-80,80),g=ie(Math.round(d/fe+(xt-1)/2),0,xt-1),x=ie(Math.round(p/fe+(xt-1)/2),0,xt-1),m=x*xt+g,f=hs(this.worldZ(x));if(this.riverDist[m]<f+.3||this.riverDist[m]>f+2.9||this.pathDist[m]<4.2)continue;const _=this.worldX(g)+t.range(-.6,.6),v=this.worldZ(x)+t.range(-.6,.6);this.isOnBridge(_,v)||(n(O.REED,{x:_,y:this.cellTop(g,x),z:v,s:t.range(.8,1.25),h:t.range(1,1.65),ry:t.range(0,Tt),col:t.pick(s.reed).clone().multiplyScalar(t.range(.85,1.05))}),o++)}for(let h=0;h<5e3&&l<470;h++){const p=t.range(-80,80),d=t.range(-80,80),g=ie(Math.round(p/fe+(xt-1)/2),0,xt-1),x=ie(Math.round(d/fe+(xt-1)/2),0,xt-1),m=x*xt+g,f=this.topKeys[m];if(f!=="grass"&&f!=="moss"&&f!=="autumn"||this.pathDist[m]<2.7)continue;const _=this.worldX(g)+t.range(-.55,.55),v=this.worldZ(x)+t.range(-.55,.55);if(Math.hypot(_-this.arena.x,v-this.arena.z)<22||Math.hypot(_-this.camp.x,v-this.camp.z)<8.5)continue;const M=t.chance(.62)?O.FLOWER_CYAN:t.chance(.5)?O.FLOWER_GOLD:O.FLOWER_RED;n(M,{x:_,y:this.cellTop(g,x),z:v,s:t.range(.72,1.15),h:t.range(.8,1.2),ry:t.range(0,Tt),col:new K(1,1,1)}),l++}const c={[O.GRASS_BLADE]:[.46,.82],[O.REED]:[.57,1.22],[O.FLOWER_GOLD]:[.5,.62],[O.FLOWER_CYAN]:[.5,.62],[O.FLOWER_RED]:[.5,.62]},u=new Be;for(const[h,p]of e){const[d,g]=c[h],x=s1(h,d,g),m=new Zo(x,this.grassMat,p.length);m.name=`cards-${h}`;for(let f=0;f<p.length;f++){const _=p[f];u.position.set(_.x,_.y+.01,_.z),u.rotation.set(0,_.ry,0),u.scale.set(_.s,_.s*_.h,_.s),u.updateMatrix(),m.setMatrixAt(f,u.matrix),m.setColorAt(f,_.col)}m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),m.castShadow=!1,m.receiveShadow=!1,m.computeBoundingSphere(),this.scene.add(m),this.grassCount+=p.length}}buildCamp(){const t=this.decorBuilder,e=new en("mist-camp-31"),n=this.campY,s="camp",i=new K(.76,.72,.66),r=new K(1.02,.9,.8),o=45.5,l=66,c=Math.atan2(55.2-o,60.8-l),u=n;this.addLocal(t,"planks",o,u,l,c,0,.09,0,7.2,.14,7,0,0,0,r,s),this.addLocal(t,"cloth",o,u,l,c,0,1.65,-3.55,6.7,3.2,.2,0,0,0,r,s),this.addLocal(t,"roof",o,u,l,c,1.86,2.08,0,4.75,.24,7.5,0,0,-.75,r,s),this.addLocal(t,"roof",o,u,l,c,-1.86,2.08,0,4.75,.24,7.5,0,0,.75,r,s);for(const y of[-2.35,0,2.35])this.addLocal(t,"cloth",o,u,l,c,1.77,2.14,y,4.65,.27,.34,0,0,-.75,r,s),this.addLocal(t,"cloth",o,u,l,c,-1.77,2.14,y,4.65,.27,.34,0,0,.75,r,s);this.addLocal(t,"log",o,u,l,c,0,3.78,0,.26,.26,7.85,0,0,0,i,s);for(const y of[-3.25,3.25])for(const P of[-3.35,3.35])this.addLocal(t,"log",o,u,l,c,y,1.62,P,.28,3.3,.28,0,0,0,i,s);this.addLocal(t,"cloth",o,u,l,c,-2.45,1.72,3.48,1.85,2.7,.16,0,0,.12,r,s),this.addLocal(t,"cloth",o,u,l,c,2.45,1.72,3.48,1.85,2.7,.16,0,0,-.12,r,s),this.addLocal(t,"cloth",o,u,l,c,1.25,.34,-1.45,1.6,.26,3.1,0,0,0,new K(.86,.86,.88),s),this.addLocal(t,"roof",o,u,l,c,1.3,.53,-.2,1.55,.16,1.45,0,0,0,r,s),this.addLocal(t,"gold",o,u,l,c,1.35,.66,-2.55,.75,.2,.48,0,0,0,void 0,s),this.addLocal(t,"planks",o,u,l,c,-1.55,.58,-2.2,1.45,.9,.9,0,0,0,i,s),this.addLocal(t,"gold",o,u,l,c,-1.55,1.06,-2.2,1.5,.08,.95,0,0,0,void 0,s),this.addLocal(t,"lantern",o,u,l,c,0,2.95,2.6,.32,.44,.32,0,0,0,void 0,s),this.addLocal(t,"log",o,u,l,c,0,3.2,2.6,.06,.55,.06,0,0,0,i,s),this.addCollider(o,l,3.55);const h=55.2,p=60.8,d=this.getHeight(h,p);for(let y=0;y<9;y++){const P=y/9*Tt;t.add("stone",h+Math.cos(P)*1.22,d+.25,p+Math.sin(P)*1.22,.62,.44,.56,e.range(-.1,.1),P,0,new K().setScalar(e.range(.8,1.02)),s)}t.add("log",h,d+.36,p,.28,.28,1.65,.5,.6,0,i,s),t.add("log",h,d+.4,p,.28,.28,1.65,-.5,2.2,0,i,s);for(let y=0;y<4;y++)t.add("ember",h+e.range(-.4,.4),d+.36,p+e.range(-.4,.4),.42,.24,.4,0,e.range(0,Tt),0,void 0,s);const g=new Qt;g.position.set(h,d+.5,p),this.scene.add(g);const x=[],m=new Rn(1,1,1);for(let y=0;y<7;y++){const P=new oe(m,y%3===0?this.materials.lantern:this.materials.ember);P.position.set(e.range(-.3,.3),.12+y*.05,e.range(-.3,.3)),P.scale.setScalar(e.range(.16,.34)),P.userData.base=P.scale.x,P.userData.phase=e.range(0,Tt),P.castShadow=!1,g.add(P),x.push(P)}const f=new Qo(16751442,54,25,2);f.position.set(h,d+1.65,p),this.scene.add(f),this.campfire={pos:new E(h,d,p),flames:x,light:f,baseY:d},this.addCollider(h,p,1);for(const[y,P,I]of[[-2.7,.8,.5],[2.4,2.1,-.3],[-.4,-3,1.2]]){const z=h+y,G=p+P;t.add("log",z,this.getHeight(z,G)+.42,G,.55,.55,2.25,0,I,0,i,s)}const _=57.7,v=64.5,M=this.getHeight(_,v);t.add("planks",_,M+.68,v,1.38,1.36,1.38,0,.12,0,r,s),t.add("planks",_+.35,M+1.68,v-.15,.94,.94,.94,0,.5,0,i,s),t.add("planks",_-1.35,M+.46,v+.25,.9,.92,.9,0,-.2,0,r,s),t.add("gold",_-1.35,M+.95,v+.25,.92,.08,.92,0,-.2,0,void 0,s),t.add("log",_+.02,M+.68,v+.71,1.38,.18,.1,0,.12,0,i,s),t.add("gold",_+.06,M+.66,v+.79,.25,.3,.1,0,.12,0,void 0,s),this.addCollider(_,v,1.25),t.add("basalt",h+1.9,d+.55,p-.8,.8,.8,.8,0,.3,0,new K(.8,.8,.85),s),t.add("gold",h+1.9,d+.99,p-.8,.86,.1,.86,0,.3,0,void 0,s);const T=48.4,A=58.6,R=this.getHeight(T,A),C=Math.atan2(55.2-T,60.8-A);for(const y of[-1.15,1.15])this.addLocal(t,"log",T,R,A,C,y,1.15,0,.26,2.3,.26,0,0,0,i,s);this.addLocal(t,"log",T,R,A,C,0,2.2,0,2.8,.22,.22,0,0,0,i,s);for(let y=-1;y<=1;y++)this.addLocal(t,"stone_dark",T,R,A,C,y*.78,1.42,.14,.2,1.45,.1,0,0,.05,new K(.86,.9,.95),s),this.addLocal(t,"gold",T,R,A,C,y*.78,.72,.14,.54,.12,.16,0,0,.05,void 0,s),this.addLocal(t,"log",T,R,A,C,y*.78,.42,.14,.13,.52,.13,0,0,.05,i,s);this.addCollider(T,A,1.2);const w=[[60.1,62.9,-.4],[48.1,54.5,.35],[42.3,68.8,-.6]];for(const[y,P,I]of w){const z=this.getHeight(y,P);t.add("log",y,z+3.2,P,.24,6.4,.24,0,0,0,i,s),t.add("gold",y,z+6.52,P,.42,.3,.42,0,0,0,void 0,s),t.add("gold",y,z+6.2,P,2.1,.14,.14,0,I,0,void 0,s);const G=Math.cos(I),W=Math.sin(I),Z=y+.88*G,J=P-.88*W;t.add("banner",Z,z+5,J,1.65,2.25,.1,0,I,0,r,s),this.addCollider(y,P,.35)}}buildBridge(){const t=this.bridge;if(!t)return;const e=this.decorBuilder,n=new en("mirror-bridge-11"),s=Math.atan2(t.dirX,t.dirZ),i="bridge",r=new K(.74,.68,.6),o=Math.ceil(t.length/.98),l=t.length/o;for(let u=0;u<o;u++){const h=(u+.5)*l,p=t.x+t.dirX*h,d=t.z+t.dirZ*h,g=n.range(.82,1.04);e.add(u%6===3?"log":"planks",p,t.deckY-.11,d,t.halfWidth*2+n.range(-.1,.12),.22,l+.06,0,s+n.range(-.012,.012),0,new K(g,g*.96,g*.88),i)}for(const u of[-1,1])this.addLocal(e,"log",t.x,t.deckY,t.z,s,u*(t.halfWidth-.42),-.35,t.length/2,.34,.42,t.length,0,0,0,r,i);const c=[.35,t.length*.34,t.length*.67,t.length-.35];for(const u of[-1,1]){for(const h of c){const p=u*(t.halfWidth-.18),[d,g]=this.localPoint(t.x,t.z,s,p,h),x=t.deckY+1.55,m=Math.min(this.rawHeight(d,g)-.2,t.deckY-.25),f=Math.ceil((x-m)/1.5),_=(x-m)/f;for(let v=0;v<f;v++)e.add("log",d,m+(v+.5)*_,g,.23,_+.02,.23,0,0,0,r,i);e.add("lantern",d,x+.25,g,.36,.44,.36,0,0,0,void 0,i),this.addCollider(d,g,.34)}for(let h=0;h<c.length-1;h++){const p=c[h],d=c[h+1],g=Math.ceil((d-p)/1.4);for(let x=0;x<g;x++){const m=p+(x+.5)*(d-p)/g,f=u*(t.halfWidth-.18),[_,v]=this.localPoint(t.x,t.z,s,f,m);e.add("log",_,t.deckY+1.25,v,.17,.17,(d-p)/g+.05,0,s,0,r,i),x%2===0&&e.add("log",_,t.deckY+.55,v,.16,.16,(d-p)/g+.05,0,s,0,r,i),x%2===0&&this.addCollider(_,v,.3)}}}for(const u of[-1.25,t.length+1.25])for(const h of[-1,0,1]){const[p,d]=this.localPoint(t.x,t.z,s,h*1.45,u),g=this.getHeight(p,d);e.add("brick",p,g+.07,d,1.36,.16,1.2,0,s,0,new K(.88,.88,.8),i)}for(const u of[-2.9,t.length+2.9])for(const h of[-1,1]){const[p,d]=this.localPoint(t.x,t.z,s,h*3.15,u),g=this.getHeight(p,d);e.add("log",p,g+1,d,.24,2,.24,0,0,0,r,i),e.add("lantern",p,g+2.2,d,.42,.5,.42,0,0,0,void 0,i),this.addCollider(p,d,.3)}}addRuneRing(t,e,n,s,i=.07){const r=new Js(t,e,96,1),o=new ri({color:n,transparent:!0,opacity:s,blending:je,depthWrite:!1,side:He,toneMapped:!0}),l=new oe(r,o);return l.rotation.x=-Math.PI/2,l.position.set(this.arena.x,this.arenaY+i,this.arena.z),l.renderOrder=3,l.userData.baseOpacity=s,this.scene.add(l),this.runeMats.push(o),this.runeRings.push(l),l}buildArena(){const t=this.decorBuilder,e=new en("emberhorn-court-88"),n=this.arena.x,s=this.arena.z,i=this.arenaY,r=new K(.9,.9,.86),o=new K(.8,.82,.85),l="court";this.addRuneRing(8.25,8.72,16748354,.62),this.addRuneRing(13.2,13.44,16743738,.32),this.addRuneRing(2.25,2.5,16752720,.4);for(let R=0;R<8;R++){const C=R/8*Tt+Math.PI/8;t.add("lantern",n+Math.cos(C)*10.55,i+.07,s+Math.sin(C)*10.55,.88,.06,.88,0,C+Math.PI/4,0,new K(1,.5,.28),l)}for(let R=0;R<18;R++){const C=e.range(0,Tt),w=e.range(6,19),y=n+Math.cos(C)*w,P=s+Math.sin(C)*w,I=e.range(.28,.9);t.add(e.chance(.5)?"stone_dark":"basalt",y,i+I*.25,P,I*e.range(.8,1.6),I*.55,I,e.range(-.3,.3),e.range(0,Tt),e.range(-.25,.25),new K().setScalar(e.range(.78,1.02)),l)}this.arenaGlow=new Qo(16744250,this.arenaGlowBase,40,2),this.arenaGlow.position.set(n,i+4.2,s),this.scene.add(this.arenaGlow),this.path[this.path.length-1];let c=this.path.length-1;for(let R=this.path.length-1;R>=0;R--){const C=this.path[R];if(Math.hypot(C.x-n,C.z-s)>=16.2){c=R;break}}const u=this.path[c],h=n-u.x,p=s-u.z,d=Math.hypot(h,p)||1,g=h/d,x=p/d,m=Math.atan2(g,x),f=i,_=u.x,v=u.z;this.gate={x:_,z:v,y:f,yaw:m,dirX:g,dirZ:x};const M=5;for(const R of[-1,1]){const C=R*M;this.addLocal(t,"stone_dark",_,f,v,m,C,.62,0,3.25,1.24,3.4,0,0,0,r,l);for(let z=0;z<4;z++){const G=1.24+(z+.5)*3.35;this.addLocal(t,z===2?"brick":"stone_dark",_,f,v,m,C,G,0,2.18,3.36,2.72,0,0,0,r,l)}this.addLocal(t,"rune",_,f,v,m,C,5.65,0,2.28,.95,2.84,0,0,0,void 0,l),this.addLocal(t,"rune",_,f,v,m,C,12.15,0,2.28,.85,2.84,0,0,0,void 0,l),this.addLocal(t,"stone_dark",_,f,v,m,C+R*1.3,1.4,0,1.3,2.8,3.25,0,0,0,o,l),this.addLocal(t,"stone_dark",_,f,v,m,C+R*1.15,3.7,0,.9,1.8,2.95,0,0,0,o,l),this.addLocal(t,"brick",_,f,v,m,C,14.86,0,2.9,.88,3.35,0,0,0,r,l),this.addLocal(t,"gold",_,f,v,m,C,15.48,0,.72,.35,.72,0,0,0,void 0,l);const[w,y]=this.localPoint(_,v,m,C,0);this.addCollider(w,y,1.75);const[P,I]=this.localPoint(_,v,m,C+R*1.2,0);this.addCollider(P,I,1.2)}this.addLocal(t,"stone_dark",_,f,v,m,0,17.42,0,12.3,2.1,2.95,0,0,0,r,l),this.addLocal(t,"brick",_,f,v,m,0,18.65,0,13.7,.56,3.4,0,0,0,r,l),this.addLocal(t,"stone_dark",_,f,v,m,4.9,19.48,0,1.9,1.2,2.6,0,0,.1,o,l),this.addLocal(t,"stone_dark",_,f,v,m,-5.9,19.25,.2,1.25,.65,2.1,.2,0,-.25,o,l),this.addLocal(t,"gold",_,f,v,m,0,19.05,0,5.4,.26,3,0,0,0,void 0,l),this.addLocal(t,"rune",_,f,v,m,0,17.42,1.55,3.8,1.25,.16,0,0,0,void 0,l),this.addLocal(t,"rune",_,f,v,m,0,17.42,-1.55,3.8,1.25,.16,0,0,0,void 0,l);for(const R of[-1,1])this.addLocal(t,"gold",_,f,v,m,R*3.55,16.42,.2,1.4,.14,.14,0,0,0,void 0,l),this.addLocal(t,"banner",_,f,v,m,R*3.55,14.8,.18,1.22,3.1,.12,0,0,0,void 0,l),this.addLocal(t,"banner",_,f,v,m,R*3.55,14.8,-.18,1.22,3.1,.12,0,0,0,void 0,l);for(const R of[-1,1])for(const C of[2,-1.6]){const[w,y]=this.localPoint(_,v,m,R*7.6,C),P=this.getHeight(w,y);t.add("stone_dark",w,P+.55,y,.9,1.1,.9,0,.2,0,r,l),t.add("basalt",w,P+1.3,y,1.25,.5,1.25,0,.2,0,o,l),t.add("ember",w,P+1.62,y,.75,.25,.75,0,.2,0,void 0,l),this.addCollider(w,y,.65)}const T=Math.atan2(v-s,_-n),A=[11.8,8.4,13.6,6.6,10.4,9,12.8,7.3];for(let R=0;R<8;R++){const C=T+Math.PI/8+R/8*Tt,w=17.9,y=n+Math.cos(C)*w,P=s+Math.sin(C)*w,I=A[R],z=C+Math.PI/4;t.add("stone_dark",y,i+.65,P,3,1.3,3,0,z,0,r,l);const G=I-1.6,W=Math.max(2,Math.round(G/2.6)),Z=G/W;for(let J=0;J<W;J++){const Y=1.3+(J+.5)*Z,ct=1-J*.035,mt=J===Math.floor(W*.55);t.add(mt?"rune":J===W-1&&I>9?"stone_dark":"basalt",y,i+Y,P,1.92*ct,Z+.02,2.12*ct,0,z,0,r,l)}if(I>9)t.add("gold",y,i+I+.16,P,1.35,.26,1.5,0,z,0,void 0,l),t.add("lantern",y,i+I+.66,P,.45,.62,.45,0,z,0,new K(1,.58,.32),l);else{t.add("basalt",y+.5,i+I+.25,P-.35,1.25,.95,1.4,.26,z,.34,o,l);for(let J=0;J<3;J++){const Y=y+1.6+J*.35,ct=P+.5-J*.55;t.add("basalt",Y,i+.28,ct,.8-J*.15,.55,.75-J*.12,.2,z+J,.2,o,l)}}this.addCollider(y,P,1.45)}this.buildDragonGraveyard(n-20.5,s+9.5,.72)}buildDragonGraveyard(t,e,n){const s=this.decorBuilder,i="graveyard",r=this.getHeight(t,e),o=new K(.98,.93,.82),l=new K(.22,.2,.18),c=4.6,u=r+1.25;for(let p=0;p<6;p++){const d=-5.6+p*2.05,g=.86+Math.sin(p/5*Math.PI)*.25,x=c*g;this.addLocal(s,"bone",t,u,e,n,0,x,d,1.7,.46,.52,0,0,0,o,i);for(const m of[-1,1])for(let f=0;f<4;f++){const _=(f+.5)*.41,v=m*x*Math.sin(_),M=x*Math.cos(_);this.addLocal(s,"bone",t,u,e,n,v,M,d,x*.43,.44,.5,0,0,-m*_,o,i)}this.addLocal(s,"bone",t,u,e,n,0,x+.6,d+.8,.55,1.1,.62,.2,0,0,o,i)}for(let p=0;p<8;p++)this.addLocal(s,"bone",t,u,e,n,0,.1,-6.2+p*1.7,.7,.66,1.8,0,0,0,o,i);const h=7.2;this.addLocal(s,"bone",t,u,e,n,0,1,h,3.4,2.3,3.1,.05,0,0,o,i),this.addLocal(s,"bone",t,u,e,n,0,.35,h+2.15,2.2,1.15,2.3,.1,0,0,o,i),this.addLocal(s,"stone_dark",t,u,e,n,0,.32,h+2.3,2.35,.3,1.9,0,0,0,l,i);for(const p of[-1,1])this.addLocal(s,"basalt",t,u,e,n,p*.88,1.42,h+1.55,.62,.4,.26,0,0,0,l,i),this.addLocal(s,"bone",t,u,e,n,p*1.65,2.35,h-.4,.64,2.2,.64,0,0,p*.72,o,i),this.addLocal(s,"bone",t,u,e,n,p*2.4,3.6,h-.9,.46,2,.46,.2,0,p*.2,o,i),this.addLocal(s,"bone",t,u,e,n,p*2.8,4.75,h-1.35,.3,1.3,.3,.3,0,-p*.45,o,i);for(let p=0;p<9;p++){const d=p/9*Tt,g=6.4+p%3*.8,x=t+Math.cos(d)*g,m=e+Math.sin(d)*g,f=this.getHeight(x,m);s.add(p%2?"stone_dark":"bone",x,f+.2,m,.7+p%3*.22,.42,.8,.2,d,.2,p%2?l:o,i)}}makeSignTexture(t,e){const n=document.createElement("canvas");n.width=1024,n.height=300;const s=n.getContext("2d");s.clearRect(0,0,1024,300),s.textAlign="center",s.textBaseline="middle";const i=s.createLinearGradient(0,0,0,300);i.addColorStop(0,"rgba(14, 17, 18, 0.86)"),i.addColorStop(1,"rgba(10, 12, 13, 0.92)"),s.fillStyle=i,s.fillRect(18,22,988,256),s.strokeStyle="rgba(215, 177, 108, 0.82)",s.lineWidth=3,s.strokeRect(28,32,968,236),s.strokeStyle="rgba(215, 177, 108, 0.35)",s.lineWidth=1,s.strokeRect(38,42,948,216),s.fillStyle="#d7b16c";for(const[o,l]of[[28,32],[996,32],[28,268],[996,268]])s.beginPath(),s.arc(o,l,5,0,Tt),s.fill();s.font='900 124px "Songti SC", "STSong", "Noto Serif SC", "SimSun", serif',s.letterSpacing="12px",s.shadowColor="rgba(0,0,0,0.75)",s.shadowBlur=12,s.shadowOffsetY=5,s.fillStyle="#f5e9d2",s.fillText(t,512,137),s.shadowBlur=0,s.shadowOffsetY=0,s.font='600 30px "Cinzel", "Times New Roman", serif',s.letterSpacing="6px",s.fillStyle="#d2ab6a",s.fillText(e.toUpperCase(),512,228);const r=new er(n);return r.colorSpace=nn,r.anisotropy=4,r}placeSign(t,e,n,s,i,r,o=4.6,l=!0){const c=this.decorBuilder,u=o/3.4,h="signs",p=new K(.72,.67,.58);c.add("log",n,r,s,o+.55,u+.34,.32,0,i,0,p,h),c.add("gold",n,r+u/2+.27,s,o+.76,.14,.42,0,i,0,void 0,h),c.add("gold",n,r-u/2-.27,s,o+.76,.14,.42,0,i,0,void 0,h);for(const f of l?[-1,1]:[]){const[_,v]=this.localPoint(n,s,i,f*o*.34,0),M=this.getHeight(_,v),T=r+u*.28,A=Math.max(1,Math.ceil((T-M)/1.55));for(let R=0;R<A;R++){const C=(T-M)/A;c.add("log",_,M+(R+.5)*C,v,.28,C+.03,.28,0,0,0,p,h)}this.addCollider(_,v,.32)}const d=new ri({map:this.makeSignTexture(t,e),transparent:!0,side:He,toneMapped:!1,depthWrite:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),g=new oe(new vi(o*.98,o*.98/1024*300),d),x=Math.sin(i),m=Math.cos(i);g.position.set(n+x*.19,r,s+m*.19),g.rotation.y=i,g.renderOrder=2,this.scene.add(g)}buildSigns(){const t=[["赤枫谷","Ember Maple Vale",.7,-4.3,4.4],["古树岭","Elderwood Rise",.48,4.3,4.6],["雾隐营地","Hunters’ Rest",.045,-4.7,4.4]];for(const[e,n,s,i,r]of t){const o=ie(Math.round(s*(this.path.length-1)),2,this.path.length-3),l=this.path[o],c=this.path[o-2],u=this.path[o+2];let h=u.x-c.x,p=u.z-c.z;const d=Math.hypot(h,p)||1;h/=d,p/=d;const g=p,x=-h,m=l.x+g*i,f=l.z+x*i,_=this.getHeight(m,f)+3.55,v=Math.atan2(l.x-m,l.z-f);this.placeSign(e,n,m,f,v,_,r)}if(this.gate){const e=this.gate,n=1.62,s=e.x-e.dirX*n,i=e.z-e.dirZ*n;this.placeSign("烬角王庭","Court of the Emberhorn",s,i,e.yaw+Math.PI,e.y+17.42,6.6,!1)}}buildPickups(){const t=new re({color:5209409,roughness:.85}),e=new re({color:7315538,roughness:.85}),n=new re({color:16756828,emissive:12077590,emissiveIntensity:.65,roughness:.42,metalness:.05}),s=new re({color:16768924,emissive:16753214,emissiveIntensity:1.35,roughness:.3,metalness:.05}),i=new Ko({map:this.scoutTexture,color:16757339,transparent:!0,opacity:.2,blending:je,depthWrite:!1,fog:!1}),r=new Rn(1,1,1),o=[.235,.47,.655,.815];for(let l=0;l<o.length;l++){let c=o[l],u=this.pathPointAt(c),h=l%2===0?1:-1,p=0,d=0,g=0;for(let v=0;v<8;v++){const M=ie(Math.round(c*(this.path.length-1)),3,this.path.length-4);u=this.path[M];const T=this.path[M+2].x-this.path[M-2].x,A=this.path[M+2].z-this.path[M-2].z,R=Math.hypot(T,A)||1;if(p=u.x+A/R*3.9*h,d=u.z+-T/R*3.9*h,g=this.getHeight(p,d),g>za+.8&&!this.isOnBridge(p,d))break;c+=.025,h=-h}const x=new Qt;x.position.set(p,g,d),x.userData.baseY=g;const m=new oe(r,t);m.scale.set(.13,1.05,.13),m.position.y=.54,x.add(m);for(const[v,M,T,A,R]of[[-.3,.45,0,.85,.2],[.3,.58,.05,-.85,.4],[.05,.36,-.28,.6,1.5]]){const C=new oe(r,e);C.scale.set(.62,.11,.24),C.position.set(v,M,T),C.rotation.set(0,R,A),x.add(C)}for(let v=0;v<6;v++){const M=v/6*Tt,T=new oe(r,n);T.scale.set(.2,.36,.18),T.position.set(Math.cos(M)*.3,1.04+.06*Math.cos(v*2),Math.sin(M)*.3),T.rotation.set(.42*Math.sin(M),M,.62*Math.cos(M)),x.add(T)}const f=new oe(r,s);f.scale.setScalar(.22),f.position.y=1.12,x.add(f);const _=new pc(i);_.scale.set(1.35,1.35,1),_.position.y=1.05,x.add(_);for(let v=0;v<5;v++){const M=v/5*Tt,T=new oe(r,s);T.scale.set(.1,.07,.1),T.position.set(Math.cos(M)*.82,.1,Math.sin(M)*.82),x.add(T)}this.scene.add(x),this.pickups.push({kind:"flower",name:"炎晶花",pos:new E(p,g+1.2,d),group:x,collected:!1,phase:l*1.7})}}buildEnvironment(){this.hemi=new Zd(13034226,5526079,1.12),this.scene.add(this.hemi),this.sun=new Rc(16765602,3.6),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.left=-58,this.sun.shadow.camera.right=58,this.sun.shadow.camera.top=58,this.sun.shadow.camera.bottom=-58,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=230,this.sun.shadow.bias=-35e-5,this.sun.shadow.normalBias=.045,this.scene.add(this.sun),this.scene.add(this.sun.target),this.fill=new Rc(8826326,.68),this.fill.position.set(55,38,-42),this.scene.add(this.fill);const t=`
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
      }`;this.skyMat=new Ne({uniforms:{uZenith:{value:new K("#17486f")},uMid:{value:new K("#4f8aa8")},uHorizon:{value:new K("#ffb172")},uGround:{value:new K("#66776d")},uSunColor:{value:new K("#ffd79a")},uSunDir:{value:this.sunDir.clone()},uTime:{value:0}},vertexShader:t,fragmentShader:e,side:un,depthWrite:!1,depthTest:!1,fog:!1}),this.sky=new oe(new Tl(1,40,24),this.skyMat),this.sky.frustumCulled=!1,this.sky.renderOrder=-1e3,this.scene.add(this.sky);const n=new Ko({map:this.scoutTexture,color:16761731,transparent:!0,opacity:.62,blending:je,depthWrite:!1,depthTest:!0,fog:!1});this.sunSprite=new pc(n),this.sunSprite.scale.set(120,120,1),this.scene.add(this.sunSprite);const s=`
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
      }`;this.waterMat=new Ne({uniforms:{uTime:{value:0},uDeep:{value:new K("#0b3741")},uShallow:{value:new K("#23868b")},uSkyLow:{value:new K("#f3b480")},uSkyHigh:{value:new K("#5b93b4")},uSunColor:{value:new K("#ffd59a")},uSunDir:{value:this.sunDir.clone()},uFogColor:{value:this.scene.fog.color.clone()},uFogDensity:{value:this.scene.fog.density}},vertexShader:s,fragmentShader:i,transparent:!0,depthWrite:!1,side:He}),this.water=new oe(new vi(440,440,1,1),this.waterMat),this.water.rotation.x=-Math.PI/2,this.water.position.set(0,za,0),this.water.renderOrder=1,this.water.frustumCulled=!1,this.scene.add(this.water),this.buildFarMountains(),this.buildClouds(),this.buildBirds(),this.buildAtmosphere()}buildFarMountains(){const t=new en("far-ridges-14"),e=[],n=new K("#496870"),s=new K("#668286"),i=new K("#8b9f9c"),r=new K("#e4e7dc"),o=21;for(let h=0;h<o;h++){const p=h/o*Tt+t.range(-.12,.12),d=t.range(142,215),g=Math.cos(p)*d,x=Math.sin(p)*d,m=Math.max(0,Math.cos(p)*-.7+Math.sin(p)*-.7),f=t.range(46,86)+m*32,_=f*t.range(.52,.72),v=5,M=[.3,.25,.2,.15,.1];let T=-12,A=_;for(let R=0;R<v;R++){const C=f*M[R],w=A*(R===v-1?.12:.76),y=new wl(w,A,C,4,1,!1);y.rotateY(Math.PI/4+t.range(-.16,.16)),y.translate(g+t.range(-3.5,3.5),T+C/2,x+t.range(-3.5,3.5));const P=y.getAttribute("position"),I=new Float32Array(P.count*3),z=R<2?n:R<4?s:f>92?r:i;for(let G=0;G<P.count;G++){const W=(P.getY(G)-T)/C,Z=z.clone().lerp(R>=3&&f>100?r:i,ee(W*.35+R*.09));I[G*3]=Z.r,I[G*3+1]=Z.g,I[G*3+2]=Z.b}y.setAttribute("color",new be(I,3)),e.push(y),T+=C,A=w}}const l=$g(e,!1);for(const h of e)h.dispose();if(!l)return;const c=new bc({vertexColors:!0,flatShading:!0}),u=new oe(l,c);u.name="far-mountains",u.frustumCulled=!1,this.farGroup.add(u),this.scene.add(this.farGroup)}buildClouds(){const t=new en("chunky-clouds-3"),e=220,n=new Rn(1,1,1),s=new bc({color:16777215,emissive:7692622,emissiveIntensity:.4,transparent:!0,opacity:.9,depthWrite:!1,fog:!1}),i=new Zo(n,s,e);i.name="voxel-clouds",i.frustumCulled=!1,i.renderOrder=-30;const r=new Be,o=new K;let l=0;for(let c=0;c<32&&l<e-6;c++){const u=t.range(0,Tt),h=t.range(110,270),p=Math.cos(u)*h,d=Math.sin(u)*h,g=t.range(62,105)+h*.08,x=t.int(4,6);for(let m=0;m<x&&l<e;m++){const f=t.range(13,26),_=t.range(2.4,4.8),v=t.range(8,17);r.position.set(p+t.range(-18,18),g+t.range(-2.4,2.4),d+t.range(-10,10)),r.scale.set(f,_,v),r.rotation.set(0,t.range(-.4,.4),0),r.updateMatrix(),i.setMatrixAt(l,r.matrix);const M=.9+Math.sin(u-2.3)*.06+t.range(-.03,.03);o.setRGB(M,M*.9,M*.8),i.setColorAt(l,o),l++}}i.count=l,i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),this.cloudMesh=i,this.scene.add(i)}buildBirds(){const t=new en("crag-birds-2"),e=new ri({color:2569263,side:He}),n=new Rn(1,1,1);for(let s=0;s<8;s++){const i=new Qt,r=new Qt,o=new Qt,l=new oe(n,e),c=new oe(n,e);l.scale.set(1.25,.055,.34),l.position.x=-.625,c.scale.set(1.25,.055,.34),c.position.x=.625,r.add(l),o.add(c),i.add(r,o),i.scale.setScalar(t.range(.75,1.3)),this.scene.add(i),this.birds.push({group:i,wingL:r,wingR:o,a:t.range(0,Tt),r:t.range(36,86),y:t.range(32,58),speed:t.range(.055,.1)*(t.chance(.5)?1:-1),phase:t.range(0,Tt)})}}buildAtmosphere(){const t=new en("spirit-lights-77"),e=[],n=(m,f,_,v,M,T)=>{for(let A=0;A<v;A++){const R=t.range(0,Tt),C=t.range(M,T);e.push({x0:m+Math.cos(R)*C,z0:f+Math.sin(R)*C,y0:_+t.range(.8,6),r:t.range(.5,2.6),speed:t.range(.3,1),phase:t.range(0,Tt)})}};n(this.ancientTree.x,this.ancientTree.z,this.ancientTree.y,44,4,12),n(this.arena.x,this.arena.z,this.arenaY,34,8,25),n(this.camp.x,this.camp.z,this.campY,12,3,10);for(let m=0;m<38;m++){const f=t.range(-78,78),_=to(f)+t.range(-9,9);e.push({x0:_,z0:f,y0:Math.max(za+.4,this.rawHeight(_,f)+.7),r:t.range(.5,2.3),speed:t.range(.25,.8),phase:t.range(0,Tt)})}for(let m=0;m<44;m++){const f=t.range(-75,75),_=t.range(-75,75);e.push({x0:f,z0:_,y0:this.rawHeight(f,_)+t.range(.8,3.4),r:t.range(.5,2.2),speed:t.range(.25,.75),phase:t.range(0,Tt)})}const s=new Float32Array(e.length*3),i=new Float32Array(e.length*3),r=[new K("#ffe6a4"),new K("#bfffc6"),new K("#9df5e1"),new K("#ffd07a")];for(let m=0;m<e.length;m++){s[m*3]=e[m].x0,s[m*3+1]=e[m].y0,s[m*3+2]=e[m].z0;const f=r[m%r.length];i[m*3]=f.r,i[m*3+1]=f.g,i[m*3+2]=f.b}const o=new De;o.setAttribute("position",new be(s,3)),o.setAttribute("color",new be(i,3));const l=new jo({size:.48,map:this.scoutTexture,transparent:!0,opacity:.82,blending:je,depthWrite:!1,vertexColors:!0,sizeAttenuation:!0,fog:!1});this.fireflies=new Jo(o,l),this.fireflies.frustumCulled=!1,this.fireflies.renderOrder=5,this.scene.add(this.fireflies),this.fireflyData=e;const c=34;this.scoutflyData=[];for(let m=0;m<c;m++)this.scoutflyData.push({t:.045+m/c*.92,offset:(m%2===0?1:-1)*(.9+m%5*.38),lift:2.1+m%4*.38,speed:.007+m%3*.002,phase:t.range(0,Tt)});const u=new Float32Array(c*3),h=new Float32Array(c*3),p=new K("#ffe096"),d=new K("#8cf4df");for(let m=0;m<c;m++){const f=m%3===0?d:p;h[m*3]=f.r,h[m*3+1]=f.g,h[m*3+2]=f.b}const g=new De;g.setAttribute("position",new be(u,3)),g.setAttribute("color",new be(h,3));const x=new jo({size:.62,map:this.scoutTexture,transparent:!0,opacity:.9,blending:je,depthWrite:!1,vertexColors:!0,sizeAttenuation:!0,fog:!1});this.scoutflies=new Jo(g,x),this.scoutflies.frustumCulled=!1,this.scoutflies.renderOrder=5,this.scene.add(this.scoutflies)}finalizeDecor(){if(this.decorFinalized)return;const t=this.terrainBuilder.build(this.scene,this.materials),e=this.decorBuilder.build(this.scene,this.materials);this.instanceCount=t.instances+e.instances+this.grassCount,this.drawCallsBefore=t.meshes+e.meshes,this.decorFinalized=!0}update(t,e,n,s){if(this.timeAcc=e,this.lastPlayerPos.copy(n),this.windUniform.value=e,this.skyMat&&(this.skyMat.uniforms.uTime.value=e,this.sky.position.copy(s),this.sunSprite.position.copy(s).addScaledVector(this.sunDir,520),this.waterMat.uniforms.uTime.value=e,this.cloudMesh&&(this.cloudMesh.rotation.y=e*.0022)),this.sun){const i=Math.round(n.x/2)*2,r=Math.round(n.z/2)*2;this.sun.position.set(i+this.sunDir.x*95,this.sunDir.y*95,r+this.sunDir.z*95),this.sun.target.position.set(i,0,r),this.sun.target.updateMatrixWorld()}if(this.campfire){const i=this.campfire;i.light.intensity=50+Math.sin(e*11.3)*8+Math.sin(e*19.7)*4;for(let r=0;r<i.flames.length;r++){const o=i.flames[r],l=o.userData.phase,c=o.userData.base;o.position.y=.18+Math.abs(Math.sin(e*5.2+l))*.62+r*.045,o.scale.set(c*(.6+.35*Math.sin(e*7.5+l)),c*(.8+1.15*Math.abs(Math.sin(e*5.5+l))),c*(.6+.35*Math.cos(e*6.1+l))),o.rotation.y=e*1.2+l}}this.arenaGlow&&(this.arenaGlow.intensity=this.arenaGlowBase*(.82+.18*Math.sin(e*2.1))+this.arenaHeat*95);for(let i=0;i<this.runeMats.length;i++){const r=this.runeMats[i],o=r.userData.baseOpacity??r.opacity;r.userData.baseOpacity===void 0&&(r.userData.baseOpacity=r.opacity),r.opacity=o*(.76+.24*Math.sin(e*1.8+i*1.3))+this.arenaHeat*.18}for(const i of this.birds){i.a+=i.speed*t,i.group.position.set(Math.cos(i.a)*i.r,i.y+Math.sin(i.a*2+i.phase)*3.2,-8+Math.sin(i.a)*i.r),i.group.rotation.y=-i.a+(i.speed<0?Math.PI:0);const r=Math.sin(e*4.6+i.phase)*.42;i.wingL.rotation.z=.16+r,i.wingR.rotation.z=-.16-r}if(this.fireflies){const i=this.fireflies.geometry.getAttribute("position");for(let r=0;r<this.fireflyData.length;r++){const o=this.fireflyData[r];i.setXYZ(r,o.x0+Math.cos(e*o.speed+o.phase)*o.r+Math.sin(e*.7+o.phase)*.7,o.y0+Math.sin(e*1.15+o.phase*2)*.62,o.z0+Math.sin(e*o.speed*.83+o.phase)*o.r)}i.needsUpdate=!0}if(this.scoutflies){const i=this.scoutflies.geometry.getAttribute("position");for(let r=0;r<this.scoutflyData.length;r++){const o=this.scoutflyData[r],c=(.035+((o.t-.035+e*o.speed)%.94+.94)%.94)*(this.path.length-1),u=Math.floor(c),h=Math.min(this.path.length-1,u+1),p=this.path[u],d=this.path[h],g=c-u,x=kt(p.x,d.x,g),m=kt(p.z,d.z,g),f=d.x-p.x,_=d.z-p.z,v=Math.hypot(f,_)||1,M=o.offset+Math.sin(e*.8+o.phase)*.5;i.setXYZ(r,x+_/v*M+Math.cos(e*.5+o.phase)*.35,kt(p.y,d.y,g)+o.lift+Math.sin(e*1.6+o.phase)*.42,m+-f/v*M+Math.sin(e*.45+o.phase)*.35)}i.needsUpdate=!0}for(const i of this.pickups){if(i.collected)continue;const r=i.group.userData.baseY??i.group.position.y;i.group.userData.baseY===void 0&&(i.group.userData.baseY=r),i.group.position.y=r+Math.sin(e*1.5+i.phase)*.07,i.group.rotation.y+=t*.35}}}class dh{points;geo;mat;particles=[];max;pos;col;size;alpha;scaleUniform={value:800};constructor(t,e,n,s){this.max=e,this.geo=new De,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.geo.setAttribute("position",new be(this.pos,3).setUsage(ei)),this.geo.setAttribute("aColor",new be(this.col,3).setUsage(ei)),this.geo.setAttribute("aSize",new be(this.size,1).setUsage(ei)),this.geo.setAttribute("aAlpha",new be(this.alpha,1).setUsage(ei)),this.geo.setDrawRange(0,0),this.mat=new Ne({uniforms:{uScale:this.scaleUniform,uSoft:{value:n?.25:.55}},vertexShader:`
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
        }`,transparent:!0,depthWrite:!1,blending:n?je:Bi}),this.points=new Jo(this.geo,this.mat),this.points.name=s,this.points.frustumCulled=!1,this.points.renderOrder=n?8:7,t.add(this.points)}setScale(t){this.scaleUniform.value=t}emit(t){this.particles.length>=this.max&&this.particles.shift(),this.particles.push(t)}update(t){const e=this.particles;let n=0;for(let s=0;s<e.length&&n<this.max;s++){const i=e[s];if(i.life-=t,i.life<=0)continue;i.vy-=i.gravity*t;const r=Math.max(0,1-i.drag*t);i.vx*=r,i.vz*=r,i.vy*=r,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,e[n++]=i;const o=1-i.life/i.maxLife,l=n-1;this.pos[l*3]=i.x,this.pos[l*3+1]=i.y,this.pos[l*3+2]=i.z;const c=kt(1,i.grow,o);this.size[l]=i.size*c,this.col[l*3]=i.r,this.col[l*3+1]=i.g,this.col[l*3+2]=i.b;const u=o<.12?o/.12:Math.pow(1-(o-.12)/.88,1.35);this.alpha[l]=Math.max(0,u)*i.alpha}e.length=n,this.geo.setDrawRange(0,n),this.geo.getAttribute("position").needsUpdate=!0,this.geo.getAttribute("aColor").needsUpdate=!0,this.geo.getAttribute("aSize").needsUpdate=!0,this.geo.getAttribute("aAlpha").needsUpdate=!0}}class l1{lines;geo;pos;col;parts=[];max;constructor(t,e){this.max=e,this.geo=new De,this.pos=new Float32Array(e*6),this.col=new Float32Array(e*6),this.geo.setAttribute("position",new be(this.pos,3).setUsage(ei)),this.geo.setAttribute("color",new be(this.col,3).setUsage(ei)),this.geo.setDrawRange(0,0);const n=new Jh({vertexColors:!0,transparent:!0,opacity:.95,blending:je,depthWrite:!1,toneMapped:!0});this.lines=new Vd(this.geo,n),this.lines.name="spark-streaks",this.lines.frustumCulled=!1,this.lines.renderOrder=8,t.add(this.lines)}emit(t,e,n,s,i,r,o,l,c,u,h,p=6,d=.5){this.parts.length>=this.max&&this.parts.shift(),this.parts.push({x:t,y:e,z:n,vx:s,vy:i,vz:r,life:o,maxLife:o,stretch:h,r:l,g:c,b:u,gravity:p,drag:d})}update(t){const e=this.parts;let n=0;for(let s=0;s<e.length&&n<this.max;s++){const i=e[s];if(i.life-=t,i.life<=0)continue;i.vy-=i.gravity*t;const r=Math.max(0,1-i.drag*t);i.vx*=r,i.vy*=r,i.vz*=r,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,e[n]=i;const o=Math.min(1,i.life/i.maxLife*1.8),l=n*6;this.pos[l]=i.x,this.pos[l+1]=i.y,this.pos[l+2]=i.z,this.pos[l+3]=i.x-i.vx*i.stretch,this.pos[l+4]=i.y-i.vy*i.stretch,this.pos[l+5]=i.z-i.vz*i.stretch,this.col[l]=i.r*o,this.col[l+1]=i.g*o,this.col[l+2]=i.b*o,this.col[l+3]=i.r*o*.15,this.col[l+4]=i.g*o*.15,this.col[l+5]=i.b*o*.15,n++}e.length=n,this.geo.setDrawRange(0,n*2),this.geo.getAttribute("position").needsUpdate=!0,this.geo.getAttribute("color").needsUpdate=!0}}const fh=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,ph=`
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
  }`;function c1(){const e=[],n=[],s=[];for(let r=0;r<=36;r++){const o=r/36,l=(o-.5)*2.42,c=.7+.11*Math.pow(Math.abs(Math.cos(l*1.2)),1.4)-.04*Math.abs(Math.sin(l));for(const u of[c,1])e.push(Math.sin(l)*u,0,Math.cos(l)*u),n.push(o,u===c?0:1);if(r<36){const u=r*2;s.push(u,u+1,u+2,u+1,u+3,u+2)}}const i=new De;return i.setAttribute("position",new he(e,3)),i.setAttribute("uv",new he(n,2)),i.setIndex(s),i.computeVertexNormals(),i}function h1(a=28){const t=[0,0,0],e=[0],n=[0],s=[];for(let r=0;r<=a;r++){const l=(r/a-.5)*2;t.push(Math.sin(l)*1,0,Math.cos(l)*1),e.push(1),n.push(l)}for(let r=1;r<=a;r++)s.push(0,r,r+1);const i=new De;return i.setAttribute("position",new he(t,3)),i.setAttribute("aRad",new he(e,1)),i.setAttribute("aSide",new he(n,1)),i.setIndex(s),i}const mh=`
  attribute float aRad;
  attribute float aSide;
  varying float vRad;
  varying float vSide;
  varying vec2 vUv2;
  void main() {
    vRad = aRad; vSide = aSide; vUv2 = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`,gh=`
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
  }`;class u1{scene;hot;soft;streak;rng=new en("combat-fx-3");slashGeo=c1();sectorGeos={};circleGeo=(()=>{const t=new vi(2,2);return t.rotateX(-Math.PI/2),t.setAttribute("aRad",new he(new Float32Array(t.attributes.position.count),1)),t.setAttribute("aSide",new he(new Float32Array(t.attributes.position.count),1)),t})();slashes=[];travels=[];waves=[];teleHandles=new Set;ambientClock=0;smokeClock=0;leafClock=0;worldRef=null;scale=800;constructor(t){this.scene=t,this.hot=new dh(t,1e3,!0,"hot-particles"),this.soft=new dh(t,520,!1,"soft-particles"),this.streak=new l1(t,320)}resize(t,e){this.scale=t*.5/Math.tan(e*Math.PI/180/2),this.hot.setScale(this.scale),this.soft.setScale(this.scale)}burst(t,e={}){const{count:n=16,colors:s=["#ffb347","#ff7a2e","#ffe2a0"],speed:i=[2,7],up:r=2.5,size:o=[.12,.32],life:l=[.35,.8],gravity:c=5,drag:u=1.2,grow:h=.5,alpha:p=1,spread:d=.3,variance:g=.55}=e,x=s.map(m=>new K(m));for(let m=0;m<n;m++){const f=this.rng.range(0,Tt),_=this.rng.range(-.3,1.2),v=this.rng.range(i[0],i[1]),M=x[m%x.length],T=1+this.rng.range(0,g);this.hot.emit({x:t.x+this.rng.range(-d,d),y:t.y+this.rng.range(-d*.5,d),z:t.z+this.rng.range(-d,d),vx:Math.cos(f)*Math.cos(_)*v,vy:Math.sin(_)*v+r*.35,vz:Math.sin(f)*Math.cos(_)*v,life:this.rng.range(l[0],l[1]),maxLife:l[1],size:this.rng.range(o[0],o[1]),grow:h,r:M.r*T,g:M.g*T,b:M.b*T,alpha:p,gravity:c,drag:u})}}dust(t,e=10,n=2.5,s="#b6a17f"){const i=new K(s);for(let r=0;r<e;r++){const o=this.rng.range(0,Tt),l=this.rng.range(0,n),c=this.rng.range(.8,1.7);this.soft.emit({x:t.x+Math.cos(o)*l,y:t.y+this.rng.range(.1,.7),z:t.z+Math.sin(o)*l,vx:Math.cos(o)*this.rng.range(.4,1.5),vy:this.rng.range(.5,1.6),vz:Math.sin(o)*this.rng.range(.4,1.5),life:c,maxLife:c,size:this.rng.range(.7,1.45),grow:1.8,r:i.r,g:i.g,b:i.b,alpha:this.rng.range(.2,.4),gravity:-.15,drag:1.3})}}dustRing(t,e,n=18,s="#bca585"){const i=new K(s);for(let r=0;r<n;r++){const o=r/n*Tt+this.rng.range(-.22,.22),l=e*this.rng.range(.72,1.04),c=this.rng.range(.9,2.7),u=this.rng.range(.65,1.25);this.soft.emit({x:t.x+Math.cos(o)*l,y:t.y+this.rng.range(.05,.32),z:t.z+Math.sin(o)*l,vx:Math.cos(o)*c,vy:this.rng.range(.25,1.05),vz:Math.sin(o)*c,life:u,maxLife:u,size:this.rng.range(.55,1.05),grow:2.1,r:i.r,g:i.g,b:i.b,alpha:this.rng.range(.24,.42),gravity:-.08,drag:1.4})}}streaks(t,e,n=12,s={}){const{colors:i=["#ffd38f","#ff9a48","#fff2d8"],speed:r=[5,14],life:o=[.18,.45],stretch:l=.032,spread:c=.6,gravity:u=6,drag:h=.45,spreadRadius:p=.22}=s,d=e.clone().normalize(),g=Math.abs(d.y)>.9?new E(1,0,0):new E(0,1,0),x=new E().crossVectors(d,g).normalize(),m=new E().crossVectors(d,x),f=i.map(_=>new K(_));for(let _=0;_<n;_++){const v=Math.sqrt(this.rng.next())*c,M=this.rng.range(0,Tt),T=d.x*Math.cos(v)+(x.x*Math.cos(M)+m.x*Math.sin(M))*Math.sin(v),A=d.y*Math.cos(v)+(x.y*Math.cos(M)+m.y*Math.sin(M))*Math.sin(v),R=d.z*Math.cos(v)+(x.z*Math.cos(M)+m.z*Math.sin(M))*Math.sin(v),C=this.rng.range(r[0],r[1]),w=f[_%f.length],y=this.rng.range(1.25,2.3);this.streak.emit(t.x+this.rng.range(-p,p),t.y+this.rng.range(-p,p),t.z+this.rng.range(-p,p),T*C,A*C,R*C,this.rng.range(o[0],o[1]),w.r*y,w.g*y,w.b*y,l*this.rng.range(.75,1.25),u,h)}}gather(t,e,n=["#9ffff0","#ffe2a1","#ffffff"],s=3){const i=n.map(r=>new K(r));for(let r=0;r<s;r++){const o=this.rng.range(0,Tt),l=this.rng.range(e*.7,e),c=t.y+this.rng.range(-.5,1.15),u=this.rng.range(-1.4,1.4),h=i[r%i.length],p=this.rng.range(1.2,2),d=this.rng.range(.28,.5);this.hot.emit({x:t.x+Math.cos(o)*l,y:c,z:t.z+Math.sin(o)*l,vx:-Math.cos(o)*l*3.5-Math.sin(o)*u,vy:this.rng.range(.35,1.7),vz:-Math.sin(o)*l*3.5+Math.cos(o)*u,life:d,maxLife:d,size:this.rng.range(.065,.16),grow:.55,r:h.r*p,g:h.g*p,b:h.b*p,alpha:.95,gravity:-.35,drag:1.6})}}impactFlash(t,e="#ffe2a6",n=1){const s=new K(e),i=.13;this.hot.emit({x:t.x,y:t.y,z:t.z,vx:0,vy:0,vz:0,life:i,maxLife:i,size:.5*n,grow:2.8,r:s.r*2.5,g:s.g*2.5,b:s.b*2.5,alpha:1,gravity:0,drag:0})}smoke(t,e="#8d8580",n=1){const s=new K(e),i=this.rng.range(2.2,3.6);this.soft.emit({x:t.x+this.rng.range(-.25,.25),y:t.y,z:t.z+this.rng.range(-.25,.25),vx:this.rng.range(-.25,.25)+.25,vy:this.rng.range(.65,1.15)*n,vz:this.rng.range(-.2,.3),life:i,maxLife:i,size:this.rng.range(.5,.8),grow:2.7,r:s.r,g:s.g,b:s.b,alpha:this.rng.range(.14,.26),gravity:-.12,drag:.4})}fireBurst(t,e,n=.38,s=6){for(let i=0;i<s;i++){const r=this.rng.range(-n,n),o=this.rng.range(5.5,9.5),l=e.x*Math.cos(r)-e.z*Math.sin(r),c=e.x*Math.sin(r)+e.z*Math.cos(r),u=this.rng.range(.3,.62),h=this.rng.chance(.4);this.hot.emit({x:t.x+this.rng.range(-.3,.3),y:t.y+this.rng.range(-.2,.5),z:t.z+this.rng.range(-.3,.3),vx:l*o,vy:this.rng.range(.2,1.4),vz:c*o,life:u,maxLife:u,size:this.rng.range(.3,h?.72:.5),grow:1.7,r:h?2.1:1.7,g:h?1.05:.42,b:h?.36:.1,alpha:.95,gravity:-.9,drag:1})}}spawnSlash(t,e,n={}){const{range:s=3.4,heavy:i=!1,dir:r=1,color:o=i?"#89fff0":"#c9fff3",tilt:l=-.2}=n,c=new Qt,u=[],h=i?2:1;for(let d=0;d<h;d++){const g=new Ne({uniforms:{uColor:{value:new K(o)},uOpacity:{value:.9}},vertexShader:fh,fragmentShader:ph,transparent:!0,depthWrite:!1,blending:je,side:He}),x=new oe(this.slashGeo,g);x.scale.setScalar(d===0?1:.72),x.rotation.x=d===0?-.08:.1,x.position.y=d===0?0:.12,x.renderOrder=9,c.add(x),u.push(g)}c.position.set(t.x,t.y,t.z),c.rotation.y=e+r*.55,c.rotation.x=l,c.scale.setScalar(s*.82),this.scene.add(c),this.slashes.push({group:c,mats:u,t:0,life:i?.42:.27,range:s,sweep:r*-1.5,yaw:e+r*.55,tilt:l});const p=new K(o);for(let d=0;d<(i?12:6);d++){const g=e+r*this.rng.range(-.75,.95),x=s*this.rng.range(.62,.96),m=this.rng.range(.18,.36),f=this.rng.range(1.4,2.4);this.hot.emit({x:t.x+Math.sin(g)*x,y:t.y+this.rng.range(-.15,.32),z:t.z+Math.cos(g)*x,vx:Math.cos(g)*this.rng.range(.8,2.6)*r,vy:this.rng.range(.2,1.6),vz:-Math.sin(g)*this.rng.range(.8,2.6)*r,life:m,maxLife:m,size:this.rng.range(.045,.12),grow:.45,r:p.r*f,g:p.g*f,b:p.b*f,alpha:.9,gravity:1.6,drag:1.4})}}spawnShockwave(t,e,n="#ff9145",s=.55,i=.6,r=.16){const o=new Js(1-r,1,72,1),l=new ri({color:n,transparent:!0,opacity:.86,blending:je,depthWrite:!1,side:He}),c=new oe(o,l);c.rotation.x=-Math.PI/2,c.position.copy(t),c.position.y+=.12,c.scale.setScalar(i),c.renderOrder=6,this.scene.add(c);const u=new Js(.38,1,72,1),h=new ri({color:n,transparent:!0,opacity:.24,blending:je,depthWrite:!1,side:He}),p=new oe(u,h);p.rotation.x=-Math.PI/2,p.position.copy(c.position),p.position.y-=.012,p.scale.setScalar(i*1.02),p.renderOrder=5,this.scene.add(p),this.waves.push({mesh:c,mat:l,halo:p,haloMat:h,t:0,life:s,from:i,to:e,baseOpacity:.86})}spawnTravelingSlash(t,e,n=13.5,s=30,i="#8ffff0"){const r=new Qt,o=[],l=[i,"#ffe2a1","#fff4d6"];for(let c=0;c<3;c++){const u=new Ne({uniforms:{uColor:{value:new K(l[c])},uOpacity:{value:.92}},vertexShader:fh,fragmentShader:ph,transparent:!0,depthWrite:!1,blending:je,side:He}),h=new oe(this.slashGeo,u);h.rotation.x=-Math.PI/2,h.scale.setScalar(c===0?1:c===1?.72:.46),h.position.y=c===0?0:c===1?.32:.55,h.renderOrder=9,r.add(h),o.push(u)}r.position.set(t.x,t.y+.75,t.z),r.rotation.y=e,r.scale.set(2.3,2.8,2.3),this.scene.add(r),this.travels.push({group:r,mats:o,t:0,life:n/s,speed:s,dirX:Math.sin(e),dirZ:Math.cos(e)})}spawnTelegraph(t){const e=t.color??16739117,n={uColor:{value:new K(e)},uProgress:{value:0},uTime:{value:0},uOpacity:{value:.9}};let s;if(t.shape==="circle"){const r=new Ne({uniforms:n,vertexShader:mh,fragmentShader:gh,transparent:!0,depthWrite:!1,blending:je,side:He});s=new oe(this.circleGeo,r),s.rotation.x=-Math.PI/2,s.position.set(t.x,t.y+.085,t.z),s.scale.set(t.radius??4.5,1,t.radius??4.5)}else{const r=new Ne({uniforms:n,vertexShader:mh,fragmentShader:gh,transparent:!0,depthWrite:!1,blending:je,side:He});if(r.defines={CONE_MODE:1},s=new oe(this.sectorGeos.sector??(this.sectorGeos.sector=h1(30)),r),s.position.set(t.x,t.y+.09,t.z),s.rotation.y=t.yaw??0,s.scale.set(t.length??10,1,t.length??10),s.userData.halfAngle=t.halfAngle??.35,t.halfAngle!==void 0){const o=t.halfAngle.toFixed(3);this.sectorGeos[o]||(this.sectorGeos[o]=d1(t.halfAngle)),s.geometry=this.sectorGeos[o]}}s.renderOrder=4,s.frustumCulled=!1,this.scene.add(s);const i={mesh:s,setProgress:r=>{n.uProgress.value=ee(r)},remove:()=>{this.scene.remove(s),s.material.dispose(),this.teleHandles.delete(i)}};return this.teleHandles.add(i),i}update(t,e,n,s){for(const i of this.teleHandles){const r=i.mesh.material.uniforms;r.uTime.value=e}for(let i=this.slashes.length-1;i>=0;i--){const r=this.slashes[i];r.t+=t;const o=ee(r.t/r.life),l=r.range*(.82+ms(o)*.36);r.group.scale.setScalar(l),r.group.rotation.y=r.yaw+r.sweep*ms(o);const c=Math.pow(1-o,1.35);for(let u=0;u<r.mats.length;u++)r.mats[u].uniforms.uOpacity.value=c*(u===0?.92:.55);if(o>=1){this.scene.remove(r.group);for(const u of r.mats)u.dispose();this.slashes.splice(i,1)}}for(let i=this.waves.length-1;i>=0;i--){const r=this.waves[i];r.t+=t;const o=ee(r.t/r.life),l=kt(r.from,r.to,ms(o));r.mesh.scale.set(l,l,1),r.mat.opacity=r.baseOpacity*Math.pow(1-o,1.6),r.halo.scale.set(l*1.08,l*1.08,1),r.haloMat.opacity=.24*Math.pow(1-o,1.25),o>=1&&(this.scene.remove(r.mesh),r.mesh.geometry.dispose(),r.mat.dispose(),this.scene.remove(r.halo),r.halo.geometry.dispose(),r.haloMat.dispose(),this.waves.splice(i,1))}for(let i=this.travels.length-1;i>=0;i--){const r=this.travels[i];r.t+=t;const o=ee(r.t/r.life);r.group.position.x+=r.dirX*r.speed*t,r.group.position.z+=r.dirZ*r.speed*t;const l=(1-Math.pow(o,2.5))*.96,c=[.98,.56,.3];for(let h=0;h<r.mats.length;h++)r.mats[h].uniforms.uOpacity.value=l*(c[h]??.3);r.group.scale.set(2.3+o*.3,2.8+o*.2,2.3+o*.3);const u=this.rng.chance(.55)?[1.1,2.1,1.9]:[2.2,1.65,.85];for(let h=0;h<2;h++){const p=this.rng.range(.2,.42);this.hot.emit({x:r.group.position.x-r.dirX*this.rng.range(.2,2.8)+this.rng.range(-1.1,1.1),y:r.group.position.y+this.rng.range(.25,2.35),z:r.group.position.z-r.dirZ*this.rng.range(.2,2.8)+this.rng.range(-.8,.8),vx:-r.dirX*this.rng.range(.6,2)+this.rng.range(-.5,.5),vy:this.rng.range(.1,.9),vz:-r.dirZ*this.rng.range(.6,2)+this.rng.range(-.5,.5),life:p,maxLife:p,size:this.rng.range(.05,.15),grow:.45,r:u[0]*(.5+.45*o),g:u[1]*(.5+.45*o),b:u[2]*(.5+.45*o),alpha:.85,gravity:.6,drag:.8})}if(o>=1){this.scene.remove(r.group);for(const h of r.mats)h.dispose();this.travels.splice(i,1)}}this.hot.update(t),this.soft.update(t),this.streak.update(t)}updateAmbient(t,e,n,s,i){if(this.worldRef=n,!i)return;if(this.ambientClock+=t,this.ambientClock>.16){this.ambientClock=0;const l=this.rng.range(0,Tt),c=this.rng.range(3,15),u=s.x+Math.cos(l)*c,h=s.z+Math.sin(l)*c,p=s.y+this.rng.range(.8,4.5),d=this.rng.range(2.2,4),g=this.rng.chance(.55);this.hot.emit({x:u,y:p,z:h,vx:this.rng.range(-.25,.25),vy:this.rng.range(.05,.3),vz:this.rng.range(-.25,.25),life:d,maxLife:d,size:this.rng.range(.035,.08),grow:.7,r:g?1.5:.72,g:g?1.05:1.25,b:g?.52:1,alpha:this.rng.range(.25,.6),gravity:-.02,drag:.2})}const r=n.campfire;if(r&&Math.hypot(s.x-r.pos.x,s.z-r.pos.z)<55&&(this.smokeClock+=t,this.smokeClock>.16)){this.smokeClock=0,this.smoke(new E(r.pos.x,r.pos.y+1.3,r.pos.z),"#786f6c",1);for(let c=0;c<2;c++){const u=this.rng.range(.7,1.5);this.hot.emit({x:r.pos.x+this.rng.range(-.28,.28),y:r.pos.y+this.rng.range(.85,1.3),z:r.pos.z+this.rng.range(-.28,.28),vx:this.rng.range(-.45,.55),vy:this.rng.range(.9,2.1),vz:this.rng.range(-.35,.4),life:u,maxLife:u,size:this.rng.range(.035,.085),grow:.45,r:2.4,g:1.15,b:.38,alpha:.9,gravity:-.25,drag:.3})}}if(Math.hypot(s.x-n.arena.x,s.z-n.arena.z)<64&&(this.leafClock+=t,this.leafClock>.11)){this.leafClock=0;const l=this.rng.range(0,Tt),c=this.rng.range(4,17),u=this.rng.pick(["#a94b25","#c36a33","#d99048","#89361f"]),h=new K(u),p=this.rng.range(3.2,5.5);this.soft.emit({x:s.x+Math.cos(l)*c,y:s.y+this.rng.range(4,8),z:s.z+Math.sin(l)*c,vx:this.rng.range(-.6,.3),vy:this.rng.range(-.65,-.35),vz:this.rng.range(.2,.8),life:p,maxLife:p,size:this.rng.range(.13,.26),grow:1,r:h.r*1.15,g:h.g*1.15,b:h.b*1.15,alpha:.85,gravity:.05,drag:.1})}}}function d1(a,t=20){const e=[0,0,0],n=[0],s=[0],i=[];for(let o=0;o<=t;o++){const l=(o/t-.5)*2,c=l*a;e.push(Math.sin(c)*1,0,Math.cos(c)*1),n.push(1),s.push(l)}for(let o=1;o<=t;o++)i.push(0,o,o+1);const r=new De;return r.setAttribute("position",new he(e,3)),r.setAttribute("aRad",new he(n,1)),r.setAttribute("aSide",new he(s,1)),r.setIndex(i),r}const f1=`
  attribute float aAlpha;
  varying vec2 vUv;
  varying float vAlpha;
  void main() {
    vUv = uv;
    vAlpha = aAlpha;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`,p1=`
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
  }`;class m1{scene;mesh;geo;mat;pos;uv;alpha;samples=[];max=30;color=new K("#9ffff2");intensity=1;constructor(t){this.scene=t,this.pos=new Float32Array(this.max*2*3),this.uv=new Float32Array(this.max*2*2),this.alpha=new Float32Array(this.max*2);const e=[];for(let n=0;n<this.max-1;n++){const s=n*2,i=s+1,r=s+2,o=s+3;e.push(s,r,i,i,r,o)}this.geo=new De,this.geo.setAttribute("position",new be(this.pos,3).setUsage(ei)),this.geo.setAttribute("uv",new be(this.uv,2).setUsage(ei)),this.geo.setAttribute("aAlpha",new be(this.alpha,1).setUsage(ei)),this.geo.setIndex(e),this.geo.setDrawRange(0,0),this.mat=new Ne({uniforms:{uColor:{value:this.color},uOpacity:{value:1},uTime:{value:0}},vertexShader:f1,fragmentShader:p1,transparent:!0,depthWrite:!1,blending:je,side:He}),this.mesh=new oe(this.geo,this.mat),this.mesh.name="weapon-trail",this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,t.add(this.mesh)}push(t,e,n){this.samples.push({tip:t.clone(),base:e.clone(),t:n}),this.samples.length>this.max&&this.samples.shift()}clear(){this.samples.length=0,this.geo.setDrawRange(0,0)}update(t,e,n,s=1){for(;this.samples.length&&t-this.samples[0].t>e;)this.samples.shift();this.color.copy(n),this.intensity=s,this.mat.uniforms.uTime.value=t,this.mat.uniforms.uOpacity.value=s;const i=this.samples.length;if(i<2){this.geo.setDrawRange(0,0);return}for(let r=0;r<i;r++){const o=this.samples[r],l=ee((t-o.t)/e),c=Math.pow(1-l,1.15)*Math.min(1,.35+l*7),u=1-l,h=r*2;this.pos[h*3]=o.base.x,this.pos[h*3+1]=o.base.y,this.pos[h*3+2]=o.base.z,this.pos[(h+1)*3]=o.tip.x,this.pos[(h+1)*3+1]=o.tip.y,this.pos[(h+1)*3+2]=o.tip.z,this.uv[h*2]=u,this.uv[h*2+1]=0,this.uv[(h+1)*2]=u,this.uv[(h+1)*2+1]=1,this.alpha[h]=c,this.alpha[h+1]=c}this.geo.setDrawRange(0,(i-1)*6),this.geo.getAttribute("position").needsUpdate=!0,this.geo.getAttribute("uv").needsUpdate=!0,this.geo.getAttribute("aAlpha").needsUpdate=!0}}const ds={ty:0,tp:0,tr:0,arx:-.45,arz:.12,alx:.06,alz:-.08,wx:-1.12,wz:.12,ll:0,lr:0,llz:0,lrz:0,hx:.02,hy:0,by:0},We=(a,t={})=>({t:a,...ds,...t}),xh=[{duration:.42,hitTime:.175,lunge:.85,keys:[We(0),We(.28,{ty:.95,tp:-.06,tr:-.04,arx:-1.5,arz:.86,wx:-.55,wz:-.18,alx:.55,alz:-.25,ll:-.26,lr:.24,by:-.06,hy:-.3}),We(.53,{ty:-.92,tp:.1,tr:.06,arx:-1.45,arz:-.38,wx:.18,wz:.12,alx:-.32,alz:-.4,ll:-.2,lr:.34,by:-.08,hy:-.15}),We(.76,{ty:-.45,tp:.04,arx:-1.2,arz:-.1,wx:-.25,wz:.1,ll:-.1,lr:.15,by:-.03}),We(1)]},{duration:.4,hitTime:.16,lunge:.72,keys:[We(0,{ty:-.3,tp:.03,arx:-1.2,arz:-.1,wx:-.4,wz:.1}),We(.27,{ty:-1,tp:.05,arx:-1.45,arz:-.52,wx:-.1,wz:-.15,alx:.25,alz:.12,ll:.2,lr:-.2,hy:.3,by:-.04}),We(.52,{ty:1,tp:-.06,arx:-1.4,arz:.86,wx:.15,wz:.12,alx:-.42,alz:-.3,ll:.14,lr:.26,hy:.15,by:-.07}),We(.76,{ty:.42,tp:.03,arx:-1.15,arz:.22,wx:-.3,wz:.1,ll:.08,lr:.1,by:-.03}),We(1)]},{duration:.58,hitTime:.265,lunge:1.15,keys:[We(0,{ty:.2,tp:.02,arx:-1.1,arz:.2,wx:-.35}),We(.33,{ty:.62,tp:-.32,arx:-2.66,arz:.42,wx:.45,wz:.12,alx:-.9,alz:-.35,ll:-.24,lr:.3,by:.28,hx:-.2}),We(.54,{ty:-.35,tp:.35,arx:-.72,arz:-.2,wx:.78,wz:.04,alx:.22,alz:-.2,ll:-.4,lr:.45,by:-.14,hx:.1}),We(.78,{ty:-.15,tp:.1,arx:-.8,arz:-.05,wx:.1,wz:.1,ll:-.18,lr:.2,by:-.04}),We(1)]}],_h={duration:.78,hitTime:.31,lunge:1.4,keys:[We(0,{ty:.7,tp:-.14,tr:-.04,arx:-2.5,arz:.47,wx:.52,wz:.1,alx:-1.1,alz:.1,ll:-.28,lr:.3,hx:-.08,hy:-.15,by:-.1}),We(.25,{ty:1,tp:-.27,tr:-.08,arx:-2.55,arz:.58,wx:.55,wz:.12,alx:-1.3,alz:.2,ll:-.3,lr:.32,by:.12,hx:-.12,hy:-.2}),We(.45,{ty:-.95,tp:.33,tr:.08,arx:-.78,arz:-.34,wx:.78,wz:.03,alx:.3,alz:-.25,ll:-.38,lr:.45,by:-.18,hy:.1}),We(.7,{ty:-.48,tp:.12,arx:-1,arz:-.1,wx:.1,wz:.1,ll:-.2,lr:.24,by:-.06}),We(1)]},vh=new Rn(1,1,1);class g1{root=new Qt;pos=new E;rollG=new Qt;modelG=new Qt;torso=new Qt;headG=new Qt;armL=new Qt;armR=new Qt;weaponG=new Qt;legL=new Qt;legR=new Qt;capeSegs=[];scarfTails=[];emblem;rng=new en("hunter-rig-17");maxHp=120;hp=120;maxStamina=100;stamina=100;potions=3;state="idle";stateTime=0;heavyPower=0;heavyCharging=!1;facingYaw=Math.PI;invulnerable=0;hurtInvuln=0;comboTimer=0;comboStep=-1;comboQueued=!1;attackStep=0;attackHitDone=!1;attackPower=0;attackDef=xh[0];attackHeavy=!1;attackLungeLeft=0;lungeDoneTime=.3;rollDir=new Pt;rollDistance=0;healApplied=!1;regenDelay=0;prevHeavy=!1;stepAcc=0;cur={...ds};runPhase=0;knockX=0;knockZ=0;chargeTick=0;world;effects;audio;callbacks;bodyMats;trail;edgeMat;gemMat;trailColor=new K("#9ffff2");lightTrailColor=new K("#a8fff3");coolColor=new K("#4bd9c7");warmColor=new K("#ffc16c");trailTip=new E;trailBase=new E;glowRelease=0;flinch=0;chargeFxTimer=0;chargeRingTimer=0;dodgeBuffer=0;constructor(t,e,n,s,i){this.world=e,this.effects=n,this.audio=s,this.callbacks=i,this.root.name="hunter",this.root.add(this.rollG),this.rollG.position.y=1.12,this.rollG.add(this.modelG),this.modelG.position.y=-1.12;const r={armor:new re({color:3821660,roughness:.36,metalness:.72}),armorDark:new re({color:1516589,roughness:.46,metalness:.62}),armorLight:new re({color:8100258,roughness:.3,metalness:.78}),gold:new re({color:13871710,roughness:.28,metalness:.9}),bronze:new re({color:10840641,roughness:.34,metalness:.82}),leather:new re({color:6307884,roughness:.82,metalness:.03}),leatherDark:new re({color:3417372,roughness:.86,metalness:.02}),cloth:new re({color:10760486,roughness:.84,metalness:.02}),clothDark:new re({color:6496283,roughness:.9}),clothLight:new re({color:13785916,roughness:.82}),fur:new re({color:14141352,roughness:.96}),furDark:new re({color:9206885,roughness:.95}),skin:new re({color:12289380,roughness:.76}),hair:new re({color:2826523,roughness:.92}),blade:new re({color:13359839,roughness:.2,metalness:.96}),bladeDark:new re({color:7769497,roughness:.3,metalness:.9}),edge:new re({color:14090232,emissive:4970951,emissiveIntensity:.55,roughness:.22,metalness:.7}),gem:new re({color:9436392,emissive:4581584,emissiveIntensity:1.7,roughness:.25}),eye:new re({color:1381139,roughness:.4}),wood:new re({color:4994084,roughness:.82,metalness:.04})};this.bodyMats={cloth:r.cloth,gold:r.gold},this.edgeMat=r.edge,this.gemMat=r.gem;const o=(h,p,d,g,x,m,f,_,v=0,M=0,T=0)=>{const A=new oe(vh,p);return A.scale.set(d,g,x),A.position.set(m,f,_),A.rotation.set(v,M,T),A.castShadow=!0,A.receiveShadow=!0,h.add(A),A};this.torso.position.y=1.02,this.modelG.add(this.torso),o(this.torso,r.leather,.62,.3,.41,0,.1,0),o(this.torso,r.armor,.78,.68,.46,0,.46,0),o(this.torso,r.armorLight,.52,.3,.09,0,.55,.26),o(this.torso,r.gold,.3,.06,.11,0,.66,.275),o(this.torso,r.gem,.1,.14,.06,0,.51,.315),o(this.torso,r.leather,.74,.1,.49,0,.16,0),o(this.torso,r.gold,.18,.16,.07,0,.16,.255),o(this.torso,r.fur,.96,.2,.58,0,.84,0),o(this.torso,r.fur,.36,.16,.24,-.32,.92,.1,.05,.2,-.1),o(this.torso,r.fur,.3,.13,.22,.36,.93,.08,-.05,-.25,.12),o(this.torso,r.cloth,.3,.42,.07,0,-.12,.225,.08,0,0),o(this.torso,r.gold,.3,.05,.085,0,-.33,.245,.08,0,0),o(this.torso,r.cloth,.26,.42,.31,-.31,-.09,.02,0,0,.12),o(this.torso,r.cloth,.26,.42,.31,.31,-.09,.02,0,0,-.12),o(this.torso,r.armorDark,.28,.12,.34,-.31,.08,.02),o(this.torso,r.armorDark,.28,.12,.34,.31,.08,.02);for(const h of[-1,1])o(this.torso,r.armorDark,.38,.34,.56,h*.6,.83,0),o(this.torso,r.armorLight,.3,.14,.62,h*.62,.98,0),o(this.torso,r.gold,.07,.36,.58,h*.8,.83,0),o(this.torso,r.fur,.32,.1,.55,h*.57,.68,0),o(this.torso,r.armorLight,.09,.22,.09,h*.82,1.06,-.05,0,0,h*-.25);this.headG.position.set(0,1.02,0),this.torso.add(this.headG),o(this.headG,r.skin,.4,.4,.4,0,.16,0),o(this.headG,r.armorDark,.48,.2,.48,0,.42,-.02),o(this.headG,r.armor,.52,.12,.52,0,.3,-.04),o(this.headG,r.armorDark,.1,.34,.42,-.25,.26,-.01),o(this.headG,r.armorDark,.1,.34,.42,.25,.26,-.01),o(this.headG,r.armor,.44,.1,.1,0,.34,.2),o(this.headG,r.gold,.47,.055,.5,0,.385,-.03),o(this.headG,r.gem,.11,.13,.07,0,.43,.235),o(this.headG,r.eye,.085,.045,.03,-.105,.235,.207),o(this.headG,r.eye,.085,.045,.03,.105,.235,.207),o(this.headG,r.clothDark,.43,.12,.07,0,.035,.205),o(this.headG,r.skin,.31,.095,.05,0,.095,.215),o(this.headG,r.gold,.085,.3,.14,0,.55,-.04,-.35,0,0),o(this.headG,r.armorLight,.07,.32,.22,0,.7,-.16,-.6,0,0),o(this.headG,r.fur,.12,.08,.13,0,.52,.04),o(this.headG,r.gold,.1,.19,.1,-.29,.57,-.05,-.25,0,-.55),o(this.headG,r.clothLight,.08,.26,.07,.29,.56,-.08,-.35,0,.6),this.armL.position.set(-.55,.77,0),this.armR.position.set(.55,.77,0),this.torso.add(this.armL,this.armR);for(const[h,p,d]of[[this.armL,-1,r.armorDark],[this.armR,1,r.armorDark]])o(h,d,.25,.5,.28,0,-.3,0),o(h,r.armor,.3,.3,.35,0,-.67,.03),o(h,r.gold,.315,.07,.37,0,-.52,.025),o(h,r.leather,.21,.14,.24,0,-.85,.07),o(h,r.armorLight,.12,.18,.42,p*.11,-.27,0);this.weaponG.position.set(0,-.86,.08),this.armR.add(this.weaponG),o(this.weaponG,r.leather,.11,.62,.11,0,.06,0),o(this.weaponG,r.gold,.11,.07,.13,0,.32,0),o(this.weaponG,r.gold,.11,.07,.13,0,-.2,0),o(this.weaponG,r.armorDark,.28,.24,.26,0,-.4,0),o(this.weaponG,r.gold,.76,.13,.22,0,.41,0),o(this.weaponG,r.gold,.22,.19,.27,-.37,.41,0),o(this.weaponG,r.gold,.22,.19,.27,.37,.41,0),o(this.weaponG,r.gem,.16,.16,.28,0,.43,0),o(this.weaponG,r.blade,.46,1.55,.15,0,1.25,0),o(this.weaponG,r.blade,.36,1.05,.15,0,2.45,0),o(this.weaponG,r.blade,.22,.36,.15,0,3.05,0),o(this.weaponG,r.armorLight,.54,.12,.2,0,.52,0),o(this.weaponG,r.edge,.065,2.3,.17,.235,1.65,0),o(this.weaponG,r.edge,.055,1,.17,.185,2.45,0),o(this.weaponG,r.edge,.05,.34,.17,.115,3.04,0),o(this.weaponG,r.gem,.07,1.2,.04,-.04,1.36,.09),o(this.weaponG,r.gold,.11,.34,.18,-.15,.62,0),o(this.weaponG,r.gold,.09,.24,.18,.16,.64,0),this.legL.position.set(-.23,1.02,0),this.legR.position.set(.23,1.02,0),this.modelG.add(this.legL,this.legR);for(const[h,p]of[[this.legL,-1],[this.legR,1]])o(h,r.armorDark,.27,.44,.31,0,-.22,0),o(h,r.armor,.31,.3,.37,0,-.5,.035),o(h,r.gold,.33,.065,.39,0,-.37,.035),o(h,r.armorDark,.27,.26,.3,0,-.72,0),o(h,r.leather,.33,.27,.46,0,-.865,.07),o(h,r.armorLight,.35,.1,.48,0,-.975,.075),o(h,r.leather,.33,.13,.14,0,-.54,.21,.3,0,0),o(h,r.gold,.09,.12,.07,p*.18,-.48,.04);let l=this.torso,c=.79,u=-.27;for(let h=0;h<3;h++){const p=new Qt;p.position.set(0,c,u);const d=.64-h*.055,g=h===2?.46:.5;o(p,h===1?r.clothDark:r.cloth,d,g,.075,0,-g*.48,0),o(p,r.gold,d*.96,.045,.085,0,-g*.94,0),h===2&&(o(p,r.clothDark,d*.32,.17,.078,-d*.27,-g*1.04,0),o(p,r.clothDark,d*.22,.12,.078,d*.22,-g*1,0)),l.add(p),this.capeSegs.push(p),l=p,c=-g*.95,u=0}this.emblem=o(this.capeSegs[0],r.gold,.22,.22,.04,0,-.28,.055,0,0,Math.PI/4),o(this.torso,r.clothDark,.42,.15,.46,0,.92,-.01);for(const[h,p]of[[.16,.12],[-.15,-.1]]){const d=new Qt;d.position.set(h,.88,-.26),o(d,r.clothLight,.17,.58,.065,0,-.29,0),o(d,r.clothDark,.17,.14,.07,0,-.65,0),d.rotation.z=p,this.torso.add(d),this.scarfTails.push(d)}this.buildHunterV2(r),t.add(this.root),this.trail=new m1(t)}buildHunterV2(t){for(const f of[this.headG,this.armL,this.armR,this.legL,this.legR,this.weaponG])for(let _=f.children.length-1;_>=0;_--)f.children[_]!==this.weaponG&&f.remove(f.children[_]);for(let f=this.torso.children.length-1;f>=0;f--){const _=this.torso.children[f];_!==this.headG&&_!==this.armL&&_!==this.armR&&this.torso.remove(_)}this.capeSegs.length=0,this.scarfTails.length=0;const e=(f,_,v,M,T,A,R,C,w=0,y=0,P=0)=>{const I=new oe(vh,_);return I.scale.set(v,M,T),I.position.set(A,R,C),I.rotation.set(w,y,P),I.castShadow=!0,I.receiveShadow=!0,f.add(I),I},n=t;e(this.torso,n.leatherDark,.64,.3,.43,0,.08,0),e(this.torso,n.armorDark,.81,.66,.48,0,.48,0),e(this.torso,n.leatherDark,.68,.25,.45,0,.2,0),e(this.torso,n.armorDark,.68,.06,.49,0,.25,0),e(this.torso,n.armorLight,.35,.27,.09,-.18,.57,.262,0,0,.05),e(this.torso,n.armorLight,.35,.27,.09,.18,.57,.262,0,0,-.05),e(this.torso,n.armor,.17,.44,.12,0,.52,.27),e(this.torso,n.gold,.64,.055,.11,0,.7,.26),e(this.torso,n.gold,.2,.048,.09,-.24,.7,.256,0,0,-.45),e(this.torso,n.gold,.2,.048,.09,.24,.7,.256,0,0,.45),e(this.torso,n.gem,.085,.12,.065,0,.555,.335),e(this.torso,n.gold,.025,.155,.06,-.062,.555,.33),e(this.torso,n.gold,.025,.155,.06,.062,.555,.33),e(this.torso,n.gold,.2,.03,.08,0,.645,.323),e(this.torso,n.gold,.03,.13,.08,0,.575,.323);for(const f of[-.3,.3])for(const _ of[.45,.66])e(this.torso,n.gold,.052,.052,.035,f,_,.269);e(this.torso,n.leatherDark,.075,.8,.05,0,.48,-.245,0,0,.58),e(this.torso,n.leatherDark,.075,.8,.05,0,.48,-.25,0,0,-.58),e(this.torso,n.bronze,.15,.15,.05,0,.47,-.275,0,0,Math.PI/4),e(this.torso,n.gem,.07,.07,.04,0,.47,-.305,0,0,Math.PI/4),e(this.torso,n.leatherDark,.8,.12,.53,0,.135,0),e(this.torso,n.leather,.74,.055,.5,0,.215,0,0,0,.08),e(this.torso,n.gold,.2,.17,.08,0,.135,.272),e(this.torso,n.gem,.065,.085,.04,0,.135,.32),e(this.torso,n.leather,.21,.23,.19,-.34,.03,-.14,0,.16,.06),e(this.torso,n.leatherDark,.22,.1,.2,-.34,.145,-.135,0,.16,.06),e(this.torso,n.gold,.07,.07,.035,-.34,.115,-.035),e(this.torso,n.leather,.11,.2,.11,.38,.01,.12),e(this.torso,n.gold,.085,.06,.085,.38,.125,.12),e(this.torso,n.gem,.075,.18,.075,.38,-.025,.12),e(this.torso,n.armorDark,.09,.055,.09,.38,-.135,.12);for(const f of[-1,1])e(this.torso,n.cloth,.165,.5,.068,f*.088,-.14,.242,.07,0,0),e(this.torso,n.gold,.165,.045,.085,f*.088,-.388,.27,.07,0,0),e(this.torso,n.armorDark,.3,.2,.33,f*.31,-.02,.02),e(this.torso,n.armor,.28,.36,.34,f*.34,-.12,.02,0,0,f*.12),e(this.torso,n.armorLight,.24,.15,.36,f*.345,.04,.02,0,0,f*.13),e(this.torso,n.gold,.3,.045,.35,f*.34,-.282,.02,0,0,f*.12),e(this.torso,n.gold,.07,.07,.045,f*.38,.01,.19,0,0,.2);e(this.torso,n.clothDark,.36,.46,.065,0,-.12,-.24,-.06,0,0),e(this.torso,n.gold,.36,.045,.08,0,-.35,-.255,-.06,0,0),e(this.torso,n.furDark,.86,.1,.56,0,.76,-.02),e(this.torso,n.fur,.92,.21,.6,0,.87,0),e(this.torso,n.fur,.3,.16,.24,-.34,.95,.13,.04,.15,-.12),e(this.torso,n.fur,.26,.14,.22,.34,.96,.11,-.04,-.2,.1),e(this.torso,n.fur,.26,.15,.32,-.48,.93,-.02,0,0,.15);for(const f of[-1,1])e(this.torso,n.armorDark,.12,.3,.3,f*.31,1.03,-.13,-.12,0,-f*.08),e(this.torso,n.gold,.13,.035,.32,f*.31,1.182,-.13,-.12,0,-f*.08),e(this.torso,n.armorDark,.35,.3,.55,f*.6,.82,0),e(this.torso,n.armor,.37,.16,.6,f*.61,.98,0,0,0,-f*.08),e(this.torso,n.gold,.06,.24,.62,f*.822,.83,0,0,0,f*.05),e(this.torso,n.fur,.32,.095,.55,f*.57,.685,0);e(this.torso,n.clothDark,.58,.28,.08,0,1.03,-.255,-.12,0,0),e(this.torso,n.armorLight,.3,.15,.64,.64,1.115,0,0,0,-.24),e(this.torso,n.armor,.34,.13,.68,.66,1.06,0,0,0,-.2),e(this.torso,n.bronze,.08,.24,.1,.62,1.25,-.1,0,0,-.32),e(this.torso,n.gold,.09,.12,.12,.6,1.4,-.12,0,0,-.32),e(this.torso,n.bronze,.045,.2,.22,.845,.9,.22),e(this.torso,n.fur,.34,.2,.5,-.62,1,0,0,0,.12),e(this.torso,n.furDark,.26,.12,.42,-.7,.87,.02,0,0,.3),e(this.torso,n.bronze,.07,.17,.07,-.77,.77,.2,0,0,.2),e(this.torso,n.gold,.05,.055,.052,-.78,.68,.2,0,0,.2),e(this.headG,n.skin,.4,.4,.4,0,.16,0),e(this.headG,n.hair,.4,.3,.13,0,.21,-.205),e(this.headG,n.hair,.085,.18,.2,-.222,.11,-.09),e(this.headG,n.hair,.085,.18,.2,.222,.11,-.09),e(this.headG,n.armorDark,.095,.3,.38,-.245,.24,-.01),e(this.headG,n.armorDark,.095,.3,.38,.245,.24,-.01),e(this.headG,n.clothDark,.42,.14,.08,0,.07,.208),e(this.headG,n.skin,.29,.09,.055,0,-.015,.207),e(this.headG,n.skin,.075,.075,.075,0,.16,.23),e(this.headG,n.eye,.075,.036,.03,-.1,.24,.207),e(this.headG,n.eye,.075,.036,.03,.1,.24,.207),e(this.headG,n.hair,.38,.06,.055,0,.305,.205),e(this.headG,n.gold,.405,.03,.045,0,.275,.215),e(this.headG,n.armorDark,.78,.055,.88,0,.42,-.02),e(this.headG,n.leatherDark,.94,.06,.62,0,.43,-.02),e(this.headG,n.leatherDark,.62,.06,.95,0,.43,-.02),e(this.headG,n.armorDark,.9,.035,.9,0,.388,-.02),e(this.headG,n.leather,.52,.27,.49,0,.57,-.02),e(this.headG,n.leatherDark,.46,.065,.43,0,.725,-.02),e(this.headG,n.armorDark,.21,.045,.3,0,.76,-.02),e(this.headG,n.gold,.545,.06,.51,0,.465,-.02),e(this.headG,n.gold,.13,.13,.06,.22,.475,.22,0,.3,0),e(this.headG,n.bronze,.065,.065,.065,.22,.475,.255),e(this.headG,n.gold,.06,.72,.06,.345,.43,.22,.1,0,-.12),e(this.headG,n.gold,.075,.07,.075,.33,.44,.23),e(this.headG,n.clothLight,.09,.27,.08,.36,.28,.25,.08,0,-.12),e(this.headG,n.clothDark,.075,.14,.07,.375,.12,.26,.08,0,-.13),e(this.headG,n.gold,.1,.11,.11,-.265,.56,-.06,0,0,-.15),e(this.headG,n.fur,.08,.34,.18,-.3,.69,-.09,-.26,0,-.28),e(this.headG,n.fur,.08,.44,.19,-.35,.99,-.23,-.44,0,-.25),e(this.headG,n.clothLight,.07,.34,.15,-.4,1.28,-.43,-.62,0,-.18),e(this.headG,n.gold,.05,.1,.05,-.42,1.46,-.55,-.62,0,-.18);for(const[f,_]of[[this.armL,-1],[this.armR,1]])e(f,n.leatherDark,.27,.44,.3,0,-.27,0),e(f,n.armor,.3,.28,.35,0,-.23,.01),e(f,n.gold,.31,.045,.36,0,-.38,.02),e(f,n.armorDark,.26,.17,.29,0,-.5,-.01),e(f,n.armor,.32,.32,.37,0,-.68,.03),e(f,n.armorLight,.2,.2,.12,_*.142,-.67,.17),e(f,n.leather,.28,.06,.32,0,-.6,.02),e(f,n.leather,.22,.15,.26,0,-.865,.07),e(f,n.gold,.23,.055,.27,0,-.9,.11),e(f,n.gold,.08,.08,.045,_*.18,-.52,.14);e(this.armR,n.armorDark,.36,.1,.4,0,-.77,.03),e(this.armR,n.armorLight,.07,.24,.28,.19,-.67,.07),e(this.armR,n.bronze,.07,.18,.07,.145,-.2,.16,0,0,-.2);const s=new Qt;s.position.set(-.24,-.43,.02),s.rotation.set(-.08,-2.45,.08),s.scale.setScalar(1.04),this.armL.add(s),e(s,n.leatherDark,.63,.63,.075,0,0,0),e(s,n.wood,.54,.54,.085,0,0,.01),e(s,n.wood,.42,.42,.09,0,0,.012,0,0,Math.PI/4),e(s,n.gold,.67,.055,.095,0,.29,.012),e(s,n.gold,.67,.055,.095,0,-.29,.012),e(s,n.gold,.055,.62,.095,.29,0,.012),e(s,n.gold,.055,.62,.095,-.29,0,.012),e(s,n.bronze,.22,.22,.13,0,0,.075,0,0,Math.PI/4),e(s,n.gem,.09,.09,.055,0,0,.145,0,0,Math.PI/4);for(const[f,_]of[[.29,.29],[-.29,.29],[.29,-.29],[-.29,-.29]])e(s,n.gold,.075,.075,.105,f,_,.012,0,0,Math.PI/4);for(const[f,_]of[[this.legL,-1],[this.legR,1]])e(f,n.leatherDark,.25,.43,.3,0,-.22,0),e(f,n.armor,.3,.34,.12,0,-.26,.17),e(f,n.armorLight,.09,.36,.3,_*.17,-.25,.02),e(f,n.leather,.315,.075,.325,0,-.12,0),e(f,n.gold,.06,.06,.05,_*.166,-.12,.13),e(f,n.armor,.35,.24,.37,0,-.45,.05),e(f,n.armorLight,.28,.1,.1,0,-.41,.25),e(f,n.armorLight,.1,.18,.1,0,-.39,.28,.25,0,0),e(f,n.gold,.065,.065,.04,_*.18,-.48,.21),e(f,n.armorDark,.27,.3,.3,0,-.71,.01),e(f,n.armorLight,.22,.27,.1,0,-.69,.17),e(f,n.gold,.32,.042,.33,0,-.79,0),e(f,n.leather,.34,.27,.46,0,-.865,.07),e(f,n.armor,.33,.17,.22,0,-.91,.25),e(f,n.armorDark,.3,.22,.15,0,-.875,-.13),e(f,n.leatherDark,.36,.055,.5,0,-.988,.06),e(f,n.leather,.34,.14,.15,0,-.54,.21,.3,0,0);e(this.legL,n.leather,.13,.28,.17,-.22,-.2,.04),e(this.legL,n.gold,.15,.065,.19,-.22,-.05,.04),e(this.legL,n.bronze,.06,.2,.06,-.26,-.27,.05,0,0,.25),e(this.weaponG,n.armorDark,.26,.22,.26,0,-.42,0),e(this.weaponG,n.gold,.3,.07,.3,0,-.31,0),e(this.weaponG,n.gold,.11,.18,.11,0,-.56,0,0,0,Math.PI/4),e(this.weaponG,n.armorLight,.07,.14,.07,0,-.68,0),e(this.weaponG,n.leatherDark,.12,.56,.12,0,.03,0);for(const f of[-.16,0,.17])e(this.weaponG,n.gold,.14,.036,.14,0,f,0);e(this.weaponG,n.gold,.075,.075,.075,.15,-.42,.02),e(this.weaponG,n.clothLight,.085,.28,.08,.17,-.57,.025,0,0,-.2),e(this.weaponG,n.cloth,.09,.19,.085,.23,-.77,.035,0,0,-.38),e(this.weaponG,n.gold,.055,.055,.055,.29,-.89,.04),e(this.weaponG,n.armorDark,.9,.14,.25,0,.4,0),e(this.weaponG,n.gold,.82,.07,.27,0,.445,0);for(const f of[-1,1])e(this.weaponG,n.gold,.2,.27,.26,f*.47,.435,0),e(this.weaponG,n.armorLight,.12,.15,.21,f*.585,.54,0,0,0,-f*.35),e(this.weaponG,n.gem,.055,.07,.19,f*.585,.63,0,0,0,-f*.35);e(this.weaponG,n.gem,.18,.21,.31,0,.43,0),e(this.weaponG,n.armorLight,.58,.15,.22,0,.555,0),e(this.weaponG,n.gold,.16,.09,.11,0,.59,.13),e(this.weaponG,n.gold,.16,.09,.11,0,.59,-.13),e(this.weaponG,n.blade,.55,1.3,.16,0,1.27,0),e(this.weaponG,n.blade,.47,1.12,.155,0,2.31,0),e(this.weaponG,n.blade,.34,.62,.15,0,3.06,0),e(this.weaponG,n.blade,.17,.28,.15,0,3.44,0),e(this.weaponG,n.bladeDark,.09,1.25,.17,-.235,1.27,0),e(this.weaponG,n.bladeDark,.075,1.08,.165,-.2,2.31,0),e(this.weaponG,n.bladeDark,.07,.56,.16,-.135,3.05,0),e(this.weaponG,n.bladeDark,.14,.2,.17,-.24,1.05,0),e(this.weaponG,n.bladeDark,.12,.18,.17,-.22,2.5,0),e(this.weaponG,n.armorLight,.2,.15,.19,0,.67,0),e(this.weaponG,n.edge,.075,1.38,.18,.24,1.27,0),e(this.weaponG,n.edge,.066,1.12,.18,.2,2.31,0),e(this.weaponG,n.edge,.06,.62,.18,.14,3.06,0),e(this.weaponG,n.edge,.05,.29,.18,.06,3.44,0);for(const f of[.086,-.086])e(this.weaponG,n.gem,.055,1.12,.035,.055,1.5,f),e(this.weaponG,n.gem,.05,.8,.035,.02,2.5,f),e(this.weaponG,n.gem,.14,.042,.035,.02,1.17,f),e(this.weaponG,n.gem,.12,.042,.035,.02,1.64,f),e(this.weaponG,n.gem,.1,.042,.035,.01,2.35,f);e(this.weaponG,n.gold,.15,.34,.2,-.21,.73,0),e(this.weaponG,n.gold,.13,.24,.2,.21,.74,0);let i=this.torso,r=.8,o=-.285;const l=[.76,.82,.76],c=[.5,.5,.46];for(let f=0;f<3;f++){const _=new Qt;_.position.set(0,r,o),i.add(_);const v=l[f],M=c[f];e(_,f===0?n.cloth:n.clothDark,v,M,.075,0,-M*.48,0),e(_,n.leatherDark,.06,M,.08,0,-M*.48,-.048),e(_,n.gold,.052,M*.94,.085,-v*.47,-M*.48,-.045),e(_,n.gold,.052,M*.94,.085,v*.47,-M*.48,-.045),f===0?(this.emblem=e(_,n.gold,.2,.2,.04,0,-.27,-.062,0,0,Math.PI/4),e(_,n.gold,.06,.21,.04,-.145,-.235,-.066,0,0,.64),e(_,n.gold,.06,.21,.04,.145,-.235,-.066,0,0,-.64),e(_,n.clothLight,.085,.125,.05,0,-.2,-.074),e(_,n.gold,.14,.095,.1,-v*.34,-.015,-.052),e(_,n.gold,.14,.095,.1,v*.34,-.015,-.052),e(_,n.clothDark,.18,.58,.055,-v*.36,-.52,-.05,0,0,.055),e(_,n.clothLight,.15,.46,.055,v*.36,-.46,-.05,0,0,-.055),e(_,n.gold,.15,.04,.06,v*.36,-.7,-.05,0,0,-.055)):f===1?(e(_,n.gold,.72,.045,.085,0,-M*.94,-.046),e(_,n.cloth,.34,.14,.05,0,-.33,-.048,-.04,0,0),e(_,n.gold,.34,.03,.055,0,-.4,-.054,-.04,0,0)):(e(_,n.clothDark,v*.3,.18,.08,-v*.29,-M*1.03,-.04),e(_,n.clothDark,v*.22,.12,.08,v*.2,-M*1,-.04),e(_,n.gold,v*.28,.04,.085,-v*.3,-M*.95,-.045),e(_,n.gold,v*.2,.04,.085,v*.28,-M*.95,-.045)),this.capeSegs.push(_),i=_,r=-M*.95,o=0}e(this.torso,n.clothDark,.44,.16,.47,0,.92,-.01),e(this.torso,n.gold,.2,.075,.08,.06,.92,.245);const u=[[-.34,.88,.62,.12],[-.27,.9,.48,-.06],[-.39,.86,.36,-.16]],h=[.13,.13,.12];for(let f=0;f<u.length;f++){const[_,v,M,T]=u[f],A=h[f],R=new Qt;R.position.set(_,v,-.37),e(R,f===1?n.cloth:n.clothLight,A,M,.065,0,-M*.48,0),e(R,n.clothDark,A+.005,.13,.07,0,-M*1.02,0),e(R,n.gold,A+.005,.035,.075,0,-M*1.09,0),R.rotation.z=T,this.torso.add(R),this.scarfTails.push(R)}const p=document.createElement("canvas");p.width=p.height=64;const d=p.getContext("2d"),g=d.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,"rgba(0,0,0,0.62)"),g.addColorStop(.5,"rgba(0,0,0,0.34)"),g.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=g,d.fillRect(0,0,64,64);const x=new er(p),m=new oe(new vi(1.65,1.25),new ri({map:x,transparent:!0,opacity:.74,depthWrite:!1,color:16777215,toneMapped:!1}));m.rotation.x=-Math.PI/2,m.position.y=.035,m.renderOrder=2,this.root.add(m)}reset(t,e){this.pos.copy(t);const n=this.world.getHeight(t.x,t.z);this.pos.y=n,this.facingYaw=e,this.root.position.copy(this.pos),this.root.rotation.y=this.facingYaw,this.hp=this.maxHp,this.stamina=this.maxStamina,this.potions=3,this.state="idle",this.stateTime=0,this.heavyPower=0,this.heavyCharging=!1,this.invulnerable=0,this.hurtInvuln=0,this.comboTimer=0,this.comboStep=-1,this.comboQueued=!1,this.knockX=this.knockZ=0,this.stepAcc=0,this.regenDelay=0,this.prevHeavy=!1,this.flinch=0,this.rollG.rotation.set(0,0,0),this.rollG.position.y=1.12,this.modelG.position.y=-1.12,this.cur={...ds},this.attackHeavy=!1,this.attackStep=0,this.attackHitDone=!1,this.trail?.clear(),this.glowRelease=0,this.chargeFxTimer=0,this.chargeRingTimer=0,this.dodgeBuffer=0,this.root.visible=!0}setVictory(){this.state!=="dead"&&(this.state="victory",this.stateTime=0,this.rollG.rotation.set(0,0,0),this.rollG.position.y=1.12)}applyDamage(t,e=0,n=0,s=7){if(this.state==="dead"||this.state==="victory"||this.invulnerable>0||this.hurtInvuln>0)return!1;this.hp=Math.max(0,this.hp-t),this.hurtInvuln=.7;const i=this.pos.x-e,r=this.pos.z-n,o=Math.hypot(i,r)||1;this.knockX=i/o*s,this.knockZ=r/o*s;const l=this.hp<=0;return this.flinch=1,this.callbacks.onDamaged(t,l),l&&(this.state="dead",this.stateTime=0,this.heavyCharging=!1),!0}heal(t){const e=this.hp;return this.hp=Math.min(this.maxHp,this.hp+t),this.hp-e}addStamina(t){this.stamina=ie(this.stamina+t,0,this.maxStamina)}get moveSpeed(){return this.state==="sprint"?9.5:this.state==="run"?6.4:0}get facingX(){return Math.sin(this.facingYaw)}get facingZ(){return Math.cos(this.facingYaw)}get rollInvulnerable(){return this.state==="roll"&&this.stateTime<.36}notice(t){this.callbacks.onNotice(t)}aimAttack(t,e,n){return t.lockOn?t.aimYaw:t.assistYaw!==void 0&&t.assistYaw!==null?t.assistYaw:Math.hypot(e,n)>.25?Math.atan2(e,n):t.aimYaw}startLight(t,e,n,s){this.attackHeavy=!1,this.attackStep=t,this.attackDef=xh[t],this.state="attack",this.stateTime=0,this.attackHitDone=!1,this.comboQueued=!1,this.attackLungeLeft=this.attackDef.lunge,this.facingYaw=this.aimAttack(e,n,s),this.audio.swish(!1,!1)}startHeavy(t){this.attackHeavy=!0,this.attackDef=_h,this.state="heavy",this.stateTime=0,this.attackHitDone=!1,this.comboQueued=!1,this.attackLungeLeft=_h.lunge,this.facingYaw=this.aimAttack(t,0,0),this.glowRelease=this.heavyPower>=.68?1:.35,this.audio.swish(!0,this.heavyPower>=.68)}startCharge(t,e,n){this.state="charge",this.stateTime=0,this.heavyPower=0,this.heavyCharging=!0,this.chargeTick=0,this.chargeFxTimer=0,this.chargeRingTimer=.08,this.facingYaw=this.aimAttack(t,e,n),this.audio.chargeTick(0)}tryDodge(t,e,n){if(!["idle","run","sprint","charge","heal"].includes(this.state))return!1;if(this.stamina<22)return this.notice("耐力不足 · 无法闪避"),!1;let s=e,i=n;const r=Math.hypot(s,i);return r<.15?(s=-Math.sin(this.facingYaw),i=-Math.cos(this.facingYaw)):(s/=r,i/=r),this.stamina-=22,this.regenDelay=.85,this.state="roll",this.stateTime=0,this.heavyCharging=!1,this.rollDir.set(s,i),this.invulnerable=.36,this.audio.swish(!1,!1),this.effects.dust(new E(this.pos.x,this.pos.y,this.pos.z),4,.9,"#c5b28f"),this.effects.spawnShockwave(new E(this.pos.x,this.pos.y+.04,this.pos.z),2.3,"#d7c7a8",.32,.25,.12),this.effects.dustRing(new E(this.pos.x,this.pos.y,this.pos.z),.8,8,"#c7b390"),!0}startHeal(){this.state="heal",this.stateTime=0,this.healApplied=!1,this.potions=Math.max(0,this.potions-1)}update(t,e,n){if(t<=0)return;this.stateTime+=t,this.comboTimer=Math.max(0,this.comboTimer-t),this.comboTimer<=0&&(this.state==="idle"||this.state==="run"||this.state==="sprint")&&(this.comboStep=-1),this.invulnerable=Math.max(0,this.invulnerable-t),this.hurtInvuln=Math.max(0,this.hurtInvuln-t),this.regenDelay=Math.max(0,this.regenDelay-t),this.dodgeBuffer=Math.max(0,this.dodgeBuffer-t);let s=n.moveX,i=n.moveZ;const r=Math.hypot(s,i);r>.001&&(s/=r,i/=r);const o=r>.08,l=n.allowInput&&this.state!=="dead"&&this.state!=="victory";if(l){n.dodgePressed&&(this.dodgeBuffer=.24,this.stamina<22&&["idle","run","sprint","charge","heal"].includes(this.state)&&this.notice("耐力不足 · 无法闪避"));let g=!1;if(this.dodgeBuffer>0&&this.stamina>=22&&["idle","run","sprint","charge","heal"].includes(this.state)&&(g=this.tryDodge(n,s,i),g&&(this.dodgeBuffer=0)),!g&&this.dodgeBuffer>0&&this.state==="attack"){const x=this.stateTime/this.attackDef.duration;!this.attackHeavy&&x>.5&&this.stamina>=22&&(this.state="idle",g=this.tryDodge(n,s,i),g&&(this.dodgeBuffer=0))}if(!g){if(n.potionPressed&&(this.potions<=0?this.notice("炎晶药剂已用尽"):this.hp>=this.maxHp-.5?this.notice("生命值已满"):(this.state==="idle"||this.state==="run"||this.state==="sprint")&&this.startHeal()),n.lightPressed)if(this.state==="idle"||this.state==="run"||this.state==="sprint"){const x=this.comboTimer>0&&this.comboStep>=0&&this.comboStep<2?this.comboStep+1:0;this.startLight(x,n,s,i)}else this.state==="attack"&&!this.attackHeavy&&this.attackStep<2&&(this.comboQueued=!0);if(n.heavyHeld&&(this.state==="idle"||this.state==="run"||this.state==="sprint")&&(this.stamina>=15?this.startCharge(n,s,i):this.notice("耐力不足 · 无法蓄力")),this.state==="charge"){this.heavyPower=ee(this.stateTime/1.15),this.heavyCharging=!0;const x=[.33,.66,1];for(;this.chargeTick<3&&this.heavyPower>=x[this.chargeTick];)this.chargeTick++,this.audio.chargeTick(this.chargeTick/3),this.chargeTick>=3&&(this.effects.burst(new E(this.pos.x,this.pos.y+1.4,this.pos.z),{count:22,colors:["#8ffff0","#d9fff7","#ffda8d"],speed:[1.8,4.2],up:2.4,size:[.07,.2],life:[.3,.6],gravity:1.5}),this.effects.spawnShockwave(new E(this.pos.x,this.pos.y+.05,this.pos.z),3.1,"#ffe3a8",.5,.55,.17),this.effects.streaks(new E(this.pos.x,this.pos.y+1.1,this.pos.z),new E(0,1,0),12,{colors:["#ffe2a4","#9ffff0","#fff8e4"],speed:[3,7.5],life:[.25,.5],spread:.5,gravity:2.5,stretch:.03}),this.effects.dustRing(new E(this.pos.x,this.pos.y,this.pos.z),1.7,14,"#c7b390"));if(this.chargeFxTimer-=t,this.chargeFxTimer<=0){this.chargeFxTimer=.065;const m=this.heavyPower>=.68;this.effects.gather(new E(this.pos.x,this.pos.y+1.35,this.pos.z),1.25+this.heavyPower*.95,m?["#ffe0a0","#fff3d0","#a4fff2"]:["#9ffff0","#d8fffa","#ffe2a0"],4)}this.chargeRingTimer-=t,this.chargeRingTimer<=0&&(this.chargeRingTimer=.34,this.effects.spawnShockwave(new E(this.pos.x,this.pos.y+.04,this.pos.z),1.05+this.heavyPower*1.15,this.heavyPower>=.68?"#ffd291":"#8ff4e7",.44,.34,.12),this.effects.streaks(new E(this.pos.x,this.pos.y+.22,this.pos.z),new E(0,1,0),this.heavyPower>=.68?9:5,{colors:this.heavyPower>=.68?["#ffd38d","#ffe9c2","#9ffff0"]:["#9ffff0","#d9fffa","#ffe2a0"],speed:[2.4,4.6],life:[.22,.4],spread:.95,stretch:.026,gravity:.8,drag:.6,spreadRadius:.9+this.heavyPower*.45})),(!n.heavyHeld||this.stateTime>2.35)&&(this.stamina>=15?(this.stamina-=15,this.regenDelay=.85,this.heavyCharging=!1,this.startHeavy(n)):(this.heavyCharging=!1,this.state="idle",this.notice("耐力不足 · 蓄力中断")))}}}if(this.prevHeavy=n.heavyHeld,this.state==="attack"||this.state==="heavy"){const g=this.attackDef,x=this.stateTime/g.duration;if(!this.attackHitDone&&this.stateTime>=g.hitTime&&(this.attackHitDone=!0,this.attackHeavy?this.callbacks.onAttack({kind:"heavy",step:0,charged:this.heavyPower>=.68,power:this.heavyPower}):this.callbacks.onAttack({kind:"light",step:this.attackStep,charged:!1,power:1})),!this.attackHeavy&&this.comboQueued&&this.attackStep<2&&x>.55){const m=this.attackStep+1;this.startLight(m,n,s,i)}else x>=1&&(this.attackHeavy||(this.comboStep=this.attackStep,this.comboTimer=.9),this.state="idle",this.stateTime=0,this.comboQueued=!1)}else if(this.state==="roll")this.stateTime>=.48&&(this.state="idle",this.stateTime=0,this.rollG.rotation.x=0,this.rollG.position.y=1.12);else if(this.state==="heal"){if(!this.healApplied&&this.stateTime>=.42){this.healApplied=!0;const g=this.heal(52);this.callbacks.onHeal(g)}this.stateTime>=.78&&(this.state="idle",this.stateTime=0)}const c=this.pos.x,u=this.pos.z;let h=0;if(this.state==="idle"||this.state==="run"||this.state==="sprint")if(o){const g=n.runHeld&&l&&this.stamina>.5;let x=g?9.5:6.4;this.world.isWaterAt(this.pos.x,this.pos.z)&&(x*=.74),g?(this.stamina=Math.max(0,this.stamina-13*t),this.regenDelay=.55,this.state="sprint"):this.state="run",this.pos.x+=s*x*t,this.pos.z+=i*x*t,h=x,n.lockOn?this.facingYaw=Mn(this.facingYaw,n.aimYaw,11,t):this.facingYaw=Mn(this.facingYaw,Math.atan2(s,i),14,t)}else this.state="idle",n.lockOn&&l&&(this.facingYaw=Mn(this.facingYaw,n.aimYaw,9,t));else if(this.state==="attack"||this.state==="heavy"){const g=this.attackDef,x=this.stateTime/g.duration;if(this.stateTime<g.duration*.34&&this.attackLungeLeft>0){const _=g.lunge*3.125/g.duration*t;this.pos.x+=Math.sin(this.facingYaw)*_,this.pos.z+=Math.cos(this.facingYaw)*_,this.attackLungeLeft=Math.max(0,this.attackLungeLeft-_)}else if(o&&(this.state==="attack"&&x>.6||this.state==="heavy"&&x>.82)){const f=this.state==="attack"?2.35:1.5;this.pos.x+=s*f*t,this.pos.z+=i*f*t,h=f}}else if(this.state==="charge")l&&(this.facingYaw=Mn(this.facingYaw,n.lockOn?n.aimYaw:o?Math.atan2(s,i):n.aimYaw,12,t));else if(this.state==="roll"){const g=ee(this.stateTime/.48),x=9.4*Math.pow(1-g,.55)+1;this.pos.x+=this.rollDir.x*x*t,this.pos.z+=this.rollDir.y*x*t}else this.state==="heal"&&(o&&(this.pos.x+=s*2.5*t,this.pos.z+=i*2.5*t,h=2.5),l&&(this.facingYaw=Mn(this.facingYaw,(n.lockOn,n.aimYaw),6,t)));if(Math.abs(this.knockX)+Math.abs(this.knockZ)>.01){this.pos.x+=this.knockX*t,this.pos.z+=this.knockZ*t;const g=Math.exp(-7*t);this.knockX*=g,this.knockZ*=g}this.world.resolveCollisions(this.pos,.48),this.world.clampToWorld(this.pos),this.pos.y=cn(this.pos.y,this.world.getHeight(this.pos.x,this.pos.z),22,t);const p=this.world.getHeight(this.pos.x,this.pos.z);Math.abs(this.pos.y-p)>2.2&&(this.pos.y=p),this.regenDelay<=0&&this.state!=="sprint"&&this.state!=="charge"&&this.state!=="roll"&&this.state!=="dead"&&(this.stamina=Math.min(this.maxStamina,this.stamina+21*t));const d=Math.hypot(this.pos.x-c,this.pos.z-u);if(d>.001&&(this.state==="run"||this.state==="sprint")){this.stepAcc+=d;const g=this.state==="sprint"?2.65:2.15;this.stepAcc>g&&(this.stepAcc-=g,this.callbacks.onFootstep(this.world.isWaterAt(this.pos.x,this.pos.z),this.state==="sprint")),this.runPhase+=t*(this.state==="sprint"?16.6:11.4),this.lastSpeed=h}else this.state==="idle"&&(this.lastSpeed=0);this.speedSmooth=cn(this.speedSmooth,h,8,t),this.root.position.copy(this.pos),this.root.rotation.y=this.facingYaw,this.updateRig(t,e,o&&l,h)}lastSpeed=0;speedSmooth=0;updateRig(t,e,n,s){const i={...ds},r=this.state==="run"||this.state==="sprint",o=this.state;if(o==="attack"||o==="heavy"){const g=this.attackDef,x=ee(this.stateTime/g.duration);for(const m of Object.keys(ds))i[m]=Qg(g.keys,x,m)}else if(o==="charge"){const g=this.heavyPower;i.ty=.66+.14*g,i.tp=-.1-.14*g,i.tr=-.04+(g>.85?Math.sin(e*32)*.008:0),i.arx=-2.36-.16*g,i.arz=.46,i.wx=.43+.18*g,i.wz=.1,i.alx=-1.05-.15*g,i.alz=.12,i.ll=-.28,i.lr=.3,i.by=-.08-.05*g,i.hx=-.06-.05*g,i.hy=-.14}else if(o==="roll")i.tp=.42,i.ll=-1.1,i.lr=.8,i.arx=-1.1,i.arz=.3,i.alx=-.8,i.alz=-.25,i.wx=-.65,i.wz=.05,i.by=-.05;else if(o==="heal"){const g=Math.sin(ee(this.stateTime/.78)*Math.PI);i.alx=-2.2,i.alz=-.58*g-.05,i.arx=-.35,i.arz=.08,i.wx=-1.18,i.wz=.1,i.hx=-.22*g,i.tp=-.05*g,i.by=.01}else if(o==="victory")i.arx=-2.95,i.arz=.12,i.wx=.15,i.wz=0,i.alx=-2.68,i.alz=-.32,i.ty=-.12,i.tp=-.08,i.hx=-.22,i.ll=-.12,i.lr=.12;else if(o==="dead")i.tp=.06,i.ll=.25,i.lr=-.3,i.alx=-1,i.alz=-.6,i.arx=-.9,i.arz=.45,i.wx=-.5,i.wz=.4,i.by=0;else{const g=o==="sprint"?1.02:r?.8:0,x=Math.sin(this.runPhase),m=Math.cos(this.runPhase);i.ll=x*g,i.lr=-x*g,i.llz=o==="idle"?-.03:-.015,i.lrz=o==="idle"?.03:.015,i.alx=.06-x*g*.52,i.alz=-.08-g*.05,i.arx=-.45+x*g*.14,i.arz=.12+g*.03,i.wx=-1.12+x*.035,i.wz=.12+x*g*.05,i.tp=(o==="sprint"?.2:r?.105:0)+Math.sin(e*1.55)*(r?.012:.016),i.ty=-x*g*.065,i.tr=x*g*.022,i.by=r?Math.abs(m)*.065*g:Math.sin(e*1.7)*.014,i.hx=.02+Math.sin(e*1.1)*.012,i.hy=Math.sin(e*.37)*.05*(1-g*.6),i.alz+=Math.sin(e*1.4)*.012*(1-g),i.arz+=Math.sin(e*1.3+.7)*.01*(1-g)}if(this.flinch=Math.max(0,this.flinch-t*5.8),this.flinch>0){const g=this.flinch;i.tp-=g*.2,i.tr+=Math.sin(e*46)*g*.045,i.hx-=g*.2,i.by-=g*.04,i.alx-=g*.25,i.arx-=g*.12}const l=o==="attack"||o==="heavy"?28:o==="roll"?22:15;for(const g of Object.keys(ds))this.cur[g]=cn(this.cur[g],i[g],l,t);if(this.torso.rotation.order="YXZ",this.torso.rotation.set(this.cur.tp,this.cur.ty,this.cur.tr),this.armR.rotation.x=this.cur.arx,this.armR.rotation.z=this.cur.arz,this.armL.rotation.x=this.cur.alx,this.armL.rotation.z=this.cur.alz,this.weaponG.rotation.x=this.cur.wx,this.weaponG.rotation.z=this.cur.wz,this.legL.rotation.x=this.cur.ll,this.legR.rotation.x=this.cur.lr,this.legL.rotation.z=this.cur.llz,this.legR.rotation.z=this.cur.lrz,this.headG.rotation.x=this.cur.hx,this.headG.rotation.y=this.cur.hy,this.modelG.position.y=-1.12+this.cur.by,o==="roll"){const g=ee(this.stateTime/.48);this.rollG.rotation.x=lu(g)*Tt,this.rollG.position.y=1.12+Math.sin(g*Math.PI)*.24}else o==="dead"?(this.rollG.rotation.x=cn(this.rollG.rotation.x,-1.38,5.5,t),this.rollG.position.y=cn(this.rollG.position.y,.72,5.5,t)):(this.rollG.rotation.x!==0&&(this.rollG.rotation.x=0),this.rollG.position.y=1.12);const c=ie(this.speedSmooth/9.5,0,1),u=o==="charge"?-.12:0,h=.15+c*.58+u+Math.sin(e*2.1)*.055+(o==="attack"||o==="heavy"?-.1:0),p=.1+c*.2+Math.sin(e*2.6+.8)*.07,d=.08+c*.22+Math.sin(e*3+1.6)*.09;this.capeSegs[0].rotation.x=cn(this.capeSegs[0].rotation.x,h,7,t),this.capeSegs[1].rotation.x=cn(this.capeSegs[1].rotation.x,p,7,t),this.capeSegs[2].rotation.x=cn(this.capeSegs[2].rotation.x,d,7,t);for(let g=0;g<this.scarfTails.length;g++){const x=this.scarfTails[g];x.rotation.x=cn(x.rotation.x,.28+c*.55+Math.sin(e*3.2+g*1.7)*.1,7,t),x.rotation.z=([.12,-.06,-.16][g]??0)+Math.sin(e*2.4+g*1.25)*.07+c*(g===0?.04:-.03)}this.updateWeaponGlow(t,e),this.updateWeaponTrail(e)}updateWeaponGlow(t,e){this.glowRelease=Math.max(0,this.glowRelease-t*3.8);const n=this.state==="charge"?this.heavyPower:0,s=ee(Math.max(n,this.glowRelease));this.trailColor.copy(this.coolColor).lerp(this.warmColor,Ge(.2,.85,s)),this.edgeMat.emissive.copy(this.trailColor),this.gemMat.emissive.copy(this.trailColor);const i=Math.sin(e*2.3)*.06;this.edgeMat.color.setRGB(kt(.84,1,s),kt(.97,.8,s),kt(.93,.46,s)),this.gemMat.color.setRGB(kt(.56,1,s),kt(.98,.91,s),kt(.9,.62,s)),this.edgeMat.emissiveIntensity=.55+i+n*1.05+this.glowRelease*1.55,this.gemMat.emissiveIntensity=1.5+n*1.45+this.glowRelease*1.9}updateWeaponTrail(t){const e=this.state,n=e==="heavy"||this.attackHeavy?.23:.155;if(e==="attack"||e==="heavy"){const s=this.attackDef,i=this.stateTime/s.duration,r=this.attackHeavy?.15:.14,o=this.attackHeavy?.76:.75;i>r&&i<o&&(this.root.updateMatrixWorld(!0),this.trailTip.set(.25,3.55,0),this.weaponG.localToWorld(this.trailTip),this.trailBase.set(.21,.82,0),this.weaponG.localToWorld(this.trailBase),this.attackHeavy?this.trailColor.copy(this.warmColor).lerp(this.coolColor,1-ee(this.heavyPower)):this.trailColor.copy(this.coolColor).lerp(this.lightTrailColor,.55),this.trail.push(this.trailTip,this.trailBase,t))}else e!=="dead"&&this.trailColor.copy(this.coolColor);this.trail.update(t,n,this.trailColor,e==="heavy"?1.05:.82)}}const x1=new Rn(1,1,1);class _1{root=new Qt;pos=new E;home;bodyG=new Qt;aimPoint=new E;rig=new Qt;neckG=new Qt;headG=new Qt;jawG=new Qt;tailBaseG=new Qt;tailSegs=[];hornL=new Qt;hornR=new Qt;legs=[];eyeMat;moltenMat;maneMat;hornMat;hornTipMat;ivoryMat;flashMats=[];flashState=!1;coreLight;rng=new en("emberhorn-beast-666");world;effects;audio;callbacks;maxHp=1400;hp=1400;hornMax=200;hornHp=200;phase=1;state="dormant";facingYaw=.65;engaged=!1;attackKind=null;introTime=0;deadTime=0;hornBroken=!1;hitFlash=0;hitRecoil=0;attack=null;hazards=[];deathReported=!1;enrageTime=0;staggerTimer=0;decisionTimer=.6;chargeCd=0;breathCd=0;leavingTimer=0;walkPhase=0;speed=0;anim={bodyY:0,pitch:0,roll:0,neckX:.08,headX:0,jaw:.06,frontLift:0,legAmp:0,lowerBend:0};tailSweep=0;roamAngle=0;constructor(t,e,n,s,i){this.world=e,this.effects=n,this.audio=s,this.callbacks=i,this.home=e.bossSpawn.clone(),this.root.name="emberhorn",this.root.add(this.bodyG),t.add(this.root),this.buildModel(),this.resetHunt()}buildModel(){const t=new re({color:2369070,roughness:.62,metalness:.28}),e=new re({color:5131605,roughness:.58,metalness:.42}),n=new re({color:1185052,roughness:.34,metalness:.4}),s=new re({color:1579810,roughness:.7,metalness:.2});this.flashMats=[t,e,n,s],this.moltenMat=new re({color:2756874,emissive:16730898,emissiveIntensity:2.9,roughness:.42,metalness:.08}),this.eyeMat=new re({color:3808264,emissive:16754235,emissiveIntensity:4.6,roughness:.25,metalness:.1}),this.maneMat=new re({color:3675152,emissive:4919300,emissiveIntensity:.7,roughness:.82}),this.hornMat=new re({color:10259058,roughness:.62,metalness:.14}),this.hornTipMat=new re({color:13482904,roughness:.55,metalness:.08}),this.ivoryMat=new re({color:14274488,roughness:.52,metalness:.04});const i=this.moltenMat;this.eyeMat;const r=this.hornTipMat,o=(d,g,x,m,f,_,v,M,T=0,A=0,R=0)=>{const C=new oe(x1,g);return C.scale.set(x,m,f),C.position.set(_,v,M),C.rotation.set(T,A,R),C.castShadow=!0,C.receiveShadow=!0,d.add(C),C},l=this.bodyG;o(l,t,3.35,2.8,4.7,0,3.55,0),o(l,t,4.15,2.6,2.45,0,3.85,1.5),o(l,t,3.75,2.62,2.5,0,3.25,-1.95),o(l,s,2.6,1.1,3.9,0,2.28,-.15),o(l,n,2.65,2.45,1.2,0,3.38,2.55),o(l,e,3.25,.42,1.4,0,5,1.35),o(l,e,2.75,.4,1.25,0,4.95,-.05),o(l,e,2.9,.42,1.35,0,4.82,-1.55),o(l,e,2.5,.36,.9,0,4.42,2.35,-.25,0,0);for(const d of[-1,1])o(l,e,.78,2.45,2.65,d*1.95,4.15,1.5,0,0,d*.08),o(l,e,.56,1.3,2.2,d*2.18,4.45,1.5,0,0,d*.14),o(l,n,.7,1.9,2,d*1.72,3,-2.15),o(l,e,.3,2.2,1.5,d*2,3.65,1.45,0,0,d*.12),o(l,n,.72,2.1,.95,d*1.82,3.85,-.25),o(l,n,.66,1.55,.74,d*2.3,5.52,1.65,-.25,0,d*.5),o(l,n,.44,1.25,.5,d*2.62,6.08,1.45,-.42,0,d*.35),o(l,i,.18,.62,.2,d*2.78,6.65,1.35,-.42,0,d*.35),o(l,i,.09,1.7,.2,d*1.7,3.65,.85),o(l,i,.09,1.25,.17,d*1.7,3.2,-.35,0,0,d*.22),o(l,i,.09,1.1,.17,d*1.92,3.35,-1.35,0,0,-d*.22),o(l,i,.1,1.55,.18,d*1.35,4.4,-2.1),o(l,i,.1,1.2,.18,d*1.35,4.5,.45,.15,0,0),o(l,e,.3,1.1,.8,d*1.86,4.6,.05,.2,0,d*.1),o(l,e,.3,.85,.7,d*1.78,4.25,-1.1,-.2,0,d*.1);o(l,i,.55,1.4,.12,0,3.32,3.14),o(l,i,.22,.95,.12,-.52,3.18,3.14),o(l,i,.22,.95,.12,.52,3.18,3.14),o(l,e,.24,.95,.17,0,3.42,3.2),o(l,n,1.95,.46,.3,0,4.58,3.02),o(l,n,2.2,.42,.3,0,2.1,2.98);for(let d=0;d<6;d++){const g=2.2-d*.95,x=.95+Math.sin(d/5*Math.PI)*.7;o(l,t,.48,x,.75,0,5.35+x*.3,g,.22,0,d%2?.12:-.1),o(l,i,.2,x*.32,.22,0,5.63+x*.64,g+.08,.22,0,0)}this.coreLight=new Qo(16734754,48,26,2),this.coreLight.position.set(0,3.9,3.2),l.add(this.coreLight),this.neckG.position.set(0,4.05,2.3),l.add(this.neckG),o(this.neckG,t,2.35,2.05,1.95,0,.55,.58),o(this.neckG,e,2.62,.34,1.95,0,1.22,.82),o(this.neckG,n,1.65,.42,1.6,0,1.4,.54);const c=[[-1.12,1.05,.35,.58,1.65,.75,.12,0,-.35],[1.12,1.05,.35,.58,1.65,.75,.12,0,.35],[-.86,1.55,.35,.55,2.05,.72,-.08,0,-.22],[.86,1.55,.35,.55,2.05,.72,-.08,0,.22],[-.48,1.86,.32,.6,1.9,.8,.16,0,-.12],[.48,1.86,.32,.6,1.9,.8,.16,0,.12],[0,2.05,.3,.66,1.72,.9,.2,0,0],[-.78,1.2,-.45,.5,1.6,.85,.6,0,-.4],[.78,1.2,-.45,.5,1.6,.85,.6,0,.4],[0,1.55,-.62,.62,1.75,.9,.75,0,0],[-1.5,.65,.2,.45,1.35,.78,.2,0,-.68],[1.5,.65,.2,.45,1.35,.78,.2,0,.68]];for(let d=0;d<c.length;d++){const[g,x,m,f,_,v,M,T,A]=c[d];o(this.neckG,this.maneMat,f,_,v,g,x,m,M,T,A),o(this.neckG,d%2===0?this.moltenMat:this.eyeMat,f*.3,_*.5,v*.28,g+(g>0?.04:g<0?-.04:0),x+_*.42,m,M,T,A)}this.headG.position.set(0,.93,1.55),this.neckG.add(this.headG),o(this.headG,t,2.35,1.78,2.2,0,.14,.55),o(this.headG,e,2.52,.46,1.82,0,.8,.62,.06,0,0),o(this.headG,n,1.76,.98,1.65,0,-.12,1.95),o(this.headG,e,1.52,.44,.55,0,.22,2.62),o(this.headG,n,1.86,.3,1.25,0,-.4,2.46),o(this.headG,s,.34,.2,.25,-.38,.2,2.88),o(this.headG,s,.34,.2,.25,.38,.2,2.88);for(const d of[-1,1])o(this.headG,e,.66,.32,1.05,d*.72,.72,1.33,-.1,0,d*.16),o(this.headG,s,.24,.4,.5,d*1.08,.42,1.3,0,d*.1,0),o(this.headG,this.eyeMat,.2,.23,.28,d*1.12,.44,1.48,0,d*.08,d*.08),o(this.headG,this.eyeMat,.13,.13,.35,d*.86,.48,1.72,0,d*.35,0),o(this.headG,e,.4,.72,1.5,d*1.18,-.02,.45,0,0,d*.08),o(this.headG,this.ivoryMat,.22,.52,.24,d*.72,-.55,2.6,.1,0,0),o(this.headG,this.ivoryMat,.17,.38,.2,d*.42,-.5,2.78,.12,0,0);for(const d of[-1,1])o(this.headG,t,.42,.86,.58,d*1.34,.05,.65,.15,0,d*.55),o(this.headG,r,.2,.55,.28,d*1.6,.36,.45,.1,0,d*.8);this.jawG.position.set(0,-.5,1.05),this.headG.add(this.jawG),o(this.jawG,t,1.62,.44,2,0,-.24,.84),o(this.jawG,n,1.4,.3,1.35,0,-.48,1),o(this.jawG,e,1.34,.24,.42,0,-.15,1.83);for(const d of[-1,1])o(this.jawG,this.ivoryMat,.19,.46,.2,d*.56,.16,1.6,-.08,0,0),o(this.jawG,this.ivoryMat,.15,.34,.18,d*.3,.14,1.82,-.1,0,0),o(this.jawG,t,.26,.56,.65,d*.62,-.4,.95,.1,0,d*.18);o(this.jawG,i,.55,.1,1.1,0,.05,.75);const u=(d,g)=>{const x=[[.1,.38,-.02,.62,1.12,.66,-.1,0,-.42,this.hornMat],[.5,1.05,-.2,.5,1.18,.54,-.24,0,-.62,this.hornMat],[.82,1.83,-.05,.4,.98,.43,.3,0,-.2,this.hornMat],[.82,2.44,.35,.3,.8,.32,.65,0,.32,this.hornTipMat],[.63,2.9,.78,.2,.62,.22,.85,0,.5,this.hornTipMat]];for(const[m,f,_,v,M,T,A,R,C,w]of x)o(d,w,v,M,T,g*m,f,_,A,R,g*C),o(d,this.obsidianOrPlate(),v*1.03,.11,T*1.03,g*m,f-M*.3,_,A,R,g*C);d.position.set(g*.78,.95,.35),this.headG.add(d)};u(this.hornL,-1),u(this.hornR,1),this.tailBaseG.position.set(0,3.9,-2.55),l.add(this.tailBaseG);let h=this.tailBaseG;for(let d=0;d<5;d++){const g=new Qt;g.position.set(0,d===0?0:.03,d===0?-.35:-1.12),h.add(g);const x=1.12-d*.14,m=1.06-d*.11;o(g,d%2===0?t:e,x,m,1.35,0,0,-.58),o(g,t,x*.86,m*.5,1.1,0,-m*.5,-.6),o(g,e,.4,.62+d*.1,.82,0,m*.62,-.52,.18,0,d%2?.12:-.12),d===3&&o(g,i,x*.62,m*.28,.32,0,.04,-1.15),d===4&&(o(g,n,.62,.58,1,0,-.02,-.95),o(g,i,.43,.43,.9,0,.02,-1.16,0,0,Math.PI/4),o(g,this.eyeMat,.25,.25,.28,0,.06,-1.68,0,0,Math.PI/4)),this.tailSegs.push(g),h=g}const p=[[-1.55,3.28,2,!0,0,-1],[1.55,3.28,2,!0,Math.PI,1],[-1.45,3.02,-2.2,!1,Math.PI,-1],[1.45,3.02,-2.2,!1,0,1]];for(const[d,g,x,m,f,_]of p){const v=new Qt;v.position.set(d,g,x),l.add(v),o(v,t,1.08,1.74,1.28,0,-.84,0),o(v,e,.4,1.4,1.62,_*.58,-.3,.1,0,0,_*.05),o(v,e,.9,.42,.32,0,-.1,.58,-.2,0,0),o(v,i,.12,1,.16,_*.76,-.78,.12);const M=new Qt;M.position.set(0,-1.64,.05),v.add(M),o(M,t,.8,1.36,.95,0,-.63,0),o(M,e,.86,.95,.34,0,-.55,.38),o(M,e,.34,1.05,.82,_*.46,-.45,.02),o(M,i,.12,.8,.14,_*.56,-.65,-.12);const T=new Qt;T.position.set(0,-1.35,.12),M.add(T),o(T,n,1.2,.58,1.5,0,0,.28),o(T,e,1.26,.34,.46,0,.12,.9);for(let A=-1;A<=1;A++)o(T,this.ivoryMat,.27,.29,.58,A*.4,-.12,1.13,.28,0,0);o(T,i,.5,.09,.25,0,.22,.7),this.legs.push({g:v,lower:M,paw:T,offset:f,front:m,side:_})}}obsidianOrPlate(){return this.flashMats[1]}resetHunt(){this.clearAttack(),this.clearHazards(),this.hp=this.maxHp,this.hornHp=this.hornMax,this.hornBroken=!1,this.phase=1,this.state="dormant",this.engaged=!1,this.deathReported=!1,this.deadTime=0,this.introTime=0,this.enrageTime=0,this.staggerTimer=0,this.decisionTimer=.55,this.chargeCd=1.5,this.breathCd=2.2,this.leavingTimer=0,this.facingYaw=.68,this.walkPhase=0,this.speed=0,this.hitFlash=0,this.hitRecoil=0,this.hornL.visible=!0,this.hornR.visible=!0,this.root.visible=!0,this.pos.set(this.home.x,this.world.getHeight(this.home.x,this.home.z),this.home.z),this.root.position.copy(this.pos),this.root.rotation.y=this.facingYaw,this.bodyG.rotation.set(0,0,0),this.bodyG.position.set(0,0,0),this.anim={bodyY:0,pitch:0,roll:0,neckX:.08,headX:0,jaw:.06,frontLift:0,legAmp:0,lowerBend:0},this.world.arenaHeat=0,this.updateAimPoint()}engage(t){this.state==="dormant"&&(this.engaged=!0,this.state="intro",this.introTime=0,this.facingYaw=Math.atan2(t.pos.x-this.pos.x,t.pos.z-this.pos.z),this.callbacks.onEngage(),this.audio.roar(!0),this.effects.spawnShockwave(new E(this.pos.x,this.pos.y,this.pos.z),21,"#ff8a43",.9,1),this.effects.dust(new E(this.pos.x,this.pos.y,this.pos.z),22,7,"#b69978"),this.effects.dustRing(new E(this.pos.x,this.pos.y,this.pos.z),6.4,28,"#b99c7e"),this.callbacks.onShake(.85))}disengage(){this.engaged&&(this.clearAttack(),this.clearHazards(),this.engaged=!1,this.state="return",this.leavingTimer=0,this.callbacks.onDisengage())}clearAttack(){this.attack?.indicator&&this.attack.indicator.remove(),this.attack=null,this.attackKind=null,this.tailSweep=0}clearHazards(){for(const t of this.hazards)t.indicator?.remove();this.hazards=[]}canBeHit(){return this.state==="chase"||this.state==="attack"||this.state==="stagger"}takeDamage(t,e,n){if(!this.canBeHit())return null;this.root.updateMatrixWorld(!0);const s=this.root.worldToLocal(e.clone()),i=s.z>1.85?"head":s.z<-2.9?"tail":"body";let o=t*(i==="head"?1.28:i==="tail"?.82:1)*this.rng.range(.94,1.06);const l=this.rng.chance(n.charged?.35:n.heavy?.18:.1);l&&(o*=1.55),o=Math.max(1,Math.round(o)),this.hp=Math.max(0,this.hp-o),this.hitFlash=.09,this.hitRecoil=Math.max(this.hitRecoil,n.heavy?.8:.38);let c=!1;if(i==="head"&&this.hornHp>0){const p=t*(n.charged?1:n.heavy?.55:.32)+(n.charged?24:0);this.hornHp=Math.max(0,this.hornHp-p),this.hornHp<=0&&(c=!0,this.breakHorns())}const u=this.hp<=0,h={damage:o,zone:i,crit:l,killed:u,hornBroken:c,hitPoint:e.clone(),heavy:n.heavy};return u?this.die():c?this.startStagger():this.checkPhaseThreshold(),this.callbacks.onBossHit(h),h}breakHorns(){this.hornBroken=!0,this.hornL.visible=!1,this.hornR.visible=!1;const t=new E(this.pos.x,this.pos.y+6.6,this.pos.z);this.effects.burst(t,{count:34,colors:["#d8c7a3","#a99276","#ffb055","#ff6a1a"],speed:[3,11],up:4,size:[.16,.5],life:[.5,1.1],gravity:9,grow:.35,spread:1.4}),this.callbacks.onHornBreak()}startStagger(){this.clearAttack(),this.clearHazards(),this.state="stagger",this.staggerTimer=1.55,this.callbacks.onStagger(),this.callbacks.onShake(.4)}checkPhaseThreshold(){return this.state==="dead"?!1:this.phase===1&&this.hp<=this.maxHp*.6||this.phase===2&&this.hp<=this.maxHp*.25?(this.startEnrage(this.phase+1),!0):!1}startEnrage(t){this.clearAttack(),this.clearHazards(),this.phase=t,this.state="enrage",this.enrageTime=0,this.audio.roar(!0),this.callbacks.onPhase(t),this.callbacks.onShake(1),this.effects.spawnShockwave(new E(this.pos.x,this.pos.y,this.pos.z),t===3?24:18,t===3?"#ff4b1d":"#ff7e36",.95,1),this.effects.burst(new E(this.pos.x,this.pos.y+4,this.pos.z),{count:46,colors:["#ff6a1d","#ffc16a","#ff9a3d"],speed:[4,13],up:5,size:[.15,.45],life:[.5,1.2],gravity:5}),this.effects.dustRing(new E(this.pos.x,this.pos.y,this.pos.z),5,26,"#bd9c7c"),this.effects.streaks(new E(this.pos.x,this.pos.y+1.2,this.pos.z),new E(0,1,0),18,{colors:["#ffbb66","#ff7b32","#fff0d0"],speed:[5,14],life:[.32,.75],spread:.85,stretch:.045,gravity:5}),this.decisionTimer=.35}die(){this.clearAttack(),this.clearHazards(),this.state="dead",this.deadTime=0,this.deathReported=!1,this.engaged=!1,this.audio.roar(!0),this.callbacks.onDeathStart(),this.callbacks.onShake(1),this.effects.spawnShockwave(new E(this.pos.x,this.pos.y,this.pos.z),18,"#ff6b2a",1,1.2),this.effects.burst(new E(this.pos.x,this.pos.y+4.2,this.pos.z),{count:70,colors:["#ff6b2a","#ffc56b","#ff8a3d"],speed:[3,12],up:5,size:[.16,.5],life:[.7,1.8],gravity:2.6,spread:2.2}),this.effects.dustRing(new E(this.pos.x,this.pos.y,this.pos.z),7,34,"#c3aa87"),this.effects.streaks(new E(this.pos.x,this.pos.y+1.5,this.pos.z),new E(0,1,0),30,{colors:["#ffd28b","#ff8a3c","#fff2d7"],speed:[6,17],life:[.4,.95],spread:.9,stretch:.05,gravity:6})}update(t,e,n){if(t<=0)return;this.hitFlash=Math.max(0,this.hitFlash-t),this.chargeCd=Math.max(0,this.chargeCd-t),this.breathCd=Math.max(0,this.breathCd-t);const s=n.state!=="dead"&&n.state!=="victory";let i=0;switch(this.state){case"dormant":{const o=Math.hypot(n.pos.x-this.world.arena.x,n.pos.z-this.world.arena.z);s&&o<28&&this.engage(n),this.animIdle(e);break}case"intro":{this.introTime+=t,this.facingYaw=Mn(this.facingYaw,Math.atan2(n.pos.x-this.pos.x,n.pos.z-this.pos.z),4,t),this.introTime>=2.15&&(this.state="chase",this.decisionTimer=.45),this.introTime>.55&&this.introTime<1.75&&Math.sin(e*32)>.96&&this.effects.dust(new E(this.pos.x+Math.sin(this.facingYaw)*3.4,this.pos.y,this.pos.z+Math.cos(this.facingYaw)*3.4),2,2.5,"#ccb392");break}case"chase":{s?(i=this.updateChase(t,e,n),this.leavingTimer=Math.hypot(n.pos.x-this.world.arena.x,n.pos.z-this.world.arena.z)>39?this.leavingTimer+t:0,this.leavingTimer>2.4&&this.disengage()):this.animIdle(e);break}case"attack":{i=this.updateAttack(t,e,n,s);break}case"stagger":{this.staggerTimer-=t,this.staggerTimer<=0&&(this.state="chase",this.decisionTimer=.42,this.checkPhaseThreshold());break}case"enrage":{this.enrageTime+=t,this.enrageTime>=1.75&&(this.state="chase",this.decisionTimer=.3);break}case"return":{const o=this.home.x-this.pos.x,l=this.home.z-this.pos.z,c=Math.hypot(o,l);c<1.3?(this.state="dormant",this.hp=this.maxHp,this.hornHp=this.hornMax,this.hornBroken=!1,this.phase=1,this.hornL.visible=!0,this.hornR.visible=!0,this.facingYaw=.68,this.world.arenaHeat=0):(this.pos.x+=o/c*5*t,this.pos.z+=l/c*5*t,this.facingYaw=Mn(this.facingYaw,Math.atan2(o,l),5,t),i=5,this.animForWalk(t,e,5)),this.pos.y=this.world.getHeight(this.pos.x,this.pos.z);break}case"dead":{this.deadTime+=t,this.deadTime<1.6&&Math.random()<t*34&&this.effects.burst(new E(this.pos.x+this.rng.range(-2.5,2.5),this.pos.y+2.6+this.rng.range(0,2.5),this.pos.z+this.rng.range(-2.5,3.5)),{count:3,colors:["#ff6a1e","#ffb654","#ff8a3a"],speed:[.8,3.5],up:3.2,size:[.18,.45],life:[.6,1.4],gravity:1.4,spread:.8}),this.deadTime>=2.45&&!this.deathReported&&(this.deathReported=!0,this.callbacks.onDeath());break}}this.updateHazards(t,e,n,s),this.pos.y=this.world.getHeight(this.pos.x,this.pos.z),this.root.position.copy(this.pos),this.root.rotation.y=this.facingYaw,this.updateAimPoint(),this.animate(t,e,i,n);const r=this.state==="dead"||this.state==="dormant"||this.state==="return"?0:this.phase===1?.25:this.phase===2?.65:1;this.world.arenaHeat=cn(this.world.arenaHeat,r,2.2,t)}updateAimPoint(){this.aimPoint.set(this.pos.x,this.pos.y+3.9,this.pos.z)}updateChase(t,e,n){const s=n.pos.x-this.pos.x,i=n.pos.z-this.pos.z,r=Math.hypot(s,i),o=Math.atan2(s,i),l=this.phase===3?1.18:this.phase===2?1.08:1;(this.phase===3?2.25:1.72)*t,this.facingYaw=Mn(this.facingYaw,o,this.phase===3?2.9:2.2,t);const c=Math.abs(Math.atan2(Math.sin(o-this.facingYaw),Math.cos(o-this.facingYaw)));let u=0;if(c<.75&&r>4.4){u=(r>10?4.3:2.9)*l,r<6&&(u*=.65);const h=Math.min(t*u,Math.max(0,r-4.2));this.pos.x+=s/r*h,this.pos.z+=i/r*h}if(this.clampToArena(17.6),this.pos.y=this.world.getHeight(this.pos.x,this.pos.z),this.animForWalk(t,e,u),this.decisionTimer-=t,this.decisionTimer<=0){const h=s*Math.sin(this.facingYaw)+i*Math.cos(this.facingYaw),p=this.chooseAttack(r,h);if(p)return this.startAttack(p,n),0;this.decisionTimer=.28}return u>1&&Math.sin(this.walkPhase)>.94&&Math.random()<t*16&&this.effects.dust(new E(this.pos.x+Math.sin(this.facingYaw)*1.4,this.pos.y,this.pos.z+Math.cos(this.facingYaw)*1.4),1,1.6,"#ab9478"),u}clampToArena(t){const e=this.pos.x-this.world.arena.x,n=this.pos.z-this.world.arena.z,s=Math.hypot(e,n);s>t&&(this.pos.x=this.world.arena.x+e/s*t,this.pos.z=this.world.arena.z+n/s*t)}chooseAttack(t,e){const n=this.rng.next();return t<6.8?e<-1.2?n<.68?"tail":"slam":n<.62?"slam":n<.82?"tail":"breath":t<10.2?n<.36?"slam":n<.63&&this.breathCd<=0?"breath":this.chargeCd<=0?"charge":this.breathCd<=0?"breath":"slam":t<16?this.chargeCd<=0&&n<(this.phase===3?.78:.64)?"charge":this.breathCd<=0?"breath":null:this.chargeCd<=0?"charge":null}chargeReach(t,e,n){const s=this.pos.x-this.world.arena.x,i=this.pos.z-this.world.arena.z,r=18.8,o=s*t+i*e,l=s*s+i*i-r*r,c=o*o-l;return c<=0?0:ie(-o+Math.sqrt(c)-.5,0,n)}startAttack(t,e){this.clearAttack();const n=e.pos.x-this.pos.x,s=e.pos.z-this.pos.z,i=Math.hypot(n,s)||.01,r=n/i,o=s/i;this.phase===3||this.phase;let l=this.pos.x+r*6,c=this.pos.z+o*6,u=this.facingYaw,h=0,p=0,d=0,g=1,x=.1,m=.7,f=0,_=this.pos.x,v=this.pos.z;if(t==="slam"){const A=this.phase===3?8.8:8.2;l=this.pos.x+r*Math.min(i,A),c=this.pos.z+o*Math.min(i,A);const R=l-this.world.arena.x,C=c-this.world.arena.z,w=Math.hypot(R,C);w>18.6&&(l=this.world.arena.x+R/w*18.6,c=this.world.arena.z+C/w*18.6),h=this.phase===3?5.15:4.65,g=this.phase===3?.82:.94,x=.1,m=.78}else if(t==="charge"){if(f=this.chargeReach(r,o,21),f<4.5){this.startAttack("slam",e);return}u=Math.atan2(r,o),_=this.pos.x+r*f,v=this.pos.z+o*f,p=f,d=.105,g=this.phase===3?.68:.83,x=.7,m=.95,this.chargeCd=this.phase===3?4.6:6}else t==="breath"?(u=Math.atan2(r,o),p=15,d=.37,g=.95,x=this.phase===3?2.1:1.85,m=.9,this.breathCd=this.phase===3?5.2:6.8):(h=6.25,g=.58,x=.3,m=.68);t==="slam"&&(this.facingYaw=Mn(this.facingYaw,Math.atan2(l-this.pos.x,c-this.pos.z),1e3,1));const M=g+x+m;let T=null;t==="slam"?T=this.effects.spawnTelegraph({shape:"circle",x:l,z:c,y:this.world.arena.y,radius:h,color:16738860}):t==="tail"?T=this.effects.spawnTelegraph({shape:"circle",x:this.pos.x,z:this.pos.z,y:this.world.arena.y,radius:h,color:16747066}):t==="charge"?T=this.effects.spawnTelegraph({shape:"cone",x:this.pos.x,z:this.pos.z,y:this.world.arena.y,yaw:u,length:p,halfAngle:d,color:16735016}):T=this.effects.spawnTelegraph({shape:"cone",x:this.pos.x,z:this.pos.z,y:this.world.arena.y,yaw:u,length:p,halfAngle:d,color:16737323}),this.attack={kind:t,t:0,windup:g,active:x,recovery:m,total:M,targetX:l,targetZ:c,yaw:u,radius:h,length:p,halfAngle:d,indicator:T,hitDone:!1,chargeHit:!1,chargeDist:f,endX:_,endZ:v,dustTimer:0,tickTimer:0,fireTimer:0,soundCue:!1,tailDir:this.rng.chance(.5)?1:-1,started:!1},this.attackKind=t,this.state="attack",this.decisionTimer=0}updateAttack(t,e,n,s){const i=this.attack;if(!i)return this.state="chase",0;i.t+=t;const r=this.phase===3?1.17:this.phase===2?1.09:1;let o=0;const l=n.pos.x,c=n.pos.z;if(i.kind==="slam"){if(i.t<i.windup){if(i.indicator?.setProgress(ee(i.t/i.windup)),i.t<i.windup*.62){const u=i.targetX-this.pos.x,h=i.targetZ-this.pos.z,p=Math.hypot(u,h);if(p>4.3){const d=Math.min(t*8.4,p-4.3);this.pos.x+=u/p*d,this.pos.z+=h/p*d,o=8.4,this.facingYaw=Mn(this.facingYaw,Math.atan2(u,h),8,t)}else this.facingYaw=Mn(this.facingYaw,Math.atan2(i.targetX-this.pos.x,i.targetZ-this.pos.z),7,t);this.pos.y=this.world.getHeight(this.pos.x,this.pos.z),this.clampToArena(17.6)}!i.soundCue&&i.t>.12&&(i.soundCue=!0,this.audio.roar(!1)),this.animForSlam(i,e)}else if(!i.hitDone){i.hitDone=!0,i.started=!0,i.indicator?.remove(),i.indicator=null;const u=new E(i.targetX,this.world.arena.y,i.targetZ);this.effects.spawnShockwave(u,i.radius+.6,"#ff8a3c",.55,1),this.effects.burst(new E(i.targetX,this.world.arena.y+.5,i.targetZ),{count:46,colors:["#ff7a2c","#ffb452","#d8b083","#8e7e66"],speed:[3,10],up:5,size:[.18,.5],life:[.45,1.15],gravity:8,spread:2.4}),this.effects.dust(u,20,i.radius*.85,"#c0a684"),this.effects.dustRing(u,i.radius*.95,26,"#bfa384"),this.effects.impactFlash(new E(i.targetX,this.world.arena.y+.45,i.targetZ),"#ffd18a",1.7),this.effects.streaks(new E(i.targetX,this.world.arena.y+.3,i.targetZ),new E(0,1,0),20,{colors:["#ffc16b","#ff8a36","#fff0d0"],speed:[5,13],life:[.28,.64],spread:.72,stretch:.04,gravity:8}),this.audio.slam(),this.callbacks.onShake(.95),s&&Math.hypot(l-i.targetX,c-i.targetZ)<i.radius+.15&&this.callbacks.onHitPlayer(27*r,i.targetX,i.targetZ,12),this.phase>=2&&this.spawnSlamHazards(i.targetX,i.targetZ,r)}i.hitDone&&i.t>=i.total&&this.finishAttack()}else if(i.kind==="tail")if(i.t<i.windup)i.indicator?.setProgress(ee(i.t/i.windup)),this.facingYaw=Mn(this.facingYaw,Math.atan2(l-this.pos.x,c-this.pos.z),3,t);else{if(!i.hitDone&&i.t>=i.windup){i.hitDone=!0,i.started=!0,i.indicator?.remove(),i.indicator=null;const h=new E(this.pos.x,this.world.arena.y,this.pos.z);this.effects.spawnShockwave(h,i.radius+.5,"#ff9a4e",.45,1.2),this.effects.dust(h,14,i.radius*.7,"#c2a585"),this.effects.dustRing(h,i.radius*.78,18,"#c1a583"),this.effects.streaks(h.clone().setY(h.y+.7),new E(Math.cos(this.facingYaw)*i.tailDir,.25,-Math.sin(this.facingYaw)*i.tailDir),10,{colors:["#ffb56a","#ff8a3d","#ead6b4"],speed:[4,10],life:[.22,.5],spread:.9,stretch:.035,gravity:5}),this.audio.swish(!0,!1),this.audio.slam(),this.callbacks.onShake(.55),s&&Math.hypot(l-this.pos.x,c-this.pos.z)<i.radius+.2&&this.callbacks.onHitPlayer(20*r,this.pos.x,this.pos.z,10)}const u=ee((i.t-i.windup)/i.active);this.tailSweep=-i.tailDir*Tt*lu(u),this.walkPhase+=t*3,i.t>=i.total&&(this.tailSweep=0,this.finishAttack())}else if(i.kind==="charge")if(i.t<i.windup)i.indicator?.setProgress(ee(i.t/i.windup)),!i.soundCue&&i.t>.1&&(i.soundCue=!0,this.audio.roar(!1));else if(i.t<i.windup+i.active){i.started||(i.started=!0,i.indicator?.remove(),i.indicator=null,this.audio.roar(!1),this.callbacks.onShake(.25),this.effects.dustRing(new E(this.pos.x,this.pos.y,this.pos.z),2.5,16,"#bda588"));const u=i.chargeDist/i.active,h=Math.sin(i.yaw),p=Math.cos(i.yaw),d=Math.hypot(i.endX-this.pos.x,i.endZ-this.pos.z),g=Math.min(u*t,d);this.pos.x+=h*g,this.pos.z+=p*g,o=u,this.facingYaw=i.yaw,i.dustTimer-=t,i.dustTimer<=0&&(i.dustTimer=.045,this.effects.dust(new E(this.pos.x-h*2,this.pos.y,this.pos.z-p*2),2,1.8,"#b69e80"),this.effects.burst(new E(this.pos.x+h*2,this.pos.y+.5,this.pos.z+p*2),{count:2,colors:["#ff8a34","#ffc168"],speed:[1,4],up:2,size:[.08,.22],life:[.25,.5],gravity:4,spread:.7}),this.rng.chance(.7)&&this.effects.streaks(new E(this.pos.x-h*2.1,this.pos.y+.8,this.pos.z-p*2.1),new E(-h,.25,-p),2,{colors:["#ffb267","#ff8435","#ffe2bb"],speed:[3,8],life:[.18,.38],spread:.5,stretch:.032,gravity:3.5})),s&&!i.chargeHit&&Math.hypot(l-this.pos.x,c-this.pos.z)<3.35&&(i.chargeHit=!0,this.callbacks.onHitPlayer(31*r,this.pos.x-h,this.pos.z-p,14),this.effects.spawnShockwave(new E(l,this.pos.y,c),3.2,"#ff9f56",.35,.5)),this.pos.y=this.world.getHeight(this.pos.x,this.pos.z),this.walkPhase+=t*17}else i.t>=i.total&&this.finishAttack();else if(i.kind==="breath")if(i.t<i.windup){if(i.indicator?.setProgress(ee(i.t/i.windup)),i.fireTimer-=t,i.fireTimer<=0){i.fireTimer=.07;const u=this.mouthPoint();this.effects.burst(u,{count:2,colors:["#ff7a2c","#ffb654"],speed:[.3,1.4],up:1.2,size:[.08,.22],life:[.25,.55],gravity:-.6,spread:.35})}!i.soundCue&&i.t>.08&&(i.soundCue=!0,this.audio.roar(!1))}else if(i.t<i.windup+i.active){if(i.started||(i.started=!0,i.tickTimer=.12,i.fireTimer=0,this.audio.fire(),this.callbacks.onShake(.35)),i.indicator?.setProgress(1),i.fireTimer-=t,i.fireTimer<=0){i.fireTimer=.035;const u=this.mouthPoint(),h=Math.sin(i.yaw),p=Math.cos(i.yaw),d=new E(h,0,p);this.effects.fireBurst(u,d,.33,4),this.rng.chance(.45)&&this.effects.streaks(u,d,2,{colors:["#ffd18a","#ff8a3d","#fff2d5"],speed:[8,17],life:[.2,.42],spread:.24,stretch:.034,gravity:-.6,drag:.45}),this.rng.chance(.14)&&this.effects.smoke(u,"#544743",1.25)}if(i.tickTimer-=t,i.tickTimer<=0&&(i.tickTimer=.48,this.effects.spawnShockwave(new E(this.pos.x+Math.sin(i.yaw)*5,this.world.arena.y,this.pos.z+Math.cos(i.yaw)*5),4.5,"#ff6e28",.3,1.4),s)){const u=l-this.pos.x,h=c-this.pos.z,p=Math.hypot(u,h),d=Math.abs(Math.atan2(Math.sin(Math.atan2(u,h)-i.yaw),Math.cos(Math.atan2(u,h)-i.yaw)));p<i.length+2&&d<i.halfAngle+.04&&this.callbacks.onHitPlayer(11*r,this.pos.x,this.pos.z,5)}}else i.indicator&&(i.indicator.remove(),i.indicator=null),i.t>=i.total&&this.finishAttack();return this.attack&&(this.pos.y=this.world.getHeight(this.pos.x,this.pos.z)),o}mouthPoint(){const t=Math.sin(this.facingYaw),e=Math.cos(this.facingYaw);return new E(this.pos.x+t*5.3,this.pos.y+5.9,this.pos.z+e*5.3)}spawnSlamHazards(t,e,n){const s=this.phase===3?5:4,i=this.phase===3?5.1:4.4,r=this.rng.range(0,Tt);for(let o=0;o<s;o++){const l=r+o/s*Tt,c=t+Math.cos(l)*i,u=e+Math.sin(l)*i,h=c-this.world.arena.x,p=u-this.world.arena.z,d=Math.hypot(h,p),g=d>18.8?this.world.arena.x+h/d*18.8:c,x=d>18.8?this.world.arena.z+p/d*18.8:u,m=this.phase===3?2.75:2.35,f=.55+o*.08,_=this.effects.spawnTelegraph({shape:"circle",x:g,z:x,y:this.world.arena.y,radius:m,color:16733480});this.hazards.push({x:g,z:x,radius:m,delay:f,timer:0,exploded:!1,indicator:_,delayDone:!1})}}updateHazards(t,e,n,s){if(this.hazards.length===0)return;const i=this.phase===3?1.17:this.phase===2?1.09:1;for(let r=this.hazards.length-1;r>=0;r--){const o=this.hazards[r];if(o.timer+=t,o.exploded)o.timer>=o.delay+.45&&this.hazards.splice(r,1);else if(o.indicator?.setProgress(ee(o.timer/o.delay)),o.timer>=o.delay){o.exploded=!0,o.indicator?.remove(),o.indicator=null;const l=new E(o.x,this.world.arena.y,o.z);this.effects.spawnShockwave(l,o.radius+.45,"#ff5a25",.42,.7),this.effects.burst(new E(o.x,this.world.arena.y+.4,o.z),{count:26,colors:["#ff5d1e","#ffb24d","#ff8c35"],speed:[2.5,8],up:4.5,size:[.16,.45],life:[.4,.9],gravity:5.5,spread:1.8}),this.audio.slam(),this.callbacks.onShake(.35),s&&Math.hypot(n.pos.x-o.x,n.pos.z-o.z)<o.radius+.1&&this.callbacks.onHitPlayer(15*i,o.x,o.z,8)}}}finishAttack(){this.clearAttack(),this.tailBaseG.rotation.y=0,this.state="chase",this.decisionTimer=Math.max(.3,this.rng.range(.62,1.18)-(this.phase-1)*.13)}pushPlayer(t){if(this.state==="dead"||t.state==="dead"||!this.root.visible)return;const e=t.pos.x-this.pos.x,n=t.pos.z-this.pos.z,s=Math.hypot(e,n),i=2.9;if(s<i&&s>1e-4){const r=i-s;t.pos.x+=e/s*r,t.pos.z+=n/s*r}}animIdle(t){this.anim.legAmp=.01,this.anim.bodyY=Math.sin(t*1.15)*.055,this.anim.pitch=Math.sin(t*.75)*.018+.015,this.anim.roll=0,this.anim.neckX=.08+Math.sin(t*.85)*.025,this.anim.headX=Math.sin(t*.6)*.03,this.anim.jaw=.06+Math.max(0,Math.sin(t*.8))*.04,this.anim.frontLift=0,this.anim.lowerBend=0}animForWalk(t,e,n){this.walkPhase+=t*(1.05+n*.55),this.anim.legAmp=ie(n*.115,0,.62),this.anim.bodyY=Math.abs(Math.sin(this.walkPhase*2))*.1*ie(n/4,0,1),this.anim.pitch=.035+ie(n*.004,0,.05),this.anim.roll=Math.sin(this.walkPhase)*.025,this.anim.neckX=.11+Math.sin(e*1.2)*.02,this.anim.headX=-.04,this.anim.jaw=.08+Math.max(0,Math.sin(e*1.3))*.04,this.anim.frontLift=0,this.anim.lowerBend=.12}animForSlam(t,e){const n=ee(t.t/t.windup),s=Ge(0,.34,n)*(1-Ge(.84,1,n));if(!t.hitDone)this.anim.pitch=-.34*s,this.anim.bodyY=.25*s,this.anim.frontLift=-.55*s,this.anim.neckX=-.1*s+.1,this.anim.headX=-.18*s,this.anim.jaw=.08+.36*s+Math.max(0,Math.sin(e*20))*.04*s,this.anim.legAmp=.02,this.anim.lowerBend=.2*s,this.anim.roll=0;else{const i=ee((t.t-t.windup)/(t.recovery+.1));this.anim.pitch=kt(.17,.04,ms(i)),this.anim.bodyY=kt(-.08,0,ms(i)),this.anim.frontLift=0,this.anim.jaw=.16*(1-i)+.06,this.anim.lowerBend=.25*(1-i),this.anim.neckX=.2,this.anim.headX=-.06}}animate(t,e,n,s){const i=this.state,r=this.attack;if(this.anim.legAmp,i==="dormant"||i==="return")i==="dormant"&&this.animIdle(e);else if(i==="intro"){const m=ee(this.introTime/2.15),f=Ge(.08,.25,m)*(1-Ge(.82,1,m));this.anim.pitch=-.11*f+.015,this.anim.bodyY=.07*f,this.anim.neckX=.08-.48*f,this.anim.headX=-.16*f,this.anim.jaw=.06+(.58+Math.sin(e*26)*.07)*f,this.anim.frontLift=-.18*f,this.anim.legAmp=.01,this.anim.roll=Math.sin(e*23)*.006*f,this.anim.lowerBend=.12*f}else if(i==="enrage"){const m=ee(this.enrageTime/1.75),f=Ge(.05,.25,m)*(1-Ge(.82,1,m));this.anim.pitch=-.14*f,this.anim.bodyY=.11*f,this.anim.neckX=.08-.45*f,this.anim.headX=-.2*f,this.anim.jaw=.06+(.62+Math.sin(e*29)*.08)*f,this.anim.frontLift=-.15*f,this.anim.roll=Math.sin(e*34)*.014*f,this.anim.legAmp=.02,this.anim.lowerBend=.15}else if(i==="stagger"){const m=1-ee(this.staggerTimer/1.55),f=Math.sin(e*22)*.025*(1-m);this.anim.pitch=.16,this.anim.bodyY=-.14,this.anim.roll=.1*Math.sin(m*Math.PI)+f,this.anim.neckX=.34,this.anim.headX=.2,this.anim.jaw=.28+Math.sin(e*8)*.06,this.anim.legAmp=.01,this.anim.lowerBend=.35*Math.sin(m*Math.PI),this.anim.frontLift=0}else if(i==="dead"){const m=ee(this.deadTime/1.9);this.anim.pitch=.24*m,this.anim.bodyY=-1.15*m,this.anim.roll=.92*m,this.anim.neckX=.42*m+.08,this.anim.headX=.28*m,this.anim.jaw=.06+.3*m,this.anim.frontLift=.1*m,this.anim.legAmp=.01,this.anim.lowerBend=.45*m}else if(i==="attack"&&r){if(r.kind==="slam")this.animForSlam(r,e);else if(r.kind==="charge"){const m=ee(r.t/r.windup);if(r.t<r.windup)this.anim.pitch=.17*m,this.anim.bodyY=-.14*m,this.anim.roll=0,this.anim.neckX=.28*m+.08,this.anim.headX=.05,this.anim.jaw=.08+.15*m,this.anim.legAmp=.05,this.anim.lowerBend=.46*m,this.anim.frontLift=.05,this.walkPhase+=t*3;else if(r.t<r.windup+r.active)this.anim.pitch=.15,this.anim.bodyY=Math.abs(Math.sin(this.walkPhase*2))*.12,this.anim.neckX=.32,this.anim.headX=.08,this.anim.jaw=.2+.12*Math.sin(e*15),this.anim.legAmp=.92,this.anim.lowerBend=.25,this.anim.frontLift=0,this.anim.roll=Math.sin(this.walkPhase)*.035;else{const f=ee((r.t-r.windup-r.active)/r.recovery);this.anim.pitch=kt(.12,.035,ms(f)),this.anim.bodyY=kt(-.08,0,f),this.anim.neckX=.16,this.anim.headX=-.04,this.anim.jaw=.1,this.anim.legAmp=kt(.4,.05,f),this.anim.lowerBend=kt(.3,.1,f),this.anim.roll=0,this.anim.frontLift=0}}else if(r.kind==="breath"){const m=ee(r.t/r.windup);if(r.t<r.windup)this.anim.pitch=-.08*m,this.anim.bodyY=.06*m,this.anim.roll=Math.sin(e*22)*.008*m,this.anim.neckX=.08-.36*m,this.anim.headX=-.12*m,this.anim.jaw=.06+.28*m+Math.sin(e*25)*.03*m,this.anim.legAmp=.02,this.anim.lowerBend=.15*m,this.anim.frontLift=-.06*m;else if(r.t<r.windup+r.active)this.anim.pitch=-.05,this.anim.bodyY=.03,this.anim.roll=Math.sin(e*17)*.012,this.anim.neckX=-.22+Math.sin(e*6)*.045,this.anim.headX=-.06+Math.sin(e*7.3)*.03,this.anim.jaw=.54+Math.sin(e*18)*.07,this.anim.legAmp=.03,this.anim.lowerBend=.2,this.anim.frontLift=-.05;else{const f=ee((r.t-r.windup-r.active)/r.recovery);this.anim.pitch=kt(-.04,.035,f),this.anim.bodyY=kt(.03,0,f),this.anim.roll=0,this.anim.neckX=kt(-.16,.1,f),this.anim.headX=0,this.anim.jaw=kt(.45,.07,f),this.anim.legAmp=.04,this.anim.lowerBend=.12,this.anim.frontLift=0}}else if(r.kind==="tail"){const m=ee(r.t/r.windup);if(r.t<r.windup)this.anim.pitch=kt(.04,-.045,m*m),this.anim.roll=.055*m,this.anim.bodyY=.035*m,this.anim.neckX=.16,this.anim.headX=-.02,this.anim.jaw=.14+Math.sin(e*14)*.04,this.anim.legAmp=.02,this.anim.lowerBend=.2,this.anim.frontLift=.02;else{const f=ee((r.t-r.windup)/r.active);this.anim.pitch=.015,this.anim.roll=.09*Math.sin(f*Math.PI),this.anim.bodyY=.02,this.anim.neckX=.14,this.anim.headX=0,this.anim.jaw=.18,this.anim.legAmp=.02,this.anim.lowerBend=.22,this.anim.frontLift=0}}}const o=1-Math.exp(-11*t);if(this.bodyG.position.y=kt(this.bodyG.position.y,this.anim.bodyY,o),this.bodyG.rotation.x=kt(this.bodyG.rotation.x,this.anim.pitch,o),this.bodyG.rotation.z=kt(this.bodyG.rotation.z,this.anim.roll,o),this.hitRecoil=Math.max(0,this.hitRecoil-t*4.8),this.hitRecoil>0){const m=this.hitRecoil*this.hitRecoil;this.bodyG.position.z=-m*.48,this.bodyG.rotation.x-=this.hitRecoil*.055,this.bodyG.position.x=Math.sin(e*72)*this.hitRecoil*.06}else this.bodyG.position.z!==0&&(this.bodyG.position.z=0,this.bodyG.position.x=0);this.neckG.rotation.x=kt(this.neckG.rotation.x,this.anim.neckX,1-Math.exp(-9*t)),this.neckG.rotation.z=kt(this.neckG.rotation.z,-this.anim.roll*.35,1-Math.exp(-8*t)),this.headG.rotation.x=kt(this.headG.rotation.x,this.anim.headX,1-Math.exp(-9*t));const l=s.pos.x-this.pos.x,c=s.pos.z-this.pos.z,u=Math.atan2(l*Math.cos(this.facingYaw)-c*Math.sin(this.facingYaw),l*Math.sin(this.facingYaw)+c*Math.cos(this.facingYaw)),h=i==="dormant"||i==="return"||i==="dead"?0:ie(u,-.38,.38);this.headG.rotation.y=kt(this.headG.rotation.y,h,1-Math.exp(-4*t)),this.jawG.rotation.x=kt(this.jawG.rotation.x,this.anim.jaw,1-Math.exp(-12*t));for(const m of this.legs){const f=Math.sin(this.walkPhase+m.offset),_=Math.cos(this.walkPhase+m.offset),v=m.front?this.anim.frontLift:0,M=f*this.anim.legAmp+v,T=Math.max(0,_)*this.anim.legAmp*.55+this.anim.lowerBend+(m.front?-v*.3:0);m.g.rotation.x=kt(m.g.rotation.x,M,1-Math.exp(-11*t)),m.lower.rotation.x=kt(m.lower.rotation.x,T,1-Math.exp(-11*t)),m.paw.rotation.x=kt(m.paw.rotation.x,-T*.25,1-Math.exp(-10*t))}const p=i==="attack"&&this.attack?.kind==="tail"?this.tailSweep:0;i==="attack"&&this.attack?.kind==="tail"?this.tailBaseG.rotation.y=p:this.tailBaseG.rotation.y=kt(this.tailBaseG.rotation.y,Math.sin(e*1.5)*.12,1-Math.exp(-4*t));for(let m=0;m<this.tailSegs.length;m++){const f=Math.sin(e*2-m*.85)*(.08+m*.028)*(i==="attack"&&this.attack?.kind==="tail"?.25:1);this.tailSegs[m].rotation.y=kt(this.tailSegs[m].rotation.y,f,1-Math.exp(-5*t)),this.tailSegs[m].rotation.x=kt(this.tailSegs[m].rotation.x,Math.sin(e*1.3-m*.7)*.04,1-Math.exp(-4*t))}const d=i==="dead"?1-ee(this.deadTime/2):1,g=(this.phase-1)*.7,x=i==="enrage"?1.5:0;if(this.moltenMat.emissiveIntensity=(2.6+g*1.1+x+Math.sin(e*5.2)*.28)*d,this.eyeMat.emissiveIntensity=((this.phase===1?4.4:this.phase===2?5.2:6.2)+Math.sin(e*3.4)*.35)*d,this.coreLight.intensity=(this.phase===1?46:this.phase===2?72:108)*(.86+Math.sin(e*7.1)*.1+(i==="enrage"?.4:0))*d,this.hitFlash>0){const m=this.hitFlash/.09;for(const f of this.flashMats)f.emissive.setRGB(1,.22,.07),f.emissiveIntensity=m*.055;this.flashState=!0}else if(this.flashState){for(const m of this.flashMats)m.emissive.setRGB(0,0,0),m.emissiveIntensity=0;this.flashState=!1}}}class v1{ctx=null;master;sfxBus;musicBus;exploreBus;battleBus;padGain;padFilter;windGain;delay;noiseBuffer;scene="silent";nextPluck=0;nextDrum=0;nextWild=0;nextHeartbeat=0;drumIndex=0;pluckIndex=0;musicVolume=.7;sfxVolume=.8;muted=!1;ready=!1;scale=[293.66,349.23,392,440,523.25,587.33];melody=[0,2,1,3,-1,2,4,3,1,0,-1,2,5,3,2,1];async init(){if(this.ready){this.ctx?.state==="suspended"&&await this.ctx.resume().catch(()=>{});return}try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e;const n=e.createGain();n.gain.value=.82;const s=e.createDynamicsCompressor();s.threshold.value=-16,s.knee.value=22,s.ratio.value=4,s.attack.value=.006,s.release.value=.24,n.connect(s),s.connect(e.destination),this.master=n,this.sfxBus=e.createGain(),this.sfxBus.gain.value=this.sfxVolume,this.sfxBus.connect(n),this.musicBus=e.createGain(),this.musicBus.gain.value=this.musicVolume,this.musicBus.connect(n);const i=e.createConvolver(),r=Math.floor(e.sampleRate*3.2),o=e.createBuffer(2,r,e.sampleRate);for(let y=0;y<2;y++){const P=o.getChannelData(y);for(let I=0;I<r;I++)P[I]=(Math.random()*2-1)*Math.pow(1-I/r,2.7)}i.buffer=o;const l=e.createGain();l.gain.value=.3,i.connect(l),l.connect(n),this.reverb=i;const c=Math.floor(e.sampleRate*2),u=e.createBuffer(1,c,e.sampleRate),h=u.getChannelData(0);let p=0;for(let y=0;y<c;y++){const P=Math.random()*2-1;p=(p+.02*P)/1.02,h[y]=P*.75+p*2.4}this.noiseBuffer=u;const d=e.createBufferSource();d.buffer=u,d.loop=!0;const g=e.createBiquadFilter();g.type="lowpass",g.frequency.value=460,g.Q.value=.5;const x=e.createGain();x.gain.value=.055,d.connect(g),g.connect(x),x.connect(n);const m=e.createOscillator();m.frequency.value=.08;const f=e.createGain();f.gain.value=180,m.connect(f),f.connect(g.frequency),d.start(),m.start(),this.windGain=x;const _=e.createBiquadFilter();_.type="lowpass",_.frequency.value=520,_.Q.value=.7;const v=e.createGain();v.gain.value=.052,_.connect(v),v.connect(this.musicBus),v.connect(i),this.padGain=v,this.padFilter=_;const M=[[73.42,"sawtooth",.22,1],[110,"triangle",.24,2],[146.83,"sine",.18,3],[220,"triangle",.11,4]];for(const[y,P,I,z]of M){const G=e.createOscillator();G.type=P,G.frequency.value=y,G.detune.value=(z-2.5)*3.2;const W=e.createGain();W.gain.value=I,G.connect(W),W.connect(_),G.start();const Z=e.createOscillator();Z.frequency.value=.035+z*.011;const J=e.createGain();J.gain.value=I*.35,Z.connect(J),J.connect(W.gain),Z.start()}const T=e.createGain();T.gain.value=1,T.connect(this.musicBus),this.exploreBus=T;const A=e.createDelay(1.2);A.delayTime.value=.43;const R=e.createGain();R.gain.value=.28;const C=e.createGain();C.gain.value=.34,A.connect(R),R.connect(A),A.connect(C),C.connect(T),C.connect(i),this.delay=A;const w=e.createGain();w.gain.value=0,w.connect(this.musicBus),this.battleBus=w,this.ready=!0,e.state==="suspended"&&await e.resume().catch(()=>{})}catch{this.ready=!1}}setVolumes(t,e){this.musicVolume=ee(t),this.sfxVolume=ee(e),this.ready&&(this.musicBus.gain.setTargetAtTime(this.muted?0:this.musicVolume,this.ctx.currentTime,.06),this.sfxBus.gain.setTargetAtTime(this.muted?0:this.sfxVolume,this.ctx.currentTime,.06))}setMuted(t){this.muted=t,this.setVolumes(this.musicVolume,this.sfxVolume)}isMuted(){return this.muted}setScene(t){if(this.scene=t,!this.ready)return;const e=this.ctx.currentTime,n=t==="battle",s=t==="paused"||t==="defeat";this.battleBus.gain.setTargetAtTime(n?1:0,e,n?.25:1.2),this.exploreBus.gain.setTargetAtTime(n?.35:s?.25:1,e,.8),this.padGain.gain.setTargetAtTime(s?.022:t==="title"?.07:.052,e,.7),this.windGain.gain.setTargetAtTime(s?.025:.055,e,.8)}getScene(){return this.scene}update(t){if(!this.ready)return;const n=this.ctx.currentTime;this.nextPluck===0&&(this.nextPluck=n+.6,this.nextDrum=n+.3,this.nextWild=n+4,this.nextHeartbeat=n+2);const s=this.scene;if((s==="title"||s==="explore")&&n>=this.nextPluck){const i=this.melody[this.pluckIndex%this.melody.length];if(this.pluckIndex++,i>=0){const r=this.scale[i];s==="title"?(this.bell(r*2,.038,1.6,n,this.exploreBus,!0),Math.random()<.45&&this.bell(r*3,.015,1.2,n+.22,this.exploreBus,!0)):this.pluckNote(r,.06,n,this.exploreBus)}this.nextPluck=n+(s==="title"?1.65:2.05)+Math.random()*.7}if(s==="battle"&&n>=this.nextDrum){const i=this.drumIndex++%16,r=i===0||i===6||i===10;this.drum(r?1:i%4===0?.7:.42,r?79:96,n,r?.3:.16),(i===6||i===14)&&this.drum(.34,136,n+.16,.12),i===0&&this.lowPulse(n,.12),this.nextDrum=n+.38}(s==="explore"||s==="title"||s==="battle")&&n>=this.nextWild&&(this.bird(n),this.nextWild=n+(s==="battle"?9:5)+Math.random()*6)}env(t,e,n,s,i,r=0){t.gain.cancelScheduledValues(e),t.gain.setValueAtTime(1e-4,e),t.gain.linearRampToValueAtTime(n,e+s),t.gain.exponentialRampToValueAtTime(Math.max(1e-4,r||1e-4),e+s+i)}noise(t,e,n,s,i,r=.8,o=0){if(!this.ready)return;const l=this.ctx,c=l.currentTime+o,u=l.createBufferSource();u.buffer=this.noiseBuffer,u.loop=t>1.8;const h=l.createBiquadFilter();h.type=n,h.Q.value=r,h.frequency.setValueAtTime(s,c),h.frequency.exponentialRampToValueAtTime(Math.max(20,i),c+t);const p=l.createGain();this.env(p,c,e,Math.min(.03,t*.15),t),u.connect(h),h.connect(p),p.connect(this.sfxBus),u.start(c),u.stop(c+t+.08)}tone(t,e,n,s,i="sine",r=0,o,l=.01){if(!this.ready)return;const c=this.ctx,u=c.currentTime+r,h=c.createOscillator();h.type=i,h.frequency.setValueAtTime(Math.max(1,t),u),h.frequency.exponentialRampToValueAtTime(Math.max(1,e),u+n);const p=c.createGain();this.env(p,u,s,l,n),h.connect(p),p.connect(o||this.sfxBus),h.start(u),h.stop(u+n+l+.08)}pluckNote(t,e,n,s){const i=this.ctx,r=i.createGain();r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(e,n+.025),r.gain.exponentialRampToValueAtTime(1e-4,n+1.8);const o=i.createOscillator();o.type="triangle",o.frequency.value=t;const l=i.createOscillator();l.type="sine",l.frequency.value=t*2.003;const c=i.createGain();c.gain.value=.2,o.connect(r),l.connect(c),c.connect(r),r.connect(s),r.connect(this.delay),o.start(n),l.start(n),o.stop(n+1.9),l.stop(n+1.9)}bell(t,e,n,s,i,r=!1){const o=this.ctx,l=o.createGain();l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(e,s+.035),l.gain.exponentialRampToValueAtTime(1e-4,s+n);for(const[u,h,p]of[[1,1,"sine"],[2.01,.32,"sine"],[3.98,.1,"triangle"]]){const d=o.createOscillator();d.type=p,d.frequency.value=t*u;const g=o.createGain();g.gain.value=h,d.connect(g),g.connect(l),d.start(s),d.stop(s+n+.05)}l.connect(i);const c=this.reverb;if(r&&c)l.connect(c);else if(c){const u=o.createGain();u.gain.value=.35,l.connect(u),u.connect(c)}}drum(t,e,n,s){const i=this.ctx,r=i.createOscillator();r.type="sine",r.frequency.setValueAtTime(e,n),r.frequency.exponentialRampToValueAtTime(38,n+.28);const o=i.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(s*t,n+.008),o.gain.exponentialRampToValueAtTime(1e-4,n+.4),r.connect(o),o.connect(this.battleBus),r.start(n),r.stop(n+.45);const l=i.createBufferSource();l.buffer=this.noiseBuffer;const c=i.createBiquadFilter();c.type="lowpass",c.frequency.value=950;const u=i.createGain();u.gain.setValueAtTime(s*.45,n),u.gain.exponentialRampToValueAtTime(1e-4,n+.14),l.connect(c),c.connect(u),u.connect(this.battleBus),l.start(n),l.stop(n+.18)}lowPulse(t,e){const n=this.ctx,s=n.createOscillator();s.type="sawtooth",s.frequency.value=36.71;const i=n.createBiquadFilter();i.type="lowpass",i.frequency.value=180;const r=n.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(e,t+.04),r.gain.exponentialRampToValueAtTime(1e-4,t+.95),s.connect(i),i.connect(r),r.connect(this.battleBus),s.start(t),s.stop(t+1)}bird(t){const e=this.ctx,n=2+Math.floor(Math.random()*3),s=1700+Math.random()*1300;for(let i=0;i<n;i++){const r=t+i*(.11+Math.random()*.05),o=e.createOscillator();o.type="sine";const l=s*(.85+Math.random()*.35);o.frequency.setValueAtTime(l,r),o.frequency.exponentialRampToValueAtTime(l*(1.25+Math.random()*.3),r+.07);const c=e.createGain();c.gain.setValueAtTime(1e-4,r),c.gain.linearRampToValueAtTime(.012,r+.015),c.gain.exponentialRampToValueAtTime(1e-4,r+.12),o.connect(c),c.connect(this.exploreBus),o.start(r),o.stop(r+.14)}}ui(){this.tone(420,620,.06,.035,"triangle")}uiLarge(){this.tone(220,330,.3,.07,"triangle"),setTimeout(()=>this.bell(440,.06,.8,this.ctx.currentTime,this.sfxBus),90)}step(t=!1,e=!1){this.ready&&(t?this.noise(.16,.05,"bandpass",900,1600,.8):this.noise(.075,e?.06:.04,"lowpass",300,110,.7))}swish(t=!1,e=!1){const n=t?.38:.2;this.noise(n,t?.2:.11,"bandpass",340,e?2300:1300,1.1),this.tone(e?720:520,e?180:260,n*.9,.025,"sawtooth")}hit(t=!1,e=!1,n=!1){const s=t?78:112;this.tone(s,36,t?.26:.15,t?.26:.14,"sine"),this.noise(t?.22:.12,t?.18:.1,"bandpass",n?2400:1700,500,.9),this.tone(e?380:290,210,.1,.035,"triangle"),n&&this.tone(940,520,.22,.04,"triangle")}slam(){this.tone(72,25,.6,.38,"sine"),this.noise(.55,.3,"lowpass",900,80,.6),this.noise(.18,.08,"highpass",1200,2400,.5)}roar(t=!0){if(!this.ready)return;const e=this.ctx,n=e.currentTime,s=t?1.55:.7,i=e.createGain();i.gain.setValueAtTime(1e-4,n),i.gain.linearRampToValueAtTime(.26,n+.08),i.gain.setValueAtTime(.24,n+s*.6),i.gain.exponentialRampToValueAtTime(1e-4,n+s);const r=e.createBiquadFilter();r.type="lowpass",r.Q.value=1.2,r.frequency.setValueAtTime(220,n),r.frequency.exponentialRampToValueAtTime(680,n+.34),r.frequency.exponentialRampToValueAtTime(260,n+s);const o=e.createWaveShaper(),l=new Float32Array(512);for(let u=0;u<512;u++){const h=u/255-1;l[u]=Math.tanh(h*2.6)}o.curve=l;for(const[u,h,p,d]of[[48,102,.5,"sawtooth"],[62,134,.32,"sawtooth"],[36,58,.5,"sine"]]){const g=e.createOscillator();g.type=d,g.frequency.setValueAtTime(u,n),g.frequency.exponentialRampToValueAtTime(h,n+s*.28),g.frequency.exponentialRampToValueAtTime(u*.86,n+s);const x=e.createGain();x.gain.value=p,g.connect(x),x.connect(o),g.start(n),g.stop(n+s+.08)}o.connect(r),r.connect(i),i.connect(this.sfxBus);const c=this.reverb;c&&i.connect(c),this.noise(s,.14,"bandpass",520,190,.7),this.tone(30,26,s,.22,"sine")}fire(){this.noise(1.9,.24,"bandpass",700,300,.55),this.noise(1.5,.09,"highpass",2200,700,.5,.12),this.tone(110,56,1.4,.08,"sawtooth")}chargeTick(t){this.tone(440+t*220,660+t*260,.1,.045,"triangle")}hurt(){this.tone(160,62,.22,.22,"sine"),this.noise(.18,.12,"bandpass",1400,420,.7)}heal(){[523.25,659.25,783.99,1046.5].forEach((t,e)=>this.bell(t,.06,.8,(this.ctx?.currentTime??0)+e*.075,this.sfxBus))}pickup(){this.bell(880,.055,.7,this.ctx?.currentTime??0,this.sfxBus),setTimeout(()=>this.bell(1174.66,.045,.7,this.ctx?.currentTime??0,this.sfxBus),100)}notify(){this.ready&&(this.bell(587.33,.055,1.2,this.ctx.currentTime,this.sfxBus),this.bell(880,.035,1.1,this.ctx.currentTime+.15,this.sfxBus))}hornBreak(){this.noise(.3,.24,"highpass",2800,700,.8),this.tone(210,64,.36,.24,"square"),this.tone(90,34,.6,.26,"sine"),setTimeout(()=>this.notify(),240)}damagePlayer(){this.hurt()}defeat(){const t=this.ctx?.currentTime??0;[293.66,261.63,220,146.83].forEach((e,n)=>this.bell(e,.085,2.4,t+n*.28,this.sfxBus)),this.tone(80,32,1.6,.18,"sine",.4)}victory(){if(!this.ready)return;const t=this.ctx.currentTime;[293.66,369.99,440,587.33,739.99,880].forEach((e,n)=>{this.bell(e,.085,2.8,t+n*.14,this.sfxBus),this.bell(e*.5,.045,3.4,t+n*.14,this.sfxBus)}),this.tone(73.42,73.42,3.2,.12,"triangle",.07,void 0,.3)}whooshAir(){this.noise(.6,.1,"bandpass",280,1100,.5)}}class M1{keys=new Set;pressed=new Set;mouseDX=0;mouseDY=0;wheel=0;pointerLocked=!1;pointerSupported="requestPointerLock"in HTMLElement.prototype;lightClick=!1;heavyDown=!1;heavyUp=!1;heavyDownEdge=!1;active=!0;onPointerLockLost=null;hadLock=!1;canvas;touchLook=null;constructor(t){this.canvas=t,window.addEventListener("keydown",this.onKeyDown,{passive:!1}),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),document.addEventListener("visibilitychange",this.onBlur),document.addEventListener("pointerlockchange",this.onLockChange),document.addEventListener("pointerlockerror",()=>{this.pointerLocked=!1}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.addEventListener("mousedown",this.onMouseDown),window.addEventListener("mouseup",this.onMouseUp),window.addEventListener("mousemove",this.onMouseMove),t.addEventListener("wheel",this.onWheel,{passive:!1}),t.addEventListener("pointerdown",this.onTouchDown,{passive:!0}),window.addEventListener("pointermove",this.onTouchMove,{passive:!0}),window.addEventListener("pointerup",this.onTouchUp,{passive:!0})}onKeyDown=t=>{const e=t.target;e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA")||(this.active&&["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault(),this.active&&["KeyW","KeyA","KeyS","KeyD","KeyJ","KeyK","KeyE","KeyQ","KeyF","KeyR"].includes(t.code)&&t.preventDefault(),t.repeat||this.pressed.add(t.code),this.keys.add(t.code))};onKeyUp=t=>this.keys.delete(t.code);onBlur=()=>{this.keys.clear(),this.heavyDown=!1};onLockChange=()=>{const t=document.pointerLockElement===this.canvas,e=this.pointerLocked;this.pointerLocked=t,t&&(this.hadLock=!0),e&&!t&&this.hadLock&&(this.hadLock=!1,this.onPointerLockLost?.()),t||(this.mouseDX=this.mouseDY=0)};onMouseDown=t=>{this.active&&this.pointerLocked&&(t.button===0&&(this.lightClick=!0),t.button===2&&(this.heavyDown||(this.heavyDownEdge=!0),this.heavyDown=!0))};onMouseUp=t=>{t.button===2&&this.heavyDown&&(this.heavyDown=!1,this.heavyUp=!0)};onMouseMove=t=>{document.pointerLockElement===this.canvas&&(this.mouseDX+=t.movementX||0,this.mouseDY+=t.movementY||0)};onWheel=t=>{this.active&&(t.preventDefault(),this.wheel+=Math.sign(t.deltaY))};onTouchDown=t=>{t.pointerType!=="touch"||!this.active||t.clientX<window.innerWidth*.42||this.touchLook===null&&(this.touchLook={id:t.pointerId,x:t.clientX,y:t.clientY})};onTouchMove=t=>{!this.touchLook||t.pointerId!==this.touchLook.id||(this.mouseDX+=(t.clientX-this.touchLook.x)*1.6,this.mouseDY+=(t.clientY-this.touchLook.y)*1.6,this.touchLook.x=t.clientX,this.touchLook.y=t.clientY)};onTouchUp=t=>{this.touchLook&&t.pointerId===this.touchLook.id&&(this.touchLook=null)};requestLock(){if(document.pointerLockElement!==this.canvas)try{const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}exitLock(){document.pointerLockElement===this.canvas&&document.exitPointerLock?.()}down(t){return this.keys.has(t)}wasPressed(t){return this.pressed.has(t)}consume(t){return this.pressed.has(t)?(this.pressed.delete(t),!0):!1}consumeLight(){const t=this.lightClick;return this.lightClick=!1,t}consumeHeavyDown(){return this.heavyDownEdge?(this.heavyDownEdge=!1,!0):!1}consumeHeavyUp(){const t=this.heavyUp;return this.heavyUp=!1,t}clearMouse(){this.mouseDX=0,this.mouseDY=0,this.wheel=0,this.lightClick=!1,this.heavyUp=!1,this.heavyDownEdge=!1}endFrame(){this.pressed.clear(),this.mouseDX=0,this.mouseDY=0,this.wheel=0,this.lightClick=!1,this.heavyUp=!1}reset(){this.keys.clear(),this.pressed.clear(),this.heavyDown=!1,this.heavyDownEdge=!1,this.heavyUp=!1,this.lightClick=!1,this.clearMouse()}setVirtual(t,e,n=!1){e?(this.keys.add(t),n&&this.pressed.add(t)):this.keys.delete(t)}triggerVirtual(t){this.pressed.add(t)}dispose(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onBlur)}}const gt=a=>document.getElementById(a);class y1{world;dmgLayer=gt("numbers-layer");hud=gt("hud");title=gt("title-screen");loading=gt("loading-screen");pause=gt("pause-screen");guide=gt("guide-screen");victory=gt("victory-screen");defeat=gt("defeat-screen");fade=gt("fade-overlay");hurt=gt("hurt-vignette");flashEl=gt("flash-overlay");toastStack=gt("toast-stack");areaBannerEl=gt("area-banner");bossBannerEl=gt("boss-banner");reticle=gt("lock-reticle");reticleDist=gt("reticle-dist");marker=gt("hunt-marker");markerDist=gt("hunt-marker-dist");markerLabel=document.querySelector("#hunt-marker .marker-label");cursorHint=gt("cursor-hint");chargeHud=gt("charge-hud");chargeFill=gt("charge-fill");chargeLabel=gt("charge-label");chargeHint=gt("charge-hint");bossHud=gt("boss-hud");bossFill=gt("boss-hp-fill");bossLag=gt("boss-hp-lag");bossHpText=gt("boss-hp-text");bossPhase=gt("boss-phase-label");bossWarning=gt("boss-warning");hornFill=gt("boss-horn-fill");hornState=gt("horn-state");hpFill=gt("hp-fill");hpLag=gt("hp-lag");hpText=gt("hp-text");staminaFill=gt("stamina-fill");potionCount=gt("potion-count");potionPips=Array.from(document.querySelectorAll(".potion-pip"));questStep=gt("quest-step");questDistance=gt("quest-distance");questTitle=gt("quest-title");areaName=gt("area-name");areaSub=gt("area-sub");huntTimer=gt("hunt-timer");compass=gt("compass");minimap=gt("minimap");compassCtx;minimapCtx;floats=[];numbersClock=0;audioBars=null;titleRecord=gt("title-record");recordBest=gt("record-best");recordKills=gt("record-kills");pauseObjective=gt("pause-objective");sensRange=gt("sens-range");musicRange=gt("music-range");sfxRange=gt("sfx-range");sensVal=gt("sens-val");musicVal=gt("music-val");sfxVal=gt("sfx-val");qualityButtons=Array.from(document.querySelectorAll(".quality-btn"));soundBtn=gt("btn-sound");soundLabel=gt("sound-label");lastBossPct=-1;lastCrit=!1;bannerTimer=0;bossBannerTimer=0;constructor(t){this.world=t,this.compassCtx=this.compass.getContext("2d"),this.minimapCtx=this.minimap.getContext("2d"),this.audioBars=document.querySelector(".sound-bars"),this.setQualityButtons("auto")}showLoading(t){this.loading.classList.toggle("hidden",!t)}setLoading(t,e){const n=Math.round(Math.max(0,Math.min(1,t))*100),s=gt("loading-fill");s.style.width=`${n}%`,gt("loading-percent").textContent=`${n}%`,e&&(gt("loading-label").textContent=e)}showTitle(t){this.title.classList.toggle("hidden",!t)}showPause(t){this.pause.classList.toggle("hidden",!t)}showGuide(t){this.guide.classList.toggle("hidden",!t)}showVictoryScreen(t){this.victory.classList.toggle("hidden",!t)}showDefeatScreen(t){this.defeat.classList.toggle("hidden",!t)}hideAllScreens(){this.showTitle(!1),this.showPause(!1),this.showGuide(!1),this.showVictoryScreen(!1),this.showDefeatScreen(!1)}setHudVisible(t){this.hud.classList.toggle("is-hidden",!t),this.hud.setAttribute("aria-hidden",t?"false":"true")}setFade(t){this.fade.classList.toggle("active",t)}clearTransient(){this.dmgLayer.replaceChildren(),this.floats=[],this.toastStack.replaceChildren(),this.areaBannerEl.classList.remove("show"),this.bossBannerEl.classList.remove("show"),this.setCharge(!1),this.setLockVisible(!1),this.setHuntMarker(!1)}setTitleRecord(t){t.bestTime!==null&&t.kills>0?(this.titleRecord.classList.remove("hidden"),this.recordBest.textContent=Gs(t.bestTime),this.recordKills.textContent=String(t.kills)):this.titleRecord.classList.add("hidden")}updatePlayerHud(t){const e=Math.max(0,Math.min(1,t.hp/t.maxHp)),n=Math.max(0,Math.min(1,t.stamina/t.maxStamina));this.hpFill.style.width=`${e*100}%`,this.hpLag.style.width=`${e*100}%`,this.hpText.textContent=String(Math.ceil(t.hp)),this.staminaFill.style.width=`${n*100}%`,this.potionCount.textContent=String(t.potions);for(let i=0;i<this.potionPips.length;i++)this.potionPips[i].classList.toggle("used",i>=t.potions);const s=e<=.3&&t.state!=="dead"&&t.state!=="victory";s!==this.lastCrit&&(this.lastCrit=s,this.hurt.classList.toggle("critical",s))}setHuntTimer(t){this.huntTimer.textContent=Gs(t)}updateQuest(t,e,n){this.questStep.textContent!==t&&(this.questStep.textContent=t),this.questDistance.textContent!==e&&(this.questDistance.textContent=e),n&&this.questTitle.textContent!==n&&(this.questTitle.textContent=n,this.pauseObjective.textContent=n)}updateArea(t,e){this.areaName.textContent=t,this.areaSub.textContent=e}updateBossHud(t){const e=t.engaged&&t.state!=="dead";if(document.body.classList.toggle("boss-active",e),this.bossHud.classList.toggle("is-hidden",!e),document.querySelectorAll(".boss-hud, .boss-hud *"),!e){this.lastBossPct=-1;return}const n=Math.max(0,t.hp/t.maxHp),s=Math.round(n*100);this.bossFill.style.width=`${n*100}%`,this.bossLag.style.width=`${n*100}%`,s!==this.lastBossPct&&(this.lastBossPct=s,this.bossHpText.textContent=String(s));const i=Math.max(0,t.hornHp/t.hornMax);this.hornFill.style.width=`${i*100}%`,this.hornState.textContent=t.hornBroken?"已崩裂":i<.45?"龟裂":"完好",this.hornState.classList.toggle("broken",t.hornBroken);let r="熔核初醒";t.phase===2&&(r="熔核觉醒"),t.phase===3&&(r="狂怒 · 熔核过载"),t.state==="stagger"&&(r="失衡"),t.state==="intro"&&(r="王庭之主"),this.bossPhase.textContent=r;const o={slam:"撼地重击",charge:"蓄力冲撞",breath:"烬火吐息",tail:"回旋尾扫"};let l="";t.state==="attack"&&t.attackKind?l=`▲ ${o[t.attackKind]}`:t.state==="enrage"?l="▲ 熔核过载":t.state==="stagger"?l="◆ 失衡 · 全力进攻":t.state==="intro"?l="◆ 苍岭霸主":t.phase===3&&(l="狂怒"),this.bossWarning.textContent!==l&&(this.bossWarning.textContent=l)}setCharge(t,e=0){if(this.chargeHud.classList.toggle("is-hidden",!t),this.chargeHud.setAttribute("aria-hidden",t?"false":"true"),!t)return;const n=Math.round(e*100);this.chargeFill.style.width=`${n}%`;const s=e>=.68;this.chargeHud.classList.toggle("is-max",s),this.chargeLabel.textContent=s?"破空斩 · 已就绪":"重斩蓄力",this.chargeHint.textContent=s?"松开 · 释放破空斩":"按住 K / 右键蓄力"}setLockVisible(t){this.reticle.classList.toggle("is-hidden",!t)}setReticle(t,e,n){this.reticle.style.transform=`translate3d(${t.toFixed(1)}px, ${e.toFixed(1)}px, 0)`,this.reticleDist.textContent=`锁定 · ${Math.round(n)} m`}setHuntMarker(t){this.marker.classList.toggle("is-hidden",!t)}setMarkerLabel(t){this.markerLabel.textContent!==t&&(this.markerLabel.textContent=t)}setMarker(t,e,n){this.marker.style.transform=`translate3d(${t.toFixed(1)}px, ${e.toFixed(1)}px, 0) translate(-50%, -50%)`,this.markerDist.textContent=`${Math.round(n)} m`}setCursorHint(t){this.cursorHint.classList.toggle("is-hidden",!t)}spawnNumber(t,e,n,s="",i={}){const r=document.createElement("div");r.className=`dmg ${n}`;const o=document.createElement("span");if(o.textContent=String(e),r.appendChild(o),s){const c=document.createElement("small");c.textContent=s,r.appendChild(c)}this.dmgLayer.appendChild(r);const l=i.life??(n==="info"?1.5:n==="heal"?1.25:.95);if(this.floats.push({el:r,x:t.x,y:t.y,z:t.z,age:0,life:l,drift:i.drift??Math.random()*36-18,phase:Math.random()*Tt}),this.floats.length>48){const c=this.floats.shift();c&&c.el.remove()}}floatText(t,e,n="info",s={}){this.spawnNumber(t,e,n,"",s)}updateNumbers(t,e,n,s){const i=S1;for(let r=this.floats.length-1;r>=0;r--){const o=this.floats[r];if(o.age+=t,o.age>=o.life){o.el.remove(),this.floats.splice(r,1);continue}if(i.set(o.x,o.y,o.z).project(e),i.z<-1||i.z>1){o.el.style.display="none";continue}o.el.style.display="";const c=(i.x*.5+.5)*n,u=(-i.y*.5+.5)*s,h=o.age/o.life,p=.55+.45*Math.min(1,o.age/.1)+Math.max(0,.13-o.age)*1.2,d=o.drift*Math.min(1,o.age/.35)+Math.sin(o.age*5+o.phase)*4,g=-66*h-6,x=h<.7?1:1-(h-.7)/.3;o.el.style.opacity=String(Math.max(0,x)),o.el.style.transform=`translate3d(${c.toFixed(1)}px, ${u.toFixed(1)}px, 0) translate(-50%, -50%) translate(${d.toFixed(1)}px, ${g.toFixed(1)}px) scale(${p.toFixed(3)})`}}hitVignette(){this.hurt.classList.add("hit"),window.setTimeout(()=>this.hurt.classList.remove("hit"),130)}flashScreen(){this.flashEl.classList.add("on"),window.setTimeout(()=>this.flashEl.classList.remove("on"),70)}toast(t,e="",n="gold",s=3200){for(;this.toastStack.children.length>=4;)this.toastStack.firstElementChild?.remove();const i=document.createElement("div");i.className=`toast ${n}`;const r=document.createElement("span");if(r.textContent=t,i.appendChild(r),e){const o=document.createElement("small");o.textContent=e,i.appendChild(o)}this.toastStack.appendChild(i),window.setTimeout(()=>{i.classList.add("out"),window.setTimeout(()=>i.remove(),360)},s)}areaBanner(t,e,n="NOW ENTERING"){const s=this.areaBannerEl;s.querySelector(".area-banner-kicker").textContent=n,s.querySelector(".area-banner-title").textContent=t,s.querySelector(".area-banner-sub").textContent=e,s.classList.remove("show"),s.offsetWidth,s.classList.add("show"),window.clearTimeout(this.bannerTimer),this.bannerTimer=window.setTimeout(()=>s.classList.remove("show"),3800)}bossBanner(t,e,n,s="default"){const i=this.bossBannerEl;i.querySelector(".boss-banner-kicker").textContent=t,i.querySelector(".boss-banner-title").textContent=e,i.querySelector(".boss-banner-sub").textContent=n,i.classList.toggle("ember",s==="ember"),i.classList.remove("show"),i.offsetWidth,i.classList.add("show"),window.clearTimeout(this.bossBannerTimer),this.bossBannerTimer=window.setTimeout(()=>i.classList.remove("show"),3100)}updateCompass(t,e,n){const s=this.compassCtx,i=this.compass.width,r=this.compass.height;s.clearRect(0,0,i,r);const o=i/2,l=-t,c=i/2/(Math.PI*.4),u=i/2-46,h=s.createLinearGradient(0,0,i,0);h.addColorStop(0,"rgba(240,225,200,0)"),h.addColorStop(.16,"rgba(240,225,200,0.75)"),h.addColorStop(.84,"rgba(240,225,200,0.75)"),h.addColorStop(1,"rgba(240,225,200,0)"),s.strokeStyle=h,s.fillStyle=h,s.lineWidth=2;const p=Math.floor((l-1.5)*180/Math.PI/5)*5,d=Math.ceil((l+1.5)*180/Math.PI/5)*5,g={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"};for(let x=p;x<=d;x+=5){const m=(x%360+360)%360,f=(x*Math.PI/180-l+Math.PI*3)%Tt-Math.PI,_=o+f*c;if(Math.abs(_-o)>u+6)continue;const v=1-Math.max(0,(Math.abs(_-o)-u*.72)/(u*.28));s.globalAlpha=Math.max(0,v);const M=m%45===0,T=m%15===0;if(s.lineWidth=M?2.4:T?1.6:1.2,s.beginPath(),s.moveTo(_,M?29:T?34:38),s.lineTo(_,M?42:41),s.stroke(),M){const A=g[m]||"";s.font=`${A.length===1?'700 26px "Cinzel", serif':'600 14px "Oxanium", sans-serif'}`,s.textAlign="center",s.textBaseline="middle",s.fillStyle=A==="N"?"#ffe2b0":"rgba(238,224,200,0.82)",s.fillText(A,_,A.length===1?17:20)}else T&&(s.font='500 11px "Oxanium", sans-serif',s.fillStyle="rgba(230,210,180,0.42)",s.textAlign="center",s.textBaseline="middle",s.fillText(String(m),_,16))}s.globalAlpha=1;for(const x of e){const m=x.x-n.x,f=x.z-n.z;let v=(Math.atan2(m,-f)-l+Math.PI*3)%Tt-Math.PI;const M=Math.max(-1.26,Math.min(1.26,v)),T=o+M*c,A=58;if(s.save(),s.translate(T,A),s.rotate(Math.PI/4),s.fillStyle=x.color,s.shadowColor=x.color,s.shadowBlur=14,s.fillRect(-7,-7,14,14),s.shadowBlur=0,s.strokeStyle="rgba(20,16,12,0.75)",s.lineWidth=2,s.strokeRect(-7,-7,14,14),s.restore(),Math.abs(v)>1.26){s.fillStyle=x.color,s.beginPath();const R=Math.sign(v);s.moveTo(T+R*14,A),s.lineTo(T+R*7,A-6),s.lineTo(T+R*7,A+6),s.closePath(),s.fill()}}s.fillStyle="#f5d79c",s.beginPath(),s.moveTo(o,3),s.lineTo(o-6,12),s.lineTo(o+6,12),s.closePath(),s.fill()}updateMinimap(t,e,n,s){const i=this.minimapCtx,r=this.minimap.width,o=r/2,l=x=>(x/ti*.5+.5)*r,c=x=>(x/ti*.5+.5)*r;i.clearRect(0,0,r,r),i.save(),i.beginPath(),i.arc(o,o,o-2,0,Tt),i.clip(),i.drawImage(this.world.minimapBase,0,0,r,r);const u=i.createRadialGradient(o,o,o*.48,o,o,o);u.addColorStop(0,"rgba(7,10,11,0)"),u.addColorStop(1,"rgba(4,8,9,0.72)"),i.fillStyle=u,i.fillRect(0,0,r,r);const h=l(t.pos.x),p=c(t.pos.z);i.save(),i.translate(h,p),i.rotate(-e);const d=i.createRadialGradient(0,0,0,0,0,115);d.addColorStop(0,"rgba(255,231,190,0.24)"),d.addColorStop(1,"rgba(255,231,190,0)"),i.fillStyle=d,i.beginPath(),i.moveTo(0,0),i.arc(0,0,115,-Math.PI/2-.62,-Math.PI/2+.62),i.closePath(),i.fill(),i.restore(),i.strokeStyle="rgba(250,218,158,0.38)",i.lineWidth=1.4,i.setLineDash([4,5]),i.beginPath();for(let x=0;x<this.world.path.length;x+=5){const m=this.world.path[x];x===0?i.moveTo(l(m.x),c(m.z)):i.lineTo(l(m.x),c(m.z))}i.stroke(),i.setLineDash([]),i.fillStyle="#e7c58e",i.fillRect(l(this.world.camp.x)-4,c(this.world.camp.z)-4,8,8),i.strokeStyle="rgba(22,16,10,0.8)",i.lineWidth=1.5,i.strokeRect(l(this.world.camp.x)-4,c(this.world.camp.z)-4,8,8);for(const x of this.world.pickups)x.collected||(i.save(),i.translate(l(x.group.position.x),c(x.group.position.z)),i.rotate(Math.PI/4),i.fillStyle="#ffad58",i.fillRect(-2.6,-2.6,5.2,5.2),i.restore());if(n){const x=l(this.bossPos.x),m=c(this.bossPos.z),f=7+Math.sin(this.numbersClock*3.2)*2;i.strokeStyle=s?"rgba(255,203,128,0.9)":"rgba(255,128,64,0.55)",i.lineWidth=2,i.beginPath(),i.arc(x,m,f+3,0,Tt),i.stroke(),i.save(),i.translate(x,m),i.rotate(Math.PI/4),i.fillStyle=s?"#ffd18a":"#ff8a46",i.shadowColor="#ff7a3a",i.shadowBlur=12,i.fillRect(-6,-6,12,12),i.shadowBlur=0,i.strokeStyle="rgba(25,13,8,0.8)",i.lineWidth=2,i.strokeRect(-6,-6,12,12),i.restore()}const g=Math.atan2(Math.sin(t.facingYaw),-Math.cos(t.facingYaw));i.save(),i.translate(h,p),i.rotate(g),i.shadowColor="rgba(0,0,0,0.8)",i.shadowBlur=6,i.fillStyle="#f9edd5",i.beginPath(),i.moveTo(0,-11),i.lineTo(7,8),i.lineTo(0,4.5),i.lineTo(-7,8),i.closePath(),i.fill(),i.shadowBlur=0,i.strokeStyle="rgba(20,18,14,0.8)",i.lineWidth=1.6,i.stroke(),i.restore(),i.restore()}setBossPos(t){this.bossPos.copy(t)}bossPos=new E;showVictory(t){gt("victory-time").textContent=Gs(t.time),gt("victory-damage").textContent=String(t.damage),gt("victory-maxhit").textContent=String(t.maxHit),gt("victory-horn").textContent=`${t.hornBreaks} / 2`,gt("victory-potions").textContent=String(t.potionsUsed),gt("victory-rank").textContent=t.rank,gt("victory-best").textContent=t.isNewRecord?`新纪录 · 最佳用时 ${Gs(t.bestTime)}`:`最佳用时 ${Gs(t.bestTime)}`,this.showVictoryScreen(!0)}showDefeat(t){const e=["","一","二","三"];gt("defeat-phase").textContent=e[Math.max(1,Math.min(3,t.phase))]||String(t.phase),gt("defeat-progress").textContent=`${Math.round(t.progress*100)}%`,this.showDefeatScreen(!0)}syncSettings(t){this.sensRange.value=String(t.sensitivity),this.musicRange.value=String(t.music),this.sfxRange.value=String(t.sfx),this.sensVal.textContent=t.sensitivity.toFixed(1),this.musicVal.textContent=`${Math.round(t.music*100)}%`,this.sfxVal.textContent=`${Math.round(t.sfx*100)}%`;for(const e of[this.sensRange,this.musicRange,this.sfxRange])this.paintRange(e);this.setQualityButtons(t.quality),this.soundLabel.textContent=t.muted?"音效 关":"音效 开",this.soundBtn.classList.toggle("is-muted",t.muted)}paintRange(t){const e=Number(t.min),n=Number(t.max),s=Number(t.value),i=n===e?0:(s-e)/(n-e)*100;t.style.setProperty("--range-p",`${i}%`)}setQualityButtons(t){for(const e of this.qualityButtons)e.classList.toggle("is-active",e.dataset.quality===t)}setSoundState(t){this.soundLabel.textContent=t?"音效 关":"音效 开",this.soundBtn.classList.toggle("is-muted",t),this.syncSettingsValues()}syncSettingsValues(){}refreshQuality(){this.setQualityButtons("auto")}get ranges(){return{sens:this.sensRange,music:this.musicRange,sfx:this.sfxRange}}get rangeValues(){return{sens:this.sensVal,music:this.musicVal,sfx:this.sfxVal}}get qualityEls(){return this.qualityButtons}get soundElements(){return{button:this.soundBtn,label:this.soundLabel}}}const S1=new E,Re=a=>document.getElementById(a),Pl=Re("game-canvas"),cu="voxel-hunt-settings-v1",hu="voxel-hunt-save-v1",w1={music:.7,sfx:.8,muted:!1,sensitivity:1,quality:"auto"},b1={bestTime:null,hunts:0,kills:0};function uu(a,t,e){try{const n=localStorage.getItem(a);if(!n)return{...t};const s=JSON.parse(n);if(e(s))return{...t,...s}}catch{}return{...t}}function T1(a){if(!a||typeof a!="object")return!1;const t=a;return typeof t.music=="number"&&typeof t.sfx=="number"&&typeof t.sensitivity=="number"&&typeof t.muted=="boolean"&&["auto","high","performance"].includes(String(t.quality))}function E1(a){if(!a||typeof a!="object")return!1;const t=a;return(t.bestTime===null||typeof t.bestTime=="number")&&typeof t.hunts=="number"&&typeof t.kills=="number"}let pe=uu(cu,w1,T1),Nn=uu(hu,b1,E1);function nr(){try{localStorage.setItem(cu,JSON.stringify(pe))}catch{}}function A1(){try{localStorage.setItem(hu,JSON.stringify(Nn))}catch{}}let Ut="loading",hn=0,ke=0,nl=performance.now(),eo=0,Fa=0,Mh=60,ir=60,Ui=0,sr=0,ur=!1,Wn=null,sn=0,Qs=0,$e=!1,zn=!1,ta="",du=!1,Ka=0,fu=0,ar="start",rr=3,il=!1,na=!1,gs="high";const oi=(()=>{try{return window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window&&Math.min(window.innerWidth,window.innerHeight)<900}catch{return!1}})(),Dl=()=>({time:0,totalDamage:0,maxHit:0,hornBreaks:0,damageTaken:0,hits:0});let Fe=Dl(),Oi=[],Xe,ni,wt,ii,ws,Bt,te,Ot,_t,k,X,$;const q={yaw:.92,pitch:.2,dist:9.5,fov:55,pos:new E,look:new E,shake:0,lockManual:0,fovKick:0,rollKick:0},Ni=new E,Il=new E;let Ul=46;const vn=new E,Hs=new E,Vs=new E,Pn=new Pt,En=new E,Ci=new E,ki=new E,us=new E,yh=new E,Tn=new E,no=()=>new Promise(a=>requestAnimationFrame(()=>a())),Sh=a=>new Promise(t=>window.setTimeout(t,a));function ka(a,t){const e=Math.round(Math.max(0,Math.min(1,a))*100),n=Re("loading-fill");n&&(n.style.width=`${e}%`);const s=Re("loading-percent");if(s&&(s.textContent=`${e}%`),t){const i=Re("loading-label");i&&(i.textContent=t)}}function R1(){Xe=new kg({canvas:Pl,antialias:!1,powerPreference:"high-performance",stencil:!1}),Xe.setClearColor(659732,1),Xe.shadowMap.enabled=!0,Xe.shadowMap.type=Ah,Xe.toneMapping=hl,Xe.toneMappingExposure=1.16,Xe.outputColorSpace=nn,ni=new Nd,wt=new yn(55,window.innerWidth/Math.max(1,window.innerHeight),.1,1300),wt.position.set(62,30,78),wt.lookAt(24,15,34),ni.add(wt);const a=new Cn(window.innerWidth,window.innerHeight,{type:Xn,samples:2});ii=new Wg(Xe,a),ii.addPass(new Xg(ni,wt)),ws=new Ss(new Pt(window.innerWidth,window.innerHeight),.42,.55,.78),ii.addPass(ws),ii.addPass(new qg)}function sl(){const a=Math.min(window.devicePixelRatio||1,gs==="high"?1.5:1);return Math.max(.75,a)}function dr(){if(!na)return;if(pe.quality==="auto"){const e=oi||(navigator.hardwareConcurrency||8)<=4||window.innerWidth<760;gs=ur||e?"performance":"high"}else gs=pe.quality==="performance"?"performance":"high";const a=gs==="high",t=sl();if(Xe.setPixelRatio(t),ii.setPixelRatio(t),ws.enabled=a,ws.strength=a?.42:0,Bt?.sun){const e=a?2048:1024;Bt.sun.shadow.mapSize.x!==e&&(Bt.sun.shadow.mapSize.set(e,e),Bt.sun.shadow.map&&(Bt.sun.shadow.map.dispose(),Bt.sun.shadow.map=null))}$?.setQualityButtons(pe.quality),C1()}function C1(){if(!Xe||!wt)return;const a=Math.max(320,window.innerWidth),t=Math.max(240,window.innerHeight);Xe.setPixelRatio(sl()),Xe.setSize(a,t,!1),ii.setPixelRatio(sl()),ii.setSize(a,t),wt.aspect=a/t,wt.updateProjectionMatrix(),te&&na&&(Xe.getDrawingBufferSize(Pn),te.resize(Pn.y,wt.fov))}function L1(a,t,e){t.set(62+Math.sin(a*.055)*3.2,30.5+Math.sin(a*.037)*1.25,78+Math.cos(a*.047)*2),e.set(24+Math.sin(a*.031)*1.7,14.6+Math.sin(a*.042)*.6,34+Math.cos(a*.034)*1.7)}function Nl(a){wt.fov=46,L1(ke,En,ki),q.pos.copy(En),q.look.copy(ki),q.fov=46,wt.position.copy(En),wt.lookAt(ki),wt.updateProjectionMatrix(),te&&(Xe.getDrawingBufferSize(Pn),te.resize(Pn.y,wt.fov))}function pu(a,t,e=0){q.pitch=ie(q.pitch,-.12,.92),q.dist=ie(q.dist,5.5,14.5),Ci.set(k.pos.x,k.pos.y+1.9,k.pos.z);const n=q.dist+e,s=Math.cos(q.pitch)*n;a.set(Ci.x+Math.sin(q.yaw)*s,Ci.y+Math.sin(q.pitch)*n+.35,Ci.z+Math.cos(q.yaw)*s);for(let i=.25;i<=1.001;i+=.25){const r=kt(Ci.x,a.x,i),o=kt(Ci.z,a.z,i),l=Bt.getHeight(r,o)+.82;a.y<l+(1-i)*.4&&(a.y=l+(1-i)*.4)}mu(Ci,a),t.set(k.pos.x,k.pos.y+2.04,k.pos.z)}function mu(a,t){const e=t.x-a.x,n=t.z-a.z;let s=1;const i=X&&X.root.visible&&X.state!=="dead"&&X.state!=="dormant"&&X.state!=="return";for(let r=.12;r<=1.0001;r+=.05){const o=a.x+e*r,l=a.z+n*r;let c=!1;for(const u of Bt.colliders){if(u.r<.6)continue;const h=o-u.x,p=l-u.z,d=u.r+.42;if(h*h+p*p<d*d){c=!0;break}}if(!c&&i){const u=o-X.pos.x,h=l-X.pos.z;u*u+h*h<3.2*3.2&&(c=!0)}if(c){s=Math.max(.16,r-.05);break}}s<1&&(t.x=a.x+e*s,t.z=a.z+n*s,t.y=Math.max(a.y+1,a.y+(t.y-a.y)*s+.25),t.y=Math.max(t.y,Bt.getHeight(t.x,t.z)+.7))}function Xs(){pu(q.pos,q.look),wt.position.copy(q.pos),wt.lookAt(q.look),wt.fov=55,q.fov=55,wt.updateProjectionMatrix(),Xe.getDrawingBufferSize(Pn),te.resize(Pn.y,wt.fov)}function gu(a,t,e){const n=$e&&X.engaged&&X.state!=="dead"&&k.state!=="dead";if(e)if(q.lockManual=Math.max(0,q.lockManual-a),n){if(q.lockManual<=0){const o=X.pos.x-k.pos.x,l=X.pos.z-k.pos.z;q.yaw=Mn(q.yaw,Math.atan2(-o,-l),2.7,a),q.pitch=cn(q.pitch,.29,1.4,a)}}else q.lockManual=Math.max(0,q.lockManual-a);const s=ie(1.45+(1.35-Math.min(wt.aspect,1.35))*4.2,1.45,3.9);pu(En,ki,n?s:0),n&&(En.y+=.55,ki.lerp(vn.set(X.pos.x,X.pos.y+3.7,X.pos.z),.27),ki.y+=.3),q.pos.lerp(En,1-Math.exp(-12*a)),q.look.lerp(ki,1-Math.exp(-14*a)),yh.set(k.pos.x,k.pos.y+1.9,k.pos.z),mu(yh,q.pos),us.copy(q.pos),Hs.copy(q.look),q.fovKick=cn(q.fovKick,0,7.5,a),q.rollKick=cn(q.rollKick,0,10,a);let i=55+(k.state==="sprint"?3.5:0)+(k.state==="attack"||k.state==="heavy"?-.8:0)+q.fovKick;if(Ut==="playing"&&X.state==="intro"&&X.introTime<2.15){const o=X.introTime,l=Ge(0,.3,o)*(1-Ge(1.7,2.15,o)),c=k.pos.x-X.pos.x,u=k.pos.z-X.pos.z,h=Math.hypot(c,u)||1,p=c/h,d=u/h,g=d,x=-p,m=ie(1.55/wt.aspect,1,1.45),f=X.pos.x+(p*10.4+g*5.6)*m,_=X.pos.z+(d*10.4+x*5.6)*m;let v=X.pos.y+3.25+(m-1)*4.2;v=Math.max(v,Bt.getHeight(f,_)+2),Vs.set(f,v,_),us.lerp(Vs,l),Vs.set(X.pos.x,X.pos.y+4.7,X.pos.z),Vs.lerp(vn.set(k.pos.x,k.pos.y+1.4,k.pos.z),.12),Hs.lerp(Vs,l),i=kt(i,52,l)}const r=q.shake;if(q.shake=Math.max(0,q.shake-a*2.8),r>.001){const o=t*71;us.x+=Math.sin(o*1.3)*.24*r,us.y+=Math.sin(o*1.7+1.3)*.2*r,us.z+=Math.cos(o*1.1)*.24*r,Hs.x+=Math.sin(o*1.9)*.34*r,Hs.y+=Math.cos(o*1.6)*.26*r}wt.position.copy(us),wt.lookAt(Hs),Math.abs(q.rollKick)>2e-4&&wt.rotateZ(q.rollKick),wt.fov=cn(wt.fov,i,5,a),q.fov=wt.fov,wt.updateProjectionMatrix(),Xe.getDrawingBufferSize(Pn),te.resize(Pn.y,wt.fov)}function Ba(a,t,e,n,s,i=52){q.yaw+=s*a,En.set(t.x+Math.sin(q.yaw)*e,t.y+n,t.z+Math.cos(q.yaw)*e);const r=Bt.getHeight(En.x,En.z)+1.4;En.y<r&&(En.y=r),q.pos.lerp(En,1-Math.exp(-3.4*a)),q.look.lerp(t,1-Math.exp(-4*a)),wt.position.copy(q.pos),wt.lookAt(q.look),wt.fov=cn(wt.fov,i,2.6,a),q.fov=wt.fov,wt.updateProjectionMatrix(),Xe.getDrawingBufferSize(Pn),te.resize(Pn.y,wt.fov)}function zl(){for(const a of Bt.pickups){a.collected=!1,a.group.visible=!0;const t=a.group.userData.baseY??a.group.position.y;a.group.userData.baseY=t,a.group.position.y=t}}function Fl(a,t){let e=null,n=1/0;for(const s of Bt.landmarks){const i=Math.hypot(a-s.x,t-s.z);if(i<s.r){const r=i/s.r;r<n&&(n=r,e=s)}}return e}function al(a){Oi=[],Fe=Dl(),sn=0,Qs=0,$e=!1,zn=!1,sr=0,Ui=0,q.shake=0,q.lockManual=0,q.pitch=.2,q.dist=9.5,q.fovKick=0,q.rollKick=0;let t,e;if(a&&Bt.gate){const s=Bt.gate;q.yaw=Math.atan2(-s.dirX,-s.dirZ),t=new E(s.x-s.dirX*13.5,0,s.z-s.dirZ*13.5),t.y=Bt.getHeight(t.x,t.z),e=Math.atan2(s.dirX,s.dirZ)}else q.yaw=.92,t=Bt.startPos.clone(),t.y=Bt.getHeight(t.x,t.z),e=q.yaw+Math.PI;k.reset(t,e),X.resetHunt(),zl(),$.clearTransient(),$.setHudVisible(!1),$.updatePlayerHud(k),$.updateQuest("跟随引路萤，穿过赤枫谷","距离王庭 146 m"),$.setHuntTimer(0),$.setBossPos(X.pos),$.updateBossHud(X),Xs();const n=Fl(t.x,t.z)||Bt.landmarks[0];ta=n.name,$.updateArea(n.name,n.sub),_t.active=!1,_t.reset()}function xu(a){if(a){ar="retry",rr=2.05,al(!0);const t=Bt.gate;Ni.set(q.pos.x-t.dirX*5.5,q.pos.y+3,q.pos.z-t.dirZ*5.5),Ni.y=Math.max(Ni.y,Bt.getHeight(Ni.x,Ni.z)+1.5),Il.set(t.x+t.dirX*11,Bt.arenaY+3,t.z+t.dirZ*11),Ul=49}else ar="start",rr=3,al(!1);Ut="cinematic",hn=0,il=!1,document.body.dataset.mode="cinematic",document.body.classList.add("cinema"),document.body.classList.remove("pointer-locked"),_t.active=!1,_t.reset(),$.hideAllScreens(),$.setHudVisible(!1),$.clearTransient(),Ot.setScene("explore"),Ot.uiLarge(),Mi()}function _u(){Ut="playing",hn=0,document.body.dataset.mode="playing",document.body.classList.remove("cinema"),_t.active=!0,_t.reset(),_t.clearMouse(),$.setHudVisible(!0),Ot.setScene(X.engaged&&X.state!=="dead"?"battle":"explore"),sr=0,Ui=0,Qs=0;const a=Fl(k.pos.x,k.pos.z)||Bt.landmarks[0];ta=a.name,$.updateArea(a.name,a.sub),$.setCursorHint(!1),Mi(),ar==="retry"?$.toast("狩猎再启","穿过王庭石门，接近烬角兽","gold",3e3):$.toast("狩猎开始","跟随引路萤，深入赤枫谷","gold",3200)}function vu(){Ut="title",hn=0,Wn=null,document.body.dataset.mode="title",document.body.classList.remove("cinema","pointer-locked","boss-intro","boss-active"),_t.active=!1,Ka++,Oi=[],Fe=Dl(),$e=!1,sn=0,X.resetHunt(),k.reset(Bt.startPos,.92+Math.PI),zl(),$.hideAllScreens(),$.showTitle(!0),$.setHudVisible(!1),$.clearTransient(),$.setFade(!1),$.setTitleRecord(Nn),$.updateArea("雾隐营地","HUNTERS’ REST"),Ot.setScene("title"),Nl(),Mi()}function io(){Ut="title",hn=0,Wn=null,document.body.dataset.mode="title",document.body.classList.remove("cinema","pointer-locked","boss-intro","boss-active"),_t.active=!1,_t.reset(),_t.exitLock(),vu(),Ot.ui()}function or(){Ut!=="title"||Wn||(Ot.init(),oi||_t.requestLock(),Ni.copy(q.pos),Il.copy(q.look),Ul=wt.fov,$.showTitle(!1),$.showGuide(!1),xu(!1))}function rl(){Ut==="playing"&&(Ut="paused",hn=0,fu=performance.now()+380,document.body.dataset.mode="paused",_t.active=!1,_t.reset(),_t.exitLock(),document.body.classList.remove("pointer-locked"),$.setCursorHint(!1),$.setCharge(!1,0),$.showPause(!0),$.showGuide(!1),Ot.setScene("paused"),Ot.ui(),Mi())}function wh(){Ut==="paused"&&(Ut="playing",hn=0,document.body.dataset.mode="playing",_t.active=!0,_t.reset(),_t.clearMouse(),$.showPause(!1),$.showGuide(!1),$.setHudVisible(!0),oi||_t.requestLock(),Ot.setScene(X.engaged&&X.state!=="dead"?"battle":"explore"),Ot.ui(),Mi())}function Oa(){if(!["paused","victory","defeat"].includes(Ut))return;const a=++Ka;Ot.init(),Ot.uiLarge(),oi||_t.requestLock(),Ut="transition",hn=0,document.body.dataset.mode="transition",document.body.classList.remove("pointer-locked"),_t.active=!1,_t.reset(),$.hideAllScreens(),$.setFade(!0),$.setHudVisible(!1),$.setCharge(!1,0),Ot.setScene("explore"),Mi(),window.setTimeout(()=>{a===Ka&&(Ka++,xu(!0),$.setFade(!1))},440)}function bh(a){a==="title"&&Ut!=="title"||a==="paused"&&Ut!=="paused"||(Wn=a,a==="title"&&$.showTitle(!1),a==="paused"&&($.showPause(!1),$.setHudVisible(!1)),$.showGuide(!0),Ot.ui())}function Th(){Wn&&($.showGuide(!1),Wn==="title"?$.showTitle(!0):Wn==="paused"&&($.showPause(!0),Ut==="paused"&&$.setHudVisible(!1)),Wn=null,Ot.ui())}async function P1(){pe.muted=!pe.muted,await Ot.init(),Ot.setVolumes(pe.music,pe.sfx),Ot.setMuted(pe.muted),$.syncSettings(pe),$.setSoundState(pe.muted),nr(),Ot.ui()}function D1(){if(Ut!=="playing")return;Ut="victory",hn=0,document.body.dataset.mode="victory",$e=!1,zn=!1,_t.active=!1,_t.reset(),_t.exitLock(),document.body.classList.remove("pointer-locked"),k.setVictory();const a=3-k.potions,t=Nn.bestTime===null||Fe.time<Nn.bestTime;t&&(Nn.bestTime=Fe.time),Nn.hunts+=1,Nn.kills+=1,A1(),$.setTitleRecord(Nn);let e="乙";Fe.time<=260&&a<=1?e="甲":(Fe.time>410||a>=3)&&(e="丙"),$.setHudVisible(!1),$.clearTransient(),$.showVictory({time:Fe.time,damage:Fe.totalDamage,maxHit:Fe.maxHit,hornBreaks:Fe.hornBreaks,potionsUsed:a,rank:e,bestTime:Nn.bestTime??Fe.time,isNewRecord:t}),Ot.setScene("victory"),Ot.victory(),Mi()}function I1(){Ut==="playing"&&(Ut="defeat",hn=0,document.body.dataset.mode="defeat",$e=!1,zn=!1,_t.active=!1,_t.reset(),_t.exitLock(),document.body.classList.remove("pointer-locked"),$.setHudVisible(!1),$.clearTransient(),$.showDefeat({phase:X.phase,progress:1-X.hp/X.maxHp,time:Fe.time}),Ot.setScene("defeat"),Ot.defeat(),Mi())}function Mu(){if($e){$e=!1,$.setLockVisible(!1),$.setHuntMarker(!1),Ot.ui();return}X.engaged&&X.state!=="dead"&&k.state!=="dead"?($e=!0,q.lockManual=0,Ot.ui(),$.toast("已锁定 · 烬角兽","镜头将自动跟随，按 Tab 解除","gold",2e3)):(Ot.ui(),!X.engaged&&X.state==="dormant"&&$.toast("附近没有可锁定的目标","接近盘踞王庭的魔物后再试","gold",2e3))}function U1(a){const t=new E;return a==="head"?t.set(.55,6,4.4):a==="tail"?t.set(.4,3.7,-4.7):t.set(-.4,4.2,2.7),t.x+=Math.random()*1.3-.65,t.y+=Math.random()*.5-.25,X.root.localToWorld(t),t}function N1(a){Fe.totalDamage+=a.damage,Fe.maxHit=Math.max(Fe.maxHit,a.damage),Fe.hits+=1;const t=U1(a.zone),e=a.zone==="head"?a.crit?"弱点 · 会心":"弱点":a.crit?"会心":a.zone==="tail"?"尾部":"",n=a.crit?"crit":a.zone==="head"?"weak":"normal";$.spawnNumber(t,a.damage,n,e),Ot.hit(a.heavy,a.zone==="head",a.crit),sn=Math.max(sn,a.killed?.34:a.heavy?a.crit?.105:.085:a.crit?.065:.045),q.shake=Math.max(q.shake,a.heavy?.44:a.crit?.33:.2),q.fovKick=Math.min(q.fovKick,a.killed?-8:a.heavy?-5.4:a.crit?-3:-1.4),q.rollKick=(Math.random()<.5?-1:1)*(a.heavy?.03:a.crit?.019:.011);const s=new E(Math.sin(k.facingYaw),.28,Math.cos(k.facingYaw)).normalize();te.impactFlash(t,a.zone==="head"?"#ffe0a4":"#ffc17a",a.heavy?1.45:a.crit?1.1:.8),te.streaks(t,s,a.heavy?24:a.crit?14:8,{colors:["#ffd48e","#fff1d0","#ff8c3a","#9ffff0"],speed:a.heavy?[6,16]:[4,10],life:a.heavy?[.22,.55]:[.16,.38],spread:a.heavy?.72:.85,stretch:a.heavy?.038:.028,gravity:8,drag:.7,spreadRadius:.3}),te.burst(t,{count:a.heavy?20:a.crit?13:8,colors:["#ffb55c","#ff7b2f","#fff0c9","#ffd891"],speed:a.heavy?[4,11]:[2.5,7.5],up:3.2,size:[.1,a.heavy?.38:.27],life:[.25,.65],gravity:6,spread:.55}),(a.heavy||a.crit)&&te.spawnShockwave(new E(X.pos.x,X.pos.y+.06,X.pos.z),a.heavy?3.6:2.5,a.crit?"#ffe0a1":"#8ffff0",a.heavy?.3:.24,.68,a.heavy?.17:.12),a.heavy&&(te.dustRing(new E(X.pos.x,X.pos.y,X.pos.z),2.6,20,"#bca282"),te.dust(new E(X.pos.x,X.pos.y,X.pos.z),4,2.2,"#b69f85")),a.killed&&(te.impactFlash(t,"#fff0c6",2.3),te.spawnShockwave(new E(X.pos.x,X.pos.y+.08,X.pos.z),7.2,"#ffe2a1",.65,1.1,.2),te.streaks(t,new E(0,1,0),30,{colors:["#ffe2a4","#fff5da","#ffb358"],speed:[5,15],life:[.4,.9],spread:.9,stretch:.045,gravity:6})),k.addStamina(a.heavy?6:3)}function yu(a,t,e){return X.canBeHit()?X.takeDamage(a,e,t):null}function z1(a){const t=k.facingYaw,e=Math.sin(t),n=Math.cos(t),s=a.kind==="heavy",i=s&&a.charged,r=s?i?4.9:4.4:[3.6,3.6,4][a.step]??3.6,o=s?i?5.3:4.6:r+.45,l=new E(k.pos.x,k.pos.y+.05,k.pos.z);if(s&&(te.spawnShockwave(l,i?4.4:3.1,i?"#ffe1a5":"#8ffff0",.42,.5,.16),te.streaks(new E(k.pos.x,k.pos.y+1.2,k.pos.z),new E(e,.22,n),i?18:8,{colors:i?["#ffe2a4","#fff4d1","#ffc16c"]:["#9ffff0","#dcfffa","#ffe2a0"],speed:i?[4,11]:[3,7],life:[.2,.45],spread:.42,stretch:.034,gravity:4.5,drag:.7}),te.dustRing(l,i?1.9:1.3,i?16:9,"#c9b593"),q.fovKick=Math.min(q.fovKick,i?-7:-3),q.rollKick+=(Math.random()<.5?-1:1)*(i?.024:.012)),te.spawnSlash(new E(k.pos.x,k.pos.y+1.22,k.pos.z),t,{range:o,heavy:s,dir:a.step===1?-1:1,color:i?"#ffe0a6":s?"#8ffff0":"#c9fff5",tilt:a.step===2?-.43:-.14}),X.canBeHit()){const c=X.pos.x-k.pos.x,u=X.pos.z-k.pos.z,h=Math.hypot(c,u),p=Math.abs(Math.atan2(Math.sin(Math.atan2(c,u)-t),Math.cos(Math.atan2(c,u)-t))),d=s?r+2.85:r+2.7;if(h<=d&&(p<=(s?1.25:1.08)||h<3.5)){const g=s?Math.round(42+68*a.power):[26,29,39][a.step]??26,x=new E(k.pos.x+e*r*.82,k.pos.y+1.9,k.pos.z+n*r*.82);yu(g,{heavy:s,charged:i},x)}}i&&(te.spawnTravelingSlash(new E(k.pos.x,k.pos.y,k.pos.z),t,13.5,30,"#8ffff0"),Oi.push({x:k.pos.x,z:k.pos.z,y:k.pos.y,dirX:e,dirZ:n,traveled:0,range:13.5,speed:30,power:a.power,hit:!1}))}function F1(a){for(let t=Oi.length-1;t>=0;t--){const e=Oi[t];e.traveled+=e.speed*a;const n=e.x+e.dirX*e.traveled,s=e.z+e.dirZ*e.traveled;if(!e.hit&&X.canBeHit()&&Math.hypot(X.pos.x-n,X.pos.z-s)<5){e.hit=!0;const r=Math.round(44+48*e.power);yu(r,{heavy:!0,charged:!0},new E(n,e.y+1.9,s)),te.spawnShockwave(new E(n,e.y+.06,s),2.8,"#8ffff0",.32,.4)}e.traveled>=e.range&&Oi.splice(t,1)}}function k1(){if(!(k.state==="dead"||k.state==="victory"))for(const a of Bt.pickups){if(a.collected)continue;if(Math.hypot(k.pos.x-a.pos.x,k.pos.z-a.pos.z)<2.35&&k.hp<k.maxHp-1){a.collected=!0,a.group.visible=!1;const e=k.heal(28);te.burst(a.pos,{count:22,colors:["#ffd886","#ffa24d","#b8ffcf"],speed:[1.4,4.6],up:3.2,size:[.1,.28],life:[.4,.95],gravity:-1.2,spread:.5}),Ot.pickup(),$.floatText(new E(k.pos.x,k.pos.y+2.5,k.pos.z),`+${Math.round(e)}`,"heal",{drift:8}),$.toast("采集 · 炎晶花",`生命恢复 +${Math.round(e)}`,"jade",2300)}}}const pn={x:0,z:0,active:!1,pointerId:-1};function ol(){return $e&&X.engaged&&X.state!=="dead"&&k.state!=="dead"&&k.state!=="victory"}function B1(a){const t=pe.sensitivity,e=_t.mouseDX,n=_t.mouseDY;Math.abs(e)+Math.abs(n)>.001&&(q.yaw-=e*.0022*t,q.pitch+=n*.0018*t,q.pitch=ie(q.pitch,-.12,92/100),q.lockManual=1.15);const s=1.55*a;_t.down("ArrowLeft")&&(q.yaw+=s,q.lockManual=1.15),_t.down("ArrowRight")&&(q.yaw-=s,q.lockManual=1.15),_t.down("ArrowUp")&&(q.pitch-=s*.65,q.pitch=ie(q.pitch,-.12,.92),q.lockManual=1.15),_t.down("ArrowDown")&&(q.pitch+=s*.65,q.pitch=ie(q.pitch,-.12,.92),q.lockManual=1.15),_t.wheel&&(q.dist=ie(q.dist+_t.wheel*.8,5.5,14.5))}function O1(){if(!X.canBeHit())return null;const a=X.pos.x-k.pos.x,t=X.pos.z-k.pos.z;if(Math.hypot(a,t)>9.2)return null;const n=Math.atan2(a,t),s=q.yaw+Math.PI,i=Math.abs(Math.atan2(Math.sin(n-s),Math.cos(n-s))),r=Math.abs(Math.atan2(Math.sin(n-k.facingYaw),Math.cos(n-k.facingYaw)));return Math.min(i,r)<1.25?n:null}function G1(a){let t=0,e=0;a&&(_t.down("KeyW")&&(e+=1),_t.down("KeyS")&&(e-=1),_t.down("KeyD")&&(t+=1),_t.down("KeyA")&&(t-=1),t+=pn.x,e+=pn.z);const n=Math.hypot(t,e);n>1&&(t/=n,e/=n);const s=-Math.sin(q.yaw),i=-Math.cos(q.yaw),r=Math.cos(q.yaw),o=-Math.sin(q.yaw),l=s*e+r*t,c=i*e+o*t,u=a&&(_t.consume("KeyJ")||_t.consumeLight()),h=a&&_t.consume("Space"),p=a&&_t.consume("KeyE"),d=a&&(_t.down("KeyK")||_t.heavyDown),g=ol(),x=g?Math.atan2(X.pos.x-k.pos.x,X.pos.z-k.pos.z):q.yaw+Math.PI;return{moveX:l,moveZ:c,runHeld:a&&(_t.down("ShiftLeft")||_t.down("ShiftRight")),lightPressed:u,heavyHeld:d,dodgePressed:h,potionPressed:p,aimYaw:x,lockOn:g,assistYaw:g?null:O1(),allowInput:a}}function Su(){return{moveX:0,moveZ:0,runHeld:!1,lightPressed:!1,heavyHeld:!1,dodgePressed:!1,potionPressed:!1,aimYaw:k.facingYaw,lockOn:!1,allowInput:!1}}function H1(a){const t=Fl(k.pos.x,k.pos.z)||Bt.landmarks[0];$.updateArea(t.name,t.sub),t.name!==ta&&(ta=t.name,Ut==="playing"&&zn&&X.state!=="intro"&&X.state!=="dead"&&$.areaBanner(t.name,t.sub,"NOW ENTERING"))}function V1(){$.updatePlayerHud(k),$.updateBossHud(X),$.setHuntTimer(Fe.time),$.setBossPos(X.pos);const a=X.state!=="dead";$.updateCompass(q.yaw,a?[{x:X.pos.x,z:X.pos.z,color:X.engaged?"#ff9550":"#e7c78f"}]:[],k.pos),$.updateMinimap(k,q.yaw,a,$e),H1();const t=Math.hypot(X.pos.x-k.pos.x,X.pos.z-k.pos.z);if(ol())if(vn.copy(X.aimPoint).project(wt),vn.z>-1&&vn.z<1){const i=(vn.x*.5+.5)*window.innerWidth,r=(-vn.y*.5+.5)*window.innerHeight,o=i>-30&&i<window.innerWidth+30&&r>-30&&r<window.innerHeight+30;$.setLockVisible(o),o&&$.setReticle(i,r,t)}else $.setLockVisible(!1);else $.setLockVisible(!1);if(a&&zn&&!ol()){vn.copy(X.aimPoint).project(wt);let i=(vn.x*.5+.5)*window.innerWidth,r=(-vn.y*.5+.5)*window.innerHeight;vn.z>1&&(i=window.innerWidth-i,r=window.innerHeight*.56),i=ie(i,58,window.innerWidth-58),r=ie(r,96,window.innerHeight-178),$.setMarkerLabel(X.engaged?"烬角兽":"王庭"),$.setHuntMarker(!0),$.setMarker(i,r,t)}else $.setHuntMarker(!1);const e=k.state==="charge"&&zn;$.setCharge(e,k.heavyPower);let n,s;if(X.state==="dead")n="烬角兽已倒下 · 苍岭重归寂静",s="狩猎完成";else if(X.engaged)n=X.hornBroken?"击碎烬角，终结王庭的灾厄":"讨伐烬角兽 · 攻击头部与烬角",s=`烬角兽 ${Math.round(t)} m`;else{const i=Math.hypot(k.pos.x-Bt.arena.x,k.pos.z-Bt.arena.z);n=i<48?"穿过王庭石门，直面烬角兽":"跟随引路萤，穿过赤枫谷",s=`距离王庭 ${Math.round(i)} m`}$.updateQuest(n,s)}function W1(a){const t=Ut==="playing"&&_t.pointerLocked;document.body.classList.toggle("pointer-locked",t);const e=Ut==="playing"&&a&&!t&&!oi&&!document.hidden;$.setCursorHint(e)}function Mi(){const a=Re("touch-ui"),t=oi&&Ut==="playing";a.classList.toggle("is-visible",t),a.setAttribute("aria-hidden",t?"false":"true"),document.body.classList.toggle("touch-device",oi)}const X1={onAttack:a=>z1(a),onFootstep:(a,t)=>{Ot.step(a,t),a?te.burst(new E(k.pos.x,k.pos.y+.15,k.pos.z),{count:4,colors:["#8ad8d8","#c3f4ea"],speed:[.7,2.2],up:1.6,size:[.05,.14],life:[.25,.5],gravity:7,spread:.4}):t&&te.dust(new E(k.pos.x,k.pos.y,k.pos.z),2,.75,"#c1ad8b")},onDamaged:(a,t)=>{Fe.damageTaken+=a,$.hitVignette(),$.spawnNumber(new E(k.pos.x,k.pos.y+2.45,k.pos.z),`-${Math.round(a)}`,"player","",{drift:-6,life:1.05}),Ot.damagePlayer(),q.shake=Math.max(q.shake,.62),sn=Math.max(sn,t?.16:.04),te.burst(new E(k.pos.x,k.pos.y+1.4,k.pos.z),{count:10,colors:["#ff6c4c","#ffb27a","#f4dfbf"],speed:[2,5.5],up:2.5,size:[.08,.22],life:[.25,.5],gravity:7,spread:.4}),t&&(Qs=0,$e=!1,$.setLockVisible(!1),$.setCharge(!1,0),$.toast("猎人倒下了","王庭的试炼尚未结束","ember",3e3))},onHeal:a=>{$.floatText(new E(k.pos.x,k.pos.y+2.5,k.pos.z),`+${Math.round(a)}`,"heal",{drift:8}),Ot.heal(),te.spawnShockwave(new E(k.pos.x,k.pos.y+.05,k.pos.z),1.8,"#a8edc3",.55,.35,.13),te.streaks(new E(k.pos.x,k.pos.y+1.1,k.pos.z),new E(0,1,0),10,{colors:["#a9ffd0","#ffe3a0","#ffffff"],speed:[1.8,4.2],life:[.42,.8],spread:.5,stretch:.025,gravity:-2.5,drag:.8}),te.burst(new E(k.pos.x,k.pos.y+1.3,k.pos.z),{count:22,colors:["#b8ffd2","#ffd785","#88efd6"],speed:[.8,2.8],up:3.4,size:[.07,.2],life:[.45,.95],gravity:-.8,spread:.55})},onNotice:a=>{$.toast(a,"","ember",1700)}},Y1={onEngage:()=>{$e=!1,$.setLockVisible(!1),$.bossBanner("王庭之主 · 苍岭的灾厄","烬角兽","THE EMBERHORN AWAKENS","default"),$.toast("大型魔物出现","烬角兽 · 苍岭霸主","ember",3400),Ot.setScene("battle"),q.shake=Math.max(q.shake,.8)},onDisengage:()=>{$e=!1,$.setLockVisible(!1),$.setHuntMarker(!1),Ot.setScene("explore"),$.toast("烬角兽退回了王庭深处","它会在你再次靠近时苏醒","gold",2800)},onPhase:a=>{a===2?($.bossBanner("熔核觉醒 · 第二阶段","狂怒苏醒","它的熔核开始过载，攻击将更加凶猛","ember"),$.toast("烬角兽进入狂怒","注意地面的余烬爆裂","ember",3200)):($.bossBanner("熔核过载 · 最终阶段","毁灭降临","在它失衡的间隙，倾尽一切","ember"),$.toast("最终阶段 · 熔核过载","冲撞更快，吐息更久","ember",3200)),$.flashScreen(),sn=Math.max(sn,.12),q.shake=Math.max(q.shake,.9)},onHornBreak:()=>{Fe.hornBreaks=Math.min(2,Fe.hornBreaks+2),$.bossBanner("部位破坏","烬角崩裂","失衡 · 抓住机会倾泻伤害","ember"),$.toast("部位破坏 · 烬角崩裂","烬角兽失衡，攻击头部将不再削减烬角","ember",3200),Ot.hornBreak(),$.flashScreen(),sn=Math.max(sn,.16),q.shake=Math.max(q.shake,.65)},onStagger:()=>{$.toast("烬角兽失衡了","输出窗口 · 约 1.5 秒","gold",2200)},onDeathStart:()=>{$e=!1,$.setLockVisible(!1),sn=Math.max(sn,.4),q.shake=Math.max(q.shake,1),$.bossBanner("HUNT COMPLETE","王庭的灾厄","烬角兽倒下了","ember")},onDeath:()=>D1(),onHitPlayer:(a,t,e,n)=>{du||k.applyDamage(a,t,e,n)},onShake:a=>{q.shake=Math.max(q.shake,a)},onBossHit:a=>N1(a)};function q1(a){hn+=a,Nl(),k.update(a,ke,Su()),X.update(a,ke,k),te.update(a,ke,wt,k.pos),te.updateAmbient(a,ke,Bt,k.pos,!0),Bt.update(a,ke,k.pos,wt.position),Ot.update(ke),(_t.wasPressed("Enter")||_t.wasPressed("NumpadEnter"))&&(Wn||or())}function K1(a){hn+=a,k.update(a,ke,Su()),X.update(a,ke,k),te.update(a,ke,wt,k.pos),te.updateAmbient(a,ke,Bt,k.pos,!0),gu(a,ke,!1);const t=Jg(ee(hn/Math.max(.2,rr-.22)));wt.position.lerpVectors(Ni,q.pos,t),vn.lerpVectors(Il,q.look,t),wt.lookAt(vn),wt.fov=kt(Ul,q.fov,t),wt.updateProjectionMatrix(),Xe.getDrawingBufferSize(Pn),te.resize(Pn.y,wt.fov),Bt.update(a,ke,k.pos,wt.position),Ot.update(ke),!il&&hn>.42&&(il=!0,ar==="start"?$.areaBanner("雾隐营地","HUNTERS’ REST","第一章 · 烬角王庭"):$.areaBanner("王庭石门","THE EMBERHORN GATE","狩猎 · 再启")),hn>=rr&&_u()}function Z1(a,t){const e=Ut==="playing",n=k.state!=="dead"&&k.state!=="victory",s=X.state!=="dead",i=e&&X.state==="intro"&&X.introTime<1.45;zn=e&&n&&s&&!i,e&&n&&s&&(Fe.time+=t),zn&&(B1(a),_t.consume("Tab")&&Mu());const r=G1(zn);k.update(a,ke,r),e&&k1(),X.update(a,ke,k),X.pushPlayer(k),document.body.classList.toggle("boss-intro",X.state==="intro"),k.state!=="dead"&&k.root.position.set(k.pos.x,k.pos.y,k.pos.z),e&&F1(a),Ut==="playing"&&X.state==="dead"?(Tn.copy(k.pos).lerp(X.pos,.55),Tn.y=k.pos.y+2.6,Ba(a,Tn,12.6,5.2,.07)):Ut==="playing"&&k.state==="dead"?(Tn.copy(k.pos),Tn.y=k.pos.y+1.4,Ba(a,Tn,10.5,4.6,.025)):Ut==="victory"?(Tn.copy(k.pos).lerp(X.pos,.5),Tn.y=k.pos.y+2.7,Ba(a,Tn,12.8,5.3,.062,52)):Ut==="defeat"?(Tn.copy(k.pos),Tn.y=k.pos.y+1.5,Ba(a,Tn,10.5,4.8,.022,52)):gu(a,ke,zn),te.update(a,ke,wt,k.pos),te.updateAmbient(a,ke,Bt,k.pos,e&&s),Bt.update(a,ke,k.pos,wt.position),Ot.update(ke),e&&(V1(),W1(zn),k.state==="dead"?(Qs+=t,Qs>=1.25&&I1()):s&&(pe.quality==="auto"&&gs==="high"&&(sr+=t,sr>4.5&&(ir<38?Ui+=t:Ui=Math.max(0,Ui-t*.5),Ui>3&&(ur=!0,Ui=0,dr(),$.toast("已切换至流畅画质","自动优先保证狩猎操作流畅","gold",2600)))),Ot.setScene(X.state==="intro"||X.engaged?"battle":"explore"))),$.updateNumbers(t,wt,window.innerWidth,window.innerHeight)}function Ga(){na&&ii.render()}function wu(a){requestAnimationFrame(wu);const t=Math.min(.05,Math.max(.001,(a-nl)/1e3));if(nl=a,eo++,Fa+=t,Fa>=.5&&(Mh=eo/Fa,ir=ir*.55+Mh*.45,eo=0,Fa=0),!na)return;if(Ut==="paused"){_t.endFrame();return}if(Ut==="transition"){_t.endFrame(),Ga();return}if(ke+=t,Ut==="title"){q1(t),_t.endFrame(),Ga();return}if(Ut==="cinematic"){K1(t),_t.endFrame(),Ga();return}let e=t;sn>0&&(sn=Math.max(0,sn-t),e*=.12),Z1(e,t),_t.endFrame(),Ga()}function j1(){Re("btn-start").addEventListener("click",()=>or()),Re("btn-guide").addEventListener("click",()=>bh("title")),Re("btn-sound").addEventListener("click",()=>{P1()}),Re("btn-resume").addEventListener("click",()=>wh()),Re("btn-guide-pause").addEventListener("click",()=>bh("paused")),Re("btn-restart").addEventListener("click",()=>Oa()),Re("btn-title").addEventListener("click",()=>io()),Re("btn-guide-close").addEventListener("click",()=>Th()),Re("btn-again").addEventListener("click",()=>Oa()),Re("btn-retry").addEventListener("click",()=>Oa()),Re("btn-victory-title").addEventListener("click",()=>io()),Re("btn-defeat-title").addEventListener("click",()=>io());const a=()=>{pe.sensitivity=Number(Re("sens-range").value),pe.music=Number(Re("music-range").value),pe.sfx=Number(Re("sfx-range").value),Ot.setVolumes(pe.music,pe.sfx),Ot.setMuted(pe.muted),$.syncSettings(pe),nr()};for(const t of["sens-range","music-range","sfx-range"])Re(t).addEventListener("input",a);for(const t of $.qualityEls)t.addEventListener("click",()=>{const e=t.dataset.quality;e!=="auto"&&e!=="high"&&e!=="performance"||(pe.quality=e,ur=!1,dr(),nr(),$.syncSettings(pe),Ot.ui(),$.toast("画质已更新",e==="high"?"电影画质 · 泛光与高分辨率阴影":e==="performance"?"流畅优先 · 降低渲染分辨率":"自动 · 帧率不足时自动优化","gold",2200))});window.addEventListener("keydown",t=>{const e=t.target;if(e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT")||t.repeat)return;const n=t.code;if(Wn!==null){(n==="Escape"||n==="KeyP"||n==="Enter")&&(t.preventDefault(),Th());return}if(Ut==="playing"){(n==="Escape"||n==="KeyP")&&(t.preventDefault(),rl());return}if(Ut==="paused"){if(n==="Escape"&&performance.now()<fu)return;(n==="Escape"||n==="KeyP"||n==="Enter")&&(t.preventDefault(),wh());return}if(Ut==="title"){(n==="Enter"||n==="NumpadEnter")&&(t.preventDefault(),or());return}(Ut==="victory"||Ut==="defeat")&&(n==="Enter"||n==="KeyR")&&(t.preventDefault(),Oa())}),Pl.addEventListener("click",()=>{Ut==="playing"&&!oi&&!_t.pointerLocked&&(Ot.init(),_t.requestLock())}),document.addEventListener("visibilitychange",()=>{document.hidden&&Ut==="playing"&&rl()}),window.addEventListener("blur",()=>{Ut==="playing"&&_t.pointerLocked&&_t.exitLock()})}function $1(){if(!oi)return;document.body.classList.add("touch-device");const a=Re("joystick-zone"),t=Re("joystick-knob"),e=l=>{const c=a.getBoundingClientRect(),u=c.left+c.width/2,h=c.top+c.height/2;let p=l.clientX-u,d=l.clientY-h;const g=c.width*.34,x=Math.hypot(p,d);x>g&&(p=p/x*g,d=d/x*g),t.style.transform=`translate(calc(-50% + ${p}px), calc(-50% + ${d}px))`,pn.x=p/g,pn.z=-d/g,pn.active=!0},n=l=>{pn.pointerId!==-1&&l.pointerId!==pn.pointerId||(pn.x=0,pn.z=0,pn.active=!1,pn.pointerId=-1,t.style.transform="translate(-50%, -50%)")};a.addEventListener("pointerdown",l=>{l.preventDefault(),pn.pointerId=l.pointerId;try{a.setPointerCapture(l.pointerId)}catch{}e(l)}),a.addEventListener("pointermove",l=>{pn.active&&l.pointerId===pn.pointerId&&e(l)}),a.addEventListener("pointerup",n),a.addEventListener("pointercancel",n),a.addEventListener("lostpointercapture",n);const s=(l,c)=>{const u=Re(l);u.addEventListener("pointerdown",h=>{h.preventDefault(),h.stopPropagation();try{u.setPointerCapture(h.pointerId)}catch{}_t.triggerVirtual(c)})};s("tbtn-light","KeyJ"),s("tbtn-dodge","Space"),s("tbtn-potion","KeyE"),s("tbtn-lock","Tab");const i=Re("tbtn-heavy"),r=l=>{l.preventDefault(),l.stopPropagation();try{i.setPointerCapture(l.pointerId)}catch{}_t.setVirtual("KeyK",!0)},o=l=>{l.preventDefault(),_t.setVirtual("KeyK",!1)};i.addEventListener("pointerdown",r),i.addEventListener("pointerup",o),i.addEventListener("pointercancel",o),i.addEventListener("lostpointercapture",o)}async function J1(){try{ka(.01,"点燃引擎"),R1(),await no(),Ot=new v1,Ot.setVolumes(pe.music,pe.sfx),Ot.setMuted(pe.muted),await Promise.race([document.fonts.ready,Sh(1200)]),Bt=new o1(ni),await Bt.build(async(a,t)=>{ka(a,t),await no()}),te=new u1(ni),k=new g1(ni,Bt,te,Ot,X1),X=new _1(ni,Bt,te,Ot,Y1),$=new y1(Bt),_t=new M1(Pl),$.syncSettings(pe),$.setTitleRecord(Nn),na=!0,dr(),await no(),al(!1),j1(),$1(),_t.onPointerLockLost=()=>{Ut==="playing"&&rl()},Nl(0),ka(1,"准备就绪"),await Sh(260),$.showLoading(!1),vu(),nl=performance.now(),Q1(),requestAnimationFrame(wu)}catch(a){console.error("[VoxelHunt] boot failed",a);const t=document.getElementById("loading-label");t&&(t.textContent="载入失败 · 请刷新页面，并确认浏览器已启用 WebGL 2"),ka(.14,"载入失败 · 请刷新页面，并确认浏览器已启用 WebGL 2")}}function Q1(){const a={version:"1.0.0",get mode(){return Ut},state(){const t=X.attack;return{mode:Ut,modeTime:hn,quality:gs,fps:Math.round(ir),area:ta,lockOn:$e,pointerLocked:_t.pointerLocked,hitstop:sn,player:{hp:k.hp,maxHp:k.maxHp,stamina:k.stamina,state:k.state,potions:k.potions,x:k.pos.x,y:k.pos.y,z:k.pos.z,yaw:k.facingYaw},boss:{state:X.state,hp:X.hp,maxHp:X.maxHp,hornHp:X.hornHp,phase:X.phase,engaged:X.engaged,introTime:X.introTime,deadTime:X.deadTime,attack:X.attackKind,x:X.pos.x,z:X.pos.z},attackDetail:t?{kind:t.kind,t:Math.round(t.t*100)/100,windup:t.windup,active:t.active,recovery:t.recovery,hitDone:t.hitDone}:null,cam:{yaw:q.yaw,pitch:q.pitch,dist:q.dist},stats:{...Fe},camPos:[Math.round(wt.position.x*10)/10,Math.round(wt.position.y*10)/10,Math.round(wt.position.z*10)/10],camClear:(()=>{let e={name:"",dist:999};for(const s of Bt.colliders){const i=Math.hypot(wt.position.x-s.x,wt.position.z-s.z)-s.r;i<e.dist&&(e={name:"collider",dist:Math.round(i*10)/10})}const n=Math.hypot(wt.position.x-X.pos.x,wt.position.z-X.pos.z);return{nearestCollider:e,bossDist:Math.round(n*10)/10,playerDist:Math.round(wt.position.distanceTo(k.pos)*10)/10}})(),instances:Bt.instanceCount,trees:Bt.treeCount,grass:Bt.grassCount,save:{...Nn}}},start(){Ut==="title"&&(Ot.init(),or())},skipCinematic(){return Ut==="cinematic"?(_u(),!0):Ut==="playing"&&X.state==="intro"?(X.introTime=2.2,!0):!1},gotoBoss(){if(Ut!=="playing")return!1;$e=!1,Oi=[],X.resetHunt(),zl();const t=Bt.gate,e=t.x-t.dirX*6,n=t.z-t.dirZ*6;return k.pos.set(e,Bt.getHeight(e,n),n),k.facingYaw=Math.atan2(t.dirX,t.dirZ),q.yaw=Math.atan2(-t.dirX,-t.dirZ),q.pitch=.2,q.dist=9.5,Xs(),!0},moveTo(t,e){if(!["playing","title"].includes(Ut))return!1;const n=Bt.getHeight(t,e);return k.pos.set(t,n,e),k.root.position.copy(k.pos),Xs(),!0},damageBoss(t){if(!X.canBeHit())return null;const e=new E(X.pos.x+Math.sin(X.facingYaw)*3,X.pos.y+2,X.pos.z+Math.cos(X.facingYaw)*3);return X.takeDamage(t,e,{heavy:!1,charged:!1})},defeatBoss(){if(Ut!=="playing"||!X.canBeHit())return!1;const t=new E(X.pos.x+Math.sin(X.facingYaw)*3,X.pos.y+2,X.pos.z+Math.cos(X.facingYaw)*3);return X.takeDamage(X.hp+80,t,{heavy:!0,charged:!0}),!0},hurtPlayer(t){return Ut!=="playing"?!1:k.applyDamage(t,k.pos.x+1,k.pos.z,0)},setGod(t){du=t},toggleLock(){Ut==="playing"&&Mu()},hidePickups(t=!0){for(const e of Bt.pickups)e.group.visible=!t},_dbg(){return{scene:ni,camera:wt,renderer:Xe,composer:ii,bloomPass:ws,boss:X,player:k,effects:te,world:Bt}},audioState(){return{ready:Ot.ready,scene:Ot.getScene(),muted:pe.muted,music:pe.music,sfx:pe.sfx}},inspect(t=q.yaw,e=4.4,n=.1,s=0){return Ut!=="playing"?!1:($e=!1,q.yaw=t,q.pitch=n,q.dist=e,q.lockManual=0,k.facingYaw=t+Math.PI+s,k.root.rotation.y=k.facingYaw,Xs(),!0)},setBloom(t){ws.enabled=t},setQuality(t){pe.quality=t,ur=!1,dr(),nr(),$.syncSettings(pe)},setHud(t){$.setHudVisible(t)},setBossPhase(t){Ut==="playing"&&X.state!=="dead"&&(X.hp=t===3?Math.max(1,X.maxHp*.2):Math.max(1,X.maxHp*.5),X.phase=t)},pick(t,e){const n=new tf;return n.setFromCamera(new Pt(t/window.innerWidth*2-1,-(e/window.innerHeight)*2+1),wt),n.intersectObjects(ni.children,!0).slice(0,6).map(i=>{const r=i.object,o=Array.isArray(r.material)?r.material:[r.material];return{name:i.object.name,parent:i.object.parent?.name,type:i.object.type,dist:Math.round(i.distance*10)/10,mat:o.map(l=>`${l?.name||l?.type}`).join(","),instance:i.instanceId??null,point:[Math.round(i.point.x*10)/10,Math.round(i.point.y*10)/10,Math.round(i.point.z*10)/10]}})},skipToGate(){if(Ut!=="playing")return!1;const t=Bt.gate,e=t.x-t.dirX*9,n=t.z-t.dirZ*9;return k.pos.set(e,Bt.getHeight(e,n),n),k.facingYaw=Math.atan2(t.dirX,t.dirZ),q.yaw=Math.atan2(-t.dirX,-t.dirZ),q.pitch=.2,q.dist=9.5,Xs(),!0},startAtBossForTest(){return Ut!=="playing"?!1:(this.gotoBoss(),!0)}};window.__voxelHunt=a}J1();
